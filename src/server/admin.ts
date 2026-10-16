import "server-only";
import { and, count, desc, eq, gte, ilike, inArray, isNotNull, sql } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/db";
import { accessEntitlements, checkoutIntents, orders, products } from "@/db/schema";
import { universoPorSku } from "@/content/universos";
import { normalizeEmail } from "./crypto";

const https = z.union([z.literal(""), z.url({ protocol: /^https$/, message: "Use um endereço que comece com https://" }).max(500)]);

/** Dados editáveis de um produto no admin. O preço é digitado em reais ("47" ou "47,90"). */
export const produtoSchema = z.object({
  name: z.string().trim().min(2, "Dê um nome ao produto.").max(80),
  tagline: z.string().trim().min(2, "Escreva uma frase curta.").max(160),
  description: z.string().trim().min(10, "Escreva uma descrição.").max(1200),
  preco: z.string().trim().regex(/^\d{1,5}([.,]\d{1,2})?$/, "Use um valor como 47 ou 47,90."),
  checkoutUrl: https,
  hotmartProductId: z.union([z.literal(""), z.string().trim().regex(/^[A-Za-z0-9_-]{1,40}$/, "Use só o número do produto na Hotmart.")]),
  imageUrl: https,
  enabled: z.boolean(),
});
export type ProdutoInput = z.infer<typeof produtoSchema>;

export const centavos = (preco: string) => Math.round(Number(preco.replace(",", ".")) * 100);

export async function atualizarProduto(sku: string, input: ProdutoInput): Promise<{ ok: true } | { ok: false; erro: string }> {
  if (!universoPorSku(sku)) return { ok: false, erro: "Produto sem conteúdo cadastrado." };
  const hotmartProductId = input.hotmartProductId || null;
  if (hotmartProductId) {
    const [outro] = await getDb().select({ sku: products.sku }).from(products).where(eq(products.hotmartProductId, hotmartProductId)).limit(1);
    if (outro && outro.sku !== sku) return { ok: false, erro: "Este ID da Hotmart já está ligado a outro produto." };
  }
  await getDb().update(products).set({
    name: input.name, tagline: input.tagline, description: input.description, priceCents: centavos(input.preco),
    checkoutUrl: input.checkoutUrl || null, hotmartProductId, imageUrl: input.imageUrl || null, enabled: input.enabled, updatedAt: new Date(),
  }).where(eq(products.sku, sku));
  return { ok: true };
}

/** Últimos pedidos recebidos da plataforma de pagamento. */
export async function comprasRecentes(limite = 50) {
  return getDb().select({
    id: orders.id, sku: orders.sku, status: orders.status, email: orders.buyerEmail, paidCents: orders.paidCents,
    transacao: orders.transactionId, em: orders.lastEventAt, viaApp: isNotNull(orders.userId).mapWith(Boolean),
  }).from(orders).orderBy(desc(orders.lastEventAt)).limit(limite);
}

/** Permissões por e-mail (busca parcial). */
export async function buscarPermissoes(termo: string) {
  const busca = termo.trim().toLowerCase();
  const db = getDb();
  const filtro = busca ? ilike(accessEntitlements.email, `%${busca.replace(/[%_]/g, "")}%`) : undefined;
  return db.select({
    id: accessEntitlements.id, email: accessEntitlements.email, sku: accessEntitlements.sku, status: accessEntitlements.status,
    origem: accessEntitlements.source, desde: accessEntitlements.grantedAt, motivo: accessEntitlements.revokeReason,
  }).from(accessEntitlements).where(filtro).orderBy(desc(accessEntitlements.grantedAt)).limit(100);
}

/** Concessão manual (suporte, presente, compra fora do app com outro e-mail). */
export async function concederAcesso(email: string, sku: string) {
  const parsed = z.email().safeParse(normalizeEmail(email));
  if (!parsed.success || !universoPorSku(sku)) return false;
  const [ativo] = await getDb().select({ id: accessEntitlements.id }).from(accessEntitlements)
    .where(and(eq(accessEntitlements.email, parsed.data), eq(accessEntitlements.sku, sku), eq(accessEntitlements.status, "active"))).limit(1);
  if (!ativo) await getDb().insert(accessEntitlements).values({ email: parsed.data, sku, source: "manual", status: "active" });
  return true;
}

/** Só revoga concessões manuais. Compras são revogadas pelo reembolso na plataforma. */
export async function revogarAcessoManual(id: string) {
  if (!z.uuid().safeParse(id).success) return false;
  const rows = await getDb().update(accessEntitlements).set({ status: "revoked", revokedAt: new Date(), revokeReason: "manual" })
    .where(and(eq(accessEntitlements.id, id), eq(accessEntitlements.source, "manual"), eq(accessEntitlements.status, "active")))
    .returning({ id: accessEntitlements.id });
  return rows.length > 0;
}

export type MetricaProduto = {
  sku: string; cliques: number; comprasDoApp: number; conversao: number | null;
  aprovadas: number; reembolsos: number; pendentes: number; acessosAtivos: number; ultimoValorPago: number | null;
};

/** Métricas agregadas por produto nos últimos 30 dias (cliques e compras) e acessos ativos no total. */
export async function metricasPorProduto(): Promise<MetricaProduto[]> {
  const db = getDb();
  const desde = new Date(Date.now() - 30 * 86_400_000);
  const lista = await db.select({ sku: products.sku }).from(products);
  const skus = lista.map((p) => p.sku);
  if (!skus.length) return [];
  const [cliques, doApp, pedidos, ativos, valores] = await Promise.all([
    db.select({ sku: checkoutIntents.sku, n: count() }).from(checkoutIntents).where(gte(checkoutIntents.createdAt, desde)).groupBy(checkoutIntents.sku),
    db.select({ sku: checkoutIntents.sku, n: count() }).from(checkoutIntents).innerJoin(orders, eq(orders.id, checkoutIntents.orderId))
      .where(and(gte(checkoutIntents.createdAt, desde), inArray(orders.status, ["approved", "complete"]))).groupBy(checkoutIntents.sku),
    db.select({ sku: orders.sku, status: orders.status, n: count() }).from(orders).where(gte(orders.lastEventAt, desde)).groupBy(orders.sku, orders.status),
    db.select({ sku: accessEntitlements.sku, n: count() }).from(accessEntitlements).where(eq(accessEntitlements.status, "active")).groupBy(accessEntitlements.sku),
    db.selectDistinctOn([orders.sku], { sku: orders.sku, valor: orders.paidCents }).from(orders)
      .where(and(inArray(orders.status, ["approved", "complete"]), isNotNull(orders.paidCents))).orderBy(orders.sku, desc(orders.lastEventAt)),
  ]);
  const de = (rows: { sku: string | null; n: number }[], sku: string) => rows.find((r) => r.sku === sku)?.n ?? 0;
  const pedidosCom = (sku: string, status: string[]) => pedidos.filter((p) => p.sku === sku && status.includes(p.status)).reduce((t, p) => t + p.n, 0);
  return skus.map((sku) => {
    const c = de(cliques, sku);
    const a = de(doApp, sku);
    return {
      sku, cliques: c, comprasDoApp: a, conversao: c ? a / c : null,
      aprovadas: pedidosCom(sku, ["approved", "complete"]), reembolsos: pedidosCom(sku, ["refunded", "chargeback"]),
      pendentes: pedidosCom(sku, ["billet_printed"]), acessosAtivos: de(ativos, sku),
      ultimoValorPago: valores.find((v) => v.sku === sku)?.valor ?? null,
    };
  });
}

/** Total de responsáveis com o produto principal e com algum universo adicional. */
export async function resumoGeral() {
  const [row] = await getDb().select({
    responsaveis: sql<number>`count(distinct ${accessEntitlements.email})`.mapWith(Number),
  }).from(accessEntitlements).where(eq(accessEntitlements.status, "active"));
  return row;
}

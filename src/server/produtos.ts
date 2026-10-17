import "server-only";
import { and, asc, desc, eq, inArray, isNull, or } from "drizzle-orm";
import { redirect } from "next/navigation";
import { cache } from "react";
import { getDb } from "@/db";
import { accessEntitlements, checkoutIntents, orders, products, type Product } from "@/db/schema";
import { PRODUTO_PRINCIPAL, universoPorSku, type Universo } from "@/content/universos";
import { isAdminEmail, skusAtivos } from "./access";
import { normalizeEmail } from "./crypto";
import { requireUser } from "./session";
import type { SessionUser } from "./auth";
import { PARAMETRO_INTENCAO } from "./wiapy";

/** Confirmação de adulto antes das páginas de compra (30 minutos). */
export const ADULTO_COOKIE = "pg_adulto";
/** "Agora não" nas sugestões de universos (7 dias). */
export const SUGESTAO_COOKIE = "pg_sugestao_oculta";

export type EstadoProduto = "liberado" | "processando" | "recusado" | "bloqueado";
export type ProdutoComEstado = { produto: Product; universo: Universo; estado: EstadoProduto; celebrar: boolean };

const PENDENTES = ["unpaid"];
const RECUSADOS = ["credit_card_declined"];

/** Produtos cadastrados, na ordem de exibição. Só entram os que têm conteúdo no código. */
export const listarProdutos = cache(async () => {
  const rows = await getDb().select().from(products).orderBy(asc(products.sortOrder), asc(products.sku));
  return rows.filter((p) => universoPorSku(p.sku));
});

export async function produtoPorSku(sku: string) {
  return (await listarProdutos()).find((p) => p.sku === sku) ?? null;
}

/** Produtos liberados para o usuário. Administradores veem todos. Lido uma vez por requisição. */
export const produtosLiberados = cache(async (user: SessionUser): Promise<Set<string>> => {
  if (isAdminEmail(user.email)) return new Set((await listarProdutos()).map((p) => p.sku));
  return skusAtivos(user.email);
});

/** Estado de cada produto para este usuário, conferido no servidor. */
export async function estadosDosProdutos(user: SessionUser): Promise<ProdutoComEstado[]> {
  const [lista, liberados] = await Promise.all([listarProdutos(), produtosLiberados(user)]);
  const email = normalizeEmail(user.email);
  const db = getDb();
  const [pedidos, comemorar] = await Promise.all([
    db.select({ sku: orders.sku, status: orders.status }).from(orders)
      .where(or(eq(orders.userId, user.id), eq(orders.buyerEmail, email))).orderBy(desc(orders.lastEventAt)).limit(50),
    db.select({ sku: accessEntitlements.sku }).from(accessEntitlements)
      .where(and(eq(accessEntitlements.email, email), eq(accessEntitlements.status, "active"), isNull(accessEntitlements.celebratedAt))),
  ]);
  const novos = new Set(comemorar.map((c) => c.sku));

  return lista.flatMap((produto): ProdutoComEstado[] => {
    const universo = universoPorSku(produto.sku)!;
    if (liberados.has(produto.sku)) {
      return [{ produto, universo, estado: "liberado", celebrar: produto.sku !== PRODUTO_PRINCIPAL && novos.has(produto.sku) }];
    }
    if (!produto.enabled) return [];
    const ultimo = pedidos.find((p) => p.sku === produto.sku);
    const estado: EstadoProduto = ultimo && PENDENTES.includes(ultimo.status) ? "processando"
      : ultimo && RECUSADOS.includes(ultimo.status) ? "recusado" : "bloqueado";
    return [{ produto, universo, estado, celebrar: false }];
  });
}

/** Exige o produto no servidor. Sem ele, leva para a página de apresentação daquele universo. */
export async function exigirProduto(sku: string): Promise<SessionUser> {
  const user = await requireUser();
  if ((await produtosLiberados(user)).has(sku)) return user;
  const universo = universoPorSku(sku);
  redirect(universo && sku !== PRODUTO_PRINCIPAL ? `/universos/${universo.slug}/conhecer` : "/universos");
}

/** Checkout pronto quando há um link https configurado e o produto está publicado. */
export function checkoutConfigurado(produto: Product) {
  if (!produto.enabled || !produto.checkoutUrl) return false;
  try {
    return new URL(produto.checkoutUrl).protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Registra a intenção de compra e monta o link do checkout externo.
 * O id da intenção vai num parâmetro UTM, que a Wiapy devolve em `tracking` no webhook para ligar a compra à conta.
 */
export async function iniciarCheckout(user: SessionUser, sku: string): Promise<string | null> {
  const produto = await produtoPorSku(sku);
  if (!produto || !checkoutConfigurado(produto)) return null;
  if ((await produtosLiberados(user)).has(sku)) return null;
  const [intent] = await getDb().insert(checkoutIntents).values({ userId: user.id, sku }).returning({ id: checkoutIntents.id });
  const url = new URL(produto.checkoutUrl!);
  url.searchParams.set(PARAMETRO_INTENCAO, intent.id);
  url.searchParams.set("email", user.email);
  return url.toString();
}

/** Marca a mensagem "Novo universo desbloqueado!" como vista. */
export async function marcarComemorado(user: SessionUser, sku: string) {
  await getDb().update(accessEntitlements).set({ celebratedAt: new Date() })
    .where(and(eq(accessEntitlements.email, normalizeEmail(user.email)), eq(accessEntitlements.sku, sku), isNull(accessEntitlements.celebratedAt)));
}

/** Universos que ainda podem ser sugeridos (publicados, sem acesso, com conteúdo). */
export async function universosParaSugerir(user: SessionUser) {
  const estados = await estadosDosProdutos(user);
  return estados.filter((e) => e.estado !== "liberado" && e.produto.sku !== PRODUTO_PRINCIPAL);
}

export async function produtosPorSkus(skus: string[]) {
  if (!skus.length) return [];
  return getDb().select().from(products).where(inArray(products.sku, skus));
}

import "server-only";
import { and, eq, inArray } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/db";
import { accessEntitlements, checkoutIntents, orders, products, users, webhookEvents } from "@/db/schema";
import { PRODUTO_PRINCIPAL } from "@/content/universos/tipos";
import { getAppUrl, getWiapyToken } from "@/lib/env";
import { logger } from "@/lib/logger";
import { normalizeEmail, safeEqual } from "./crypto";
import { sendEmail, universoLiberadoEmail, welcomeEmail } from "./email";

const PROVIDER = "wiapy";
/** Status de `payment.status` na Wiapy. */
const GRANT = new Set(["paid"]);
const REVOKE = new Set(["refunded", "chargedback"]);
/** Pix gerado e ainda não pago. Não libera nada. */
const PENDING = new Set(["unpaid"]);
/** Cartão recusado. Não libera nada. */
const REFUSED = new Set(["credit_card_declined"]);

/** Parâmetro do link de checkout que a Wiapy devolve em `tracking` para ligar a compra à conta. */
export const PARAMETRO_INTENCAO = "utm_content";

/*
 * Só o que é preciso para liberar o acesso é obrigatório. O resto é lido de forma tolerante:
 * numa venda real a Wiapy pode mandar ids como número, valor com centavos ou em texto e UTMs longas
 * (a UTMfy põe o nome do anúncio em utm_content). Um campo opcional fora do esperado não pode derrubar a compra.
 */
const id = z.union([z.string(), z.number()]).transform((v) => String(v).trim()).pipe(z.string().min(1).max(64));
/** Lê um campo opcional; se vier num formato inesperado, vira null em vez de recusar o webhook. */
const tolerante = <T extends z.ZodType>(schema: T) => schema.nullable().optional().catch(null);
const payloadSchema = z.object({
  payment: z.object({
    id,
    status: z.string().trim().min(1).max(40),
    dt_update: tolerante(z.string().max(64)),
    dt_create: tolerante(z.string().max(64)),
  }).nullable().optional(),
  customer: z.object({ email: z.string().trim().toLowerCase().pipe(z.email().max(254)) }).nullable().optional(),
  checkout: tolerante(z.object({ amount: tolerante(z.number().int().nonnegative()) })),
  products: z.array(z.object({ id })).max(50).nullable().optional(),
  tracking: tolerante(z.object({ utm_content: tolerante(z.string().max(500)) })),
});

export type WebhookResult = { httpStatus: number; outcome: string };
type Tx = Parameters<Parameters<ReturnType<typeof getDb>["transaction"]>[0]>[0];

/** A Wiapy envia o token cadastrado no cabeçalho Authorization (aceitamos também "Bearer <token>"). */
function tokenRecebido(header: string | null) {
  if (!header) return null;
  return header.replace(/^Bearer\s+/i, "").trim();
}

function quando(texto: string | null | undefined) {
  const d = texto ? new Date(texto) : new Date();
  return Number.isNaN(d.getTime()) ? new Date() : d;
}

/** A intenção de checkout liga a compra à conta, mesmo com outro e-mail no pagamento. */
async function contaDaIntencao(tx: Tx, intencao: string | null | undefined, skus: string[]) {
  if (!intencao || !z.uuid().safeParse(intencao).success) return null;
  const [row] = await tx.select({ intentId: checkoutIntents.id, sku: checkoutIntents.sku, userId: users.id, email: users.email })
    .from(checkoutIntents).innerJoin(users, eq(users.id, checkoutIntents.userId))
    .where(and(eq(checkoutIntents.id, intencao), inArray(checkoutIntents.sku, skus))).limit(1);
  return row ?? null;
}

/**
 * Processa um webhook da Wiapy. Só a notificação com o token correto libera acesso,
 * e só aos produtos ligados no admin (um pagamento pode trazer vários, por exemplo com order bump).
 */
export async function handleWiapyWebhook(authorization: string | null, body: unknown): Promise<WebhookResult> {
  const expected = getWiapyToken();
  if (!expected) {
    logger.error("Webhook Wiapy recebido sem WIAPY_TOKEN configurado");
    return { httpStatus: 503, outcome: "not_configured" };
  }
  const received = tokenRecebido(authorization);
  if (!received || !safeEqual(received, expected)) return { httpStatus: 401, outcome: "invalid_token" };

  const parsed = payloadSchema.safeParse(body);
  if (!parsed.success) {
    // Só os caminhos e motivos, sem valores (o corpo traz dados do comprador).
    logger.warn({ provider: PROVIDER, issues: parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.code}`) }, "Webhook Wiapy recusado: formato inesperado");
    return { httpStatus: 400, outcome: "invalid_payload" };
  }
  const { payment, customer, checkout, tracking } = parsed.data;
  // Carrinho abandonado chega sem pagamento: não há nada a liberar.
  if (!payment || !customer) return { httpStatus: 200, outcome: "ignored_event" };

  const status = payment.status.toLowerCase();
  const relevante = GRANT.has(status) || REVOKE.has(status) || PENDING.has(status) || REFUSED.has(status);
  const eventAt = quando(payment.dt_update ?? payment.dt_create);
  const productIds = [...new Set((parsed.data.products ?? []).map((p) => p.id))];
  const db = getDb();

  const avisos: { email: string; sku: string }[] = [];
  const outcome = await db.transaction(async (tx) => {
    const fresh = await tx.insert(webhookEvents).values({ provider: PROVIDER, eventId: `${payment.id}:${status}`, eventType: status, outcome: "processing" })
      .onConflictDoNothing().returning({ id: webhookEvents.id });
    if (!fresh.length) return "duplicate";
    const eventRowId = fresh[0].id;
    const finish = async (result: string) => {
      await tx.update(webhookEvents).set({ outcome: result }).where(eq(webhookEvents.id, eventRowId));
      return result;
    };
    if (!relevante) return finish("ignored_event");

    const ligados = productIds.length
      ? await tx.select({ sku: products.sku, productId: products.wiapyProductId }).from(products).where(inArray(products.wiapyProductId, productIds))
      : [];
    if (!ligados.length) return finish("ignored_product");

    const buyerEmail = normalizeEmail(customer.email);
    const conta = await contaDaIntencao(tx, tracking?.utm_content, ligados.map((l) => l.sku));
    const email = conta ? normalizeEmail(conta.email) : buyerEmail;
    const paidCents = ligados.length === 1 ? checkout?.amount ?? null : null;
    const resultados: string[] = [];

    for (const { sku, productId } of ligados) {
      const transactionId = `${payment.id}:${sku}`;
      const [existing] = await tx.select({ id: orders.id, lastEventAt: orders.lastEventAt }).from(orders)
        .where(and(eq(orders.provider, PROVIDER), eq(orders.transactionId, transactionId))).limit(1);
      if (existing && existing.lastEventAt > eventAt) {
        resultados.push("stale");
        continue;
      }
      const daConta = conta?.sku === sku ? conta : null;
      const valores = { status, buyerEmail, productId, sku, lastEventAt: eventAt, ...(daConta && { userId: daConta.userId }), ...(paidCents !== null && { paidCents }) };
      const [order] = existing
        ? await tx.update(orders).set({ ...valores, updatedAt: new Date() }).where(eq(orders.id, existing.id)).returning({ id: orders.id })
        : await tx.insert(orders).values({ provider: PROVIDER, transactionId, ...valores }).returning({ id: orders.id });
      if (daConta) await tx.update(checkoutIntents).set({ orderId: order.id }).where(eq(checkoutIntents.id, daConta.intentId));

      if (PENDING.has(status)) resultados.push("pending");
      else if (REFUSED.has(status)) resultados.push("refused");
      else if (GRANT.has(status)) {
        const [current] = await tx.select({ status: accessEntitlements.status }).from(accessEntitlements)
          .where(eq(accessEntitlements.orderId, order.id)).limit(1);
        if (current?.status === "active") {
          resultados.push("already_active");
          continue;
        }
        if (current) {
          await tx.update(accessEntitlements).set({ status: "active", email, sku, revokedAt: null, revokeReason: null, grantedAt: new Date(), celebratedAt: null })
            .where(eq(accessEntitlements.orderId, order.id));
        } else {
          await tx.insert(accessEntitlements).values({ email, sku, orderId: order.id, source: PROVIDER, status: "active" });
        }
        avisos.push({ email, sku });
        resultados.push("granted");
      } else {
        const revoked = await tx.update(accessEntitlements).set({ status: "revoked", revokedAt: new Date(), revokeReason: status })
          .where(and(eq(accessEntitlements.orderId, order.id), eq(accessEntitlements.status, "active")))
          .returning({ id: accessEntitlements.id });
        resultados.push(revoked.length ? "revoked" : "nothing_to_revoke");
      }
    }
    return finish([...new Set(resultados)].join(","));
  });

  for (const aviso of avisos) await avisarLiberacao(aviso);
  logger.info({ provider: PROVIDER, status, outcome }, "Webhook processado");
  return { httpStatus: 200, outcome };
}

async function avisarLiberacao({ email, sku }: { email: string; sku: string }) {
  if (sku === PRODUTO_PRINCIPAL) {
    await sendEmail({ to: email, ...welcomeEmail(`${getAppUrl()}/entrar`) });
    return;
  }
  const [produto] = await getDb().select({ name: products.name }).from(products).where(eq(products.sku, sku)).limit(1);
  await sendEmail({ to: email, ...universoLiberadoEmail(produto?.name ?? "Novo universo", `${getAppUrl()}/universos`) });
}

import "server-only";
import { and, eq, isNotNull } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/db";
import { accessEntitlements, checkoutIntents, orders, products, users, webhookEvents } from "@/db/schema";
import { PRODUTO_PRINCIPAL } from "@/content/universos/tipos";
import { getAppUrl, getHotmartHottok, getHotmartProductIds } from "@/lib/env";
import { logger } from "@/lib/logger";
import { normalizeEmail, safeEqual } from "./crypto";
import { sendEmail, universoLiberadoEmail, welcomeEmail } from "./email";

const PROVIDER = "hotmart";
const GRANT = new Set(["PURCHASE_APPROVED", "PURCHASE_COMPLETE"]);
const REVOKE = new Set(["PURCHASE_REFUNDED", "PURCHASE_CHARGEBACK", "PURCHASE_CANCELED"]);
/** Boleto ou Pix gerado: aguardando pagamento. Não libera nada. */
const PENDING = new Set(["PURCHASE_BILLET_PRINTED"]);
/** Pagamento não concluído. Não libera nada. */
const REFUSED = new Set(["PURCHASE_EXPIRED", "PURCHASE_DELAYED"]);

const payloadSchema = z.object({
  id: z.string().min(1).max(120),
  event: z.string().min(1).max(60),
  creation_date: z.number().int().positive().optional(),
  hottok: z.string().optional(),
  data: z.object({
    buyer: z.object({ email: z.email().max(254) }).optional(),
    purchase: z.object({
      transaction: z.string().min(1).max(80),
      status: z.string().max(40).optional(),
      price: z.object({ value: z.number().nonnegative() }).optional(),
      origin: z.object({ sck: z.string().max(120).optional() }).optional(),
    }).optional(),
    product: z.object({ id: z.union([z.number(), z.string()]) }).optional(),
  }),
});

export type WebhookResult = { httpStatus: number; outcome: string };
type Tx = Parameters<Parameters<ReturnType<typeof getDb>["transaction"]>[0]>[0];

/**
 * Descobre o produto interno a partir do ID da Hotmart.
 * 1) produto com esse ID no admin; 2) IDs antigos em HOTMART_PRODUCT_IDS valem como produto principal;
 * 3) sem nenhum ID configurado, a conta é de produto único (comportamento da primeira versão).
 */
async function resolverSku(tx: Tx, productId: string | null): Promise<string | null> {
  if (productId) {
    const [row] = await tx.select({ sku: products.sku }).from(products).where(eq(products.hotmartProductId, productId)).limit(1);
    if (row) return row.sku;
  }
  const legados = getHotmartProductIds();
  if (productId && legados.includes(productId)) return PRODUTO_PRINCIPAL;
  if (legados.length) return null;
  const configurados = await tx.select({ sku: products.sku }).from(products).where(isNotNull(products.hotmartProductId)).limit(1);
  return configurados.length ? null : PRODUTO_PRINCIPAL;
}

/** A intenção de checkout (parâmetro sck) liga a compra à conta, mesmo com outro e-mail no pagamento. */
async function contaDaIntencao(tx: Tx, sck: string | undefined, sku: string) {
  if (!sck || !z.uuid().safeParse(sck).success) return null;
  const [row] = await tx.select({ intentId: checkoutIntents.id, userId: users.id, email: users.email })
    .from(checkoutIntents).innerJoin(users, eq(users.id, checkoutIntents.userId))
    .where(and(eq(checkoutIntents.id, sck), eq(checkoutIntents.sku, sku))).limit(1);
  return row ?? null;
}

/**
 * Processa um webhook da Hotmart (versão 2.0.0).
 * Só a confirmação vinda do servidor da Hotmart, com o Hottok correto, libera acesso, e só ao produto comprado.
 */
export async function handleHotmartWebhook(headerHottok: string | null, body: unknown): Promise<WebhookResult> {
  const expected = getHotmartHottok();
  if (!expected) {
    logger.error("Webhook Hotmart recebido sem HOTMART_HOTTOK configurado");
    return { httpStatus: 503, outcome: "not_configured" };
  }
  const bodyHottok = typeof body === "object" && body && "hottok" in body ? String((body as { hottok: unknown }).hottok) : null;
  const received = headerHottok ?? bodyHottok;
  if (!received || !safeEqual(received, expected)) return { httpStatus: 401, outcome: "invalid_hottok" };

  const parsed = payloadSchema.safeParse(body);
  if (!parsed.success) return { httpStatus: 400, outcome: "invalid_payload" };
  const { id: eventId, event, data } = parsed.data;
  const eventAt = new Date(parsed.data.creation_date ?? Date.now());
  const productId = data.product ? String(data.product.id) : null;
  const relevante = GRANT.has(event) || REVOKE.has(event) || PENDING.has(event) || REFUSED.has(event);
  const db = getDb();

  let aviso: { email: string; sku: string } | null = null;
  const outcome = await db.transaction(async (tx) => {
    const fresh = await tx.insert(webhookEvents).values({ provider: PROVIDER, eventId, eventType: event, outcome: "processing" })
      .onConflictDoNothing().returning({ id: webhookEvents.id });
    if (!fresh.length) return "duplicate";
    const eventRowId = fresh[0].id;
    const finish = async (result: string) => {
      await tx.update(webhookEvents).set({ outcome: result }).where(eq(webhookEvents.id, eventRowId));
      return result;
    };

    const sku = await resolverSku(tx, productId);
    if (!sku) return finish("ignored_product");
    if (!data.buyer || !data.purchase || !relevante) return finish("ignored_event");

    const buyerEmail = normalizeEmail(data.buyer.email);
    const transactionId = data.purchase.transaction;
    const status = event.replace("PURCHASE_", "").toLowerCase();
    const conta = await contaDaIntencao(tx, data.purchase.origin?.sck, sku);
    const email = conta ? normalizeEmail(conta.email) : buyerEmail;
    const paidCents = data.purchase.price ? Math.round(data.purchase.price.value * 100) : null;

    const [existing] = await tx.select({ id: orders.id, lastEventAt: orders.lastEventAt }).from(orders)
      .where(and(eq(orders.provider, PROVIDER), eq(orders.transactionId, transactionId))).limit(1);
    if (existing && existing.lastEventAt > eventAt) return finish("stale");

    const valores = { status, buyerEmail, productId, sku, lastEventAt: eventAt, ...(conta && { userId: conta.userId }), ...(paidCents !== null && { paidCents }) };
    const [order] = existing
      ? await tx.update(orders).set({ ...valores, updatedAt: new Date() }).where(eq(orders.id, existing.id)).returning({ id: orders.id })
      : await tx.insert(orders).values({ provider: PROVIDER, transactionId, ...valores }).returning({ id: orders.id });
    if (conta) await tx.update(checkoutIntents).set({ orderId: order.id }).where(eq(checkoutIntents.id, conta.intentId));

    if (PENDING.has(event)) return finish("pending");
    if (REFUSED.has(event)) return finish("refused");

    if (GRANT.has(event)) {
      const [current] = await tx.select({ status: accessEntitlements.status }).from(accessEntitlements)
        .where(eq(accessEntitlements.orderId, order.id)).limit(1);
      if (current?.status === "active") return finish("already_active");
      if (current) {
        await tx.update(accessEntitlements).set({ status: "active", email, sku, revokedAt: null, revokeReason: null, grantedAt: new Date(), celebratedAt: null })
          .where(eq(accessEntitlements.orderId, order.id));
      } else {
        await tx.insert(accessEntitlements).values({ email, sku, orderId: order.id, source: PROVIDER, status: "active" });
      }
      aviso = { email, sku };
      return finish("granted");
    }

    const revoked = await tx.update(accessEntitlements).set({ status: "revoked", revokedAt: new Date(), revokeReason: status })
      .where(and(eq(accessEntitlements.orderId, order.id), eq(accessEntitlements.status, "active")))
      .returning({ id: accessEntitlements.id });
    return finish(revoked.length ? "revoked" : "nothing_to_revoke");
  });

  if (aviso) await avisarLiberacao(aviso);
  logger.info({ provider: PROVIDER, event, outcome }, "Webhook processado");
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

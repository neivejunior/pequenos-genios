import "server-only";
import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/db";
import { accessEntitlements, orders, webhookEvents } from "@/db/schema";
import { getAppUrl, getHotmartHottok, getHotmartProductIds } from "@/lib/env";
import { logger } from "@/lib/logger";
import { normalizeEmail, safeEqual } from "./crypto";
import { sendEmail, welcomeEmail } from "./email";

const PROVIDER = "hotmart";
const GRANT = new Set(["PURCHASE_APPROVED", "PURCHASE_COMPLETE"]);
const REVOKE = new Set(["PURCHASE_REFUNDED", "PURCHASE_CHARGEBACK", "PURCHASE_CANCELED"]);

const payloadSchema = z.object({
  id: z.string().min(1).max(120),
  event: z.string().min(1).max(60),
  creation_date: z.number().int().positive().optional(),
  hottok: z.string().optional(),
  data: z.object({
    buyer: z.object({ email: z.email().max(254) }).optional(),
    purchase: z.object({ transaction: z.string().min(1).max(80), status: z.string().max(40).optional() }).optional(),
    product: z.object({ id: z.union([z.number(), z.string()]) }).optional(),
  }),
});

export type WebhookResult = { httpStatus: number; outcome: string };

/**
 * Processa um webhook da Hotmart (versão 2.0.0).
 * Só a confirmação vinda do servidor da Hotmart, com o Hottok correto, libera acesso.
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
  const db = getDb();

  const record = async (outcome: string) => {
    const inserted = await db
      .insert(webhookEvents)
      .values({ provider: PROVIDER, eventId, eventType: event, outcome })
      .onConflictDoNothing()
      .returning({ id: webhookEvents.id });
    return inserted.length > 0;
  };

  const allowed = getHotmartProductIds();
  const productId = data.product ? String(data.product.id) : null;
  if (allowed.length && (!productId || !allowed.includes(productId))) {
    await record("ignored_product");
    return { httpStatus: 200, outcome: "ignored_product" };
  }
  if (!data.buyer || !data.purchase || (!GRANT.has(event) && !REVOKE.has(event))) {
    const fresh = await record("ignored_event");
    return { httpStatus: 200, outcome: fresh ? "ignored_event" : "duplicate" };
  }

  const email = normalizeEmail(data.buyer.email);
  const transactionId = data.purchase.transaction;
  const status = event.replace("PURCHASE_", "").toLowerCase();

  const outcome = await db.transaction(async (tx) => {
    const fresh = await tx
      .insert(webhookEvents)
      .values({ provider: PROVIDER, eventId, eventType: event, outcome: "processing" })
      .onConflictDoNothing()
      .returning({ id: webhookEvents.id });
    if (!fresh.length) return "duplicate";
    const eventRowId = fresh[0].id;

    const [existing] = await tx
      .select({ id: orders.id, lastEventAt: orders.lastEventAt })
      .from(orders)
      .where(and(eq(orders.provider, PROVIDER), eq(orders.transactionId, transactionId)))
      .limit(1);

    let result: string;
    if (existing && existing.lastEventAt > eventAt) {
      result = "stale";
    } else {
      const [order] = existing
        ? await tx.update(orders).set({ status, buyerEmail: email, productId, lastEventAt: eventAt, updatedAt: new Date() })
          .where(eq(orders.id, existing.id)).returning({ id: orders.id })
        : await tx.insert(orders).values({ provider: PROVIDER, transactionId, buyerEmail: email, productId, status, lastEventAt: eventAt })
          .returning({ id: orders.id });

      if (GRANT.has(event)) {
        const [current] = await tx.select({ status: accessEntitlements.status }).from(accessEntitlements)
          .where(eq(accessEntitlements.orderId, order.id)).limit(1);
        if (current?.status === "active") {
          result = "already_active";
        } else if (current) {
          await tx.update(accessEntitlements).set({ status: "active", email, revokedAt: null, revokeReason: null, grantedAt: new Date() })
            .where(eq(accessEntitlements.orderId, order.id));
          result = "granted";
        } else {
          await tx.insert(accessEntitlements).values({ email, orderId: order.id, source: PROVIDER, status: "active" });
          result = "granted";
        }
      } else {
        const revoked = await tx.update(accessEntitlements)
          .set({ status: "revoked", revokedAt: new Date(), revokeReason: status })
          .where(and(eq(accessEntitlements.orderId, order.id), eq(accessEntitlements.status, "active")))
          .returning({ id: accessEntitlements.id });
        result = revoked.length ? "revoked" : "nothing_to_revoke";
      }
    }
    await tx.update(webhookEvents).set({ outcome: result }).where(eq(webhookEvents.id, eventRowId));
    return result;
  });

  if (outcome === "granted") {
    await sendEmail({ to: email, ...welcomeEmail(`${getAppUrl()}/entrar`) });
  }
  logger.info({ provider: PROVIDER, event, outcome }, "Webhook processado");
  return { httpStatus: 200, outcome };
}

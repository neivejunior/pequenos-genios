import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { eq } from "drizzle-orm";
import { accessEntitlements, webhookEvents } from "@/db/schema";
import { createTestDatabase } from "@/test/db";

vi.mock("server-only", () => ({}));
vi.mock("./email", () => ({ sendEmail: vi.fn().mockResolvedValue({ sent: true }), welcomeEmail: () => ({ subject: "", html: "", text: "" }) }));

const { handleHotmartWebhook } = await import("./hotmart");
const { hasActiveAccess } = await import("./access");

const HOTTOK = "segredo-de-teste-123";
let ctx: Awaited<ReturnType<typeof createTestDatabase>>;

function evento(event: string, id: string, extra: { email?: string; tx?: string; at?: number; product?: number } = {}) {
  return {
    id, event, version: "2.0.0", creation_date: extra.at ?? Date.now(),
    data: {
      buyer: { email: extra.email ?? "Mae@Exemplo.com" },
      purchase: { transaction: extra.tx ?? "HP123", status: "APPROVED" },
      product: { id: extra.product ?? 555 },
    },
  };
}

beforeEach(async () => {
  vi.stubEnv("HOTMART_HOTTOK", HOTTOK);
  vi.stubEnv("HOTMART_PRODUCT_IDS", "");
  vi.stubEnv("ADMIN_EMAILS", "");
  ctx = await createTestDatabase();
});
afterEach(async () => {
  await ctx.close();
  vi.unstubAllEnvs();
});

describe("webhook da Hotmart", () => {
  it("recusa sem o Hottok correto e não libera acesso", async () => {
    expect((await handleHotmartWebhook(null, evento("PURCHASE_APPROVED", "e1"))).httpStatus).toBe(401);
    expect((await handleHotmartWebhook("errado", evento("PURCHASE_APPROVED", "e1"))).httpStatus).toBe(401);
    expect(await hasActiveAccess("mae@exemplo.com")).toBe(false);
  });

  it("fica indisponível (503) quando o Hottok não está configurado", async () => {
    vi.stubEnv("HOTMART_HOTTOK", "");
    expect((await handleHotmartWebhook(HOTTOK, evento("PURCHASE_APPROVED", "e1"))).httpStatus).toBe(503);
  });

  it("libera acesso na compra aprovada, com e-mail normalizado", async () => {
    const r = await handleHotmartWebhook(HOTTOK, evento("PURCHASE_APPROVED", "e1"));
    expect(r).toEqual({ httpStatus: 200, outcome: "granted" });
    expect(await hasActiveAccess("mae@exemplo.com")).toBe(true);
  });

  it("aceita o Hottok no corpo (formato antigo)", async () => {
    const r = await handleHotmartWebhook(null, { ...evento("PURCHASE_APPROVED", "e1"), hottok: HOTTOK });
    expect(r.outcome).toBe("granted");
  });

  it("ignora eventos repetidos", async () => {
    await handleHotmartWebhook(HOTTOK, evento("PURCHASE_APPROVED", "e1"));
    const again = await handleHotmartWebhook(HOTTOK, evento("PURCHASE_APPROVED", "e1"));
    expect(again.outcome).toBe("duplicate");
    expect(await ctx.db.select().from(accessEntitlements)).toHaveLength(1);
  });

  it("revoga no reembolso e no chargeback", async () => {
    const t0 = Date.now() - 10_000;
    await handleHotmartWebhook(HOTTOK, evento("PURCHASE_APPROVED", "e1", { at: t0 }));
    const r = await handleHotmartWebhook(HOTTOK, evento("PURCHASE_REFUNDED", "e2", { at: t0 + 5_000 }));
    expect(r.outcome).toBe("revoked");
    expect(await hasActiveAccess("mae@exemplo.com")).toBe(false);

    await handleHotmartWebhook(HOTTOK, evento("PURCHASE_APPROVED", "e3", { tx: "HP999", at: t0 }));
    expect((await handleHotmartWebhook(HOTTOK, evento("PURCHASE_CHARGEBACK", "e4", { tx: "HP999", at: t0 + 1 }))).outcome).toBe("revoked");
  });

  it("não reativa com um evento atrasado mais antigo que o reembolso", async () => {
    const t0 = Date.now() - 10_000;
    await handleHotmartWebhook(HOTTOK, evento("PURCHASE_REFUNDED", "e2", { at: t0 + 5_000 }));
    const late = await handleHotmartWebhook(HOTTOK, evento("PURCHASE_APPROVED", "e1", { at: t0 }));
    expect(late.outcome).toBe("stale");
    expect(await hasActiveAccess("mae@exemplo.com")).toBe(false);
  });

  it("mantém o acesso se a pessoa tiver outra compra ativa", async () => {
    await handleHotmartWebhook(HOTTOK, evento("PURCHASE_APPROVED", "e1", { tx: "A" }));
    await handleHotmartWebhook(HOTTOK, evento("PURCHASE_APPROVED", "e2", { tx: "B" }));
    await handleHotmartWebhook(HOTTOK, evento("PURCHASE_REFUNDED", "e3", { tx: "A" }));
    expect(await hasActiveAccess("mae@exemplo.com")).toBe(true);
  });

  it("ignora produtos fora da lista configurada", async () => {
    vi.stubEnv("HOTMART_PRODUCT_IDS", "111, 222");
    const r = await handleHotmartWebhook(HOTTOK, evento("PURCHASE_APPROVED", "e1", { product: 999 }));
    expect(r.outcome).toBe("ignored_product");
    expect(await hasActiveAccess("mae@exemplo.com")).toBe(false);
    expect((await handleHotmartWebhook(HOTTOK, evento("PURCHASE_APPROVED", "e2", { product: 222 }))).outcome).toBe("granted");
  });

  it("registra eventos que não mexem no acesso, sem guardar dados pessoais", async () => {
    const r = await handleHotmartWebhook(HOTTOK, evento("PURCHASE_BILLET_PRINTED", "e9"));
    expect(r.outcome).toBe("ignored_event");
    const [row] = await ctx.db.select().from(webhookEvents).where(eq(webhookEvents.eventId, "e9"));
    expect(JSON.stringify(row)).not.toContain("exemplo.com");
  });

  it("rejeita payload malformado", async () => {
    expect((await handleHotmartWebhook(HOTTOK, { event: "PURCHASE_APPROVED" })).httpStatus).toBe(400);
  });
});

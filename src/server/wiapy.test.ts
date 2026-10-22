import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { eq } from "drizzle-orm";
import { accessEntitlements, checkoutIntents, orders, products, users, webhookEvents } from "@/db/schema";
import { createTestDatabase } from "@/test/db";

vi.mock("server-only", () => ({}));
vi.mock("./email", () => ({ sendEmail: vi.fn().mockResolvedValue({ sent: true }), welcomeEmail: () => ({ subject: "", html: "", text: "" }), universoLiberadoEmail: () => ({ subject: "", html: "", text: "" }) }));

const { handleWiapyWebhook } = await import("./wiapy");
const { hasActiveAccess, skusAtivos } = await import("./access");

const TOKEN = "segredo-de-teste-123";
const PRINCIPAL = "66df9e14dbebe565ee587fc3";
const INGLES = "67ddba018866dea35e314915";
let ctx: Awaited<ReturnType<typeof createTestDatabase>>;

/** Webhook como JSON solto, para simular formatos que a Wiapy pode mandar. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Bruto = Record<string, any>;
type Extra = { pagamento?: string; email?: string; at?: number; produtos?: string[]; intencao?: string; valor?: number };

/** Formato do webhook da Wiapy (documentação oficial), com os campos que o app usa. */
function evento(status: string, extra: Extra = {}) {
  const quando = new Date(extra.at ?? Date.now()).toISOString();
  return {
    payment: {
      id: extra.pagamento ?? "680bb49dcc58d1620569cb2e", status, amount: 2700, payment_method: "pix", type: "payment",
      installments: 0, fee: 190, dt_create: quando, dt_update: quando,
    },
    subscription: {},
    customer: { id: "c1", name: "Mãe", email: extra.email ?? "Mae@Exemplo.com", mobile_phone: "(11) 99999-9999", document: "000" },
    checkout: { id: "ck1", title: "Pequenos Gênios", amount: extra.valor ?? 2700, orderbump: [] },
    products: (extra.produtos ?? [PRINCIPAL]).map((id) => ({ id, title: "Produto", type: "Externo", itens: [] })),
    tracking: { ip: null, useragent: null, utm_source: null, utm_content: extra.intencao ?? null },
  };
}

beforeEach(async () => {
  vi.stubEnv("WIAPY_TOKEN", TOKEN);
  vi.stubEnv("ADMIN_EMAILS", "");
  ctx = await createTestDatabase();
  await ctx.db.update(products).set({ wiapyProductId: PRINCIPAL }).where(eq(products.sku, "pequenos_genios"));
  await ctx.db.update(products).set({ wiapyProductId: INGLES }).where(eq(products.sku, "little_geniuses"));
});
afterEach(async () => {
  await ctx.close();
  vi.unstubAllEnvs();
});

describe("webhook da Wiapy", () => {
  it("recusa sem o token correto e não libera acesso", async () => {
    expect((await handleWiapyWebhook(null, evento("paid"))).httpStatus).toBe(401);
    expect((await handleWiapyWebhook("errado", evento("paid"))).httpStatus).toBe(401);
    expect(await hasActiveAccess("mae@exemplo.com")).toBe(false);
  });

  it("fica indisponível (503) quando o token não está configurado", async () => {
    vi.stubEnv("WIAPY_TOKEN", "");
    expect((await handleWiapyWebhook(TOKEN, evento("paid"))).httpStatus).toBe(503);
  });

  it("libera acesso no pagamento aprovado, com e-mail normalizado e valor pago", async () => {
    expect(await handleWiapyWebhook(TOKEN, evento("paid"))).toEqual({ httpStatus: 200, outcome: "granted" });
    expect(await hasActiveAccess("mae@exemplo.com")).toBe(true);
    const [pedido] = await ctx.db.select().from(orders);
    expect(pedido).toMatchObject({ provider: "wiapy", sku: "pequenos_genios", status: "paid", paidCents: 2700 });
  });

  it("aceita o token no formato Bearer", async () => {
    expect((await handleWiapyWebhook(`Bearer ${TOKEN}`, evento("paid"))).outcome).toBe("granted");
  });

  it("ignora notificações repetidas", async () => {
    await handleWiapyWebhook(TOKEN, evento("paid"));
    expect((await handleWiapyWebhook(TOKEN, evento("paid"))).outcome).toBe("duplicate");
    expect(await ctx.db.select().from(accessEntitlements)).toHaveLength(1);
  });

  it("revoga no reembolso e no chargeback", async () => {
    const t0 = Date.now() - 10_000;
    await handleWiapyWebhook(TOKEN, evento("paid", { at: t0 }));
    expect((await handleWiapyWebhook(TOKEN, evento("refunded", { at: t0 + 5_000 }))).outcome).toBe("revoked");
    expect(await hasActiveAccess("mae@exemplo.com")).toBe(false);

    await handleWiapyWebhook(TOKEN, evento("paid", { pagamento: "P2", at: t0 }));
    expect((await handleWiapyWebhook(TOKEN, evento("chargedback", { pagamento: "P2", at: t0 + 1 }))).outcome).toBe("revoked");
    expect(await hasActiveAccess("mae@exemplo.com")).toBe(false);
  });

  it("não reativa com uma notificação atrasada mais antiga que o reembolso", async () => {
    const t0 = Date.now() - 10_000;
    await handleWiapyWebhook(TOKEN, evento("refunded", { at: t0 + 5_000 }));
    expect((await handleWiapyWebhook(TOKEN, evento("paid", { at: t0 }))).outcome).toBe("stale");
    expect(await hasActiveAccess("mae@exemplo.com")).toBe(false);
  });

  it("mantém o acesso se a pessoa tiver outra compra ativa", async () => {
    await handleWiapyWebhook(TOKEN, evento("paid", { pagamento: "A" }));
    await handleWiapyWebhook(TOKEN, evento("paid", { pagamento: "B" }));
    await handleWiapyWebhook(TOKEN, evento("refunded", { pagamento: "A" }));
    expect(await hasActiveAccess("mae@exemplo.com")).toBe(true);
  });

  it("ignora produto que não está ligado no admin", async () => {
    expect((await handleWiapyWebhook(TOKEN, evento("paid", { produtos: ["outro"] }))).outcome).toBe("ignored_product");
    expect(await hasActiveAccess("mae@exemplo.com")).toBe(false);
  });

  it("carrinho abandonado não mexe em nada", async () => {
    const abandonado = { ...evento("paid"), payment: null, subscription: null, products: null, tracking: null };
    expect(await handleWiapyWebhook(TOKEN, abandonado)).toEqual({ httpStatus: 200, outcome: "ignored_event" });
    expect(await ctx.db.select().from(orders)).toHaveLength(0);
  });

  it("registra status desconhecido sem guardar dados pessoais", async () => {
    expect((await handleWiapyWebhook(TOKEN, evento("algo_novo"))).outcome).toBe("ignored_event");
    const [row] = await ctx.db.select().from(webhookEvents);
    expect(JSON.stringify(row)).not.toContain("exemplo.com");
  });

  it("rejeita payload malformado", async () => {
    expect((await handleWiapyWebhook(TOKEN, { payment: { status: "paid" }, customer: { email: "x" } })).httpStatus).toBe(400);
  });

  it("libera venda real vinda de anúncio: ids numéricos, valor em texto, UTM longa e e-mail com espaços", async () => {
    const e: Bruto = JSON.parse(JSON.stringify(evento("paid")));
    e.payment.id = 987654321;
    e.products = [{ id: PRINCIPAL, title: "Pequenos Gênios" }];
    e.customer.email = "  Mae@Exemplo.com ";
    e.checkout.amount = "27.00";
    e.tracking.utm_content = "Criativo 01 - Mãe na sala - Hook QI alto|120212345678900000|Conjunto aberto 25-45 mulheres|120212345678900001".repeat(2);
    e.tracking.utm_source = "FB";
    expect(await handleWiapyWebhook(TOKEN, e)).toEqual({ httpStatus: 200, outcome: "granted" });
    expect(await hasActiveAccess("mae@exemplo.com")).toBe(true);
    const [pedido] = await ctx.db.select().from(orders);
    expect(pedido).toMatchObject({ transactionId: "987654321:pequenos_genios", paidCents: null });
  });

  it("um campo opcional em formato inesperado não impede a liberação", async () => {
    const e: Bruto = JSON.parse(JSON.stringify(evento("paid")));
    e.tracking = "sem rastreio";
    e.checkout = { amount: { valor: 27 } };
    e.payment.dt_update = 1761148800;
    expect((await handleWiapyWebhook(TOKEN, e)).outcome).toBe("granted");
  });
});

describe("webhook da Wiapy com vários produtos", () => {
  it("libera só o produto comprado", async () => {
    expect((await handleWiapyWebhook(TOKEN, evento("paid", { produtos: [INGLES], valor: 9700 }))).outcome).toBe("granted");
    expect([...(await skusAtivos("mae@exemplo.com"))]).toEqual(["little_geniuses"]);
  });

  it("um pagamento com order bump libera os dois produtos, e o reembolso revoga os dois", async () => {
    expect((await handleWiapyWebhook(TOKEN, evento("paid", { produtos: [PRINCIPAL, INGLES], at: 1000 }))).outcome).toBe("granted");
    expect([...(await skusAtivos("mae@exemplo.com"))].sort()).toEqual(["little_geniuses", "pequenos_genios"]);
    expect((await ctx.db.select().from(orders)).every((o) => o.paidCents === null)).toBe(true);
    expect((await handleWiapyWebhook(TOKEN, evento("refunded", { produtos: [PRINCIPAL, INGLES], at: 2000 }))).outcome).toBe("revoked");
    expect(await hasActiveAccess("mae@exemplo.com")).toBe(false);
  });

  it("liga a compra à conta pela intenção de checkout, mesmo com outro e-mail no pagamento", async () => {
    const [conta] = await ctx.db.insert(users).values({ email: "conta@exemplo.com" }).returning({ id: users.id });
    const [intent] = await ctx.db.insert(checkoutIntents).values({ userId: conta.id, sku: "little_geniuses" }).returning({ id: checkoutIntents.id });
    await handleWiapyWebhook(TOKEN, evento("paid", { produtos: [INGLES], email: "outro@pagamento.com", intencao: intent.id }));
    expect([...(await skusAtivos("conta@exemplo.com"))]).toEqual(["little_geniuses"]);
    expect(await hasActiveAccess("outro@pagamento.com")).toBe(false);
    const [ligada] = await ctx.db.select().from(checkoutIntents).where(eq(checkoutIntents.id, intent.id));
    expect(ligada.orderId).not.toBeNull();
  });

  it("não usa a intenção de outro produto", async () => {
    const [conta] = await ctx.db.insert(users).values({ email: "conta@exemplo.com" }).returning({ id: users.id });
    const [intent] = await ctx.db.insert(checkoutIntents).values({ userId: conta.id, sku: "matematica_divertida" }).returning({ id: checkoutIntents.id });
    await handleWiapyWebhook(TOKEN, evento("paid", { produtos: [INGLES], intencao: intent.id }));
    expect(await hasActiveAccess("conta@exemplo.com")).toBe(false);
    expect([...(await skusAtivos("mae@exemplo.com"))]).toEqual(["little_geniuses"]);
  });

  it("Pix pendente e cartão recusado não liberam; o pagamento depois libera", async () => {
    expect((await handleWiapyWebhook(TOKEN, evento("unpaid", { produtos: [INGLES], at: 1000 }))).outcome).toBe("pending");
    expect((await handleWiapyWebhook(TOKEN, evento("credit_card_declined", { produtos: [INGLES], at: 2000 }))).outcome).toBe("refused");
    expect(await hasActiveAccess("mae@exemplo.com")).toBe(false);
    expect((await handleWiapyWebhook(TOKEN, evento("paid", { produtos: [INGLES], at: 3000 }))).outcome).toBe("granted");
  });

  it("reembolso de um universo não mexe no produto principal", async () => {
    await handleWiapyWebhook(TOKEN, evento("paid", { pagamento: "MAIN" }));
    await handleWiapyWebhook(TOKEN, evento("paid", { pagamento: "ING", produtos: [INGLES] }));
    await handleWiapyWebhook(TOKEN, evento("refunded", { pagamento: "ING", produtos: [INGLES] }));
    expect([...(await skusAtivos("mae@exemplo.com"))]).toEqual(["pequenos_genios"]);
    const [row] = await ctx.db.select().from(accessEntitlements).where(eq(accessEntitlements.sku, "little_geniuses"));
    expect(row.status).toBe("revoked");
  });
});

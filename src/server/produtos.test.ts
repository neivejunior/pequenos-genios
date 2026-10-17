import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { eq } from "drizzle-orm";
import { accessEntitlements, checkoutIntents, orders, products, users } from "@/db/schema";
import { createTestDatabase } from "@/test/db";

vi.mock("server-only", () => ({}));
vi.mock("next/navigation", () => ({ redirect: (url: string) => { throw new Error(`REDIRECT:${url}`); } }));
vi.mock("./session", () => ({ requireUser: vi.fn() }));

const p = await import("./produtos");
const u = await import("./universos");
const f = await import("./familia");

let ctx: Awaited<ReturnType<typeof createTestDatabase>>;
type Usuario = Parameters<typeof p.estadosDosProdutos>[0];
let mae: Usuario;

const estado = async (sku: string) => (await p.estadosDosProdutos(mae)).find((e) => e.produto.sku === sku);
const liberar = (sku: string, email = mae.email) => ctx.db.insert(accessEntitlements).values({ email, sku, source: "manual", status: "active" });
const pedido = (sku: string, status: string, tx: string) =>
  ctx.db.insert(orders).values({ provider: "wiapy", transactionId: tx, buyerEmail: mae.email, sku, status, lastEventAt: new Date() });

beforeEach(async () => {
  vi.stubEnv("ADMIN_EMAILS", "");
  ctx = await createTestDatabase();
  const [row] = await ctx.db.insert(users).values({ email: "mae@exemplo.com" }).returning({ id: users.id });
  mae = { id: row.id, email: "mae@exemplo.com", role: "parent", activeChildId: null, narration: true, reducedMotion: false };
});
afterEach(async () => {
  await ctx.close();
  vi.unstubAllEnvs();
});

describe("estados dos universos", () => {
  it("mostra os quatro produtos; sem compra, todos bloqueados", async () => {
    const lista = await p.estadosDosProdutos(mae);
    expect(lista.map((e) => e.produto.sku)).toEqual(["pequenos_genios", "pequenos_comunicadores", "matematica_divertida", "little_geniuses"]);
    expect(lista.every((e) => e.estado === "bloqueado")).toBe(true);
  });

  it("libera só o que foi comprado e comemora o universo novo uma vez", async () => {
    await liberar("pequenos_genios");
    await liberar("little_geniuses");
    expect(await estado("pequenos_genios")).toMatchObject({ estado: "liberado", celebrar: false });
    expect(await estado("little_geniuses")).toMatchObject({ estado: "liberado", celebrar: true });
    expect((await estado("matematica_divertida"))?.estado).toBe("bloqueado");
    await p.marcarComemorado(mae, "little_geniuses");
    expect((await estado("little_geniuses"))?.celebrar).toBe(false);
  });

  it("pagamento pendente fica processando e recusado não libera", async () => {
    await pedido("pequenos_comunicadores", "unpaid", "T1");
    await pedido("matematica_divertida", "credit_card_declined", "T2");
    expect((await estado("pequenos_comunicadores"))?.estado).toBe("processando");
    expect((await estado("matematica_divertida"))?.estado).toBe("recusado");
  });

  it("produto despublicado some para quem não comprou, mas continua para quem comprou", async () => {
    await ctx.db.update(products).set({ enabled: false }).where(eq(products.sku, "matematica_divertida"));
    expect(await estado("matematica_divertida")).toBeUndefined();
    await liberar("matematica_divertida");
    expect((await estado("matematica_divertida"))?.estado).toBe("liberado");
  });

  it("exige o produto no servidor e leva à apresentação quando falta", async () => {
    const { requireUser } = await import("./session");
    vi.mocked(requireUser).mockResolvedValue(mae);
    await expect(p.exigirProduto("little_geniuses")).rejects.toThrow("REDIRECT:/universos/little-geniuses/conhecer");
    await expect(p.exigirProduto("pequenos_genios")).rejects.toThrow("REDIRECT:/universos");
    await liberar("little_geniuses");
    await expect(p.exigirProduto("little_geniuses")).resolves.toEqual(mae);
  });
});

describe("checkout", () => {
  it("sem link configurado, não inventa checkout", async () => {
    expect(await p.iniciarCheckout(mae, "little_geniuses")).toBeNull();
    expect(await ctx.db.select().from(checkoutIntents)).toHaveLength(0);
  });

  it("cria a intenção e manda o id no parâmetro de rastreio que a Wiapy devolve", async () => {
    await ctx.db.update(products).set({ checkoutUrl: "https://wiapy.com/checkout/ABC123?off=x" }).where(eq(products.sku, "little_geniuses"));
    const url = new URL((await p.iniciarCheckout(mae, "little_geniuses"))!);
    const [intent] = await ctx.db.select().from(checkoutIntents);
    expect(url.origin + url.pathname).toBe("https://wiapy.com/checkout/ABC123");
    expect(url.searchParams.get("off")).toBe("x");
    expect(url.searchParams.get("utm_content")).toBe(intent.id);
    expect(url.searchParams.get("email")).toBe("mae@exemplo.com");
    expect(intent).toMatchObject({ userId: mae.id, sku: "little_geniuses" });
  });

  it("recusa links sem https e produtos já liberados", async () => {
    await ctx.db.update(products).set({ checkoutUrl: "http://inseguro.com" }).where(eq(products.sku, "little_geniuses"));
    expect(await p.iniciarCheckout(mae, "little_geniuses")).toBeNull();
    await ctx.db.update(products).set({ checkoutUrl: "https://wiapy.com/checkout/X" }).where(eq(products.sku, "little_geniuses"));
    await liberar("little_geniuses");
    expect(await p.iniciarCheckout(mae, "little_geniuses")).toBeNull();
  });
});

describe("progresso nos universos", () => {
  it("guarda separado por produto, só com o produto liberado e só para a criança da família", async () => {
    const crianca = await f.criarCrianca(mae.id, { nickname: "Bia", age: 5, goals: [], timePreference: "livre" });
    expect(await u.registrarItemDoUniverso(mae, crianca, "little_geniuses", "lg-colors-cards-plus")).toBe(false);
    await liberar("little_geniuses");
    expect(await u.registrarItemDoUniverso(mae, crianca, "little_geniuses", "nao-existe")).toBe(false);
    expect(await u.registrarItemDoUniverso(mae, crianca, "little_geniuses", "pc-quem-faz-esse-som")).toBe(false);
    expect(await u.registrarItemDoUniverso(mae, crianca, "little_geniuses", "lg-colors-cards-plus")).toBe(true);
    expect(await u.registrarItemDoUniverso(mae, crianca, "little_geniuses", "lg-colors-cards-plus")).toBe(true);
    expect((await u.progressoNoUniverso(mae.id, crianca, "little_geniuses")).get("lg-colors-cards-plus")).toBe(2);
    expect((await f.historicoDaCrianca(crianca)).conclusoes).toHaveLength(0);

    const [outra] = await ctx.db.insert(users).values({ email: "outra@exemplo.com" }).returning({ id: users.id });
    const intrusa = { ...mae, id: outra.id, email: "outra@exemplo.com" };
    await liberar("little_geniuses", "outra@exemplo.com");
    expect(await u.registrarItemDoUniverso(intrusa, crianca, "little_geniuses", "lg-colors-cards-plus")).toBe(false);
    expect((await u.progressoNoUniverso(outra.id, crianca, "little_geniuses")).size).toBe(0);
  });
});

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { activityCompletions, activityFavorites, journeyProgress, users } from "@/db/schema";
import { createTestDatabase } from "@/test/db";

vi.mock("server-only", () => ({}));

const f = await import("./familia");

let ctx: Awaited<ReturnType<typeof createTestDatabase>>;
let mae: string;
let estranho: string;

beforeEach(async () => {
  ctx = await createTestDatabase();
  const rows = await ctx.db.insert(users).values([{ email: "mae@exemplo.com" }, { email: "outro@exemplo.com" }]).returning({ id: users.id });
  [mae, estranho] = rows.map((r) => r.id);
});
afterEach(async () => ctx.close());

const perfil = { nickname: "Maria", age: 3, goals: ["fala"], timePreference: "10" as const };

describe("perfis infantis", () => {
  it("cria, lista, edita e torna ativa a criança do responsável", async () => {
    const id = await f.criarCrianca(mae, perfil);
    expect((await f.listarCriancas(mae)).map((c) => c.nickname)).toEqual(["Maria"]);
    expect(await f.atualizarCrianca(mae, id, { ...perfil, age: 6 })).toBe(true);
    expect((await f.obterCrianca(mae, id))?.age).toBe(6);
    const outra = await f.criarCrianca(mae, { ...perfil, nickname: "Pedro" });
    const { ativa } = await f.criancaAtiva(mae, outra);
    expect(ativa?.nickname).toBe("Pedro");
  });

  it("aceita todas as idades de 2 a 7 e recusa fora disso", () => {
    for (const age of [2, 3, 4, 5, 6, 7]) expect(f.perfilSchema.safeParse({ ...perfil, age }).success).toBe(true);
    for (const age of [1, 8, 3.5]) expect(f.perfilSchema.safeParse({ ...perfil, age }).success).toBe(false);
    expect(f.perfilSchema.safeParse({ ...perfil, nickname: "   " }).success).toBe(false);
  });

  it("impede que outro responsável veja ou altere a criança", async () => {
    const id = await f.criarCrianca(mae, perfil);
    expect(await f.obterCrianca(estranho, id)).toBeNull();
    expect(await f.atualizarCrianca(estranho, id, { ...perfil, nickname: "X" })).toBe(false);
    expect(await f.excluirCrianca(estranho, id)).toBe(false);
    expect(await f.escolherCrianca(estranho, id)).toBe(false);
    expect(await f.registrarConclusao(estranho, id, "que-animal-e-esse")).toBe(false);
    expect(await f.alternarFavorito(estranho, id, "que-animal-e-esse")).toBeNull();
    expect(await f.marcarDia(estranho, id, 1, "concluido")).toBe(false);
    expect((await f.obterCrianca(mae, id))?.nickname).toBe("Maria");
  });

  it("recusa atividades inexistentes e ids inválidos", async () => {
    const id = await f.criarCrianca(mae, perfil);
    expect(await f.registrarConclusao(mae, id, "nao-existe")).toBe(false);
    expect(await f.obterCrianca(mae, "nao-e-uuid")).toBeNull();
    expect(await f.marcarDia(mae, id, 31, "concluido")).toBe(false);
  });

  it("registra histórico, favoritos e jornada, e apaga tudo ao excluir o perfil", async () => {
    const id = await f.criarCrianca(mae, perfil);
    expect(await f.registrarConclusao(mae, id, "que-animal-e-esse")).toBe(true);
    expect(await f.registrarConclusao(mae, id, "que-animal-e-esse")).toBe(true);
    expect(await f.alternarFavorito(mae, id, "formas-iguais")).toBe(true);
    expect(await f.marcarDia(mae, id, 1, "concluido")).toBe(true);
    expect(await f.marcarDia(mae, id, 2, "pulado")).toBe(true);

    const h = await f.historicoDaCrianca(id);
    expect(h.conclusoes).toHaveLength(2);
    expect(h.favoritos).toEqual(["formas-iguais"]);
    const crianca = (await f.obterCrianca(mae, id))!;
    expect(crianca.journeyStartedAt).not.toBeNull();
    const { dias } = await f.progressoDaJornada(crianca);
    expect(Object.fromEntries(dias)).toEqual({ 1: "concluido", 2: "pulado" });

    expect(await f.marcarDia(mae, id, 2, "pendente")).toBe(true);
    expect((await f.progressoDaJornada(crianca)).dias.has(2)).toBe(false);
    expect(await f.alternarFavorito(mae, id, "formas-iguais")).toBe(false);

    expect(await f.excluirCrianca(mae, id)).toBe(true);
    expect(await ctx.db.select().from(activityCompletions)).toHaveLength(0);
    expect(await ctx.db.select().from(activityFavorites)).toHaveLength(0);
    expect(await ctx.db.select().from(journeyProgress)).toHaveLength(0);
  });

  it("separa o progresso da jornada por trilha quando a idade muda", async () => {
    const id = await f.criarCrianca(mae, perfil);
    await f.marcarDia(mae, id, 1, "concluido");
    await f.atualizarCrianca(mae, id, { ...perfil, age: 5 });
    const crianca = (await f.obterCrianca(mae, id))!;
    expect((await f.progressoDaJornada(crianca)).dias.size).toBe(0);
  });

  it("limita a 6 crianças por conta", async () => {
    for (let i = 0; i < 6; i++) await f.criarCrianca(mae, { ...perfil, nickname: `C${i}` });
    await expect(f.criarCrianca(mae, perfil)).rejects.toThrow();
  });

  it("o resumo da família mostra só as crianças e os downloads do próprio responsável", async () => {
    const id = await f.criarCrianca(mae, perfil);
    await f.criarCrianca(estranho, { ...perfil, nickname: "Outro" });
    const slug = (await import("@/content/atividades")).ATIVIDADES[0].slug;
    await f.registrarConclusao(mae, id, slug);
    await f.marcarDia(mae, id, 1, "concluido");
    await f.registrarDownload(mae, "eu-consigo", "colorida");
    await f.registrarDownload(estranho, "inventores-de-ideias", "colorida");

    const resumo = await f.resumoDaFamilia(mae);
    expect(resumo.map((r) => r.crianca.nickname)).toEqual(["Maria"]);
    expect(resumo[0].historico.conclusoes.map((c) => c.slug)).toEqual([slug]);
    expect(resumo[0].diasJornada).toBe(1);
    expect((await f.downloadsRecentes(mae)).map((d) => d.slug)).toEqual(["eu-consigo"]);
  });
});

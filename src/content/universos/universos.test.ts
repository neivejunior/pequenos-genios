import { describe, expect, it, vi } from "vitest";
import { figuraExiste } from "@/art/figuras";
import { products } from "@/db/schema";
import { verificarAtividade } from "@/test/atividade";
import { createTestDatabase } from "@/test/db";
import { ATIVIDADES } from "../atividades";
import { cadernoPorSlug } from "../cadernos";
import { trilhaDaIdade } from "../tipos";
import { itemDoUniverso, PRODUTO_PRINCIPAL, TODOS_OS_CADERNOS_DE_UNIVERSOS, UNIVERSOS } from ".";

vi.mock("server-only", () => ({}));

const ADICIONAIS = UNIVERSOS.filter((u) => u.sku !== PRODUTO_PRINCIPAL);
const TODAS = ADICIONAIS.flatMap((u) => u.atividades);

describe("universos", () => {
  it("os quatro produtos do banco têm conteúdo, com SKUs e endereços únicos", async () => {
    const ctx = await createTestDatabase();
    const banco = (await ctx.db.select({ sku: products.sku }).from(products)).map((p) => p.sku).sort();
    await ctx.close();
    expect(banco).toEqual(UNIVERSOS.map((u) => u.sku).sort());
    expect(new Set(UNIVERSOS.map((u) => u.slug)).size).toBe(UNIVERSOS.length);
    for (const u of UNIVERSOS) for (const f of u.figuras) expect(figuraExiste(f), f).toBe(true);
  });

  it("as atividades dos universos têm slugs únicos e não colidem com o produto principal", () => {
    const slugs = TODAS.map((a) => a.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const s of slugs) expect(ATIVIDADES.some((a) => a.slug === s), s).toBe(false);
    for (const s of slugs) expect(s).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    expect(TODAS.length).toBe(364);
  });

  it.each(TODAS.map((a) => [a.slug, a] as const))("%s está completa e coerente", (_, a) => verificarAtividade(a));

  it.each(ADICIONAIS.map((u) => [u.sku, u] as const))("%s organiza o conteúdo por trilha, com prévias válidas", (_, u) => {
    for (const s of u.previas) expect(itemDoUniverso(u, s), s).toBeDefined();
    const usados = new Set<string>();
    if (u.programa) {
      expect(u.programa.dias.map((d) => d.dia)).toEqual(u.programa.dias.map((_, k) => k + 1));
      expect(u.programa.dias.length, "programa completo").toBe(u.programa.totalDias);
      for (const d of u.programa.dias) for (const t of ["exploradores", "descobridores"] as const) {
        const a = itemDoUniverso(u, d.itens[t]);
        expect(a?.trilha, `${u.sku} dia ${d.dia} ${t}`).toBe(t);
        usados.add(d.itens[t]);
      }
    }
    if (u.mundos) {
      expect(u.mundos.lista.length, "todos os mundos prontos").toBe(u.mundos.total);
      for (const m of u.mundos.lista) for (const t of ["exploradores", "descobridores"] as const) for (const s of m.itens[t]) {
        expect(itemDoUniverso(u, s)?.trilha, s).toBe(t);
        usados.add(s);
      }
    }
    expect(usados.size, "toda atividade do universo aparece no programa ou num mundo").toBe(u.atividades.length);
    const titulos = u.atividades.map((a) => a.titulo);
    expect(titulos.filter((t, k) => titulos.indexOf(t) !== k), "títulos repetidos").toEqual([]);
    for (const a of u.atividades) expect(trilhaDaIdade(a.idadeMax)).toBe(a.trilha);
  });

  it("os materiais em PDF dos universos são exclusivos e não se confundem com os cadernos principais", () => {
    for (const c of TODOS_OS_CADERNOS_DE_UNIVERSOS) {
      expect(c.universo, c.slug).toBeDefined();
      expect(cadernoPorSlug(c.slug), c.slug).toBeUndefined();
    }
  });
});

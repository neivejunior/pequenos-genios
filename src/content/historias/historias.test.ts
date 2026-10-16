import { describe, expect, it } from "vitest";
import { figuraExiste } from "@/art/figuras";
import { MUNDOS } from "../mundos";
import { figurasDaHistoria, HISTORIAS } from ".";

describe("30 histórias", () => {
  it("são 30, metade para cada trilha e cinco por mundo", () => {
    expect(HISTORIAS).toHaveLength(30);
    expect(HISTORIAS.filter((h) => h.trilha === "exploradores")).toHaveLength(15);
    for (const m of MUNDOS) expect(HISTORIAS.filter((h) => h.mundo === m.slug), m.slug).toHaveLength(5);
  });

  it("têm slugs e títulos únicos e slugs só com letras simples", () => {
    expect(new Set(HISTORIAS.map((h) => h.slug)).size).toBe(30);
    expect(new Set(HISTORIAS.map((h) => h.titulo)).size).toBe(30);
    for (const h of HISTORIAS) expect(h.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it.each(HISTORIAS.map((h) => [h.slug, h] as const))("%s tem páginas, uma pergunta e figuras válidas", (_, h) => {
    expect(h.paginas.length).toBeGreaterThanOrEqual(h.trilha === "exploradores" ? 4 : 5);
    expect(h.paginas.filter((p) => p.pergunta)).toHaveLength(1);
    expect(h.perguntas.length).toBeGreaterThanOrEqual(3);
    for (const p of h.paginas) {
      for (const f of [...p.figuras, ...(p.pergunta?.opcoes ?? [])]) expect(figuraExiste(f), f).toBe(true);
      if (p.pergunta?.certa !== undefined) expect(p.pergunta.certa).toBeLessThan(p.pergunta.opcoes.length);
    }
    expect(figurasDaHistoria(h).length).toBeGreaterThan(0);
  });
});

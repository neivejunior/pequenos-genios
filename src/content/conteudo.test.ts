import { describe, expect, it } from "vitest";
import { ATIVIDADES } from "./atividades";
import { atividadeDoDia, JORNADAS } from "./jornada";
import { MUNDOS } from "./mundos";
import { verificarAtividade } from "@/test/atividade";
import { IDADES, trilhaDaIdade } from "./tipos";

describe("catálogo de atividades", () => {
  it("tem 180 atividades com slugs e títulos únicos, 30 por mundo e 15 por trilha", () => {
    expect(ATIVIDADES).toHaveLength(180);
    expect(new Set(ATIVIDADES.map((a) => a.slug)).size).toBe(180);
    for (const mundo of MUNDOS) {
      const doMundo = ATIVIDADES.filter((a) => a.mundo === mundo.slug);
      expect(doMundo, mundo.slug).toHaveLength(30);
      expect(doMundo.filter((a) => a.trilha === "exploradores"), mundo.slug).toHaveLength(15);
      expect(new Set(doMundo.map((a) => a.titulo)).size, mundo.slug).toBe(30);
    }
  });

  it("tem variedade real de mecânicas e de formatos", () => {
    const mecanicas = new Set(ATIVIDADES.map((a) => a.jogo?.tipo).filter(Boolean));
    expect(mecanicas.size).toBeGreaterThanOrEqual(14);
    expect(ATIVIDADES.filter((a) => a.formatos.includes("tela")).length).toBeGreaterThanOrEqual(60);
    expect(ATIVIDADES.filter((a) => !a.formatos.includes("tela")).length).toBeGreaterThanOrEqual(60);
  });

  it.each(ATIVIDADES.map((a) => [a.slug, a] as const))("%s está completa e coerente", (_, a) => {
    verificarAtividade(a);
  });
});

describe("jornada de 30 dias", () => {
  it.each(["exploradores", "descobridores"] as const)("%s usa 30 atividades diferentes da própria trilha", (trilha) => {
    const lista = JORNADAS[trilha];
    expect(lista).toHaveLength(30);
    expect(new Set(lista.map((d) => d.atividade)).size).toBe(30);
    for (const d of lista) expect(ATIVIDADES.find((a) => a.slug === d.atividade)?.trilha, d.atividade).toBe(trilha);
  });

  it.each([...IDADES])("para %i anos, todo dia tem uma atividade adequada à idade exata", (idade) => {
    const trilha = trilhaDaIdade(idade);
    for (let dia = 1; dia <= 30; dia++) {
      const { atividade } = atividadeDoDia(trilha, dia, idade);
      expect(idade, `${trilha} dia ${dia}: ${atividade.slug}`).toBeGreaterThanOrEqual(atividade.idadeMin);
      expect(idade, `${trilha} dia ${dia}: ${atividade.slug}`).toBeLessThanOrEqual(atividade.idadeMax);
    }
  });
});

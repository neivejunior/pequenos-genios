import { describe, expect, it } from "vitest";
import { recomendar, sugestaoDeEquilibrio } from "./recomendacao";
import { IDADES, trilhaDaIdade } from "@/content/tipos";

const vazio = { conclusoes: [], favoritos: [] };
const hoje = new Date("2026-10-16T12:00:00Z");

describe("recomendações", () => {
  it.each([...IDADES])("aos %i anos, recomenda só atividades da trilha e prioriza a idade exata", (idade) => {
    const lista = recomendar({ age: idade, goals: [], timePreference: "livre" }, vazio, hoje);
    expect(lista).toHaveLength(6);
    for (const a of lista) {
      expect(a.trilha).toBe(trilhaDaIdade(idade));
      expect(idade).toBeGreaterThanOrEqual(a.idadeMin);
      expect(idade).toBeLessThanOrEqual(a.idadeMax);
    }
  });

  it("prioriza os mundos dos objetivos escolhidos", () => {
    const lista = recomendar({ age: 4, goals: ["sentimentos"], timePreference: "livre" }, vazio, hoje, 3);
    expect(lista.every((a) => a.mundo === "emocoes")).toBe(true);
  });

  it("prefere atividades curtas para quem escolheu 5 minutos", () => {
    const lista = recomendar({ age: 6, goals: [], timePreference: "5" }, vazio, hoje, 4);
    expect(lista.every((a) => a.minutos === 5)).toBe(true);
  });

  it("evita repetir o que foi feito nesta semana, sem bloquear", () => {
    const base = recomendar({ age: 3, goals: [], timePreference: "livre" }, vazio, hoje, 1)[0];
    const depois = recomendar({ age: 3, goals: [], timePreference: "livre" }, { conclusoes: [{ slug: base.slug, em: hoje }], favoritos: [] }, hoje, 1)[0];
    expect(depois.slug).not.toBe(base.slug);
  });

  it("sugere equilibrar mundos de forma descritiva", () => {
    const conclusoes = ["o-que-sumiu", "repita-as-cores", "jogo-da-memoria-dos-animais", "o-que-sumiu"].map((slug) => ({ slug, em: hoje }));
    const frase = sugestaoDeEquilibrio({ conclusoes, favoritos: [] });
    expect(frase).toContain("Mundo da Memória");
    expect(frase).not.toMatch(/intelig|QI|média/i);
    expect(sugestaoDeEquilibrio(vazio)).toBeNull();
  });
});

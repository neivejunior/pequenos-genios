import { describe, expect, it } from "vitest";
import { figuraExiste } from "@/art/figuras";
import { ATIVIDADES } from "./atividades";
import { atividadeDoDia, JORNADAS } from "./jornada";
import { MUNDOS } from "./mundos";
import { IDADES, trilhaDaIdade, type Jogo } from "./tipos";

function figurasDoJogo(jogo: Jogo): string[] {
  switch (jogo.tipo) {
    case "memoria": return jogo.figuras;
    case "escolha": return jogo.rodadas.flatMap((r) => [...r.opcoes, ...(r.modelo ? [r.modelo] : [])]);
    case "sequencia": return jogo.rodadas.flatMap((r) => r.itens);
    case "classificar": return [...jogo.grupos.map((g) => g.figura), ...jogo.itens.map((i) => i.figura)];
    case "padrao": return jogo.rodadas.flatMap((r) => [...r.sequencia, ...r.opcoes]);
    case "labirinto": return [jogo.personagem, jogo.chegada];
    case "sumiu": return jogo.figuras;
    case "associar": return jogo.pares.flat();
    case "quebracabeca": return jogo.figuras;
    case "historia": return jogo.paginas.flatMap((p) => [...p.figuras, ...(p.pergunta?.opcoes ?? [])]);
    default: return [];
  }
}

/** Busca em largura: o labirinto precisa ter caminho de S até C. */
function labirintoTemSaida(grade: string[]) {
  const linhas = grade.length;
  const colunas = grade[0].length;
  const inicio = grade.findIndex((l) => l.includes("S"));
  const fila: [number, number][] = [[inicio, grade[inicio].indexOf("S")]];
  const visto = new Set([fila[0].join()]);
  while (fila.length) {
    const [r, c] = fila.shift()!;
    if (grade[r][c] === "C") return true;
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nr = r + dr, nc = c + dc;
      if (nr < 0 || nc < 0 || nr >= linhas || nc >= colunas || grade[nr][nc] === "#" || visto.has(`${nr},${nc}`)) continue;
      visto.add(`${nr},${nc}`);
      fila.push([nr, nc]);
    }
  }
  return false;
}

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
    expect(a.idadeMin).toBeLessThanOrEqual(a.idadeMax);
    expect(trilhaDaIdade(a.idadeMin)).toBe(a.trilha);
    expect(trilhaDaIdade(a.idadeMax)).toBe(a.trilha);
    for (const campo of [a.titulo, a.habilidade, a.objetivo, a.descricao, a.paraCrianca, a.mensagemFinal]) {
      expect(campo.trim().length).toBeGreaterThan(3);
    }
    expect(a.passos.length).toBeGreaterThanOrEqual(3);
    expect(a.adaptacoes.length).toBeGreaterThanOrEqual(1);
    expect(a.perguntas.length).toBeGreaterThanOrEqual(1);
    expect(a.formatos.length).toBeGreaterThan(0);
    if (a.formatos.includes("tela")) expect(a.jogo, "atividade de tela precisa de jogo").toBeDefined();

    if (!a.jogo) return;
    for (const ref of figurasDoJogo(a.jogo)) expect(figuraExiste(ref), ref).toBe(true);
    const j = a.jogo;
    if (j.tipo === "escolha" || j.tipo === "padrao") {
      for (const r of j.rodadas) {
        expect(r.certa).toBeGreaterThanOrEqual(0);
        expect(r.certa).toBeLessThan(r.opcoes.length);
      }
    }
    if (j.tipo === "escolha") for (const r of j.rodadas) if (r.tamanhos) expect(r.tamanhos).toHaveLength(r.opcoes.length);
    if (j.tipo === "labirinto") for (const g of j.grades) {
      expect(new Set(g.map((l) => l.length)).size).toBe(1);
      expect(labirintoTemSaida(g), g.join("/")).toBe(true);
    }
    if (j.tipo === "classificar") for (const i of j.itens) expect(i.grupo).toBeLessThan(j.grupos.length);
    if (j.tipo === "memoria") for (const n of Object.values(j.pares)) expect(n).toBeLessThanOrEqual(j.figuras.length);
    if (j.tipo === "sumiu") for (const n of Object.values(j.quantidade)) expect(n).toBeLessThan(j.figuras.length);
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

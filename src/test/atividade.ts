import { expect } from "vitest";
import { figuraExiste } from "@/art/figuras";
import { trilhaDaIdade, type Atividade, type Jogo } from "@/content/tipos";

export function figurasDoJogo(jogo: Jogo): string[] {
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
    case "flashcards": return jogo.cartas.map((c) => c.figura);
    case "ouvir": return jogo.rodadas.flatMap((r) => r.opcoes);
    default: return [];
  }
}

/** Busca em largura: o labirinto precisa ter caminho de S até C. */
export function labirintoTemSaida(grade: string[]) {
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

/** Confere que a atividade está completa, coerente com a idade e com figuras e respostas válidas. */
export function verificarAtividade(a: Atividade) {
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
  if (j.tipo === "ouvir") for (const r of j.rodadas) expect(r.certa).toBeLessThan(r.opcoes.length);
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
}

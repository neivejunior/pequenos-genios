import { createElement, type ReactElement } from "react";
import { renderToBuffer, type DocumentProps } from "@react-pdf/renderer";
import { describe, expect, it } from "vitest";
import { figuraExiste } from "@/art/figuras";
import { ATIVIDADES } from "@/content/atividades";
import { CADERNOS as PRINCIPAIS, cadernoPorSlug, type PaginaCaderno } from "@/content/cadernos";
import { TODOS_OS_CADERNOS_DE_UNIVERSOS } from "@/content/universos";
import { CERTIFICADOS, nomeParaCertificado } from "@/content/certificados";
import { DocumentoCertificado } from "./certificado";
import { DocumentoCaderno } from "./documento";
import { registrarFontes } from "./estilos";

function figurasDaPagina(p: PaginaCaderno): string[] {
  switch (p.tipo) {
    case "ligue": return p.pares.flat();
    case "circule": return p.linhas.flatMap((l) => [...l.opcoes, ...(l.modelo ? [l.modelo] : [])]);
    case "padrao": return p.linhas.flat();
    case "conte": return p.linhas.map((l) => `grupo:${l.figura}:${l.n}`);
    case "colorir": return p.figuras.map((f) => f.ref);
    case "labirinto": return [p.personagem, p.chegada];
    case "rostos": return p.emocoes.map((e) => `emocao:${e}`);
    case "situacoes": return p.emocoes.map((e) => `emocao:${e}`);
    case "termometro": return p.niveis.map((n) => `emocao:${n.emocao}`);
    case "numerar": case "copie": return p.linhas.flat();
    case "diferencas": return [...p.a, ...p.b];
    case "trilha": return [p.inicio, p.chegada];
    case "cartas-recortar": return p.cartas.map((c) => c.figura);
    case "historia": return p.figuras;
    default: return [];
  }
}

const CADERNOS = [...PRINCIPAIS, ...TODOS_OS_CADERNOS_DE_UNIVERSOS];

const paginasNoPdf = (buf: Buffer) => (buf.toString("latin1").match(/\/Type \/Page\b/g) ?? []).length;

describe("cadernos em PDF", () => {
  it("toda atividade que aponta um caderno aponta um caderno que existe", () => {
    for (const a of ATIVIDADES) if (a.caderno) expect(cadernoPorSlug(a.caderno), a.slug).toBeDefined();
  });

  it.each(CADERNOS.map((c) => [c.slug, c] as const))("%s usa figuras válidas", (_, c) => {
    for (const p of c.paginas) for (const ref of figurasDaPagina(p)) expect(figuraExiste(ref), `${p.titulo}: ${ref}`).toBe(true);
  });

  it.each(CADERNOS.flatMap((c) => (["colorida", "economica"] as const).filter((t) => c.tipo !== "bonus" || t === "colorida").map((t) => [`${c.slug} ${t}`, c, t] as const)))(
    "%s gera um PDF A4 sem páginas extras",
    async (_, caderno, tinta) => {
      registrarFontes();
      const doc = createElement(DocumentoCaderno, { caderno, tinta }) as unknown as ReactElement<DocumentProps>;
      const buf = await renderToBuffer(doc);
      expect(buf.subarray(0, 5).toString()).toBe("%PDF-");
      const esperado = caderno.paginas.length + (caderno.tipo === "bonus" ? 2 : 3);
      if (caderno.tipo === "bonus") expect(paginasNoPdf(buf)).toBeGreaterThanOrEqual(esperado);
      else expect(paginasNoPdf(buf)).toBe(esperado);
      expect(buf.toString("latin1")).toMatch(/\/MediaBox \[0 0 595\.28\d* 841\.89\d*\]/);
    },
  );
});

describe("certificados", () => {
  it("limpa o nome antes de imprimir", () => {
    expect(nomeParaCertificado("  Ana\u0000   Clara  ")).toBe("Ana Clara");
    expect(nomeParaCertificado("<b>Léo</b>")).toBe("bLéo/b");
    expect(nomeParaCertificado("x".repeat(50))).toHaveLength(30);
  });

  it.each(CERTIFICADOS.map((c) => [c.tipo, c] as const))("%s gera uma página A4 deitada", async (_, certificado) => {
    registrarFontes();
    const doc = createElement(DocumentoCertificado, { certificado, nome: "Ana Clara", data: new Date("2026-10-16T12:00:00Z") }) as unknown as ReactElement<DocumentProps>;
    const buf = await renderToBuffer(doc);
    expect(paginasNoPdf(buf)).toBe(1);
    expect(buf.toString("latin1")).toMatch(/\/MediaBox \[0 0 841\.89\d* 595\.28\d*\]/);
  });
});

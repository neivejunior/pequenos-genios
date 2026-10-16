import type { FiguraRef } from "@/art/figuras";
import type { Emocao } from "@/art/figuras-formas";
import type { MundoSlug, Trilha } from "../tipos";

type Base = { titulo: string; instrucao: string };

/** Tipos de página dos cadernos em PDF. Cada um vira um layout próprio no gerador. */
export type PaginaCaderno =
  | (Base & { tipo: "ligue"; pares: [FiguraRef, FiguraRef][] })
  | (Base & { tipo: "circule"; linhas: { modelo?: FiguraRef; opcoes: FiguraRef[]; tamanhos?: number[]; pergunta?: string }[] })
  | (Base & { tipo: "labirinto"; grade: string[]; personagem: FiguraRef; chegada: FiguraRef })
  | (Base & { tipo: "padrao"; linhas: FiguraRef[][] })
  | (Base & { tipo: "conte"; linhas: { figura: FiguraRef; n: number }[] })
  | (Base & { tipo: "colorir"; figuras: { ref: FiguraRef; legenda: string }[] })
  | (Base & { tipo: "rostos"; emocoes: Emocao[]; escrever: boolean })
  | (Base & { tipo: "desenhe"; quadros: string[] })
  | (Base & { tipo: "situacoes"; itens: string[]; emocoes: Emocao[] })
  | (Base & { tipo: "lista"; itens: string[]; quadro?: string })
  | (Base & { tipo: "termometro"; niveis: { emocao: Emocao; texto: string }[] })
  | (Base & { tipo: "texto"; secoes: { titulo: string; paragrafos: string[] }[] })
  | (Base & { tipo: "numerar"; linhas: FiguraRef[][] })
  | (Base & { tipo: "escreva"; itens: string[]; linhas?: number })
  | (Base & { tipo: "copie"; linhas: FiguraRef[][] })
  | (Base & { tipo: "diferencas"; a: FiguraRef[]; b: FiguraRef[] })
  | (Base & { tipo: "trilha"; casas: number; inicio: FiguraRef; chegada: FiguraRef; surpresas?: Record<number, string> })
  | (Base & { tipo: "rabiscos"; formas: ("circulo" | "onda" | "zigue" | "espiral" | "curva" | "pontos")[] })
  | (Base & { tipo: "mapa"; centro: string; baloes: string[] })
  | (Base & { tipo: "cartas-recortar"; cartas: { figura: FiguraRef; texto?: string }[] })
  | (Base & { tipo: "calendario"; dias: { dia: number; tema: string }[] })
  | (Base & { tipo: "quadro-conquistas"; semanas: number; itens: string[] })
  | (Base & { tipo: "historia"; figuras: FiguraRef[]; paragrafos: string[]; perguntas: string[]; conversa: string });

export type Caderno = {
  slug: string;
  titulo: string;
  trilha: Trilha | "todas";
  mundo: MundoSlug | null;
  tipo: "caderno" | "bonus";
  descricao: string;
  objetivo: string;
  comoUsar: string[];
  materiais: string[];
  recomendacoes: string[];
  paginas: PaginaCaderno[];
  despedida: string;
  continuidade: string[];
  /** Material exclusivo de um universo adicional: só baixa quem tem o produto. */
  universo?: { sku: string; nome: string; cor: { base: string; forte: string; claro: string } };
};

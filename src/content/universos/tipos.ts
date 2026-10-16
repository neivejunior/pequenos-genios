import type { FiguraRef } from "@/art/figuras";
import type { GenioExpressao } from "@/art/genio";
import type { Caderno } from "../cadernos/tipos";
import type { Atividade, Trilha } from "../tipos";

/** Identificador do produto, igual ao da tabela `products`. */
export type Sku = string;
export const PRODUTO_PRINCIPAL = "pequenos_genios";

/** Um dia de programa: uma atividade para cada trilha. */
export type DiaPrograma = { dia: number; tema: string; itens: Record<Trilha, string> };

/** Um mundo temático (usado no Little Geniuses). */
export type MundoUniverso = { slug: string; nome: string; nomePt: string; figura: FiguraRef; itens: Record<Trilha, string[]> };

/**
 * Parte do universo que vive no código: visual, apresentação e conteúdo.
 * Nome, preço, descrição, link de checkout e publicação vivem no banco e são editados no admin.
 */
export type Universo = {
  sku: Sku;
  slug: string;
  cor: { base: string; forte: string; claro: string };
  figuras: FiguraRef[];
  mascote: GenioExpressao;
  faixas: string;
  beneficios: string[];
  incluido: string[];
  /** Organização do conteúdo: programa em dias ou mundos temáticos. */
  programa?: { nome: string; totalDias: number; dias: DiaPrograma[] };
  mundos?: { total: number; lista: MundoUniverso[]; planejados: { nome: string; nomePt: string; figura: FiguraRef }[] };
  atividades: Atividade[];
  /** Atividades que podem ser vistas como prévia, mesmo sem a compra. */
  previas: string[];
  cadernos: Caderno[];
};

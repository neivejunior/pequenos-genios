import type { Atividade, MundoSlug, Trilha } from "../tipos";
import { AMIZADE } from "./amizade";
import { EMOCOES_ATIVIDADES } from "./emocoes";
import { IDEIAS } from "./ideias";
import { LOGICA } from "./logica";
import { LOGICA_2 } from "./logica-2";
import { MEMORIA } from "./memoria";
import { PALAVRAS } from "./palavras";
import { PALAVRAS_2 } from "./palavras-2";

export const ATIVIDADES: Atividade[] = [...PALAVRAS, ...PALAVRAS_2, ...LOGICA, ...LOGICA_2, ...MEMORIA, ...EMOCOES_ATIVIDADES, ...AMIZADE, ...IDEIAS];

const POR_SLUG = new Map(ATIVIDADES.map((a) => [a.slug, a]));

export function atividadePorSlug(slug: string): Atividade | undefined {
  return POR_SLUG.get(slug);
}

export function atividadesDoMundo(mundo: MundoSlug, trilha?: Trilha) {
  return ATIVIDADES.filter((a) => a.mundo === mundo && (!trilha || a.trilha === trilha));
}

export const serveParaIdade = (a: Atividade, idade: number) => idade >= a.idadeMin && idade <= a.idadeMax;

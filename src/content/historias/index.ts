import type { MundoSlug, Trilha } from "../tipos";
import { HISTORIAS_GRANDES } from "./grandes";
import { HISTORIAS_PEQUENOS } from "./pequenos";
import type { Historia } from "./tipos";

export type { Historia } from "./tipos";

export const HISTORIAS: Historia[] = [...HISTORIAS_PEQUENOS, ...HISTORIAS_GRANDES];

export const historiaPorSlug = (slug: string) => HISTORIAS.find((h) => h.slug === slug);

export const historiasDa = (filtro: { trilha?: Trilha; mundo?: MundoSlug }) =>
  HISTORIAS.filter((h) => (!filtro.trilha || h.trilha === filtro.trilha) && (!filtro.mundo || h.mundo === filtro.mundo));

/** Até três figuras de personagens/objetos para ilustrar a história impressa. */
export function figurasDaHistoria(h: Historia) {
  const todas = [...new Set(h.paginas.flatMap((p) => p.figuras))];
  const objetos = todas.filter((f) => !f.startsWith("emocao:"));
  return (objetos.length >= 2 ? objetos : todas).slice(0, 3);
}

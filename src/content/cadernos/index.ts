import { DESAFIOS_DOS_PEQUENOS_GENIOS, PEQUENOS_DETETIVES } from "./logica";
import { EU_ENTENDO_MEUS_SENTIMENTOS, MEU_MUNDO_DE_EMOCOES } from "./emocoes";
import { BONUS } from "./bonus";
import { GUIA_DOS_PAIS } from "./guia-dos-pais";
import { APRENDENDO_A_CONVIVER, PEQUENOS_LIDERES_GENTIS } from "./amizade";
import { EU_CONSIGO, INVENTORES_DE_IDEIAS } from "./ideias";
import { MINHA_MEMORIA_DIVERTIDA, MISSOES_DE_MEMORIA } from "./memoria";
import { MINHAS_PRIMEIRAS_CONVERSAS, PEQUENOS_GRANDES_COMUNICADORES } from "./palavras";
import type { Caderno } from "./tipos";

export type { Caderno, PaginaCaderno } from "./tipos";

export const CADERNOS: Caderno[] = [
  MINHAS_PRIMEIRAS_CONVERSAS, PEQUENOS_GRANDES_COMUNICADORES,
  PEQUENOS_DETETIVES, DESAFIOS_DOS_PEQUENOS_GENIOS,
  MINHA_MEMORIA_DIVERTIDA, MISSOES_DE_MEMORIA,
  MEU_MUNDO_DE_EMOCOES, EU_ENTENDO_MEUS_SENTIMENTOS,
  APRENDENDO_A_CONVIVER, PEQUENOS_LIDERES_GENTIS,
  EU_CONSIGO, INVENTORES_DE_IDEIAS,
  GUIA_DOS_PAIS, ...BONUS,
];

export function cadernoPorSlug(slug: string) {
  return CADERNOS.find((c) => c.slug === slug);
}

/** Número de páginas de atividade (sem capa, introdução e encerramento). */
export const quantidadeDeAtividades = (c: Caderno) => c.paginas.filter((p) => p.tipo !== "texto").length;

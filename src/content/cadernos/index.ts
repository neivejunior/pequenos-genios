import { DESAFIOS_DOS_PEQUENOS_GENIOS, PEQUENOS_DETETIVES } from "./logica";
import { EU_ENTENDO_MEUS_SENTIMENTOS, MEU_MUNDO_DE_EMOCOES } from "./emocoes";
import { GUIA_DOS_PAIS } from "./guia-dos-pais";
import type { Caderno } from "./tipos";

export type { Caderno, PaginaCaderno } from "./tipos";

export const CADERNOS: Caderno[] = [PEQUENOS_DETETIVES, MEU_MUNDO_DE_EMOCOES, DESAFIOS_DOS_PEQUENOS_GENIOS, EU_ENTENDO_MEUS_SENTIMENTOS, GUIA_DOS_PAIS];

export function cadernoPorSlug(slug: string) {
  return CADERNOS.find((c) => c.slug === slug);
}

/** Número de páginas de atividade (sem capa, introdução e encerramento). */
export const quantidadeDeAtividades = (c: Caderno) => c.paginas.filter((p) => p.tipo !== "texto").length;

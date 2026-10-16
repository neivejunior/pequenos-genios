import { JORNADA_NOME } from "./jornada";
import { MUNDOS } from "./mundos";

export type Certificado = { tipo: string; titulo: string; motivo: string; cor: { base: string; forte: string; claro: string } };

/** Certificados de participação: reconhecem a presença e a curiosidade, nunca desempenho. */
export const CERTIFICADOS: Certificado[] = [
  { tipo: "jornada", titulo: JORNADA_NOME, motivo: `por participar da jornada “${JORNADA_NOME}” com curiosidade, coragem e alegria.`, cor: { base: "#FFD166", forte: "#8A5A00", claro: "#FFF3D1" } },
  ...MUNDOS.map((m) => ({ tipo: m.slug, titulo: m.nome, motivo: `por explorar o ${m.nome} brincando, perguntando e descobrindo.`, cor: m.cor })),
];

export const certificadoPorTipo = (tipo: string) => CERTIFICADOS.find((c) => c.tipo === tipo);

/** Nome que vai impresso: sem caracteres de controle, espaços normalizados e no máximo 30 caracteres. */
export function nomeParaCertificado(nome: string) {
  return nome.replace(/[\p{C}<>]/gu, "").replace(/\s+/g, " ").trim().slice(0, 30);
}

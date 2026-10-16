import { ATIVIDADES, atividadePorSlug, serveParaIdade } from "@/content/atividades";
import { MUNDO_POR_SLUG, MUNDOS, OBJETIVOS } from "@/content/mundos";
import { trilhaDaIdade, type Atividade, type MundoSlug } from "@/content/tipos";

export type PerfilParaRecomendar = { age: number; goals: string[]; timePreference: string };
export type HistoricoParaRecomendar = { conclusoes: { slug: string; em: Date }[]; favoritos: string[] };

/** Variação estável por dia: muda a ordem entre dias, mas não a cada recarregamento. */
function sorteioDoDia(slug: string, dia: string) {
  let h = 2166136261;
  for (const ch of slug + dia) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return ((h >>> 0) % 1000) / 1000;
}

export function mundosDosObjetivos(goals: string[]): Set<MundoSlug> {
  return new Set(OBJETIVOS.filter((o) => goals.includes(o.id)).flatMap((o) => o.mundos));
}

/**
 * Recomenda atividades usando só idade, objetivos escolhidos, tempo preferido
 * e histórico de participação. Não infere nada sobre a criança.
 */
export function recomendar(perfil: PerfilParaRecomendar, historico: HistoricoParaRecomendar, hoje = new Date(), limite = 6): Atividade[] {
  const trilha = trilhaDaIdade(perfil.age);
  const mundosPreferidos = mundosDosObjetivos(perfil.goals);
  const tempo = perfil.timePreference === "livre" ? null : Number(perfil.timePreference);
  const dia = hoje.toISOString().slice(0, 10);
  const semana = hoje.getTime() - 7 * 86_400_000;

  const vezes = new Map<string, number>();
  const recentes = new Set<string>();
  for (const c of historico.conclusoes) {
    vezes.set(c.slug, (vezes.get(c.slug) ?? 0) + 1);
    if (c.em.getTime() > semana) recentes.add(c.slug);
  }

  return ATIVIDADES.filter((a) => a.trilha === trilha)
    .map((a) => {
      let pontos = serveParaIdade(a, perfil.age) ? 10 : 1;
      if (mundosPreferidos.has(a.mundo)) pontos += 4;
      if (tempo !== null) pontos += a.minutos <= tempo ? 3 : -3;
      pontos -= Math.min(vezes.get(a.slug) ?? 0, 3) * 2;
      if (recentes.has(a.slug)) pontos -= 6;
      if (historico.favoritos.includes(a.slug)) pontos += 1;
      return { a, pontos: pontos + sorteioDoDia(a.slug, dia) * 3 };
    })
    .sort((x, y) => y.pontos - x.pontos)
    .slice(0, limite)
    .map((x) => x.a);
}

/** Sugestão descritiva para equilibrar os mundos, sem avaliar a criança. */
export function sugestaoDeEquilibrio(historico: HistoricoParaRecomendar): string | null {
  const porMundo = new Map<MundoSlug, number>(MUNDOS.map((m) => [m.slug, 0]));
  for (const c of historico.conclusoes) {
    const a = atividadePorSlug(c.slug);
    if (a) porMundo.set(a.mundo, (porMundo.get(a.mundo) ?? 0) + 1);
  }
  const ordenados = [...porMundo.entries()].sort((x, y) => y[1] - x[1]);
  const [maisVisitado, vezes] = ordenados[0];
  const menos = ordenados[ordenados.length - 1];
  if (vezes < 3 || menos[1] > 0 && vezes < menos[1] * 3) return null;
  return `Vocês exploraram muitas atividades do ${MUNDO_POR_SLUG[maisVisitado].nome}. Que tal uma aventura no ${MUNDO_POR_SLUG[menos[0]].nome}?`;
}

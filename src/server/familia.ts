import "server-only";
import { and, asc, desc, eq, sql } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/db";
import { activityCompletions, activityFavorites, childProfiles, journeyProgress, pdfDownloads, users, type ChildProfile } from "@/db/schema";
import { atividadePorSlug } from "@/content/atividades";
import { OBJETIVOS } from "@/content/mundos";
import { trilhaDaIdade } from "@/content/tipos";

export const MAX_CRIANCAS = 6;

export const perfilSchema = z.object({
  nickname: z.string().trim().min(1, "Digite um nome ou apelido.").max(30, "Use até 30 letras."),
  age: z.coerce.number().int().min(2, "Escolha uma idade entre 2 e 7 anos.").max(7, "Escolha uma idade entre 2 e 7 anos."),
  goals: z.array(z.enum(OBJETIVOS.map((o) => o.id) as [string, ...string[]])).max(OBJETIVOS.length).default([]),
  timePreference: z.enum(["5", "10", "15", "livre"]).default("livre"),
});
export type PerfilInput = z.infer<typeof perfilSchema>;

export type Crianca = Pick<ChildProfile, "id" | "nickname" | "age" | "goals" | "timePreference" | "color" | "journeyStartedAt">;

const camposCrianca = {
  id: childProfiles.id, nickname: childProfiles.nickname, age: childProfiles.age, goals: childProfiles.goals,
  timePreference: childProfiles.timePreference, color: childProfiles.color, journeyStartedAt: childProfiles.journeyStartedAt,
};

export async function listarCriancas(userId: string): Promise<Crianca[]> {
  return getDb().select(camposCrianca).from(childProfiles)
    .where(eq(childProfiles.parentUserId, userId)).orderBy(asc(childProfiles.createdAt)).limit(MAX_CRIANCAS);
}

/** Busca uma criança garantindo que pertence ao responsável. */
export async function obterCrianca(userId: string, childId: string): Promise<Crianca | null> {
  if (!z.uuid().safeParse(childId).success) return null;
  const [row] = await getDb().select(camposCrianca).from(childProfiles)
    .where(and(eq(childProfiles.id, childId), eq(childProfiles.parentUserId, userId))).limit(1);
  return row ?? null;
}

/** Criança ativa: a escolhida pelo responsável, ou a primeira cadastrada. */
export async function criancaAtiva(userId: string, activeChildId: string | null) {
  const criancas = await listarCriancas(userId);
  const ativa = criancas.find((c) => c.id === activeChildId) ?? criancas[0] ?? null;
  return { criancas, ativa };
}

export async function criarCrianca(userId: string, input: PerfilInput) {
  const db = getDb();
  const [{ total }] = await db.select({ total: sql<number>`count(*)::int` }).from(childProfiles).where(eq(childProfiles.parentUserId, userId));
  if (total >= MAX_CRIANCAS) throw new Error("limite");
  const [row] = await db.insert(childProfiles)
    .values({ parentUserId: userId, ...input, color: total % 6 })
    .returning({ id: childProfiles.id });
  await db.update(users).set({ activeChildId: row.id, updatedAt: new Date() }).where(eq(users.id, userId));
  return row.id;
}

export async function atualizarCrianca(userId: string, childId: string, input: PerfilInput) {
  const updated = await getDb().update(childProfiles).set({ ...input, updatedAt: new Date() })
    .where(and(eq(childProfiles.id, childId), eq(childProfiles.parentUserId, userId))).returning({ id: childProfiles.id });
  return updated.length > 0;
}

/** Apaga o perfil e, em cascata, histórico, favoritos e jornada. */
export async function excluirCrianca(userId: string, childId: string) {
  const db = getDb();
  const removed = await db.delete(childProfiles)
    .where(and(eq(childProfiles.id, childId), eq(childProfiles.parentUserId, userId))).returning({ id: childProfiles.id });
  if (removed.length) {
    await db.update(users).set({ activeChildId: null }).where(and(eq(users.id, userId), eq(users.activeChildId, childId)));
  }
  return removed.length > 0;
}

export async function escolherCrianca(userId: string, childId: string) {
  if (!(await obterCrianca(userId, childId))) return false;
  await getDb().update(users).set({ activeChildId: childId, updatedAt: new Date() }).where(eq(users.id, userId));
  return true;
}

export async function salvarPreferencias(userId: string, prefs: { narration: boolean; reducedMotion: boolean }) {
  await getDb().update(users).set({ ...prefs, updatedAt: new Date() }).where(eq(users.id, userId));
}

export async function registrarConclusao(userId: string, childId: string, slug: string) {
  if (!atividadePorSlug(slug) || !(await obterCrianca(userId, childId))) return false;
  await getDb().insert(activityCompletions).values({ childId, activitySlug: slug });
  return true;
}

export async function alternarFavorito(userId: string, childId: string, slug: string) {
  if (!atividadePorSlug(slug) || !(await obterCrianca(userId, childId))) return null;
  const db = getDb();
  const removed = await db.delete(activityFavorites)
    .where(and(eq(activityFavorites.childId, childId), eq(activityFavorites.activitySlug, slug))).returning({ s: activityFavorites.activitySlug });
  if (removed.length) return false;
  await db.insert(activityFavorites).values({ childId, activitySlug: slug }).onConflictDoNothing();
  return true;
}

export type Historico = {
  conclusoes: { slug: string; em: Date }[];
  favoritos: string[];
};

export async function historicoDaCrianca(childId: string): Promise<Historico> {
  const db = getDb();
  const [conclusoes, favoritos] = await Promise.all([
    db.select({ slug: activityCompletions.activitySlug, em: activityCompletions.completedAt }).from(activityCompletions)
      .where(eq(activityCompletions.childId, childId)).orderBy(desc(activityCompletions.completedAt)).limit(300),
    db.select({ slug: activityFavorites.activitySlug }).from(activityFavorites)
      .where(eq(activityFavorites.childId, childId)).orderBy(desc(activityFavorites.createdAt)).limit(100),
  ]);
  return { conclusoes, favoritos: favoritos.map((f) => f.slug) };
}

export async function progressoDaJornada(crianca: Crianca) {
  const trilha = trilhaDaIdade(crianca.age);
  const rows = await getDb().select({ day: journeyProgress.day, status: journeyProgress.status }).from(journeyProgress)
    .where(and(eq(journeyProgress.childId, crianca.id), eq(journeyProgress.track, trilha))).limit(30);
  return { trilha, dias: new Map(rows.map((r) => [r.day, r.status as "concluido" | "pulado"])) };
}

export async function iniciarJornada(userId: string, childId: string) {
  await getDb().update(childProfiles).set({ journeyStartedAt: new Date() })
    .where(and(eq(childProfiles.id, childId), eq(childProfiles.parentUserId, userId)));
}

export async function marcarDia(userId: string, childId: string, dia: number, status: "concluido" | "pulado" | "pendente") {
  const crianca = await obterCrianca(userId, childId);
  if (!crianca || !Number.isInteger(dia) || dia < 1 || dia > 30) return false;
  const track = trilhaDaIdade(crianca.age);
  const db = getDb();
  if (status === "pendente") {
    await db.delete(journeyProgress).where(and(eq(journeyProgress.childId, childId), eq(journeyProgress.track, track), eq(journeyProgress.day, dia)));
  } else {
    await db.insert(journeyProgress).values({ childId, track, day: dia, status })
      .onConflictDoUpdate({ target: [journeyProgress.childId, journeyProgress.track, journeyProgress.day], set: { status, updatedAt: new Date() } });
  }
  if (!crianca.journeyStartedAt) await iniciarJornada(userId, childId);
  return true;
}

export async function registrarDownload(userId: string, documentSlug: string, variant: string) {
  await getDb().insert(pdfDownloads).values({ userId, documentSlug, variant });
}

/** Materiais em PDF baixados pela família, do mais recente para o mais antigo. */
export async function downloadsRecentes(userId: string, limite = 10) {
  return getDb().select({ slug: pdfDownloads.documentSlug, versao: pdfDownloads.variant, em: pdfDownloads.createdAt })
    .from(pdfDownloads).where(eq(pdfDownloads.userId, userId)).orderBy(desc(pdfDownloads.createdAt)).limit(limite);
}

/** Resumo por criança para o Espaço da Família. Só lê crianças do próprio responsável. */
export async function resumoDaFamilia(userId: string) {
  const criancas = await listarCriancas(userId);
  return Promise.all(criancas.map(async (crianca) => {
    const [historico, jornada] = await Promise.all([historicoDaCrianca(crianca.id), progressoDaJornada(crianca)]);
    const diasJornada = [...jornada.dias.values()].filter((s) => s === "concluido").length;
    return { crianca, historico, diasJornada };
  }));
}

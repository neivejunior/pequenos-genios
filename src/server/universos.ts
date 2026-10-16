import "server-only";
import { and, eq, sql } from "drizzle-orm";
import { getDb } from "@/db";
import { universeProgress } from "@/db/schema";
import { itemDoUniverso, universoPorSku } from "@/content/universos";
import type { SessionUser } from "./auth";
import { obterCrianca } from "./familia";
import { produtosLiberados } from "./produtos";

/** Progresso de uma criança num universo: quantas vezes fez cada atividade. Separado do produto principal. */
export async function progressoNoUniverso(userId: string, childId: string, sku: string): Promise<Map<string, number>> {
  if (!(await obterCrianca(userId, childId))) return new Map();
  const rows = await getDb().select({ slug: universeProgress.itemSlug, vezes: universeProgress.times }).from(universeProgress)
    .where(and(eq(universeProgress.childId, childId), eq(universeProgress.sku, sku)));
  return new Map(rows.map((r) => [r.slug, r.vezes]));
}

/** Registra uma atividade de universo feita. Confere o dono da criança, o produto liberado e a atividade. */
export async function registrarItemDoUniverso(user: SessionUser, childId: string, sku: string, slug: string) {
  const universo = universoPorSku(sku);
  if (!universo || !itemDoUniverso(universo, slug)) return false;
  if (!(await produtosLiberados(user)).has(sku)) return false;
  if (!(await obterCrianca(user.id, childId))) return false;
  await getDb().insert(universeProgress).values({ childId, sku, itemSlug: slug })
    .onConflictDoUpdate({
      target: [universeProgress.childId, universeProgress.sku, universeProgress.itemSlug],
      set: { times: sql`least(${universeProgress.times} + 1, 999)`, completedAt: new Date() },
    });
  return true;
}

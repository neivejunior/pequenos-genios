import "server-only";
import { and, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { accessEntitlements } from "@/db/schema";
import { getAdminEmails } from "@/lib/env";
import { normalizeEmail } from "./crypto";

export function isAdminEmail(email: string) {
  return getAdminEmails().includes(normalizeEmail(email));
}

/** Pode entrar quem tem algum acesso ativo (a qualquer produto) ou é administrador. */
export async function hasActiveAccess(email: string) {
  const normalized = normalizeEmail(email);
  if (isAdminEmail(normalized)) return true;
  const rows = await getDb()
    .select({ id: accessEntitlements.id })
    .from(accessEntitlements)
    .where(and(eq(accessEntitlements.email, normalized), eq(accessEntitlements.status, "active")))
    .limit(1);
  return rows.length > 0;
}

/** Produtos com acesso ativo para este e-mail. Cada produto tem a sua própria permissão. */
export async function skusAtivos(email: string): Promise<Set<string>> {
  const rows = await getDb()
    .selectDistinct({ sku: accessEntitlements.sku })
    .from(accessEntitlements)
    .where(and(eq(accessEntitlements.email, normalizeEmail(email)), eq(accessEntitlements.status, "active")));
  return new Set(rows.map((r) => r.sku));
}

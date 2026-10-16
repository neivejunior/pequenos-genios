import "server-only";
import { and, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { accessEntitlements } from "@/db/schema";
import { getAdminEmails } from "@/lib/env";
import { normalizeEmail } from "./crypto";

export function isAdminEmail(email: string) {
  return getAdminEmails().includes(normalizeEmail(email));
}

/** Pode entrar quem tem um acesso ativo (compra ou concessão manual) ou é administrador. */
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

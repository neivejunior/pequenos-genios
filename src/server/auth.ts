import "server-only";
import { and, eq, gt, isNull, lt, sql } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/db";
import { authAttempts, loginTokens, sessions, users } from "@/db/schema";
import { getAppUrl, isProduction } from "@/lib/env";
import { logger } from "@/lib/logger";
import { hasActiveAccess, isAdminEmail } from "./access";
import { normalizeEmail, randomToken, sha256 } from "./crypto";
import { loginEmail, sendEmail } from "./email";

export const LOGIN_TOKEN_MINUTES = 20;
export const SESSION_DAYS = 30;
const WINDOW_MINUTES = 15;
const MAX_PER_EMAIL = 5;
const MAX_PER_IP = 20;

export const emailSchema = z.email("Digite um e-mail válido.").max(254);

export type LinkRequestResult =
  | { status: "sent"; devLink?: string }
  | { status: "invalid"; message: string }
  | { status: "rate_limited" }
  | { status: "unavailable" };

async function tooManyAttempts(key: string, max: number) {
  const since = new Date(Date.now() - WINDOW_MINUTES * 60_000);
  const [row] = await getDb()
    .select({ count: sql<number>`count(*)::int` })
    .from(authAttempts)
    .where(and(eq(authAttempts.key, key), gt(authAttempts.createdAt, since)));
  return (row?.count ?? 0) >= max;
}

/**
 * Pede um link de acesso. A resposta é a mesma tenha o e-mail acesso ou não,
 * para não revelar quem é cliente.
 */
export async function requestLoginLink(rawEmail: string, ip: string): Promise<LinkRequestResult> {
  const parsed = emailSchema.safeParse(normalizeEmail(rawEmail));
  if (!parsed.success) return { status: "invalid", message: parsed.error.issues[0]?.message ?? "E-mail inválido." };
  const email = parsed.data;
  const db = getDb();

  const emailKey = `e:${sha256(email).slice(0, 40)}`;
  const ipKey = `i:${sha256(ip).slice(0, 40)}`;
  if ((await tooManyAttempts(emailKey, MAX_PER_EMAIL)) || (await tooManyAttempts(ipKey, MAX_PER_IP))) {
    return { status: "rate_limited" };
  }
  await db.insert(authAttempts).values([{ key: emailKey }, { key: ipKey }]);
  await db.delete(authAttempts).where(lt(authAttempts.createdAt, new Date(Date.now() - 86_400_000)));

  if (!(await hasActiveAccess(email))) return { status: "sent" };

  const token = randomToken();
  await db.insert(loginTokens).values({
    tokenHash: sha256(token),
    email,
    expiresAt: new Date(Date.now() + LOGIN_TOKEN_MINUTES * 60_000),
  });
  const link = `${getAppUrl()}/entrar/verificar?token=${encodeURIComponent(token)}`;
  const result = await sendEmail({ to: email, ...loginEmail(link) });
  if (result.sent) return { status: "sent" };
  if (result.reason === "not_configured" && !isProduction()) {
    logger.info("Link de acesso (desenvolvimento, e-mail não configurado) exibido na tela");
    return { status: "sent", devLink: link };
  }
  return { status: "unavailable" };
}

/** Troca um link válido por uma sessão. O link só funciona uma vez. */
export async function consumeLoginToken(token: string): Promise<{ sessionToken: string; userId: string } | null> {
  if (!token || token.length > 200) return null;
  const db = getDb();
  const now = new Date();
  const [used] = await db
    .update(loginTokens)
    .set({ usedAt: now })
    .where(and(eq(loginTokens.tokenHash, sha256(token)), isNull(loginTokens.usedAt), gt(loginTokens.expiresAt, now)))
    .returning({ email: loginTokens.email });
  if (!used || !(await hasActiveAccess(used.email))) return null;

  const role = isAdminEmail(used.email) ? "admin" : "parent";
  const [user] = await db
    .insert(users)
    .values({ email: used.email, role, lastLoginAt: now })
    .onConflictDoUpdate({ target: users.email, set: { lastLoginAt: now, role, updatedAt: now } })
    .returning({ id: users.id });

  const sessionToken = randomToken();
  await db.insert(sessions).values({
    tokenHash: sha256(sessionToken),
    userId: user.id,
    expiresAt: new Date(Date.now() + SESSION_DAYS * 86_400_000),
  });
  await db.delete(sessions).where(and(eq(sessions.userId, user.id), lt(sessions.expiresAt, now)));
  return { sessionToken, userId: user.id };
}

export type SessionUser = {
  id: string;
  email: string;
  role: string;
  activeChildId: string | null;
  narration: boolean;
  reducedMotion: boolean;
};

export type SessionLookup = { status: "ok"; user: SessionUser } | { status: "anonymous" } | { status: "revoked" };

export async function findSessionUser(sessionToken: string | undefined): Promise<SessionLookup> {
  if (!sessionToken) return { status: "anonymous" };
  const [row] = await getDb()
    .select({
      id: users.id, email: users.email, role: users.role, activeChildId: users.activeChildId,
      narration: users.narration, reducedMotion: users.reducedMotion,
    })
    .from(sessions)
    .innerJoin(users, eq(users.id, sessions.userId))
    .where(and(eq(sessions.tokenHash, sha256(sessionToken)), gt(sessions.expiresAt, new Date())))
    .limit(1);
  if (!row) return { status: "anonymous" };
  if (!(await hasActiveAccess(row.email))) return { status: "revoked" };
  return { status: "ok", user: row };
}

export async function deleteSession(sessionToken: string | undefined) {
  if (!sessionToken) return;
  await getDb().delete(sessions).where(eq(sessions.tokenHash, sha256(sessionToken)));
}

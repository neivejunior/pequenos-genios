import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { isProduction } from "@/lib/env";
import { isAdminEmail } from "./access";
import { deleteSession, findSessionUser, SESSION_DAYS, type SessionUser } from "./auth";

export const SESSION_COOKIE = "pg_sessao";

export async function setSessionCookie(token: string) {
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: isProduction(),
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DAYS * 86_400,
  });
}

export async function clearSession() {
  const jar = await cookies();
  await deleteSession(jar.get(SESSION_COOKIE)?.value);
  jar.delete(SESSION_COOKIE);
}

/** Lê a sessão uma vez por requisição. */
export const getSession = cache(async () => findSessionUser((await cookies()).get(SESSION_COOKIE)?.value));

/** Exige um responsável com acesso ativo. Usar em toda página e ação protegida. */
export async function requireUser(): Promise<SessionUser> {
  const session = await getSession();
  if (session.status === "revoked") redirect("/acesso-encerrado");
  if (session.status !== "ok") redirect("/entrar");
  return session.user;
}

/** Administrador: e-mail em ADMIN_EMAILS agora (não só no último login). */
export async function requireAdmin(): Promise<SessionUser> {
  const user = await requireUser();
  if (user.role !== "admin" || !isAdminEmail(user.email)) redirect("/inicio");
  return user;
}

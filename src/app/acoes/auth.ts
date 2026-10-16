"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { consumeLoginToken, requestLoginLink } from "@/server/auth";
import { clearSession, setSessionCookie } from "@/server/session";

export type EstadoPedido =
  | { tipo: "inicial" }
  | { tipo: "enviado"; email: string; linkDev?: string }
  | { tipo: "erro"; mensagem: string };

async function ipDaRequisicao() {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "desconhecido";
}

export async function pedirLink(_: EstadoPedido, form: FormData): Promise<EstadoPedido> {
  const email = String(form.get("email") ?? "");
  const r = await requestLoginLink(email, await ipDaRequisicao());
  switch (r.status) {
    case "sent": return { tipo: "enviado", email: email.trim().toLowerCase(), linkDev: r.devLink };
    case "invalid": return { tipo: "erro", mensagem: r.message };
    case "rate_limited": return { tipo: "erro", mensagem: "Foram muitos pedidos seguidos. Espere 15 minutos e tente de novo." };
    case "unavailable": return { tipo: "erro", mensagem: "Não conseguimos enviar o e-mail agora. Tente de novo em alguns minutos." };
  }
}

export async function confirmarEntrada(form: FormData) {
  const token = String(form.get("token") ?? "");
  const sessao = await consumeLoginToken(token);
  if (!sessao) redirect("/entrar?link=invalido");
  await setSessionCookie(sessao.sessionToken);
  redirect("/inicio");
}

export async function sair() {
  await clearSession();
  redirect("/entrar?saiu=1");
}

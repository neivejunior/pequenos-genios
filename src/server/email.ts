import "server-only";
import { getEmailConfig, isProduction } from "@/lib/env";
import { logger } from "@/lib/logger";

type Mail = { to: string; subject: string; html: string; text: string };
export type SendResult = { sent: true } | { sent: false; reason: "not_configured" | "failed" };

/** Envia via Resend. Sem configuração, não finge que enviou. */
export async function sendEmail(mail: Mail): Promise<SendResult> {
  const config = getEmailConfig();
  if (!config) {
    if (isProduction()) logger.error("E-mail não configurado: defina RESEND_API_KEY e EMAIL_FROM");
    return { sent: false, reason: "not_configured" };
  }
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${config.apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: config.from, to: [mail.to], subject: mail.subject, html: mail.html, text: mail.text }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      logger.error({ status: response.status }, "Falha ao enviar e-mail");
      return { sent: false, reason: "failed" };
    }
    return { sent: true };
  } catch (error) {
    logger.error({ name: (error as Error).name }, "Falha de rede ao enviar e-mail");
    return { sent: false, reason: "failed" };
  }
}

const escape = (value: string) => value.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function loginEmail(link: string) {
  const safe = escape(link);
  return {
    subject: "Seu link de acesso ao Pequenos Gênios",
    text: `Olá! Use este link para entrar no Pequenos Gênios. Ele vale por 20 minutos e só funciona uma vez:\n\n${link}\n\nSe não foi você que pediu, pode ignorar este e-mail.`,
    html: `<div style="font-family:Arial,sans-serif;color:#263449;max-width:480px;margin:auto;padding:24px">
<h1 style="font-size:22px;margin:0 0 12px">Seu link de acesso chegou!</h1>
<p>Toque no botão para entrar no Pequenos Gênios. O link vale por 20 minutos e só funciona uma vez.</p>
<p style="margin:24px 0"><a href="${safe}" style="background:#4A90E2;color:#fff;text-decoration:none;padding:14px 22px;border-radius:999px;font-weight:bold;display:inline-block">Entrar no Pequenos Gênios</a></p>
<p style="font-size:13px;color:#5B6A80">Se não foi você que pediu, pode ignorar este e-mail.</p></div>`,
  };
}

export function welcomeEmail(loginUrl: string) {
  const safe = escape(loginUrl);
  return {
    subject: "Seu acesso ao Pequenos Gênios está liberado",
    text: `Obrigado pela compra! Seu acesso ao Pequenos Gênios já está liberado.\n\nEntre por aqui com este mesmo e-mail: ${loginUrl}`,
    html: `<div style="font-family:Arial,sans-serif;color:#263449;max-width:480px;margin:auto;padding:24px">
<h1 style="font-size:22px;margin:0 0 12px">Bem-vindo ao mundo dos Pequenos Gênios!</h1>
<p>Seu acesso já está liberado. Para entrar, use este mesmo e-mail na página de acesso. Enviamos um link na hora, sem senha.</p>
<p style="margin:24px 0"><a href="${safe}" style="background:#4A90E2;color:#fff;text-decoration:none;padding:14px 22px;border-radius:999px;font-weight:bold;display:inline-block">Acessar agora</a></p></div>`,
  };
}

export function universoLiberadoEmail(nome: string, url: string) {
  const safeUrl = escape(url);
  const safeNome = escape(nome);
  return {
    subject: `Novo universo desbloqueado: ${nome}`,
    text: `Obrigado pela compra! O universo ${nome} já está liberado na sua conta do Pequenos Gênios.\n\nAcesse com o mesmo e-mail da sua conta: ${url}`,
    html: `<div style="font-family:Arial,sans-serif;color:#263449;max-width:480px;margin:auto;padding:24px">
<h1 style="font-size:22px;margin:0 0 12px">Novo universo desbloqueado!</h1>
<p>O universo <strong>${safeNome}</strong> já está liberado na sua conta, com os mesmos perfis das crianças.</p>
<p style="margin:24px 0"><a href="${safeUrl}" style="background:#4A90E2;color:#fff;text-decoration:none;padding:14px 22px;border-radius:999px;font-weight:bold;display:inline-block">Começar a explorar</a></p></div>`,
  };
}

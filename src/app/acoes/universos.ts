"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { universoPorSku } from "@/content/universos";
import { isProduction } from "@/lib/env";
import { ADULTO_COOKIE, iniciarCheckout, marcarComemorado, SUGESTAO_COOKIE } from "@/server/produtos";
import { requireUser } from "@/server/session";
import { registrarItemDoUniverso } from "@/server/universos";

const sku = z.string().min(1).max(40);

export async function concluirItemUniverso(childId: string, skuProduto: string, slug: string) {
  const user = await requireUser();
  const ok = await registrarItemDoUniverso(user, String(childId), String(skuProduto), String(slug).slice(0, 80));
  return { ok };
}

/**
 * Confirmação de adulto antes das páginas de compra: uma conta simples que crianças pequenas ainda não resolvem.
 * Vale por 30 minutos neste aparelho.
 */
export async function confirmarAdulto(_: { erro?: string }, form: FormData): Promise<{ erro?: string }> {
  await requireUser();
  const a = Number(form.get("a"));
  const b = Number(form.get("b"));
  const resposta = Number(String(form.get("resposta") ?? "").trim());
  const destino = String(form.get("destino") ?? "/universos");
  if (!Number.isInteger(a) || !Number.isInteger(b) || a < 6 || a > 9 || b < 6 || b > 9 || resposta !== a * b) {
    return { erro: "Resposta incorreta. Esta área é para os responsáveis." };
  }
  (await cookies()).set(ADULTO_COOKIE, "1", { httpOnly: true, secure: isProduction(), sameSite: "lax", path: "/universos", maxAge: 30 * 60 });
  redirect(destino.startsWith("/universos/") ? destino : "/universos");
}

/** Leva ao checkout externo do produto. O pagamento acontece no provedor; nada de cartão aqui. */
export async function irParaCheckout(form: FormData) {
  const user = await requireUser();
  const parsed = sku.safeParse(form.get("sku"));
  const universo = parsed.success ? universoPorSku(parsed.data) : undefined;
  if (!universo) redirect("/universos");
  if ((await cookies()).get(ADULTO_COOKIE)?.value !== "1") redirect(`/universos/${universo.slug}/conhecer`);
  const url = await iniciarCheckout(user, universo.sku);
  redirect(url ?? `/universos/${universo.slug}/conhecer?checkout=pendente`);
}

export async function fecharComemoracao(form: FormData) {
  const user = await requireUser();
  const parsed = sku.safeParse(form.get("sku"));
  const universo = parsed.success ? universoPorSku(parsed.data) : undefined;
  if (!universo) redirect("/universos");
  await marcarComemorado(user, universo.sku);
  redirect(form.get("explorar") ? `/universos/${universo.slug}` : "/universos");
}

/** "Agora não" na sugestão de universos: esconde por 7 dias. */
export async function ocultarSugestoes() {
  await requireUser();
  (await cookies()).set(SUGESTAO_COOKIE, "1", { httpOnly: true, secure: isProduction(), sameSite: "lax", path: "/", maxAge: 7 * 86_400 });
  redirect("/familia");
}

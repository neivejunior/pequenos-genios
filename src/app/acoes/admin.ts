"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { atualizarProduto, concederAcesso, produtoSchema, revogarAcessoManual } from "@/server/admin";
import { requireAdmin } from "@/server/session";

export type EstadoFormProduto = { ok?: boolean; erro?: string };

export async function salvarProduto(sku: string, _: EstadoFormProduto, form: FormData): Promise<EstadoFormProduto> {
  await requireAdmin();
  const parsed = produtoSchema.safeParse({
    name: form.get("name"), tagline: form.get("tagline"), description: form.get("description"), preco: form.get("preco"),
    checkoutUrl: String(form.get("checkoutUrl") ?? "").trim(), hotmartProductId: String(form.get("hotmartProductId") ?? "").trim(),
    imageUrl: String(form.get("imageUrl") ?? "").trim(), enabled: form.get("enabled") === "on",
  });
  if (!parsed.success) return { erro: parsed.error.issues[0]?.message ?? "Confira os campos." };
  const r = await atualizarProduto(String(sku), parsed.data);
  if (!r.ok) return { erro: r.erro };
  revalidatePath("/admin");
  return { ok: true };
}

export async function concederAcessoManual(form: FormData) {
  await requireAdmin();
  const ok = await concederAcesso(String(form.get("email") ?? ""), String(form.get("sku") ?? ""));
  redirect(`/admin?${new URLSearchParams({ q: String(form.get("email") ?? ""), aviso: ok ? "concedido" : "invalido" })}#permissoes`);
}

export async function revogarAcesso(form: FormData) {
  await requireAdmin();
  const id = z.uuid().safeParse(form.get("id"));
  const ok = id.success && (await revogarAcessoManual(id.data));
  redirect(`/admin?${new URLSearchParams({ q: String(form.get("q") ?? ""), aviso: ok ? "revogado" : "invalido" })}#permissoes`);
}

"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { OBJETIVOS } from "@/content/mundos";
import {
  alternarFavorito, atualizarCrianca, criarCrianca, escolherCrianca, excluirCrianca, marcarDia, perfilSchema,
  registrarConclusao, salvarPreferencias,
} from "@/server/familia";
import { PRODUTO_PRINCIPAL } from "@/content/universos/tipos";
import { exigirProduto } from "@/server/produtos";
import { requireUser } from "@/server/session";

export type EstadoPerfil = { tipo: "inicial" } | { tipo: "ok"; id: string } | { tipo: "erro"; mensagem: string; campo?: string };

function lerPerfil(form: FormData) {
  const goals = form.getAll("goals").map(String);
  return perfilSchema.safeParse({
    nickname: form.get("nickname"),
    age: form.get("age"),
    goals: goals.includes("todas") ? OBJETIVOS.map((o) => o.id) : goals,
    timePreference: form.get("timePreference") ?? "livre",
  });
}

const idSchema = z.uuid();

export async function criarPerfil(_: EstadoPerfil, form: FormData): Promise<EstadoPerfil> {
  const user = await requireUser();
  const parsed = lerPerfil(form);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return { tipo: "erro", mensagem: issue?.message ?? "Confira os dados.", campo: String(issue?.path[0] ?? "") };
  }
  try {
    // Sem revalidar aqui: a tela de "Prontinho" precisa continuar visível.
    // As próximas páginas são dinâmicas e já leem o perfil novo.
    const id = await criarCrianca(user.id, parsed.data);
    return { tipo: "ok", id };
  } catch {
    return { tipo: "erro", mensagem: "Você já cadastrou o número máximo de crianças (6)." };
  }
}

export async function editarPerfil(_: EstadoPerfil, form: FormData): Promise<EstadoPerfil> {
  const user = await requireUser();
  const id = idSchema.safeParse(form.get("id"));
  const parsed = lerPerfil(form);
  if (!id.success) return { tipo: "erro", mensagem: "Perfil não encontrado." };
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return { tipo: "erro", mensagem: issue?.message ?? "Confira os dados.", campo: String(issue?.path[0] ?? "") };
  }
  if (!(await atualizarCrianca(user.id, id.data, parsed.data))) return { tipo: "erro", mensagem: "Perfil não encontrado." };
  revalidatePath("/", "layout");
  return { tipo: "ok", id: id.data };
}

export async function excluirPerfil(form: FormData) {
  const user = await requireUser();
  const id = idSchema.safeParse(form.get("id"));
  if (id.success) await excluirCrianca(user.id, id.data);
  revalidatePath("/", "layout");
  redirect("/perfil?excluido=1");
}

export async function trocarCrianca(form: FormData) {
  const user = await requireUser();
  const id = idSchema.safeParse(form.get("id"));
  if (id.success) await escolherCrianca(user.id, id.data);
  revalidatePath("/", "layout");
}

export async function concluirAtividade(childId: string, slug: string) {
  const user = await exigirProduto(PRODUTO_PRINCIPAL);
  if (!idSchema.safeParse(childId).success) return { ok: false };
  const ok = await registrarConclusao(user.id, childId, slug);
  revalidatePath("/", "layout");
  return { ok };
}

export async function favoritarAtividade(childId: string, slug: string) {
  const user = await exigirProduto(PRODUTO_PRINCIPAL);
  if (!idSchema.safeParse(childId).success) return { favorito: null };
  const favorito = await alternarFavorito(user.id, childId, slug);
  revalidatePath("/", "layout");
  return { favorito };
}

export async function marcarDiaJornada(childId: string, dia: number, status: "concluido" | "pulado" | "pendente") {
  const user = await exigirProduto(PRODUTO_PRINCIPAL);
  if (!idSchema.safeParse(childId).success || !["concluido", "pulado", "pendente"].includes(status)) return { ok: false };
  const ok = await marcarDia(user.id, childId, dia, status);
  revalidatePath("/jornada");
  revalidatePath("/inicio");
  return { ok };
}

export async function salvarConfiguracoes(form: FormData) {
  const user = await requireUser();
  await salvarPreferencias(user.id, { narration: form.get("narration") === "on", reducedMotion: form.get("reducedMotion") === "on" });
  revalidatePath("/", "layout");
  redirect("/perfil?salvo=1");
}

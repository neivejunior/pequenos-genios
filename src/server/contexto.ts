import "server-only";
import { redirect } from "next/navigation";
import { cache } from "react";
import { criancaAtiva, historicoDaCrianca } from "./familia";
import { requireUser } from "./session";

/** Responsável, criança ativa e histórico dela — lidos uma vez por requisição. */
export const contextoFamilia = cache(async () => {
  const user = await requireUser();
  const { criancas, ativa } = await criancaAtiva(user.id, user.activeChildId);
  if (!ativa) redirect("/boas-vindas");
  const historico = await historicoDaCrianca(ativa.id);
  return { user, criancas, crianca: ativa, historico };
});

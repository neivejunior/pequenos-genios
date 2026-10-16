import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { listarCriancas, MAX_CRIANCAS } from "@/server/familia";
import { requireUser } from "@/server/session";
import { Assistente } from "./assistente";

export const metadata: Metadata = { title: "Boas-vindas" };

export default async function BoasVindasPage({ searchParams }: PageProps<"/boas-vindas">) {
  const user = await requireUser();
  const criancas = await listarCriancas(user.id);
  const { nova } = await searchParams;
  if (criancas.length && !nova) redirect("/inicio");
  if (criancas.length >= MAX_CRIANCAS) redirect("/perfil");

  return (
    <main className="mx-auto max-w-2xl px-4 pt-6 sm:pt-10">
      <Assistente primeira={criancas.length === 0} />
    </main>
  );
}

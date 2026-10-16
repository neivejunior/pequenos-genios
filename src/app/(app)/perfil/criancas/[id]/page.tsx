import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TituloPagina } from "@/components/ui";
import { obterCrianca } from "@/server/familia";
import { requireUser } from "@/server/session";
import { FormularioCrianca } from "./formulario";

export const metadata: Metadata = { title: "Editar criança" };

export default async function EditarCriancaPage({ params }: PageProps<"/perfil/criancas/[id]">) {
  const user = await requireUser();
  const crianca = await obterCrianca(user.id, (await params).id);
  if (!crianca) notFound();
  return (
    <div className="max-w-2xl">
      <Link href="/perfil" className="font-bold text-azul-forte underline">Voltar ao perfil</Link>
      <div className="mt-4"><TituloPagina titulo={`Editar ${crianca.nickname}`} subtitulo="Ao mudar a idade, as atividades e a jornada se ajustam automaticamente." /></div>
      <FormularioCrianca id={crianca.id} nickname={crianca.nickname} age={crianca.age} goals={crianca.goals} timePreference={crianca.timePreference} />
    </div>
  );
}

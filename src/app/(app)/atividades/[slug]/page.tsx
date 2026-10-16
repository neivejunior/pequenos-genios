import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PlayerAtividade } from "@/components/atividade/player";
import { atividadePorSlug } from "@/content/atividades";
import { recomendar } from "@/lib/recomendacao";
import { contextoPrincipal } from "@/server/contexto";

export async function generateMetadata({ params }: PageProps<"/atividades/[slug]">): Promise<Metadata> {
  const a = atividadePorSlug((await params).slug);
  return { title: a?.titulo ?? "Atividade" };
}

export default async function AtividadePage({ params, searchParams }: PageProps<"/atividades/[slug]">) {
  const atividade = atividadePorSlug((await params).slug);
  if (!atividade) notFound();
  const { crianca, historico } = await contextoPrincipal();
  const { dia } = await searchParams;
  const diaNum = Number(dia);

  const proxima = recomendar(crianca, historico, new Date(), 3).find((a) => a.slug !== atividade.slug) ?? null;
  return (
    <PlayerAtividade
      key={atividade.slug}
      atividade={atividade}
      favorita={historico.favoritos.includes(atividade.slug)}
      vezes={historico.conclusoes.filter((c) => c.slug === atividade.slug).length}
      proxima={proxima && { slug: proxima.slug, titulo: proxima.titulo }}
      dia={Number.isInteger(diaNum) && diaNum >= 1 && diaNum <= 30 ? diaNum : undefined}
    />
  );
}

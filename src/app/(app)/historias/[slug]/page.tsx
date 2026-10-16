import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LeitorHistoria } from "@/components/historia/leitor";
import { historiaPorSlug } from "@/content/historias";
import { contextoPrincipal } from "@/server/contexto";

export async function generateMetadata({ params }: PageProps<"/historias/[slug]">): Promise<Metadata> {
  return { title: historiaPorSlug((await params).slug)?.titulo ?? "História" };
}

export default async function HistoriaPage({ params }: PageProps<"/historias/[slug]">) {
  const historia = historiaPorSlug((await params).slug);
  if (!historia) notFound();
  await contextoPrincipal();
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <Link href="/historias" className="inline-flex min-h-11 items-center font-bold text-azul-forte hover:underline">Todas as histórias</Link>
      <h1 className="text-3xl sm:text-4xl">{historia.titulo}</h1>
      <LeitorHistoria historia={historia} />
    </div>
  );
}

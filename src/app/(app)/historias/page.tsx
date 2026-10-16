import type { Metadata } from "next";
import Link from "next/link";
import { Figura } from "@/components/figura";
import { BotaoLink, TituloPagina } from "@/components/ui";
import { figurasDaHistoria, HISTORIAS, type Historia } from "@/content/historias";
import { MUNDOS } from "@/content/mundos";
import { TRILHA_FAIXA, trilhaDaIdade, type Trilha } from "@/content/tipos";
import { contextoPrincipal } from "@/server/contexto";

export const metadata: Metadata = { title: "Histórias" };

function CartaoHistoria({ historia }: { historia: Historia }) {
  const mundo = MUNDOS.find((m) => m.slug === historia.mundo);
  return (
    <Link href={`/historias/${historia.slug}`} className="group flex items-center gap-4 rounded-cartao bg-papel p-4 shadow-cartao transition hover:-translate-y-0.5">
      <span className="flex w-24 shrink-0 justify-center rounded-2xl p-2" style={{ backgroundColor: mundo?.cor.claro }}>
        <span className="w-16"><Figura refFigura={figurasDaHistoria(historia)[0]} decorativa /></span>
      </span>
      <span>
        <span className="block text-lg font-bold group-hover:underline">{historia.titulo}</span>
        <span className="text-sm text-tinta-suave">{mundo?.nome} · {historia.paginas.length} páginas</span>
      </span>
    </Link>
  );
}

export default async function HistoriasPage() {
  const { crianca } = await contextoPrincipal();
  const minha = trilhaDaIdade(crianca.age);
  const ordem: Trilha[] = minha === "exploradores" ? ["exploradores", "descobridores"] : ["descobridores", "exploradores"];

  return (
    <div className="space-y-8">
      <TituloPagina titulo="Histórias" subtitulo="Trinta histórias curtas para ler juntos, com uma pergunta no caminho e ideias para conversar no final.">
        <BotaoLink href="/biblioteca/30-historias-para-ler-e-conversar" variante="secundario">Versão para imprimir</BotaoLink>
      </TituloPagina>
      {ordem.map((t) => (
        <section key={t}>
          <h2 className="mb-3 text-2xl">{t === minha ? `Para ${crianca.nickname} (${TRILHA_FAIXA[t]})` : `Para ${TRILHA_FAIXA[t]}`}</h2>
          <div className="grid gap-3 md:grid-cols-2">{HISTORIAS.filter((h) => h.trilha === t).map((h) => <CartaoHistoria key={h.slug} historia={h} />)}</div>
        </section>
      ))}
    </div>
  );
}

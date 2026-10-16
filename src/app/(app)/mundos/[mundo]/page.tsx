import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { GenioExpressao } from "@/art/genio";
import { CartaoAtividade, CartaoCaderno } from "@/components/cartoes";
import { Figura } from "@/components/figura";
import { Mascote } from "@/components/mascote";
import { BarraProgresso } from "@/components/ui";
import { atividadesDoMundo, serveParaIdade } from "@/content/atividades";
import { CADERNOS } from "@/content/cadernos";
import { MUNDO_POR_SLUG } from "@/content/mundos";
import { TRILHA_FAIXA, trilhaDaIdade, type MundoSlug } from "@/content/tipos";
import { contextoPrincipal } from "@/server/contexto";

const EXPRESSAO: Record<MundoSlug, GenioExpressao> = {
  palavras: "lendo", logica: "pensando", memoria: "lupa", emocoes: "empatia", amizade: "boas-vindas", ideias: "estrela",
};

export async function generateMetadata({ params }: PageProps<"/mundos/[mundo]">): Promise<Metadata> {
  return { title: MUNDO_POR_SLUG[(await params).mundo as MundoSlug]?.nome ?? "Mundo" };
}

export default async function MundoPage({ params }: PageProps<"/mundos/[mundo]">) {
  const mundo = MUNDO_POR_SLUG[(await params).mundo as MundoSlug];
  if (!mundo) notFound();
  const { crianca, historico } = await contextoPrincipal();
  const trilha = trilhaDaIdade(crianca.age);
  const daTrilha = atividadesDoMundo(mundo.slug, trilha);
  const outraTrilha = atividadesDoMundo(mundo.slug).filter((a) => a.trilha !== trilha);
  const concluidas = new Set(historico.conclusoes.map((c) => c.slug));
  const exploradas = daTrilha.filter((a) => concluidas.has(a.slug)).length;
  const ordenadas = [...daTrilha].sort((a, b) => Number(serveParaIdade(b, crianca.age)) - Number(serveParaIdade(a, crianca.age)));
  const cadernos = CADERNOS.filter((c) => c.mundo === mundo.slug);

  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-bolha p-6 sm:p-8" style={{ background: mundo.cor.claro }}>
        <span className="absolute -right-12 -bottom-16 size-64 rounded-full" style={{ background: mundo.cor.base, opacity: 0.45 }} aria-hidden />
        <span className="absolute top-6 right-6 hidden w-24 sm:block"><Figura refFigura={mundo.icone} decorativa /></span>
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center">
          <Mascote expressao={EXPRESSAO[mundo.slug]} className="w-28 sm:w-36" decorativo />
          <div className="max-w-lg">
            <h1 className="text-4xl" style={{ color: mundo.cor.forte }}>{mundo.nome}</h1>
            <p className="mt-2 text-lg">{mundo.convite}</p>
            <p className="mt-1 text-tinta-suave">{mundo.habilidades}.</p>
            <div className="mt-4 max-w-sm">
              <BarraProgresso valor={exploradas} total={daTrilha.length} cor={mundo.cor.forte} rotulo={`Atividades exploradas no ${mundo.nome}`} />
              <p className="mt-1 text-sm font-bold" style={{ color: mundo.cor.forte }}>{crianca.nickname} explorou {exploradas} de {daTrilha.length}</p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl">Para {crianca.nickname} ({TRILHA_FAIXA[trilha]})</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {ordenadas.map((a) => <CartaoAtividade key={a.slug} atividade={a} concluida={concluidas.has(a.slug)} />)}
        </div>
      </section>

      {cadernos.length > 0 && (
        <section>
          <h2 className="mb-4 text-2xl">Para imprimir</h2>
          <div className="grid gap-4 md:grid-cols-2">{cadernos.map((c) => <CartaoCaderno key={c.slug} caderno={c} />)}</div>
        </section>
      )}

      <details className="rounded-cartao bg-papel p-5 shadow-cartao">
        <summary className="cursor-pointer text-lg font-bold">Ver atividades de {TRILHA_FAIXA[trilha === "exploradores" ? "descobridores" : "exploradores"]}</summary>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {outraTrilha.map((a) => <CartaoAtividade key={a.slug} atividade={a} concluida={concluidas.has(a.slug)} />)}
        </div>
      </details>
    </div>
  );
}

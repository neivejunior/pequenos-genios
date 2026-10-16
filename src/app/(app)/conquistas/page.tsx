import type { Metadata } from "next";
import { ListaCertificados } from "@/components/certificados";
import { Figura } from "@/components/figura";
import { Mascote } from "@/components/mascote";
import { BarraProgresso, TituloPagina } from "@/components/ui";
import { calcularConquistas } from "@/lib/conquistas";
import { contextoPrincipal } from "@/server/contexto";
import { progressoDaJornada } from "@/server/familia";

export const metadata: Metadata = { title: "Conquistas" };

export default async function ConquistasPage() {
  const { crianca, historico } = await contextoPrincipal();
  const { dias } = await progressoDaJornada(crianca);
  const diasJornada = [...dias.values()].filter((s) => s === "concluido").length;
  const conquistas = calcularConquistas({ ...historico, diasJornada });
  const ganhas = conquistas.filter((c) => c.conquistada);
  const proximas = conquistas.filter((c) => !c.conquistada);

  return (
    <div className="space-y-8">
      <TituloPagina titulo={`Conquistas de ${crianca.nickname}`} subtitulo="Cada conquista conta um pedacinho do que vocês viveram juntos. Não existe pressa nem como perder uma conquista." />

      <section>
        <h2 className="mb-3 text-2xl">Já conquistadas</h2>
        {ganhas.length ? (
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {ganhas.map((c) => (
              <li key={c.slug} className="flex flex-col items-center gap-2 rounded-bolha bg-amarelo-claro p-4 text-center shadow-cartao">
                <span className="w-20"><Figura refFigura={c.figura} decorativa /></span>
                <strong className="titulo text-lg leading-tight">{c.titulo}</strong>
                <span className="text-sm text-tinta-suave">{c.descricao}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="flex items-center gap-3 rounded-cartao bg-papel p-4 shadow-cartao">
            <Mascote expressao="apontando" className="w-14" decorativo />
            A primeira conquista chega com a primeira atividade. Que tal começar pela missão de hoje?
          </p>
        )}
      </section>

      {proximas.length > 0 && (
        <section>
          <h2 className="mb-3 text-2xl">Pelo caminho</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {proximas.map((c) => (
              <li key={c.slug} className="flex items-center gap-4 rounded-cartao bg-papel p-4 shadow-cartao">
                <span className="w-14 shrink-0 opacity-60 grayscale"><Figura refFigura={c.figura} decorativa /></span>
                <div className="flex-1">
                  <strong className="block">{c.titulo}</strong>
                  <span className="text-sm text-tinta-suave">{c.descricao}</span>
                  {c.meta > 1 && (
                    <div className="mt-2">
                      <BarraProgresso valor={c.progresso} total={c.meta} rotulo={`${c.titulo}: ${c.progresso} de ${c.meta}`} />
                      <span className="text-xs font-semibold text-tinta-suave">{c.progresso} de {c.meta}</span>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <h2 className="mb-1 text-2xl">Certificados de participação</h2>
        <p className="mb-3 text-tinta-suave">Com o nome de {crianca.nickname}, para imprimir e entregar num momento especial.</p>
        <ListaCertificados criancaId={crianca.id} />
      </section>
    </div>
  );
}

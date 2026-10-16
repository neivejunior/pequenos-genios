"use client";

import Link from "next/link";
import { useOptimistic, useState, useTransition } from "react";
import { marcarDiaJornada } from "@/app/acoes/familia";
import { Figura } from "@/components/figura";
import { Botao, BotaoLink } from "@/components/ui";
import type { FiguraRef } from "@/art/figuras";
import { cn } from "@/lib/utils";

export type DiaJornada = {
  dia: number; tema: string; slug: string; titulo: string; mundo: string; cor: { base: string; forte: string; claro: string };
  minutos: number; habilidade: string; paraCrianca: string; icone: FiguraRef; caderno: string | null; semTela: boolean; adaptada: boolean;
  status: "concluido" | "pulado" | null;
};

export function Calendario({ dias, childId, inicial }: { dias: DiaJornada[]; childId: string; inicial: number }) {
  const [aberto, setAberto] = useState(inicial);
  const [pendente, start] = useTransition();
  const [status, mudar] = useOptimistic(
    Object.fromEntries(dias.map((d) => [d.dia, d.status])) as Record<number, DiaJornada["status"]>,
    (atual, [dia, novo]: [number, DiaJornada["status"]]) => ({ ...atual, [dia]: novo }),
  );
  const d = dias[aberto - 1];

  const marcar = (novo: "concluido" | "pulado" | "pendente") => start(async () => {
    mudar([d.dia, novo === "pendente" ? null : novo]);
    await marcarDiaJornada(childId, d.dia, novo);
  });

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
      <ol className="grid grid-cols-5 gap-2 sm:grid-cols-6" aria-label="Calendário de 30 dias">
        {dias.map((x) => {
          const s = status[x.dia];
          return (
            <li key={x.dia}>
              <button
                type="button"
                onClick={() => setAberto(x.dia)}
                aria-current={aberto === x.dia ? "date" : undefined}
                aria-label={`Dia ${x.dia}: ${x.tema}. ${s === "concluido" ? "Concluído" : s === "pulado" ? "Pulado" : "Não feito ainda"}`}
                className={cn(
                  "relative flex aspect-square w-full flex-col items-center justify-center rounded-peca border-[3px] font-bold transition-transform hover:-translate-y-0.5",
                  aberto === x.dia ? "border-tinta" : "border-transparent",
                )}
                style={{ background: s === "concluido" ? x.cor.base : x.cor.claro, color: s === "concluido" ? "#fff" : x.cor.forte }}
              >
                <span className="titulo text-xl leading-none">{x.dia}</span>
                {s === "concluido" && <span aria-hidden className="text-xs">★</span>}
                {s === "pulado" && <span aria-hidden className="text-xs">pulado</span>}
              </button>
            </li>
          );
        })}
      </ol>

      <article key={d.dia} className="animate-surge rounded-bolha p-6 shadow-cartao" style={{ background: d.cor.claro }}>
        <div className="flex items-start gap-4">
          <div className="flex-1">
            <p className="font-bold" style={{ color: d.cor.forte }}>Dia {d.dia} · {d.mundo}</p>
            <h2 className="mt-1 text-3xl">{d.tema}</h2>
            <p className="mt-1 text-lg font-semibold">{d.titulo}</p>
          </div>
          <span className="w-20 shrink-0"><Figura refFigura={d.icone} decorativa /></span>
        </div>
        <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-peca bg-papel p-3"><dt className="text-tinta-suave">Habilidade</dt><dd className="font-bold">{d.habilidade}</dd></div>
          <div className="rounded-peca bg-papel p-3"><dt className="text-tinta-suave">Tempo</dt><dd className="font-bold">{d.minutos} minutos</dd></div>
        </dl>
        <p className="mt-4"><strong>Como é:</strong> {d.paraCrianca}</p>
        {d.adaptada && <p className="mt-2 text-sm text-tinta-suave">Escolhemos esta atividade porque combina melhor com a idade de agora.</p>}
        <p className="mt-2 text-sm">
          <strong>Sem tela ou para imprimir:</strong>{" "}
          {d.caderno ? <Link className="font-bold underline" href={`/biblioteca/${d.caderno}`}>versão no caderno em PDF</Link> : d.semTela ? "esta atividade já é uma brincadeira longe da tela." : "use a versão de brincadeira descrita na atividade."}
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <BotaoLink href={`/atividades/${d.slug}?dia=${d.dia}`} tamanho="lg" className="flex-1">Fazer a atividade</BotaoLink>
          {status[d.dia] === null ? (
            <>
              <Botao variante="secundario" onClick={() => marcar("concluido")} disabled={pendente}>Marcar como feito</Botao>
              <Botao variante="secundario" onClick={() => marcar("pulado")} disabled={pendente}>Pular dia</Botao>
            </>
          ) : (
            <Botao variante="secundario" onClick={() => marcar("pendente")} disabled={pendente}>
              {status[d.dia] === "concluido" ? "Desmarcar" : "Desfazer pulo"}
            </Botao>
          )}
        </div>
        <div className="mt-4 flex justify-between text-sm font-bold">
          <button type="button" className="underline disabled:opacity-40" disabled={d.dia === 1} onClick={() => setAberto(d.dia - 1)}>Dia anterior</button>
          <button type="button" className="underline disabled:opacity-40" disabled={d.dia === 30} onClick={() => setAberto(d.dia + 1)}>Próximo dia</button>
        </div>
      </article>
    </div>
  );
}

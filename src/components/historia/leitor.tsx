"use client";

import { useState } from "react";
import { JogoHistoria } from "@/components/jogos/historia";
import { Mascote } from "@/components/mascote";
import { Botao, BotaoLink, Cartao } from "@/components/ui";
import type { Historia } from "@/content/historias";

/** Lê a história página por página e termina com perguntas para conversar. */
export function LeitorHistoria({ historia }: { historia: Historia }) {
  const [leitura, setLeitura] = useState(0);
  const [fim, setFim] = useState(false);

  if (fim) {
    return (
      <Cartao className="animate-surge space-y-5 p-6 sm:p-8">
        <div className="flex items-center gap-4">
          <Mascote expressao="comemorando" className="w-24 shrink-0" decorativo />
          <h2 className="text-2xl sm:text-3xl">Fim! Gostou da história?</h2>
        </div>
        <div>
          <h3 className="mb-2 text-xl">Para conversar</h3>
          <ul className="list-disc space-y-1 pl-6 text-lg">{historia.perguntas.map((q) => <li key={q}>{q}</li>)}</ul>
        </div>
        <p className="rounded-cartao bg-creme p-4 text-tinta-suave"><strong className="text-tinta">Para o adulto: </strong>{historia.conversa}</p>
        <div className="flex flex-wrap gap-3">
          <Botao variante="secundario" tamanho="lg" onClick={() => { setLeitura(leitura + 1); setFim(false); }}>Ler de novo</Botao>
          <BotaoLink href="/historias" tamanho="lg">Mais histórias</BotaoLink>
        </div>
      </Cartao>
    );
  }

  return <JogoHistoria key={leitura} jogo={{ tipo: "historia", titulo: historia.titulo, paginas: historia.paginas }} aoTerminar={() => setFim(true)} />;
}

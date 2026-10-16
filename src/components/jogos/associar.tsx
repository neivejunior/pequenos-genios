"use client";

import { useMemo, useState } from "react";
import { figuraNome } from "@/art/figuras";
import type { Jogo } from "@/content/tipos";
import { BotaoOuvir } from "../atividade/narracao";
import { BalaoGenio, BotaoFigura, embaralhar, FRASES, porIdade, sortear, useDepois, useFalaDoGenio, type PropsJogo } from "./comum";

type J = Extract<Jogo, { tipo: "associar" }>;
const CORES_PAR = ["#4A90E2", "#FF8C82", "#7BCFA6", "#A78BFA", "#FFD166", "#3CC6C1"];

/** Ligar pares tocando: primeiro à esquerda, depois à direita. Sem arrastar. */
export function JogoAssociar({ jogo, idade, aoTerminar }: PropsJogo<J>) {
  const pares = useMemo(() => embaralhar(jogo.pares).slice(0, porIdade(jogo.paresPorIdade, idade, jogo.pares.length)), [jogo, idade]);
  const direita = useMemo(() => embaralhar(pares.map((_, k) => k)), [pares]);
  const [escolhida, setEscolhida] = useState<number | null>(null);
  const [ligados, setLigados] = useState<number[]>([]);
  const [errado, setErrado] = useState<number | null>(null);
  const { fala, dizer } = useFalaDoGenio();
  const depois = useDepois();

  const tocarDireita = (k: number) => {
    if (escolhida === null) return dizer("Primeiro toque numa figura da esquerda.", "apontando");
    if (k === escolhida) {
      const novos = [...ligados, k];
      setLigados(novos);
      setEscolhida(null);
      if (novos.length === pares.length) {
        dizer("Todos os pares ligados!", "comemorando");
        depois(1500, aoTerminar);
      } else dizer(`${sortear(FRASES.acerto)} ${figuraNome(pares[k][0])} e ${figuraNome(pares[k][1])}.`, "feliz");
    } else {
      setErrado(k);
      dizer(sortear(FRASES.tentativa), "pensando");
      depois(700, () => setErrado(null));
    }
  };

  const marca = (k: number) => ligados.includes(k) ? (
    <span className="absolute top-1.5 left-1.5 grid size-7 place-items-center rounded-full text-sm font-extrabold text-white" style={{ background: CORES_PAR[ligados.indexOf(k) % CORES_PAR.length] }} aria-hidden>
      {ligados.indexOf(k) + 1}
    </span>
  ) : null;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="text-2xl sm:text-3xl">{jogo.pergunta}</h2>
        <BotaoOuvir texto={jogo.pergunta} />
      </div>
      <div className="mx-auto grid max-w-xl grid-cols-2 gap-x-10 gap-y-3">
        <div className="space-y-3">
          {pares.map((par, k) => (
            <BotaoFigura key={`e${k}`} refFigura={par[0]} disabled={ligados.includes(k)}
              estado={ligados.includes(k) ? "certo" : escolhida === k ? "escolhido" : "normal"}
              onClick={() => { setEscolhida(k); dizer(`${figuraNome(par[0])}. Com quem combina?`, "curioso"); }}>
              {marca(k)}
            </BotaoFigura>
          ))}
        </div>
        <div className="space-y-3">
          {direita.map((k) => (
            <BotaoFigura key={`d${k}`} refFigura={pares[k][1]} disabled={ligados.includes(k)}
              estado={ligados.includes(k) ? "certo" : errado === k ? "errado" : "normal"} onClick={() => tocarDireita(k)}>
              {marca(k)}
            </BotaoFigura>
          ))}
        </div>
      </div>
      <BalaoGenio fala={fala} padrao="Toque numa figura da esquerda e depois no par dela." />
    </div>
  );
}

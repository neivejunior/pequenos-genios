"use client";

import { useMemo, useState } from "react";
import { figuraNome } from "@/art/figuras";
import type { Jogo } from "@/content/tipos";
import { Figura } from "@/components/figura";
import { BotaoOuvir } from "../atividade/narracao";
import { BalaoGenio, BotaoFigura, embaralhar, FRASES, porIdade, Rodadas, sortear, useDepois, useFalaDoGenio, type PropsJogo } from "./comum";

type J = Extract<Jogo, { tipo: "padrao" }>;

export function JogoPadrao({ jogo, idade, aoTerminar }: PropsJogo<J>) {
  const rodadas = useMemo(() => jogo.rodadas.slice(0, porIdade(jogo.rodadasPorIdade, idade, jogo.rodadas.length)), [jogo, idade]);
  const [i, setI] = useState(0);
  const [errados, setErrados] = useState<number[]>([]);
  const [acertou, setAcertou] = useState(false);
  const { fala, dizer, limpar } = useFalaDoGenio();
  const depois = useDepois();
  const r = rodadas[i];
  const ordem = useMemo(() => embaralhar(r.opcoes.map((_, k) => k)), [r]);
  const leitura = `${r.sequencia.map(figuraNome).join(", ")}, e depois?`;

  const escolher = (k: number) => {
    if (acertou) return;
    if (k === r.certa) {
      setAcertou(true);
      dizer(sortear(FRASES.acerto), "comemorando");
      depois(1400, () => {
        if (i + 1 >= rodadas.length) return aoTerminar();
        setI(i + 1); setErrados([]); setAcertou(false); limpar();
      });
    } else {
      setErrados([...errados, k]);
      dizer(errados.length ? "Leia a fila em voz alta, devagar. O que se repete?" : sortear(FRASES.tentativa), "pensando");
    }
  };

  return (
    <div className="space-y-5">
      <Rodadas atual={i} total={rodadas.length} />
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="text-2xl sm:text-3xl">O que vem depois?</h2>
        <BotaoOuvir texto={leitura} rotulo="Ouvir a fila" />
      </div>
      <ol className="grid items-center gap-1.5 rounded-cartao bg-papel p-3 shadow-cartao sm:gap-3" style={{ gridTemplateColumns: `repeat(${r.sequencia.length + 1}, minmax(0, 5rem))` }} aria-label={`Fila: ${leitura}`}>
        {r.sequencia.map((ref, k) => (
          <li key={`${i}-${k}`}><Figura refFigura={ref} decorativa /></li>
        ))}
        <li className="grid place-items-center rounded-peca border-[3px] border-dashed border-azul bg-azul-claro p-1 sm:w-20" aria-label="espaço vazio">
          {acertou ? <span className="w-full animate-pulo"><Figura refFigura={r.opcoes[r.certa]} decorativa /></span> : <span className="titulo grid aspect-square place-items-center text-3xl text-azul-forte">?</span>}
        </li>
      </ol>
      <div className="mx-auto grid max-w-xl grid-cols-3 gap-3 sm:gap-4">
        {ordem.map((k) => (
          <BotaoFigura key={`${i}-${k}`} refFigura={r.opcoes[k]} onClick={() => escolher(k)}
            estado={acertou && k === r.certa ? "certo" : errados.includes(k) ? "errado" : acertou ? "apagado" : "normal"} />
        ))}
      </div>
      <BalaoGenio fala={fala} padrao="Descubra o segredo da fila!" />
    </div>
  );
}

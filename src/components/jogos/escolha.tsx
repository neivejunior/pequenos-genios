"use client";

import { useEffect, useMemo, useState } from "react";
import type { Jogo } from "@/content/tipos";
import { figuraNome } from "@/art/figuras";
import { Figura } from "@/components/figura";
import { BotaoOuvir, useNarracao } from "../atividade/narracao";
import { BalaoGenio, BotaoFigura, embaralhar, FRASES, porIdade, Rodadas, sortear, useDepois, useFalaDoGenio, type PropsJogo } from "./comum";

type J = Extract<Jogo, { tipo: "escolha" }>;

/** Nome acessível do tamanho, para quem usa leitor de tela. */
function tamanhoNome(tamanhos: number[], k: number) {
  const v = tamanhos[k];
  if (v === Math.max(...tamanhos)) return "grande";
  if (v === Math.min(...tamanhos)) return "pequeno";
  return "médio";
}

export function JogoEscolha({ jogo, idade, aoTerminar }: PropsJogo<J>) {
  const rodadas = useMemo(() => jogo.rodadas.slice(0, porIdade(jogo.rodadasPorIdade, idade, jogo.rodadas.length)), [jogo, idade]);
  const [i, setI] = useState(0);
  const [errados, setErrados] = useState<number[]>([]);
  const [acertou, setAcertou] = useState(false);
  const { fala, dizer, limpar } = useFalaDoGenio();
  const { falar } = useNarracao();
  const depois = useDepois();
  const r = rodadas[i];
  const ordem = useMemo(() => embaralhar(r.opcoes.map((_, k) => k)), [r]);

  useEffect(() => { falar(r.pergunta); }, [r, falar]);

  const escolher = (k: number) => {
    if (acertou) return;
    if (k === r.certa) {
      setAcertou(true);
      dizer(sortear(FRASES.acerto), "comemorando");
      depois(1300, () => {
        if (i + 1 >= rodadas.length) return aoTerminar();
        setI(i + 1); setErrados([]); setAcertou(false); limpar();
      });
      return;
    }
    const novos = [...errados, k];
    setErrados(novos);
    if (novos.length >= 2 && r.dica) dizer(r.dica, "pensando");
    else dizer(sortear(FRASES.tentativa), "empatia");
  };

  return (
    <div className="space-y-5">
      <Rodadas atual={i} total={rodadas.length} />
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="text-2xl sm:text-3xl">{r.pergunta}</h2>
        <BotaoOuvir texto={r.pergunta} />
      </div>
      {r.modelo && (
        <div className="mx-auto w-36 rounded-cartao border-[3px] border-dashed border-azul bg-azul-claro p-3 sm:w-44">
          <Figura refFigura={r.modelo} />
        </div>
      )}
      <div className={`mx-auto grid max-w-2xl gap-3 sm:gap-4 ${r.opcoes.length === 2 ? "grid-cols-2" : "grid-cols-3"}`}>
        {ordem.map((k) => (
          <BotaoFigura
            key={`${i}-${k}`}
            refFigura={r.opcoes[k]}
            escala={r.tamanhos?.[k] ?? 0.9}
            estado={acertou && k === r.certa ? "certo" : errados.includes(k) ? "errado" : acertou ? "apagado" : "normal"}
            onClick={() => escolher(k)}
            rotulo={r.tamanhos ? `${figuraNome(r.opcoes[k])} ${tamanhoNome(r.tamanhos, k)}` : undefined}
          />
        ))}
      </div>
      <BalaoGenio fala={fala} padrao="Toque na sua resposta!" />
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";
import type { Jogo } from "@/content/tipos";
import { Figura } from "@/components/figura";
import { Mascote } from "@/components/mascote";
import { Botao } from "@/components/ui";
import { BalaoGenio, BotaoFigura, embaralhar, FRASES, porIdade, Rodadas, sortear, useDepois, useFalaDoGenio, type PropsJogo } from "./comum";

type J = Extract<Jogo, { tipo: "sumiu" }>;
type Rodada = { mostradas: string[]; alvo: number; nova: string; opcoes: string[] };

function montarRodada(jogo: J, n: number): Rodada {
  const sorteadas = embaralhar(jogo.figuras);
  const mostradas = sorteadas.slice(0, n);
  const fora = sorteadas.slice(n);
  const alvo = Math.floor(Math.random() * n);
  return { mostradas, alvo, nova: fora[0], opcoes: embaralhar([mostradas[alvo], ...fora.slice(1, 3)]) };
}

export function JogoSumiu({ jogo, idade, aoTerminar }: PropsJogo<J>) {
  const n = porIdade(jogo.quantidade, idade, 3);
  const rodadas = useMemo(() => Array.from({ length: jogo.rodadas }, () => montarRodada(jogo, n)), [jogo, n]);
  const [i, setI] = useState(0);
  const [fase, setFase] = useState<"observar" | "escondido" | "responder" | "certo">("observar");
  const [errados, setErrados] = useState<string[]>([]);
  const { fala, dizer, limpar } = useFalaDoGenio();
  const depois = useDepois();
  const r = rodadas[i];
  const sumiu = jogo.modo === "sumiu";

  const guardar = () => {
    setFase("escondido");
    dizer("Olhos fechadinhos... Agora pode olhar!", "descansando");
    depois(1800, () => setFase("responder"));
  };

  const responder = (ref: string) => {
    if (fase !== "responder") return;
    const certo = sumiu ? ref === r.mostradas[r.alvo] : ref === r.nova;
    if (certo) {
      setFase("certo");
      dizer(sortear(FRASES.acerto), "comemorando");
      depois(1500, () => {
        if (i + 1 >= rodadas.length) return aoTerminar();
        setI(i + 1); setFase("observar"); setErrados([]); limpar();
      });
    } else {
      setErrados([...errados, ref]);
      dizer(sortear(FRASES.tentativa), "pensando");
    }
  };

  const grade = "mx-auto grid max-w-xl grid-cols-3 gap-3 sm:gap-4";
  const exibidas = !sumiu && fase !== "observar" ? r.mostradas.map((f, k) => (k === r.alvo ? r.nova : f)) : r.mostradas;

  return (
    <div className="space-y-5">
      <Rodadas atual={i} total={rodadas.length} />
      <h2 className="text-2xl sm:text-3xl">
        {fase === "observar" ? "Olhe bem e guarde tudo na cabeça!" : sumiu ? "Qual figura sumiu?" : "Qual figura é nova?"}
      </h2>

      {fase === "escondido" ? (
        <div className="grid min-h-60 place-items-center rounded-cartao bg-lilas-claro"><Mascote expressao="descansando" className="w-32" /></div>
      ) : fase === "observar" || !sumiu ? (
        <div className={grade}>
          {exibidas.map((ref, k) => (
            <BotaoFigura
              key={`${i}-${k}-${ref}`}
              refFigura={ref}
              disabled={fase === "observar" || sumiu}
              onClick={() => responder(ref)}
              estado={fase === "certo" && ref === r.nova ? "certo" : errados.includes(ref) ? "errado" : "normal"}
            />
          ))}
        </div>
      ) : (
        <>
          <div className={grade}>
            {r.mostradas.map((ref, k) => (
              <div key={`${i}-${k}`} className="grid aspect-square place-items-center rounded-cartao bg-papel p-3 shadow-cartao">
                {k === r.alvo ? (
                  fase === "certo" ? <span className="w-full animate-pulo"><Figura refFigura={ref} /></span> : <span className="titulo text-4xl text-lilas-forte" aria-label="espaço vazio">?</span>
                ) : <Figura refFigura={ref} />}
              </div>
            ))}
          </div>
          <p className="text-center font-bold text-tinta-suave">Escolha a figura que estava no lugar vazio:</p>
          <div className={grade}>
            {r.opcoes.map((ref) => (
              <BotaoFigura key={`${i}-o-${ref}`} refFigura={ref} onClick={() => responder(ref)}
                estado={fase === "certo" && ref === r.mostradas[r.alvo] ? "certo" : errados.includes(ref) ? "errado" : "normal"} />
            ))}
          </div>
        </>
      )}

      {fase === "observar" && <Botao tamanho="lg" className="w-full" onClick={guardar}>Já guardei!</Botao>}
      <BalaoGenio fala={fala} padrao={fase === "observar" ? "Diga o nome de cada figura em voz alta." : "Pense com calma."} />
    </div>
  );
}

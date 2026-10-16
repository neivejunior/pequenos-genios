"use client";

import { useEffect, useRef, useState } from "react";
import { CORES } from "@/art/figuras-formas";
import type { Jogo } from "@/content/tipos";
import { Botao } from "@/components/ui";
import { cn } from "@/lib/utils";
import { BalaoGenio, FRASES, indiceAleatorio, porIdade, sortear, useFalaDoGenio, type PropsJogo } from "./comum";

type J = Extract<Jogo, { tipo: "cores" }>;

/** Repita a sequência de cores. As cores acendem devagar (sem piscar rápido). */
export function JogoCores({ jogo, idade, aoTerminar }: PropsJogo<J>) {
  const maximo = porIdade(jogo.maximo, idade, 4);
  const [sequencia, setSequencia] = useState<number[]>([]);
  const [acesa, setAcesa] = useState<number | null>(null);
  const [mostrando, setMostrando] = useState(false);
  const [resposta, setResposta] = useState<number[]>([]);
  const [comecou, setComecou] = useState(false);
  const { fala, dizer } = useFalaDoGenio();
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const mostrar = (seq: number[]) => {
    setMostrando(true);
    setResposta([]);
    seq.forEach((c, k) => {
      timers.current.push(window.setTimeout(() => setAcesa(c), 600 + k * 1100));
      timers.current.push(window.setTimeout(() => setAcesa(null), 600 + k * 1100 + 750));
    });
    timers.current.push(window.setTimeout(() => setMostrando(false), 600 + seq.length * 1100));
  };

  const comecar = () => {
    const primeira = [indiceAleatorio(jogo.cores.length)];
    setComecou(true);
    setSequencia(primeira);
    dizer("Olhe a cor que vai acender!", "curioso");
    mostrar(primeira);
  };

  const tocar = (c: number) => {
    if (mostrando || !comecou) return;
    setAcesa(c);
    timers.current.push(window.setTimeout(() => setAcesa(null), 300));
    const nova = [...resposta, c];
    const pos = nova.length - 1;
    if (sequencia[pos] !== c) {
      dizer("Vamos ver de novo, com calma.", "empatia");
      timers.current.push(window.setTimeout(() => mostrar(sequencia), 900));
      return;
    }
    setResposta(nova);
    if (nova.length < sequencia.length) return;
    if (sequencia.length >= maximo) {
      dizer(`Você lembrou ${maximo} cores seguidas!`, "comemorando");
      timers.current.push(window.setTimeout(aoTerminar, 1600));
      return;
    }
    const proxima = [...sequencia, indiceAleatorio(jogo.cores.length)];
    dizer(`${sortear(FRASES.acerto)} Agora são ${proxima.length} cores.`, "feliz");
    setSequencia(proxima);
    timers.current.push(window.setTimeout(() => mostrar(proxima), 900));
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-2xl sm:text-3xl">{mostrando ? "Observe..." : comecou ? "Sua vez! Repita as cores." : "Repita as cores"}</h2>
        {comecou && <p className="font-bold text-tinta-suave">{sequencia.length} de {maximo} cores</p>}
      </div>
      <div className="mx-auto grid max-w-md grid-cols-2 gap-4">
        {jogo.cores.map((cor, k) => {
          const c = CORES[cor];
          return (
            <button
              key={cor}
              type="button"
              onClick={() => tocar(k)}
              disabled={mostrando || !comecou}
              aria-label={`${c.nome}${acesa === k ? ", acesa" : ""}`}
              className={cn(
                "grid aspect-square place-items-center rounded-bolha border-[6px] text-xl font-extrabold transition-[transform,filter,opacity] duration-200",
                acesa === k ? "scale-105 border-white brightness-110" : "border-transparent opacity-70",
                !mostrando && comecou && "hover:opacity-90 active:scale-95",
              )}
              style={{ background: c.fill, color: cor === "amarelo" ? "#5c3d00" : cor === "verde" ? "#0f3d28" : "#fff", boxShadow: acesa === k ? `0 0 0 6px ${c.stroke}` : undefined }}
            >
              {c.nome}
            </button>
          );
        })}
      </div>
      {!comecou && <Botao tamanho="lg" className="w-full" onClick={comecar}>Começar</Botao>}
      <BalaoGenio fala={fala} padrao="As cores vão acender uma de cada vez. Depois é a sua vez!" />
    </div>
  );
}

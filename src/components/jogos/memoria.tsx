"use client";

import { useMemo, useState } from "react";
import { figuraNome } from "@/art/figuras";
import type { Jogo } from "@/content/tipos";
import { Figura } from "@/components/figura";
import { cn } from "@/lib/utils";
import { BalaoGenio, embaralhar, FRASES, porIdade, sortear, useDepois, useFalaDoGenio, type PropsJogo } from "./comum";

type J = Extract<Jogo, { tipo: "memoria" }>;

export function JogoMemoria({ jogo, idade, aoTerminar }: PropsJogo<J>) {
  const pares = porIdade(jogo.pares, idade, 3);
  const cartas = useMemo(() => {
    const escolhidas = embaralhar(jogo.figuras).slice(0, pares);
    return embaralhar([...escolhidas, ...escolhidas]).map((ref, id) => ({ id, ref }));
  }, [jogo, pares]);
  const [abertas, setAbertas] = useState<number[]>([]);
  const [achadas, setAchadas] = useState<string[]>([]);
  const [jogadas, setJogadas] = useState(0);
  const { fala, dizer } = useFalaDoGenio();
  const depois = useDepois();

  const virar = (id: number) => {
    if (abertas.length === 2 || abertas.includes(id) || achadas.includes(cartas[id].ref)) return;
    const novas = [...abertas, id];
    setAbertas(novas);
    if (novas.length < 2) {
      dizer(figuraNome(cartas[id].ref), "curioso");
      return;
    }
    setJogadas((j) => j + 1);
    const [a, b] = novas.map((n) => cartas[n]);
    if (a.ref === b.ref) {
      const total = [...achadas, a.ref];
      setAchadas(total);
      setAbertas([]);
      if (total.length === pares) {
        dizer(`Achou todos os pares em ${jogadas + 1} jogadas!`, "comemorando");
        depois(1600, aoTerminar);
      } else dizer(`${sortear(FRASES.acerto)} Achou o par de ${figuraNome(a.ref)}!`, "comemorando");
    } else {
      dizer("Não são iguais. Lembre onde estavam!", "pensando");
      depois(1100, () => setAbertas([]));
    }
  };

  const colunas = cartas.length <= 4 ? "grid-cols-2" : cartas.length <= 6 ? "grid-cols-3" : cartas.length <= 12 ? "grid-cols-3 sm:grid-cols-4" : "grid-cols-4";

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-2xl sm:text-3xl">Encontre os pares</h2>
        <p className="font-bold text-tinta-suave">{achadas.length} de {pares} pares · {jogadas} jogadas</p>
      </div>
      <div className={cn("mx-auto grid max-w-xl gap-2.5 sm:gap-3", colunas)}>
        {cartas.map((c) => {
          const visivel = abertas.includes(c.id) || achadas.includes(c.ref);
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => virar(c.id)}
              aria-label={visivel ? figuraNome(c.ref) : `Carta ${c.id + 1}, virada para baixo`}
              aria-pressed={visivel}
              className={cn(
                "grid aspect-square place-items-center rounded-cartao p-2.5 shadow-cartao transition-transform active:scale-95",
                visivel ? "bg-papel" : "bg-lilas hover:-translate-y-0.5",
                achadas.includes(c.ref) && "opacity-70 ring-4 ring-verde",
              )}
            >
              {visivel ? (
                <span className="w-full animate-pulo"><Figura refFigura={c.ref} decorativa /></span>
              ) : (
                <span className="titulo text-4xl text-white/90" aria-hidden>?</span>
              )}
            </button>
          );
        })}
      </div>
      <BalaoGenio fala={fala} padrao="Vire duas cartas. Será que são iguais?" />
    </div>
  );
}

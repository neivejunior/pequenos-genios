"use client";

import { useState } from "react";
import { figura, figuraNome } from "@/art/figuras";
import type { Jogo } from "@/content/tipos";
import { Figura } from "@/components/figura";
import { VectorSvg } from "@/components/vector-svg";
import { cn } from "@/lib/utils";
import { BalaoGenio, embaralhar, FRASES, porIdade, Rodadas, sortear, useDepois, useFalaDoGenio, type PropsJogo } from "./comum";

type J = Extract<Jogo, { tipo: "quebracabeca" }>;

function misturar(n: number) {
  let ordem = embaralhar(Array.from({ length: n * n }, (_, k) => k));
  if (ordem.every((v, k) => v === k)) ordem = [...ordem.slice(1), ordem[0]];
  return ordem;
}

/** Quebra-cabeça de troca: toque em duas peças para trocá-las de lugar. */
export function JogoQuebraCabeca({ jogo, idade, aoTerminar }: PropsJogo<J>) {
  const n = porIdade(jogo.grade, idade, 2);
  const [i, setI] = useState(0);
  const ref = jogo.figuras[i];
  const [pecas, setPecas] = useState(() => misturar(n));
  const [marcada, setMarcada] = useState<number | null>(null);
  const [pronto, setPronto] = useState(false);
  const { fala, dizer, limpar } = useFalaDoGenio();
  const depois = useDepois();
  const desenho = figura(ref);
  const lado = 100 / n;

  const tocar = (pos: number) => {
    if (pronto) return;
    if (marcada === null) return setMarcada(pos);
    if (marcada === pos) return setMarcada(null);
    const nova = [...pecas];
    [nova[marcada], nova[pos]] = [nova[pos], nova[marcada]];
    setPecas(nova);
    setMarcada(null);
    if (nova.every((v, k) => v === k)) {
      setPronto(true);
      dizer(`${sortear(FRASES.acerto)} Montou ${figuraNome(ref)}!`, "comemorando");
      depois(1700, () => {
        if (i + 1 >= jogo.figuras.length) return aoTerminar();
        setI(i + 1); setPecas(misturar(n)); setPronto(false); limpar();
      });
    }
  };

  return (
    <div className="space-y-5">
      <Rodadas atual={i} total={jogo.figuras.length} />
      <div className="flex items-end justify-between gap-3">
        <h2 className="text-2xl sm:text-3xl">Monte a figura</h2>
        <div className="w-20 rounded-peca bg-papel p-2 shadow-cartao" aria-label={`Modelo: ${figuraNome(ref)}`}><Figura refFigura={ref} decorativa /></div>
      </div>
      <div className="mx-auto grid max-w-sm gap-1 rounded-cartao bg-papel p-2 shadow-cartao" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
        {pecas.map((peca, pos) => {
          const x = (peca % n) * lado;
          const y = Math.floor(peca / n) * lado;
          return (
            <button
              key={`${i}-${pos}`}
              type="button"
              onClick={() => tocar(pos)}
              aria-label={`Peça ${pos + 1}${peca === pos ? ", no lugar certo" : ""}${marcada === pos ? ", escolhida" : ""}`}
              aria-pressed={marcada === pos}
              className={cn(
                "aspect-square overflow-hidden rounded-md border-[3px] bg-creme transition-transform",
                marcada === pos ? "scale-95 border-azul" : "border-transparent",
                pronto && "border-transparent",
              )}
            >
              <VectorSvg drawing={{ viewBox: `${x} ${y} ${lado} ${lado}`, shapes: desenho.shapes }} className="size-full" />
            </button>
          );
        })}
      </div>
      <BalaoGenio fala={fala} padrao={marcada === null ? "Toque numa peça e depois em outra para trocar." : "Agora toque onde ela deve ir."} />
    </div>
  );
}

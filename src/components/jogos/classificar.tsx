"use client";

import { useMemo, useState } from "react";
import { figuraNome } from "@/art/figuras";
import type { Jogo } from "@/content/tipos";
import { Figura } from "@/components/figura";
import { cn } from "@/lib/utils";
import { BotaoOuvir } from "../atividade/narracao";
import { BalaoGenio, BotaoFigura, embaralhar, FRASES, sortear, useDepois, useFalaDoGenio, type PropsJogo } from "./comum";

type J = Extract<Jogo, { tipo: "classificar" }>;

/** Classificar tocando: escolha a figura e depois a caixinha. Funciona com toque, mouse e teclado. */
export function JogoClassificar({ jogo, aoTerminar }: PropsJogo<J>) {
  const ordem = useMemo(() => embaralhar(jogo.itens.map((_, k) => k)), [jogo]);
  const [selecionado, setSelecionado] = useState<number | null>(null);
  const [colocados, setColocados] = useState<number[]>([]);
  const [grupoErrado, setGrupoErrado] = useState<number | null>(null);
  const { fala, dizer } = useFalaDoGenio();
  const depois = useDepois();

  const escolherItem = (k: number) => {
    setSelecionado(k);
    setGrupoErrado(null);
    dizer(`${figuraNome(jogo.itens[k].figura)}. Para qual caixinha ela vai?`, "curioso");
  };

  const escolherGrupo = (g: number) => {
    if (selecionado === null) return dizer("Primeiro toque numa figura lá embaixo.", "apontando");
    if (jogo.itens[selecionado].grupo === g) {
      const total = [...colocados, selecionado];
      setColocados(total);
      setSelecionado(null);
      if (total.length === jogo.itens.length) {
        dizer("Tudo no lugar certinho!", "comemorando");
        depois(1500, aoTerminar);
      } else dizer(sortear(FRASES.acerto), "feliz");
    } else {
      setGrupoErrado(g);
      dizer(sortear(FRASES.tentativa), "pensando");
    }
  };

  const restantes = ordem.filter((k) => !colocados.includes(k));

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="text-2xl sm:text-3xl">{jogo.pergunta}</h2>
        <BotaoOuvir texto={jogo.pergunta} />
      </div>
      <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${jogo.grupos.length}, minmax(0, 1fr))` }}>
        {jogo.grupos.map((g, gi) => (
          <button
            key={g.nome}
            type="button"
            onClick={() => escolherGrupo(gi)}
            aria-label={`Caixinha ${g.nome}, com ${colocados.filter((k) => jogo.itens[k].grupo === gi).length} figuras`}
            className={cn(
              "flex min-h-40 flex-col items-center gap-2 rounded-cartao border-[3px] bg-papel p-3 shadow-cartao transition-transform",
              selecionado !== null ? "border-azul hover:-translate-y-1" : "border-transparent",
              grupoErrado === gi && "border-coral bg-coral-claro",
            )}
          >
            <span className="w-14"><Figura refFigura={g.figura} decorativa /></span>
            <span className="titulo text-lg">{g.nome}</span>
            <span className="flex flex-wrap justify-center gap-1">
              {colocados.filter((k) => jogo.itens[k].grupo === gi).map((k) => (
                <span key={k} className="w-9 animate-pulo"><Figura refFigura={jogo.itens[k].figura} decorativa /></span>
              ))}
            </span>
          </button>
        ))}
      </div>
      <BalaoGenio fala={fala} padrao="Toque numa figura e depois na caixinha certa." />
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
        {restantes.map((k) => (
          <BotaoFigura key={k} refFigura={jogo.itens[k].figura} estado={selecionado === k ? "escolhido" : "normal"} onClick={() => escolherItem(k)} />
        ))}
      </div>
    </div>
  );
}

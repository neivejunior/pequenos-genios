"use client";

import { useEffect, useMemo, useState } from "react";
import { figuraNome } from "@/art/figuras";
import type { Jogo } from "@/content/tipos";
import { Figura } from "@/components/figura";
import { cn } from "@/lib/utils";
import { BotaoOuvir, useNarracao } from "../atividade/narracao";
import { BalaoGenio, BotaoFigura, embaralhar, FRASES, porIdade, Rodadas, sortear, useFalaDoGenio, type PropsJogo } from "./comum";

type J = Extract<Jogo, { tipo: "sequencia" }>;
const PALAVRAS_TEMPO = ["Primeiro", "Depois", "Então", "Por fim"];

/** Ordenar tocando: toque na figura para colocar na fila; toque na fila para tirar. Sem precisar arrastar. */
export function JogoSequencia({ jogo, idade, aoTerminar }: PropsJogo<J>) {
  const rodadas = useMemo(() => jogo.rodadas.slice(0, porIdade(jogo.rodadasPorIdade, idade, jogo.rodadas.length)), [jogo, idade]);
  const [i, setI] = useState(0);
  const r = rodadas[i];
  const pool = useMemo(() => {
    let ordem = embaralhar(r.itens.map((_, k) => k));
    if (ordem.every((v, k) => v === k)) ordem = [...ordem.slice(1), ordem[0]];
    return ordem;
  }, [r]);
  const [fila, setFila] = useState<number[]>([]);
  const [resultado, setResultado] = useState<"certo" | "revisar" | null>(null);
  const [observando, setObservando] = useState(Boolean(jogo.memorizar));
  const { fala, dizer, limpar } = useFalaDoGenio();
  const { falar } = useNarracao();

  useEffect(() => { falar(r.pergunta); }, [r, falar]);

  const colocar = (k: number) => {
    if (resultado === "certo" || fila.includes(k)) return;
    const nova = [...fila, k];
    setFila(nova);
    setResultado(null);
    if (nova.length < r.itens.length) return;
    if (nova.every((v, pos) => v === pos)) {
      setResultado("certo");
      dizer(`${sortear(FRASES.acerto)} Agora conte a história: ${nova.map((v, pos) => `${PALAVRAS_TEMPO[Math.min(pos, 3)].toLowerCase()}, ${figuraNome(r.itens[v])}`).join("; ")}.`, "comemorando");
    } else {
      setResultado("revisar");
      dizer("Quase! Toque numa figura da fila para tirar e tente outra ordem.", "pensando");
    }
  };

  const tirar = (pos: number) => {
    if (resultado === "certo") return;
    setFila(fila.filter((_, p) => p !== pos));
    setResultado(null);
  };

  const proxima = () => {
    if (i + 1 >= rodadas.length) return aoTerminar();
    setI(i + 1); setFila([]); setResultado(null); setObservando(Boolean(jogo.memorizar)); limpar();
  };

  return (
    <div className="space-y-5">
      <Rodadas atual={i} total={rodadas.length} />
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="text-2xl sm:text-3xl">{r.pergunta}</h2>
        <BotaoOuvir texto={r.pergunta} />
      </div>

      {observando && (
        <div className="space-y-4">
          <p className="font-bold">Guarde esta ordem na cabeça. Depois ela some!</p>
          <ol className="grid gap-2 sm:gap-3" style={{ gridTemplateColumns: `repeat(${r.itens.length}, minmax(0, 1fr))` }} aria-label="Ordem para memorizar">
            {r.itens.map((ref, k) => (
              <li key={k} className="rounded-cartao bg-papel p-2 shadow-cartao"><Figura refFigura={ref} /></li>
            ))}
          </ol>
          <button type="button" onClick={() => setObservando(false)} className="botao-peca min-h-14 w-full rounded-full bg-azul-botao px-6 text-lg font-bold text-white [--sombra-peca:#1f5aa3]">Já guardei!</button>
        </div>
      )}
      {!observando && <>
      <ol className="grid gap-2 sm:gap-3" style={{ gridTemplateColumns: `repeat(${r.itens.length}, minmax(0, 1fr))` }} aria-label="Sua fila">
        {r.itens.map((_, pos) => {
          const k = fila[pos];
          const errado = resultado === "revisar" && k !== undefined && k !== pos;
          return (
            <li key={`${i}-${pos}`} className="flex flex-col items-center gap-1">
              <span className="text-xs font-bold text-tinta-suave sm:text-sm">{PALAVRAS_TEMPO[Math.min(pos, 3)]}</span>
              <button
                type="button"
                onClick={() => k !== undefined && tirar(pos)}
                disabled={k === undefined}
                aria-label={k === undefined ? `Lugar ${pos + 1}, vazio` : `Lugar ${pos + 1}: ${figuraNome(r.itens[k])}. Toque para tirar`}
                className={cn(
                  "grid aspect-square w-full place-items-center rounded-cartao border-[3px] border-dashed p-2",
                  k === undefined ? "border-linha bg-papel/60" : "border-solid bg-papel shadow-cartao",
                  resultado === "certo" && "border-verde bg-verde-claro",
                  errado && "border-coral bg-coral-claro",
                )}
              >
                {k !== undefined ? <span className="w-full animate-pulo"><Figura refFigura={r.itens[k]} decorativa /></span> : <span className="titulo text-2xl text-tinta-suave/50">{pos + 1}</span>}
              </button>
            </li>
          );
        })}
      </ol>

      {resultado !== "certo" && (
        <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${r.itens.length}, minmax(0, 1fr))` }}>
          {pool.map((k) => (
            <BotaoFigura key={`${i}-${k}`} refFigura={r.itens[k]} estado={fila.includes(k) ? "apagado" : "normal"} disabled={fila.includes(k)} onClick={() => colocar(k)} />
          ))}
        </div>
      )}

      </>}
      <BalaoGenio fala={fala} padrao={observando ? "Diga os nomes em voz alta, na ordem." : "Toque nas figuras na ordem certa."} />
      {resultado === "certo" && (
        <button type="button" onClick={proxima} className="botao-peca min-h-14 w-full rounded-full bg-verde-forte px-6 text-lg font-bold text-white [--sombra-peca:#145c3d]">
          {i + 1 >= rodadas.length ? "Terminar" : "Próximo desafio"}
        </button>
      )}
    </div>
  );
}

"use client";

import { useEffect, useState, type ReactNode } from "react";
import type { GenioExpressao } from "@/art/genio";
import type { FiguraRef } from "@/art/figuras";
import { figuraNome } from "@/art/figuras";
import { Figura } from "@/components/figura";
import { Mascote } from "@/components/mascote";
import { cn } from "@/lib/utils";
import { useNarracao } from "../atividade/narracao";

export const FRASES = {
  acerto: ["Muito bem!", "Você descobriu!", "Boa observação!", "Que interessante!", "Isso mesmo!"],
  tentativa: ["Vamos tentar de outro jeito?", "Quer uma dica?", "Observe mais uma vez.", "Podemos fazer juntos!", "Cada tentativa é uma descoberta!"],
  fim: ["Mais uma descoberta!", "Que aventura divertida!", "Gostei de brincar com você!"],
};

export const indiceAleatorio = (n: number) => Math.floor(Math.random() * n);
export const sortear = <T,>(lista: T[]) => lista[indiceAleatorio(lista.length)];

export function embaralhar<T>(lista: T[]): T[] {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

export type PropsJogo<J> = { jogo: J; idade: number; aoTerminar: () => void };

/** Escolhe um valor por idade, usando a idade mais próxima configurada. */
export function porIdade(mapa: Partial<Record<number, number>> | undefined, idade: number, padrao: number) {
  if (!mapa) return padrao;
  if (mapa[idade] !== undefined) return mapa[idade]!;
  const chaves = Object.keys(mapa).map(Number).sort((a, b) => Math.abs(a - idade) - Math.abs(b - idade));
  return chaves.length ? mapa[chaves[0]]! : padrao;
}

type Fala = { texto: string; expressao: GenioExpressao } | null;

/** O Gênio comenta as jogadas. Também anuncia para leitores de tela. */
export function useFalaDoGenio() {
  const [fala, setFala] = useState<Fala>(null);
  const { falar } = useNarracao();
  const dizer = (texto: string, expressao: GenioExpressao = "feliz") => {
    setFala({ texto, expressao });
    falar(texto);
  };
  return { fala, dizer, limpar: () => setFala(null) };
}

export function BalaoGenio({ fala, padrao }: { fala: Fala; padrao: string }) {
  return (
    <div className="flex items-center gap-3">
      <Mascote expressao={fala?.expressao ?? "curioso"} decorativo className="w-16 sm:w-20" />
      <p aria-live="polite" className="relative flex-1 rounded-cartao bg-papel px-4 py-3 text-lg font-bold shadow-cartao">
        <span key={fala?.texto} className="inline-block animate-surge">{fala?.texto ?? padrao}</span>
      </p>
    </div>
  );
}

type EstadoBotao = "normal" | "certo" | "errado" | "escolhido" | "apagado";

export function BotaoFigura({ refFigura, estado = "normal", onClick, escala = 1, disabled, rotulo, className, children }: {
  refFigura: FiguraRef; estado?: EstadoBotao; onClick?: () => void; escala?: number; disabled?: boolean; rotulo?: string; className?: string; children?: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={rotulo ?? figuraNome(refFigura)}
      aria-pressed={estado === "escolhido" ? true : undefined}
      className={cn(
        "relative grid aspect-square place-items-center rounded-cartao border-[3px] bg-papel p-3 shadow-cartao transition-[transform,border-color,opacity] hover:-translate-y-0.5 active:scale-95 disabled:cursor-default disabled:hover:translate-y-0",
        estado === "normal" && "border-transparent",
        estado === "escolhido" && "border-azul bg-azul-claro",
        estado === "certo" && "animate-pulo border-verde bg-verde-claro",
        estado === "errado" && "border-coral bg-coral-claro",
        estado === "apagado" && "opacity-40",
        className,
      )}
    >
      <span style={{ width: `${Math.round(escala * 100)}%` }} className="block transition-[width]"><Figura refFigura={refFigura} decorativa /></span>
      {estado === "certo" && <span className="absolute top-2 right-2 grid size-7 place-items-center rounded-full bg-verde-forte text-white" aria-hidden>✓</span>}
      {children}
    </button>
  );
}

export function Rodadas({ atual, total }: { atual: number; total: number }) {
  return (
    <p className="text-sm font-bold text-tinta-suave" aria-live="polite">
      {total > 1 ? `Desafio ${Math.min(atual + 1, total)} de ${total}` : ""}
    </p>
  );
}

/** Pequena espera antes de seguir, para a criança ver o resultado. */
export function useDepois() {
  const [timers] = useState<number[]>([]);
  useEffect(() => () => timers.forEach((t) => window.clearTimeout(t)), [timers]);
  return (ms: number, fn: () => void) => { timers.push(window.setTimeout(fn, ms)); };
}

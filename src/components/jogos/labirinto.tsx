"use client";

import { useMemo, useState } from "react";
import { artigo, figuraNome } from "@/art/figuras";
import type { Jogo } from "@/content/tipos";
import { Figura } from "@/components/figura";
import { cn } from "@/lib/utils";
import { BalaoGenio, FRASES, porIdade, Rodadas, sortear, useDepois, useFalaDoGenio, type PropsJogo } from "./comum";

type J = Extract<Jogo, { tipo: "labirinto" }>;
type Pos = [number, number];
const igual = (a: Pos, b: Pos) => a[0] === b[0] && a[1] === b[1];
const vizinho = (a: Pos, b: Pos) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) === 1;

function achar(grade: string[], ch: string): Pos {
  const r = grade.findIndex((l) => l.includes(ch));
  return [r, grade[r].indexOf(ch)];
}

/** Um passinho por vez: toque numa casinha vizinha para andar, ou use as setas do teclado. */
export function JogoLabirinto({ jogo, idade, aoTerminar }: PropsJogo<J>) {
  const grades = useMemo(() => jogo.grades.slice(0, porIdade(jogo.gradesPorIdade, idade, jogo.grades.length)), [jogo, idade]);
  const [i, setI] = useState(0);
  const grade = grades[i];
  const inicio = useMemo(() => achar(grade, "S"), [grade]);
  const fim = useMemo(() => achar(grade, "C"), [grade]);
  const [caminho, setCaminho] = useState<Pos[]>([inicio]);
  const [chegou, setChegou] = useState(false);
  const { fala, dizer, limpar } = useFalaDoGenio();
  const depois = useDepois();
  const atual = caminho[caminho.length - 1];
  const nome = figuraNome(jogo.personagem);

  const livre = ([r, c]: Pos) => r >= 0 && c >= 0 && r < grade.length && c < grade[0].length && grade[r][c] !== "#";

  const ir = (p: Pos) => {
    if (chegou) return;
    if (caminho.length > 1 && igual(p, caminho[caminho.length - 2])) return setCaminho(caminho.slice(0, -1));
    if (!vizinho(p, atual)) return dizer(`Um passinho de cada vez! O ${nome} só anda para a casinha do lado.`, "apontando");
    if (!livre(p)) return dizer("Ali tem parede. Procure outro caminho!", "pensando");
    if (caminho.some((q) => igual(q, p))) return;
    const novo = [...caminho, p];
    setCaminho(novo);
    if (igual(p, fim)) {
      setChegou(true);
      dizer(`${sortear(FRASES.acerto)} O ${nome} chegou!`, "comemorando");
      depois(1600, () => {
        if (i + 1 >= grades.length) return aoTerminar();
        const g = grades[i + 1];
        setI(i + 1); setCaminho([achar(g, "S")]); setChegou(false); limpar();
      });
    } else {
      const saidas = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([dr, dc]) => {
        const q: Pos = [p[0] + dr, p[1] + dc];
        return livre(q) && !novo.some((x) => igual(x, q));
      });
      if (!saidas.length) dizer("Beco sem saída! Toque na casinha anterior para voltar.", "curioso");
    }
  };

  const teclas = (e: React.KeyboardEvent) => {
    const mapa: Record<string, Pos> = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] };
    const d = mapa[e.key];
    if (!d) return;
    e.preventDefault();
    ir([atual[0] + d[0], atual[1] + d[1]]);
  };

  return (
    <div className="space-y-5">
      <Rodadas atual={i} total={grades.length} />
      <h2 className="text-2xl sm:text-3xl">Leve {artigo(jogo.personagem)} {nome} até {artigo(jogo.chegada)} {figuraNome(jogo.chegada)}</h2>
      <div
        role="grid"
        tabIndex={0}
        onKeyDown={teclas}
        aria-label={`Labirinto. Use as setas para andar. O ${nome} está na linha ${atual[0] + 1}, coluna ${atual[1] + 1}.`}
        className="mx-auto grid max-w-md gap-1 rounded-cartao bg-[#d9c7a8] p-2 shadow-cartao"
        style={{ gridTemplateColumns: `repeat(${grade[0].length}, minmax(0, 1fr))` }}
      >
        {grade.flatMap((linha, r) => [...linha].map((ch, c) => {
          const p: Pos = [r, c];
          const parede = ch === "#";
          const noCaminho = caminho.some((q) => igual(q, p));
          const ehAtual = igual(p, atual);
          const podeIr = !parede && !noCaminho && vizinho(p, atual) && !chegou;
          return (
            <button
              key={`${i}-${r}-${c}`}
              type="button"
              tabIndex={-1}
              onClick={() => ir(p)}
              disabled={parede}
              aria-label={parede ? "parede" : ehAtual ? nome : igual(p, fim) ? figuraNome(jogo.chegada) : "caminho"}
              className={cn(
                "relative grid aspect-square place-items-center rounded-md",
                parede ? "bg-[#8a6a45]" : "bg-[#fff6e3]",
                noCaminho && !ehAtual && "bg-amarelo-claro",
                podeIr && "ring-2 ring-azul ring-inset",
              )}
            >
              {noCaminho && !ehAtual && <span className="size-2 rounded-full bg-amarelo-forte/60" aria-hidden />}
              {ehAtual && <span className="absolute inset-0.5 animate-pulo"><Figura refFigura={jogo.personagem} decorativa /></span>}
              {!ehAtual && igual(p, fim) && <span className="absolute inset-0.5"><Figura refFigura={jogo.chegada} decorativa /></span>}
            </button>
          );
        }))}
      </div>
      <BalaoGenio fala={fala} padrao="Toque nas casinhas com borda azul para andar." />
    </div>
  );
}

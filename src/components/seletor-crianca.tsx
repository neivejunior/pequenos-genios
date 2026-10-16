"use client";

import Link from "next/link";
import { useRef } from "react";
import { trocarCrianca } from "@/app/acoes/familia";
import { CORES_IDADE } from "@/lib/cores-idade";

type C = { id: string; nickname: string; age: number };

function Avatar({ c, tamanho = "size-9" }: { c: C; tamanho?: string }) {
  const cor = CORES_IDADE[c.age];
  return (
    <span className={`titulo grid ${tamanho} shrink-0 place-items-center rounded-full text-lg`} style={{ background: cor.base, color: c.age === 3 ? "#263449" : "#fff" }} aria-hidden>
      {c.nickname.trim().charAt(0).toUpperCase()}
    </span>
  );
}

/** Troca a criança ativa. Ao trocar, todo o conteúdo recomendado é recarregado para ela. */
export function SeletorCrianca({ ativa, criancas }: { ativa: C; criancas: C[] }) {
  const detalhes = useRef<HTMLDetailsElement>(null);
  return (
    <details ref={detalhes} className="relative">
      <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 rounded-full bg-papel py-1.5 pr-4 pl-1.5 font-bold shadow-cartao [&::-webkit-details-marker]:hidden">
        <Avatar c={ativa} />
        <span className="max-w-[9rem] truncate">{ativa.nickname}</span>
        <span className="text-tinta-suave" aria-hidden>▾</span>
        <span className="sr-only">, {ativa.age} anos. Trocar criança</span>
      </summary>
      <div className="absolute right-0 z-40 mt-2 w-64 rounded-cartao bg-papel p-2 shadow-flutua">
        <p className="px-3 pt-2 pb-1 text-sm font-bold text-tinta-suave">Quem vai brincar agora?</p>
        <ul>
          {criancas.map((c) => (
            <li key={c.id}>
              <form action={trocarCrianca} onSubmit={() => detalhes.current?.removeAttribute("open")}>
                <input type="hidden" name="id" value={c.id} />
                <button type="submit" aria-pressed={c.id === ativa.id} className="flex min-h-12 w-full items-center gap-3 rounded-peca px-3 py-2 text-left hover:bg-creme aria-pressed:bg-azul-claro">
                  <Avatar c={c} />
                  <span className="flex-1 font-bold">{c.nickname}</span>
                  <span className="text-sm text-tinta-suave">{c.age} anos</span>
                </button>
              </form>
            </li>
          ))}
        </ul>
        <Link href="/boas-vindas?nova=1" className="mt-1 flex min-h-12 items-center rounded-peca px-3 font-bold text-azul-forte hover:bg-creme">
          + Adicionar criança
        </Link>
      </div>
    </details>
  );
}

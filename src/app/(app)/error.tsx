"use client";

import { Mascote } from "@/components/mascote";
import { Botao, BotaoLink } from "@/components/ui";

export default function Erro({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex min-h-[50dvh] flex-col items-center justify-center gap-3 text-center" role="alert">
      <Mascote expressao="empatia" className="w-32" decorativo />
      <h1 className="text-3xl">Algo não carregou direito</h1>
      <p className="max-w-md text-tinta-suave">Confira a sua internet e tente de novo. Seu progresso não foi perdido.</p>
      <div className="mt-2 flex gap-3">
        <Botao onClick={reset}>Tentar de novo</Botao>
        <BotaoLink href="/inicio" variante="secundario">Ir para o início</BotaoLink>
      </div>
    </div>
  );
}

"use client";

import { useActionState } from "react";
import { confirmarAdulto } from "@/app/acoes/universos";
import { Mascote } from "@/components/mascote";
import { Botao } from "@/components/ui";

/** Confirmação de adulto antes das páginas de compra. */
export function PortaoAdulto({ a, b, destino }: { a: number; b: number; destino: string }) {
  const [estado, acao, enviando] = useActionState(confirmarAdulto, {});
  return (
    <section className="mx-auto max-w-md space-y-4 rounded-bolha bg-papel p-6 text-center shadow-cartao">
      <Mascote expressao="pensando" className="mx-auto w-24" decorativo />
      <h1 className="text-2xl">Área dos responsáveis</h1>
      <p className="text-tinta-suave">Esta página mostra informações de compra. Para continuar, um adulto responde:</p>
      <form action={acao} className="space-y-3">
        <input type="hidden" name="a" value={a} />
        <input type="hidden" name="b" value={b} />
        <input type="hidden" name="destino" value={destino} />
        <label htmlFor="resposta-adulto" className="block text-xl font-bold">Quanto é {a} × {b}?</label>
        <input id="resposta-adulto" name="resposta" inputMode="numeric" autoComplete="off" required maxLength={3}
          aria-describedby={estado.erro ? "erro-adulto" : undefined}
          className="mx-auto block min-h-12 w-32 rounded-peca border-2 border-linha bg-papel text-center text-2xl outline-none focus:border-azul" />
        {estado.erro && <p id="erro-adulto" role="alert" className="font-bold text-coral-forte">{estado.erro}</p>}
        <Botao type="submit" tamanho="lg" disabled={enviando}>Continuar</Botao>
      </form>
    </section>
  );
}

"use client";

import { useActionState } from "react";
import { pedirLink, type EstadoPedido } from "@/app/acoes/auth";
import { Botao } from "@/components/ui";

export function FormularioEntrada() {
  const [estado, enviar, enviando] = useActionState<EstadoPedido, FormData>(pedirLink, { tipo: "inicial" });

  if (estado.tipo === "enviado") {
    return (
      <div className="animate-surge rounded-cartao bg-verde-claro p-5" role="status">
        <h2 className="text-xl text-verde-forte">Confira seu e-mail</h2>
        <p className="mt-2">
          Se houver uma compra com <strong>{estado.email}</strong>, o link de acesso chega em instantes. Ele vale por 20 minutos.
        </p>
        <p className="mt-2 text-sm text-tinta-suave">Não chegou? Olhe a caixa de spam ou promoções e confira se é o mesmo e-mail usado na compra.</p>
        {estado.linkDev && (
          <p className="mt-4 rounded-peca border-2 border-dashed border-amarelo-forte/40 bg-amarelo-claro p-3 text-sm">
            <strong>Modo de desenvolvimento:</strong> o envio de e-mail não está configurado, então o link aparece aqui.{" "}
            <a className="font-bold text-azul-forte underline" href={estado.linkDev}>Abrir link de acesso</a>
          </p>
        )}
      </div>
    );
  }

  return (
    <form action={enviar} className="space-y-4" noValidate>
      <div>
        <label htmlFor="email" className="mb-2 block font-bold">E-mail usado na compra</label>
        <input
          id="email" name="email" type="email" inputMode="email" autoComplete="email" required
          placeholder="voce@exemplo.com"
          aria-invalid={estado.tipo === "erro"}
          aria-describedby={estado.tipo === "erro" ? "email-erro" : undefined}
          className="min-h-14 w-full rounded-peca border-2 border-linha bg-papel px-4 text-lg outline-none focus:border-azul"
        />
        {estado.tipo === "erro" && <p id="email-erro" className="mt-2 font-semibold text-coral-forte">{estado.mensagem}</p>}
      </div>
      <Botao type="submit" tamanho="lg" className="w-full" disabled={enviando}>
        {enviando ? "Enviando..." : "Receber link de acesso"}
      </Botao>
    </form>
  );
}

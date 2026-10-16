import type { Metadata } from "next";
import { sair } from "@/app/acoes/auth";
import { Mascote } from "@/components/mascote";
import { Botao, BotaoLink } from "@/components/ui";

export const metadata: Metadata = { title: "Acesso encerrado" };

export default function AcessoEncerradoPage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center px-4 text-center">
      <Mascote expressao="empatia" className="w-40" decorativo />
      <h1 className="mt-4 text-3xl">Seu acesso não está ativo</h1>
      <p className="mt-2 text-tinta-suave">
        A compra ligada a este e-mail foi cancelada ou reembolsada. Se você acha que é um engano, fale com o suporte pela página de ajuda.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <BotaoLink href="/ajuda" variante="secundario">Ver ajuda</BotaoLink>
        <form action={sair}><Botao type="submit">Usar outro e-mail</Botao></form>
      </div>
    </main>
  );
}

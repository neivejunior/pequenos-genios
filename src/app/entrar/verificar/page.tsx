import type { Metadata } from "next";
import { confirmarEntrada } from "@/app/acoes/auth";
import { Mascote } from "@/components/mascote";
import { Botao, BotaoLink } from "@/components/ui";

export const metadata: Metadata = { title: "Confirmar entrada", referrer: "no-referrer" };

/**
 * O link do e-mail só abre esta página; a entrada acontece ao tocar no botão.
 * Assim, programas que "visitam" links de e-mail não gastam o link da pessoa.
 */
export default async function VerificarPage({ searchParams }: PageProps<"/entrar/verificar">) {
  const { token } = await searchParams;
  const valor = typeof token === "string" ? token : "";

  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center px-4 text-center">
      <Mascote expressao="apresentando" className="w-40" decorativo />
      {valor ? (
        <>
          <h1 className="mt-4 text-3xl">Tudo pronto!</h1>
          <p className="mt-2 text-tinta-suave">Toque no botão para entrar no Pequenos Gênios.</p>
          <form action={confirmarEntrada} className="mt-6 w-full">
            <input type="hidden" name="token" value={valor} />
            <Botao type="submit" tamanho="lg" className="w-full">Entrar agora</Botao>
          </form>
        </>
      ) : (
        <>
          <h1 className="mt-4 text-3xl">Link incompleto</h1>
          <p className="mt-2 text-tinta-suave">Abra o link direto do e-mail ou peça um novo.</p>
          <BotaoLink href="/entrar" className="mt-6">Pedir novo link</BotaoLink>
        </>
      )}
    </main>
  );
}

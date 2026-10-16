import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Mascote } from "@/components/mascote";
import { getSession } from "@/server/session";
import { FormularioEntrada } from "./formulario-entrada";

export const metadata: Metadata = { title: "Entrar" };

export default async function EntrarPage({ searchParams }: PageProps<"/entrar">) {
  if ((await getSession()).status === "ok") redirect("/inicio");
  const params = await searchParams;

  return (
    <main className="mx-auto grid min-h-dvh max-w-5xl items-center gap-8 px-4 py-10 md:grid-cols-2">
      <section className="text-center md:text-left">
        <Mascote expressao="boas-vindas" className="mx-auto w-40 md:mx-0 md:w-56" decorativo />
        <h1 className="mt-4 text-4xl sm:text-5xl">Pequenos Gênios</h1>
        <p className="mt-3 text-lg text-tinta-suave">Grandes habilidades começam com pequenas descobertas.</p>
      </section>
      <section className="rounded-bolha bg-papel p-6 shadow-flutua sm:p-8">
        <h2 className="text-2xl">Entrar na sua conta</h2>
        <p className="mt-1 mb-5 text-tinta-suave">Digite o e-mail da sua compra. Enviamos um link de acesso, sem precisar de senha.</p>
        {params.link === "invalido" && (
          <p role="alert" className="mb-4 rounded-peca bg-coral-claro p-3 font-semibold text-coral-forte">
            Esse link já foi usado ou expirou. Peça um novo abaixo.
          </p>
        )}
        {params.saiu && <p role="status" className="mb-4 rounded-peca bg-azul-claro p-3 text-azul-forte">Você saiu da sua conta.</p>}
        <FormularioEntrada />
        <p className="mt-6 text-sm text-tinta-suave">
          Comprou e não lembra o e-mail? Procure a mensagem de confirmação da Hotmart na sua caixa de entrada.{" "}
          <Link href="/ajuda" className="font-bold text-azul-forte underline">Precisa de ajuda?</Link>
        </p>
        <p className="mt-3 text-xs text-tinta-suave">
          <Link href="/termos" className="underline">Termos de uso</Link> ·{" "}
          <Link href="/privacidade" className="underline">Política de privacidade</Link>
        </p>
      </section>
    </main>
  );
}

import Link from "next/link";
import type { ReactNode } from "react";
import { Mascote } from "./mascote";
import type { GenioExpressao } from "@/art/genio";

/** Layout para páginas de leitura (ajuda, termos, privacidade). */
export function PaginaTexto({ titulo, expressao = "lendo", children, atualizado }: { titulo: string; expressao?: GenioExpressao; children: ReactNode; atualizado?: string }) {
  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
      <Link href="/" className="font-bold text-azul-forte underline">Voltar ao Pequenos Gênios</Link>
      <header className="mt-6 flex items-center gap-4">
        <Mascote expressao={expressao} className="w-20 sm:w-24" decorativo />
        <div>
          <h1 className="text-3xl sm:text-4xl">{titulo}</h1>
          {atualizado && <p className="text-sm text-tinta-suave">Atualizado em {atualizado}</p>}
        </div>
      </header>
      <article className="mt-8 space-y-4 rounded-bolha bg-papel p-6 shadow-cartao sm:p-8 [&_h2]:mt-6 [&_h2]:text-xl [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-1">
        {children}
      </article>
    </main>
  );
}

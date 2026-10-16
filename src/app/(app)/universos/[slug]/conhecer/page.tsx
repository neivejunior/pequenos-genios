import { randomInt } from "node:crypto";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { irParaCheckout } from "@/app/acoes/universos";
import { iconeDaAtividade } from "@/components/cartoes";
import { Figura } from "@/components/figura";
import { Mascote } from "@/components/mascote";
import { Botao, Etiqueta } from "@/components/ui";
import { AguardarConfirmacao } from "@/components/universos/aguardar";
import { precoEmReais } from "@/components/universos/formato";
import { IlustracaoUniverso } from "@/components/universos/ilustracao";
import { PortaoAdulto } from "@/components/universos/portao-adulto";
import { itemDoUniverso, PRODUTO_PRINCIPAL, universoPorSlug } from "@/content/universos";
import { contextoFamilia } from "@/server/contexto";
import { ADULTO_COOKIE, checkoutConfigurado, estadosDosProdutos } from "@/server/produtos";

export const metadata: Metadata = { title: "Conhecer universo" };

export default async function ConhecerPage({ params, searchParams }: PageProps<"/universos/[slug]/conhecer">) {
  const universo = universoPorSlug((await params).slug);
  if (!universo) notFound();
  const { user } = await contextoFamilia();
  const item = (await estadosDosProdutos(user)).find((i) => i.produto.sku === universo.sku);
  if (!item) notFound();
  if (item.estado === "liberado") redirect(universo.sku === PRODUTO_PRINCIPAL ? "/inicio" : `/universos/${universo.slug}`);

  if ((await cookies()).get(ADULTO_COOKIE)?.value !== "1") {
    return <PortaoAdulto a={randomInt(6, 10)} b={randomInt(6, 10)} destino={`/universos/${universo.slug}/conhecer`} />;
  }

  const { produto, estado } = item;
  const sp = await searchParams;
  const pronto = checkoutConfigurado(produto);
  const previas = universo.previas.map((s) => itemDoUniverso(universo, s)).filter((a) => a !== undefined);

  return (
    <div className="space-y-8">
      {(estado === "processando" || sp.retorno) && <AguardarConfirmacao />}
      <Link href="/universos" className="inline-flex min-h-11 items-center font-bold text-azul-forte hover:underline">Todos os universos</Link>

      <section className="grid items-center gap-6 md:grid-cols-[1.1fr_1fr]">
        <IlustracaoUniverso universo={universo} imagem={produto.imageUrl} nome={produto.name} grande />
        <div className="space-y-3">
          <Etiqueta cor={universo.cor.forte} fundo={universo.cor.claro}>{universo.faixas}</Etiqueta>
          <h1 className="text-4xl">{produto.name}</h1>
          <p className="text-xl">{produto.tagline}</p>
          <p className="text-tinta-suave">{produto.description}</p>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        <div className="rounded-cartao bg-papel p-5 shadow-cartao">
          <h2 className="mb-2 text-2xl">Benefícios</h2>
          <ul className="list-disc space-y-1 pl-6">{universo.beneficios.map((b) => <li key={b}>{b}</li>)}</ul>
        </div>
        <div className="rounded-cartao bg-papel p-5 shadow-cartao">
          <h2 className="mb-2 text-2xl">O que está incluído</h2>
          <ul className="list-disc space-y-1 pl-6">{universo.incluido.map((b) => <li key={b}>{b}</li>)}</ul>
        </div>
      </section>

      {previas.length > 0 && (
        <section>
          <h2 className="mb-3 text-2xl">Uma prévia</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {previas.map((a) => (
              <div key={a.slug} className="flex gap-4 rounded-cartao bg-papel p-4 shadow-cartao">
                <span className="w-20 shrink-0 rounded-2xl p-2" style={{ background: universo.cor.claro }}><Figura refFigura={iconeDaAtividade(a)} decorativa /></span>
                <div>
                  <strong className="block text-lg">{a.titulo}</strong>
                  <span className="text-sm text-tinta-suave">{a.idadeMin} a {a.idadeMax} anos · {a.minutos} min</span>
                  <p className="mt-1">{a.descricao}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="flex flex-col items-center gap-4 rounded-bolha p-6 text-center sm:flex-row sm:text-left" style={{ background: universo.cor.claro }}>
        <Mascote expressao="apontando" className="w-28 shrink-0" decorativo />
        <div className="flex-1">
          <p className="text-sm font-bold text-tinta-suave">Pagamento único, acesso na mesma conta</p>
          <p className="titulo text-4xl">{precoEmReais(produto.priceCents)}</p>
          <p className="text-sm text-tinta-suave">Usa os perfis das crianças que você já cadastrou. O pagamento acontece no site seguro da plataforma de vendas.</p>
        </div>
        <div className="w-full sm:w-auto">
          {estado === "processando" ? (
            <p role="status" className="rounded-full bg-amarelo-claro px-5 py-3 font-bold text-amarelo-forte">Aguardando confirmação de pagamento</p>
          ) : pronto ? (
            <form action={irParaCheckout}>
              <input type="hidden" name="sku" value={produto.sku} />
              <Botao type="submit" tamanho="lg" className="w-full">{estado === "recusado" ? "Tentar pagar de novo" : "Desbloquear universo"}</Botao>
            </form>
          ) : (
            <p role="status" className="rounded-full bg-papel px-5 py-3 font-bold text-tinta-suave">Compra ainda não disponível</p>
          )}
        </div>
      </section>
      {sp.retorno && estado !== "processando" && (
        <p role="status" className="rounded-cartao bg-papel p-4 shadow-cartao">Se você concluiu o pagamento, a confirmação chega da plataforma em alguns instantes e esta página se atualiza sozinha.</p>
      )}
      {estado === "recusado" && <p className="rounded-cartao bg-papel p-4 shadow-cartao">O último pagamento não foi aprovado pela plataforma, por isso o universo continua bloqueado.</p>}
      {!pronto && estado !== "processando" && (
        <p className="text-sm text-tinta-suave">O link de pagamento deste universo ainda está sendo configurado.</p>
      )}
    </div>
  );
}

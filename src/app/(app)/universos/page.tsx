import type { Metadata } from "next";
import { fecharComemoracao } from "@/app/acoes/universos";
import { Mascote } from "@/components/mascote";
import { Botao, BotaoLink, Etiqueta, TituloPagina } from "@/components/ui";
import { AguardarConfirmacao } from "@/components/universos/aguardar";
import { IlustracaoUniverso } from "@/components/universos/ilustracao";
import { PRODUTO_PRINCIPAL } from "@/content/universos";
import { contextoFamilia } from "@/server/contexto";
import { estadosDosProdutos, type ProdutoComEstado } from "@/server/produtos";

export const metadata: Metadata = { title: "Universos de Aprendizagem" };

const ROTULO = { liberado: "Liberado", processando: "Aguardando pagamento", recusado: "Pagamento não aprovado", bloqueado: "Bloqueado" } as const;

function CartaoUniverso({ item }: { item: ProdutoComEstado }) {
  const { produto, universo, estado } = item;
  const hub = universo.sku === PRODUTO_PRINCIPAL ? "/inicio" : `/universos/${universo.slug}`;
  const conhecer = `/universos/${universo.slug}/conhecer`;
  return (
    <article className="flex flex-col overflow-hidden rounded-bolha bg-papel shadow-cartao" aria-labelledby={`u-${universo.slug}`}>
      <IlustracaoUniverso universo={universo} imagem={produto.imageUrl} nome={produto.name} className="rounded-none" />
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex flex-wrap items-center gap-2">
          <Etiqueta cor={universo.cor.forte} fundo={universo.cor.claro}>{universo.faixas}</Etiqueta>
          <Etiqueta cor={estado === "liberado" ? "#1D7A52" : "#5B6A80"} fundo={estado === "liberado" ? "#E2F6EC" : "#F1EDE6"}>{ROTULO[estado]}</Etiqueta>
        </div>
        <h2 id={`u-${universo.slug}`} className="text-2xl">{produto.name}</h2>
        <p className="text-tinta-suave">{produto.tagline}</p>
        {estado === "recusado" && <p className="text-sm">O último pagamento não foi aprovado. Você pode tentar de novo quando quiser.</p>}
        <div className="mt-auto pt-2">
          {estado === "liberado" && <BotaoLink href={hub} tamanho="lg" className="w-full">Acessar Universo</BotaoLink>}
          {(estado === "bloqueado" || estado === "recusado") && <BotaoLink href={conhecer} tamanho="lg" variante="secundario" className="w-full">Conhecer Universo</BotaoLink>}
          {estado === "processando" && (
            <p role="status" className="flex min-h-14 items-center justify-center rounded-full bg-amarelo-claro px-4 text-center font-bold text-amarelo-forte">Aguardando confirmação de pagamento</p>
          )}
        </div>
      </div>
    </article>
  );
}

export default async function UniversosPage() {
  const { user } = await contextoFamilia();
  const itens = await estadosDosProdutos(user);
  const novos = itens.filter((i) => i.celebrar);

  return (
    <div className="space-y-6">
      {itens.some((i) => i.estado === "processando") && <AguardarConfirmacao />}
      {novos.map(({ produto, universo }) => (
        <section key={produto.sku} role="status" className="flex flex-col items-center gap-4 rounded-bolha p-6 text-center shadow-flutua sm:flex-row sm:text-left" style={{ background: universo.cor.claro }}>
          <Mascote expressao="comemorando" className="w-32 shrink-0" decorativo />
          <div className="flex-1">
            <h2 className="text-3xl">Novo universo desbloqueado!</h2>
            <p className="mt-1 text-lg">{produto.name} já está liberado, com os mesmos perfis das crianças.</p>
          </div>
          <form action={fecharComemoracao} className="flex flex-col gap-2">
            <input type="hidden" name="sku" value={produto.sku} />
            <Botao type="submit" name="explorar" value="1" tamanho="lg">COMEÇAR A EXPLORAR</Botao>
            <Botao type="submit" variante="suave">Fechar</Botao>
          </form>
        </section>
      ))}
      <TituloPagina titulo="Universos de Aprendizagem" subtitulo="O Pequenos Gênios e universos especiais para aprofundar cada área. Todos usam os mesmos perfis das crianças." />
      <div className="grid gap-5 md:grid-cols-2">{itens.map((i) => <CartaoUniverso key={i.produto.sku} item={i} />)}</div>
      <p className="text-sm text-tinta-suave">Preços e compras ficam nas páginas de apresentação, que pedem a confirmação de um adulto.</p>
    </div>
  );
}

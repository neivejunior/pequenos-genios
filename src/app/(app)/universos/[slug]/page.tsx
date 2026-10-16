import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { CartaoCaderno, iconeDaAtividade } from "@/components/cartoes";
import { Figura } from "@/components/figura";
import { BarraProgresso, Etiqueta } from "@/components/ui";
import { IlustracaoUniverso } from "@/components/universos/ilustracao";
import { itemDoUniverso, PRODUTO_PRINCIPAL, universoPorSlug, type Universo } from "@/content/universos";
import { TRILHA_FAIXA, trilhaDaIdade, type Atividade, type Trilha } from "@/content/tipos";
import { contextoFamilia } from "@/server/contexto";
import { exigirProduto, produtoPorSku } from "@/server/produtos";
import { progressoNoUniverso } from "@/server/universos";

export async function generateMetadata({ params }: PageProps<"/universos/[slug]">): Promise<Metadata> {
  const u = universoPorSlug((await params).slug);
  return { title: u ? (await produtoPorSku(u.sku))?.name ?? "Universo" : "Universo" };
}

function CartaoItem({ universo, atividade, rotulo, feito }: { universo: Universo; atividade: Atividade; rotulo: string; feito: boolean }) {
  return (
    <Link href={`/universos/${universo.slug}/${atividade.slug}`} className="flex items-center gap-4 rounded-cartao bg-papel p-4 shadow-cartao hover:-translate-y-0.5">
      <span className="w-16 shrink-0 rounded-2xl p-2" style={{ background: universo.cor.claro }}><Figura refFigura={iconeDaAtividade(atividade)} decorativa /></span>
      <span className="flex-1">
        <span className="block text-sm font-bold" style={{ color: universo.cor.forte }}>{rotulo}</span>
        <strong className="block text-lg leading-tight">{atividade.titulo}</strong>
        <span className="text-sm text-tinta-suave">{atividade.minutos} min · {atividade.formatos.includes("tela") ? "Na tela" : "Brincadeira"}</span>
      </span>
      {feito && <span className="text-sm font-bold text-verde-forte">Feito</span>}
    </Link>
  );
}

function Programa({ universo, trilha, feitos }: { universo: Universo; trilha: Trilha; feitos: Map<string, number> }) {
  const programa = universo.programa!;
  const prontos = programa.dias.filter((d) => feitos.has(d.itens[trilha])).length;
  const proximo = programa.dias.find((d) => !feitos.has(d.itens[trilha]));
  return (
    <section className="space-y-4">
      <div className="rounded-cartao bg-papel p-5 shadow-cartao">
        <h2 className="text-2xl">{programa.nome}</h2>
        <p className="mb-3 text-tinta-suave">
          {prontos} de {programa.dias.length} dias feitos.{programa.dias.length < programa.totalDias && ` Os dias ${programa.dias.length + 1} a ${programa.totalDias} estão em preparação.`}
          {proximo && ` Próximo: dia ${proximo.dia}.`}
        </p>
        <BarraProgresso valor={prontos} total={programa.dias.length} cor={universo.cor.base} rotulo={`${programa.nome}: ${prontos} dias feitos`} />
      </div>
      {Array.from({ length: Math.ceil(programa.dias.length / 7) }, (_, w) => {
        const semana = programa.dias.slice(w * 7, w * 7 + 7);
        const feitosNaSemana = semana.filter((d) => feitos.has(d.itens[trilha])).length;
        const atual = proximo ? semana.includes(proximo) : w === 0;
        return (
          <details key={w} open={atual} className="rounded-cartao bg-papel/60 p-3 shadow-cartao [&_summary]:list-none">
            <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-3 px-2 font-bold">
              <span>Semana {w + 1} <span className="font-normal text-tinta-suave">· dias {semana[0].dia} a {semana.at(-1)!.dia}</span></span>
              <span className="text-sm" style={{ color: universo.cor.forte }}>{feitosNaSemana} de {semana.length}</span>
            </summary>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              {semana.map((d) => {
                const a = itemDoUniverso(universo, d.itens[trilha])!;
                return <CartaoItem key={d.dia} universo={universo} atividade={a} rotulo={`Dia ${d.dia} · ${d.tema}${proximo?.dia === d.dia ? " · próximo" : ""}`} feito={feitos.has(a.slug)} />;
              })}
            </div>
          </details>
        );
      })}
    </section>
  );
}

function Mundos({ universo, trilha, feitos }: { universo: Universo; trilha: Trilha; feitos: Map<string, number> }) {
  const mundos = universo.mundos!;
  const atual = (mundos.lista.find((m) => m.itens[trilha].some((s) => !feitos.has(s))) ?? mundos.lista[0]).slug;
  return (
    <section className="space-y-6">
      {mundos.lista.map((m, k) => (
        <details key={m.slug} open={m.slug === atual} className="rounded-cartao bg-papel/60 p-3 shadow-cartao [&_summary]:list-none">
          <summary className="flex min-h-12 cursor-pointer flex-wrap items-center gap-3 px-2">
            <span className="w-10"><Figura refFigura={m.figura} decorativa /></span>
            <span className="titulo text-2xl" lang="en">{m.nome}</span> <span className="text-tinta-suave">{m.nomePt}</span>
            <span className="ml-auto text-sm font-bold" style={{ color: universo.cor.forte }}>Mundo {k + 1} · {m.itens[trilha].filter((s) => feitos.has(s)).length} de {m.itens[trilha].length}</span>
          </summary>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            {m.itens[trilha].map((s) => {
              const a = itemDoUniverso(universo, s)!;
              return <CartaoItem key={s} universo={universo} atividade={a} rotulo={m.nome} feito={feitos.has(s)} />;
            })}
          </div>
        </details>
      ))}
      {mundos.planejados.length > 0 && <div className="rounded-cartao border-2 border-dashed border-linha bg-papel p-5">
        <h2 className="text-xl">Próximos mundos, em preparação</h2>
        <ul className="mt-3 flex flex-wrap gap-3">
          {mundos.planejados.map((m) => (
            <li key={m.nome} className="flex items-center gap-2 rounded-full bg-creme px-3 py-1 text-tinta-suave">
              <span className="w-6 opacity-60 grayscale"><Figura refFigura={m.figura} decorativa /></span><span lang="en">{m.nome}</span>
            </li>
          ))}
        </ul>
      </div>}
    </section>
  );
}

export default async function UniversoPage({ params }: PageProps<"/universos/[slug]">) {
  const universo = universoPorSlug((await params).slug);
  if (!universo) notFound();
  if (universo.sku === PRODUTO_PRINCIPAL) redirect("/inicio");
  await exigirProduto(universo.sku);
  const { user, crianca } = await contextoFamilia();
  const [produto, feitos] = await Promise.all([produtoPorSku(universo.sku), progressoNoUniverso(user.id, crianca.id, universo.sku)]);
  if (!produto) notFound();
  const trilha = trilhaDaIdade(crianca.age);

  return (
    <div className="space-y-8">
      <Link href="/universos" className="inline-flex min-h-11 items-center font-bold text-azul-forte hover:underline">Todos os universos</Link>
      <section className="grid items-center gap-6 md:grid-cols-[1fr_1.2fr]">
        <IlustracaoUniverso universo={universo} imagem={produto.imageUrl} nome={produto.name} />
        <div>
          <Etiqueta cor={universo.cor.forte} fundo={universo.cor.claro}>{TRILHA_FAIXA[trilha]}</Etiqueta>
          <h1 className="mt-2 text-4xl">{produto.name}</h1>
          <p className="mt-2 text-lg">Atividades escolhidas para {crianca.nickname}, com {crianca.age} anos. O progresso aqui fica separado do Pequenos Gênios.</p>
        </div>
      </section>
      {universo.programa ? <Programa universo={universo} trilha={trilha} feitos={feitos} /> : <Mundos universo={universo} trilha={trilha} feitos={feitos} />}
      {universo.cadernos.length > 0 && (
        <section>
          <h2 className="mb-3 text-2xl">Materiais para imprimir</h2>
          <div className="grid gap-4 md:grid-cols-2">{universo.cadernos.map((c) => <CartaoCaderno key={c.slug} caderno={c} />)}</div>
        </section>
      )}
    </div>
  );
}

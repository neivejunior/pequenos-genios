import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CapaCaderno } from "@/components/cartoes";
import { BotaoLink, Etiqueta } from "@/components/ui";
import { cadernoPorSlug, quantidadeDeAtividades } from "@/content/cadernos";
import { MUNDO_POR_SLUG } from "@/content/mundos";
import { TRILHA_FAIXA } from "@/content/tipos";
import { cadernoDeUniverso, PRODUTO_PRINCIPAL, universoPorSku } from "@/content/universos";
import { exigirProduto } from "@/server/produtos";

/** Cadernos do produto principal e materiais exclusivos dos universos. */
const material = (slug: string) => cadernoPorSlug(slug) ?? cadernoDeUniverso(slug);

export async function generateMetadata({ params }: PageProps<"/biblioteca/[slug]">): Promise<Metadata> {
  return { title: material((await params).slug)?.titulo ?? "Caderno" };
}

export default async function CadernoPage({ params }: PageProps<"/biblioteca/[slug]">) {
  const caderno = material((await params).slug);
  if (!caderno) notFound();
  await exigirProduto(caderno.universo?.sku ?? PRODUTO_PRINCIPAL);
  const mundo = caderno.mundo ? MUNDO_POR_SLUG[caderno.mundo] : null;
  const universo = caderno.universo ? universoPorSku(caderno.universo.sku) : null;
  const base = `/api/pdf/${caderno.slug}`;

  return (
    <div className="space-y-6">
      {universo
        ? <Link href={`/universos/${universo.slug}`} className="font-bold text-azul-forte underline">Voltar ao {caderno.universo!.nome}</Link>
        : <Link href="/biblioteca" className="font-bold text-azul-forte underline">Voltar à biblioteca</Link>}
      <div className="grid gap-6 md:grid-cols-[14rem_1fr]">
        <CapaCaderno caderno={caderno} className="mx-auto w-48 md:w-full" />
        <div>
          <h1 className="text-3xl sm:text-4xl">{caderno.titulo}</h1>
          <div className="mt-3 flex flex-wrap gap-2">
            <Etiqueta>{caderno.trilha === "todas" ? "Para a família" : TRILHA_FAIXA[caderno.trilha]}</Etiqueta>
            {mundo && <Etiqueta cor={mundo.cor.forte} fundo={mundo.cor.claro}>{mundo.nome}</Etiqueta>}
            {caderno.universo && <Etiqueta cor={caderno.universo.cor.forte} fundo={caderno.universo.cor.claro}>{caderno.universo.nome}</Etiqueta>}
            <Etiqueta>{caderno.tipo === "bonus" ? `${caderno.paginas.length + 2} páginas` : `${quantidadeDeAtividades(caderno)} atividades`}</Etiqueta>
            <Etiqueta>A4</Etiqueta>
          </div>
          <p className="mt-3 text-lg">{caderno.descricao}</p>
          <p className="mt-2 text-tinta-suave">{caderno.objetivo}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <BotaoLink href={`${base}?versao=colorida&download=1`} prefetch={false} tamanho="lg">Baixar PDF colorido</BotaoLink>
            {caderno.tipo !== "bonus" && (
              <BotaoLink href={`${base}?versao=economica&download=1`} prefetch={false} tamanho="lg" variante="secundario">Baixar versão econômica</BotaoLink>
            )}
          </div>
          {caderno.tipo !== "bonus" && <p className="mt-2 text-sm text-tinta-suave">A versão econômica tem só traços: gasta pouca tinta e a criança pode colorir.</p>}
          <p className="mt-2 text-sm text-tinta-suave">Para imprimir: papel A4, tamanho real (100%), sem &quot;ajustar à página&quot;.</p>
        </div>
      </div>

      <section>
        <h2 className="mb-3 text-2xl">Visualizar</h2>
        <iframe title={`Pré-visualização do caderno ${caderno.titulo}`} src={`${base}?versao=colorida`} className="h-[75dvh] w-full rounded-cartao border-2 border-linha bg-papel" />
        <p className="mt-2 text-sm text-tinta-suave">
          Se a pré-visualização não aparecer no seu celular, <a className="font-bold underline" href={`${base}?versao=colorida`} target="_blank" rel="noopener">abra o PDF em outra aba</a>.
        </p>
      </section>

      <section className="rounded-cartao bg-papel p-5 shadow-cartao">
        <h2 className="text-xl">O que tem dentro</h2>
        <ol className="mt-3 list-decimal space-y-1 pl-6">
          {caderno.paginas.map((p) => <li key={p.titulo}>{p.titulo}</li>)}
        </ol>
      </section>
    </div>
  );
}

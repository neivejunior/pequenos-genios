import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PlayerAtividade } from "@/components/atividade/player";
import { contextoDoUniverso } from "@/components/universos/contexto";
import { itemDoUniverso, universoPorSlug, type Universo } from "@/content/universos";
import { trilhaDaIdade } from "@/content/tipos";
import { contextoFamilia } from "@/server/contexto";
import { exigirProduto, produtoPorSku } from "@/server/produtos";
import { progressoNoUniverso } from "@/server/universos";

export const metadata: Metadata = { title: "Atividade do universo" };

/** Próxima atividade da mesma trilha, na ordem do programa ou do mundo. */
function proximaDa(universo: Universo, slug: string, trilha: "exploradores" | "descobridores") {
  const ordem = universo.programa
    ? universo.programa.dias.map((d) => d.itens[trilha])
    : (universo.mundos?.lista ?? []).flatMap((m) => m.itens[trilha]);
  const i = ordem.indexOf(slug);
  const s = i >= 0 ? ordem[i + 1] : ordem[0];
  return s ? itemDoUniverso(universo, s) : undefined;
}

export default async function ItemUniversoPage({ params }: PageProps<"/universos/[slug]/[item]">) {
  const { slug, item } = await params;
  const universo = universoPorSlug(slug);
  const atividade = universo && itemDoUniverso(universo, item);
  if (!universo || !atividade) notFound();
  await exigirProduto(universo.sku);
  const { user, crianca } = await contextoFamilia();
  const [produto, feitos] = await Promise.all([produtoPorSku(universo.sku), progressoNoUniverso(user.id, crianca.id, universo.sku)]);
  const proxima = proximaDa(universo, atividade.slug, trilhaDaIdade(crianca.age));

  return (
    <PlayerAtividade
      key={atividade.slug}
      atividade={atividade}
      favorita={false}
      vezes={feitos.get(atividade.slug) ?? 0}
      proxima={proxima ? { slug: proxima.slug, titulo: proxima.titulo } : null}
      universo={contextoDoUniverso(universo, produto?.name ?? universo.slug)}
    />
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FormularioProduto } from "@/components/admin/formulario-produto";
import { universoPorSku } from "@/content/universos";
import { getAppUrl } from "@/lib/env";
import { produtoPorSku } from "@/server/produtos";
import { requireAdmin } from "@/server/session";

export const metadata: Metadata = { title: "Editar produto" };

export default async function EditarProdutoPage({ params }: PageProps<"/admin/produtos/[sku]">) {
  await requireAdmin();
  const { sku } = await params;
  const [produto, universo] = [await produtoPorSku(sku), universoPorSku(sku)];
  if (!produto || !universo) notFound();
  const preco = (produto.priceCents / 100).toFixed(2).replace(".", ",").replace(",00", "");
  const dias = universo.programa ? `${universo.programa.dias.length} de ${universo.programa.totalDias} dias prontos` : null;
  const mundos = universo.mundos ? `${universo.mundos.lista.length} de ${universo.mundos.total} mundos prontos` : null;

  return (
    <div className="space-y-6">
      <Link href="/admin" className="font-bold text-azul-forte underline">Voltar</Link>
      <h1 className="text-3xl">{produto.name}</h1>
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <section className="rounded-cartao bg-papel p-5 shadow-cartao">
          <FormularioProduto sku={sku} valores={{
            name: produto.name, tagline: produto.tagline, description: produto.description, preco,
            checkoutUrl: produto.checkoutUrl ?? "", hotmartProductId: produto.hotmartProductId ?? "", imageUrl: produto.imageUrl ?? "", enabled: produto.enabled,
          }} />
        </section>
        <aside className="space-y-4">
          <section className="rounded-cartao bg-papel p-5 shadow-cartao">
            <h2 className="text-xl">Conteúdo do universo</h2>
            <ul className="mt-2 list-disc space-y-1 pl-6">
              <li>{universo.atividades.length || "Todas as"} atividades{universo.atividades.length ? "" : " do produto principal"}</li>
              {dias && <li>{dias}</li>}
              {mundos && <li>{mundos}</li>}
              <li>{universo.cadernos.length} material(is) em PDF</li>
              <li>Prévias na apresentação: {universo.previas.length}</li>
            </ul>
            <p className="mt-3 text-sm text-tinta-suave">O conteúdo é publicado junto com o app. A edição de atividades pela tela fica para a próxima etapa do admin.</p>
          </section>
          <section className="rounded-cartao bg-papel p-5 shadow-cartao text-sm">
            <h2 className="text-xl">Como ligar na Hotmart</h2>
            <ol className="mt-2 list-decimal space-y-1 pl-5">
              <li>Crie o produto na Hotmart com o mesmo preço exibido aqui.</li>
              <li>Copie o ID do produto e o link do checkout para os campos ao lado.</li>
              <li>No webhook da Hotmart (versão 2.0), use <code className="break-all">{getAppUrl()}/api/webhooks/hotmart</code> e marque compra aprovada, completa, boleto impresso, cancelada, reembolsada, chargeback, atrasada e expirada.</li>
              <li>Na página de obrigado da Hotmart, use <code className="break-all">{getAppUrl()}/universos/{universo.slug}/conhecer?retorno=1</code>.</li>
            </ol>
          </section>
        </aside>
      </div>
    </div>
  );
}

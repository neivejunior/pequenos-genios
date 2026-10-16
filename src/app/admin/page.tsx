import type { Metadata } from "next";
import Link from "next/link";
import { concederAcessoManual, revogarAcesso } from "@/app/acoes/admin";
import { Botao, Etiqueta } from "@/components/ui";
import { precoEmReais } from "@/components/universos/formato";
import { buscarPermissoes, comprasRecentes, metricasPorProduto, resumoGeral } from "@/server/admin";
import { checkoutConfigurado, listarProdutos } from "@/server/produtos";
import { requireAdmin } from "@/server/session";

export const metadata: Metadata = { title: "Admin" };

const STATUS: Record<string, string> = {
  approved: "Aprovado", complete: "Concluído", refunded: "Reembolsado", chargeback: "Chargeback", canceled: "Cancelado",
  billet_printed: "Aguardando pagamento", expired: "Expirado", delayed: "Atrasado",
};
const data = (d: Date) => d.toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit", timeZone: "America/Sao_Paulo" });

export default async function AdminPage({ searchParams }: PageProps<"/admin">) {
  await requireAdmin();
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q.slice(0, 100) : "";
  const [produtos, metricas, compras, permissoes, geral] = await Promise.all([listarProdutos(), metricasPorProduto(), comprasRecentes(), buscarPermissoes(q), resumoGeral()]);
  const nome = (sku: string | null) => produtos.find((p) => p.sku === sku)?.name ?? sku ?? "Desconhecido";

  return (
    <div className="space-y-10">
      <section>
        <h1 className="mb-1 text-3xl">Produtos e universos</h1>
        <p className="mb-4 text-tinta-suave">{geral.responsaveis} {geral.responsaveis === 1 ? "responsável com acesso ativo" : "responsáveis com acesso ativo"}. Métricas de cliques e compras: últimos 30 dias.</p>
        <div className="grid gap-4 md:grid-cols-2">
          {produtos.map((p) => {
            const m = metricas.find((x) => x.sku === p.sku);
            const divergente = m?.ultimoValorPago != null && m.ultimoValorPago !== p.priceCents;
            return (
              <article key={p.sku} className="space-y-3 rounded-cartao bg-papel p-5 shadow-cartao">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-xl">{p.name}</h2>
                  <Etiqueta>{p.enabled ? "Publicado" : "Oculto"}</Etiqueta>
                  <Etiqueta cor={checkoutConfigurado(p) && p.hotmartProductId ? "#1D7A52" : "#8A5A00"} fundo={checkoutConfigurado(p) && p.hotmartProductId ? "#E2F6EC" : "#FFF3D1"}>
                    {checkoutConfigurado(p) && p.hotmartProductId ? "Checkout configurado" : "Checkout pendente"}
                  </Etiqueta>
                </div>
                <p className="text-sm text-tinta-suave">SKU {p.sku} · preço exibido {precoEmReais(p.priceCents)}</p>
                {divergente && <p role="alert" className="text-sm font-bold text-coral-forte">Atenção: a última compra aprovada pagou {precoEmReais(m.ultimoValorPago!)}. Confira o preço na Hotmart e o preço exibido.</p>}
                <dl className="grid grid-cols-3 gap-2 text-center text-sm">
                  <div className="rounded-2xl bg-creme p-2"><dt>Cliques</dt><dd className="titulo text-xl">{m?.cliques ?? 0}</dd></div>
                  <div className="rounded-2xl bg-creme p-2"><dt>Compras pelo app</dt><dd className="titulo text-xl">{m?.comprasDoApp ?? 0}</dd></div>
                  <div className="rounded-2xl bg-creme p-2"><dt>Conversão</dt><dd className="titulo text-xl">{m?.conversao == null ? "—" : `${Math.round(m.conversao * 100)}%`}</dd></div>
                  <div className="rounded-2xl bg-creme p-2"><dt>Aprovadas</dt><dd className="titulo text-xl">{m?.aprovadas ?? 0}</dd></div>
                  <div className="rounded-2xl bg-creme p-2"><dt>Reembolsos</dt><dd className="titulo text-xl">{m?.reembolsos ?? 0}</dd></div>
                  <div className="rounded-2xl bg-creme p-2"><dt>Acessos ativos</dt><dd className="titulo text-xl">{m?.acessosAtivos ?? 0}</dd></div>
                </dl>
                <Link href={`/admin/produtos/${p.sku}`} className="inline-flex min-h-11 items-center font-bold text-azul-forte underline">Editar produto e ver conteúdo</Link>
              </article>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-2xl">Compras recentes</h2>
        {compras.length ? (
          <div className="overflow-x-auto rounded-cartao bg-papel shadow-cartao">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead><tr className="border-b border-linha"><th className="p-3">Quando</th><th className="p-3">Produto</th><th className="p-3">E-mail</th><th className="p-3">Situação</th><th className="p-3">Valor</th><th className="p-3">Origem</th></tr></thead>
              <tbody>
                {compras.map((c) => (
                  <tr key={c.id} className="border-b border-linha/60">
                    <td className="p-3">{data(c.em)}</td><td className="p-3">{nome(c.sku)}</td><td className="p-3">{c.email}</td>
                    <td className="p-3">{STATUS[c.status] ?? c.status}</td><td className="p-3">{c.paidCents == null ? "—" : precoEmReais(c.paidCents)}</td>
                    <td className="p-3">{c.viaApp ? "Botão do app" : "Funil externo"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <p className="text-tinta-suave">Nenhuma compra recebida ainda. Elas aparecem aqui quando a Hotmart enviar o webhook.</p>}
      </section>

      <section id="permissoes">
        <h2 className="mb-3 text-2xl">Permissões</h2>
        {sp.aviso === "concedido" && <p role="status" className="mb-3 font-bold text-verde-forte">Acesso concedido.</p>}
        {sp.aviso === "revogado" && <p role="status" className="mb-3 font-bold text-verde-forte">Acesso manual revogado.</p>}
        {sp.aviso === "invalido" && <p role="alert" className="mb-3 font-bold text-coral-forte">Não foi possível. Confira o e-mail e o produto.</p>}
        <form action="/admin#permissoes" className="mb-4 flex gap-2">
          <label htmlFor="busca-perm" className="sr-only">Buscar por e-mail</label>
          <input id="busca-perm" name="q" defaultValue={q} placeholder="Buscar por e-mail" className="min-h-12 flex-1 rounded-full border-2 border-linha bg-papel px-5 outline-none focus:border-azul" />
          <Botao type="submit">Buscar</Botao>
        </form>
        <ul className="mb-6 space-y-2">
          {permissoes.map((p) => (
            <li key={p.id} className="flex flex-wrap items-center gap-3 rounded-2xl bg-papel p-3 shadow-cartao">
              <span className="flex-1"><strong>{p.email}</strong> · {nome(p.sku)} · {p.status === "active" ? "ativo" : `revogado (${p.motivo ?? "—"})`} · {p.origem === "manual" ? "concessão manual" : "compra"}</span>
              {p.origem === "manual" && p.status === "active" && (
                <form action={revogarAcesso}><input type="hidden" name="id" value={p.id} /><input type="hidden" name="q" value={q} /><Botao type="submit" variante="suave">Revogar</Botao></form>
              )}
            </li>
          ))}
          {!permissoes.length && <li className="text-tinta-suave">Nenhuma permissão encontrada.</li>}
        </ul>
        <form action={concederAcessoManual} className="grid gap-3 rounded-cartao bg-papel p-5 shadow-cartao sm:grid-cols-[1fr_auto_auto] sm:items-end">
          <label className="font-bold">E-mail da conta<input name="email" type="email" required className="mt-1 block min-h-12 w-full rounded-peca border-2 border-linha px-4" /></label>
          <label className="font-bold">Produto
            <select name="sku" className="mt-1 block min-h-12 w-full rounded-peca border-2 border-linha bg-papel px-3">{produtos.map((p) => <option key={p.sku} value={p.sku}>{p.name}</option>)}</select>
          </label>
          <Botao type="submit">Conceder acesso</Botao>
        </form>
        <p className="mt-2 text-sm text-tinta-suave">Use para compras feitas com outro e-mail, presentes ou suporte. Compras pela Hotmart são liberadas e revogadas automaticamente.</p>
      </section>
    </div>
  );
}

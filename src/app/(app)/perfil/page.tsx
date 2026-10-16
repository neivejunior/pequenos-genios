import type { Metadata } from "next";
import Link from "next/link";
import { sair } from "@/app/acoes/auth";
import { salvarConfiguracoes } from "@/app/acoes/familia";
import { CORES_IDADE } from "@/lib/cores-idade";
import { Botao, BotaoLink, Cartao, TituloPagina } from "@/components/ui";
import { atividadePorSlug } from "@/content/atividades";
import { MUNDOS } from "@/content/mundos";
import { TRILHA_NOME, trilhaDaIdade } from "@/content/tipos";
import { contextoFamilia } from "@/server/contexto";
import { MAX_CRIANCAS } from "@/server/familia";

export const metadata: Metadata = { title: "Perfil" };

export default async function PerfilPage({ searchParams }: PageProps<"/perfil">) {
  const { user, criancas, crianca, historico } = await contextoFamilia();
  const sp = await searchParams;
  const diasAtivos = new Set(historico.conclusoes.map((c) => c.em.toISOString().slice(0, 10))).size;
  const porMundo = MUNDOS.map((m) => ({ m, n: historico.conclusoes.filter((c) => atividadePorSlug(c.slug)?.mundo === m.slug).length })).filter((x) => x.n > 0);

  return (
    <div className="space-y-8">
      <TituloPagina titulo="Perfil" subtitulo={`Conta de ${user.email}`} />
      {sp.salvo && <p role="status" className="rounded-peca bg-verde-claro p-3 font-bold text-verde-forte">Configurações salvas.</p>}
      {sp.excluido && <p role="status" className="rounded-peca bg-azul-claro p-3 font-bold text-azul-forte">Perfil excluído, junto com o histórico daquela criança.</p>}

      <section>
        <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-2xl">Crianças</h2>
          <div className="flex flex-wrap gap-2">
            <BotaoLink href="/familia" variante="secundario">Espaço da Família</BotaoLink>
            <BotaoLink href="/universos" variante="secundario">Universos de Aprendizagem</BotaoLink>
            {criancas.length < MAX_CRIANCAS && <BotaoLink href="/boas-vindas?nova=1" variante="suave">Adicionar criança</BotaoLink>}
          </div>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {criancas.map((c) => (
            <li key={c.id}>
              <Link href={`/perfil/criancas/${c.id}`} className="flex items-center gap-4 rounded-cartao bg-papel p-4 shadow-cartao hover:-translate-y-0.5">
                <span className="titulo grid size-14 place-items-center rounded-full text-2xl" style={{ background: CORES_IDADE[c.age].base, color: c.age === 3 ? "#263449" : "#fff" }} aria-hidden>
                  {c.nickname.charAt(0).toUpperCase()}
                </span>
                <span className="flex-1">
                  <span className="titulo block text-xl">{c.nickname}</span>
                  <span className="text-sm text-tinta-suave">{c.age} anos · {TRILHA_NOME[trilhaDaIdade(c.age)]}</span>
                </span>
                <span className="font-bold text-azul-forte">Editar</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Cartao>
        <h2 className="text-2xl">Resumo de {crianca.nickname}</h2>
        {historico.conclusoes.length ? (
          <ul className="mt-3 space-y-1.5">
            <li>{crianca.nickname} participou de {historico.conclusoes.length} {historico.conclusoes.length === 1 ? "atividade" : "atividades"} em {diasAtivos} {diasAtivos === 1 ? "dia" : "dias"}.</li>
            {porMundo.map(({ m, n }) => <li key={m.slug}>{n} {n === 1 ? "atividade" : "atividades"} no {m.nome}.</li>)}
            <li>{historico.favoritos.length} {historico.favoritos.length === 1 ? "atividade favorita" : "atividades favoritas"}.</li>
          </ul>
        ) : (
          <p className="mt-2 text-tinta-suave">Ainda não há atividades registradas. Quando vocês concluírem uma, ela aparece aqui.</p>
        )}
        <p className="mt-3 text-sm text-tinta-suave">Este resumo mostra participação, não avalia o desenvolvimento da criança.</p>
      </Cartao>

      <Cartao>
        <h2 className="text-2xl">Configurações</h2>
        <form action={salvarConfiguracoes} className="mt-4 space-y-4">
          <label className="flex min-h-12 items-start gap-3">
            <input type="checkbox" name="narration" defaultChecked={user.narration} className="mt-1 size-6 accent-azul" />
            <span><strong>Narração das instruções</strong><br /><span className="text-sm text-tinta-suave">Usa a voz em português do próprio aparelho, quando disponível.</span></span>
          </label>
          <label className="flex min-h-12 items-start gap-3">
            <input type="checkbox" name="reducedMotion" defaultChecked={user.reducedMotion} className="mt-1 size-6 accent-azul" />
            <span><strong>Reduzir animações</strong><br /><span className="text-sm text-tinta-suave">Deixa a tela mais calma. O aparelho também pode pedir isso automaticamente.</span></span>
          </label>
          <Botao type="submit">Salvar configurações</Botao>
        </form>
      </Cartao>

      <section className="flex flex-wrap items-center gap-4">
        <Link href="/ajuda" className="font-bold text-azul-forte underline">Ajuda</Link>
        <Link href="/termos" className="font-bold text-azul-forte underline">Termos de uso</Link>
        <Link href="/privacidade" className="font-bold text-azul-forte underline">Política de privacidade</Link>
        <form action={sair} className="ml-auto"><Botao type="submit" variante="perigo">Sair da conta</Botao></form>
      </section>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { CartaoAtividade, CartaoCaderno, CartaoMundo, iconeDaAtividade } from "@/components/cartoes";
import { Figura } from "@/components/figura";
import { Mascote } from "@/components/mascote";
import { BarraProgresso, BotaoLink } from "@/components/ui";
import { atividadePorSlug } from "@/content/atividades";
import { CADERNOS } from "@/content/cadernos";
import { atividadeDoDia } from "@/content/jornada";
import { MUNDO_POR_SLUG, MUNDOS } from "@/content/mundos";
import { recomendar, sugestaoDeEquilibrio } from "@/lib/recomendacao";
import { contextoPrincipal } from "@/server/contexto";
import { progressoDaJornada } from "@/server/familia";

export const metadata: Metadata = { title: "Início" };

function saudacao(agora: Date) {
  const hora = Number(new Intl.DateTimeFormat("pt-BR", { hour: "numeric", hour12: false, timeZone: "America/Sao_Paulo" }).format(agora));
  if (hora < 12) return "Bom dia!";
  if (hora < 18) return "Boa tarde!";
  return "Boa noite!";
}

export default async function InicioPage() {
  const { crianca, historico } = await contextoPrincipal();
  const agora = new Date();
  const { trilha, dias } = await progressoDaJornada(crianca);
  const feitosNaJornada = [...dias.values()].filter((s) => s === "concluido").length;
  const proximoDia = Array.from({ length: 30 }, (_, i) => i + 1).find((d) => !dias.has(d)) ?? 30;
  const recomendadas = recomendar(crianca, historico, agora);

  const missao = crianca.journeyStartedAt
    ? { ...atividadeDoDia(trilha, proximoDia, crianca.age), rotulo: `Dia ${proximoDia} da jornada` }
    : { atividade: recomendadas[0], tema: null, rotulo: "Escolhida para hoje" };
  const mundoMissao = MUNDO_POR_SLUG[missao.atividade.mundo];
  const outras = recomendadas.filter((a) => a.slug !== missao.atividade.slug).slice(0, 4);

  const continuar = [...new Set([...historico.favoritos, ...historico.conclusoes.map((c) => c.slug)])]
    .map(atividadePorSlug).filter((a) => a !== undefined).slice(0, 4);
  const concluidas = new Set(historico.conclusoes.map((c) => c.slug));
  const cadernos = CADERNOS.filter((c) => c.trilha === trilha);
  const dica = sugestaoDeEquilibrio(historico);

  return (
    <div className="space-y-10">
      <section className="flex items-center gap-4">
        <Mascote expressao="boas-vindas" className="w-24 sm:w-28" decorativo />
        <div>
          <p className="titulo text-2xl text-azul-forte">{saudacao(agora)}</p>
          <h1 className="text-3xl sm:text-4xl">Hoje temos novas descobertas para {crianca.nickname}!</h1>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <div className="relative overflow-hidden rounded-bolha p-6 text-tinta shadow-flutua" style={{ background: mundoMissao.cor.claro }}>
          <span className="absolute -right-10 -bottom-12 size-52 rounded-full" style={{ background: mundoMissao.cor.base, opacity: 0.45 }} aria-hidden />
          <div className="relative flex items-start gap-4">
            <div className="flex-1">
              <h2 className="text-base font-bold" style={{ color: mundoMissao.cor.forte }}>Missão de hoje · {missao.rotulo}</h2>
              <p className="titulo mt-2 text-3xl leading-tight">{missao.tema ?? missao.atividade.titulo}</p>
              {missao.tema && <p className="mt-1 font-semibold">{missao.atividade.titulo}</p>}
              <p className="mt-2 max-w-md text-tinta-suave">{missao.atividade.descricao}</p>
              <p className="mt-3 flex flex-wrap gap-x-4 font-semibold">
                <span>{missao.atividade.minutos} minutos</span>
                <span>{mundoMissao.nome}</span>
              </p>
              <BotaoLink href={`/atividades/${missao.atividade.slug}`} tamanho="lg" className="mt-5">Começar atividade</BotaoLink>
            </div>
            <span className="hidden w-28 sm:block"><Figura refFigura={iconeDaAtividade(missao.atividade)} decorativa /></span>
          </div>
        </div>

        <div className="flex flex-col rounded-bolha bg-papel p-6 shadow-cartao">
          <h2 className="text-base font-bold text-tinta-suave">Nossa jornada</h2>
          <p className="titulo mt-2 text-3xl">{crianca.journeyStartedAt ? `Dia ${proximoDia} de 30` : "30 dias de descobertas"}</p>
          <div className="mt-4"><BarraProgresso valor={feitosNaJornada} total={30} rotulo="Dias concluídos da jornada" /></div>
          <p className="mt-2 text-sm text-tinta-suave">{feitosNaJornada} {feitosNaJornada === 1 ? "dia concluído" : "dias concluídos"}</p>
          <BotaoLink href="/jornada" variante="suave" className="mt-auto self-start">
            {crianca.journeyStartedAt ? "Ver calendário" : "Conhecer a jornada"}
          </BotaoLink>
        </div>
      </section>

      <nav aria-label="Atalhos da família" className="grid gap-3 sm:grid-cols-3">
        {[
          { href: "/conquistas", titulo: `Conquistas de ${crianca.nickname}`, texto: "O que vocês já viveram juntos", expressao: "estrela" as const },
          { href: "/historias", titulo: "Histórias", texto: "30 histórias para ler juntos", expressao: "lendo" as const },
          { href: "/familia", titulo: "Espaço da Família", texto: "Resumo de cada criança", expressao: "empatia" as const },
        ].map((x) => (
          <Link key={x.href} href={x.href} className="flex items-center gap-3 rounded-cartao bg-papel p-4 shadow-cartao hover:-translate-y-0.5">
            <Mascote expressao={x.expressao} className="w-12 shrink-0" decorativo />
            <span><strong className="block">{x.titulo}</strong><span className="text-sm text-tinta-suave">{x.texto}</span></span>
          </Link>
        ))}
      </nav>

      {dica && <p className="rounded-cartao border-2 border-dashed border-linha bg-papel p-4 font-semibold">{dica}</p>}

      <section>
        <h2 className="mb-4 text-2xl">Escolha uma aventura</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MUNDOS.map((m) => <CartaoMundo key={m.slug} mundo={m} />)}
        </div>
      </section>

      {outras.length > 0 && (
        <section>
          <h2 className="mb-4 text-2xl">Também separamos para {crianca.nickname}</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {outras.map((a) => <CartaoAtividade key={a.slug} atividade={a} concluida={concluidas.has(a.slug)} />)}
          </div>
        </section>
      )}

      {continuar.length > 0 && (
        <section>
          <h2 className="mb-4 text-2xl">Continue de onde parou</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {continuar.map((a) => <CartaoAtividade key={a.slug} atividade={a} concluida={concluidas.has(a.slug)} />)}
          </div>
        </section>
      )}

      <section>
        <div className="mb-4 flex items-end justify-between gap-4">
          <h2 className="text-2xl">Baixe e brinque</h2>
          <Link href="/biblioteca" className="font-bold text-azul-forte underline">Ver biblioteca</Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {cadernos.map((c) => <CartaoCaderno key={c.slug} caderno={c} />)}
        </div>
      </section>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ListaCertificados } from "@/components/certificados";
import { atividadePorSlug } from "@/content/atividades";
import { cadernoPorSlug } from "@/content/cadernos";
import { cadernoDeUniverso } from "@/content/universos";
import { MUNDOS } from "@/content/mundos";
import { TRILHA_NOME, trilhaDaIdade } from "@/content/tipos";
import { calcularConquistas, medir } from "@/lib/conquistas";
import { cookies } from "next/headers";
import { ocultarSugestoes } from "@/app/acoes/universos";
import { Mascote } from "@/components/mascote";
import { BarraProgresso, Botao, BotaoLink, TituloPagina } from "@/components/ui";
import { requireUser } from "@/server/session";
import { downloadsRecentes, resumoDaFamilia } from "@/server/familia";
import { SUGESTAO_COOKIE, universosParaSugerir, type ProdutoComEstado } from "@/server/produtos";

export const metadata: Metadata = { title: "Espaço da Família" };

const data = (d: Date) => d.toLocaleDateString("pt-BR", { day: "numeric", month: "short", timeZone: "America/Sao_Paulo" });

function Numero({ valor, rotulo }: { valor: number; rotulo: string }) {
  return (
    <div className="rounded-2xl bg-creme p-3">
      <span className="titulo block text-3xl">{valor}</span>
      <span className="text-sm text-tinta-suave">{rotulo}</span>
    </div>
  );
}

type Resumo = Awaited<ReturnType<typeof resumoDaFamilia>>[number];

function ResumoCrianca({ resumo }: { resumo: Resumo }) {
  const { crianca, historico, diasJornada } = resumo;
  const m = medir({ ...historico, diasJornada });
  const conquistas = calcularConquistas({ ...historico, diasJornada }).filter((c) => c.conquistada).length;
  const recentes = historico.conclusoes.slice(0, 8).map((c) => ({ ...c, atividade: atividadePorSlug(c.slug) })).filter((c) => c.atividade);
  const favoritas = historico.favoritos.map(atividadePorSlug).filter((a) => a !== undefined).slice(0, 6);
  const explorados = MUNDOS.filter((mu) => m.porMundo[mu.slug] > 0).map((mu) => mu.curto);

  return (
    <section className="space-y-5 rounded-bolha bg-papel p-5 shadow-cartao sm:p-7" aria-labelledby={`crianca-${crianca.id}`}>
      <header>
        <h2 id={`crianca-${crianca.id}`} className="text-3xl">{crianca.nickname}</h2>
        <p className="text-tinta-suave">{crianca.age} anos · trilha {TRILHA_NOME[trilhaDaIdade(crianca.age)]}</p>
      </header>

      <div className="grid grid-cols-3 gap-3">
        <Numero valor={m.distintas} rotulo={m.distintas === 1 ? "atividade feita" : "atividades feitas"} />
        <Numero valor={diasJornada} rotulo="dias da jornada" />
        <Numero valor={conquistas} rotulo={conquistas === 1 ? "conquista" : "conquistas"} />
      </div>

      <p className="text-lg">
        {m.distintas === 0
          ? `${crianca.nickname} ainda não começou as atividades. A missão de hoje é um ótimo ponto de partida.`
          : `${crianca.nickname} já brincou em ${explorados.length === 6 ? "todos os seis mundos" : explorados.join(", ")}.`}
      </p>

      <div>
        <h3 className="mb-2 text-xl">Mundos</h3>
        <ul className="space-y-2">
          {MUNDOS.map((mu) => (
            <li key={mu.slug} className="grid grid-cols-[7rem_1fr_auto] items-center gap-3">
              <span className="font-semibold">{mu.curto}</span>
              <BarraProgresso valor={m.porMundo[mu.slug]} total={Math.max(15, m.porMundo[mu.slug])} cor={mu.cor.base} rotulo={`${mu.nome}: ${m.porMundo[mu.slug]} atividades`} />
              <span className="w-8 text-right text-sm text-tinta-suave">{m.porMundo[mu.slug]}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <h3 className="mb-2 text-xl">Feito recentemente</h3>
          {recentes.length ? (
            <ul className="space-y-1">
              {recentes.map((c, i) => (
                <li key={`${c.slug}-${i}`} className="flex justify-between gap-3">
                  <Link href={`/atividades/${c.slug}`} className="font-semibold text-azul-forte hover:underline">{c.atividade!.titulo}</Link>
                  <span className="shrink-0 text-sm text-tinta-suave">{data(c.em)}</span>
                </li>
              ))}
            </ul>
          ) : <p className="text-tinta-suave">Nada ainda.</p>}
        </div>
        <div>
          <h3 className="mb-2 text-xl">Favoritas</h3>
          {favoritas.length ? (
            <ul className="space-y-1">{favoritas.map((a) => <li key={a.slug}><Link href={`/atividades/${a.slug}`} className="font-semibold text-azul-forte hover:underline">{a.titulo}</Link></li>)}</ul>
          ) : <p className="text-tinta-suave">Toque no coração de uma atividade para guardar aqui.</p>}
        </div>
      </div>

      <details className="rounded-2xl bg-creme p-4">
        <summary className="cursor-pointer font-bold">Certificados de {crianca.nickname}</summary>
        <div className="mt-3"><ListaCertificados criancaId={crianca.id} /></div>
      </details>
    </section>
  );
}

/** Objetivo escolhido no perfil → universo que combina com ele. */
const AFINIDADE: Record<string, string> = { fala: "pequenos_comunicadores", logica: "matematica_divertida", atencao: "matematica_divertida" };

/** Sugestão comercial discreta, só aqui na área dos responsáveis, uma por vez e com "Agora não". */
function DescubraNovosUniversos({ sugestao, total }: { sugestao: ProdutoComEstado; total: number }) {
  const { produto, universo } = sugestao;
  return (
    <section aria-labelledby="descubra" className="rounded-bolha border-2 border-dashed border-linha bg-papel p-5 sm:p-6">
      <p className="text-sm font-bold text-tinta-suave">Sugestão comercial para os responsáveis</p>
      <h2 id="descubra" className="mt-1 text-2xl">Descubra Novos Universos</h2>
      <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-center">
        <Mascote expressao={universo.mascote} className="w-20 shrink-0" decorativo />
        <div className="flex-1">
          <strong className="block text-lg">{produto.name}</strong>
          <p className="text-tinta-suave">{produto.tagline}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <BotaoLink href={`/universos/${universo.slug}/conhecer`} variante="secundario">Conhecer</BotaoLink>
          {total > 1 && <BotaoLink href="/universos" variante="suave">Ver os {total}</BotaoLink>}
          <form action={ocultarSugestoes}><Botao type="submit" variante="suave">Agora não</Botao></form>
        </div>
      </div>
    </section>
  );
}

export default async function FamiliaPage() {
  const user = await requireUser();
  const [resumos, downloads, sugeriveis, jar] = await Promise.all([resumoDaFamilia(user.id), downloadsRecentes(user.id), universosParaSugerir(user), cookies()]);
  const objetivos = resumos.flatMap((r) => r.crianca.goals);
  const preferido = objetivos.map((o) => AFINIDADE[o]).find((sku) => sugeriveis.some((s) => s.produto.sku === sku && s.estado === "bloqueado"));
  const disponiveis = sugeriveis.filter((s) => s.estado === "bloqueado");
  const sugestao = jar.get(SUGESTAO_COOKIE) ? undefined : disponiveis.find((s) => s.produto.sku === preferido) ?? disponiveis[0];

  return (
    <div className="space-y-6">
      <TituloPagina titulo="Espaço da Família" subtitulo="Um resumo do que cada criança tem vivido. Cada uma no seu ritmo, sem comparações." />
      {resumos.map((r) => <ResumoCrianca key={r.crianca.id} resumo={r} />)}
      {sugestao && <DescubraNovosUniversos sugestao={sugestao} total={disponiveis.length} />}
      <section className="rounded-bolha bg-papel p-5 shadow-cartao sm:p-7">
        <h2 className="mb-2 text-2xl">Materiais baixados</h2>
        {downloads.length ? (
          <ul className="space-y-1">
            {downloads.map((d, i) => (
              <li key={i} className="flex justify-between gap-3">
                <Link href={`/biblioteca/${d.slug}`} className="font-semibold text-azul-forte hover:underline">
                  {(cadernoPorSlug(d.slug) ?? cadernoDeUniverso(d.slug))?.titulo ?? d.slug}{d.versao === "economica" ? " (econômica)" : ""}
                </Link>
                <span className="shrink-0 text-sm text-tinta-suave">{data(d.em)}</span>
              </li>
            ))}
          </ul>
        ) : <p className="text-tinta-suave">Os PDFs que vocês baixarem aparecem aqui.</p>}
      </section>
    </div>
  );
}

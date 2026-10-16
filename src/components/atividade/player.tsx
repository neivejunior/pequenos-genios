"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { concluirAtividade, favoritarAtividade, marcarDiaJornada } from "@/app/acoes/familia";
import { concluirItemUniverso } from "@/app/acoes/universos";
import { Figura } from "@/components/figura";
import { JogoInterativo } from "@/components/jogos";
import { FRASES, sortear } from "@/components/jogos/comum";
import { Mascote } from "@/components/mascote";
import { Botao, BotaoLink, Etiqueta } from "@/components/ui";
import { MUNDO_POR_SLUG } from "@/content/mundos";
import type { Atividade } from "@/content/tipos";
import { FORMATO_NOME, iconeDaAtividade } from "../cartoes";
import { useFamilia } from "../contexto-familia";
import { BotaoOuvir, ProvedorNarracao, useNarracao } from "./narracao";
import { PainelAdulto } from "./painel-adulto";

function ideiaParaContinuar(a: Atividade) {
  const ideia = a.adaptacoes.find((t) => t.startsWith("Fora da tela")) ?? a.adaptacoes.find((t) => t.startsWith("Para ampliar")) ?? a.adaptacoes[0];
  return ideia.replace(/^(Fora da tela|Para ampliar|Para facilitar):\s*/, "").replace(/^./, (c) => c.toUpperCase());
}

type Etapa = "apresentacao" | "instrucoes" | "jogando" | "guia" | "conclusao";
/** Quando a atividade é de um universo adicional: cores, links e progresso daquele universo. */
export type ContextoUniverso = { sku: string; slug: string; nome: string; cor: { base: string; forte: string; claro: string } };
type Props = {
  atividade: Atividade; favorita: boolean; vezes: number; proxima: { slug: string; titulo: string } | null; dia?: number;
  universo?: ContextoUniverso;
};

export function PlayerAtividade(props: Props) {
  const { narracao } = useFamilia();
  return <ProvedorNarracao ativo={narracao}><Player {...props} /></ProvedorNarracao>;
}

function Player({ atividade, favorita: favInicial, vezes, proxima, dia, universo }: Props) {
  const { crianca } = useFamilia();
  const { parar } = useNarracao();
  const [etapa, setEtapa] = useState<Etapa>("apresentacao");
  const [rodada, setRodada] = useState(0);
  const [favorita, setFavorita] = useState(favInicial);
  const [registro, setRegistro] = useState<"salvando" | "ok" | "erro" | null>(null);
  const [mensagemFim] = useState(() => sortear(FRASES.fim));
  const [, startTransition] = useTransition();
  const mundoBase = MUNDO_POR_SLUG[atividade.mundo];
  const mundo = universo
    ? { cor: universo.cor, nome: universo.nome, href: `/universos/${universo.slug}` }
    : { cor: mundoBase.cor, nome: mundoBase.nome, href: `/mundos/${mundoBase.slug}` };
  const hrefAtividade = (slug: string) => (universo ? `/universos/${universo.slug}/${slug}` : `/atividades/${slug}`);
  const naTela = Boolean(atividade.jogo) && atividade.formatos.includes("tela");

  const ir = (e: Etapa) => { parar(); setEtapa(e); window.scrollTo({ top: 0 }); };

  const terminar = () => {
    ir("conclusao");
    setRegistro("salvando");
    startTransition(async () => {
      const r = universo ? await concluirItemUniverso(crianca.id, universo.sku, atividade.slug) : await concluirAtividade(crianca.id, atividade.slug);
      if (dia && !universo) await marcarDiaJornada(crianca.id, dia, "concluido");
      setRegistro(r.ok ? "ok" : "erro");
    });
  };

  const alternarFavorita = () => startTransition(async () => {
    const r = await favoritarAtividade(crianca.id, atividade.slug);
    if (r.favorito !== null) setFavorita(r.favorito);
  });

  const sair = etapa !== "apresentacao" && etapa !== "conclusao" && (
    <div className="mb-4 flex justify-end">
      <Botao variante="secundario" onClick={() => ir("apresentacao")}>Sair da atividade</Botao>
    </div>
  );

  if (etapa === "conclusao") {
    return (
      <section className="relative mx-auto max-w-2xl overflow-hidden text-center">
        <div className="pointer-events-none absolute inset-x-0 top-24 flex justify-center gap-10" aria-hidden>
          {[0, 1, 2, 3, 4].map((k) => (
            <span key={k} className="estrela-voa w-8" style={{ animationDelay: `${k * 140}ms` }}><Figura refFigura="forma:estrela:amarelo" decorativa /></span>
          ))}
        </div>
        <Mascote expressao="comemorando" className="mx-auto w-44" decorativo />
        <h1 className="mt-4 text-3xl sm:text-4xl">{mensagemFim}</h1>
        <p className="mt-2 text-xl">{atividade.mensagemFinal}</p>
        <p className="mt-3 text-tinta-suave" role="status">
          {registro === "salvando" && "Guardando no histórico..."}
          {registro === "ok" && (dia ? `Dia ${dia} da jornada concluído e guardado no histórico de ${crianca.nickname}.` : `Guardado no histórico de ${crianca.nickname}.`)}
          {registro === "erro" && "Não conseguimos guardar agora. A brincadeira valeu do mesmo jeito!"}
        </p>
        <div className="mt-6 rounded-cartao bg-papel p-5 text-left shadow-cartao">
          <h2 className="text-xl">Para conversar depois</h2>
          <ul className="mt-2 list-disc space-y-1 pl-6">{atividade.perguntas.map((p) => <li key={p}>{p}</li>)}</ul>
          <p className="mt-3 text-tinta-suave"><strong>Ideia para continuar:</strong> {ideiaParaContinuar(atividade)}</p>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <Botao tamanho="lg" onClick={() => { setRodada((r) => r + 1); ir(naTela ? "jogando" : "guia"); setRegistro(null); }}>Brincar novamente</Botao>
          {proxima && <BotaoLink tamanho="lg" variante="suave" href={hrefAtividade(proxima.slug)}>{universo ? "Próxima atividade" : "Outra atividade"}</BotaoLink>}
          <BotaoLink tamanho="lg" variante="secundario" href={universo ? mundo.href : "/inicio"}>{universo ? `Voltar ao ${universo.nome}` : "Voltar ao início"}</BotaoLink>
        </div>
      </section>
    );
  }

  if (etapa === "jogando" && atividade.jogo) {
    return (
      <section className="mx-auto max-w-3xl">
        {sair}
        <JogoInterativo key={rodada} jogo={atividade.jogo} idade={crianca.age} aoTerminar={terminar} />
      </section>
    );
  }

  if (etapa === "instrucoes") {
    return (
      <section className="mx-auto max-w-2xl text-center">
        {sair}
        <Mascote expressao="apontando" className="mx-auto w-36" decorativo />
        <h1 className="mt-4 text-3xl">Como brincar</h1>
        <p className="mt-3 text-2xl font-bold">{atividade.paraCrianca}</p>
        <BotaoOuvir texto={atividade.paraCrianca} className="mt-4 justify-center" />
        <div className="mx-auto mt-6 w-32 rounded-cartao bg-papel p-4 shadow-cartao"><Figura refFigura={iconeDaAtividade(atividade)} /></div>
        <p className="mt-4 text-tinta-suave">{atividade.passos[1] ?? atividade.passos[0]}</p>
        <Botao tamanho="lg" className="mt-8 w-full sm:w-auto" onClick={() => ir("jogando")}>Entendi</Botao>
      </section>
    );
  }

  if (etapa === "guia") {
    return (
      <section className="mx-auto max-w-3xl space-y-6">
        {sair}
        <div className="flex items-center gap-4">
          <Mascote expressao="lendo" className="w-20" decorativo />
          <div>
            <h1 className="text-3xl">{atividade.titulo}</h1>
            <p className="text-tinta-suave">Brincadeira guiada pelo adulto, longe da tela.</p>
          </div>
        </div>
        <div className="rounded-cartao bg-papel p-5 shadow-cartao">
          <h2 className="mb-3 text-xl">Passo a passo</h2>
          <ol className="space-y-3">
            {atividade.passos.map((p, k) => (
              <li key={p} className="flex gap-3">
                <span className="titulo grid size-9 shrink-0 place-items-center rounded-full text-lg text-white" style={{ background: mundo.cor.forte }}>{k + 1}</span>
                <span className="pt-1">{p}</span>
              </li>
            ))}
          </ol>
        </div>
        {atividade.jogo?.tipo === "cartas" && (
          <div className="rounded-cartao p-5" style={{ background: mundo.cor.claro }}>
            <JogoInterativo key={rodada} jogo={atividade.jogo} idade={crianca.age} aoTerminar={terminar} />
          </div>
        )}
        <details className="rounded-cartao bg-papel p-5 shadow-cartao">
          <summary className="cursor-pointer text-lg font-bold">Materiais, adaptações e cuidados</summary>
          <div className="mt-4"><PainelAdulto atividade={atividade} idade={crianca.age} comPassos={false} /></div>
        </details>
        <Botao tamanho="lg" className="w-full" onClick={terminar}>Fizemos a brincadeira!</Botao>
        <p className="text-center text-sm text-tinta-suave">Marcar como feita é opcional. Vocês podem voltar e repetir quando quiserem.</p>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-3xl">
      <div className="relative overflow-hidden rounded-bolha p-6 sm:p-8" style={{ background: mundo.cor.claro }}>
        <span className="absolute -top-16 -right-16 size-56 rounded-full" style={{ background: mundo.cor.base, opacity: 0.4 }} aria-hidden />
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
          <Mascote expressao="apresentando" className="w-32 self-center sm:w-40" decorativo />
          <div className="flex-1">
            <Link href={mundo.href} className="font-bold underline" style={{ color: mundo.cor.forte }}>{mundo.nome}</Link>
            <h1 className="mt-1 text-3xl sm:text-4xl">{atividade.titulo}</h1>
            <p className="mt-2 text-lg">{atividade.descricao}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Etiqueta>{atividade.habilidade}</Etiqueta>
              <Etiqueta>{atividade.minutos} minutos</Etiqueta>
              <Etiqueta>{atividade.idadeMin === atividade.idadeMax ? `${atividade.idadeMin} anos` : `${atividade.idadeMin} a ${atividade.idadeMax} anos`}</Etiqueta>
              {atividade.formatos.map((f) => <Etiqueta key={f}>{FORMATO_NOME[f]}</Etiqueta>)}
            </div>
            {atividade.materiais.length > 0 && <p className="mt-3"><strong>Materiais:</strong> {atividade.materiais.join(", ")}.</p>}
            {vezes > 0 && <p className="mt-2 font-bold text-verde-forte">{crianca.nickname} já brincou {vezes === 1 ? "1 vez" : `${vezes} vezes`}.</p>}
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <p className="text-xl font-bold">{atividade.paraCrianca}</p>
        <BotaoOuvir texto={atividade.paraCrianca} />
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Botao tamanho="lg" className="flex-1" onClick={() => ir(naTela ? "instrucoes" : "guia")}>{naTela ? "Começar" : "Ver o passo a passo"}</Botao>
        {!universo && (
          <Botao tamanho="lg" variante="secundario" aria-pressed={favorita} onClick={alternarFavorita}>
            <span aria-hidden className={favorita ? "text-coral" : ""}>{favorita ? "♥" : "♡"}</span> {favorita ? "Favorita" : "Favoritar"}
          </Botao>
        )}
      </div>
      {naTela && atividade.formatos.includes("brincadeira") && (
        <Botao variante="suave" className="mt-3 w-full" onClick={() => ir("guia")}>Prefiro a versão sem tela</Botao>
      )}
      {atividade.caderno && (
        <Link href={`/biblioteca/${atividade.caderno}`} className="mt-3 block text-center font-bold text-azul-forte underline">Tem versão para imprimir no caderno</Link>
      )}

      <details className="mt-6 rounded-cartao bg-papel p-5 shadow-cartao" open={!naTela}>
        <summary className="cursor-pointer text-lg font-bold">Para o adulto: como conduzir</summary>
        <div className="mt-4"><PainelAdulto atividade={atividade} idade={crianca.age} /></div>
      </details>
    </section>
  );
}

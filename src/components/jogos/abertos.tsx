"use client";

import { useEffect, useMemo, useState } from "react";
import { EMOCAO_NOME } from "@/art/figuras-formas";
import type { Jogo } from "@/content/tipos";
import { Figura } from "@/components/figura";
import { Mascote } from "@/components/mascote";
import { Botao } from "@/components/ui";
import { cn } from "@/lib/utils";
import { BotaoOuvir, useNarracao } from "../atividade/narracao";
import { BalaoGenio, embaralhar, useFalaDoGenio, type PropsJogo } from "./comum";

/** Escolha de emoções sem resposta certa. A escolha não é salva em lugar nenhum. */
export function JogoEmocoes({ jogo, aoTerminar }: PropsJogo<Extract<Jogo, { tipo: "emocoes" }>>) {
  const [escolhidas, setEscolhidas] = useState<string[]>([]);
  const [conversa, setConversa] = useState(false);
  const { fala, dizer } = useFalaDoGenio();

  const tocar = (e: string) => {
    if (conversa) return;
    const novas = jogo.multipla ? (escolhidas.includes(e) ? escolhidas.filter((x) => x !== e) : [...escolhidas, e]) : [e];
    setEscolhidas(novas);
    if (novas.includes(e)) dizer(EMOCAO_NOME[e as keyof typeof EMOCAO_NOME], "empatia");
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="text-2xl sm:text-3xl">{jogo.pergunta}</h2>
        <BotaoOuvir texto={jogo.pergunta} />
      </div>
      <p className="text-tinta-suave">{jogo.multipla ? "Pode escolher mais de uma. " : ""}Todas as respostas valem.</p>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
        {jogo.opcoes.map((e) => (
          <button
            key={e}
            type="button"
            onClick={() => tocar(e)}
            aria-pressed={escolhidas.includes(e)}
            className={cn(
              "flex flex-col items-center gap-1 rounded-cartao border-[3px] bg-papel p-3 shadow-cartao transition-transform active:scale-95",
              escolhidas.includes(e) ? "border-coral bg-coral-claro" : "border-transparent hover:-translate-y-0.5",
            )}
          >
            <span className="w-full max-w-24"><Figura refFigura={`emocao:${e}`} decorativa /></span>
            <span className="font-bold">{EMOCAO_NOME[e]}</span>
          </button>
        ))}
      </div>
      {!conversa ? (
        <Botao tamanho="lg" className="w-full" disabled={!escolhidas.length} onClick={() => { setConversa(true); dizer(jogo.conversa[0], "empatia"); }}>
          Pronto
        </Botao>
      ) : (
        <div className="animate-surge space-y-3 rounded-cartao bg-coral-claro p-5">
          <h3 className="text-xl">Para conversar, se a criança quiser</h3>
          <ul className="space-y-2">{jogo.conversa.map((c) => <li key={c} className="rounded-peca bg-papel p-3 font-semibold">{c}</li>)}</ul>
          <Botao tamanho="lg" className="w-full" onClick={aoTerminar}>Terminar</Botao>
        </div>
      )}
      <BalaoGenio fala={fala} padrao="Não tem resposta errada sobre o que a gente sente." />
    </div>
  );
}

/** Respiração guiada: 4 segundos para encher, 4 para soltar. */
export function JogoRespiracao({ jogo, aoTerminar }: PropsJogo<Extract<Jogo, { tipo: "respiracao" }>>) {
  const [ativo, setAtivo] = useState(false);
  const [fase, setFase] = useState<"encher" | "soltar">("soltar");
  const [ciclo, setCiclo] = useState(0);
  const { falar } = useNarracao();
  const flor = jogo.imagem === "flor";
  const terminou = ciclo >= jogo.ciclos;

  useEffect(() => {
    if (!ativo || terminou) return;
    const t = window.setTimeout(() => {
      if (fase === "soltar") {
        setFase("encher");
        falar(flor ? "Cheire a flor" : "Encha o balão");
      } else {
        setFase("soltar");
        setCiclo((c) => c + 1);
        falar(flor ? "Sopre a vela" : "Solte devagar");
      }
    }, 4000);
    return () => window.clearTimeout(t);
  }, [ativo, fase, ciclo, terminou, flor, falar]);

  const instrucao = !ativo ? "Sente confortável e coloque a mão na barriga." : terminou ? "Muito bem. Como está o seu corpo agora?" : fase === "encher" ? (flor ? "Cheire a flor... devagar" : "Puxe o ar... encha o balão") : (flor ? "Sopre a vela... devagarinho" : "Solte o ar... devagarinho");

  return (
    <div className="space-y-6 text-center">
      <h2 className="text-2xl sm:text-3xl" aria-live="polite">{instrucao}</h2>
      <div className="relative mx-auto grid aspect-square w-64 place-items-center sm:w-80">
        <span
          className="absolute inset-0 rounded-full transition-transform ease-in-out"
          style={{ background: flor ? "#FFE8E5" : "#EFE9FF", transform: `scale(${fase === "encher" && ativo ? 1 : 0.7})`, transitionDuration: "4000ms" }}
          aria-hidden
        />
        <span className="relative w-2/3 transition-transform ease-in-out" style={{ transform: `scale(${fase === "encher" && ativo ? 1.1 : 0.75})`, transitionDuration: "4000ms" }}>
          <Figura refFigura={flor ? "flor" : "balao"} decorativa />
        </span>
      </div>
      <p className="font-bold text-tinta-suave">{Math.min(ciclo, jogo.ciclos)} de {jogo.ciclos} respirações</p>
      {!ativo && <Botao tamanho="lg" className="w-full" onClick={() => { setAtivo(true); setFase("encher"); falar(flor ? "Cheire a flor" : "Encha o balão"); }}>Começar a respirar</Botao>}
      {ativo && !terminou && <Botao variante="secundario" onClick={() => setAtivo(false)}>Parar um pouquinho</Botao>}
      {terminou && <Botao tamanho="lg" className="w-full" onClick={aoTerminar}>Terminar</Botao>}
    </div>
  );
}

/** Cartas sorteadas para brincadeiras com o adulto. A carta começa virada, para jogos de adivinhar. */
export function JogoCartas({ jogo, aoTerminar }: PropsJogo<Extract<Jogo, { tipo: "cartas" }>>) {
  const baralho = useMemo(() => embaralhar(jogo.cartas), [jogo]);
  const [i, setI] = useState(-1);
  const [aberta, setAberta] = useState(false);
  const carta = baralho[i];

  return (
    <div className="space-y-5">
      <h2 className="text-2xl sm:text-3xl">{jogo.titulo}</h2>
      <div className="mx-auto max-w-md">
        {i < 0 ? (
          <div className="grid aspect-[4/3] place-items-center rounded-bolha bg-azul p-6 text-center text-white shadow-flutua">
            <Mascote expressao="apresentando" className="w-28" decorativo />
            <p className="titulo text-2xl">{baralho.length} cartas embaralhadas</p>
          </div>
        ) : aberta ? (
          <div key={i} className="grid aspect-[4/3] animate-pulo place-items-center rounded-bolha border-4 border-azul bg-papel p-6 text-center shadow-flutua">
            <p className="titulo text-2xl leading-snug sm:text-3xl">{carta}</p>
            <BotaoOuvir texto={carta} />
          </div>
        ) : (
          <button type="button" onClick={() => setAberta(true)} className="grid aspect-[4/3] w-full place-items-center rounded-bolha bg-lilas p-6 text-center text-white shadow-flutua">
            <span className="titulo text-2xl">Carta {i + 1}<br /><span className="text-lg font-semibold">Toque para virar</span></span>
          </button>
        )}
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <Botao tamanho="lg" onClick={() => { setI((x) => (x + 1) % baralho.length); setAberta(false); }}>
          {i < 0 ? "Sortear carta" : "Outra carta"}
        </Botao>
        {i >= 0 && <Botao tamanho="lg" variante="secundario" onClick={aoTerminar}>Terminamos a brincadeira</Botao>}
      </div>
    </div>
  );
}

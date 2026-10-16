"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { Jogo } from "@/content/tipos";
import { Figura } from "@/components/figura";
import { Botao } from "@/components/ui";
import { BalaoGenio, BotaoFigura, embaralhar, FRASES, porIdade, Rodadas, sortear, useDepois, useFalaDoGenio, type PropsJogo } from "./comum";

/**
 * Voz em inglês do próprio aparelho. Se o aparelho não tiver voz em inglês,
 * `disponivel` fica falso e a palavra aparece escrita para o adulto ler.
 */
export function useVozIngles() {
  const [voz, setVoz] = useState<SpeechSynthesisVoice | null>(null);
  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const escolher = () => {
      const vozes = window.speechSynthesis.getVoices();
      setVoz(vozes.find((v) => v.lang === "en-US") ?? vozes.find((v) => v.lang === "en-GB") ?? vozes.find((v) => v.lang.toLowerCase().startsWith("en")) ?? null);
    };
    escolher();
    window.speechSynthesis.addEventListener("voiceschanged", escolher);
    return () => { window.speechSynthesis.removeEventListener("voiceschanged", escolher); window.speechSynthesis.cancel(); };
  }, []);
  const dizer = useCallback((texto: string) => {
    if (!voz) return;
    window.speechSynthesis.cancel();
    const fala = new SpeechSynthesisUtterance(texto);
    fala.voice = voz;
    fala.lang = voz.lang;
    fala.rate = 0.8;
    window.speechSynthesis.speak(fala);
  }, [voz]);
  return { disponivel: voz !== null, dizer };
}

function BotaoEscutar({ onClick, rotulo = "Ouvir em inglês" }: { onClick: () => void; rotulo?: string }) {
  return (
    <button type="button" onClick={onClick} className="botao-peca inline-flex min-h-12 items-center gap-2 rounded-full bg-lilas-forte px-5 font-bold text-white [--sombra-peca:#4b2fa3]">
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" aria-hidden><path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" /></svg>
      {rotulo}
    </button>
  );
}

function AvisoSemVoz() {
  return <p className="rounded-cartao bg-amarelo-claro p-3 text-sm">Este aparelho não tem voz em inglês. O adulto pode ler a palavra em voz alta.</p>;
}

type F = Extract<Jogo, { tipo: "flashcards" }>;

/** Cartões de vocabulário: ver, ouvir em inglês, virar para a tradução e seguir. */
export function JogoFlashcards({ jogo, idade, aoTerminar }: PropsJogo<F>) {
  const cartas = useMemo(() => jogo.cartas.slice(0, porIdade(jogo.cartasPorIdade, idade, jogo.cartas.length)), [jogo, idade]);
  const [i, setI] = useState(0);
  const [virada, setVirada] = useState(false);
  const { disponivel, dizer } = useVozIngles();
  const c = cartas[i];

  useEffect(() => { dizer(c.palavra); }, [c, dizer]);

  return (
    <div className="space-y-5">
      <Rodadas atual={i} total={cartas.length} />
      <button type="button" onClick={() => setVirada(!virada)} aria-label={virada ? `${c.palavra}, em português: ${c.traducao}` : `${c.palavra}. Toque para ver em português`}
        className="mx-auto flex w-full max-w-sm flex-col items-center gap-3 rounded-bolha bg-papel p-6 shadow-cartao">
        <span className="w-44"><Figura refFigura={c.figura} decorativa /></span>
        <span lang="en" className="titulo text-5xl">{c.palavra}</span>
        <span className="min-h-7 text-xl text-tinta-suave">{virada ? c.traducao : "Toque para ver em português"}</span>
      </button>
      {!disponivel && <AvisoSemVoz />}
      <div className="flex flex-wrap justify-center gap-3">
        {disponivel && <BotaoEscutar onClick={() => dizer(c.palavra)} />}
        <Botao tamanho="lg" onClick={() => { if (i + 1 >= cartas.length) aoTerminar(); else { setI(i + 1); setVirada(false); } }}>
          {i + 1 >= cartas.length ? "Terminei!" : "Próximo cartão"}
        </Botao>
      </div>
    </div>
  );
}

type O = Extract<Jogo, { tipo: "ouvir" }>;

/** Escuta a palavra em inglês e toca na figura certa. */
export function JogoOuvir({ jogo, idade, aoTerminar }: PropsJogo<O>) {
  const rodadas = useMemo(() => jogo.rodadas.slice(0, porIdade(jogo.rodadasPorIdade, idade, jogo.rodadas.length)), [jogo, idade]);
  const [i, setI] = useState(0);
  const [errados, setErrados] = useState<number[]>([]);
  const [acertou, setAcertou] = useState(false);
  const { disponivel, dizer: falarIngles } = useVozIngles();
  const { fala, dizer, limpar } = useFalaDoGenio();
  const depois = useDepois();
  const r = rodadas[i];
  const ordem = useMemo(() => embaralhar(r.opcoes.map((_, k) => k)), [r]);

  useEffect(() => { falarIngles(r.palavra); }, [r, falarIngles]);

  const escolher = (k: number) => {
    if (acertou) return;
    if (k === r.certa) {
      setAcertou(true);
      dizer(sortear(["Great job!", "Very good!", "Yes! Muito bem!", "Awesome!"]), "comemorando");
      depois(1300, () => {
        if (i + 1 >= rodadas.length) return aoTerminar();
        setI(i + 1); setErrados([]); setAcertou(false); limpar();
      });
      return;
    }
    setErrados([...errados, k]);
    dizer(sortear(FRASES.tentativa), "empatia");
  };

  return (
    <div className="space-y-5">
      <Rodadas atual={i} total={rodadas.length} />
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="text-2xl sm:text-3xl">Escute e toque: <span lang="en" className={disponivel ? "sr-only" : ""}>{r.palavra}</span></h2>
        {disponivel && <BotaoEscutar onClick={() => falarIngles(r.palavra)} rotulo="Ouvir de novo" />}
      </div>
      {!disponivel && <AvisoSemVoz />}
      <div className={`mx-auto grid max-w-2xl gap-3 sm:gap-4 ${r.opcoes.length === 2 ? "grid-cols-2" : "grid-cols-3"}`}>
        {ordem.map((k) => (
          <BotaoFigura key={`${i}-${k}`} refFigura={r.opcoes[k]} escala={0.9} onClick={() => escolher(k)}
            estado={acertou && k === r.certa ? "certo" : errados.includes(k) ? "errado" : acertou ? "apagado" : "normal"} />
        ))}
      </div>
      <BalaoGenio fala={fala} padrao="Ouça a palavra e toque na figura!" />
    </div>
  );
}

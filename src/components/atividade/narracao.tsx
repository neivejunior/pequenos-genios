"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Narrador = {
  disponivel: boolean;
  falando: boolean;
  pausado: boolean;
  falar: (texto: string) => void;
  pausarOuContinuar: () => void;
  parar: () => void;
};

const Ctx = createContext<Narrador>({ disponivel: false, falando: false, pausado: false, falar: () => {}, pausarOuContinuar: () => {}, parar: () => {} });

/**
 * Narração com a síntese de voz do próprio aparelho, em português.
 * Se o navegador não tiver voz em português, os botões de ouvir não aparecem.
 */
export function ProvedorNarracao({ ativo, children }: { ativo: boolean; children: ReactNode }) {
  const [voz, setVoz] = useState<SpeechSynthesisVoice | null>(null);
  const [falando, setFalando] = useState(false);
  const [pausado, setPausado] = useState(false);
  const atual = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    if (!ativo || typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const escolher = () => {
      const vozes = window.speechSynthesis.getVoices();
      setVoz(vozes.find((v) => v.lang === "pt-BR") ?? vozes.find((v) => v.lang.toLowerCase().startsWith("pt")) ?? null);
    };
    escolher();
    window.speechSynthesis.addEventListener("voiceschanged", escolher);
    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", escolher);
      window.speechSynthesis.cancel();
    };
  }, [ativo]);

  const parar = useCallback(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    setFalando(false);
    setPausado(false);
  }, []);

  const falar = useCallback((texto: string) => {
    if (!ativo || !voz) return;
    window.speechSynthesis.cancel();
    const fala = new SpeechSynthesisUtterance(texto);
    fala.voice = voz;
    fala.lang = voz.lang;
    fala.rate = 0.92;
    fala.pitch = 1.1;
    fala.onstart = () => { setFalando(true); setPausado(false); };
    fala.onend = fala.onerror = () => { if (atual.current === fala) { setFalando(false); setPausado(false); } };
    atual.current = fala;
    window.speechSynthesis.speak(fala);
  }, [ativo, voz]);

  const pausarOuContinuar = useCallback(() => {
    if (!falando) return;
    if (pausado) { window.speechSynthesis.resume(); setPausado(false); }
    else { window.speechSynthesis.pause(); setPausado(true); }
  }, [falando, pausado]);

  return <Ctx value={{ disponivel: ativo && Boolean(voz), falando, pausado, falar, pausarOuContinuar, parar }}>{children}</Ctx>;
}

export const useNarracao = () => useContext(Ctx);

/** Botão "Ouvir" com pausar e parar. Só aparece quando há voz disponível. */
export function BotaoOuvir({ texto, className, rotulo = "Ouvir" }: { texto: string; className?: string; rotulo?: string }) {
  const n = useNarracao();
  if (!n.disponivel) return null;
  const base = "inline-flex min-h-11 items-center gap-2 rounded-full bg-amarelo-claro px-4 font-bold text-amarelo-forte hover:brightness-95";
  return (
    <span className={cn("inline-flex flex-wrap gap-2", className)}>
      <button type="button" onClick={() => n.falar(texto)} className={base}>
        <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden><path d="M4 9h4l5-4v14l-5-4H4z" /><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" /></svg>
        {n.falando ? "Repetir" : rotulo}
      </button>
      {n.falando && (
        <>
          <button type="button" onClick={n.pausarOuContinuar} className={base}>{n.pausado ? "Continuar" : "Pausar"}</button>
          <button type="button" onClick={n.parar} className={base}>Parar</button>
        </>
      )}
    </span>
  );
}

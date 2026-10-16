"use client";

import type { Jogo } from "@/content/tipos";
import { JogoCartas, JogoEmocoes, JogoRespiracao } from "./abertos";
import { JogoAssociar } from "./associar";
import { JogoClassificar } from "./classificar";
import { JogoHistoria } from "./historia";
import { JogoFlashcards, JogoOuvir } from "./ingles";
import { JogoQuebraCabeca } from "./quebracabeca";
import { JogoCores } from "./cores";
import { JogoEscolha } from "./escolha";
import { JogoLabirinto } from "./labirinto";
import { JogoMemoria } from "./memoria";
import { JogoPadrao } from "./padrao";
import { JogoSequencia } from "./sequencia";
import { JogoSumiu } from "./sumiu";

/** Escolhe o componente de cada mecânica de jogo. */
export function JogoInterativo({ jogo, idade, aoTerminar }: { jogo: Jogo; idade: number; aoTerminar: () => void }) {
  const p = { idade, aoTerminar };
  switch (jogo.tipo) {
    case "escolha": return <JogoEscolha jogo={jogo} {...p} />;
    case "padrao": return <JogoPadrao jogo={jogo} {...p} />;
    case "memoria": return <JogoMemoria jogo={jogo} {...p} />;
    case "sequencia": return <JogoSequencia jogo={jogo} {...p} />;
    case "classificar": return <JogoClassificar jogo={jogo} {...p} />;
    case "labirinto": return <JogoLabirinto jogo={jogo} {...p} />;
    case "sumiu": return <JogoSumiu jogo={jogo} {...p} />;
    case "cores": return <JogoCores jogo={jogo} {...p} />;
    case "emocoes": return <JogoEmocoes jogo={jogo} {...p} />;
    case "respiracao": return <JogoRespiracao jogo={jogo} {...p} />;
    case "cartas": return <JogoCartas jogo={jogo} {...p} />;
    case "associar": return <JogoAssociar jogo={jogo} {...p} />;
    case "quebracabeca": return <JogoQuebraCabeca jogo={jogo} {...p} />;
    case "historia": return <JogoHistoria jogo={jogo} aoTerminar={aoTerminar} />;
    case "flashcards": return <JogoFlashcards jogo={jogo} {...p} />;
    case "ouvir": return <JogoOuvir jogo={jogo} {...p} />;
  }
}

import type { Atividade, Formato, Idade, Jogo, MundoSlug, Trilha } from "../tipos";

type Entrada = {
  slug: string;
  titulo: string;
  idade: [Idade, Idade];
  minutos?: 5 | 10 | 15;
  habilidade: string;
  objetivo: string;
  descricao: string;
  paraCrianca: string;
  passos: string[];
  materiais?: string[];
  jogo?: Jogo;
  formatos?: Formato[];
  seguranca?: string[];
  adaptacoes: string[];
  perguntas: string[];
  mensagemFinal: string;
};

/**
 * Atividade de um universo adicional, no mesmo formato das atividades do produto principal,
 * para reaproveitar o player e as mecânicas. O `mundo` só define cores e ícone padrão.
 */
export function criarItem(mundo: MundoSlug, e: Entrada): Atividade {
  const trilha: Trilha = e.idade[1] <= 4 ? "exploradores" : "descobridores";
  return {
    slug: e.slug, titulo: e.titulo, mundo, trilha, idadeMin: e.idade[0], idadeMax: e.idade[1],
    minutos: e.minutos ?? 10, dificuldade: trilha === "exploradores" ? 1 : 2,
    habilidade: e.habilidade, objetivo: e.objetivo, descricao: e.descricao, paraCrianca: e.paraCrianca,
    passos: e.passos, materiais: e.materiais ?? [], formatos: e.formatos ?? (e.jogo ? ["tela"] : ["brincadeira"]),
    jogo: e.jogo, seguranca: e.seguranca ?? [], adaptacoes: e.adaptacoes, perguntas: e.perguntas, mensagemFinal: e.mensagemFinal,
  };
}

const PASSOS_TELA = [
  "Leia a pergunta em voz alta junto com a criança.",
  "Deixe que ela tente sozinha. Se errar, convide a olhar de novo, sem pressa.",
  "No fim, conversem sobre o que foi mais fácil e o que foi mais difícil.",
];

/** Forma curta para escrever muitas atividades: chaves curtas e passos padrão nos jogos de tela. */
export type Curta = {
  s: string; t: string; i: [Idade, Idade]; m?: 5 | 10 | 15; h: string; o: string; d: string; p: string;
  ps?: string[]; mat?: string[]; j?: Jogo; f?: Formato[]; seg?: string[]; ad: string; pq: string[]; mf: string;
};

export function curta(mundo: MundoSlug) {
  return (e: Curta) => criarItem(mundo, {
    slug: e.s, titulo: e.t, idade: e.i, minutos: e.m, habilidade: e.h, objetivo: e.o, descricao: e.d, paraCrianca: e.p,
    passos: e.ps ?? (e.j ? PASSOS_TELA : []), materiais: e.mat, jogo: e.j, formatos: e.f, seguranca: e.seg,
    adaptacoes: [e.ad], perguntas: e.pq, mensagemFinal: e.mf,
  });
}

/** Rodada de escolha: pergunta, opções e índice da certa. */
export const q = (pergunta: string, opcoes: string[], certa: number, modelo?: string) => ({ pergunta, opcoes, certa, ...(modelo && { modelo }) });

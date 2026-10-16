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

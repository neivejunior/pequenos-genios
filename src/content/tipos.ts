import type { FiguraRef } from "@/art/figuras";
import type { Cor, Emocao } from "@/art/figuras-formas";

export const IDADES = [2, 3, 4, 5, 6, 7] as const;
export type Idade = (typeof IDADES)[number];

export type Trilha = "exploradores" | "descobridores";
export const trilhaDaIdade = (idade: number): Trilha => (idade <= 4 ? "exploradores" : "descobridores");
export const TRILHA_NOME: Record<Trilha, string> = {
  exploradores: "Pequenos Exploradores",
  descobridores: "Grandes Descobridores",
};
export const TRILHA_FAIXA: Record<Trilha, string> = { exploradores: "2 a 4 anos", descobridores: "5 a 7 anos" };

export type MundoSlug = "palavras" | "logica" | "memoria" | "emocoes" | "amizade" | "ideias";

export type Formato = "tela" | "brincadeira" | "imprimivel";

type PorIdade<T> = Partial<Record<Idade, T>>;

/** Mecânicas de jogo reutilizáveis. Cada atividade interativa escolhe uma e fornece só os dados. */
export type Jogo =
  | { tipo: "memoria"; figuras: FiguraRef[]; pares: PorIdade<number> }
  | {
      tipo: "escolha";
      rodadas: { pergunta: string; opcoes: FiguraRef[]; certa: number; dica?: string; tamanhos?: number[]; modelo?: FiguraRef }[];
      rodadasPorIdade?: PorIdade<number>;
    }
  | { tipo: "sequencia"; rodadas: { pergunta: string; itens: FiguraRef[] }[]; rodadasPorIdade?: PorIdade<number>; memorizar?: boolean }
  | { tipo: "classificar"; pergunta: string; grupos: { nome: string; figura: FiguraRef }[]; itens: { figura: FiguraRef; grupo: number }[] }
  | { tipo: "padrao"; rodadas: { sequencia: FiguraRef[]; opcoes: FiguraRef[]; certa: number }[]; rodadasPorIdade?: PorIdade<number> }
  | { tipo: "labirinto"; personagem: FiguraRef; chegada: FiguraRef; grades: string[][]; gradesPorIdade?: PorIdade<number> }
  | { tipo: "sumiu"; modo: "sumiu" | "mudou"; figuras: FiguraRef[]; quantidade: PorIdade<number>; rodadas: number }
  | { tipo: "cores"; cores: Cor[]; maximo: PorIdade<number> }
  | { tipo: "emocoes"; pergunta: string; opcoes: Emocao[]; multipla?: boolean; conversa: string[] }
  | { tipo: "respiracao"; ciclos: number; imagem: "balao" | "flor" }
  | { tipo: "cartas"; titulo: string; cartas: string[] }
  | { tipo: "associar"; pergunta: string; pares: [FiguraRef, FiguraRef][]; paresPorIdade?: PorIdade<number> }
  | { tipo: "quebracabeca"; figuras: FiguraRef[]; grade: PorIdade<2 | 3> }
  | { tipo: "historia"; titulo: string; paginas: PaginaHistoria[] }
  /** Cartões de vocabulário em inglês: figura, palavra (com voz em inglês) e tradução. */
  | { tipo: "flashcards"; cartas: { figura: FiguraRef; palavra: string; traducao: string }[]; cartasPorIdade?: PorIdade<number> }
  /** Ouve a palavra em inglês e toca na figura certa. */
  | { tipo: "ouvir"; rodadas: { palavra: string; opcoes: FiguraRef[]; certa: number }[]; rodadasPorIdade?: PorIdade<number> };

export type PaginaHistoria = {
  texto: string;
  figuras: FiguraRef[];
  /** Pergunta opcional. Sem `certa`, qualquer resposta vale (pergunta de opinião). */
  pergunta?: { texto: string; opcoes: FiguraRef[]; certa?: number };
};

export type Atividade = {
  slug: string;
  titulo: string;
  mundo: MundoSlug;
  trilha: Trilha;
  idadeMin: Idade;
  idadeMax: Idade;
  minutos: 5 | 10 | 15;
  dificuldade: 1 | 2 | 3;
  habilidade: string;
  objetivo: string;
  descricao: string;
  /** Frase curta e narrável, dita para a criança. */
  paraCrianca: string;
  /** Passo a passo para o responsável conduzir. */
  passos: string[];
  materiais: string[];
  formatos: Formato[];
  jogo?: Jogo;
  /** Caderno em PDF que traz uma versão para imprimir. */
  caderno?: string;
  seguranca: string[];
  adaptacoes: string[];
  porIdade?: PorIdade<string>;
  perguntas: string[];
  mensagemFinal: string;
};

export type Mundo = {
  slug: MundoSlug;
  nome: string;
  curto: string;
  habilidades: string;
  convite: string;
  cor: { base: string; forte: string; claro: string };
  icone: FiguraRef;
};

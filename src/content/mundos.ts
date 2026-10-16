import type { Mundo, MundoSlug } from "./tipos";

export const MUNDOS: Mundo[] = [
  {
    slug: "palavras",
    nome: "Mundo das Palavras",
    curto: "Palavras",
    habilidades: "Linguagem, vocabulário, comunicação e narrativa",
    convite: "Nomear, contar, perguntar e inventar histórias juntos.",
    cor: { base: "#4A90E2", forte: "#1F63B4", claro: "#E3EFFC" },
    icone: "livro",
  },
  {
    slug: "logica",
    nome: "Mundo da Lógica",
    curto: "Lógica",
    habilidades: "Raciocínio, padrões, classificação e resolução de problemas",
    convite: "Comparar, separar, completar e achar o caminho.",
    cor: { base: "#FFD166", forte: "#8A5A00", claro: "#FFF3D1" },
    icone: "forma:triangulo:amarelo",
  },
  {
    slug: "memoria",
    nome: "Mundo da Memória",
    curto: "Memória",
    habilidades: "Memória de trabalho, observação e atenção",
    convite: "Observar com calma, guardar na cabeça e lembrar.",
    cor: { base: "#A78BFA", forte: "#6A46D8", claro: "#EFE9FF" },
    icone: "balao",
  },
  {
    slug: "emocoes",
    nome: "Mundo das Emoções",
    curto: "Emoções",
    habilidades: "Reconhecer, nomear e expressar sentimentos",
    convite: "Dar nome ao que sentimos e descobrir o que ajuda.",
    cor: { base: "#FF8C82", forte: "#B83D33", claro: "#FFE8E5" },
    icone: "emocao:alegria",
  },
  {
    slug: "amizade",
    nome: "Mundo da Amizade",
    curto: "Amizade",
    habilidades: "Cooperação, escuta, empatia e convivência",
    convite: "Brincar junto, esperar a vez e cuidar de quem está perto.",
    cor: { base: "#7BCFA6", forte: "#1D7A52", claro: "#E2F6EC" },
    icone: "forma:coracao:verde",
  },
  {
    slug: "ideias",
    nome: "Mundo das Ideias",
    curto: "Ideias",
    habilidades: "Criatividade, imaginação, planejamento e autonomia",
    convite: "Imaginar, criar, escolher e fazer do seu jeito.",
    cor: { base: "#3CC6C1", forte: "#137A77", claro: "#DDF6F5" },
    icone: "sol",
  },
];

export const MUNDO_POR_SLUG = Object.fromEntries(MUNDOS.map((m) => [m.slug, m])) as Record<MundoSlug, Mundo>;

/** Objetivos do onboarding e os mundos que cada um prioriza. */
export const OBJETIVOS = [
  { id: "fala", nome: "Fala e comunicação", mundos: ["palavras"] },
  { id: "memoria", nome: "Memória", mundos: ["memoria"] },
  { id: "atencao", nome: "Atenção e concentração", mundos: ["memoria", "logica"] },
  { id: "logica", nome: "Raciocínio lógico", mundos: ["logica"] },
  { id: "sentimentos", nome: "Expressão de sentimentos", mundos: ["emocoes"] },
  { id: "social", nome: "Interação social", mundos: ["amizade"] },
  { id: "criatividade", nome: "Criatividade", mundos: ["ideias"] },
  { id: "autonomia", nome: "Autonomia", mundos: ["ideias", "amizade"] },
] as const satisfies readonly { id: string; nome: string; mundos: MundoSlug[] }[];

export type ObjetivoId = (typeof OBJETIVOS)[number]["id"];

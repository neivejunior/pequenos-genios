import { atividadePorSlug } from "@/content/atividades";
import type { FiguraRef } from "@/art/figuras";
import type { MundoSlug } from "@/content/tipos";

export type Conquista = {
  slug: string;
  titulo: string;
  descricao: string;
  figura: FiguraRef;
  meta: number;
  progresso: number;
  conquistada: boolean;
};

export type DadosConquistas = {
  conclusoes: { slug: string; em: Date }[];
  favoritos: string[];
  diasJornada: number;
};

type Regra = Omit<Conquista, "progresso" | "conquistada"> & { medir: (d: Medidas) => number };
type Medidas = { distintas: number; porMundo: Record<MundoSlug, number>; mundos: number; repetiu: number; favoritos: number; diasJornada: number };

const mundo = (m: MundoSlug, slug: string, titulo: string, descricao: string, figura: FiguraRef): Regra =>
  ({ slug, titulo, descricao, figura, meta: 3, medir: (d) => d.porMundo[m] });

/** Conquistas descrevem o que a criança viveu. Não há pontos, ranking nem como perder uma conquista. */
const REGRAS: Regra[] = [
  { slug: "primeira-descoberta", titulo: "Primeira Descoberta", descricao: "Fez a primeira atividade.", figura: "estrela", meta: 1, medir: (d) => d.distintas },
  mundo("palavras", "explorador-das-palavras", "Explorador das Palavras", "Brincou com três atividades do Mundo das Palavras.", "livro"),
  mundo("logica", "detetive-das-formas", "Detetive das Formas", "Resolveu três desafios do Mundo da Lógica.", "forma:triangulo:verde"),
  mundo("memoria", "explorador-da-memoria", "Explorador da Memória", "Brincou com três atividades do Mundo da Memória.", "chave"),
  mundo("emocoes", "amigo-das-emocoes", "Amigo das Emoções", "Conversou sobre emoções em três atividades.", "emocao:alegria"),
  mundo("amizade", "companheiro-de-aventuras", "Companheiro de Aventuras", "Viveu três atividades do Mundo da Amizade.", "forma:coracao:vermelho"),
  mundo("ideias", "pequeno-inventor", "Pequeno Inventor", "Criou e inventou em três atividades do Mundo das Ideias.", "balao"),
  { slug: "viajante-dos-seis-mundos", titulo: "Viajante dos Seis Mundos", descricao: "Visitou todos os seis mundos.", figura: "aviao", meta: 6, medir: (d) => d.mundos },
  { slug: "brincar-de-novo", titulo: "Brincar de Novo", descricao: "Repetiu uma atividade preferida. Repetir também é aprender!", figura: "bola", meta: 1, medir: (d) => d.repetiu },
  { slug: "colecionador-de-favoritos", titulo: "Colecionador de Favoritos", descricao: "Guardou três atividades nos favoritos.", figura: "presente", meta: 3, medir: (d) => d.favoritos },
  { slug: "dez-descobertas", titulo: "Dez Descobertas", descricao: "Experimentou dez atividades diferentes.", figura: "coroa", meta: 10, medir: (d) => d.distintas },
  { slug: "uma-semana-de-descobertas", titulo: "Uma Semana de Descobertas", descricao: "Completou sete dias da jornada.", figura: "sol-nascente", meta: 7, medir: (d) => d.diasJornada },
  { slug: "meio-caminho", titulo: "Meio Caminho", descricao: "Completou quinze dias da jornada.", figura: "trem", meta: 15, medir: (d) => d.diasJornada },
  { slug: "grande-jornada", titulo: "Grande Jornada", descricao: "Completou os trinta dias da jornada.", figura: "estrela", meta: 30, medir: (d) => d.diasJornada },
];

export function medir(dados: DadosConquistas): Medidas {
  const vezes = new Map<string, number>();
  for (const c of dados.conclusoes) vezes.set(c.slug, (vezes.get(c.slug) ?? 0) + 1);
  const porMundo: Record<MundoSlug, number> = { palavras: 0, logica: 0, memoria: 0, emocoes: 0, amizade: 0, ideias: 0 };
  for (const slug of vezes.keys()) {
    const a = atividadePorSlug(slug);
    if (a) porMundo[a.mundo] += 1;
  }
  return {
    distintas: vezes.size,
    porMundo,
    mundos: Object.values(porMundo).filter((n) => n > 0).length,
    repetiu: [...vezes.values()].some((n) => n > 1) ? 1 : 0,
    favoritos: dados.favoritos.length,
    diasJornada: dados.diasJornada,
  };
}

export function calcularConquistas(dados: DadosConquistas): Conquista[] {
  const m = medir(dados);
  return REGRAS.map(({ medir: f, ...r }) => {
    const valor = f(m);
    return { ...r, progresso: Math.min(valor, r.meta), conquistada: valor >= r.meta };
  });
}

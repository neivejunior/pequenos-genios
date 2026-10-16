import type { Atividade } from "../tipos";
import { ATIVIDADES_COMUNICADORES } from "./comunicadores-atividades";
import { ATIVIDADES_INGLES } from "./ingles-atividades";
import { ATIVIDADES_MATEMATICA } from "./matematica-atividades";
import { CADERNO_DA_CONVERSA, CADERNO_DOS_NUMEROS, MY_FIRST_ENGLISH_BOOK } from "./cadernos";
import { PRODUTO_PRINCIPAL, type DiaPrograma, type Universo } from "./tipos";

export { PRODUTO_PRINCIPAL } from "./tipos";
export type { DiaPrograma, MundoUniverso, Sku, Universo } from "./tipos";

/** Monta os dias a partir da lista intercalada [dia 1 (2–4), dia 1 (5–7), dia 2 (2–4), ...]. */
function diasDoPrograma(temas: string[], atividades: Atividade[]): DiaPrograma[] {
  return temas.map((tema, k) => ({ dia: k + 1, tema, itens: { exploradores: atividades[k * 2].slug, descobridores: atividades[k * 2 + 1].slug } }));
}


export const UNIVERSOS: Universo[] = [
  {
    sku: PRODUTO_PRINCIPAL, slug: "pequenos-genios", cor: { base: "#4A90E2", forte: "#1F63B4", claro: "#E3EFFC" },
    figuras: ["livro", "forma:triangulo:amarelo", "emocao:alegria"], mascote: "feliz", faixas: "2 a 7 anos",
    beneficios: ["Brincadeiras curtas organizadas por idade", "Atividades na tela e longe dela", "Jornada de 30 dias para criar rotina"],
    incluido: ["6 mundos e 180 atividades", "12 cadernos em PDF e bônus", "Jornada de 30 dias", "30 histórias e certificados"],
    atividades: [], previas: [], cadernos: [],
  },
  {
    sku: "pequenos_comunicadores", slug: "pequenos-comunicadores", cor: CADERNO_DA_CONVERSA.universo!.cor,
    figuras: ["livro", "passaro", "emocao:entusiasmo"], mascote: "apresentando", faixas: "2 a 4 anos e 5 a 7 anos",
    beneficios: ["Mais vocabulário e frases completas", "Coragem para falar e se apresentar", "Histórias com começo, meio e fim", "Conversas gostosas no dia a dia"],
    incluido: ["Programa de 60 dias, uma atividade por dia para cada faixa de idade", "Histórias interativas", "Jogos de conversa e de expressão", "Atividades de narrativa", "Materiais em PDF"],
    programa: {
      nome: "Programa de 60 dias", totalDias: 60,
      dias: diasDoPrograma(["Eu me apresento", "Sons e descrições", "Conversa no café", "Hora da história", "Perguntas mágicas", "Alô, quem fala?", "Minha semana", "Contando o passeio", "Teatro de fantoches", "Palavras que descrevem", "Começo, meio e fim", "Rimas e versos", "Como se faz", "Show de talentos"], ATIVIDADES_COMUNICADORES),
    },
    atividades: ATIVIDADES_COMUNICADORES, previas: ["pc-quem-faz-esse-som", "pc-perguntas-magicas"], cadernos: [CADERNO_DA_CONVERSA],
  },
  {
    sku: "matematica_divertida", slug: "matematica-divertida", cor: CADERNO_DOS_NUMEROS.universo!.cor,
    figuras: ["numero:3", "forma:triangulo:verde", "grupo:maca:3"], mascote: "pensando", faixas: "2 a 4 anos e 5 a 7 anos",
    beneficios: ["Contar, comparar e medir brincando", "Formas e padrões no dia a dia", "Primeiras somas e subtrações com histórias", "Raciocínio para resolver problemas"],
    incluido: ["Programa de 90 dias, uma atividade por dia para cada faixa de idade", "Jogos numéricos e de contagem", "Formas geométricas", "Desafios e resolução de problemas", "Materiais em PDF"],
    programa: {
      nome: "Programa de 90 dias", totalDias: 90,
      dias: diasDoPrograma(["Quantos tem?", "Mais e menos", "Formas ao redor", "Medir e comparar", "Número e quantidade", "Padrões", "Feira dos números", "Juntar", "Tirar", "Antes e depois", "Classificar", "Caminhos", "Dividir", "Grande desafio"], ATIVIDADES_MATEMATICA),
    },
    atividades: ATIVIDADES_MATEMATICA, previas: ["md-quantos-tem", "md-somas-com-historias"], cadernos: [CADERNO_DOS_NUMEROS],
  },
  {
    sku: "little_geniuses", slug: "little-geniuses", cor: MY_FIRST_ENGLISH_BOOK.universo!.cor,
    figuras: ["cor:vermelho", "leao", "estrela"], mascote: "boas-vindas", faixas: "2 a 4 anos e 5 a 7 anos",
    beneficios: ["Primeiro contato com o inglês sem pressão", "Ouvir e repetir palavras com voz em inglês", "Vocabulário ilustrado e brincadeiras em família", "Histórias bilíngues"],
    incluido: ["8 mundos temáticos", "Vocabulário ilustrado e flashcards", "Jogos de ouvir e tocar", "Voz em inglês pelo próprio aparelho", "Histórias infantis bilíngues", "Materiais em PDF"],
    mundos: {
      total: 8,
      lista: [
        { slug: "colors", nome: "Colors", nomePt: "Cores", figura: "cor:vermelho", itens: {
          exploradores: ["lg-colors-cards", "lg-colors-listen", "lg-colors-story", "lg-colors-hunt"],
          descobridores: ["lg-colors-cards-plus", "lg-colors-listen-plus", "lg-colors-story-plus", "lg-colors-simon"],
        } },
        { slug: "animals", nome: "Animals", nomePt: "Animais", figura: "leao", itens: {
          exploradores: ["lg-animals-cards", "lg-animals-listen", "lg-animals-story", "lg-animals-move"],
          descobridores: ["lg-animals-cards-plus", "lg-animals-listen-plus", "lg-animals-story-plus", "lg-animals-guess"],
        } },
      ],
      planejados: [
        { nome: "Food", nomePt: "Comidas", figura: "maca" }, { nome: "Numbers", nomePt: "Números", figura: "numero:5" },
        { nome: "Toys", nomePt: "Brinquedos", figura: "bola" }, { nome: "Nature", nomePt: "Natureza", figura: "arvore" },
        { nome: "My House", nomePt: "Minha casa", figura: "casa" }, { nome: "Feelings", nomePt: "Sentimentos", figura: "emocao:alegria" },
      ],
    },
    atividades: ATIVIDADES_INGLES, previas: ["lg-colors-cards", "lg-animals-cards-plus"], cadernos: [MY_FIRST_ENGLISH_BOOK],
  },
];

export const universoPorSku = (sku: string) => UNIVERSOS.find((u) => u.sku === sku);
export const universoPorSlug = (slug: string) => UNIVERSOS.find((u) => u.slug === slug);

export function itemDoUniverso(universo: Universo, slug: string) {
  return universo.atividades.find((a) => a.slug === slug);
}

/** Material em PDF de algum universo adicional. */
export function cadernoDeUniverso(slug: string) {
  for (const u of UNIVERSOS) {
    const caderno = u.cadernos.find((c) => c.slug === slug);
    if (caderno) return caderno;
  }
  return undefined;
}

export const TODOS_OS_CADERNOS_DE_UNIVERSOS = UNIVERSOS.flatMap((u) => u.cadernos);

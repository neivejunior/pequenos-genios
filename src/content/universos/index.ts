import type { Atividade } from "../tipos";
import { ATIVIDADES_COMUNICADORES } from "./comunicadores-atividades";
import { ATIVIDADES_COMUNICADORES_2, TEMAS_COMUNICADORES_2 } from "./comunicadores-2";
import { ATIVIDADES_COMUNICADORES_3, TEMAS_COMUNICADORES_3 } from "./comunicadores-3";
import { ATIVIDADES_INGLES } from "./ingles-atividades";
import { ATIVIDADES_INGLES_2, MUNDOS_INGLES_2 } from "./ingles-2";
import { ATIVIDADES_MATEMATICA } from "./matematica-atividades";
import { ATIVIDADES_MATEMATICA_2, TEMAS_MATEMATICA_2 } from "./matematica-2";
import { ATIVIDADES_MATEMATICA_3, TEMAS_MATEMATICA_3 } from "./matematica-3";
import { ATIVIDADES_MATEMATICA_4, TEMAS_MATEMATICA_4 } from "./matematica-4";
import { ATIVIDADES_MATEMATICA_5, TEMAS_MATEMATICA_5 } from "./matematica-5";
import { CADERNO_DA_CONVERSA, CADERNO_DOS_NUMEROS, MY_FIRST_ENGLISH_BOOK } from "./cadernos";
import { CADERNO_DA_CONVERSA_2, CADERNO_DOS_NUMEROS_2, CADERNO_DOS_NUMEROS_3, MY_ENGLISH_BOOK_2, MY_ENGLISH_BOOK_3 } from "./cadernos-2";
import { PRODUTO_PRINCIPAL, type DiaPrograma, type Universo } from "./tipos";

export { PRODUTO_PRINCIPAL } from "./tipos";
export type { DiaPrograma, MundoUniverso, Sku, Universo } from "./tipos";

/** Monta os dias a partir da lista intercalada [dia 1 (2–4), dia 1 (5–7), dia 2 (2–4), ...]. */
function diasDoPrograma(temas: string[], atividades: Atividade[]): DiaPrograma[] {
  return temas.map((tema, k) => ({ dia: k + 1, tema, itens: { exploradores: atividades[k * 2].slug, descobridores: atividades[k * 2 + 1].slug } }));
}


const MATEMATICA = [...ATIVIDADES_MATEMATICA, ...ATIVIDADES_MATEMATICA_2, ...ATIVIDADES_MATEMATICA_3, ...ATIVIDADES_MATEMATICA_4, ...ATIVIDADES_MATEMATICA_5];
const COMUNICADORES = [...ATIVIDADES_COMUNICADORES, ...ATIVIDADES_COMUNICADORES_2, ...ATIVIDADES_COMUNICADORES_3];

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
      dias: diasDoPrograma(["Eu me apresento", "Sons e descrições", "Conversa no café", "Hora da história", "Perguntas mágicas", "Alô, quem fala?", "Minha semana", "Contando o passeio", "Teatro de fantoches", "Palavras que descrevem", "Começo, meio e fim", "Rimas e versos", "Como se faz", "Show de talentos", ...TEMAS_COMUNICADORES_2, ...TEMAS_COMUNICADORES_3], COMUNICADORES),
    },
    atividades: COMUNICADORES, previas: ["pc-quem-faz-esse-som", "pc-perguntas-magicas"], cadernos: [CADERNO_DA_CONVERSA, CADERNO_DA_CONVERSA_2],
  },
  {
    sku: "matematica_divertida", slug: "matematica-divertida", cor: CADERNO_DOS_NUMEROS.universo!.cor,
    figuras: ["numero:3", "forma:triangulo:verde", "grupo:maca:3"], mascote: "pensando", faixas: "2 a 4 anos e 5 a 7 anos",
    beneficios: ["Contar, comparar e medir brincando", "Formas e padrões no dia a dia", "Primeiras somas e subtrações com histórias", "Raciocínio para resolver problemas"],
    incluido: ["Programa de 90 dias, uma atividade por dia para cada faixa de idade", "Jogos numéricos e de contagem", "Formas geométricas", "Desafios e resolução de problemas", "Materiais em PDF"],
    programa: {
      nome: "Programa de 90 dias", totalDias: 90,
      dias: diasDoPrograma(["Quantos tem?", "Mais e menos", "Formas ao redor", "Medir e comparar", "Número e quantidade", "Padrões", "Feira dos números", "Juntar", "Tirar", "Antes e depois", "Classificar", "Caminhos", "Dividir", "Grande desafio", ...TEMAS_MATEMATICA_2, ...TEMAS_MATEMATICA_3, ...TEMAS_MATEMATICA_4, ...TEMAS_MATEMATICA_5], MATEMATICA),
    },
    atividades: MATEMATICA, previas: ["md-quantos-tem", "md-somas-com-historias"], cadernos: [CADERNO_DOS_NUMEROS, CADERNO_DOS_NUMEROS_2, CADERNO_DOS_NUMEROS_3],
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
        ...MUNDOS_INGLES_2.map((m) => ({
          slug: m.slug, nome: m.nome, nomePt: m.pt, figura: m.pequenos.palavras[0][0],
          itens: {
            exploradores: ["cards", "listen", "story", "play"].map((t) => `lg-${m.slug}-${t}`),
            descobridores: ["cards", "listen", "story", "play"].map((t) => `lg-${m.slug}-${t}-plus`),
          },
        })),
      ],
      planejados: [],
    },
    atividades: [...ATIVIDADES_INGLES, ...ATIVIDADES_INGLES_2], previas: ["lg-colors-cards", "lg-animals-cards-plus"], cadernos: [MY_FIRST_ENGLISH_BOOK, MY_ENGLISH_BOOK_2, MY_ENGLISH_BOOK_3],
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

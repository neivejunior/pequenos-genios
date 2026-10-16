import { ANIMAIS } from "./figuras-animais";
import { CORES, EMOCAO_NOME, FORMA_NOME, forma, mancha, rosto, type Cor, type Emocao, type Forma } from "./figuras-formas";
import { OBJETOS } from "./figuras-objetos";
import type { Drawing } from "./vector";

/**
 * Referência a uma figura, em texto, para que as atividades fiquem em dados:
 * "gato", "maca", "forma:triangulo:azul", "cor:verde", "emocao:alegria".
 */
export type FiguraRef = string;

const NOMES: Record<string, string> = {
  gato: "gato", cachorro: "cachorro", peixe: "peixe", passaro: "passarinho", sapo: "sapo", coelho: "coelho",
  urso: "urso", joaninha: "joaninha", maca: "maçã", banana: "banana", uva: "uva", laranja: "laranja",
  cenoura: "cenoura", bola: "bola", carro: "carro", casa: "casa", sol: "sol", lua: "lua", nuvem: "nuvem",
  arvore: "árvore", flor: "flor", balao: "balão", "guarda-chuva": "guarda-chuva", sapato: "sapato",
  livro: "livro", escova: "escova de dentes", semente: "semente na terra", broto: "brotinho", planta: "plantinha",
  "copo-vazio": "copo vazio", "copo-meio": "copo pela metade", "copo-cheio": "copo cheio",
  "blocos-1": "um bloco", "blocos-2": "dois blocos", "blocos-3": "três blocos", "sol-nascente": "sol nascendo",
};

export function figura(ref: FiguraRef): Drawing {
  const [tipo, a, b] = ref.split(":");
  if (tipo === "forma") return { viewBox: "0 0 100 100", shapes: forma(a as Forma, (b ?? "azul") as Cor) };
  if (tipo === "cor") return { viewBox: "0 0 100 100", shapes: mancha(a as Cor) };
  if (tipo === "emocao") return { viewBox: "0 0 100 100", shapes: rosto(a as Emocao) };
  const shapes = ANIMAIS[ref] ?? OBJETOS[ref];
  if (!shapes) throw new Error(`Figura desconhecida: ${ref}`);
  return { viewBox: "0 0 100 100", shapes };
}

export function figuraNome(ref: FiguraRef): string {
  const [tipo, a, b] = ref.split(":");
  if (tipo === "forma") return b ? `${FORMA_NOME[a as Forma]} ${CORES[b as Cor].nome}` : FORMA_NOME[a as Forma];
  if (tipo === "cor") return CORES[a as Cor].nome;
  if (tipo === "emocao") return `carinha de ${EMOCAO_NOME[a as Emocao]}`;
  return NOMES[ref] ?? ref;
}

export function figuraExiste(ref: FiguraRef): boolean {
  try {
    figura(ref);
    const [tipo, a, b] = ref.split(":");
    if (tipo === "forma") return a in FORMA_NOME && (!b || b in CORES);
    if (tipo === "cor") return a in CORES;
    if (tipo === "emocao") return a in EMOCAO_NOME;
    return true;
  } catch {
    return false;
  }
}

export const TODAS_AS_FIGURAS: FiguraRef[] = [...Object.keys(ANIMAIS), ...Object.keys(OBJETOS)];

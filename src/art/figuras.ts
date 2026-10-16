import { ANIMAIS } from "./figuras-animais";
import { EXTRAS, NOMES_EXTRAS } from "./figuras-extras";
import { CORES, EMOCAO_NOME, FORMA_NOME, forma, mancha, rosto, type Cor, type Emocao, type Forma } from "./figuras-formas";
import { NUMERO_MAXIMO, numero } from "./figuras-numeros";
import { OBJETOS } from "./figuras-objetos";
import type { Drawing, V } from "./vector";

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

const DADO: Record<number, [number, number][]> = {
  1: [[50, 50]], 2: [[30, 30], [70, 70]], 3: [[28, 28], [50, 50], [72, 72]],
  4: [[30, 30], [70, 30], [30, 70], [70, 70]], 5: [[28, 28], [72, 28], [50, 50], [28, 72], [72, 72]],
  6: [[30, 26], [70, 26], [30, 50], [70, 50], [30, 74], [70, 74]],
};

function dado(n: number): Drawing {
  return {
    viewBox: "0 0 100 100",
    shapes: [
      { t: "rect", x: 10, y: 10, w: 80, h: 80, rx: 16, fill: "#fff", stroke: "#263449", sw: 3 },
      ...(DADO[n] ?? []).map(([cx, cy]) => ({ t: "circle" as const, cx, cy, r: 8, fill: "#263449" })),
    ],
  };
}

/** Grupo de até 10 cópias pequenas de uma figura, para contar. */
function grupo(ref: FiguraRef, n: number): Drawing {
  const base = figura(ref).shapes;
  const cols = n <= 2 ? n : n <= 4 ? 2 : n <= 9 ? 3 : 4;
  const rows = Math.ceil(n / cols);
  const cell = 100 / Math.max(cols, rows);
  const scale = (cell * 0.92) / 100;
  const offX = (100 - cols * cell) / 2;
  const offY = (100 - rows * cell) / 2;
  return {
    viewBox: "0 0 100 100",
    shapes: Array.from({ length: n }, (_, i) => ({
      t: "g" as const,
      transform: `translate(${offX + (i % cols) * cell + cell * 0.04} ${offY + Math.floor(i / cols) * cell + cell * 0.04}) scale(${scale})`,
      children: base,
    })),
  };
}

/** "grupo:<figura>:<n>" — a figura interna pode ter ":" (ex.: grupo:forma:estrela:amarelo:6). */
function parseGrupo(ref: FiguraRef) {
  const parts = ref.split(":");
  return { inner: parts.slice(1, -1).join(":"), n: Number(parts[parts.length - 1]) };
}

export function figura(ref: FiguraRef): Drawing {
  const [tipo, a, b] = ref.split(":");
  if (tipo === "dado") return dado(Number(a));
  if (tipo === "numero") return numero(Number(a));
  if (tipo === "grupo") {
    const { inner, n } = parseGrupo(ref);
    return grupo(inner, n);
  }
  if (tipo === "forma") return { viewBox: "0 0 100 100", shapes: forma(a as Forma, (b ?? "azul") as Cor) };
  if (tipo === "cor") return { viewBox: "0 0 100 100", shapes: mancha(a as Cor) };
  if (tipo === "emocao") return { viewBox: "0 0 100 100", shapes: rosto(a as Emocao) };
  if (tipo === "sombra") return { viewBox: "0 0 100 100", shapes: silhueta(figura(ref.slice(7)).shapes) };
  const shapes = ANIMAIS[ref] ?? OBJETOS[ref] ?? EXTRAS[ref];
  if (!shapes) throw new Error(`Figura desconhecida: ${ref}`);
  return { viewBox: "0 0 100 100", shapes };
}

const SOMBRA = "#3D4A5C";

/** Silhueta escura de uma figura, para jogos de sombra. */
function silhueta(shapes: V[]): V[] {
  return shapes.flatMap((s): V[] => {
    if (s.t === "g") return [{ ...s, children: silhueta(s.children) }];
    if (s.op !== undefined && s.op < 1) return [];
    const preenchida = s.fill && s.fill !== "none";
    return [{ ...s, fill: preenchida ? SOMBRA : "none", stroke: s.stroke ? SOMBRA : undefined }];
  });
}

const NUMEROS = ["zero", "um", "dois", "três", "quatro", "cinco", "seis", "sete", "oito", "nove", "dez"];

export function figuraNome(ref: FiguraRef): string {
  const [tipo, a, b] = ref.split(":");
  if (tipo === "dado") return `dado com ${NUMEROS[Number(a)]}`;
  if (tipo === "numero") return `número ${a}`;
  if (tipo === "sombra") return `sombra de ${figuraNome(ref.slice(7))}`;
  if (tipo === "grupo") {
    const { inner, n } = parseGrupo(ref);
    return `${NUMEROS[n]} desenhos de ${figuraNome(inner)}`;
  }
  if (tipo === "forma") return b ? `${FORMA_NOME[a as Forma]} ${CORES[b as Cor].nome}` : FORMA_NOME[a as Forma];
  if (tipo === "cor") return CORES[a as Cor].nome;
  if (tipo === "emocao") return `carinha de ${EMOCAO_NOME[a as Emocao]}`;
  return NOMES[ref] ?? NOMES_EXTRAS[ref] ?? ref;
}

export function figuraExiste(ref: FiguraRef): boolean {
  try {
    figura(ref);
    const [tipo, a, b] = ref.split(":");
    if (tipo === "dado") return Number(a) >= 1 && Number(a) <= 6;
    if (tipo === "numero") return /^\d+$/.test(a) && Number(a) <= NUMERO_MAXIMO;
    if (tipo === "sombra") return figuraExiste(ref.slice(7));
    if (tipo === "grupo") {
      const { inner, n } = parseGrupo(ref);
      return figuraExiste(inner) && n >= 1 && n <= 10;
    }
    if (tipo === "forma") return a in FORMA_NOME && (!b || b in CORES);
    if (tipo === "cor") return a in CORES;
    if (tipo === "emocao") return a in EMOCAO_NOME;
    return true;
  } catch {
    return false;
  }
}

export const TODAS_AS_FIGURAS: FiguraRef[] = [...Object.keys(ANIMAIS), ...Object.keys(OBJETOS), ...Object.keys(EXTRAS)];

const FEMININAS = new Set([
  "tartaruga", "joaninha", "vaca", "borboleta", "maca", "banana", "uva", "laranja", "cenoura", "bola", "casa", "lua", "nuvem",
  "arvore", "flor", "estrela", "coroa", "chave", "cama", "colher", "mochila", "escova", "semente", "planta",
]);

/** Artigo definido do nome da figura ("o coelho", "a tartaruga"). */
export const artigo = (ref: FiguraRef) => (FEMININAS.has(ref) ? "a" : "o");

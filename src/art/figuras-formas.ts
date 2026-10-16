import { heartPath, polygonPath, starPath, type V } from "./vector";

export const CORES = {
  vermelho: { nome: "vermelho", fill: "#EF5A4F", stroke: "#C8443A" },
  azul: { nome: "azul", fill: "#4A90E2", stroke: "#2F6FBF" },
  amarelo: { nome: "amarelo", fill: "#FFD166", stroke: "#E0A82E" },
  verde: { nome: "verde", fill: "#5DBB8E", stroke: "#3E9A70" },
  laranja: { nome: "laranja", fill: "#F7A440", stroke: "#DB8520" },
  roxo: { nome: "roxo", fill: "#9C6ADE", stroke: "#7A4BBE" },
  rosa: { nome: "rosa", fill: "#FF9EC4", stroke: "#E67AA6" },
} as const;
export type Cor = keyof typeof CORES;

export const FORMAS = ["circulo", "quadrado", "triangulo", "estrela", "coracao", "losango", "retangulo", "hexagono"] as const;
export type Forma = (typeof FORMAS)[number];

export const FORMA_NOME: Record<Forma, string> = {
  circulo: "círculo", quadrado: "quadrado", triangulo: "triângulo", estrela: "estrela",
  coracao: "coração", losango: "losango", retangulo: "retângulo", hexagono: "hexágono",
};

export function forma(tipo: Forma, cor: Cor): V[] {
  const { fill, stroke } = CORES[cor];
  const p = { fill, stroke, sw: 3, join: "round" as const };
  switch (tipo) {
    case "circulo": return [{ t: "circle", cx: 50, cy: 50, r: 34, ...p }];
    case "quadrado": return [{ t: "rect", x: 18, y: 18, w: 64, h: 64, rx: 6, ...p }];
    case "retangulo": return [{ t: "rect", x: 10, y: 28, w: 80, h: 44, rx: 6, ...p }];
    case "triangulo": return [{ t: "path", d: "M50 14 L88 82 L12 82 Z", ...p }];
    case "estrela": return [{ t: "path", d: starPath(50, 54, 40, 18), ...p }];
    case "coracao": return [{ t: "path", d: heartPath(50, 46, 40), ...p }];
    case "losango": return [{ t: "path", d: "M50 10 L84 50 L50 90 L16 50 Z", ...p }];
    case "hexagono": return [{ t: "path", d: polygonPath(50, 50, 38, 6, 0), ...p }];
  }
}

/** Mancha de tinta, para atividades de cores. */
export function mancha(cor: Cor): V[] {
  const { fill, stroke } = CORES[cor];
  return [{
    t: "path",
    d: "M50 12 Q64 10 68 22 Q82 18 86 32 Q96 44 86 56 Q92 72 76 78 Q70 92 54 86 Q40 94 30 82 Q14 82 16 66 Q4 54 16 42 Q12 26 28 24 Q36 10 50 12 Z",
    fill, stroke, sw: 2.5, join: "round",
  }];
}

export const EMOCOES = [
  "alegria", "tristeza", "raiva", "medo", "surpresa", "calma", "frustracao", "entusiasmo", "vergonha", "orgulho",
] as const;
export type Emocao = (typeof EMOCOES)[number];

export const EMOCAO_NOME: Record<Emocao, string> = {
  alegria: "alegria", tristeza: "tristeza", raiva: "raiva", medo: "medo", surpresa: "surpresa",
  calma: "calma", frustracao: "frustração", entusiasmo: "entusiasmo", vergonha: "vergonha", orgulho: "orgulho",
};

const tinta = "#263449";
const linha = (d: string, sw = 3.2): V => ({ t: "path", d, stroke: tinta, sw, cap: "round", join: "round", fill: "none" });
const olhoAberto = (x: number, y: number, r = 5): V[] => [
  { t: "circle", cx: x, cy: y, r, fill: tinta },
  { t: "circle", cx: x + 1.6, cy: y - 1.8, r: r * 0.34, fill: "#fff" },
];

/**
 * Rostos das emoções: todos com a mesma "carinha" amarela, para a criança
 * ler a expressão (sobrancelhas, olhos, boca) e não a cor.
 */
export function rosto(emocao: Emocao): V[] {
  const base: V[] = [
    { t: "circle", cx: 50, cy: 52, r: 40, fill: "#FFE08A", stroke: "#E8B94A", sw: 2.5 },
  ];
  const corar: V[] = [
    { t: "ellipse", cx: 28, cy: 62, rx: 6, ry: 4, fill: "#FF8C82", op: 0.55 },
    { t: "ellipse", cx: 72, cy: 62, rx: 6, ry: 4, fill: "#FF8C82", op: 0.55 },
  ];
  switch (emocao) {
    case "alegria":
      return [...base, ...corar, ...olhoAberto(37, 46), ...olhoAberto(63, 46), linha("M32 62 Q50 80 68 62")];
    case "tristeza":
      return [...base, linha("M28 38 Q34 33 42 36"), linha("M58 36 Q66 33 72 38"), ...olhoAberto(37, 48), ...olhoAberto(63, 48),
        linha("M36 74 Q50 62 64 74"), { t: "path", d: "M66 56 Q70 64 66 68 Q62 64 66 56 Z", fill: "#7CC4F2" }];
    case "raiva":
      return [...base, linha("M27 34 L43 41", 3.6), linha("M73 34 L57 41", 3.6), ...olhoAberto(37, 48), ...olhoAberto(63, 48),
        linha("M36 72 Q50 64 64 72")];
    case "medo":
      return [...base, linha("M28 36 Q35 30 42 34"), linha("M58 34 Q65 30 72 36"),
        { t: "circle", cx: 37, cy: 47, r: 7, fill: "#fff", stroke: tinta, sw: 2 }, { t: "circle", cx: 37, cy: 48, r: 3.4, fill: tinta },
        { t: "circle", cx: 63, cy: 47, r: 7, fill: "#fff", stroke: tinta, sw: 2 }, { t: "circle", cx: 63, cy: 48, r: 3.4, fill: tinta },
        linha("M36 72 Q40 66 44 72 Q48 78 52 72 Q56 66 60 72 Q62 75 64 72", 2.8)];
    case "surpresa":
      return [...base, linha("M28 32 Q36 25 44 32"), linha("M56 32 Q64 25 72 32"), ...olhoAberto(37, 46, 6), ...olhoAberto(63, 46, 6),
        { t: "ellipse", cx: 50, cy: 70, rx: 7, ry: 9, fill: tinta }];
    case "calma":
      return [...base, ...corar, linha("M30 48 Q37 53 44 48"), linha("M56 48 Q63 53 70 48"), linha("M38 66 Q50 74 62 66")];
    case "frustracao":
      return [...base, linha("M28 38 L42 38", 3.4), linha("M58 38 L72 38", 3.4), ...olhoAberto(37, 47), ...olhoAberto(63, 47),
        linha("M34 70 L40 66 L46 70 L52 66 L58 70 L64 66", 2.8)];
    case "entusiasmo":
      return [...base, ...corar, linha("M28 46 Q37 36 46 46"), linha("M54 46 Q63 36 72 46"),
        { t: "path", d: "M30 60 Q50 88 70 60 Z", fill: tinta, stroke: tinta, sw: 2, join: "round" },
        { t: "path", d: "M40 70 Q50 78 60 70 Q50 66 40 70 Z", fill: "#FF8C82" }];
    case "vergonha":
      return [...base, { t: "ellipse", cx: 28, cy: 60, rx: 9, ry: 6, fill: "#FF8C82", op: 0.8 }, { t: "ellipse", cx: 72, cy: 60, rx: 9, ry: 6, fill: "#FF8C82", op: 0.8 },
        ...olhoAberto(40, 52, 4.5), ...olhoAberto(66, 52, 4.5), linha("M44 70 Q50 73 56 70")];
    case "orgulho":
      return [...base, ...corar, linha("M28 44 Q37 38 46 44"), linha("M54 44 Q63 38 72 44"), linha("M34 62 Q52 76 68 60"),
        linha("M28 30 Q34 26 40 28", 2.6), linha("M60 28 Q66 26 72 30", 2.6)];
  }
}

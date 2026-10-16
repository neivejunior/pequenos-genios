import { starPath, type V } from "./vector";

const tinta = "#263449";
const olhos = (lx: number, rx: number, y: number, r = 4.2): V[] => [
  { t: "circle", cx: lx, cy: y, r, fill: tinta },
  { t: "circle", cx: rx, cy: y, r, fill: tinta },
  { t: "circle", cx: lx + 1.4, cy: y - 1.5, r: r * 0.35, fill: "#fff" },
  { t: "circle", cx: rx + 1.4, cy: y - 1.5, r: r * 0.35, fill: "#fff" },
];

/** Segunda leva de figuras (Onda 2): mais bichos, comidas e objetos do dia a dia. */
export const EXTRAS: Record<string, V[]> = {
  pato: [
    { t: "ellipse", cx: 52, cy: 66, rx: 32, ry: 20, fill: "#FFE17A", stroke: "#E0B83A", sw: 2 },
    { t: "circle", cx: 34, cy: 40, r: 17, fill: "#FFE17A", stroke: "#E0B83A", sw: 2 },
    { t: "path", d: "M18 42 L4 46 L18 50 Z", fill: "#F28C28", join: "round" },
    { t: "path", d: "M50 62 Q64 52 74 64 Q62 70 50 62 Z", fill: "#F2C94C" },
    { t: "circle", cx: 30, cy: 36, r: 3.6, fill: tinta },
    { t: "circle", cx: 31.2, cy: 34.6, r: 1.2, fill: "#fff" },
    { t: "path", d: "M42 86 L40 94 M62 86 L64 94", stroke: "#F28C28", sw: 3.5, cap: "round" },
  ],
  vaca: [
    { t: "ellipse", cx: 22, cy: 34, rx: 10, ry: 6, fill: "#F4F0FA", stroke: tinta, sw: 2 },
    { t: "ellipse", cx: 78, cy: 34, rx: 10, ry: 6, fill: "#F4F0FA", stroke: tinta, sw: 2 },
    { t: "path", d: "M34 22 Q30 12 36 10 M66 22 Q70 12 64 10", stroke: "#C9A46A", sw: 4, cap: "round", fill: "none" },
    { t: "ellipse", cx: 50, cy: 48, rx: 28, ry: 30, fill: "#FFFFFF", stroke: tinta, sw: 2 },
    { t: "path", d: "M30 30 Q40 26 42 38 Q34 44 28 40 Z", fill: tinta },
    { t: "path", d: "M66 52 Q74 50 76 60 Q70 64 64 60 Z", fill: tinta },
    { t: "ellipse", cx: 50, cy: 70, rx: 20, ry: 13, fill: "#FFC2CC", stroke: "#E67AA6", sw: 2 },
    ...olhos(40, 60, 46),
    { t: "circle", cx: 43, cy: 70, r: 3, fill: "#B04A68" },
    { t: "circle", cx: 57, cy: 70, r: 3, fill: "#B04A68" },
  ],
  elefante: [
    { t: "ellipse", cx: 24, cy: 46, rx: 18, ry: 22, fill: "#B9C3D4", stroke: "#8D98AB", sw: 2 },
    { t: "ellipse", cx: 76, cy: 46, rx: 18, ry: 22, fill: "#B9C3D4", stroke: "#8D98AB", sw: 2 },
    { t: "circle", cx: 50, cy: 46, r: 26, fill: "#C9D2E0", stroke: "#8D98AB", sw: 2 },
    { t: "path", d: "M44 56 Q42 76 52 88 Q58 92 60 86 Q52 78 56 58 Z", fill: "#C9D2E0", stroke: "#8D98AB", sw: 2, join: "round" },
    ...olhos(40, 60, 42),
    { t: "ellipse", cx: 34, cy: 54, rx: 4, ry: 2.6, fill: "#FF8C82", op: 0.6 },
    { t: "ellipse", cx: 66, cy: 54, rx: 4, ry: 2.6, fill: "#FF8C82", op: 0.6 },
  ],
  borboleta: [
    { t: "path", d: "M50 50 Q20 10 12 34 Q8 56 50 52 Z", fill: "#A78BFA", stroke: "#7A5CE0", sw: 2, join: "round" },
    { t: "path", d: "M50 50 Q80 10 88 34 Q92 56 50 52 Z", fill: "#A78BFA", stroke: "#7A5CE0", sw: 2, join: "round" },
    { t: "path", d: "M50 54 Q24 60 24 78 Q34 88 50 58 Z", fill: "#FF8C82", stroke: "#E26A60", sw: 2, join: "round" },
    { t: "path", d: "M50 54 Q76 60 76 78 Q66 88 50 58 Z", fill: "#FF8C82", stroke: "#E26A60", sw: 2, join: "round" },
    { t: "circle", cx: 28, cy: 34, r: 5, fill: "#FFD166" },
    { t: "circle", cx: 72, cy: 34, r: 5, fill: "#FFD166" },
    { t: "ellipse", cx: 50, cy: 56, rx: 4.5, ry: 20, fill: tinta },
    { t: "path", d: "M48 38 Q42 26 38 24 M52 38 Q58 26 62 24", stroke: tinta, sw: 2, cap: "round", fill: "none" },
  ],
  tartaruga: [
    { t: "ellipse", cx: 30, cy: 80, rx: 8, ry: 6, fill: "#7BCFA6" },
    { t: "ellipse", cx: 70, cy: 80, rx: 8, ry: 6, fill: "#7BCFA6" },
    { t: "circle", cx: 86, cy: 58, r: 11, fill: "#7BCFA6", stroke: "#4FAE84", sw: 2 },
    { t: "circle", cx: 89, cy: 55, r: 2.4, fill: tinta },
    { t: "path", d: "M14 72 Q14 36 50 34 Q84 36 82 72 Z", fill: "#C98B4E", stroke: "#9B6633", sw: 2.5, join: "round" },
    { t: "path", d: "M30 70 L38 50 L50 44 L62 50 L68 70 M38 50 L50 58 L62 50 M50 58 L50 72", stroke: "#9B6633", sw: 2, fill: "none", join: "round" },
  ],
  leao: [
    ...Array.from({ length: 12 }, (_, i): V => {
      const a = (i * Math.PI) / 6;
      return { t: "circle", cx: 50 + Math.cos(a) * 30, cy: 52 + Math.sin(a) * 30, r: 12, fill: "#E08A2E" };
    }),
    { t: "circle", cx: 50, cy: 52, r: 26, fill: "#FFC966", stroke: "#E0A33A", sw: 2 },
    ...olhos(41, 59, 48),
    { t: "path", d: "M46 58 L54 58 L50 63 Z", fill: "#8A5A3B" },
    { t: "path", d: "M50 63 Q45 69 41 66 M50 63 Q55 69 59 66", stroke: tinta, sw: 2, cap: "round", fill: "none" },
  ],
  pao: [
    { t: "path", d: "M14 60 Q12 34 50 32 Q88 34 86 60 Q86 74 50 76 Q14 74 14 60 Z", fill: "#E9B26A", stroke: "#B9803A", sw: 2.5 },
    { t: "path", d: "M32 44 Q36 52 32 60 M50 40 Q54 50 50 62 M68 44 Q72 52 68 60", stroke: "#B9803A", sw: 2.5, cap: "round", fill: "none" },
  ],
  bolo: [
    { t: "rect", x: 18, y: 46, w: 64, h: 38, rx: 6, fill: "#FFC2CC", stroke: "#E67AA6", sw: 2 },
    { t: "path", d: "M18 54 Q26 62 34 54 Q42 62 50 54 Q58 62 66 54 Q74 62 82 54 L82 50 Q82 46 78 46 L22 46 Q18 46 18 50 Z", fill: "#FFFFFF", stroke: "#E67AA6", sw: 2 },
    { t: "rect", x: 47, y: 28, w: 6, h: 18, rx: 2, fill: "#4A90E2" },
    { t: "path", d: "M50 16 Q56 24 50 28 Q44 24 50 16 Z", fill: "#FFD166", stroke: "#F2B33D", sw: 1.5 },
  ],
  sorvete: [
    { t: "path", d: "M34 50 L50 92 L66 50 Z", fill: "#E9B26A", stroke: "#B9803A", sw: 2, join: "round" },
    { t: "path", d: "M38 60 L58 54 M42 70 L60 62 M40 54 L56 76", stroke: "#B9803A", sw: 1.5 },
    { t: "circle", cx: 42, cy: 42, r: 13, fill: "#FF9EC4", stroke: "#E67AA6", sw: 2 },
    { t: "circle", cx: 58, cy: 42, r: 13, fill: "#C9F0DF", stroke: "#7BCFA6", sw: 2 },
    { t: "circle", cx: 50, cy: 28, r: 13, fill: "#FFF3D1", stroke: "#E0B83A", sw: 2 },
    { t: "circle", cx: 50, cy: 15, r: 4, fill: "#EF5A4F" },
  ],
  lapis: [
    { t: "path", d: "M22 78 L70 30 L80 40 L32 88 Z", fill: "#FFD166", stroke: "#E0A82E", sw: 2, join: "round" },
    { t: "path", d: "M70 30 L78 22 Q84 20 88 26 Q90 30 80 40 Z", fill: "#FF9EC4", stroke: "#E67AA6", sw: 2 },
    { t: "path", d: "M22 78 L12 92 L32 88 Z", fill: "#F3D7B8", stroke: "#B9803A", sw: 2, join: "round" },
    { t: "path", d: "M14 89 L12 92 L17 91 Z", fill: tinta },
  ],
  chapeu: [
    { t: "ellipse", cx: 50, cy: 70, rx: 40, ry: 10, fill: "#4A90E2", stroke: "#2F6FBF", sw: 2 },
    { t: "path", d: "M28 70 Q28 30 50 30 Q72 30 72 70 Z", fill: "#4A90E2", stroke: "#2F6FBF", sw: 2 },
    { t: "rect", x: 28, y: 58, w: 44, h: 8, fill: "#FFD166" },
  ],
  mochila: [
    { t: "path", d: "M38 22 Q38 12 50 12 Q62 12 62 22", stroke: "#1D7A52", sw: 4, fill: "none" },
    { t: "rect", x: 24, y: 20, w: 52, h: 66, rx: 14, fill: "#7BCFA6", stroke: "#4FAE84", sw: 2.5 },
    { t: "rect", x: 32, y: 52, w: 36, h: 24, rx: 6, fill: "#5DBB8E", stroke: "#3E9A70", sw: 2 },
    { t: "line", x1: 40, y1: 58, x2: 60, y2: 58, stroke: "#3E9A70", sw: 2 },
  ],
  cama: [
    { t: "rect", x: 10, y: 34, w: 10, h: 50, rx: 3, fill: "#A0703F" },
    { t: "rect", x: 80, y: 50, w: 10, h: 34, rx: 3, fill: "#A0703F" },
    { t: "rect", x: 16, y: 56, w: 70, h: 18, rx: 4, fill: "#E3EFFC", stroke: "#4A90E2", sw: 2 },
    { t: "rect", x: 20, y: 46, w: 18, h: 12, rx: 5, fill: "#FFFFFF", stroke: "#A9C4E2", sw: 2 },
    { t: "path", d: "M40 50 L84 50 L84 60 L40 60 Z", fill: "#A78BFA", stroke: "#7A5CE0", sw: 2 },
  ],
  colher: [
    { t: "ellipse", cx: 50, cy: 28, rx: 14, ry: 18, fill: "#D6DDE8", stroke: "#8D98AB", sw: 2.5 },
    { t: "rect", x: 46, y: 44, w: 8, h: 46, rx: 4, fill: "#D6DDE8", stroke: "#8D98AB", sw: 2.5 },
  ],
  aviao: [
    { t: "path", d: "M10 54 Q50 44 88 46 Q94 50 88 54 Q50 58 10 54 Z", fill: "#FFFFFF", stroke: "#2F6FBF", sw: 2.5 },
    { t: "path", d: "M44 50 L30 24 L40 24 L62 50 Z", fill: "#4A90E2", stroke: "#2F6FBF", sw: 2, join: "round" },
    { t: "path", d: "M44 54 L30 80 L40 80 L62 54 Z", fill: "#4A90E2", stroke: "#2F6FBF", sw: 2, join: "round" },
    { t: "path", d: "M14 52 L8 38 L18 38 L26 50 Z", fill: "#EF5A4F", join: "round" },
    { t: "circle", cx: 72, cy: 49, r: 2.5, fill: "#2F6FBF" },
    { t: "circle", cx: 80, cy: 49, r: 2.5, fill: "#2F6FBF" },
  ],
  trem: [
    { t: "rect", x: 12, y: 40, w: 52, h: 32, rx: 5, fill: "#EF5A4F", stroke: "#C8443A", sw: 2 },
    { t: "rect", x: 56, y: 26, w: 30, h: 46, rx: 5, fill: "#4A90E2", stroke: "#2F6FBF", sw: 2 },
    { t: "rect", x: 62, y: 32, w: 18, h: 14, rx: 3, fill: "#BFE0FA" },
    { t: "rect", x: 20, y: 30, w: 10, h: 12, fill: tinta },
    ...[24, 46, 74].map((cx): V => ({ t: "circle", cx, cy: 76, r: 9, fill: tinta })),
  ],
  tambor: [
    { t: "path", d: "M20 36 L20 72 Q50 86 80 72 L80 36 Z", fill: "#EF5A4F", stroke: "#C8443A", sw: 2 },
    { t: "path", d: "M20 40 L36 76 L52 40 L66 78 L80 40", stroke: "#FFD166", sw: 3, fill: "none", join: "round" },
    { t: "ellipse", cx: 50, cy: 36, rx: 30, ry: 10, fill: "#FFF3D1", stroke: "#C8443A", sw: 2 },
    { t: "line", x1: 30, y1: 10, x2: 46, y2: 30, stroke: "#A0703F", sw: 4, cap: "round" },
    { t: "line", x1: 72, y1: 10, x2: 56, y2: 30, stroke: "#A0703F", sw: 4, cap: "round" },
  ],
  presente: [
    { t: "rect", x: 18, y: 40, w: 64, h: 46, rx: 4, fill: "#A78BFA", stroke: "#7A5CE0", sw: 2 },
    { t: "rect", x: 14, y: 30, w: 72, h: 14, rx: 3, fill: "#B9A3FB", stroke: "#7A5CE0", sw: 2 },
    { t: "rect", x: 45, y: 30, w: 10, h: 56, fill: "#FFD166" },
    { t: "path", d: "M50 30 Q36 12 30 22 Q30 30 50 30 Q64 12 70 22 Q70 30 50 30 Z", fill: "#FFD166", stroke: "#E0A82E", sw: 2 },
  ],
  estrela: [{ t: "path", d: starPath(50, 52, 40, 18), fill: "#FFD166", stroke: "#E0A82E", sw: 3, join: "round" }],
  coroa: [
    { t: "path", d: "M14 76 L18 34 L36 54 L50 26 L64 54 L82 34 L86 76 Z", fill: "#FFD166", stroke: "#E0A82E", sw: 2.5, join: "round" },
    { t: "circle", cx: 50, cy: 64, r: 5, fill: "#EF5A4F" },
    { t: "circle", cx: 32, cy: 66, r: 4, fill: "#4A90E2" },
    { t: "circle", cx: 68, cy: 66, r: 4, fill: "#7BCFA6" },
  ],
  chave: [
    { t: "circle", cx: 30, cy: 50, r: 16, fill: "none", stroke: "#E0A82E", sw: 7 },
    { t: "path", d: "M44 50 L88 50 M76 50 L76 62 M86 50 L86 60", stroke: "#E0A82E", sw: 7, cap: "round" },
  ],
};

export const NOMES_EXTRAS: Record<string, string> = {
  pato: "pato", vaca: "vaca", elefante: "elefante", borboleta: "borboleta", tartaruga: "tartaruga", leao: "leão",
  pao: "pão", bolo: "bolo", sorvete: "sorvete", lapis: "lápis", chapeu: "chapéu", mochila: "mochila", cama: "cama",
  colher: "colher", aviao: "avião", trem: "trem", tambor: "tambor", presente: "presente", estrela: "estrela",
  coroa: "coroa", chave: "chave",
};

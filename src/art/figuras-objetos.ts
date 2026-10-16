import { starPath, type V } from "./vector";

const tinta = "#263449";
const terra: V = { t: "path", d: "M14 86 Q50 70 86 86 L86 92 L14 92 Z", fill: "#B9875A" };

function copo(nivel: number): V[] {
  const top = 26 + (1 - nivel) * 58;
  return [
    ...(nivel > 0 ? [{ t: "path", d: `M${30 + (top - 22) * 0.12} ${top} L${70 - (top - 22) * 0.12} ${top} L66 86 L34 86 Z`, fill: "#7CC4F2" } as V] : []),
    { t: "path", d: "M28 20 L72 20 L66 88 L34 88 Z", fill: "none", stroke: "#4A90E2", sw: 3.5, join: "round" },
  ];
}

function blocos(n: number): V[] {
  const cores = ["#FF8C82", "#4A90E2", "#FFD166"];
  return Array.from({ length: n }, (_, i): V => ({ t: "rect", x: 32, y: 66 - i * 26, w: 36, h: 24, rx: 4, fill: cores[i], stroke: tinta, sw: 2 }));
}

export const OBJETOS: Record<string, V[]> = {
  maca: [
    { t: "path", d: "M50 30 C30 18 12 36 18 60 C24 84 42 90 50 82 C58 90 76 84 82 60 C88 36 70 18 50 30 Z", fill: "#EF5A4F", stroke: "#C8443A", sw: 2 },
    { t: "path", d: "M50 30 Q50 18 56 10", stroke: "#7A4E2D", sw: 3.5, cap: "round", fill: "none" },
    { t: "path", d: "M54 20 Q66 8 76 16 Q66 26 54 20 Z", fill: "#7BCFA6" },
    { t: "path", d: "M30 44 Q30 36 38 34", stroke: "#fff", sw: 3, cap: "round", fill: "none", op: 0.6 },
  ],
  banana: [
    { t: "path", d: "M20 30 Q24 74 74 78 Q86 78 84 70 Q50 70 34 30 Q30 24 20 30 Z", fill: "#FFD166", stroke: "#E0A82E", sw: 2.5, join: "round" },
    { t: "path", d: "M20 30 L16 22", stroke: "#7A4E2D", sw: 4, cap: "round" },
  ],
  uva: [
    { t: "path", d: "M50 20 Q52 12 58 8", stroke: "#7A4E2D", sw: 3, cap: "round", fill: "none" },
    { t: "path", d: "M54 16 Q68 8 74 18 Q62 24 54 16 Z", fill: "#7BCFA6" },
    ...[[38, 30], [50, 28], [62, 30], [32, 44], [44, 44], [56, 44], [68, 44], [38, 58], [50, 58], [62, 58], [44, 72], [56, 72], [50, 84]].map(
      ([cx, cy]): V => ({ t: "circle", cx, cy, r: 8, fill: "#9C6ADE", stroke: "#7A4BBE", sw: 1.5 }),
    ),
  ],
  laranja: [
    { t: "circle", cx: 50, cy: 56, r: 32, fill: "#F7A440", stroke: "#DB8520", sw: 2 },
    { t: "path", d: "M50 24 Q60 12 72 18 Q62 30 50 24 Z", fill: "#7BCFA6" },
    { t: "circle", cx: 40, cy: 44, r: 3, fill: "#fff", op: 0.6 },
  ],
  cenoura: [
    { t: "path", d: "M36 30 L64 30 L52 92 Q50 96 48 92 Z", fill: "#F7923A", stroke: "#DB7420", sw: 2, join: "round" },
    { t: "path", d: "M50 30 Q40 10 34 12 M50 30 Q50 8 50 6 M50 30 Q60 10 66 12", stroke: "#4FAE84", sw: 5, cap: "round", fill: "none" },
    { t: "path", d: "M42 46 L50 46 M46 62 L53 62", stroke: "#DB7420", sw: 2, cap: "round" },
  ],
  bola: [
    { t: "circle", cx: 50, cy: 50, r: 36, fill: "#fff", stroke: tinta, sw: 2.5 },
    { t: "path", d: "M50 14 Q30 50 50 86 Q22 80 15 50 Q20 22 50 14 Z", fill: "#FF8C82" },
    { t: "path", d: "M50 14 Q70 50 50 86 Q78 80 85 50 Q80 22 50 14 Z", fill: "#4A90E2" },
    { t: "circle", cx: 50, cy: 50, r: 36, fill: "none", stroke: tinta, sw: 2.5 },
  ],
  carro: [
    { t: "path", d: "M30 44 L38 28 L64 28 L74 44 Z", fill: "#BFE0FA", stroke: "#2F6FBF", sw: 2.5, join: "round" },
    { t: "line", x1: 51, y1: 28, x2: 51, y2: 44, stroke: "#2F6FBF", sw: 2.5 },
    { t: "rect", x: 12, y: 42, w: 76, h: 26, rx: 9, fill: "#EF5A4F", stroke: "#C8443A", sw: 2 },
    { t: "circle", cx: 30, cy: 70, r: 10, fill: tinta },
    { t: "circle", cx: 70, cy: 70, r: 10, fill: tinta },
    { t: "circle", cx: 30, cy: 70, r: 4, fill: "#C9D6E6" },
    { t: "circle", cx: 70, cy: 70, r: 4, fill: "#C9D6E6" },
    { t: "rect", x: 80, y: 48, w: 6, h: 6, rx: 2, fill: "#FFD166" },
  ],
  casa: [
    { t: "rect", x: 22, y: 44, w: 56, h: 44, rx: 3, fill: "#FFE7B0", stroke: "#D9A64A", sw: 2 },
    { t: "path", d: "M14 48 L50 16 L86 48 Z", fill: "#EF5A4F", stroke: "#C8443A", sw: 2.5, join: "round" },
    { t: "rect", x: 42, y: 62, w: 16, h: 26, rx: 3, fill: "#A0703F" },
    { t: "rect", x: 28, y: 52, w: 11, h: 11, rx: 2, fill: "#BFE0FA", stroke: "#2F6FBF", sw: 1.8 },
    { t: "rect", x: 62, y: 52, w: 11, h: 11, rx: 2, fill: "#BFE0FA", stroke: "#2F6FBF", sw: 1.8 },
  ],
  sol: [
    ...Array.from({ length: 8 }, (_, i): V => {
      const a = (i * Math.PI) / 4;
      return { t: "line", x1: 50 + Math.cos(a) * 30, y1: 50 + Math.sin(a) * 30, x2: 50 + Math.cos(a) * 42, y2: 50 + Math.sin(a) * 42, stroke: "#F2B33D", sw: 5, cap: "round" };
    }),
    { t: "circle", cx: 50, cy: 50, r: 22, fill: "#FFD166", stroke: "#F2B33D", sw: 2.5 },
  ],
  lua: [
    { t: "path", d: "M60 14 A36 36 0 1 0 86 66 A28 28 0 1 1 60 14 Z", fill: "#FFE7A3", stroke: "#E0C064", sw: 2, join: "round" },
    { t: "path", d: starPath(76, 26, 6), fill: "#FFD166" },
    { t: "path", d: starPath(84, 44, 4), fill: "#FFD166" },
  ],
  nuvem: [
    { t: "path", d: "M24 70 Q8 70 10 56 Q12 44 26 46 Q28 28 46 30 Q58 18 72 30 Q90 30 88 48 Q96 60 84 70 Z", fill: "#fff", stroke: "#A9C4E2", sw: 2.5, join: "round" },
  ],
  arvore: [
    { t: "rect", x: 43, y: 56, w: 14, h: 34, rx: 3, fill: "#A0703F" },
    { t: "circle", cx: 50, cy: 34, r: 22, fill: "#7BCFA6" },
    { t: "circle", cx: 32, cy: 48, r: 16, fill: "#5DBB8E" },
    { t: "circle", cx: 68, cy: 48, r: 16, fill: "#5DBB8E" },
    { t: "circle", cx: 42, cy: 30, r: 3.5, fill: "#EF5A4F" },
    { t: "circle", cx: 62, cy: 40, r: 3.5, fill: "#EF5A4F" },
  ],
  flor: [
    { t: "path", d: "M50 52 Q48 72 50 92", stroke: "#4FAE84", sw: 4, cap: "round", fill: "none" },
    { t: "path", d: "M50 76 Q36 64 30 74 Q40 82 50 76 Z", fill: "#7BCFA6" },
    ...[0, 72, 144, 216, 288].map((deg): V => {
      const a = ((deg - 90) * Math.PI) / 180;
      return { t: "circle", cx: 50 + Math.cos(a) * 15, cy: 36 + Math.sin(a) * 15, r: 11, fill: "#FF8C82" };
    }),
    { t: "circle", cx: 50, cy: 36, r: 9, fill: "#FFD166", stroke: "#F2B33D", sw: 2 },
  ],
  balao: [
    { t: "path", d: "M50 74 Q46 84 52 90 Q56 96 50 98", stroke: tinta, sw: 1.8, fill: "none", cap: "round" },
    { t: "ellipse", cx: 50, cy: 40, rx: 26, ry: 32, fill: "#A78BFA", stroke: "#7A5CE0", sw: 2 },
    { t: "path", d: "M46 72 L54 72 L50 77 Z", fill: "#7A5CE0" },
    { t: "path", d: "M36 26 Q38 18 46 16", stroke: "#fff", sw: 3.5, cap: "round", fill: "none", op: 0.6 },
  ],
  "guarda-chuva": [
    { t: "path", d: "M50 50 L50 82 Q50 90 42 88", stroke: tinta, sw: 3.5, cap: "round", fill: "none" },
    { t: "path", d: "M10 50 Q14 18 50 16 Q86 18 90 50 Q80 42 70 50 Q60 42 50 50 Q40 42 30 50 Q20 42 10 50 Z", fill: "#3CC6C1", stroke: "#1F9C98", sw: 2, join: "round" },
  ],
  sapato: [
    { t: "path", d: "M14 66 L14 42 Q14 36 22 38 Q36 44 46 40 Q56 54 80 58 Q90 60 88 70 L88 74 L14 74 Z", fill: "#4A90E2", stroke: "#2F6FBF", sw: 2.5, join: "round" },
    { t: "rect", x: 12, y: 72, w: 78, h: 8, rx: 3, fill: "#fff", stroke: "#2F6FBF", sw: 2 },
    { t: "path", d: "M36 46 L44 52 M42 44 L50 50", stroke: "#fff", sw: 2.5, cap: "round" },
  ],
  livro: [
    { t: "rect", x: 20, y: 16, w: 58, h: 70, rx: 5, fill: "#A78BFA", stroke: "#7A5CE0", sw: 2.5 },
    { t: "rect", x: 24, y: 80, w: 54, h: 8, rx: 2, fill: "#fff", stroke: "#7A5CE0", sw: 2 },
    { t: "path", d: starPath(50, 44, 13), fill: "#FFD166" },
  ],
  escova: [
    { t: "rect", x: 44, y: 34, w: 12, h: 58, rx: 6, fill: "#3CC6C1", stroke: "#1F9C98", sw: 2 },
    { t: "rect", x: 42, y: 12, w: 16, h: 24, rx: 3, fill: "#fff", stroke: "#A9C4E2", sw: 2 },
    { t: "path", d: "M46 14 L46 34 M50 14 L50 34 M54 14 L54 34", stroke: "#A9C4E2", sw: 1.5 },
  ],
  semente: [terra, { t: "ellipse", cx: 50, cy: 76, rx: 7, ry: 5, fill: "#7A4E2D" }],
  broto: [terra, { t: "path", d: "M50 80 L50 62", stroke: "#4FAE84", sw: 4, cap: "round" }, { t: "path", d: "M50 64 Q38 52 34 60 Q42 70 50 64 Z", fill: "#7BCFA6" }, { t: "path", d: "M50 64 Q62 52 66 60 Q58 70 50 64 Z", fill: "#7BCFA6" }],
  planta: [terra, { t: "path", d: "M50 80 L50 30", stroke: "#4FAE84", sw: 4, cap: "round" }, ...[[64, 1], [48, -1], [36, 1]].map(([y, s]): V => ({ t: "path", d: `M50 ${y} Q${50 + s * 16} ${y - 14} ${50 + s * 22} ${y - 4} Q${50 + s * 12} ${y + 6} 50 ${y} Z`, fill: "#7BCFA6" })), { t: "circle", cx: 50, cy: 26, r: 6, fill: "#7BCFA6" }],
  "copo-vazio": copo(0),
  "copo-meio": copo(0.5),
  "copo-cheio": copo(0.9),
  "blocos-1": blocos(1),
  "blocos-2": blocos(2),
  "blocos-3": blocos(3),
  "sol-nascente": [
    { t: "path", d: "M24 68 A26 26 0 0 1 76 68 Z", fill: "#FFD166", stroke: "#F2B33D", sw: 2.5 },
    ...[-60, -30, 0, 30, 60].map((deg): V => {
      const a = ((deg - 90) * Math.PI) / 180;
      return { t: "line", x1: 50 + Math.cos(a) * 32, y1: 68 + Math.sin(a) * 32, x2: 50 + Math.cos(a) * 42, y2: 68 + Math.sin(a) * 42, stroke: "#F2B33D", sw: 4.5, cap: "round" };
    }),
    { t: "rect", x: 8, y: 68, w: 84, h: 6, rx: 3, fill: "#7BCFA6" },
  ],
};

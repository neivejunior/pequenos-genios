import type { V } from "./vector";

const tinta = "#263449";
const olhos = (lx: number, rx: number, y: number, r = 4.5): V[] => [
  { t: "circle", cx: lx, cy: y, r, fill: tinta },
  { t: "circle", cx: rx, cy: y, r, fill: tinta },
  { t: "circle", cx: lx + 1.5, cy: y - 1.6, r: r * 0.35, fill: "#fff" },
  { t: "circle", cx: rx + 1.5, cy: y - 1.6, r: r * 0.35, fill: "#fff" },
];
const sorriso = (cx: number, y: number, w = 7): V => ({ t: "path", d: `M${cx - w} ${y} Q${cx} ${y + w * 0.9} ${cx + w} ${y}`, stroke: tinta, sw: 2.6, cap: "round", fill: "none" });
const bochechas = (lx: number, rx: number, y: number): V[] => [
  { t: "ellipse", cx: lx, cy: y, rx: 4.5, ry: 3, fill: "#FF8C82", op: 0.6 },
  { t: "ellipse", cx: rx, cy: y, rx: 4.5, ry: 3, fill: "#FF8C82", op: 0.6 },
];

export const ANIMAIS: Record<string, V[]> = {
  gato: [
    { t: "path", d: "M24 40 L28 14 L44 30 Z", fill: "#F59E4C", stroke: "#D97F2E", sw: 2, join: "round" },
    { t: "path", d: "M76 40 L72 14 L56 30 Z", fill: "#F59E4C", stroke: "#D97F2E", sw: 2, join: "round" },
    { t: "circle", cx: 50, cy: 56, r: 30, fill: "#F59E4C", stroke: "#D97F2E", sw: 2 },
    { t: "path", d: "M50 30 L46 40 M58 31 L56 40 M42 31 L44 40", stroke: "#D97F2E", sw: 2.5, cap: "round" },
    ...olhos(39, 61, 52),
    { t: "path", d: "M46 62 L54 62 L50 67 Z", fill: "#E5626A" },
    { t: "path", d: "M50 67 Q45 72 41 69 M50 67 Q55 72 59 69", stroke: tinta, sw: 2, cap: "round", fill: "none" },
    { t: "path", d: "M30 62 L14 59 M30 66 L15 68 M70 62 L86 59 M70 66 L85 68", stroke: tinta, sw: 1.6, cap: "round" },
  ],
  cachorro: [
    { t: "path", d: "M24 32 Q12 34 14 58 Q16 70 26 66 Z", fill: "#8A5A3B" },
    { t: "path", d: "M76 32 Q88 34 86 58 Q84 70 74 66 Z", fill: "#8A5A3B" },
    { t: "ellipse", cx: 50, cy: 54, rx: 28, ry: 30, fill: "#D9A273", stroke: "#B9845A", sw: 2 },
    { t: "ellipse", cx: 50, cy: 68, rx: 15, ry: 11, fill: "#F3D7B8" },
    ...olhos(40, 60, 50),
    { t: "ellipse", cx: 50, cy: 62, rx: 6, ry: 4.5, fill: tinta },
    { t: "path", d: "M44 70 Q50 75 56 70", stroke: tinta, sw: 2.2, cap: "round", fill: "none" },
    { t: "path", d: "M47 72 Q50 82 53 72 Z", fill: "#FF8C82" },
  ],
  peixe: [
    { t: "path", d: "M70 50 L92 34 L88 50 L92 66 Z", fill: "#3CC6C1", stroke: "#1F9C98", sw: 2, join: "round" },
    { t: "ellipse", cx: 46, cy: 50, rx: 32, ry: 22, fill: "#4A90E2", stroke: "#2F6FBF", sw: 2 },
    { t: "path", d: "M40 30 Q50 20 60 32", fill: "#3CC6C1" },
    { t: "path", d: "M50 44 Q60 50 50 58", stroke: "#2F6FBF", sw: 2, fill: "none", cap: "round" },
    { t: "circle", cx: 28, cy: 46, r: 5, fill: tinta },
    { t: "circle", cx: 29.5, cy: 44.5, r: 1.6, fill: "#fff" },
    { t: "path", d: "M16 56 Q20 59 24 56", stroke: tinta, sw: 2, cap: "round", fill: "none" },
  ],
  passaro: [
    { t: "path", d: "M44 82 L42 92 M56 82 L58 92", stroke: "#E8962E", sw: 3, cap: "round" },
    { t: "circle", cx: 50, cy: 54, r: 30, fill: "#FFD166", stroke: "#E8B23A", sw: 2 },
    { t: "path", d: "M28 56 Q16 66 30 74 Q38 70 40 60 Z", fill: "#F2B33D" },
    { t: "path", d: "M50 24 Q46 14 52 10 Q54 18 58 22", fill: "#FF8C82" },
    ...olhos(41, 59, 48, 4),
    { t: "path", d: "M44 58 L56 58 L50 68 Z", fill: "#F28C28", join: "round", stroke: "#D9741A", sw: 1.5 },
  ],
  sapo: [
    { t: "circle", cx: 32, cy: 30, r: 13, fill: "#7BCFA6", stroke: "#4FAE84", sw: 2 },
    { t: "circle", cx: 68, cy: 30, r: 13, fill: "#7BCFA6", stroke: "#4FAE84", sw: 2 },
    { t: "ellipse", cx: 50, cy: 60, rx: 38, ry: 28, fill: "#7BCFA6", stroke: "#4FAE84", sw: 2 },
    { t: "circle", cx: 32, cy: 30, r: 7, fill: "#fff" },
    { t: "circle", cx: 68, cy: 30, r: 7, fill: "#fff" },
    { t: "circle", cx: 33, cy: 31, r: 4, fill: tinta },
    { t: "circle", cx: 69, cy: 31, r: 4, fill: tinta },
    { t: "path", d: "M28 62 Q50 80 72 62", stroke: tinta, sw: 3, cap: "round", fill: "none" },
    ...bochechas(26, 74, 56),
  ],
  coelho: [
    { t: "ellipse", cx: 38, cy: 26, rx: 8, ry: 22, fill: "#F4F0FA", stroke: "#C9BDE0", sw: 2 },
    { t: "ellipse", cx: 62, cy: 26, rx: 8, ry: 22, fill: "#F4F0FA", stroke: "#C9BDE0", sw: 2 },
    { t: "ellipse", cx: 38, cy: 28, rx: 3.5, ry: 15, fill: "#FFC2CC" },
    { t: "ellipse", cx: 62, cy: 28, rx: 3.5, ry: 15, fill: "#FFC2CC" },
    { t: "circle", cx: 50, cy: 62, r: 27, fill: "#F4F0FA", stroke: "#C9BDE0", sw: 2 },
    ...olhos(41, 59, 58, 4),
    { t: "path", d: "M47 66 L53 66 L50 70 Z", fill: "#FF8C9C" },
    { t: "path", d: "M50 70 L50 74 M50 74 Q46 77 43 75 M50 74 Q54 77 57 75", stroke: tinta, sw: 2, cap: "round", fill: "none" },
    ...bochechas(35, 65, 68),
  ],
  urso: [
    { t: "circle", cx: 27, cy: 30, r: 12, fill: "#A0703F" },
    { t: "circle", cx: 73, cy: 30, r: 12, fill: "#A0703F" },
    { t: "circle", cx: 27, cy: 30, r: 6, fill: "#D9A273" },
    { t: "circle", cx: 73, cy: 30, r: 6, fill: "#D9A273" },
    { t: "circle", cx: 50, cy: 56, r: 31, fill: "#A0703F" },
    { t: "ellipse", cx: 50, cy: 66, rx: 15, ry: 12, fill: "#D9A273" },
    ...olhos(39, 61, 50),
    { t: "ellipse", cx: 50, cy: 61, rx: 6, ry: 4.5, fill: tinta },
    sorriso(50, 69, 5),
  ],
  joaninha: [
    { t: "path", d: "M38 18 Q34 8 28 8 M62 18 Q66 8 72 8", stroke: tinta, sw: 2.5, cap: "round", fill: "none" },
    { t: "circle", cx: 50, cy: 28, r: 14, fill: tinta },
    { t: "circle", cx: 50, cy: 58, r: 32, fill: "#EF5A4F", stroke: "#C8443A", sw: 2 },
    { t: "line", x1: 50, y1: 28, x2: 50, y2: 90, stroke: tinta, sw: 2.5 },
    { t: "circle", cx: 36, cy: 50, r: 6, fill: tinta },
    { t: "circle", cx: 64, cy: 50, r: 6, fill: tinta },
    { t: "circle", cx: 34, cy: 72, r: 5, fill: tinta },
    { t: "circle", cx: 66, cy: 72, r: 5, fill: tinta },
    { t: "circle", cx: 45, cy: 25, r: 2.6, fill: "#fff" },
    { t: "circle", cx: 55, cy: 25, r: 2.6, fill: "#fff" },
  ],
};

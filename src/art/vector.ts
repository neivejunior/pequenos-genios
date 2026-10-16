/**
 * Formato vetorial próprio, desenhado uma vez e renderizado em dois lugares:
 * na tela (SVG do navegador) e nos PDFs (@react-pdf/renderer).
 * Assim o mascote e as figuras ficam idênticos no app e no material impresso.
 */
type Paint = { fill?: string; stroke?: string; sw?: number; op?: number; cap?: "round" | "butt"; join?: "round" | "miter" };

export type V =
  | ({ t: "path"; d: string } & Paint)
  | ({ t: "circle"; cx: number; cy: number; r: number } & Paint)
  | ({ t: "ellipse"; cx: number; cy: number; rx: number; ry: number } & Paint)
  | ({ t: "rect"; x: number; y: number; w: number; h: number; rx?: number } & Paint)
  | ({ t: "line"; x1: number; y1: number; x2: number; y2: number } & Paint)
  | { t: "g"; children: V[]; transform?: string; className?: string };

export type Drawing = { viewBox: string; shapes: V[] };

export const g = (children: V[], transform?: string, className?: string): V => ({ t: "g", children, transform, className });

/** Estrela de 5 pontas centrada em (cx, cy). */
export function starPath(cx: number, cy: number, outer: number, inner = outer * 0.48, rotation = -90) {
  const points: string[] = [];
  for (let i = 0; i < 10; i++) {
    const radius = i % 2 === 0 ? outer : inner;
    const angle = ((rotation + i * 36) * Math.PI) / 180;
    points.push(`${(cx + radius * Math.cos(angle)).toFixed(2)} ${(cy + radius * Math.sin(angle)).toFixed(2)}`);
  }
  return `M${points.join(" L")} Z`;
}

/** Coração centrado em (cx, cy) com largura aproximada 2*s. */
export function heartPath(cx: number, cy: number, s: number) {
  return `M${cx} ${cy + s * 0.9} C ${cx - s * 1.4} ${cy - s * 0.1} ${cx - s * 0.9} ${cy - s * 1.15} ${cx} ${cy - s * 0.45} C ${cx + s * 0.9} ${cy - s * 1.15} ${cx + s * 1.4} ${cy - s * 0.1} ${cx} ${cy + s * 0.9} Z`;
}

/** Polígono regular (triângulo, hexágono...) centrado em (cx, cy). */
export function polygonPath(cx: number, cy: number, r: number, sides: number, rotation = -90) {
  const points = Array.from({ length: sides }, (_, i) => {
    const angle = ((rotation + (360 / sides) * i) * Math.PI) / 180;
    return `${(cx + r * Math.cos(angle)).toFixed(2)} ${(cy + r * Math.sin(angle)).toFixed(2)}`;
  });
  return `M${points.join(" L")} Z`;
}

import { Circle, Ellipse, G, Line, Path, Rect, Svg } from "@react-pdf/renderer";
import type { Drawing, V } from "@/art/vector";

export type Tinta = "colorida" | "economica";
const CONTORNO = "#263449";

function luminancia(hex?: string) {
  if (!hex || !hex.startsWith("#") || hex.length !== 7) return 1;
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * Versão econômica: sem preenchimentos coloridos, só contornos escuros.
 * Detalhes escuros (olhos, bocas) continuam, e a figura vira desenho para colorir.
 */
function economizar(shape: V): V | null {
  if (shape.t === "g") return { ...shape, children: shape.children.map(economizar).filter((s): s is V => s !== null) };
  if (shape.op !== undefined && shape.op < 1) return null;
  const escuro = luminancia(shape.fill) < 0.3 && shape.fill !== "none" && shape.fill !== undefined;
  if (escuro) return { ...shape, stroke: shape.stroke ? CONTORNO : undefined };
  const temPreenchimento = shape.fill && shape.fill !== "none";
  return {
    ...shape,
    fill: temPreenchimento ? "#FFFFFF" : "none",
    stroke: CONTORNO,
    sw: Math.max(1.6, Math.min(shape.sw ?? 1.8, 3.5)),
  };
}

function pintura(s: Exclude<V, { t: "g" }>) {
  return {
    fill: s.fill ?? "none",
    stroke: s.stroke ?? "none",
    strokeWidth: s.sw ?? 0,
    opacity: s.op ?? 1,
    strokeLinecap: s.cap ?? "butt",
    strokeLinejoin: s.join ?? "miter",
  } as const;
}

function Forma({ s }: { s: V }) {
  switch (s.t) {
    case "g": return <G transform={s.transform}>{s.children.map((c, i) => <Forma key={i} s={c} />)}</G>;
    case "path": return <Path d={s.d} {...pintura(s)} />;
    case "circle": return <Circle cx={s.cx} cy={s.cy} r={s.r} {...pintura(s)} />;
    case "ellipse": return <Ellipse cx={s.cx} cy={s.cy} rx={s.rx} ry={s.ry} {...pintura(s)} />;
    case "rect": return <Rect x={s.x} y={s.y} width={s.w} height={s.h} rx={s.rx} ry={s.rx} {...pintura(s)} />;
    case "line": return <Line x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} {...pintura(s)} />;
  }
}

export function VetorPdf({ desenho, largura, tinta = "colorida", altura }: { desenho: Drawing; largura: number; tinta?: Tinta; altura?: number }) {
  const [, , w, h] = desenho.viewBox.split(" ").map(Number);
  const formas = tinta === "economica" ? desenho.shapes.map(economizar).filter((s): s is V => s !== null) : desenho.shapes;
  return (
    <Svg viewBox={desenho.viewBox} width={largura} height={altura ?? (largura * h) / w}>
      {formas.map((s, i) => <Forma key={i} s={s} />)}
    </Svg>
  );
}

/** Desenho posicionado dentro de outro SVG (por exemplo, personagens no labirinto). */
export function GrupoVetor({ desenho, x, y, tamanho, tinta = "colorida" }: { desenho: Drawing; x: number; y: number; tamanho: number; tinta?: Tinta }) {
  const [vx, vy, w, h] = desenho.viewBox.split(" ").map(Number);
  const escala = tamanho / Math.max(w, h);
  const formas = tinta === "economica" ? desenho.shapes.map(economizar).filter((s): s is V => s !== null) : desenho.shapes;
  return (
    <G transform={`translate(${x - vx * escala} ${y - vy * escala}) scale(${escala})`}>
      {formas.map((s, i) => <Forma key={i} s={s} />)}
    </G>
  );
}

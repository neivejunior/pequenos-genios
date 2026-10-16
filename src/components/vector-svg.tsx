import type { SVGProps } from "react";
import type { Drawing, V } from "@/art/vector";

function paint(shape: Exclude<V, { t: "g" }>) {
  return {
    fill: shape.fill ?? "none",
    stroke: shape.stroke,
    strokeWidth: shape.sw,
    opacity: shape.op,
    strokeLinecap: shape.cap,
    strokeLinejoin: shape.join,
  };
}

function Shape({ shape }: { shape: V }) {
  switch (shape.t) {
    case "g":
      return (
        <g transform={shape.transform} className={shape.className}>
          {shape.children.map((child, i) => <Shape key={i} shape={child} />)}
        </g>
      );
    case "path": return <path d={shape.d} {...paint(shape)} />;
    case "circle": return <circle cx={shape.cx} cy={shape.cy} r={shape.r} {...paint(shape)} />;
    case "ellipse": return <ellipse cx={shape.cx} cy={shape.cy} rx={shape.rx} ry={shape.ry} {...paint(shape)} />;
    case "rect": return <rect x={shape.x} y={shape.y} width={shape.w} height={shape.h} rx={shape.rx} {...paint(shape)} />;
    case "line": return <line x1={shape.x1} y1={shape.y1} x2={shape.x2} y2={shape.y2} {...paint(shape)} />;
  }
}

type Props = Omit<SVGProps<SVGSVGElement>, "viewBox"> & { drawing: Drawing; title?: string };

/** Desenha um vetor do app. Com `title`, vira imagem acessível; sem, é decorativo. */
export function VectorSvg({ drawing, title, ...rest }: Props) {
  return (
    <svg
      viewBox={drawing.viewBox}
      xmlns="http://www.w3.org/2000/svg"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
      {...rest}
    >
      {drawing.shapes.map((shape, i) => <Shape key={i} shape={shape} />)}
    </svg>
  );
}

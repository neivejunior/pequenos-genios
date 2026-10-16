import { figura, figuraNome, type FiguraRef } from "@/art/figuras";
import { cn } from "@/lib/utils";
import { VectorSvg } from "./vector-svg";

export function Figura({ refFigura, className, decorativa = false }: { refFigura: FiguraRef; className?: string; decorativa?: boolean }) {
  return <VectorSvg drawing={figura(refFigura)} title={decorativa ? undefined : figuraNome(refFigura)} className={cn("h-auto w-full", className)} />;
}

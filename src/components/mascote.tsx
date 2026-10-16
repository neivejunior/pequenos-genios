import { genioAlt, genioDrawing, type GenioExpressao } from "@/art/genio";
import { cn } from "@/lib/utils";
import { VectorSvg } from "./vector-svg";

type Props = {
  expressao?: GenioExpressao;
  className?: string;
  /** Decorativo quando o texto ao lado já diz o que o Gênio está fazendo. */
  decorativo?: boolean;
  flutuando?: boolean;
};

export function Mascote({ expressao = "feliz", className, decorativo = false, flutuando = false }: Props) {
  return (
    <VectorSvg
      drawing={genioDrawing(expressao)}
      title={decorativo ? undefined : genioAlt(expressao)}
      className={cn("h-auto w-32 shrink-0 overflow-visible", flutuando && "animate-flutua", className)}
    />
  );
}

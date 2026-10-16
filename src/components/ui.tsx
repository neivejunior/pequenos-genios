import Link from "next/link";
import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variante = "primario" | "secundario" | "suave" | "perigo";
type Tamanho = "md" | "lg";

const VARIANTES: Record<Variante, string> = {
  primario: "bg-azul-botao text-white [--sombra-peca:#1f5aa3]",
  secundario: "bg-papel text-tinta border-2 border-linha [--sombra-peca:#eadfcd]",
  suave: "bg-azul-claro text-azul-forte [--sombra-peca:#c4dcf7]",
  perigo: "bg-coral-claro text-coral-forte [--sombra-peca:#f5c6c0]",
};

const TAMANHOS: Record<Tamanho, string> = {
  md: "min-h-12 px-5 text-base",
  lg: "min-h-14 px-7 text-lg",
};

export function estiloBotao(variante: Variante = "primario", tamanho: Tamanho = "md", className?: string) {
  return cn(
    "botao-peca inline-flex items-center justify-center gap-2 rounded-full font-bold select-none",
    "disabled:cursor-not-allowed disabled:opacity-60",
    VARIANTES[variante], TAMANHOS[tamanho], className,
  );
}

type BotaoProps = ComponentProps<"button"> & { variante?: Variante; tamanho?: Tamanho };
export function Botao({ variante, tamanho, className, type = "button", ...rest }: BotaoProps) {
  return <button type={type} className={estiloBotao(variante, tamanho, className)} {...rest} />;
}

type BotaoLinkProps = ComponentProps<typeof Link> & { variante?: Variante; tamanho?: Tamanho };
export function BotaoLink({ variante, tamanho, className, ...rest }: BotaoLinkProps) {
  return <Link className={estiloBotao(variante, tamanho, className)} {...rest} />;
}

export function Cartao({ className, children, style }: { className?: string; children: ReactNode; style?: CSSProperties }) {
  return <div className={cn("rounded-cartao bg-papel p-5 shadow-cartao", className)} style={style}>{children}</div>;
}

export function BarraProgresso({ valor, total, cor = "#4A90E2", rotulo }: { valor: number; total: number; cor?: string; rotulo: string }) {
  const pct = total ? Math.round((valor / total) * 100) : 0;
  return (
    <div role="progressbar" aria-label={rotulo} aria-valuemin={0} aria-valuemax={total} aria-valuenow={valor} className="h-4 w-full overflow-hidden rounded-full bg-black/[0.06]">
      <div className="h-full rounded-full transition-[width] duration-700 ease-out" style={{ width: `${pct}%`, background: cor }} />
    </div>
  );
}

export function Etiqueta({ children, cor, fundo }: { children: ReactNode; cor?: string; fundo?: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm font-bold" style={{ color: cor ?? "#263449", background: fundo ?? "rgb(38 52 73 / 0.06)" }}>
      {children}
    </span>
  );
}

export function TituloPagina({ titulo, subtitulo, children }: { titulo: string; subtitulo?: string; children?: ReactNode }) {
  return (
    <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-3xl text-tinta sm:text-4xl">{titulo}</h1>
        {subtitulo && <p className="mt-1 max-w-prose text-tinta-suave">{subtitulo}</p>}
      </div>
      {children}
    </header>
  );
}

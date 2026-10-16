import { Figura } from "@/components/figura";
import { Mascote } from "@/components/mascote";
import type { Universo } from "@/content/universos";
import { cn } from "@/lib/utils";

/**
 * Ilustração do universo: imagem configurada no admin (https) ou a composição padrão
 * com o Gênio e as figuras do universo, desenhadas em SVG.
 */
export function IlustracaoUniverso({ universo, imagem, nome, className, grande = false }: {
  universo: Universo; imagem?: string | null; nome: string; className?: string; grande?: boolean;
}) {
  if (imagem?.startsWith("https://")) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- imagem externa escolhida no admin, sem otimização
      <img src={imagem} alt={`Ilustração do universo ${nome}`} className={cn("aspect-[16/10] w-full rounded-bolha object-cover", className)} />
    );
  }
  return (
    <div className={cn("relative flex aspect-[16/10] w-full items-end justify-center overflow-hidden rounded-bolha", className)} style={{ background: universo.cor.claro }} aria-hidden>
      <span className="absolute -top-10 -right-8 size-40 rounded-full" style={{ background: universo.cor.base, opacity: 0.5 }} />
      <span className="absolute -bottom-16 -left-10 size-44 rounded-full" style={{ background: universo.cor.base, opacity: 0.3 }} />
      <span className={cn("absolute top-[12%] left-[8%]", grande ? "w-24" : "w-14")}><Figura refFigura={universo.figuras[0]} decorativa /></span>
      <span className={cn("absolute top-[8%] right-[10%]", grande ? "w-20" : "w-12")}><Figura refFigura={universo.figuras[1]} decorativa /></span>
      <span className={cn("absolute right-[22%] bottom-[10%]", grande ? "w-20" : "w-12")}><Figura refFigura={universo.figuras[2]} decorativa /></span>
      <Mascote expressao={universo.mascote} className={cn("relative", grande ? "w-48" : "w-28")} decorativo />
    </div>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const ICONES: Record<string, React.ReactNode> = {
  inicio: <path d="M4 11.5 12 4l8 7.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z" />,
  atividades: <path d="M10 3h4v3a2 2 0 1 0 4 0V3h3v7h-3a2 2 0 1 0 0 4h3v7h-7v-3a2 2 0 1 0-4 0v3H3v-7h3a2 2 0 1 0 0-4H3V3z" />,
  jornada: <path d="M6 21V4m0 0h11l-2.5 4L17 12H6" />,
  universos: <><circle cx="12" cy="12" r="5" /><path d="M2.5 14.5c2-1.6 6.3-3.6 10.6-4.6S20.6 8.7 21.5 9.5" /><path d="M18 4.5l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6z" /></>,
  biblioteca: <path d="M5 4h5a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H5zM19 4h-5a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h5z" />,
  perfil: <><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></>,
};

export const ITENS_NAV = [
  { href: "/inicio", nome: "Início", icone: "inicio" },
  { href: "/atividades", nome: "Atividades", icone: "atividades" },
  { href: "/jornada", nome: "Jornada", icone: "jornada" },
  { href: "/universos", nome: "Universos", icone: "universos" },
  { href: "/biblioteca", nome: "Biblioteca", icone: "biblioteca" },
  { href: "/perfil", nome: "Perfil", icone: "perfil" },
] as const;

function ativo(pathname: string, href: string) {
  if (href === "/atividades") return pathname.startsWith("/atividades") || pathname.startsWith("/mundos");
  if (href === "/biblioteca") return pathname.startsWith("/biblioteca") || pathname.startsWith("/historias");
  return pathname === href || pathname.startsWith(`${href}/`);
}

function Icone({ nome, cheio }: { nome: string; cheio: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="size-6" fill={cheio ? "currentColor" : "none"} fillOpacity={cheio ? 0.18 : 0} stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {ICONES[nome]}
    </svg>
  );
}

/** Barra inferior no celular; coluna lateral a partir do tablet. */
export function Navegacao() {
  const pathname = usePathname();
  return (
    <nav aria-label="Navegação principal" className="fixed inset-x-0 bottom-0 z-30 border-t border-linha bg-papel/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:inset-y-0 md:right-auto md:left-0 md:w-56 md:border-t-0 md:border-r md:pb-0">
      <Link href="/inicio" className="hidden items-center gap-2 px-5 pt-6 pb-4 md:flex">
        <span className="titulo text-xl leading-tight text-azul-forte">Pequenos<br />Gênios</span>
      </Link>
      <ul className="grid grid-cols-6 md:flex md:flex-col md:gap-1 md:px-3">
        {ITENS_NAV.map((item) => {
          const marcado = ativo(pathname, item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={marcado ? "page" : undefined}
                className={cn(
                  "flex min-h-16 flex-col items-center justify-center gap-0.5 px-0.5 text-[0.68rem] leading-tight font-bold sm:text-xs md:min-h-12 md:flex-row md:justify-start md:gap-3 md:rounded-peca md:px-4 md:text-base",
                  marcado ? "text-azul-forte md:bg-azul-claro" : "text-tinta-suave hover:text-tinta",
                )}
              >
                <Icone nome={item.icone} cheio={marcado} />
                <span className="text-center">{item.nome}</span>
                {marcado && <span className="mt-0.5 h-1 w-6 rounded-full bg-azul md:hidden" aria-hidden />}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

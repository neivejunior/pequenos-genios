import Link from "next/link";
import type { FiguraRef } from "@/art/figuras";
import { quantidadeDeAtividades, type Caderno } from "@/content/cadernos";
import { MUNDO_POR_SLUG } from "@/content/mundos";
import { TRILHA_FAIXA, type Atividade, type Formato, type Mundo } from "@/content/tipos";
import { cn } from "@/lib/utils";
import { Figura } from "./figura";
import { Mascote } from "./mascote";

export const FORMATO_NOME: Record<Formato, string> = { tela: "Na tela", brincadeira: "Brincadeira", imprimivel: "Para imprimir" };

export function iconeDaAtividade(a: Atividade): FiguraRef {
  const j = a.jogo;
  if (j?.tipo === "memoria" || j?.tipo === "sumiu") return j.figuras[0];
  if (j?.tipo === "escolha") return j.rodadas[0].modelo ?? j.rodadas[0].opcoes[j.rodadas[0].certa];
  if (j?.tipo === "sequencia") return j.rodadas[0].itens.at(-1)!;
  if (j?.tipo === "classificar") return j.itens[0].figura;
  if (j?.tipo === "padrao") return j.rodadas[0].sequencia[0];
  if (j?.tipo === "labirinto") return j.personagem;
  if (j?.tipo === "cores") return "cor:vermelho";
  if (j?.tipo === "emocoes") return `emocao:${j.opcoes[0]}`;
  if (j?.tipo === "respiracao") return j.imagem === "flor" ? "flor" : "balao";
  if (j?.tipo === "associar") return j.pares[0][0];
  if (j?.tipo === "quebracabeca") return j.figuras[0];
  if (j?.tipo === "historia") return j.paginas[0].figuras[0];
  if (j?.tipo === "flashcards") return j.cartas[0].figura;
  if (j?.tipo === "ouvir") return j.rodadas[0].opcoes[j.rodadas[0].certa];
  return MUNDO_POR_SLUG[a.mundo].icone;
}

export function CartaoAtividade({ atividade, destaque, concluida }: { atividade: Atividade; destaque?: boolean; concluida?: boolean }) {
  const mundo = MUNDO_POR_SLUG[atividade.mundo];
  return (
    <Link
      href={`/atividades/${atividade.slug}`}
      className={cn("group flex h-full gap-4 rounded-cartao bg-papel p-4 shadow-cartao transition-transform hover:-translate-y-0.5 active:scale-[0.99]", destaque && "p-5")}
    >
      <span className="grid size-20 shrink-0 place-items-center rounded-peca p-2" style={{ background: mundo.cor.claro }}>
        <Figura refFigura={iconeDaAtividade(atividade)} decorativa className="transition-transform group-hover:scale-110" />
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="text-sm font-bold" style={{ color: mundo.cor.forte }}>{mundo.curto}</span>
        <span className="titulo text-lg leading-snug">{atividade.titulo}</span>
        <span className="mt-auto flex flex-wrap gap-x-3 gap-y-1 pt-1 text-sm text-tinta-suave">
          <span>{atividade.minutos} min</span>
          <span>{atividade.idadeMin === atividade.idadeMax ? `${atividade.idadeMin} anos` : `${atividade.idadeMin} a ${atividade.idadeMax} anos`}</span>
          <span>{atividade.formatos.map((f) => FORMATO_NOME[f]).join(" + ")}</span>
          {concluida && <span className="font-bold text-verde-forte">Já brincamos</span>}
        </span>
      </span>
    </Link>
  );
}

export function CartaoMundo({ mundo, feitas, total }: { mundo: Mundo; feitas?: number; total?: number }) {
  return (
    <Link
      href={`/mundos/${mundo.slug}`}
      className="group relative flex min-h-36 flex-col justify-end overflow-hidden rounded-bolha p-4 transition-transform hover:-translate-y-1 active:scale-[0.98]"
      style={{ background: mundo.cor.claro }}
    >
      <span className="absolute -top-4 -right-4 size-28 rounded-full opacity-60" style={{ background: mundo.cor.base }} aria-hidden />
      <span className="absolute top-3 right-3 w-16 transition-transform group-hover:rotate-6 group-hover:scale-110">
        <Figura refFigura={mundo.icone} decorativa />
      </span>
      <span className="titulo relative pr-16 text-xl leading-tight" style={{ color: mundo.cor.forte }}>{mundo.nome}</span>
      <span className="relative mt-1 pr-20 text-sm text-tinta-suave">{mundo.convite}</span>
      {total ? <span className="relative mt-2 text-sm font-bold" style={{ color: mundo.cor.forte }}>{feitas} de {total} exploradas</span> : null}
    </Link>
  );
}

/** Capa do caderno desenhada na tela, igual à primeira página do PDF. */
export function CapaCaderno({ caderno, className }: { caderno: Caderno; className?: string }) {
  const mundo = caderno.mundo ? MUNDO_POR_SLUG[caderno.mundo] : null;
  const cor = caderno.universo?.cor ?? mundo?.cor ?? { base: "#4A90E2", forte: "#1F63B4", claro: "#E3EFFC" };
  return (
    <div className={cn("relative flex aspect-[210/297] flex-col overflow-hidden rounded-peca p-3 shadow-cartao", className)} style={{ background: cor.claro }} aria-hidden>
      <span className="absolute -right-6 -bottom-8 size-28 rounded-full" style={{ background: cor.base, opacity: 0.55 }} />
      <span className="text-[0.65rem] font-bold" style={{ color: cor.forte }}>Pequenos Gênios</span>
      <span className="titulo mt-1 text-base leading-tight [overflow-wrap:anywhere] [hyphens:auto]" lang="pt-BR" style={{ color: cor.forte }}>{caderno.titulo}</span>
      <Mascote expressao={caderno.tipo === "bonus" ? "lendo" : caderno.mundo === "emocoes" ? "empatia" : "lupa"} decorativo className="relative mt-auto w-3/4 self-center" />
    </div>
  );
}

export function CartaoCaderno({ caderno }: { caderno: Caderno }) {
  const faixa = caderno.trilha === "todas" ? "Para a família" : TRILHA_FAIXA[caderno.trilha];
  return (
    <Link href={`/biblioteca/${caderno.slug}`} className="group flex gap-4 rounded-cartao bg-papel p-4 shadow-cartao transition-transform hover:-translate-y-0.5">
      <CapaCaderno caderno={caderno} className="w-24 shrink-0 transition-transform group-hover:-rotate-2" />
      <span className="flex min-w-0 flex-col">
        <span className="text-sm font-bold text-tinta-suave">{faixa}</span>
        <span className="titulo text-lg leading-snug">{caderno.titulo}</span>
        <span className="mt-1 line-clamp-3 text-sm text-tinta-suave">{caderno.descricao}</span>
        <span className="mt-auto pt-2 text-sm font-bold text-azul-forte">
          {caderno.tipo === "bonus" ? "Bônus em PDF" : `${quantidadeDeAtividades(caderno)} atividades em PDF`}
        </span>
      </span>
    </Link>
  );
}

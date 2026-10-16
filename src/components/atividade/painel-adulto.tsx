import type { Atividade } from "@/content/tipos";

function Bloco({ titulo, itens, numerado }: { titulo: string; itens: string[]; numerado?: boolean }) {
  if (!itens.length) return null;
  const Lista = numerado ? "ol" : "ul";
  return (
    <section>
      <h3 className="mb-2 text-lg">{titulo}</h3>
      <Lista className={numerado ? "list-decimal space-y-2 pl-6" : "list-disc space-y-1.5 pl-6"}>
        {itens.map((t) => <li key={t}>{t}</li>)}
      </Lista>
    </section>
  );
}

/** Orientações completas para o responsável conduzir a atividade. */
export function PainelAdulto({ atividade, idade, comPassos = true }: { atividade: Atividade; idade: number; comPassos?: boolean }) {
  const dicaIdade = atividade.porIdade?.[idade as keyof NonNullable<Atividade["porIdade"]>];
  return (
    <div className="space-y-5">
      <p><strong>Objetivo:</strong> {atividade.objetivo}</p>
      {dicaIdade && <p className="rounded-peca bg-amarelo-claro p-3"><strong>Para {idade} anos:</strong> {dicaIdade}</p>}
      {comPassos && <Bloco titulo="Passo a passo" itens={atividade.passos} numerado />}
      <Bloco titulo="Materiais" itens={atividade.materiais.length ? atividade.materiais : ["Nenhum material especial."]} />
      <Bloco titulo="Para adaptar" itens={atividade.adaptacoes} />
      <Bloco titulo="Perguntas para conversar" itens={atividade.perguntas} />
      <Bloco titulo="Cuidados" itens={[...atividade.seguranca, "Fique por perto durante toda a atividade."]} />
    </div>
  );
}

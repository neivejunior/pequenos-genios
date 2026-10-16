"use client";

import { OBJETIVOS } from "@/content/mundos";
import { IDADES, TRILHA_NOME, trilhaDaIdade } from "@/content/tipos";
import { cn } from "@/lib/utils";
import { Figura } from "./figura";

export const CORES_IDADE: Record<number, { base: string; claro: string; forte: string; figura: string }> = {
  2: { base: "#4A90E2", claro: "#E3EFFC", forte: "#1F63B4", figura: "passaro" },
  3: { base: "#FFD166", claro: "#FFF3D1", forte: "#8A5A00", figura: "coelho" },
  4: { base: "#A78BFA", claro: "#EFE9FF", forte: "#6A46D8", figura: "gato" },
  5: { base: "#FF8C82", claro: "#FFE8E5", forte: "#B83D33", figura: "urso" },
  6: { base: "#7BCFA6", claro: "#E2F6EC", forte: "#1D7A52", figura: "sapo" },
  7: { base: "#3CC6C1", claro: "#DDF6F5", forte: "#137A77", figura: "peixe" },
};

export function SeletorIdade({ valor, onChange }: { valor: number | null; onChange: (idade: number) => void }) {
  return (
    <fieldset>
      <legend className="sr-only">Idade da criança</legend>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {IDADES.map((idade) => {
          const c = CORES_IDADE[idade];
          const marcado = valor === idade;
          return (
            <label
              key={idade}
              className={cn(
                "relative flex cursor-pointer flex-col items-center rounded-cartao border-[3px] p-3 transition-transform has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-azul-forte",
                marcado ? "scale-[1.03] shadow-flutua" : "border-transparent hover:-translate-y-0.5",
              )}
              style={{ background: c.claro, borderColor: marcado ? c.base : "transparent" }}
            >
              <input type="radio" name="age" value={idade} checked={marcado} onChange={() => onChange(idade)} className="sr-only" />
              <Figura refFigura={c.figura} decorativa className="w-16 sm:w-20" />
              <span className="titulo text-5xl leading-none" style={{ color: c.forte }}>{idade}</span>
              <span className="mt-1 font-bold" style={{ color: c.forte }}>anos</span>
              {marcado && (
                <span className="absolute top-2 right-2 grid size-7 place-items-center rounded-full text-white animate-pulo" style={{ background: c.forte }} aria-hidden>
                  ✓
                </span>
              )}
            </label>
          );
        })}
      </div>
      {valor && (
        <p className="mt-4 rounded-peca bg-papel p-3 text-center font-semibold" role="status">
          Trilha <strong>{TRILHA_NOME[trilhaDaIdade(valor)]}</strong>, com atividades escolhidas para {valor} anos.
        </p>
      )}
    </fieldset>
  );
}

export function SeletorObjetivos({ valor, onChange }: { valor: string[]; onChange: (v: string[]) => void }) {
  const todos = OBJETIVOS.map((o) => o.id);
  const todasMarcadas = todos.every((id) => valor.includes(id));
  const alternar = (id: string) => onChange(valor.includes(id) ? valor.filter((v) => v !== id) : [...valor, id]);
  const opcao = (id: string, nome: string, marcado: boolean, onToggle: () => void) => (
    <label
      key={id}
      className={cn(
        "flex min-h-14 cursor-pointer items-center gap-3 rounded-peca border-2 px-4 py-3 font-semibold has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-azul-forte",
        marcado ? "border-azul bg-azul-claro text-azul-forte" : "border-linha bg-papel",
      )}
    >
      <input type="checkbox" checked={marcado} onChange={onToggle} className="size-5 accent-azul" />
      {nome}
    </label>
  );
  return (
    <fieldset>
      <legend className="sr-only">Habilidades para estimular</legend>
      {valor.map((v) => <input key={v} type="hidden" name="goals" value={v} />)}
      <div className="grid gap-2 sm:grid-cols-2">
        {OBJETIVOS.map((o) => opcao(o.id, o.nome, valor.includes(o.id), () => alternar(o.id)))}
        {opcao("todas", "Quero explorar todas", todasMarcadas, () => onChange(todasMarcadas ? [] : todos))}
      </div>
    </fieldset>
  );
}

const TEMPOS = [
  { id: "5", nome: "5 minutos", detalhe: "Brincadeiras rapidinhas" },
  { id: "10", nome: "10 minutos", detalhe: "Um bom tempo para explorar" },
  { id: "15", nome: "15 minutos", detalhe: "Atividades com mais etapas" },
  { id: "livre", nome: "Prefiro escolher a cada dia", detalhe: "Sem tempo definido" },
];

export function SeletorTempo({ valor, onChange }: { valor: string; onChange: (v: string) => void }) {
  return (
    <fieldset className="grid gap-2 sm:grid-cols-2">
      <legend className="sr-only">Tempo para brincar</legend>
      {TEMPOS.map((t) => (
        <label
          key={t.id}
          className={cn(
            "flex min-h-16 cursor-pointer flex-col justify-center rounded-peca border-2 px-4 py-3 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-azul-forte",
            valor === t.id ? "border-azul bg-azul-claro" : "border-linha bg-papel",
          )}
        >
          <input type="radio" name="timePreference" value={t.id} checked={valor === t.id} onChange={() => onChange(t.id)} className="sr-only" />
          <span className="text-lg font-bold">{t.nome}</span>
          <span className="text-sm text-tinta-suave">{t.detalhe}</span>
        </label>
      ))}
    </fieldset>
  );
}

export function CampoApelido({ valor, onChange, erro }: { valor: string; onChange: (v: string) => void; erro?: string }) {
  return (
    <div>
      <label htmlFor="nickname" className="mb-2 block font-bold">Nome ou apelido</label>
      <input
        id="nickname" name="nickname" value={valor} onChange={(e) => onChange(e.target.value)} maxLength={30} autoComplete="off"
        placeholder="Ex.: Maria, Pedrinho, Bia"
        aria-invalid={Boolean(erro)} aria-describedby="nickname-dica"
        className="min-h-14 w-full rounded-peca border-2 border-linha bg-papel px-4 text-xl outline-none focus:border-azul"
      />
      <p id="nickname-dica" className={cn("mt-2 text-sm", erro ? "font-semibold text-coral-forte" : "text-tinta-suave")}>
        {erro ?? "Só o primeiro nome ou um apelido. Não precisa de sobrenome nem foto."}
      </p>
    </div>
  );
}

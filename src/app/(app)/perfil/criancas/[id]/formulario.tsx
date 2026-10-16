"use client";

import { useActionState, useState } from "react";
import { editarPerfil, excluirPerfil, type EstadoPerfil } from "@/app/acoes/familia";
import { CampoApelido, SeletorIdade, SeletorObjetivos, SeletorTempo } from "@/components/perfil-campos";
import { Botao } from "@/components/ui";

type Props = { id: string; nickname: string; age: number; goals: string[]; timePreference: string };

export function FormularioCrianca(p: Props) {
  const [nome, setNome] = useState(p.nickname);
  const [idade, setIdade] = useState<number | null>(p.age);
  const [objetivos, setObjetivos] = useState(p.goals);
  const [tempo, setTempo] = useState(p.timePreference);
  const [confirmar, setConfirmar] = useState(false);
  const [estado, enviar, enviando] = useActionState<EstadoPerfil, FormData>(editarPerfil, { tipo: "inicial" });

  return (
    <div className="space-y-8">
      <form action={enviar} className="space-y-8">
        <input type="hidden" name="id" value={p.id} />
        <CampoApelido valor={nome} onChange={setNome} erro={estado.tipo === "erro" && estado.campo === "nickname" ? estado.mensagem : undefined} />
        <section><h2 className="mb-3 text-xl">Idade</h2><SeletorIdade valor={idade} onChange={setIdade} /></section>
        <section><h2 className="mb-3 text-xl">Habilidades para estimular</h2><SeletorObjetivos valor={objetivos} onChange={setObjetivos} /></section>
        <section><h2 className="mb-3 text-xl">Tempo para brincar</h2><SeletorTempo valor={tempo} onChange={setTempo} /></section>
        {estado.tipo === "erro" && estado.campo !== "nickname" && <p role="alert" className="font-bold text-coral-forte">{estado.mensagem}</p>}
        {estado.tipo === "ok" && <p role="status" className="rounded-peca bg-verde-claro p-3 font-bold text-verde-forte">Alterações salvas. As sugestões já foram atualizadas.</p>}
        <Botao type="submit" tamanho="lg" disabled={enviando || !nome.trim() || !idade}>{enviando ? "Salvando..." : "Salvar alterações"}</Botao>
      </form>

      <section className="rounded-cartao border-2 border-coral-claro bg-papel p-5">
        <h2 className="text-xl">Excluir perfil</h2>
        <p className="mt-1 text-tinta-suave">Apaga o perfil de {p.nickname} e todo o histórico, favoritos e jornada dele. Não dá para desfazer.</p>
        {!confirmar ? (
          <Botao variante="perigo" className="mt-3" onClick={() => setConfirmar(true)}>Excluir perfil</Botao>
        ) : (
          <form action={excluirPerfil} className="mt-3 flex flex-wrap gap-3">
            <input type="hidden" name="id" value={p.id} />
            <Botao type="submit" variante="perigo">Sim, excluir {p.nickname}</Botao>
            <Botao variante="secundario" onClick={() => setConfirmar(false)}>Cancelar</Botao>
          </form>
        )}
      </section>
    </div>
  );
}

"use client";

import { useActionState, useState } from "react";
import type { GenioExpressao } from "@/art/genio";
import { criarPerfil, type EstadoPerfil } from "@/app/acoes/familia";
import { Mascote } from "@/components/mascote";
import { CampoApelido, SeletorIdade, SeletorObjetivos, SeletorTempo } from "@/components/perfil-campos";
import { Botao, BotaoLink } from "@/components/ui";

type Passo = { titulo: string; subtitulo?: string; expressao: GenioExpressao };

const PASSOS: Passo[] = [
  { titulo: "Bem-vindo ao mundo dos Pequenos Gênios!", subtitulo: "Uma jornada de descobertas, brincadeiras e aprendizagem começa aqui.", expressao: "boas-vindas" },
  { titulo: "Qual é o nome do seu pequeno explorador?", expressao: "curioso" },
  { titulo: "Quantos anos tem seu pequeno gênio?", subtitulo: "Assim escolhemos as atividades certas para a idade.", expressao: "pensando" },
  { titulo: "Quais habilidades você gostaria de estimular?", subtitulo: "Escolha quantas quiser. Isso só organiza as sugestões, não é um teste.", expressao: "lupa" },
  { titulo: "Quanto tempo vocês gostariam de reservar para brincar e aprender?", subtitulo: "É só uma preferência. Dá para mudar quando quiser.", expressao: "lendo" },
];

export function Assistente({ primeira }: { primeira: boolean }) {
  const [passo, setPasso] = useState(primeira ? 0 : 1);
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState<number | null>(null);
  const [objetivos, setObjetivos] = useState<string[]>([]);
  const [tempo, setTempo] = useState("livre");
  const [erroNome, setErroNome] = useState<string>();
  const [estado, enviar, enviando] = useActionState<EstadoPerfil, FormData>(criarPerfil, { tipo: "inicial" });

  if (estado.tipo === "ok") {
    return (
      <section className="animate-surge text-center">
        <Mascote expressao="comemorando" className="mx-auto w-48" decorativo />
        <h1 className="mt-4 text-3xl sm:text-4xl">Prontinho! Preparamos um mundo de descobertas para vocês.</h1>
        <p className="mt-3 text-lg text-tinta-suave">{nome.trim()} já tem atividades escolhidas para {idade} anos.</p>
        <BotaoLink href="/inicio" tamanho="lg" className="mt-8 w-full sm:w-auto">Entrar no Pequenos Gênios</BotaoLink>
      </section>
    );
  }

  const atual = PASSOS[passo];
  const primeiroPasso = primeira ? 0 : 1;
  const avancar = () => {
    if (passo === 1 && !nome.trim()) {
      setErroNome("Digite um nome ou apelido para continuar.");
      return;
    }
    setErroNome(undefined);
    setPasso((p) => p + 1);
  };

  return (
    <form
      action={enviar}
      className="flex min-h-[70dvh] flex-col"
      onKeyDown={(e) => {
        // Enter avança o passo em vez de enviar o formulário antes da hora.
        if (e.key === "Enter" && passo < 4 && (e.target as HTMLElement).tagName === "INPUT") {
          e.preventDefault();
          if (passo !== 2 || idade) avancar();
        }
      }}
    >
      <div className="mb-6 flex items-center gap-2" aria-hidden>
        {PASSOS.slice(primeiroPasso).map((_, i) => (
          <span key={i} className="h-2 flex-1 rounded-full transition-colors" style={{ background: i + primeiroPasso <= passo ? "#4A90E2" : "rgb(38 52 73 / 0.1)" }} />
        ))}
      </div>

      <div key={passo} className="flex-1 animate-surge">
        <div className={passo === 0 ? "text-center" : "flex items-center gap-4"}>
          <Mascote expressao={atual.expressao} className={passo === 0 ? "mx-auto w-52" : "w-20 sm:w-24"} decorativo />
          <div>
            <h1 className={passo === 0 ? "mt-4 text-3xl sm:text-4xl" : "text-2xl sm:text-3xl"}>{atual.titulo}</h1>
            {atual.subtitulo && <p className="mt-2 text-tinta-suave">{atual.subtitulo}</p>}
          </div>
        </div>

        <div className="mt-6">
          <div hidden={passo !== 1}><CampoApelido valor={nome} onChange={setNome} erro={erroNome} /></div>
          <div hidden={passo !== 2}><SeletorIdade valor={idade} onChange={setIdade} /></div>
          <div hidden={passo !== 3}><SeletorObjetivos valor={objetivos} onChange={setObjetivos} /></div>
          <div hidden={passo !== 4}><SeletorTempo valor={tempo} onChange={setTempo} /></div>
        </div>

        {estado.tipo === "erro" && (
          <p role="alert" className="mt-4 rounded-peca bg-coral-claro p-3 font-semibold text-coral-forte">{estado.mensagem}</p>
        )}
      </div>

      <div className="sticky bottom-0 mt-8 flex gap-3 bg-creme/90 py-4 backdrop-blur">
        {passo > primeiroPasso && (
          <Botao variante="secundario" tamanho="lg" onClick={() => setPasso((p) => p - 1)}>Voltar</Botao>
        )}
        {passo === 0 && <Botao tamanho="lg" className="flex-1" onClick={avancar}>Começar nossa aventura</Botao>}
        {passo > 0 && passo < 4 && (
          <Botao tamanho="lg" className="flex-1" onClick={avancar} disabled={passo === 2 && !idade}>Continuar</Botao>
        )}
        {passo === 4 && (
          <Botao type="submit" tamanho="lg" className="flex-1" disabled={enviando || !idade || !nome.trim()}>
            {enviando ? "Preparando..." : "Concluir"}
          </Botao>
        )}
      </div>
    </form>
  );
}

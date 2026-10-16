"use client";

import { useState } from "react";
import type { Jogo } from "@/content/tipos";
import { Figura } from "@/components/figura";
import { Botao } from "@/components/ui";
import { BotaoOuvir } from "../atividade/narracao";
import { BalaoGenio, BotaoFigura, FRASES, sortear, useFalaDoGenio, type PropsJogo } from "./comum";

type J = Extract<Jogo, { tipo: "historia" }>;

/** História ilustrada em páginas, com perguntas no caminho. */
export function JogoHistoria({ jogo, aoTerminar }: Pick<PropsJogo<J>, "jogo" | "aoTerminar">) {
  const [p, setP] = useState(0);
  const [resposta, setResposta] = useState<number | null>(null);
  const [errados, setErrados] = useState<number[]>([]);
  const { fala, dizer, limpar } = useFalaDoGenio();
  const pagina = jogo.paginas[p];
  const q = pagina.pergunta;
  const respondida = !q || resposta !== null;
  const ultima = p === jogo.paginas.length - 1;

  const responder = (k: number) => {
    if (!q || resposta !== null) return;
    if (q.certa === undefined || q.certa === k) {
      setResposta(k);
      dizer(q.certa === undefined ? "Que interessante! Por que você escolheu essa?" : sortear(FRASES.acerto), "comemorando");
    } else {
      setErrados([...errados, k]);
      dizer("Vamos lembrar da história? Pode ler de novo.", "pensando");
    }
  };

  const ir = (d: number) => { setP(p + d); setResposta(null); setErrados([]); limpar(); };

  return (
    <div className="space-y-5">
      <p className="text-sm font-bold text-tinta-suave">{jogo.titulo} · página {p + 1} de {jogo.paginas.length}</p>
      <div key={p} className="animate-surge rounded-bolha bg-papel p-5 shadow-cartao sm:p-7">
        <div className="mx-auto flex max-w-md justify-center gap-3">
          {pagina.figuras.map((f, k) => <span key={k} className="w-24 sm:w-32"><Figura refFigura={f} /></span>)}
        </div>
        <p className="mt-5 text-xl leading-relaxed sm:text-2xl">{pagina.texto}</p>
        <BotaoOuvir texto={pagina.texto} className="mt-3" />
      </div>

      {q && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-xl sm:text-2xl">{q.texto}</h2>
            <BotaoOuvir texto={q.texto} />
          </div>
          <div className="mx-auto grid max-w-lg grid-cols-3 gap-3">
            {q.opcoes.map((o, k) => (
              <BotaoFigura key={`${p}-${k}`} refFigura={o} onClick={() => responder(k)}
                estado={resposta === k ? "certo" : errados.includes(k) ? "errado" : resposta !== null ? "apagado" : "normal"} />
            ))}
          </div>
          <BalaoGenio fala={fala} padrao={q.certa === undefined ? "Aqui vale a sua opinião!" : "Toque na resposta."} />
        </div>
      )}

      <div className="flex gap-3">
        {p > 0 && <Botao variante="secundario" tamanho="lg" onClick={() => ir(-1)}>Voltar</Botao>}
        <Botao tamanho="lg" className="flex-1" disabled={!respondida} onClick={() => (ultima ? aoTerminar() : ir(1))}>
          {ultima ? "Fim da história" : "Virar a página"}
        </Botao>
      </div>
    </div>
  );
}

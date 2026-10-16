import type { Metadata } from "next";
import { z } from "zod";
import { revalidatePath } from "next/cache";
import { iconeDaAtividade } from "@/components/cartoes";
import { Mascote } from "@/components/mascote";
import { BarraProgresso, Botao } from "@/components/ui";
import { atividadeDoDia, JORNADA_NOME } from "@/content/jornada";
import { MUNDO_POR_SLUG } from "@/content/mundos";
import { TRILHA_NOME } from "@/content/tipos";
import { contextoPrincipal } from "@/server/contexto";
import { iniciarJornada, progressoDaJornada } from "@/server/familia";
import { requireUser } from "@/server/session";
import { Calendario, type DiaJornada } from "./calendario";

export const metadata: Metadata = { title: "Minha Jornada" };

async function comecar(form: FormData) {
  "use server";
  const user = await requireUser();
  const id = z.uuid().safeParse(form.get("id"));
  if (id.success) await iniciarJornada(user.id, id.data);
  revalidatePath("/jornada");
}

export default async function JornadaPage() {
  const { crianca } = await contextoPrincipal();
  const { trilha, dias: progresso } = await progressoDaJornada(crianca);

  const dias: DiaJornada[] = Array.from({ length: 30 }, (_, k) => {
    const { tema, atividade, adaptada } = atividadeDoDia(trilha, k + 1, crianca.age);
    const mundo = MUNDO_POR_SLUG[atividade.mundo];
    return {
      dia: k + 1, tema, slug: atividade.slug, titulo: atividade.titulo, mundo: mundo.nome, cor: mundo.cor,
      minutos: atividade.minutos, habilidade: atividade.habilidade, paraCrianca: atividade.paraCrianca, icone: iconeDaAtividade(atividade),
      caderno: atividade.caderno ?? null, semTela: !atividade.formatos.includes("tela"), adaptada, status: progresso.get(k + 1) ?? null,
    };
  });
  const feitos = dias.filter((d) => d.status === "concluido").length;
  const proximo = dias.find((d) => d.status === null)?.dia ?? 1;

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 rounded-bolha bg-papel p-6 shadow-cartao sm:flex-row sm:items-center">
        <Mascote expressao={feitos >= 30 ? "comemorando" : "apontando"} className="w-24" decorativo />
        <div className="flex-1">
          <h1 className="text-3xl sm:text-4xl">{JORNADA_NOME}</h1>
          <p className="mt-1 text-tinta-suave">
            Trilha {TRILHA_NOME[trilha]}, com sugestões para {crianca.age} anos. Abra qualquer dia, repita, pule e volte quando quiser.
          </p>
          <div className="mt-3 max-w-md"><BarraProgresso valor={feitos} total={30} rotulo="Dias concluídos" /></div>
          <p className="mt-1 text-sm font-bold">{feitos} de 30 dias concluídos</p>
        </div>
        {!crianca.journeyStartedAt && (
          <form action={comecar}>
            <input type="hidden" name="id" value={crianca.id} />
            <Botao type="submit" tamanho="lg">Iniciar a jornada</Botao>
          </form>
        )}
      </header>
      <Calendario key={crianca.id} dias={dias} childId={crianca.id} inicial={proximo} />
    </div>
  );
}

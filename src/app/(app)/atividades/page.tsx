import type { Metadata } from "next";
import Link from "next/link";
import { CartaoAtividade } from "@/components/cartoes";
import { Mascote } from "@/components/mascote";
import { BotaoLink, TituloPagina } from "@/components/ui";
import { ATIVIDADES, serveParaIdade } from "@/content/atividades";
import { MUNDOS } from "@/content/mundos";
import { trilhaDaIdade, type Formato, type MundoSlug, type Trilha } from "@/content/tipos";
import { cn } from "@/lib/utils";
import { contextoPrincipal } from "@/server/contexto";

export const metadata: Metadata = { title: "Atividades" };

const FAIXAS = [
  { id: "crianca", nome: "Para a idade dela" },
  { id: "exploradores", nome: "2 a 4 anos" },
  { id: "descobridores", nome: "5 a 7 anos" },
  { id: "todas", nome: "Todas as idades" },
];
const FORMATOS = [
  { id: "todos", nome: "Todos os formatos" },
  { id: "tela", nome: "Na tela" },
  { id: "brincadeira", nome: "Brincadeira" },
  { id: "imprimivel", nome: "Para imprimir" },
];

function Chip({ ativo, href, children }: { ativo: boolean; href: string; children: React.ReactNode }) {
  return (
    <Link href={href} scroll={false} aria-current={ativo ? "true" : undefined}
      className={cn("inline-flex min-h-11 items-center rounded-full px-4 font-bold", ativo ? "bg-tinta text-white" : "bg-papel text-tinta shadow-cartao hover:bg-azul-claro")}>
      {children}
    </Link>
  );
}

const normalizar = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export default async function AtividadesPage({ searchParams }: PageProps<"/atividades">) {
  const { crianca, historico } = await contextoPrincipal();
  const sp = await searchParams;
  const texto = typeof sp.q === "string" ? sp.q.slice(0, 60) : "";
  const faixa = typeof sp.faixa === "string" ? sp.faixa : "crianca";
  const mundo = typeof sp.mundo === "string" ? sp.mundo : "todos";
  const formato = typeof sp.formato === "string" ? sp.formato : "todos";
  const concluidas = new Set(historico.conclusoes.map((c) => c.slug));

  const lista = ATIVIDADES.filter((a) => {
    if (faixa === "crianca" && !serveParaIdade(a, crianca.age)) return false;
    if ((faixa === "exploradores" || faixa === "descobridores") && a.trilha !== (faixa as Trilha)) return false;
    if (mundo !== "todos" && a.mundo !== (mundo as MundoSlug)) return false;
    if (formato !== "todos" && !a.formatos.includes(formato as Formato)) return false;
    if (texto && !normalizar(`${a.titulo} ${a.habilidade} ${a.descricao}`).includes(normalizar(texto))) return false;
    return true;
  });

  const link = (mudanca: Record<string, string>) => {
    const p = new URLSearchParams({ ...(texto && { q: texto }), faixa, mundo, formato, ...mudanca });
    return `/atividades?${p.toString()}`;
  };

  return (
    <div>
      <TituloPagina titulo="Atividades" subtitulo={`Trilha ${trilhaDaIdade(crianca.age) === "exploradores" ? "Pequenos Exploradores" : "Grandes Descobridores"}. Todas liberadas, para repetir quantas vezes quiser.`} />

      <form action="/atividades" className="mb-4 flex gap-2" role="search">
        <input type="hidden" name="faixa" value={faixa} />
        <input type="hidden" name="mundo" value={mundo} />
        <input type="hidden" name="formato" value={formato} />
        <label htmlFor="busca" className="sr-only">Buscar atividade</label>
        <input id="busca" name="q" defaultValue={texto} placeholder="Buscar: cores, memória, histórias..." className="min-h-12 flex-1 rounded-full border-2 border-linha bg-papel px-5 outline-none focus:border-azul" />
        <button type="submit" className="botao-peca min-h-12 rounded-full bg-azul-botao px-5 font-bold text-white [--sombra-peca:#1f5aa3]">Buscar</button>
      </form>

      <div className="space-y-3">
        <div className="flex flex-wrap gap-2" aria-label="Filtrar por idade">
          {FAIXAS.map((f) => <Chip key={f.id} ativo={faixa === f.id} href={link({ faixa: f.id })}>{f.id === "crianca" ? `${f.nome} (${crianca.age} anos)` : f.nome}</Chip>)}
        </div>
        <div className="flex flex-wrap gap-2" aria-label="Filtrar por mundo">
          <Chip ativo={mundo === "todos"} href={link({ mundo: "todos" })}>Todos os mundos</Chip>
          {MUNDOS.map((m) => <Chip key={m.slug} ativo={mundo === m.slug} href={link({ mundo: m.slug })}>{m.curto}</Chip>)}
        </div>
        <div className="flex flex-wrap gap-2" aria-label="Filtrar por formato">
          {FORMATOS.map((f) => <Chip key={f.id} ativo={formato === f.id} href={link({ formato: f.id })}>{f.nome}</Chip>)}
        </div>
      </div>

      <p className="mt-6 mb-3 font-bold text-tinta-suave" aria-live="polite">{lista.length} {lista.length === 1 ? "atividade" : "atividades"}</p>
      {lista.length ? (
        <div className="grid gap-4 md:grid-cols-2">
          {lista.map((a) => <CartaoAtividade key={a.slug} atividade={a} concluida={concluidas.has(a.slug)} />)}
        </div>
      ) : (
        <div className="flex flex-col items-center rounded-bolha bg-papel p-8 text-center shadow-cartao">
          <Mascote expressao="lupa" className="w-28" decorativo />
          <p className="mt-3 text-xl font-bold">Nenhuma atividade com esses filtros.</p>
          <BotaoLink href="/atividades" variante="suave" className="mt-4">Limpar filtros</BotaoLink>
        </div>
      )}
    </div>
  );
}

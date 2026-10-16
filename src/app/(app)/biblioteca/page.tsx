import type { Metadata } from "next";
import Link from "next/link";
import { CartaoAtividade, CartaoCaderno } from "@/components/cartoes";
import { Mascote } from "@/components/mascote";
import { TituloPagina } from "@/components/ui";
import { ATIVIDADES, atividadePorSlug } from "@/content/atividades";
import { CADERNOS } from "@/content/cadernos";
import { MUNDOS } from "@/content/mundos";
import { cn } from "@/lib/utils";
import { contextoPrincipal } from "@/server/contexto";

export const metadata: Metadata = { title: "Minha Biblioteca" };

const IDADES = [{ id: "todas", nome: "Todas as idades" }, { id: "exploradores", nome: "2 a 4 anos" }, { id: "descobridores", nome: "5 a 7 anos" }];
const FORMATOS = [{ id: "pdf", nome: "PDF" }, { id: "interativo", nome: "Interativo" }, { id: "ambos", nome: "Interativo + PDF" }];
const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

function Chip({ ativo, href, children }: { ativo: boolean; href: string; children: React.ReactNode }) {
  return (
    <Link href={href} scroll={false} aria-current={ativo ? "true" : undefined}
      className={cn("inline-flex min-h-11 items-center rounded-full px-4 font-bold", ativo ? "bg-tinta text-white" : "bg-papel shadow-cartao hover:bg-azul-claro")}>
      {children}
    </Link>
  );
}

export default async function BibliotecaPage({ searchParams }: PageProps<"/biblioteca">) {
  const { historico } = await contextoPrincipal();
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q.slice(0, 60) : "";
  const idade = typeof sp.idade === "string" ? sp.idade : "todas";
  const mundo = typeof sp.mundo === "string" ? sp.mundo : "todos";
  const formato = typeof sp.formato === "string" ? sp.formato : "pdf";
  const link = (m: Record<string, string>) => `/biblioteca?${new URLSearchParams({ ...(q && { q }), idade, mundo, formato, ...m })}`;

  const cadernos = CADERNOS.filter((c) =>
    (idade === "todas" || c.trilha === idade || c.trilha === "todas") &&
    (mundo === "todos" || c.mundo === mundo) &&
    (!q || norm(`${c.titulo} ${c.descricao}`).includes(norm(q))));
  const atividades = formato === "pdf" ? [] : ATIVIDADES.filter((a) =>
    a.formatos.includes("tela") && (formato === "interativo" || a.caderno) &&
    (idade === "todas" || a.trilha === idade) && (mundo === "todos" || a.mundo === mundo) &&
    (!q || norm(`${a.titulo} ${a.habilidade}`).includes(norm(q))));
  const favoritas = historico.favoritos.map(atividadePorSlug).filter((a) => a !== undefined);

  return (
    <div className="space-y-6">
      <TituloPagina titulo="Minha Biblioteca" subtitulo="Cadernos para imprimir, guias para a família e atividades para jogar na tela." />

      <form action="/biblioteca" role="search" className="flex gap-2">
        {Object.entries({ idade, mundo, formato }).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
        <label htmlFor="busca-bib" className="sr-only">Buscar na biblioteca</label>
        <input id="busca-bib" name="q" defaultValue={q} placeholder="Buscar cadernos e atividades" className="min-h-12 flex-1 rounded-full border-2 border-linha bg-papel px-5 outline-none focus:border-azul" />
        <button type="submit" className="botao-peca min-h-12 rounded-full bg-azul-botao px-5 font-bold text-white [--sombra-peca:#1f5aa3]">Buscar</button>
      </form>

      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">{IDADES.map((x) => <Chip key={x.id} ativo={idade === x.id} href={link({ idade: x.id })}>{x.nome}</Chip>)}</div>
        <div className="flex flex-wrap gap-2">
          <Chip ativo={mundo === "todos"} href={link({ mundo: "todos" })}>Todos os mundos</Chip>
          {MUNDOS.map((m) => <Chip key={m.slug} ativo={mundo === m.slug} href={link({ mundo: m.slug })}>{m.curto}</Chip>)}
        </div>
        <div className="flex flex-wrap gap-2">{FORMATOS.map((x) => <Chip key={x.id} ativo={formato === x.id} href={link({ formato: x.id })}>{x.nome}</Chip>)}</div>
      </div>

      <Link href="/historias" className="flex items-center gap-4 rounded-cartao bg-amarelo-claro p-4 shadow-cartao hover:underline">
        <Mascote expressao="lendo" className="w-16 shrink-0" decorativo />
        <span><strong className="block text-xl">30 histórias para ler juntos</strong><span className="text-tinta-suave">Na tela, página por página, ou impressas em PDF.</span></span>
      </Link>

      {formato !== "interativo" && (
        <section>
          <h2 className="mb-3 text-2xl">Cadernos e guias em PDF</h2>
          {cadernos.length ? (
            <div className="grid gap-4 md:grid-cols-2">{cadernos.map((c) => <CartaoCaderno key={c.slug} caderno={c} />)}</div>
          ) : (
            <p className="flex items-center gap-3 rounded-cartao bg-papel p-4 shadow-cartao"><Mascote expressao="lupa" className="w-14" decorativo />Nenhum caderno com esses filtros. Tente outra idade ou outro mundo.</p>
          )}
        </section>
      )}

      {formato !== "pdf" && (
        <section>
          <h2 className="mb-3 text-2xl">{formato === "ambos" ? "Atividades com versão para imprimir" : "Atividades interativas"}</h2>
          <div className="grid gap-4 md:grid-cols-2">{atividades.map((a) => <CartaoAtividade key={a.slug} atividade={a} />)}</div>
          {!atividades.length && <p className="text-tinta-suave">Nenhuma atividade com esses filtros.</p>}
        </section>
      )}

      {favoritas.length > 0 && (
        <section>
          <h2 className="mb-3 text-2xl">Favoritas</h2>
          <div className="grid gap-4 md:grid-cols-2">{favoritas.map((a) => <CartaoAtividade key={a.slug} atividade={a} />)}</div>
        </section>
      )}
    </div>
  );
}

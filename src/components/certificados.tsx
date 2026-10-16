import { CERTIFICADOS } from "@/content/certificados";

/** Links de download dos certificados de participação de uma criança. */
export function ListaCertificados({ criancaId }: { criancaId: string }) {
  return (
    <ul className="grid gap-2 sm:grid-cols-2">
      {CERTIFICADOS.map((c) => (
        <li key={c.tipo}>
          <a href={`/api/certificado/${c.tipo}?crianca=${criancaId}`} download
            className="flex min-h-12 items-center gap-3 rounded-2xl border-2 px-4 py-2 font-bold hover:underline" style={{ borderColor: c.cor.base, backgroundColor: c.cor.claro }}>
            <span className="size-3 shrink-0 rounded-full" style={{ backgroundColor: c.cor.forte }} aria-hidden />
            {c.titulo}
          </a>
        </li>
      ))}
    </ul>
  );
}

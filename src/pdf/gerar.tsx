import "server-only";
import { renderToBuffer } from "@react-pdf/renderer";
import { cadernoPorSlug } from "@/content/cadernos";
import { DocumentoCaderno } from "./documento";
import { registrarFontes } from "./estilos";
import type { Tinta } from "./vetor";

/** Gera o PDF de um caderno. Retorna null se o caderno não existir. */
export async function gerarPdf(slug: string, tinta: Tinta): Promise<Buffer | null> {
  const caderno = cadernoPorSlug(slug);
  if (!caderno) return null;
  registrarFontes();
  return renderToBuffer(<DocumentoCaderno caderno={caderno} tinta={caderno.tipo === "bonus" ? "colorida" : tinta} />);
}

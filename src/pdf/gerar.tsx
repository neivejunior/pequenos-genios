import "server-only";
import { renderToBuffer } from "@react-pdf/renderer";
import { cadernoPorSlug } from "@/content/cadernos";
import { cadernoDeUniverso } from "@/content/universos";
import type { Certificado } from "@/content/certificados";
import { DocumentoCertificado } from "./certificado";
import { DocumentoCaderno } from "./documento";
import { registrarFontes } from "./estilos";
import type { Tinta } from "./vetor";

/** Gera o PDF de um caderno. Retorna null se o caderno não existir. */
export async function gerarPdf(slug: string, tinta: Tinta): Promise<Buffer | null> {
  const caderno = cadernoPorSlug(slug) ?? cadernoDeUniverso(slug);
  if (!caderno) return null;
  registrarFontes();
  return renderToBuffer(<DocumentoCaderno caderno={caderno} tinta={caderno.tipo === "bonus" ? "colorida" : tinta} />);
}

/** Gera o certificado de participação com o nome já sanitizado. */
export async function gerarCertificado(certificado: Certificado, nome: string, data = new Date()): Promise<Buffer> {
  registrarFontes();
  return renderToBuffer(<DocumentoCertificado certificado={certificado} nome={nome} data={data} />);
}

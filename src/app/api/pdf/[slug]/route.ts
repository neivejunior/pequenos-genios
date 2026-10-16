import { cookies } from "next/headers";
import { cadernoPorSlug } from "@/content/cadernos";
import { cadernoDeUniverso, PRODUTO_PRINCIPAL } from "@/content/universos";
import { logger } from "@/lib/logger";
import { gerarPdf } from "@/pdf/gerar";
import { findSessionUser } from "@/server/auth";
import { registrarDownload } from "@/server/familia";
import { produtosLiberados } from "@/server/produtos";
import { SESSION_COOKIE } from "@/server/session";

export async function GET(request: Request, { params }: RouteContext<"/api/pdf/[slug]">) {
  const sessao = await findSessionUser((await cookies()).get(SESSION_COOKIE)?.value);
  if (sessao.status !== "ok") return new Response("Faça login para baixar os materiais.", { status: 401 });

  const { slug } = await params;
  const caderno = cadernoPorSlug(slug) ?? cadernoDeUniverso(slug);
  if (!caderno) return new Response("Material não encontrado.", { status: 404 });
  const sku = caderno.universo?.sku ?? PRODUTO_PRINCIPAL;
  if (!(await produtosLiberados(sessao.user)).has(sku)) return new Response("Este material faz parte de um universo que não está liberado na sua conta.", { status: 403 });

  const url = new URL(request.url);
  const tinta = url.searchParams.get("versao") === "economica" ? "economica" : "colorida";
  const baixar = url.searchParams.get("download") === "1";

  try {
    const pdf = await gerarPdf(slug, tinta);
    if (!pdf) return new Response("Material não encontrado.", { status: 404 });
    if (baixar) await registrarDownload(sessao.user.id, slug, tinta);
    const nome = `pequenos-genios-${slug}${tinta === "economica" ? "-economico" : ""}.pdf`;
    return new Response(new Uint8Array(pdf), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `${baixar ? "attachment" : "inline"}; filename="${nome}"`,
        "Cache-Control": "private, max-age=3600",
      },
    });
  } catch (error) {
    logger.error({ slug, name: (error as Error).name, message: (error as Error).message }, "Falha ao gerar PDF");
    return new Response("Não foi possível gerar o PDF agora.", { status: 500 });
  }
}

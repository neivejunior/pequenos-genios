import { cookies } from "next/headers";
import { certificadoPorTipo, nomeParaCertificado } from "@/content/certificados";
import { logger } from "@/lib/logger";
import { gerarCertificado } from "@/pdf/gerar";
import { findSessionUser } from "@/server/auth";
import { obterCrianca } from "@/server/familia";
import { produtosLiberados } from "@/server/produtos";
import { SESSION_COOKIE } from "@/server/session";
import { PRODUTO_PRINCIPAL } from "@/content/universos";

/** Certificado de participação para uma criança da própria família: /api/certificado/jornada?crianca=<id>. */
export async function GET(request: Request, { params }: RouteContext<"/api/certificado/[tipo]">) {
  const sessao = await findSessionUser((await cookies()).get(SESSION_COOKIE)?.value);
  if (sessao.status !== "ok") return new Response("Faça login para baixar o certificado.", { status: 401 });

  if (!(await produtosLiberados(sessao.user)).has(PRODUTO_PRINCIPAL)) return new Response("Certificado não encontrado.", { status: 404 });
  const certificado = certificadoPorTipo((await params).tipo);
  const crianca = await obterCrianca(sessao.user.id, new URL(request.url).searchParams.get("crianca") ?? "");
  if (!certificado || !crianca) return new Response("Certificado não encontrado.", { status: 404 });

  const nome = nomeParaCertificado(crianca.nickname) || "Pequeno Gênio";
  try {
    const pdf = await gerarCertificado(certificado, nome);
    return new Response(new Uint8Array(pdf), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="certificado-${certificado.tipo}.pdf"`,
        "Cache-Control": "private, no-store",
      },
    });
  } catch (error) {
    logger.error({ tipo: certificado.tipo, name: (error as Error).name, message: (error as Error).message }, "Falha ao gerar certificado");
    return new Response("Não foi possível gerar o certificado agora.", { status: 500 });
  }
}

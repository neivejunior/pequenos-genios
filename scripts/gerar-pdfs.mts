// Gera todos os cadernos em PDF numa pasta, para revisão ou para enviar à
// área de membros da plataforma de vendas. Uso: pnpm pdfs:gerar [pasta]
import { mkdirSync } from "node:fs";
import path from "node:path";
import { createElement } from "react";
import { renderToFile, type DocumentProps } from "@react-pdf/renderer";
import type { ReactElement } from "react";
import { CADERNOS as PRINCIPAIS } from "../src/content/cadernos";
import { TODOS_OS_CADERNOS_DE_UNIVERSOS } from "../src/content/universos";
import { DocumentoCaderno } from "../src/pdf/documento";
import { registrarFontes } from "../src/pdf/estilos";

const pasta = path.resolve(process.argv[2] ?? "pdfs");
mkdirSync(pasta, { recursive: true });
registrarFontes();
for (const caderno of [...PRINCIPAIS, ...TODOS_OS_CADERNOS_DE_UNIVERSOS]) {
  for (const tinta of ["colorida", "economica"] as const) {
    if (caderno.tipo === "bonus" && tinta === "economica") continue;
    const arquivo = path.join(pasta, `${caderno.slug}${tinta === "economica" ? "-economico" : ""}.pdf`);
    const doc = createElement(DocumentoCaderno, { caderno, tinta }) as unknown as ReactElement<DocumentProps>;
    await renderToFile(doc, arquivo);
    console.log(`✓ ${arquivo}`);
  }
}

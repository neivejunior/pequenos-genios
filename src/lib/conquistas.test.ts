import { describe, expect, it } from "vitest";
import { figuraExiste } from "@/art/figuras";
import { ATIVIDADES } from "@/content/atividades";
import { calcularConquistas } from "./conquistas";

const em = new Date("2026-10-01T12:00:00Z");
const feitas = (slugs: string[]) => slugs.map((slug) => ({ slug, em }));
const porSlug = (lista: ReturnType<typeof calcularConquistas>) => Object.fromEntries(lista.map((c) => [c.slug, c]));

describe("conquistas", () => {
  it("começa sem nenhuma conquista e com progresso zero", () => {
    const c = calcularConquistas({ conclusoes: [], favoritos: [], diasJornada: 0 });
    expect(c.every((x) => !x.conquistada && x.progresso === 0)).toBe(true);
    for (const x of c) expect(figuraExiste(x.figura), x.slug).toBe(true);
  });

  it("conta atividades diferentes por mundo, não repetições", () => {
    const palavras = ATIVIDADES.filter((a) => a.mundo === "palavras").slice(0, 3).map((a) => a.slug);
    const c = porSlug(calcularConquistas({ conclusoes: feitas([palavras[0], palavras[0], palavras[1]]), favoritos: [], diasJornada: 0 }));
    expect(c["primeira-descoberta"].conquistada).toBe(true);
    expect(c["explorador-das-palavras"].progresso).toBe(2);
    expect(c["brincar-de-novo"].conquistada).toBe(true);
    const c2 = porSlug(calcularConquistas({ conclusoes: feitas(palavras), favoritos: [], diasJornada: 0 }));
    expect(c2["explorador-das-palavras"].conquistada).toBe(true);
  });

  it("reconhece os seis mundos, favoritos e a jornada", () => {
    const umDeCada = ["palavras", "logica", "memoria", "emocoes", "amizade", "ideias"].map((m) => ATIVIDADES.find((a) => a.mundo === m)!.slug);
    const c = porSlug(calcularConquistas({ conclusoes: feitas(umDeCada), favoritos: umDeCada.slice(0, 3), diasJornada: 15 }));
    expect(c["viajante-dos-seis-mundos"].conquistada).toBe(true);
    expect(c["colecionador-de-favoritos"].conquistada).toBe(true);
    expect(c["meio-caminho"].conquistada).toBe(true);
    expect(c["grande-jornada"]).toMatchObject({ conquistada: false, progresso: 15 });
  });

  it("ignora atividades que não existem mais", () => {
    const c = porSlug(calcularConquistas({ conclusoes: feitas(["atividade-removida"]), favoritos: [], diasJornada: 0 }));
    expect(c["viajante-dos-seis-mundos"].progresso).toBe(0);
  });
});

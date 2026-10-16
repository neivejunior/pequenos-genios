import type { MundoSlug, PaginaHistoria, Trilha } from "../tipos";

/** História original curta: lida na tela (com uma pergunta no caminho) e impressa no bônus em PDF. */
export type Historia = {
  slug: string;
  titulo: string;
  trilha: Trilha;
  mundo: MundoSlug;
  paginas: PaginaHistoria[];
  /** Perguntas para conversar depois da leitura. */
  perguntas: string[];
  /** Dica curta para o adulto continuar a conversa ou a brincadeira. */
  conversa: string;
};

export const historia = (
  slug: string, titulo: string, trilha: Trilha, mundo: MundoSlug,
  paginas: PaginaHistoria[], perguntas: string[], conversa: string,
): Historia => ({ slug, titulo, trilha, mundo, paginas, perguntas, conversa });

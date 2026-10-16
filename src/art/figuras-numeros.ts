import type { Drawing } from "./vector";

/** Algarismos desenhados com traço arredondado, numa célula de 40 × 60. */
const ALGARISMOS: Record<string, string> = {
  "0": "M20 5 C35 5 38 22 38 30 C38 44 32 55 20 55 C8 55 2 44 2 30 C2 16 8 5 20 5 Z",
  "1": "M9 16 L22 5 L22 55",
  "2": "M5 17 C6 5 35 2 35 17 C35 31 6 44 4 55 L37 55",
  "3": "M5 11 C15 1 35 4 34 16 C33 26 22 28 16 29 C28 29 37 34 36 44 C35 57 12 58 4 49",
  "4": "M28 55 L28 5 L3 40 L38 40",
  "5": "M34 5 L9 5 L7 27 C15 21 36 22 36 39 C36 56 12 58 4 49",
  "6": "M32 8 C22 1 4 8 4 33 C4 50 12 56 20 56 C30 56 36 48 36 40 C36 30 28 25 20 25 C12 25 5 31 4 37",
  "7": "M3 5 L37 5 L15 55",
  "8": "M20 29 C9 29 5 22 5 17 C5 9 12 4 20 4 C28 4 35 9 35 17 C35 22 31 29 20 29 C8 29 3 36 3 43 C3 51 11 56 20 56 C29 56 37 51 37 43 C37 36 32 29 20 29 Z",
  "9": "M36 24 C35 33 28 36 20 36 C10 36 4 30 4 21 C4 11 11 4 20 4 C30 4 36 11 36 24 C36 42 30 56 10 54",
};

export const NUMERO_MAXIMO = 20;

/** Número de 0 a 20 dentro de um cartão claro, igual na tela e no PDF. */
export function numero(n: number): Drawing {
  const digitos = String(n).split("");
  const largura = digitos.length * 40 + (digitos.length - 1) * 8;
  const escala = digitos.length > 1 ? 0.95 : 1.15;
  const x0 = 50 - (largura * escala) / 2;
  const y0 = 50 - (60 * escala) / 2;
  return {
    viewBox: "0 0 100 100",
    shapes: [
      { t: "rect", x: 8, y: 8, w: 84, h: 84, rx: 18, fill: "#FFF3D1", stroke: "#263449", sw: 3 },
      ...digitos.map((d, i) => ({
        t: "g" as const,
        transform: `translate(${x0 + i * 48 * escala} ${y0}) scale(${escala})`,
        children: [{ t: "path" as const, d: ALGARISMOS[d], stroke: "#263449", sw: 7, fill: "none", cap: "round" as const, join: "round" as const }],
      })),
    ],
  };
}

import path from "node:path";
import { Font, StyleSheet } from "@react-pdf/renderer";

let registradas = false;

/** Fontes embutidas no PDF (arquivos locais, sem depender de internet). */
export function registrarFontes() {
  if (registradas) return;
  const dir = path.join(process.cwd(), "assets", "fonts");
  Font.register({
    family: "Nunito",
    fonts: [400, 600, 700, 800].map((w) => ({ src: path.join(dir, `nunito-latin-${w}-normal.woff`), fontWeight: w })),
  });
  Font.register({
    family: "Fredoka",
    fonts: [500, 600, 700].map((w) => ({ src: path.join(dir, `fredoka-latin-${w}-normal.woff`), fontWeight: w })),
  });
  // Sem hifenização automática: palavras inteiras são mais fáceis para quem está aprendendo a ler.
  Font.registerHyphenationCallback((palavra) => [palavra]);
  registradas = true;
}

export const A4 = { largura: 595.28, altura: 841.89, margem: 42 };
export const LARGURA_UTIL = A4.largura - A4.margem * 2;

export const TINTA = "#263449";
export const SUAVE = "#5B6A80";

export const s = StyleSheet.create({
  pagina: { paddingTop: A4.margem, paddingBottom: A4.margem + 18, paddingHorizontal: A4.margem, fontFamily: "Nunito", fontSize: 12, color: TINTA, lineHeight: 1.45 },
  titulo: { fontFamily: "Fredoka", fontWeight: 600, fontSize: 26, lineHeight: 1.15 },
  subtitulo: { fontFamily: "Fredoka", fontWeight: 600, fontSize: 16, marginTop: 14, marginBottom: 6 },
  instrucao: { fontSize: 13, marginTop: 6 },
  rodape: { position: "absolute", bottom: 22, left: A4.margem, right: A4.margem, flexDirection: "row", justifyContent: "space-between", fontSize: 9, color: SUAVE },
  item: { flexDirection: "row", marginBottom: 5 },
  marcador: { width: 14 },
  caixa: { borderWidth: 1.5, borderColor: "#D9CBB4", borderRadius: 14 },
});

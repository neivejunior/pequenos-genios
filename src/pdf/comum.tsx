import { Text, View } from "@react-pdf/renderer";
import type { ReactNode } from "react";
import { figura, type FiguraRef } from "@/art/figuras";
import { genioDrawing, type GenioExpressao } from "@/art/genio";
import { s, SUAVE } from "./estilos";
import { VetorPdf, type Tinta } from "./vetor";

export type Cores = { base: string; forte: string; claro: string };
export type Ctx = { tinta: Tinta; cor: Cores };

/** Cor de fundo só na versão colorida; na econômica, papel branco. */
export const fundo = (ctx: Ctx, cor = ctx.cor.claro) => (ctx.tinta === "colorida" ? cor : "#FFFFFF");
export const borda = (ctx: Ctx) => (ctx.tinta === "colorida" ? ctx.cor.base : "#9AA4B2");

export function Cabecalho({ titulo, instrucao, ctx, expressao = "apontando" }: { titulo: string; instrucao: string; ctx: Ctx; expressao?: GenioExpressao }) {
  return (
    <View style={{ marginBottom: 18 }}>
      <Text style={[s.titulo, { color: ctx.tinta === "colorida" ? ctx.cor.forte : "#263449" }]}>{titulo}</Text>
      {instrucao ? (
        <View style={{ flexDirection: "row", alignItems: "center", marginTop: 10, padding: 10, borderRadius: 12, backgroundColor: fundo(ctx, "#FFF6E3"), borderWidth: ctx.tinta === "colorida" ? 0 : 1, borderColor: "#C9CED6" }}>
          <VetorPdf desenho={genioDrawing(expressao)} largura={46} tinta={ctx.tinta} />
          <Text style={{ flex: 1, marginLeft: 10, fontSize: 13 }}>{instrucao}</Text>
        </View>
      ) : null}
    </View>
  );
}

export function CaixaFigura({ refFigura, tamanho, ctx, escala = 1, tracejada, rotulo }: {
  refFigura?: FiguraRef; tamanho: number; ctx: Ctx; escala?: number; tracejada?: boolean; rotulo?: string;
}) {
  return (
    <View style={{ alignItems: "center" }}>
      <View style={{
        width: tamanho, height: tamanho, borderRadius: 14, borderWidth: tracejada ? 2 : 1.5,
        borderStyle: tracejada ? "dashed" : "solid", borderColor: tracejada ? borda(ctx) : "#D9CBB4",
        backgroundColor: tracejada ? fundo(ctx) : "#FFFFFF", alignItems: "center", justifyContent: "center",
      }}>
        {refFigura ? <VetorPdf desenho={figura(refFigura)} largura={(tamanho - 16) * escala} tinta={ctx.tinta} /> : null}
      </View>
      {rotulo ? <Text style={{ fontSize: 11, marginTop: 4, color: SUAVE }}>{rotulo}</Text> : null}
    </View>
  );
}

export function Moldura({ rotulo, altura, ctx }: { rotulo: string; altura: number; ctx: Ctx }) {
  return (
    <View style={{ height: altura, borderWidth: 2, borderColor: borda(ctx), borderRadius: 18, padding: 12, marginBottom: 14 }}>
      <Text style={{ fontFamily: "Fredoka", fontWeight: 600, fontSize: 15, color: ctx.tinta === "colorida" ? ctx.cor.forte : "#263449" }}>{rotulo}</Text>
    </View>
  );
}

export function Lista({ itens, numerada }: { itens: string[]; numerada?: boolean }) {
  return (
    <View>
      {itens.map((t, i) => (
        <View key={t} style={s.item} wrap={false}>
          <Text style={s.marcador}>{numerada ? `${i + 1}.` : "•"}</Text>
          <Text style={{ flex: 1 }}>{t}</Text>
        </View>
      ))}
    </View>
  );
}

export function Linha({ children }: { children: ReactNode }) {
  return <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>{children}</View>;
}

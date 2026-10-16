import { Rect, Svg, Text, View } from "@react-pdf/renderer";
import { figura } from "@/art/figuras";
import { EMOCAO_NOME } from "@/art/figuras-formas";
import type { PaginaCaderno } from "@/content/cadernos";
import { Cabecalho, fundo, Moldura, type Ctx } from "./comum";
import { LARGURA_UTIL, s, SUAVE } from "./estilos";
import { VetorPdf } from "./vetor";

type P<T extends PaginaCaderno["tipo"]> = { pagina: Extract<PaginaCaderno, { tipo: T }>; ctx: Ctx };

export function PaginaRostos({ pagina, ctx }: P<"rostos">) {
  const colunas = pagina.emocoes.length > 4 ? 3 : 2;
  const largura = (LARGURA_UTIL - (colunas - 1) * 16) / colunas;
  const rosto = colunas === 3 ? 118 : 150;
  return (
    <View>
      <Cabecalho titulo={pagina.titulo} instrucao={pagina.instrucao} ctx={ctx} expressao="empatia" />
      <View style={{ flexDirection: "row", flexWrap: "wrap", columnGap: 16, rowGap: 20 }}>
        {pagina.emocoes.map((e) => (
          <View key={e} wrap={false} style={{ width: largura, alignItems: "center", padding: 10, borderRadius: 18, borderWidth: 1.5, borderColor: "#EADFCD" }}>
            <VetorPdf desenho={figura(`emocao:${e}`)} largura={rosto} tinta={ctx.tinta} />
            {pagina.escrever ? (
              <View style={{ marginTop: 14, width: "85%", borderBottomWidth: 1.5, borderColor: "#263449", height: 22 }} />
            ) : (
              <Text style={{ marginTop: 8, fontFamily: "Fredoka", fontWeight: 600, fontSize: 18 }}>{EMOCAO_NOME[e]}</Text>
            )}
          </View>
        ))}
      </View>
    </View>
  );
}

export function PaginaDesenhe({ pagina, ctx }: P<"desenhe">) {
  if (pagina.quadros.length === 4) {
    return (
      <View>
        <Cabecalho titulo={pagina.titulo} instrucao={pagina.instrucao} ctx={ctx} expressao="estrela" />
        <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" }}>
          {pagina.quadros.map((q) => <View key={q} style={{ width: (LARGURA_UTIL - 14) / 2 }}><Moldura rotulo={q} altura={270} ctx={ctx} /></View>)}
        </View>
      </View>
    );
  }
  const altura = pagina.quadros.length === 1 ? 560 : 560 / pagina.quadros.length - 8;
  return (
    <View>
      <Cabecalho titulo={pagina.titulo} instrucao={pagina.instrucao} ctx={ctx} expressao="estrela" />
      {pagina.quadros.map((q) => <Moldura key={q} rotulo={q} altura={altura} ctx={ctx} />)}
    </View>
  );
}

export function PaginaSituacoes({ pagina, ctx }: P<"situacoes">) {
  return (
    <View>
      <Cabecalho titulo={pagina.titulo} instrucao={pagina.instrucao} ctx={ctx} expressao="pensando" />
      <View style={{ gap: 14 }}>
        {pagina.itens.map((item, i) => (
          <View key={item} wrap={false} style={{ padding: 10, borderRadius: 16, borderWidth: 1.5, borderColor: "#EADFCD", backgroundColor: fundo(ctx, "#FFFDF8") }}>
            <Text style={{ fontSize: 14, fontWeight: 700 }}>{i + 1}. {item}</Text>
            <View style={{ flexDirection: "row", gap: 10, marginTop: 6 }}>
              {pagina.emocoes.map((e) => (
                <View key={e} style={{ alignItems: "center", width: 62 }}>
                  <VetorPdf desenho={figura(`emocao:${e}`)} largura={44} tinta={ctx.tinta} />
                  <Text style={{ fontSize: 8.5, color: SUAVE }}>{EMOCAO_NOME[e]}</Text>
                </View>
              ))}
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

export function PaginaLista({ pagina, ctx }: P<"lista">) {
  const longa = pagina.itens.length > 12;
  return (
    <View>
      <Cabecalho titulo={pagina.titulo} instrucao={pagina.instrucao} ctx={ctx} expressao="lendo" />
      <View style={{ gap: longa ? 6 : 10, marginBottom: 18 }}>
        {pagina.itens.map((item) => (
          <View key={item} style={{ flexDirection: "row", alignItems: "center", gap: 12 }} wrap={false}>
            <View style={{ width: longa ? 20 : 24, height: longa ? 20 : 24, borderWidth: 2, borderColor: "#263449", borderRadius: 6 }} />
            <Text style={{ fontSize: longa ? 13 : 15, flex: 1 }}>{item}</Text>
          </View>
        ))}
      </View>
      {pagina.quadro ? <Moldura rotulo={pagina.quadro} altura={230} ctx={ctx} /> : null}
    </View>
  );
}

const ESCALA_CORES = ["#7BCFA6", "#BFE38A", "#FFD166", "#F7A440", "#EF5A4F"];

export function PaginaTermometro({ pagina, ctx }: P<"termometro">) {
  const niveis = [...pagina.niveis].reverse();
  const alturaNivel = Math.min(110, 540 / niveis.length);
  const n = niveis.length;
  return (
    <View>
      <Cabecalho titulo={pagina.titulo} instrucao={pagina.instrucao} ctx={ctx} expressao="pensando" />
      <View style={{ flexDirection: "row", gap: 24, marginTop: 6 }}>
        <Svg width={70} height={alturaNivel * n + 60}>
          {niveis.map((_, k) => {
            const cor = ESCALA_CORES[Math.round(((n - 1 - k) / Math.max(n - 1, 1)) * (ESCALA_CORES.length - 1))];
            return <Rect key={k} x={15} y={10 + k * alturaNivel} width={40} height={alturaNivel - 4} rx={8} ry={8}
              fill={ctx.tinta === "colorida" ? cor : "#FFFFFF"} stroke="#263449" strokeWidth={1.6} />;
          })}
          <Rect x={5} y={alturaNivel * n + 12} width={60} height={44} rx={22} ry={22} fill={ctx.tinta === "colorida" ? "#7BCFA6" : "#FFFFFF"} stroke="#263449" strokeWidth={1.6} />
        </Svg>
        <View style={{ flex: 1 }}>
          {niveis.map((nivel) => (
            <View key={nivel.texto} style={{ height: alturaNivel, flexDirection: "row", alignItems: "center", gap: 14 }}>
              <VetorPdf desenho={figura(`emocao:${nivel.emocao}`)} largura={Math.min(70, alturaNivel - 14)} tinta={ctx.tinta} />
              <Text style={{ fontFamily: "Fredoka", fontWeight: 600, fontSize: 20 }}>{nivel.texto}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

export function PaginaTexto({ pagina, ctx }: P<"texto">) {
  return (
    <View>
      <Text style={[s.titulo, { color: ctx.tinta === "colorida" ? ctx.cor.forte : "#263449", marginBottom: 6 }]}>{pagina.titulo}</Text>
      {pagina.secoes.map((secao) => (
        <View key={secao.titulo}>
          <Text style={s.subtitulo} minPresenceAhead={60}>{secao.titulo}</Text>
          {secao.paragrafos.map((p) => <Text key={p} style={{ marginBottom: 8, fontSize: 12.5 }}>{p}</Text>)}
        </View>
      ))}
    </View>
  );
}

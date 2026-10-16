import { Circle, Rect, Svg, Text, View } from "@react-pdf/renderer";
import { figura } from "@/art/figuras";
import type { PaginaCaderno } from "@/content/cadernos";
import { Cabecalho, CaixaFigura, fundo, Linha, type Ctx } from "./comum";
import { LARGURA_UTIL, SUAVE } from "./estilos";
import { GrupoVetor, VetorPdf } from "./vetor";

type P<T extends PaginaCaderno["tipo"]> = { pagina: Extract<PaginaCaderno, { tipo: T }>; ctx: Ctx };

/** Ordem embaralhada fixa para a coluna da direita, sem pares lado a lado. */
const ORDEM_DIREITA = [2, 0, 3, 1, 4];

export function PaginaLigue({ pagina, ctx }: P<"ligue">) {
  const n = pagina.pares.length;
  const direita = ORDEM_DIREITA.filter((i) => i < n);
  const ponto = <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: "#263449" }} />;
  return (
    <View>
      <Cabecalho titulo={pagina.titulo} instrucao={pagina.instrucao} ctx={ctx} />
      <View style={{ gap: 26, marginTop: 10 }}>
        {pagina.pares.map((par, i) => (
          <Linha key={i}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}><CaixaFigura refFigura={par[0]} tamanho={104} ctx={ctx} />{ponto}</View>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>{ponto}<CaixaFigura refFigura={pagina.pares[direita[i]][1]} tamanho={104} ctx={ctx} /></View>
          </Linha>
        ))}
      </View>
    </View>
  );
}

export function PaginaCircule({ pagina, ctx }: P<"circule">) {
  const max = Math.max(...pagina.linhas.map((l) => l.opcoes.length));
  const comPergunta = pagina.linhas.some((l) => l.pergunta);
  const tamanho = Math.min(comPergunta ? 96 : 118, (LARGURA_UTIL - 140) / Math.max(max, 3) - 12, max > 4 ? (LARGURA_UTIL - 12 * (max - 1)) / max : 999);
  return (
    <View>
      <Cabecalho titulo={pagina.titulo} instrucao={pagina.instrucao} ctx={ctx} expressao="lupa" />
      <View style={{ gap: 24, marginTop: 6 }}>
        {pagina.linhas.map((l, i) => (
          <View key={i} wrap={false} style={{ paddingBottom: 16, borderBottomWidth: i < pagina.linhas.length - 1 ? 1 : 0, borderColor: "#EADFCD" }}>
            {l.pergunta ? <Text style={{ fontSize: 13, fontWeight: 700, marginBottom: 6 }}>{i + 1}. {l.pergunta}</Text> : null}
            <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
            {l.modelo ? <><CaixaFigura refFigura={l.modelo} tamanho={tamanho} ctx={ctx} tracejada /><Text style={{ fontSize: 22, color: SUAVE }}>›</Text></> : null}
            {l.opcoes.map((o, k) => <CaixaFigura key={k} refFigura={o} tamanho={tamanho} ctx={ctx} escala={l.tamanhos?.[k] ?? 1} />)}
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

export function PaginaPadrao({ pagina, ctx }: P<"padrao">) {
  const max = Math.max(...pagina.linhas.map((l) => l.length)) + 1;
  const tamanho = Math.min(88, (LARGURA_UTIL - (max - 1) * 8) / max);
  return (
    <View>
      <Cabecalho titulo={pagina.titulo} instrucao={pagina.instrucao} ctx={ctx} expressao="pensando" />
      <View style={{ gap: 30, marginTop: 10 }}>
        {pagina.linhas.map((l, i) => (
          <View key={i} wrap={false} style={{ flexDirection: "row", gap: 8 }}>
            {l.map((ref, k) => <CaixaFigura key={k} refFigura={ref} tamanho={tamanho} ctx={ctx} />)}
            <CaixaFigura tamanho={tamanho} ctx={ctx} tracejada />
          </View>
        ))}
      </View>
    </View>
  );
}

export function PaginaConte({ pagina, ctx }: P<"conte">) {
  const maior = Math.max(...pagina.linhas.map((l) => l.n));
  const bolinhas = Math.max(6, maior);
  return (
    <View>
      <Cabecalho titulo={pagina.titulo} instrucao={pagina.instrucao} ctx={ctx} />
      <View style={{ gap: 18 }}>
        {pagina.linhas.map((l, i) => (
          <View key={i} wrap={false} style={{ flexDirection: "row", alignItems: "center", gap: 16, padding: 10, borderRadius: 16, backgroundColor: fundo(ctx, "#FFFDF8"), borderWidth: 1.5, borderColor: "#EADFCD" }}>
            <VetorPdf desenho={figura(`grupo:${l.figura}:${l.n}`)} largura={104} tinta={ctx.tinta} />
            <Svg width={bolinhas * 30} height={30}>
              {Array.from({ length: bolinhas }, (_, k) => <Circle key={k} cx={15 + k * 30} cy={15} r={11} fill="#FFFFFF" stroke="#263449" strokeWidth={1.6} />)}
            </Svg>
            <View style={{ width: 46, height: 46, borderWidth: 1.6, borderColor: "#263449", borderRadius: 8 }} />
          </View>
        ))}
      </View>
    </View>
  );
}

export function PaginaColorir({ pagina, ctx }: P<"colorir">) {
  return (
    <View>
      <Cabecalho titulo={pagina.titulo} instrucao={pagina.instrucao} ctx={ctx} expressao="estrela" />
      <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", rowGap: 18 }}>
        {pagina.figuras.map((f) => (
          <View key={f.ref} style={{ width: (LARGURA_UTIL - 18) / 2, alignItems: "center", padding: 12, borderWidth: 1.5, borderColor: "#EADFCD", borderRadius: 18 }}>
            <VetorPdf desenho={figura(f.ref)} largura={200} tinta="economica" />
            <Text style={{ marginTop: 6, fontSize: 14, fontWeight: 700 }}>{f.legenda}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

export function PaginaLabirinto({ pagina, ctx }: P<"labirinto">) {
  const linhas = pagina.grade.length;
  const colunas = pagina.grade[0].length;
  const celula = Math.min(LARGURA_UTIL / colunas, 520 / linhas);
  const parede = ctx.tinta === "colorida" ? "#8A6A45" : "#B9BEC6";
  return (
    <View>
      <Cabecalho titulo={pagina.titulo} instrucao={pagina.instrucao} ctx={ctx} />
      <View style={{ alignItems: "center", marginTop: 6 }}>
        <Svg width={celula * colunas + 8} height={celula * linhas + 8}>
          <Rect x={0} y={0} width={celula * colunas + 8} height={celula * linhas + 8} rx={10} ry={10} fill={ctx.tinta === "colorida" ? "#D9C7A8" : "#FFFFFF"} stroke="#263449" strokeWidth={1.5} />
          {pagina.grade.flatMap((linha, r) => [...linha].map((ch, c) => (
            <Rect key={`${r}-${c}`} x={4 + c * celula + 1.5} y={4 + r * celula + 1.5} width={celula - 3} height={celula - 3} rx={5} ry={5}
              fill={ch === "#" ? parede : "#FFFFFF"} stroke={ch === "#" ? "none" : "#E3D5BC"} strokeWidth={1} />
          )))}
          {pagina.grade.flatMap((linha, r) => [...linha].map((ch, c) => (ch === "S" || ch === "C") ? (
            <GrupoVetor key={`f-${r}-${c}`} desenho={figura(ch === "S" ? pagina.personagem : pagina.chegada)} x={4 + c * celula + 4} y={4 + r * celula + 4} tamanho={celula - 8} tinta={ctx.tinta} />
          ) : null))}
        </Svg>
      </View>
    </View>
  );
}

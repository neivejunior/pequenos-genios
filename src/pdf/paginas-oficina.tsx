import { Circle, Path, Rect, Svg, Text, View } from "@react-pdf/renderer";
import { figura } from "@/art/figuras";
import type { PaginaCaderno } from "@/content/cadernos";
import { borda, Cabecalho, CaixaFigura, fundo, type Ctx } from "./comum";
import { LARGURA_UTIL, SUAVE } from "./estilos";
import { VetorPdf } from "./vetor";

type P<T extends PaginaCaderno["tipo"]> = { pagina: Extract<PaginaCaderno, { tipo: T }>; ctx: Ctx };

const linhaEscrever = (k: number) => <View key={k} style={{ borderBottomWidth: 1.2, borderColor: "#9AA4B2", height: 30 }} />;

/** Figuras para numerar na ordem certa. */
export function PaginaNumerar({ pagina, ctx }: P<"numerar">) {
  return (
    <View>
      <Cabecalho titulo={pagina.titulo} instrucao={pagina.instrucao} ctx={ctx} expressao="pensando" />
      <View style={{ gap: 26 }}>
        {pagina.linhas.map((l, i) => (
          <View key={i} wrap={false} style={{ flexDirection: "row", gap: 14 }}>
            {l.map((ref, k) => (
              <View key={k} style={{ alignItems: "center", gap: 6 }}>
                <CaixaFigura refFigura={ref} tamanho={Math.min(110, (LARGURA_UTIL - 14 * (l.length - 1)) / l.length)} ctx={ctx} />
                <View style={{ width: 34, height: 34, borderWidth: 1.6, borderColor: "#263449", borderRadius: 17 }} />
              </View>
            ))}
          </View>
        ))}
      </View>
    </View>
  );
}

/** Perguntas com linhas para escrever ou ditar a resposta. */
export function PaginaEscreva({ pagina, ctx }: P<"escreva">) {
  const linhas = pagina.linhas ?? Math.min(5, Math.max(2, Math.floor((600 / pagina.itens.length - 44) / 30)));
  return (
    <View>
      <Cabecalho titulo={pagina.titulo} instrucao={pagina.instrucao} ctx={ctx} expressao="lendo" />
      <View style={{ gap: 22 }}>
        {pagina.itens.map((item) => (
          <View key={item} wrap={false}>
            <Text style={{ fontSize: 14, fontWeight: 700 }}>{item}</Text>
            {Array.from({ length: linhas }, (_, k) => linhaEscrever(k))}
          </View>
        ))}
      </View>
    </View>
  );
}

/** Modelo em cima e quadros vazios embaixo: dobrar a folha e reproduzir de memória. */
export function PaginaCopie({ pagina, ctx }: P<"copie">) {
  return (
    <View>
      <Cabecalho titulo={pagina.titulo} instrucao={pagina.instrucao} ctx={ctx} expressao="lupa" />
      <View style={{ gap: 22 }}>
        {pagina.linhas.map((l, i) => {
          const t = Math.min(76, (LARGURA_UTIL - 8 * (l.length - 1)) / l.length);
          return (
            <View key={i} wrap={false} style={{ gap: 6 }}>
              <View style={{ flexDirection: "row", gap: 8 }}>{l.map((ref, k) => <CaixaFigura key={k} refFigura={ref} tamanho={t} ctx={ctx} />)}</View>
              <Text style={{ fontSize: 9, color: SUAVE }}>- - - - - dobre aqui - - - - -</Text>
              <View style={{ flexDirection: "row", gap: 8 }}>{l.map((_, k) => <CaixaFigura key={k} tamanho={t} ctx={ctx} tracejada />)}</View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

function Quadro({ refs, ctx, rotulo }: { refs: string[]; ctx: Ctx; rotulo: string }) {
  const t = Math.floor(((LARGURA_UTIL - 18) / 2 - 20 - 12) / 3) - 1;
  return (
    <View style={{ width: (LARGURA_UTIL - 18) / 2, padding: 8, borderWidth: 2, borderColor: borda(ctx), borderRadius: 16, backgroundColor: fundo(ctx, "#FFFDF8") }}>
      <Text style={{ fontFamily: "Fredoka", fontWeight: 600, fontSize: 14, marginBottom: 6 }}>{rotulo}</Text>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
        {refs.map((r, k) => <View key={k} style={{ width: t, height: t, alignItems: "center", justifyContent: "center" }}><VetorPdf desenho={figura(r)} largura={t - 8} tinta={ctx.tinta} /></View>)}
      </View>
    </View>
  );
}

export function PaginaDiferencas({ pagina, ctx }: P<"diferencas">) {
  const n = pagina.a.filter((r, k) => r !== pagina.b[k]).length;
  return (
    <View>
      <Cabecalho titulo={pagina.titulo} instrucao={pagina.instrucao} ctx={ctx} expressao="lupa" />
      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <Quadro refs={pagina.a} ctx={ctx} rotulo="Quadro 1" />
        <Quadro refs={pagina.b} ctx={ctx} rotulo="Quadro 2" />
      </View>
      <View style={{ marginTop: 18, flexDirection: "row", gap: 8, alignItems: "center" }}>
        <Text style={{ fontSize: 13 }}>Encontrei:</Text>
        {Array.from({ length: n }, (_, k) => <View key={k} style={{ width: 26, height: 26, borderRadius: 13, borderWidth: 1.6, borderColor: "#263449" }} />)}
        <Text style={{ fontSize: 11, color: SUAVE }}>({n} diferenças)</Text>
      </View>
    </View>
  );
}

/** Tabuleiro em trilha para jogar com dado e tampinhas. */
export function PaginaTrilha({ pagina, ctx }: P<"trilha">) {
  const colunas = 5;
  const linhas = Math.ceil(pagina.casas / colunas);
  const cel = LARGURA_UTIL / colunas;
  const altura = Math.min(160, 560 / linhas);
  const cores = ["#FFE3A3", "#CFE3FA", "#D9F2E6", "#FFD9D5", "#E7DEFF"];
  const posicao = (i: number): [number, number] => {
    const r = Math.floor(i / colunas);
    const c = r % 2 === 0 ? i % colunas : colunas - 1 - (i % colunas);
    return [c * cel, r * altura];
  };
  return (
    <View>
      <Cabecalho titulo={pagina.titulo} instrucao={pagina.instrucao} ctx={ctx} expressao="apresentando" />
      <View style={{ width: LARGURA_UTIL, height: altura * linhas }}>
        {Array.from({ length: pagina.casas }, (_, i) => {
          const [x, y] = posicao(i);
          const ponta = i === 0 || i === pagina.casas - 1;
          const surpresa = pagina.surpresas?.[i + 1];
          return (
            <View key={i} style={{
              position: "absolute", left: x + 3, top: y + 3, width: cel - 6, height: altura - 6, borderRadius: 12,
              borderWidth: 1.4, borderColor: "#263449", padding: 6, alignItems: "center",
              backgroundColor: ctx.tinta === "colorida" ? cores[i % cores.length] : "#FFFFFF",
            }}>
              <Text style={{ fontSize: surpresa ? 8.5 : 12, fontWeight: 700, textAlign: "center" }}>
                {i === 0 ? "Saída" : i === pagina.casas - 1 ? "Chegada" : surpresa ?? String(i + 1)}
              </Text>
              {ponta ? <VetorPdf desenho={figura(i === 0 ? pagina.inicio : pagina.chegada)} largura={altura * 0.5} tinta={ctx.tinta} /> : null}
            </View>
          );
        })}
      </View>
    </View>
  );
}

const RABISCOS: Record<string, string> = {
  circulo: "M50 30 A20 20 0 1 1 49.9 30",
  onda: "M15 55 Q27 35 39 55 T63 55 T87 55",
  zigue: "M15 60 L30 40 L45 60 L60 40 L75 60 L90 40",
  espiral: "M50 50 m-3 0 a3 3 0 1 1 6 0 a7 7 0 1 1 -14 0 a11 11 0 1 1 22 0 a15 15 0 1 1 -30 0",
  curva: "M20 70 Q50 10 80 70",
  pontos: "M30 40 L30.1 40 M50 30 L50.1 30 M70 40 L70.1 40 M40 65 L40.1 65 M60 65 L60.1 65",
};

/** Quadros com um rabisco inicial para a criança transformar em desenho. */
export function PaginaRabiscos({ pagina, ctx }: P<"rabiscos">) {
  const col = pagina.formas.length > 4 ? 3 : 2;
  const lado = (LARGURA_UTIL - (col - 1) * 14) / col;
  const fileiras = Math.ceil(pagina.formas.length / col);
  const alto = Math.min(lado * 1.3, (590 - 14 * (fileiras - 1)) / fileiras);
  return (
    <View>
      <Cabecalho titulo={pagina.titulo} instrucao={pagina.instrucao} ctx={ctx} expressao="estrela" />
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 14 }}>
        {pagina.formas.map((f, k) => (
          <View key={k} style={{ width: lado, height: alto, borderWidth: 1.5, borderColor: "#D9CBB4", borderRadius: 16, alignItems: "center", justifyContent: "center" }}>
            <Svg viewBox="0 0 100 100" width={Math.min(lado, alto) - 3} height={Math.min(lado, alto) - 3}>
              <Path d={RABISCOS[f]} stroke="#263449" strokeWidth={f === "pontos" ? 5 : 2.4} strokeLinecap="round" fill="none" />
            </Svg>
          </View>
        ))}
      </View>
    </View>
  );
}

/** Mapa de ideias: tema no centro e balões em volta. */
export function PaginaMapa({ pagina, ctx }: P<"mapa">) {
  const w = LARGURA_UTIL;
  const h = 560;
  const cx = w / 2;
  const cy = h / 2;
  const n = pagina.baloes.length;
  const pos = pagina.baloes.map((_, k) => {
    const a = (-90 + (360 / n) * k) * (Math.PI / 180);
    return [cx + Math.cos(a) * 190, cy + Math.sin(a) * 200] as const;
  });
  return (
    <View>
      <Cabecalho titulo={pagina.titulo} instrucao={pagina.instrucao} ctx={ctx} expressao="pensando" />
      <View style={{ width: w, height: h }}>
        <Svg width={w} height={h} style={{ position: "absolute" }}>
          {pos.map(([x, y], k) => <Path key={k} d={`M${cx} ${cy} L${x} ${y}`} stroke="#9AA4B2" strokeWidth={2} />)}
          <Circle cx={cx} cy={cy} r={70} fill={fundo(ctx, ctx.cor.claro)} stroke={borda(ctx)} strokeWidth={3} />
          {pos.map(([x, y], k) => <Rect key={k} x={x - 82} y={y - 52} width={164} height={104} rx={26} ry={26} fill="#FFFFFF" stroke="#263449" strokeWidth={1.6} />)}
        </Svg>
        <Text style={{ position: "absolute", left: cx - 64, top: cy - 12, width: 128, textAlign: "center", fontFamily: "Fredoka", fontWeight: 600, fontSize: 14 }}>{pagina.centro}</Text>
        {pos.map(([x, y], k) => (
          <Text key={k} style={{ position: "absolute", left: x - 74, top: y - 44, width: 148, fontSize: 11, fontWeight: 700 }}>{pagina.baloes[k]}</Text>
        ))}
      </View>
    </View>
  );
}

/** Cartas para recortar (6 por página, com linhas tracejadas de corte). */
export function PaginaCartasRecortar({ pagina, ctx }: P<"cartas-recortar">) {
  const colunas = pagina.cartas.length > 6 ? 3 : 2;
  const linhas = Math.ceil(pagina.cartas.length / colunas);
  const w = (LARGURA_UTIL - 12 * (colunas - 1)) / colunas;
  const h = Math.min(196, (590 - 12 * (linhas - 1)) / linhas);
  const fig = Math.min(140, h - 40);
  return (
    <View>
      <Cabecalho titulo={pagina.titulo} instrucao={pagina.instrucao} ctx={ctx} expressao="estrela" />
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 12 }}>
        {pagina.cartas.map((c, k) => (
          <View key={k} style={{ width: w, height: h, borderWidth: 1.5, borderStyle: "dashed", borderColor: "#7B8494", borderRadius: 14, alignItems: "center", justifyContent: "center", padding: 10, backgroundColor: fundo(ctx, ctx.cor.claro) }}>
            <VetorPdf desenho={figura(c.figura)} largura={c.texto ? fig - 22 : fig} tinta={ctx.tinta} />
            {c.texto ? <Text style={{ marginTop: 8, fontFamily: "Fredoka", fontWeight: 600, fontSize: 18 }}>{c.texto}</Text> : null}
          </View>
        ))}
      </View>
    </View>
  );
}

export function PaginaCalendario({ pagina, ctx }: P<"calendario">) {
  const col = 5;
  const w = (LARGURA_UTIL - (col - 1) * 6) / col;
  return (
    <View>
      <Cabecalho titulo={pagina.titulo} instrucao={pagina.instrucao} ctx={ctx} expressao="apontando" />
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
        {pagina.dias.map((d) => (
          <View key={d.dia} style={{ width: w, height: 96, borderWidth: 1.4, borderColor: "#263449", borderRadius: 10, padding: 6, backgroundColor: fundo(ctx, d.dia % 2 ? "#FFFDF8" : ctx.cor.claro) }}>
            <Text style={{ fontFamily: "Fredoka", fontWeight: 700, fontSize: 16 }}>{d.dia}</Text>
            <Text style={{ fontSize: 8.5, lineHeight: 1.25 }}>{d.tema}</Text>
            <View style={{ position: "absolute", right: 6, bottom: 6, width: 18, height: 18, borderWidth: 1.4, borderColor: "#263449", borderRadius: 4 }} />
          </View>
        ))}
      </View>
    </View>
  );
}

export function PaginaQuadroConquistas({ pagina, ctx }: P<"quadro-conquistas">) {
  const dias = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];
  const cel = (LARGURA_UTIL - 80) / 7;
  return (
    <View>
      <Cabecalho titulo={pagina.titulo} instrucao={pagina.instrucao} ctx={ctx} expressao="estrela" />
      <View style={{ flexDirection: "row", marginLeft: 80 }}>
        {dias.map((d) => <Text key={d} style={{ width: cel, textAlign: "center", fontSize: 11, fontWeight: 700 }}>{d}</Text>)}
      </View>
      {Array.from({ length: pagina.semanas }, (_, s) => (
        <View key={s} style={{ flexDirection: "row", alignItems: "center", marginTop: 6 }}>
          <Text style={{ width: 80, fontSize: 12, fontWeight: 700 }}>Semana {s + 1}</Text>
          {dias.map((d) => (
            <View key={d} style={{ width: cel, height: cel, alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: "#D9CBB4" }}>
              <VetorPdf desenho={figura("estrela")} largura={cel - 16} tinta="economica" />
            </View>
          ))}
        </View>
      ))}
      <Text style={{ fontFamily: "Fredoka", fontWeight: 600, fontSize: 15, marginTop: 18 }}>Pequenas conquistas para comemorar</Text>
      <View style={{ marginTop: 6, gap: 6 }}>
        {pagina.itens.map((t) => (
          <View key={t} style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
            <View style={{ width: 18, height: 18, borderWidth: 1.6, borderColor: "#263449", borderRadius: 4 }} />
            <Text style={{ fontSize: 12 }}>{t}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

export function PaginaHistoria({ pagina, ctx }: P<"historia">) {
  return (
    <View>
      <Text style={{ fontFamily: "Fredoka", fontWeight: 600, fontSize: 24, color: ctx.tinta === "colorida" ? ctx.cor.forte : "#263449" }}>{pagina.titulo}</Text>
      <View style={{ flexDirection: "row", justifyContent: "center", gap: 18, marginVertical: 14, padding: 10, borderRadius: 18, backgroundColor: fundo(ctx, ctx.cor.claro) }}>
        {pagina.figuras.map((f, k) => <VetorPdf key={k} desenho={figura(f)} largura={120} tinta={ctx.tinta} />)}
      </View>
      {pagina.paragrafos.map((p) => <Text key={p} style={{ fontSize: 15.5, lineHeight: 1.65, marginBottom: 10 }}>{p}</Text>)}
      <View wrap={false} style={{ marginTop: 8, padding: 12, borderRadius: 14, borderWidth: 1.5, borderColor: "#EADFCD" }}>
        <Text style={{ fontFamily: "Fredoka", fontWeight: 600, fontSize: 14, marginBottom: 4 }}>Para conversar</Text>
        {pagina.perguntas.map((q) => <Text key={q} style={{ fontSize: 13, marginBottom: 3 }}>• {q}</Text>)}
        <Text style={{ fontSize: 11.5, marginTop: 6, color: SUAVE }}>{pagina.conversa}</Text>
      </View>
    </View>
  );
}

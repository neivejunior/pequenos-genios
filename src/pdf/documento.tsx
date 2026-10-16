import { Document, Page, Text, View } from "@react-pdf/renderer";
import { genioDrawing } from "@/art/genio";
import type { Caderno, PaginaCaderno } from "@/content/cadernos";
import { MUNDO_POR_SLUG } from "@/content/mundos";
import { TRILHA_FAIXA } from "@/content/tipos";
import { Lista, type Ctx } from "./comum";
import { s, SUAVE } from "./estilos";
import { PaginaColorir, PaginaConte, PaginaCircule, PaginaLabirinto, PaginaLigue, PaginaPadrao } from "./paginas-desafios";
import { PaginaDesenhe, PaginaLista, PaginaRostos, PaginaSituacoes, PaginaTermometro, PaginaTexto } from "./paginas-conversa";
import {
  PaginaCalendario, PaginaCartasRecortar, PaginaCopie, PaginaDiferencas, PaginaEscreva, PaginaHistoria, PaginaMapa, PaginaNumerar,
  PaginaQuadroConquistas, PaginaRabiscos, PaginaTrilha,
} from "./paginas-oficina";
import { VetorPdf, type Tinta } from "./vetor";

function Conteudo({ pagina, ctx }: { pagina: PaginaCaderno; ctx: Ctx }) {
  switch (pagina.tipo) {
    case "ligue": return <PaginaLigue pagina={pagina} ctx={ctx} />;
    case "circule": return <PaginaCircule pagina={pagina} ctx={ctx} />;
    case "padrao": return <PaginaPadrao pagina={pagina} ctx={ctx} />;
    case "conte": return <PaginaConte pagina={pagina} ctx={ctx} />;
    case "colorir": return <PaginaColorir pagina={pagina} ctx={ctx} />;
    case "labirinto": return <PaginaLabirinto pagina={pagina} ctx={ctx} />;
    case "rostos": return <PaginaRostos pagina={pagina} ctx={ctx} />;
    case "desenhe": return <PaginaDesenhe pagina={pagina} ctx={ctx} />;
    case "situacoes": return <PaginaSituacoes pagina={pagina} ctx={ctx} />;
    case "lista": return <PaginaLista pagina={pagina} ctx={ctx} />;
    case "termometro": return <PaginaTermometro pagina={pagina} ctx={ctx} />;
    case "texto": return <PaginaTexto pagina={pagina} ctx={ctx} />;
    case "numerar": return <PaginaNumerar pagina={pagina} ctx={ctx} />;
    case "escreva": return <PaginaEscreva pagina={pagina} ctx={ctx} />;
    case "copie": return <PaginaCopie pagina={pagina} ctx={ctx} />;
    case "diferencas": return <PaginaDiferencas pagina={pagina} ctx={ctx} />;
    case "trilha": return <PaginaTrilha pagina={pagina} ctx={ctx} />;
    case "rabiscos": return <PaginaRabiscos pagina={pagina} ctx={ctx} />;
    case "mapa": return <PaginaMapa pagina={pagina} ctx={ctx} />;
    case "cartas-recortar": return <PaginaCartasRecortar pagina={pagina} ctx={ctx} />;
    case "calendario": return <PaginaCalendario pagina={pagina} ctx={ctx} />;
    case "quadro-conquistas": return <PaginaQuadroConquistas pagina={pagina} ctx={ctx} />;
    case "historia": return <PaginaHistoria pagina={pagina} ctx={ctx} />;
  }
}

function Rodape({ caderno }: { caderno: Caderno }) {
  return (
    <View style={s.rodape} fixed>
      <Text>Pequenos Gênios · {caderno.titulo}</Text>
      <Text render={({ pageNumber, totalPages }) => `${pageNumber} de ${totalPages}`} />
    </View>
  );
}

export function DocumentoCaderno({ caderno, tinta }: { caderno: Caderno; tinta: Tinta }) {
  const mundo = caderno.mundo ? MUNDO_POR_SLUG[caderno.mundo] : null;
  const cor = caderno.universo?.cor ?? mundo?.cor ?? { base: "#4A90E2", forte: "#1F63B4", claro: "#E3EFFC" };
  const selo = caderno.universo?.nome ?? mundo?.nome;
  const ctx: Ctx = { tinta, cor };
  const colorida = tinta === "colorida";
  const faixa = caderno.trilha === "todas" ? "Para a família" : `Para crianças de ${TRILHA_FAIXA[caderno.trilha]}`;
  const tituloCor = colorida ? cor.forte : "#263449";

  return (
    <Document title={`Pequenos Gênios: ${caderno.titulo}`} author="Pequenos Gênios" subject={caderno.descricao} language="pt-BR" creator="Pequenos Gênios">
      <Page size="A4" style={[s.pagina, { paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0, backgroundColor: colorida ? cor.claro : "#FFFFFF" }]}>
        {colorida && <View style={{ position: "absolute", right: -160, bottom: -120, width: 420, height: 420, borderRadius: 210, backgroundColor: cor.base, opacity: 0.5 }} />}
        <View style={{ position: "absolute", top: 24, left: 24, right: 24, bottom: 24, borderRadius: 28, borderWidth: colorida ? 3 : 1.5, borderColor: colorida ? cor.base : "#263449" }} />
        <View style={{ padding: 64, flex: 1 }}>
          <Text style={{ fontFamily: "Fredoka", fontWeight: 600, fontSize: 16, color: tituloCor }}>Pequenos Gênios</Text>
          <Text style={{ fontFamily: "Fredoka", fontWeight: 700, fontSize: 46, lineHeight: 1.05, marginTop: 40, color: tituloCor }}>{caderno.titulo}</Text>
          <Text style={{ fontSize: 16, marginTop: 14, fontWeight: 700 }}>{faixa}{selo ? ` · ${selo}` : ""}</Text>
          <Text style={{ fontSize: 13, marginTop: 8, color: SUAVE, maxWidth: 380 }}>{caderno.descricao}</Text>
          <View style={{ marginTop: "auto", alignItems: "center" }}>
            <VetorPdf desenho={genioDrawing(caderno.tipo === "bonus" ? "lendo" : caderno.mundo === "emocoes" ? "empatia" : "lupa")} largura={290} tinta={tinta} />
          </View>
          <Text style={{ marginTop: 18, fontSize: 12, color: SUAVE }}>Grandes habilidades começam com pequenas descobertas.</Text>
          {caderno.tipo !== "bonus" && (
            <View style={{ marginTop: 18, flexDirection: "row", alignItems: "flex-end", gap: 8 }}>
              <Text style={{ fontSize: 13, fontWeight: 700 }}>Este caderno é de:</Text>
              <View style={{ flex: 1, borderBottomWidth: 1.5, borderColor: "#263449", height: 18 }} />
            </View>
          )}
        </View>
      </Page>

      {caderno.tipo !== "bonus" && (
        <Page size="A4" style={s.pagina}>
          <Text style={[s.titulo, { color: tituloCor }]}>Antes de começar</Text>
          <Text style={s.subtitulo}>Objetivo</Text>
          <Text>{caderno.objetivo}</Text>
          <Text style={s.subtitulo}>Como usar</Text>
          <Lista itens={caderno.comoUsar} />
          <Text style={s.subtitulo}>Materiais</Text>
          <Lista itens={caderno.materiais} />
          <Text style={s.subtitulo}>Recomendações para os responsáveis</Text>
          <Lista itens={caderno.recomendacoes} />
          <Text style={{ marginTop: 20, fontSize: 10.5, color: SUAVE }}>
            Este material propõe brincadeiras e oportunidades de praticar habilidades. Ele não avalia nem diagnostica o desenvolvimento
            e não substitui acompanhamento profissional. Na dúvida, converse com o pediatra.
          </Text>
          <Text style={{ marginTop: 10, fontSize: 10.5, color: SUAVE }}>Imprima em papel A4, no tamanho real (100%).</Text>
          <Rodape caderno={caderno} />
        </Page>
      )}

      {caderno.paginas.map((pagina) => (
        <Page key={pagina.titulo} size="A4" style={s.pagina}>
          <Conteudo pagina={pagina} ctx={ctx} />
          <Rodape caderno={caderno} />
        </Page>
      ))}

      <Page size="A4" style={s.pagina}>
        <View style={{ alignItems: "center", marginTop: 40 }}>
          <VetorPdf desenho={genioDrawing("comemorando")} largura={240} tinta={tinta} />
          <Text style={[s.titulo, { textAlign: "center", marginTop: 20, color: tituloCor, maxWidth: 440 }]}>{caderno.despedida}</Text>
        </View>
        {caderno.continuidade.length > 0 && (
          <>
            <Text style={[s.subtitulo, { marginTop: 36 }]}>Para continuar brincando</Text>
            <Lista itens={caderno.continuidade} />
          </>
        )}
        <Rodape caderno={caderno} />
      </Page>
    </Document>
  );
}

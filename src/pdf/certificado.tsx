import { Document, Page, Text, View } from "@react-pdf/renderer";
import { genioDrawing } from "@/art/genio";
import type { Certificado } from "@/content/certificados";
import { SUAVE, TINTA } from "./estilos";
import { VetorPdf } from "./vetor";

const formatarData = (d: Date) => d.toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "America/Sao_Paulo" });

/** Certificado de participação em A4 deitado, com o nome da criança. */
export function DocumentoCertificado({ certificado, nome, data }: { certificado: Certificado; nome: string; data: Date }) {
  const { cor } = certificado;
  return (
    <Document title={`Certificado - ${nome}`} author="Pequenos Gênios" language="pt-BR">
      <Page size="A4" orientation="landscape" style={{ padding: 28, fontFamily: "Nunito", color: TINTA, backgroundColor: cor.claro }}>
        <View style={{ flex: 1, borderWidth: 3, borderColor: cor.base, borderRadius: 26, backgroundColor: "#FFFFFF", padding: 36, flexDirection: "row", alignItems: "center", gap: 28 }}>
          <View style={{ width: 200, alignItems: "center" }}>
            <VetorPdf desenho={genioDrawing("comemorando")} largura={190} tinta="colorida" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 13, fontWeight: 700, color: cor.forte }}>Pequenos Gênios</Text>
            <Text style={{ fontFamily: "Fredoka", fontWeight: 700, fontSize: 34, color: cor.forte, marginTop: 6 }}>Certificado de Participação</Text>
            <Text style={{ fontSize: 15, marginTop: 22 }}>Este certificado é para</Text>
            <Text style={{ fontFamily: "Fredoka", fontWeight: 700, fontSize: 40, marginTop: 4, paddingBottom: 6, borderBottomWidth: 2, borderColor: cor.base }}>{nome}</Text>
            <Text style={{ fontSize: 16, lineHeight: 1.5, marginTop: 16 }}>{certificado.motivo}</Text>
            <Text style={{ fontSize: 13, color: SUAVE, marginTop: 10 }}>Grandes habilidades começam com pequenas descobertas.</Text>
            <View style={{ flexDirection: "row", gap: 40, marginTop: 34 }}>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 14, fontWeight: 700 }}>{formatarData(data)}</Text>
                <Text style={{ fontSize: 11, color: SUAVE, marginTop: 4, borderTopWidth: 1, borderColor: "#9AA4B2", paddingTop: 4 }}>Data</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 14 }}> </Text>
                <Text style={{ fontSize: 11, color: SUAVE, marginTop: 4, borderTopWidth: 1, borderColor: "#9AA4B2", paddingTop: 4 }}>Assinatura de quem brincou junto</Text>
              </View>
            </View>
          </View>
        </View>
      </Page>
    </Document>
  );
}

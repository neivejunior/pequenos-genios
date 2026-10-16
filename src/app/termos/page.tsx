import type { Metadata } from "next";
import { connection } from "next/server";
import { PaginaTexto } from "@/components/pagina-texto";
import { getOperador } from "@/lib/env";

export const metadata: Metadata = { title: "Termos de uso" };

export default async function TermosPage() {
  await connection();
  const op = getOperador();
  const quem = op.nome ? `${op.nome}${op.documento ? ` (${op.documento})` : ""}` : "a empresa responsável pela venda do Pequenos Gênios";

  return (
    <PaginaTexto titulo="Termos de uso" expressao="apresentando" atualizado="16 de outubro de 2026">
      <p>Estes termos explicam como funciona o acesso ao Pequenos Gênios, oferecido por {quem}. Ao usar o aplicativo, você concorda com eles.</p>

      <h2>O que você recebe</h2>
      <p>
        Com o pagamento único confirmado pela plataforma de pagamento, o responsável recebe acesso à plataforma digital com
        atividades interativas, brincadeiras orientadas, jornada de 30 dias e materiais em PDF para uso da família. Não há
        mensalidade nem cobranças recorrentes.
      </p>

      <h2>Uso pessoal e familiar</h2>
      <p>
        O acesso é pessoal e destinado ao uso com as crianças da sua família. Você pode imprimir os materiais quantas vezes
        quiser para esse uso. Não é permitido revender, redistribuir ou publicar o conteúdo, nem compartilhar o seu link de acesso.
      </p>

      <h2>Supervisão de um adulto</h2>
      <p>
        As atividades foram pensadas para serem feitas com a participação de um adulto, que deve observar as orientações de
        segurança, adaptar as brincadeiras à criança e interromper qualquer atividade que gere desconforto.
      </p>

      <h2>O que o aplicativo não é</h2>
      <p>
        O Pequenos Gênios oferece experiências de brincadeira e oportunidades de praticar habilidades adequadas à idade.
        Ele não mede inteligência, não avalia nem diagnostica o desenvolvimento e não substitui acompanhamento pediátrico,
        fonoaudiológico, psicológico ou pedagógico. Diante de preocupações persistentes, procure um profissional.
      </p>

      <h2>Cancelamento e reembolso</h2>
      <p>
        Pedidos de reembolso seguem as regras e prazos da plataforma em que a compra foi feita e o Código de Defesa do
        Consumidor. Com o reembolso ou estorno confirmado, o acesso é encerrado.
      </p>

      <h2>Disponibilidade e atualizações</h2>
      <p>
        Trabalhamos para manter o aplicativo disponível e podemos atualizar ou melhorar o conteúdo. Mudanças importantes
        nestes termos serão comunicadas no aplicativo.
      </p>

      <h2>Contato</h2>
      <p>
        {op.email
          ? <>Fale com a gente em <a className="font-bold text-azul-forte underline" href={`mailto:${op.email}`}>{op.email}</a>.</>
          : "Use o canal de suporte informado na página de compra."}
      </p>
    </PaginaTexto>
  );
}

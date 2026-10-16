import type { Metadata } from "next";
import { connection } from "next/server";
import { PaginaTexto } from "@/components/pagina-texto";
import { getOperador } from "@/lib/env";

export const metadata: Metadata = { title: "Política de privacidade" };

export default async function PrivacidadePage() {
  await connection();
  const op = getOperador();
  const quem = op.nome ? `${op.nome}${op.documento ? ` (${op.documento})` : ""}` : "a empresa responsável pela venda do Pequenos Gênios";

  return (
    <PaginaTexto titulo="Política de privacidade" expressao="empatia" atualizado="16 de outubro de 2026">
      <p>
        O Pequenos Gênios é usado por famílias com crianças. Por isso, coletamos o mínimo de dados possível e tratamos as
        informações das crianças com cuidado redobrado, no melhor interesse delas e de acordo com a Lei Geral de Proteção de
        Dados (LGPD, Lei nº 13.709/2018). O controlador dos dados é {quem}.
      </p>

      <h2>Quem usa a conta</h2>
      <p>A conta pertence ao responsável adulto que comprou o acesso. Crianças não têm conta própria, não fazem login e não conversam com ninguém pelo aplicativo.</p>

      <h2>Quais dados guardamos</h2>
      <ul>
        <li><strong>Do responsável:</strong> e-mail (para login e comunicação de acesso), data do último acesso e preferências do aplicativo (narração e movimento).</li>
        <li><strong>Da compra:</strong> código da transação, produto e situação do pedido, recebidos da plataforma de pagamento. Não recebemos nem guardamos dados de cartão.</li>
        <li><strong>Da criança:</strong> apenas nome ou apelido escolhido por você, idade (de 2 a 7 anos), habilidades que você quer estimular, tempo preferido, atividades concluídas, favoritas e dias da jornada marcados.</li>
        <li><strong>Técnicos:</strong> um cookie de sessão para manter você conectado e registros de segurança sem conteúdo pessoal (por exemplo, contagem de pedidos de link para evitar abusos).</li>
      </ul>
      <p>Não pedimos nome completo, foto, data de nascimento, escola, localização, microfone ou câmera da criança.</p>

      <h2>Para que usamos</h2>
      <ul>
        <li>Liberar e manter o acesso que você comprou.</li>
        <li>Mostrar atividades adequadas à idade e às escolhas que você fez.</li>
        <li>Guardar o histórico e a jornada para você acompanhar a participação.</li>
        <li>Enviar o link de acesso e avisos sobre a sua conta.</li>
      </ul>
      <p>
        O aplicativo não avalia, não rotula e não diagnostica crianças. Não criamos perfis psicológicos, não vendemos dados,
        não exibimos anúncios e não fazemos publicidade direcionada a crianças.
      </p>

      <h2>Com quem compartilhamos</h2>
      <p>
        Apenas com fornecedores necessários para o serviço funcionar, que tratam os dados conforme nossas instruções:
        hospedagem do aplicativo e do banco de dados, envio de e-mails e a plataforma de pagamento (que nos informa sobre a compra).
      </p>

      <h2>Por quanto tempo</h2>
      <p>
        Mantemos os dados enquanto a conta estiver ativa. Você pode apagar o perfil de uma criança a qualquer momento em
        Perfil, e o histórico dela é apagado junto. Para apagar toda a conta, entre em contato pelo canal de suporte.
        Registros de compra podem ser mantidos pelo prazo exigido em lei.
      </p>

      <h2>Seus direitos</h2>
      <p>
        Você pode pedir acesso, correção, portabilidade e exclusão dos seus dados e dos dados das crianças sob sua
        responsabilidade, além de informações sobre o compartilhamento.
        {op.email ? <> Escreva para <a className="font-bold text-azul-forte underline" href={`mailto:${op.email}`}>{op.email}</a>.</> : " Use o canal de suporte informado na página de compra."}
      </p>

      <h2>Segurança</h2>
      <p>
        O acesso é feito por link de uso único, as sessões ficam em cookie protegido, os tokens são guardados apenas como
        códigos irreversíveis e cada pedido verifica se o perfil infantil pertence à sua conta.
      </p>
    </PaginaTexto>
  );
}

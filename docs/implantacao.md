# Como colocar o Pequenos Gênios no ar

Caminho recomendado: banco no **Supabase**, app na **Vercel**, e-mails pelo **Resend**, vendas na **Hotmart**. Todos têm plano gratuito para começar.

## 1. Banco de dados (Supabase)

1. Crie um projeto em supabase.com (região São Paulo).
2. Em **Project Settings → Database → Connection string**, copie:
   - a conexão **Transaction pooler** (porta 6543) → será o `DATABASE_URL`;
   - a conexão **Session/Direct** (porta 5432) → será o `DATABASE_URL_UNPOOLED`.
3. No seu computador, com as duas variáveis no `.env.local`, rode uma vez:
   ```bash
   pnpm db:migrate
   ```
   Isso cria as tabelas. Repita sempre que houver migration nova no repositório.

O app usa o Supabase só como PostgreSQL. Não é preciso configurar Auth nem Storage do Supabase.

## 2. E-mail (Resend)

1. Crie uma conta em resend.com e verifique o seu domínio (registros DNS que o Resend mostra).
2. Gere uma API key → `RESEND_API_KEY`.
3. Defina o remetente → `EMAIL_FROM="Pequenos Gênios <acesso@seudominio.com.br>"`.

Sem isso, o login em produção mostra "Não conseguimos enviar o e-mail agora".

## 3. Hospedagem (Vercel)

1. Em vercel.com, **Add New → Project** e importe o repositório `pequenos-genios` do GitHub.
2. Em **Environment Variables**, cadastre:

| Variável | Valor |
|---|---|
| `DATABASE_URL` | conexão pooler do Supabase |
| `DATABASE_URL_UNPOOLED` | conexão direta do Supabase |
| `APP_URL` | endereço final, ex.: `https://app.pequenosgenios.com.br` |
| `RESEND_API_KEY`, `EMAIL_FROM` | do passo 2 |
| `HOTMART_HOTTOK` | do passo 4 |
| `HOTMART_PRODUCT_IDS` | opcional: ID antigo do produto principal. O certo agora é ligar cada produto no `/admin` |
| `ADMIN_EMAILS` | seu e-mail (entra sem compra) |
| `EMPRESA_NOME`, `EMPRESA_DOCUMENTO`, `SUPPORT_EMAIL` | aparecem em Termos, Privacidade e Ajuda |
| `LOG_LEVEL` | `info` |

3. Faça o deploy. Depois, em **Settings → Domains**, ligue o seu domínio.

## 4. Vendas (Hotmart)

O app tem quatro produtos, cada um com a sua própria permissão: Pequenos Gênios (principal), Pequenos Comunicadores, Matemática Divertida e Little Geniuses. Quem compra um produto recebe só aquele produto.

1. Crie cada produto na Hotmart (pagamento único) com o **mesmo preço** que aparece no app.
2. Entre em `https://SEU-DOMINIO/admin` com um e-mail de `ADMIN_EMAILS`. Em cada produto, preencha o **ID do produto na Hotmart** e o **link do checkout**. Sem esses dois campos o produto aparece como "Checkout pendente" e o botão de compra fica desativado ("Compra ainda não disponível").
3. Em **Ferramentas → Webhook (API e notificações)**, crie **uma** configuração para todos os produtos:
   - **URL:** `https://SEU-DOMINIO/api/webhooks/hotmart`
   - **Versão:** 2.0.0
   - **Eventos:** Compra aprovada, Compra completa, Boleto impresso, Compra cancelada, Compra reembolsada, Chargeback, Compra atrasada, Compra expirada.
4. Na aba **Autenticação**, copie o **Hottok** → `HOTMART_HOTTOK` (e refaça o deploy na Vercel).
5. Use o botão de **teste** da Hotmart: o app responde `200` e registra o evento. Um Hottok errado recebe `401`.
6. Página de obrigado:
   - produto principal: `https://SEU-DOMINIO/entrar`, com a instrução "Entre com o mesmo e-mail da compra";
   - universos: `https://SEU-DOMINIO/universos/<slug>/conhecer?retorno=1` (o admin mostra o endereço certo de cada um). A página se atualiza sozinha até a confirmação chegar.

### Como a compra encontra a conta certa

- **Pelo botão do app:** antes de abrir o checkout, o app registra uma intenção de compra e manda o código dela no parâmetro `sck` do link. A Hotmart devolve esse código no webhook, e o universo é liberado na conta de quem clicou, mesmo que o pagamento use outro e-mail.
- **Pelo funil (upsell, order bump, página de vendas):** a liberação vai para o e-mail do comprador. Se for o mesmo e-mail da conta, aparece sozinho. Se for outro, libere em **/admin → Permissões → Conceder acesso**.
- O retorno do navegador nunca libera nada. Só o webhook com o Hottok correto libera.

### O que acontece em cada evento

| Evento | Efeito |
|---|---|
| Compra aprovada / completa | libera **só o produto comprado** e envia e-mail (boas-vindas no principal, "Novo universo desbloqueado" nos outros) |
| Boleto impresso | registra a compra como "aguardando pagamento"; o universo mostra "Aguardando confirmação de pagamento" e nada é liberado |
| Compra atrasada / expirada | registra como "pagamento não aprovado"; nada é liberado e o botão de compra volta |
| Reembolso / chargeback / cancelamento | revoga o acesso ligado àquela compra, sem mexer nos outros produtos |
| Evento repetido | ignorado (idempotente) |
| Evento atrasado, mais antigo que o último | ignorado, não reativa compra reembolsada |
| Produto que não está ligado a nenhum universo no admin | ignorado |

Se a pessoa tiver outra compra ativa do mesmo produto, ela continua com acesso. No admin, um aviso aparece quando o valor pago na última compra aprovada é diferente do preço exibido.

### Wiapy (se for usar)

A estrutura de produtos, permissões e intenções de compra não depende da plataforma. A Wiapy entra como um novo conector de webhook ao lado do da Hotmart, usando a documentação de webhook dela. Até lá, não há nada da Wiapy configurado.

## 5. Conferir depois do deploy

- Abra `/entrar` com o seu e-mail de administrador e receba o link.
- Faça uma compra de teste (ou use `pnpm acesso:conceder email` apontando para o banco de produção) e entre com o e-mail do comprador.
- Baixe um caderno na Biblioteca e confira a impressão em A4.

## Liberar acesso manualmente

Para presentes ou suporte, com `DATABASE_URL` de produção no `.env.local`:

```bash
pnpm acesso:conceder pessoa@exemplo.com                 # produto principal
pnpm acesso:conceder pessoa@exemplo.com little_geniuses # um universo
```

Ou, sem terminal, em `/admin → Permissões`. No banco local embutido (sem `DATABASE_URL`), pare o `pnpm dev` antes de rodar o comando.

## Antes de vender

- Peça a revisão de um profissional para os Termos de uso e a Política de privacidade (`/termos`, `/privacidade`).
- Preencha `EMPRESA_NOME`, `EMPRESA_DOCUMENTO` e `SUPPORT_EMAIL`.
- Os universos adicionais têm só a primeira parte do conteúdo (14 dias de cada programa e 2 dos 8 mundos de inglês). A página de apresentação descreve o produto completo, então só ligue o checkout deles quando o conteúdo prometido estiver pronto, ou ajuste a descrição no admin.

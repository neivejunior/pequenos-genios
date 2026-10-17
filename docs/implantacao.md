# Como colocar o Pequenos Gênios no ar

Caminho recomendado: banco no **Supabase**, app na **Vercel**, e-mails pelo **Resend**, vendas na **Wiapy**. Todos têm plano gratuito para começar.

## 1. Banco de dados (Supabase)

1. Crie um projeto em supabase.com (região São Paulo).
2. Em **Project Settings → Database → Connection string**, copie:
   - a conexão **Transaction pooler** (porta 6543) → será o `DATABASE_URL`;
   - a conexão **Session/Direct** (porta 5432) → será o `DATABASE_URL_UNPOOLED`.
3. As tabelas são criadas sozinhas no deploy da Vercel (o script `vercel-build` roda `drizzle-kit migrate` antes do build). Não precisa rodar nada no seu computador.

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
| `WIAPY_TOKEN` | do passo 4 |
| `ADMIN_EMAILS` | seu e-mail (entra sem compra) |
| `EMPRESA_NOME`, `EMPRESA_DOCUMENTO`, `SUPPORT_EMAIL` | aparecem em Termos, Privacidade e Ajuda |
| `LOG_LEVEL` | `info` |

3. Faça o deploy. Depois, em **Settings → Domains**, ligue o seu domínio.
4. A região das funções fica em `vercel.json` (`regions`) e deve ser a mesma do banco. Hoje é `pdx1` (Oregon), par do Supabase em `us-west-2`. Se o banco mudar de região, troque esse código (São Paulo é `gru1`).

## 4. Vendas (Wiapy)

O app tem quatro produtos, cada um com a sua própria permissão: Pequenos Gênios (principal), Pequenos Comunicadores, Matemática Divertida e Little Geniuses. Quem compra um produto recebe só aquele produto.

1. Na Wiapy, crie cada produto (tipo **Externo**, porque o acesso é entregue pelo app) e um checkout para cada um, com o **mesmo preço** que aparece no app.
2. Entre em `https://SEU-DOMINIO/admin` com um e-mail de `ADMIN_EMAILS`. Em cada produto, preencha o **ID do produto na Wiapy** e o **link do checkout**. Sem esses dois campos o produto aparece como "Checkout pendente" e o botão de compra fica desativado ("Compra ainda não disponível"). Compras de produtos sem ID ligado são ignoradas.
3. Crie um token longo e aleatório (por exemplo, num gerador de senhas, só letras e números) e cadastre como `WIAPY_TOKEN` na Vercel. Refaça o deploy.
4. Na integração de **Webhook** da Wiapy, use:
   - **URL:** `https://SEU-DOMINIO/api/webhooks/wiapy`
   - **Token:** o mesmo valor de `WIAPY_TOKEN` (a Wiapy envia no cabeçalho `Authorization`).
5. Faça uma compra de teste. O app responde `200` e registra o evento. Um token errado recebe `401`.
6. Página de obrigado:
   - produto principal: `https://SEU-DOMINIO/entrar`, com a instrução "Entre com o mesmo e-mail da compra";
   - universos: `https://SEU-DOMINIO/universos/<slug>/conhecer?retorno=1` (o admin mostra o endereço certo de cada um). A página se atualiza sozinha até a confirmação chegar.

### Como a compra encontra a conta certa

- **Pelo botão do app:** antes de abrir o checkout, o app registra uma intenção de compra e manda o código dela no parâmetro `utm_content` do link. Se a Wiapy devolver esse valor em `tracking.utm_content` no webhook, o universo é liberado na conta de quem clicou, mesmo que o pagamento use outro e-mail. **A confirmar na primeira compra de teste:** a documentação da Wiapy lista o campo, mas não diz se ele vem do link do checkout. Se não vier, vale a regra do e-mail abaixo.
- **Pelo funil (upsell, order bump, página de vendas):** a liberação vai para o e-mail do comprador. Se for o mesmo e-mail da conta, aparece sozinho. Se for outro, libere em **/admin → Permissões → Conceder acesso**.
- O retorno do navegador nunca libera nada. Só o webhook com o token correto libera.

### O que acontece em cada status (`payment.status`)

| Status | Efeito |
|---|---|
| `paid` | libera **os produtos da compra** que estão ligados no admin (com order bump, mais de um) e envia e-mail (boas-vindas no principal, "Novo universo desbloqueado" nos outros) |
| `unpaid` (Pix gerado) | registra como "aguardando pagamento"; o universo mostra "Aguardando confirmação de pagamento" e nada é liberado |
| `credit_card_declined` | registra como "cartão recusado"; nada é liberado e o botão de compra volta |
| `refunded` / `chargedback` | revoga o acesso ligado àquela compra, sem mexer nos outros produtos |
| Carrinho abandonado (sem `payment`) | ignorado |
| Mesma compra com o mesmo status | ignorada (idempotente) |
| Notificação atrasada, mais antiga que a última | ignorada, não reativa compra reembolsada |
| Produto que não está ligado a nenhum universo no admin | ignorado |

Se a pessoa tiver outra compra ativa do mesmo produto, ela continua com acesso. No admin, um aviso aparece quando o valor pago na última compra aprovada é diferente do preço exibido.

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

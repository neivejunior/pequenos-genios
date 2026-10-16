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
| `HOTMART_PRODUCT_IDS` | ID do produto na Hotmart |
| `ADMIN_EMAILS` | seu e-mail (entra sem compra) |
| `EMPRESA_NOME`, `EMPRESA_DOCUMENTO`, `SUPPORT_EMAIL` | aparecem em Termos, Privacidade e Ajuda |
| `LOG_LEVEL` | `info` |

3. Faça o deploy. Depois, em **Settings → Domains**, ligue o seu domínio.

## 4. Vendas (Hotmart)

1. Crie o produto (pagamento único, R$27). Anote o **ID do produto** → `HOTMART_PRODUCT_IDS`.
2. Em **Ferramentas → Webhook (API e notificações)**, crie uma configuração:
   - **URL:** `https://SEU-DOMINIO/api/webhooks/hotmart`
   - **Versão:** 2.0.0
   - **Eventos:** Compra aprovada, Compra completa, Compra reembolsada, Chargeback, Compra cancelada.
3. Na aba **Autenticação**, copie o **Hottok** → `HOTMART_HOTTOK` (e refaça o deploy na Vercel).
4. Use o botão de **teste** da Hotmart: o app responde `200` e registra o evento. Um Hottok errado recebe `401`.
5. Na página de obrigado / área de membros da Hotmart, coloque o link `https://SEU-DOMINIO/entrar` com a instrução: "Entre com o mesmo e-mail da compra".

### O que acontece em cada evento

| Evento | Efeito |
|---|---|
| Compra aprovada / completa | libera o acesso do e-mail do comprador e envia e-mail de boas-vindas |
| Reembolso / chargeback / cancelamento | revoga o acesso ligado àquela compra |
| Evento repetido | ignorado (idempotente) |
| Evento atrasado, mais antigo que o último | ignorado, não reativa compra reembolsada |
| Produto fora de `HOTMART_PRODUCT_IDS` | ignorado |

Se a pessoa tiver outra compra ativa, ela continua com acesso.

## 5. Conferir depois do deploy

- Abra `/entrar` com o seu e-mail de administrador e receba o link.
- Faça uma compra de teste (ou use `pnpm acesso:conceder email` apontando para o banco de produção) e entre com o e-mail do comprador.
- Baixe um caderno na Biblioteca e confira a impressão em A4.

## Liberar acesso manualmente

Para presentes ou suporte, com `DATABASE_URL` de produção no `.env.local`:

```bash
pnpm acesso:conceder pessoa@exemplo.com
```

## Antes de vender

- Peça a revisão de um profissional para os Termos de uso e a Política de privacidade (`/termos`, `/privacidade`).
- Preencha `EMPRESA_NOME`, `EMPRESA_DOCUMENTO` e `SUPPORT_EMAIL`.

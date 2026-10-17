# Código e arquitetura

## Stack efetiva

Next.js 16.4.2 (App Router, Turbopack) · React 19.3 · TypeScript 5.9 strict · Tailwind CSS 4 · Drizzle ORM 0.45 com `pg` (produção) e PGlite 0.5 (desenvolvimento e testes) · Zod 4 · Pino 10 · @react-pdf/renderer 4.9 · Vitest 5. Node.js 22, pnpm 10, pacote ESM.

## Mapa do código

```
src/
  app/                  rotas (App Router)
    (app)/              área logada com navegação: inicio, atividades, mundos, jornada, biblioteca, perfil
    acoes/              Server Actions (auth.ts, familia.ts)
    api/pdf/[slug]      gera o PDF do caderno (sessão obrigatória)
    api/webhooks/wiapy    recebe eventos da Wiapy
    boas-vindas/, entrar/, ajuda/, termos/, privacidade/, acesso-encerrado/
  art/                  arte vetorial em dados: mascote Gênio (12 expressões) e figuras
  components/           UI (ui.tsx, cartoes.tsx, navegação), jogos/ (11 mecânicas), atividade/ (player, narração)
  content/              conteúdo pedagógico: atividades/, mundos, jornada, cadernos/ (inclui bônus), historias/, certificados
  db/                   schema Drizzle e conexão única
  lib/                  env, logger, recomendação, utilidades
  pdf/                  documento e layouts de página dos cadernos
  server/               auth, sessão, acesso, Wiapy, família (camada de dados)
drizzle/                SQL versionado
scripts/                banco local, liberar acesso, exportar PDFs, verificação das regras de lint
```

## Fronteiras e fluxo

- **Conteúdo é código.** Atividades, jornada e cadernos são módulos TypeScript tipados, validados por testes. Não há I/O para ler conteúdo. O painel de edição pela tela fica para a Onda 3; as tabelas `activities` e afins do briefing ainda não existem por isso.
- **Arte única.** `src/art/vector.ts` define um formato vetorial próprio; o mesmo desenho vira SVG na tela e vetor no PDF. A versão econômica do PDF troca preenchimentos por contornos.
- **Autorização no servidor.** Páginas e ações chamam `requireUser()` (`src/server/session.ts`). Funções de `src/server/familia.ts` sempre recebem o `userId` da sessão e filtram por `parent_user_id`. Componentes `.tsx` de `app/` e `components/` não acessam o banco (regra de lint `quality/no-direct-data-access`).
- **Contexto por requisição.** `contextoFamilia()` (React `cache`) lê sessão, criança ativa e histórico uma vez por requisição.
- **Recomendação** (`src/lib/recomendacao.ts`): pontua atividades da trilha por idade exata, objetivos, tempo e histórico recente, com variação estável por dia. Não infere nada sobre a criança.

### Acesso

1. Wiapy → `POST /api/webhooks/wiapy` com o token no cabeçalho `Authorization` (`WIAPY_TOKEN`). Comparação em tempo constante. Evento registrado em `webhook_events` (único por pagamento + status); um pedido por produto da compra (order bump libera cada produto ligado no admin) dentro de uma transação com `orders` e `access_entitlements`.
2. `/entrar`: pede link. Limite de 5 pedidos por e-mail e 20 por IP a cada 15 minutos (chaves com hash). Resposta igual para quem tem ou não acesso.
3. Link (20 min, uso único, só o hash fica no banco) abre `/entrar/verificar`; a entrada só acontece no clique do botão (protege contra leitores de e-mail que visitam links).
4. Sessão: cookie `pg_sessao` httpOnly, SameSite=Lax, Secure em produção, 30 dias; só o hash no banco. Cada requisição reconfere se o acesso continua ativo; revogado → `/acesso-encerrado`.

## Dados e migrations

Tabelas: `users`, `sessions`, `login_tokens`, `auth_attempts`, `orders`, `access_entitlements`, `webhook_events`, `child_profiles`, `activity_completions`, `activity_favorites`, `journey_progress`, `pdf_downloads`.

- Perfil infantil guarda só apelido, idade (2–7, com `CHECK`), objetivos, tempo e cor. Exclusão apaga em cascata histórico, favoritos e jornada.
- `journey_progress` tem chave (criança, trilha, dia): ao mudar a idade de faixa, a jornada da nova trilha começa limpa.
- `webhook_events` não guarda o corpo do evento nem dados pessoais.
- SQL em `drizzle/`; gerar com `pnpm db:generate`, aplicar com `pnpm db:migrate`. Em desenvolvimento, `pnpm db:local` aplica no PGlite.

## Decisões

| Decisão | Motivo |
|---|---|
| `cacheComponents` desligado | Quase toda página lê sessão e dados da criança; renderização por requisição evita risco de cache de dados de uma família para outra. |
| Login por link mágico próprio | Sem senha para o comprador lembrar; menos superfície que um provedor externo; só hash de tokens no banco. |
| PGlite no desenvolvimento e nos testes | Testes com SQL real e migrations reais, sem credenciais nem Docker. Nunca usado em produção. |
| `@react-pdf/renderer` | PDFs vetoriais A4 gerados sob demanda a partir do mesmo conteúdo do app. |
| Narração com Web Speech API | Sem custo e sem envio de dados; o botão só aparece se houver voz em português. |
| `"type": "module"` | O gerador de PDF depende de pacotes só ESM; scripts com `tsx` precisam rodar como ESM. |

## Manutenção

Atualize este arquivo ao mudar rotas, fronteiras, schema ou decisões.

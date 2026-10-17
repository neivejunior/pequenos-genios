# Qualidade

## Comandos

| Comando | O que prova |
|---|---|
| `pnpm lint` | presets Next/TypeScript, teto de 350 linhas (900 para arquivos de conteúdo), sem `console` no app, sem acesso direto ao banco em componentes, `update/delete` do Drizzle sempre com `where` |
| `pnpm lint:rules` | as regras locais de lint continuam funcionando |
| `pnpm typecheck` | gera os tipos de rotas e roda `tsc` strict |
| `pnpm test` | 125 testes (Vitest) |
| `pnpm build` | build de produção sem credenciais |
| `pnpm check` | todos acima, em sequência |

## Regras de base

- TypeScript strict e presets oficiais do framework.
- Teto de 350 linhas e organização proporcional ao comportamento.
- Logger estruturado no servidor, com redação de segredos; dados não acessados diretamente pela apresentação.
- Drizzle com guarda contra `update`/`delete` sem `where`; migrations revisadas.
- Validação de entradas (Zod) e de ambiente; erros públicos sem detalhes internos.

## Estratégia de testes

| Arquivo | Cobre |
|---|---|
| `src/content/conteudo.test.ts` | 180 atividades completas, 30 por mundo e 15 por trilha, ao menos 14 mecânicas, figuras existentes, respostas válidas, labirintos com saída, jornada de 30 dias por trilha e adequada a cada idade de 2 a 7 |
| `src/server/wiapy.test.ts` | token obrigatório (também como Bearer), liberação com valor pago, idempotência, reembolso, chargeback, notificação atrasada, outra compra ativa, produto não ligado, carrinho abandonado, payload inválido, sem dados pessoais no log de eventos; com vários produtos: libera só o SKU comprado, order bump libera e revoga os dois, intenção de checkout (`utm_content`) liga a compra à conta, Pix pendente e cartão recusado não liberam, reembolso de um universo não mexe no principal |
| `src/db/rls.test.ts` | toda tabela pública com RLS ligado (tranca a Data API do Supabase) |
| `src/server/auth.test.ts` | link de uso único, expiração, resposta neutra para não clientes, limite de pedidos, administrador, revogação, logout, produção sem e-mail não exibe link |
| `src/server/familia.test.ts` | perfis por idade, isolamento entre responsáveis, histórico, favoritos, jornada, exclusão em cascata, troca de trilha, limite de crianças, resumo da família e downloads só do próprio responsável |
| `src/lib/recomendacao.test.ts` | recomendação por idade exata, objetivos, tempo e histórico; frase de equilíbrio sem avaliar a criança |
| `src/pdf/pdf.test.ts` | todos os cadernos e bônus geram PDF A4 válido, nas duas versões, sem páginas extras; figuras e referências válidas; certificados em A4 deitado com nome sanitizado |
| `src/content/historias/historias.test.ts` | 30 histórias, 15 por trilha, 5 por mundo, uma pergunta cada, figuras válidas |
| `src/content/universos/universos.test.ts` | os 4 produtos do banco têm conteúdo; 364 atividades dos universos completas, programas de 60 e 90 dias e 8 mundos inteiros, sem títulos repetidos, sem colidir com o principal; programas e mundos por trilha; PDFs exclusivos |
| `src/server/produtos.test.ts` | estados (bloqueado, liberado, aguardando, recusado, despublicado), "novo universo" uma vez, exigência do produto no servidor, checkout com `utm_content`, sem link sem checkout, progresso separado e só da própria família |
| `src/lib/conquistas.test.ts` | conquistas por atividades distintas, mundos, repetição, favoritos e jornada |
| `src/lib/*.test.ts`, `src/db` | ambiente e logger do toolkit |

Os testes de banco usam PGlite em memória com as migrations reais (SQL de verdade, sem mocks de banco).

### Verificação manual feita na Onda 1

Navegador headless (Chromium), 390×844 e 1280×900: login, boas-vindas completa, início, catálogo, mundo, jornada, perfil, biblioteca, abertura das 180 atividades sem erros de console, histórias, conquistas, Espaço da Família, certificados, partida completa de uma atividade com registro no histórico e na jornada, rota de PDF (200 com sessão, 401 sem sessão, 404 inexistente). Revisão visual das páginas de todos os cadernos rasterizados.

## Revisão após implementação ou correção

1. `pnpm check`.
2. UI: conferir no celular e no desktop, teclado e movimento reduzido.
3. Conteúdo novo: rodar `pnpm pdfs:gerar` e olhar as páginas.

## Dependências e entrega

- `pnpm audit --prod` antes de publicar; registrar advisories sem correção.
- Não trocar versões estáveis por prerelease.

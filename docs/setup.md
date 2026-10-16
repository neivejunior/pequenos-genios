# Setup e evidências

## Origem e contexto

- Projeto criado em 16/10/2026 com o Vibe Coding Toolkit, revisão `f13bb354363dafef8ce8d8f605856cc9e1cc52cc` (prompt 11).
- Base gerada com `create-next-app@16.4.2` (App Router, TypeScript, Tailwind, ESLint, `src/`, alias `@/*`, pnpm).
- Ambiente: Linux, Node.js 22.22, pnpm 10.28.

## Decisões e fontes

| Decisão | Motivo | Fonte |
|---|---|---|
| `cacheComponents: false` (o scaffold ativava) | Páginas por família e criança; evita cache de dados pessoais entre requisições | `node_modules/next/dist/docs/01-app/02-guides/authentication-with-cache-components.md` |
| PGlite quando falta `DATABASE_URL`, fora de produção | Desenvolvimento e testes com PostgreSQL real sem credenciais | Toolkit, `docs/06-project-defaults.md` (engine SQL embarcado permitido nos testes) |
| `"type": "module"` | `@react-pdf/*` é só ESM; scripts `tsx` precisam importar como ESM | Erro `ERR_PACKAGE_PATH_NOT_EXPORTED` em `@react-pdf/hyphenate` com CJS |
| `X-Frame-Options: SAMEORIGIN` | Permite a pré-visualização do PDF em `iframe` do próprio site | Cabeçalhos em `next.config.ts` |
| Fontes locais (Fontsource) | Build e PDF sem depender de rede | `@fontsource/nunito`, `@fontsource/fredoka` |
| Webhook Hotmart v2 com `X-HOTMART-HOTTOK` e fallback `hottok` no corpo | Compatível com as versões de webhook da Hotmart | Documentação de integrações da Hotmart (eventos `PURCHASE_*`) |

## Componentes

| Componente | Ação e motivo | Escopo | Estado e evidência |
|---|---|---|---|
| Núcleo Next (Drizzle, `pg`, Zod, `server-only`, Pino, `clsx`/`tailwind-merge`, Vitest) | Instalado conforme o toolkit; templates de `db`, `env`, `logger`, `utils` adaptados | Projeto | Validado: `pnpm check` |
| Quality gates ESLint (`eslint-rules/`, teto 350 linhas, logger, fronteira de dados, guardas Drizzle) | Copiados do toolkit; conteúdo pedagógico com teto 900 linhas por ser tabela de dados | Projeto | Validado: `pnpm lint`, `pnpm lint:rules` |
| Skills Vercel: `vercel-react-best-practices`, `vercel-composition-patterns`, `web-design-guidelines`, `writing-guidelines`, `vercel-react-view-transitions`, `vercel-optimize`, `deploy-to-vercel`, `vercel-cli-with-tokens`, `find-skills` | Instaladas com `npx skills@latest … --agent claude-code` | Projeto (`.claude/skills/`, `skills-lock.json`) | Arquivos presentes; descoberta pelo cliente não testada nesta sessão |
| `vercel-react-native-skills` | Não instalada: produto só web | — | Não aplicável |
| Context7, Graphify, RTK, Superpowers, Ponytail, Caveman | Não configurados nesta sessão de nuvem (cliente sem esses plugins) | — | Pendente: configurar no computador de desenvolvimento, se desejado |

## Documentação criada

`README.md`, `PRODUCT.md`, `AGENTS.md` (preserva o bloco do Next), `CLAUDE.md`, `docs/architecture.md`, `docs/design.md`, `docs/onboarding.md`, `docs/quality.md`, `docs/setup.md` e `docs/implantacao.md`.

## Verificações

| Item | Estado | Evidência |
|---|---|---|
| Lint, regras locais, tipos | Validado | `pnpm check` sem erros |
| Testes | Validado | 8 arquivos, 125 testes passando (PGlite em memória com migrations reais) |
| Build de produção sem credenciais | Validado | `next build`: 23 rotas |
| Produção sem banco | Validado | `next start`: `/entrar` 200, `/inicio` → `/entrar`, webhook sem Hottok 503, PDF sem sessão 401, manifest 200 |
| Fluxos no navegador (390 px e 1280 px) | Validado em desenvolvimento | Login, boas-vindas, início, 180 atividades abertas sem erro de console, histórias, conquistas, Espaço da Família, certificado (200 com sessão, 404 para criança de outra família), universos (confirmação de adulto, link de checkout com `sck`, webhook pendente → "aguardando", aprovado → "Novo universo desbloqueado!", PDF 403 antes e 200 depois, universo não comprado leva à apresentação), admin (edição de produto, compras, permissões, métricas), partida completa com registro, jornada, perfil, biblioteca |
| PDFs | Validado | 9 arquivos A4 gerados e revisados visualmente; teste de contagem de páginas |
| Envio de e-mail (Resend) | Configurado sem execução | Pendente: `RESEND_API_KEY` e domínio verificado |
| Webhook Hotmart real | Configurado sem execução | Pendente: Hottok e teste pelo painel da Hotmart |
| Banco PostgreSQL real (Supabase) | Configurado sem execução | Pendente: `DATABASE_URL` e `pnpm db:migrate` |
| `pnpm audit --prod` | Validado | Nenhuma vulnerabilidade em dependências de produção |
| `pnpm audit` (desenvolvimento) | Registrado | 2 avisos em ferramentas de desenvolvimento (`braces` via `eslint-config-next`, sem versão corrigida; `esbuild` antigo via `drizzle-kit`). Não vão para produção |

## Pendências e próxima entrega

- Credenciais externas: banco, Resend, Hotmart, domínio, dados da empresa (ver `docs/implantacao.md`).
- Revisão jurídica de Termos e Privacidade.
- Conteúdo restante dos universos (programas e mundos de inglês).
- Onda 3 (restante): modo offline, auditoria de acessibilidade, testes E2E automatizados e edição de atividades no admin.
- Fase final: escolher a plataforma de checkout (Hotmart já integrada; Wiapy em avaliação).

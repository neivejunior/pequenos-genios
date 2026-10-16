# Pequenos Gênios

## Produto e stack

- Produto e escopo: `PRODUCT.md`. Colocar no ar: `docs/implantacao.md`.
- Stack: Next.js 16.4 (App Router, Turbopack), React 19.3, TypeScript 5.9 strict, Tailwind 4, Drizzle ORM 0.45 + PostgreSQL (`pg`; PGlite embarcado em desenvolvimento e testes), Zod 4, Pino 10, Vitest 5, @react-pdf/renderer 4. Node.js 22, pnpm 10. Pacote ESM (`"type": "module"`).
- Setup e validações: `docs/setup.md`.

## Comandos canônicos

- Instalar: `pnpm install`
- Desenvolver: `pnpm dev` (roda `db:local` antes)
- Lint: `pnpm lint`
- Tipos: `pnpm typecheck`
- Regras locais de lint: `pnpm lint:rules`
- Testes: `pnpm test`
- Build: `pnpm build`
- Verificar base: `pnpm check`
- Banco real: `pnpm db:generate`, `pnpm db:migrate`
- Liberar acesso manual: `pnpm acesso:conceder <email>`
- Exportar PDFs: `pnpm pdfs:gerar [pasta]`

## Mapa rápido

- Conteúdo pedagógico em dados: `src/content/` (atividades por mundo, jornada, cadernos). Os testes em `src/content/conteudo.test.ts` e `src/pdf/pdf.test.ts` validam tudo.
- Arte vetorial única para tela e PDF: `src/art/` (mascote `genio.ts`, figuras). Renderizadores: `src/components/vector-svg.tsx` e `src/pdf/vetor.tsx`.
- Mecânicas de jogo: `src/components/jogos/`. Fluxo da atividade: `src/components/atividade/player.tsx`.
- Servidor: `src/server/` (auth, sessão, acesso, Hotmart, família, produtos, universos, admin). Ações: `src/app/acoes/`.
- Universos (produtos adicionais): conteúdo em `src/content/universos/`, dados comerciais na tabela `products` (editados em `/admin`).

## Acordos de trabalho

- Leia código e instruções pertinentes antes de editar. Declare hipóteses que alterem comportamento ou escopo.
- Complete o pedido com a menor mudança suficiente. Reutilize padrões, componentes e dependências existentes.
- Preserve validação, tratamento de erros, segurança, acessibilidade e requisitos explícitos.
- Toda ação ou página que toca dados infantis chama `requireUser()` e passa o `user.id` para `src/server/familia.ts`, que confere o dono da criança. Nunca confie em `childId` vindo do cliente sem essa checagem.
- Conteúdo pago: páginas do produto principal usam `contextoPrincipal()`; universos usam `exigirProduto(sku)`; PDFs e ações conferem o SKU no servidor. Nunca libere conteúdo só escondendo na tela.
- Conteúdo para crianças: feedback sempre encorajador; nada de QI, rótulos, comparações, rankings, culpa por ausência ou promessas clínicas.
- Não crie abstrações, opções ou funcionalidades para necessidades não solicitadas.
- Execute os checks adequados. Teste lógica relevante e regressões.
- Não transforme hipóteses em fatos nem integrações pendentes em resultados simulados.
- Publicação, mensagens a terceiros, custos e ações destrutivas dependem de autorização.

## Continuidade de execução

- Durante trabalho autorizado, responda a perguntas de status e retome as ações restantes. Pare se o usuário pedir pausa, cancelar ou mudar o objetivo.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

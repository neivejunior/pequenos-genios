# Preparação local

## Pré-requisitos

- Node.js 22 e pnpm 10 (`corepack enable` instala o pnpm na versão do `packageManager`).
- Nada mais: o banco de desenvolvimento é embarcado.

## Primeira execução

```bash
pnpm install
cp .env.example .env.local
pnpm acesso:conceder voce@exemplo.com
pnpm dev
```

Abra http://localhost:3000/entrar, digite o e-mail liberado e use o link que aparece na tela (modo de desenvolvimento, sem envio de e-mail). Siga as boas-vindas para criar a primeira criança.

## Banco

- Sem `DATABASE_URL`: PGlite em `.data/pglite` (ignorado pelo Git). `pnpm dev` aplica as migrations antes de subir. Para recomeçar do zero: apague `.data/` e rode `pnpm db:local`.
- Com `DATABASE_URL`: o app usa esse PostgreSQL. Migrations só com `pnpm db:migrate`, nunca no build.
- Mudou o schema em `src/db/schema/`? Rode `pnpm db:generate`, revise o SQL em `drizzle/` e faça commit junto.

## Verificar

```bash
pnpm check
```

## Agentes

- Instruções em `AGENTS.md` (o `CLAUDE.md` importa esse arquivo).
- Skills locais da Vercel em `.claude/skills/` (lista em `skills-lock.json`).

## Dificuldades conhecidas

- O PGlite aceita um processo por vez: pare o `pnpm dev` antes de rodar `pnpm acesso:conceder` no banco local.
- A pré-visualização de PDF dentro da página depende do leitor de PDF do navegador; no celular, use "abrir o PDF em outra aba".
- A narração depende de existir voz em português no aparelho.

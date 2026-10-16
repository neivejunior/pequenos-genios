# Pequenos Gênios

Plataforma de atividades educativas para crianças de 2 a 7 anos, usada pelos pais. Pagamento único na Hotmart, acesso por link no e-mail, jogos na tela, brincadeiras guiadas, jornada de 30 dias e cadernos em PDF.

## Executar

Requisitos: Node.js 22 e pnpm 10.

```bash
pnpm install
cp .env.example .env.local        # ajuste APP_URL=http://localhost:3000
pnpm acesso:conceder voce@exemplo.com   # libera um e-mail no banco local
pnpm dev                          # prepara o banco local e abre em http://localhost:3000
```

Sem `DATABASE_URL`, o desenvolvimento usa um PostgreSQL embarcado em `.data/pglite`. Sem `RESEND_API_KEY`, o link de acesso aparece na própria tela (só em desenvolvimento).

Outros comandos:

| Comando | Para quê |
|---|---|
| `pnpm check` | lint, regras de qualidade, tipos, testes e build |
| `pnpm test` | testes (inclui banco embarcado e geração de PDFs) |
| `pnpm pdfs:gerar [pasta]` | exporta todos os cadernos em PDF |
| `pnpm db:generate` / `pnpm db:migrate` | gerar e aplicar migrations num banco real |

## Documentação

- [Produto e escopo](PRODUCT.md)
- [Como colocar no ar (Supabase, Vercel, Hotmart, Resend)](docs/implantacao.md)
- [Preparação local](docs/onboarding.md)
- [Estrutura e decisões técnicas](docs/architecture.md)
- [Design e acessibilidade](docs/design.md)
- [Checks de qualidade](docs/quality.md)
- [Instruções para agentes](AGENTS.md)
- [Setup e evidências](docs/setup.md)

## Próxima entrega

Onda 3: painel administrativo, modo offline, auditoria de acessibilidade e testes E2E. Na fase final, a plataforma de checkout (Hotmart ou Wiapy).

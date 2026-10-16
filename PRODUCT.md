# Pequenos Gênios

> Grandes habilidades começam com pequenas descobertas.

## Problema e objetivo

Pais e responsáveis de crianças de 2 a 7 anos querem brincar e estimular os filhos, mas não têm ideias organizadas por idade nem tempo para montar atividades. O Pequenos Gênios entrega, num só lugar, brincadeiras guiadas, jogos curtos na tela e cadernos para imprimir, organizados por idade e habilidade.

O produto oferece oportunidades de brincar e praticar habilidades. **Não** mede inteligência, não avalia ou diagnostica desenvolvimento e não substitui acompanhamento profissional.

## Público e papéis

- **Responsável (comprador):** dono da conta. Entra por link no e-mail, cadastra até 6 crianças, conduz as atividades.
- **Criança:** não tem conta. Existe como perfil (apelido, idade, preferências) dentro da conta do responsável.
- **Administrador:** e-mails em `ADMIN_EMAILS`. Nesta versão, tem o mesmo acesso de um responsável; o painel administrativo é da Onda 3.

## Modelo de negócio

Pagamento único de R$27 na Hotmart. O webhook da Hotmart libera o acesso; reembolso, estorno ou cancelamento revogam. Sem assinatura, sem anúncios, sem bloqueio de conteúdo incluído.

## Fluxos (Ondas 1 e 2)

1. **Acesso:** compra aprovada na Hotmart → webhook validado libera o e-mail → responsável pede o link em `/entrar` → confirma em `/entrar/verificar` → sessão de 30 dias.
2. **Boas-vindas:** 6 telas (boas-vindas, apelido, idade 2–7, habilidades, tempo, pronto). A idade define a trilha: Pequenos Exploradores (2–4) ou Grandes Descobridores (5–7).
3. **Início:** missão de hoje, jornada, seis mundos, sugestões, continuar de onde parou, cadernos.
4. **Atividade:** apresentação → instruções → jogo (ou passo a passo guiado) → conclusão com registro no histórico.
5. **Jornada de 30 dias** por trilha, ajustada à idade exata, com marcar, pular, desfazer e repetir.
6. **Biblioteca:** cadernos em PDF A4 (colorido e econômico) e bônus, com pré-visualização e download.
7. **Histórias:** 30 histórias originais para ler na tela (com uma pergunta no caminho) ou imprimir.
8. **Conquistas:** derivadas do histórico da criança, sem pontos nem ranking, e certificados de participação com o apelido.
9. **Espaço da Família:** resumo descritivo por criança (atividades, mundos, jornada, recentes, favoritas, certificados) e materiais baixados.
10. **Perfil:** crianças (criar, editar, trocar, excluir com o histórico), narração, movimento reduzido, sair.

## Entregue (Ondas 1 e 2)

- 180 atividades completas (30 por mundo, 15 por trilha), com objetivo, passo a passo, materiais, adaptações, dicas por idade, perguntas, segurança e mensagem final.
- 14 mecânicas reutilizáveis: escolha, padrão, memória, sequência (também de memória), classificar, labirinto, o que sumiu/mudou, sequência de cores, emoções (aberta), respiração guiada, cartas sorteadas, associar pares, quebra-cabeça e história ilustrada.
- Mascote Gênio original em SVG, com 12 expressões, e biblioteca própria de figuras.
- 12 cadernos (2 por mundo, um por trilha) + Guia dos Pais.
- Bônus em PDF: Calendário dos 30 Dias, 30 Histórias para Ler e Conversar, Baralho das Emoções, 50 Perguntas para Conversar, Quadro das Pequenas Conquistas e Kit Jogo da Memória.
- Certificados de participação (jornada e cada mundo), gerados sob demanda com o apelido da criança.
- 14 conquistas derivadas do histórico.
- Narração pela voz do aparelho (só aparece se houver voz em português).
- Manifest e ícones para adicionar à tela inicial.

## Plataforma modular: universos de aprendizagem (Onda 3, parte 1)

- Quatro produtos com permissões independentes, conferidas no servidor (páginas, ações, PDFs e certificados):
  - `pequenos_genios` (R$27, principal);
  - `pequenos_comunicadores` (R$47, programa de 60 dias);
  - `matematica_divertida` (R$67, programa de 90 dias);
  - `little_geniuses` (R$97, 8 mundos de inglês).
- **Universos de Aprendizagem** (`/universos`): quatro cards com estado liberado, bloqueado, aguardando pagamento ou pagamento não aprovado.
- **Apresentação** (`/universos/<slug>/conhecer`): benefícios, o que inclui, prévias, preço e botão para o checkout externo. Antes, a confirmação de um adulto (uma multiplicação), válida por 30 minutos.
- **Desbloqueio:** intenção de compra registrada e enviada no `sck` → webhook da Hotmart com Hottok → libera só aquele SKU → "Novo universo desbloqueado!" com o Gênio comemorando e "COMEÇAR A EXPLORAR".
- Os universos usam os perfis já cadastrados; o progresso fica separado por produto (`universe_progress`).
- **Descubra Novos Universos:** uma sugestão discreta no Espaço da Família, marcada como comercial, com "Agora não" (some por 7 dias). Nada de anúncios durante as atividades.
- **Admin** (`/admin`): editar nome, frase, descrição, preço exibido, imagem, ID e link de checkout e publicação; ver compras, permissões e métricas de 30 dias (cliques, compras pelo app, conversão, reembolsos, acessos ativos); conceder e revogar acesso manual. Avisa quando o valor pago difere do preço exibido.
- **Conteúdo completo dos universos:** Pequenos Comunicadores com os 60 dias (120 atividades, uma por dia para cada faixa de idade) e 2 PDFs; Matemática Divertida com os 90 dias (180 atividades) e 3 PDFs; Little Geniuses com os 8 mundos (Colors, Animals, Food, Numbers, Toys, Nature, My House, Feelings; 64 atividades) e 3 PDFs. O inglês usa a voz em inglês do aparelho; sem essa voz, a palavra aparece escrita para o adulto ler.
- **Novos universos:** uma linha em `products` mais um módulo em `src/content/universos/` com o mesmo SKU.

## Fora de escopo por enquanto

- **Edição de atividades pela tela** no admin (hoje o conteúdo é publicado com o app).
- **Checkout:** Hotmart já integrada; a decisão entre Hotmart e Wiapy fica para a fase final. Outra plataforma entra como um novo conector no mesmo sistema de liberação de acesso.
- **Onda 3:** painel administrativo com edição de conteúdo pela tela, modo offline (service worker), auditoria de acessibilidade completa, testes ponta a ponta automatizados no navegador.

## Requisitos

- Português do Brasil, celular primeiro, funcionando em tablet e desktop.
- LGPD e melhor interesse da criança: coleta mínima, sem foto, sem nome completo, sem microfone/câmera, sem anúncios, sem perfis psicológicos; exclusão do perfil apaga o histórico.
- Feedback sempre encorajador; nada de rankings, comparações, culpa por ausência ou bloqueio por erro.
- Acesso só por confirmação do servidor da Hotmart (nunca por parâmetro de URL ou página de obrigado).

## Restrições e decisões técnicas

Next.js 16 (App Router), TypeScript, Tailwind 4, Drizzle + PostgreSQL, Zod, Pino, Vitest, @react-pdf/renderer. Detalhes em `docs/architecture.md`.

## Hipóteses e pendências

- **Hipótese:** Supabase (ou outro PostgreSQL) para o banco e Vercel para hospedagem. Reversível: qualquer PostgreSQL e host Node servem.
- **Hipótese:** login por link no e-mail via Resend. Sem `RESEND_API_KEY`, em produção o login não envia e-mail (não finge que enviou).
- **Pendente (externo):** credenciais de banco, Resend, Hottok e ID do produto na Hotmart; domínio; nome/CNPJ e e-mail de suporte para Termos e Privacidade (`EMPRESA_*`, `SUPPORT_EMAIL`).
- **Pendente (jurídico):** revisão dos Termos de uso e da Política de privacidade por um profissional.

## Critérios de aceitação (Ondas 1 e 2)

- Responsável com compra aprovada entra; sem compra, não entra; após reembolso, perde o acesso.
- Cadastra criança com qualquer idade de 2 a 7; a experiência muda ao trocar de criança.
- Seis mundos disponíveis; 180 atividades completas; jogos funcionam e podem ser repetidos.
- Jornada de 30 dias funciona por trilha e idade.
- Cadernos baixam como PDF A4 verdadeiro, sem páginas em branco ou extras.
- Lint, tipos, testes e build passam (`pnpm check`).

## Próxima entrega

Completar o conteúdo dos universos; depois o restante da Onda 3 (modo offline, auditoria de acessibilidade e testes E2E automatizados). Na fase final, a plataforma de checkout escolhida.

## Manutenção

Atualize este arquivo quando o escopo, os fluxos ou as decisões de produto mudarem.

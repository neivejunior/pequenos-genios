# Design e acessibilidade

## Direção

Universo infantil premium, acolhedor e organizado. O ponto marcante é o **Gênio**, um pequeno inventor-explorador azul com antena de "ideia" acesa e lenço verde, e as figuras desenhadas no mesmo traço. O resto da interface fica calmo: fundo creme, cartões brancos, uma cor por mundo.

- **Botões "de brinquedo":** pílulas grandes com base mais escura que afunda ao tocar (`.botao-peca`).
- **Mundos:** cada um tem cor base (decoração), cor clara (fundo) e cor forte (texto). Palavras azul, Lógica amarelo, Memória lilás, Emoções coral, Amizade verde, Ideias turquesa.
- **Tipografia:** Fredoka para títulos, Nunito para texto. Fontes locais em `src/fonts/` (tela) e `assets/fonts/` (PDF).

## Sistema existente

- Tokens em `src/app/globals.css` (`@theme`): cores, fontes, raios (`bolha`, `cartao`, `peca`), sombras e animações.
- Componentes: `Botao`, `BotaoLink`, `Cartao`, `BarraProgresso`, `Etiqueta`, `TituloPagina` (`components/ui.tsx`); `CartaoAtividade`, `CartaoMundo`, `CartaoCaderno`, `CapaCaderno` (`components/cartoes.tsx`); `Mascote`, `Figura`, `Navegacao`, `SeletorCrianca`; campos de perfil (`perfil-campos.tsx`); `PlayerAtividade` e os jogos.
- Estados: carregando (`(app)/loading.tsx`), erro (`(app)/error.tsx`), não encontrado, listas vazias com o Gênio e ação para continuar.

## Interação

- Tudo funciona por toque, mouse e teclado. Nenhum jogo exige arrastar: ordenar e classificar são "toque na figura, depois no lugar".
- Labirinto aceita setas do teclado.
- Feedback do Gênio é anunciado por `aria-live`. Figuras têm nome acessível; tamanhos são anunciados (grande, médio, pequeno).
- Cores nunca são a única pista: botões de cor têm o nome escrito; estados certos/errados têm ícone e borda.
- Narração opcional; o texto está sempre visível.
- Movimento: respeita `prefers-reduced-motion` e a opção "Reduzir animações" do Perfil. Nenhuma animação pisca rápido; as cores do jogo de sequência acendem por 750 ms.

## Layout e revisão

- Celular primeiro: barra inferior com 5 áreas; a partir de 768 px vira coluna lateral.
- Alvos de toque de no mínimo 44 px; botões principais com 48–56 px.
- Contraste conferido (WCAG AA): texto principal 12:1, secundário 5,2:1 sobre o creme; textos de mundo ≥ 4,5:1 sobre os fundos claros; botão principal `#2C72C9` com branco 4,8:1.
- Revisão visual feita em 390 px (celular) e 1280 px (desktop) com capturas de todas as telas e das 180 atividades, histórias, conquistas e Espaço da Família.

## Manutenção

Ao criar componente novo, reutilize os tokens e confira teclado, foco visível, contraste e movimento reduzido.

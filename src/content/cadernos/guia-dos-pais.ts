import type { Caderno } from "./tipos";

export const GUIA_DOS_PAIS: Caderno = {
  slug: "guia-dos-pais",
  titulo: "Guia dos Pais",
  trilha: "todas",
  mundo: null,
  tipo: "bonus",
  descricao: "Como aproveitar o Pequenos Gênios: escolher atividades, adaptar brincadeiras, conversar e respeitar o ritmo da criança.",
  objetivo: "Ajudar você a usar o Pequenos Gênios de um jeito leve, prático e respeitoso com o ritmo de cada criança.",
  comoUsar: [
    "Leia uma seção por vez, quando tiver alguns minutos.",
    "Volte ao guia sempre que surgir uma dúvida sobre como conduzir uma atividade.",
  ],
  materiais: [],
  recomendacoes: [
    "Brincar junto é mais importante do que terminar a atividade.",
    "Menos tela e mais conversa: o aplicativo é um ponto de partida, não o destino.",
  ],
  paginas: [
    {
      tipo: "texto", titulo: "Como usar o aplicativo", instrucao: "",
      secoes: [
        { titulo: "Um lugar para começar", paragrafos: [
          "O Pequenos Gênios organiza brincadeiras em seis mundos: Palavras, Lógica, Memória, Emoções, Amizade e Ideias. Cada atividade traz o objetivo, o passo a passo para o adulto, os materiais e ideias para facilitar ou ampliar.",
          "Existem três formatos. As atividades de tela são jogos curtos para fazer juntos. As brincadeiras acontecem longe da tela, com o aplicativo servindo como roteiro. E os cadernos em PDF levam as atividades para o papel.",
        ] },
        { titulo: "A tela Início", paragrafos: [
          "A Missão de hoje sugere uma atividade adequada à idade, às habilidades que você escolheu e ao tempo disponível. Se você começou a jornada de 30 dias, a missão é o próximo dia da jornada.",
          "Ao trocar de criança no topo da tela, todas as sugestões mudam para ela. Cada criança tem seu próprio histórico, favoritos e jornada.",
        ] },
        { titulo: "A jornada de 30 dias", paragrafos: [
          "A jornada é uma ordem sugerida que alterna os mundos e aumenta a complexidade aos poucos. Você pode abrir qualquer dia, repetir, pular e voltar quando quiser. Nada fica bloqueado e não há penalidade por dias sem brincar.",
        ] },
      ],
    },
    {
      tipo: "texto", titulo: "Como escolher e adaptar", instrucao: "",
      secoes: [
        { titulo: "Escolhendo a atividade do dia", paragrafos: [
          "Observe o momento da criança. Agitada? Prefira brincadeiras com movimento ou a respiração do balão. Cansada? Uma história ou um jogo curto de tela com você ao lado. Curiosa? Desafios de lógica e invenções.",
          "Repetir é ótimo. Crianças pequenas aprendem pela repetição e sentem prazer em dominar uma brincadeira. Quando ficar fácil, use as ideias de \"para ampliar\".",
        ] },
        { titulo: "Adaptando para a sua criança", paragrafos: [
          "Toda atividade traz sugestões para facilitar e para ampliar. Ajuste o número de figuras, a quantidade de passos e o tempo. Se a criança se frustrar, volte um nível e celebre o que ela já consegue.",
          "Para crianças que ainda falam pouco, aceite gestos, apontar, sons e olhares como respostas. Diga a palavra por ela, com naturalidade, sem pedir que repita.",
          "As idades indicadas são uma referência, não uma regra. Cada criança tem seu próprio ritmo de desenvolvimento.",
        ] },
      ],
    },
    {
      tipo: "texto", titulo: "Conversas que fazem crescer", instrucao: "",
      secoes: [
        { titulo: "Perguntas abertas", paragrafos: [
          "Troque \"Foi legal?\" por \"O que foi mais divertido?\". Perguntas abertas convidam a criança a organizar o pensamento e escolher palavras.",
          "Depois de perguntar, espere. Contar até cinco em silêncio dá tempo para a criança pensar e responder.",
        ] },
        { titulo: "Expandir e não corrigir", paragrafos: [
          "Quando a criança disser \"Cachorro corre\", responda \"Sim, o cachorro está correndo rápido!\". Assim ela ouve a forma completa sem se sentir corrigida.",
          "Nomeie o que acontece ao redor: emoções, ações, cores e tamanhos. Esse \"narrar o dia\" amplia o vocabulário de forma natural.",
        ] },
        { titulo: "Falando de sentimentos", paragrafos: [
          "Todas as emoções são aceitas; o que ensinamos é o que fazer com elas. Diga \"Você está bravo porque a torre caiu\" antes de oferecer ajuda.",
          "Nunca obrigue a criança a contar o que sente. Compartilhar os seus sentimentos com simplicidade é o melhor convite.",
        ] },
      ],
    },
    {
      tipo: "texto", titulo: "O ritmo da criança e a vida fora da tela", instrucao: "",
      secoes: [
        { titulo: "Respeitando o ritmo", paragrafos: [
          "Atividades curtas e frequentes funcionam melhor que sessões longas. Para 2 a 4 anos, 5 a 10 minutos costumam ser suficientes.",
          "Pare enquanto ainda está gostoso. Terminar com vontade de brincar de novo é melhor do que esticar até o cansaço.",
          "Não compare irmãos ou outras crianças. As conquistas do aplicativo celebram participação, não desempenho.",
        ] },
        { titulo: "Longe das telas", paragrafos: [
          "Muitas atividades acontecem sem tela: conversas, brincadeiras de corpo, faz de conta, construções, desenho e os cadernos impressos.",
          "Para crianças de 2 a 4 anos, prefira o uso da tela sempre com um adulto, por pouco tempo, e longe das refeições e da hora de dormir.",
        ] },
        { titulo: "Quando procurar um profissional", paragrafos: [
          "O Pequenos Gênios oferece brincadeiras e oportunidades de praticar habilidades. Ele não avalia, não diagnostica e não substitui acompanhamento profissional.",
          "Se você tiver preocupações persistentes sobre fala, compreensão, interação, sono, alimentação, comportamento ou humor da criança, converse com o pediatra. Ele pode orientar e, se necessário, encaminhar para fonoaudiologia, psicologia ou outros profissionais.",
        ] },
      ],
    },
  ],
  despedida: "Obrigado por brincar junto. As pequenas descobertas de cada dia constroem grandes habilidades.",
  continuidade: [
    "Comece pela Missão de hoje na tela Início.",
    "Explore um mundo novo por semana.",
    "Imprima um caderno e deixe à mão para os dias sem tela.",
  ],
};

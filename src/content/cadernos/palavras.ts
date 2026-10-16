import type { Caderno } from "./tipos";

export const MINHAS_PRIMEIRAS_CONVERSAS: Caderno = {
  slug: "minhas-primeiras-conversas",
  titulo: "Minhas Primeiras Conversas",
  trilha: "exploradores",
  mundo: "palavras",
  tipo: "caderno",
  descricao: "Figuras para nomear, contar e conversar sobre o dia, a família e as coisas da casa, de 2 a 4 anos.",
  objetivo: "Ampliar o vocabulário e criar momentos de conversa, com a criança falando, apontando e desenhando junto de um adulto.",
  comoUsar: [
    "Leia a instrução em voz alta e deixe a criança falar primeiro. Depois, repita a palavra completa com carinho, sem corrigir.",
    "Faça perguntas abertas: \"O que mais você sabe sobre ele?\", \"Onde você já viu isso?\".",
    "Uma ou duas páginas por dia já são ótimas. A conversa vale mais do que terminar a página.",
  ],
  materiais: ["Giz de cera ou lápis de cor", "Revistas velhas e cola (opcional)"],
  recomendacoes: [
    "Fale olhando nos olhos e na altura da criança.",
    "Quando ela apontar, dê nome: \"Isso é um pato. O pato faz quá-quá\".",
    "Cada criança tem o seu ritmo para falar. Se tiver dúvidas sobre a fala, converse com o pediatra.",
  ],
  paginas: [
    {
      tipo: "circule", titulo: "Que bicho é esse?", instrucao: "Diga o nome de cada bicho e imite o som dele. Depois circule o seu preferido de cada fileira.",
      linhas: [{ opcoes: ["gato", "cachorro", "pato"] }, { opcoes: ["vaca", "sapo", "passaro"] }, { opcoes: ["leao", "elefante", "coelho"] }],
    },
    {
      tipo: "ligue", titulo: "Quem mora onde?", instrucao: "Ligue cada bicho ao lugar onde ele gosta de ficar. Conte o que ele faz lá.",
      pares: [["passaro", "arvore"], ["peixe", "copo-cheio"], ["cachorro", "casa"], ["joaninha", "flor"]],
    },
    {
      tipo: "colorir", titulo: "Pinte e diga o nome", instrucao: "Pinte cada figura e diga o nome dela bem alto. Qual é a cor de verdade?",
      figuras: [{ ref: "maca", legenda: "maçã" }, { ref: "bola", legenda: "bola" }, { ref: "sol", legenda: "sol" }, { ref: "carro", legenda: "carro" }],
    },
    {
      tipo: "desenhe", titulo: "Meu dia", instrucao: "Desenhe o que você fez em cada parte do dia. Depois conte a história do seu dia para alguém.",
      quadros: ["De manhã eu...", "De tarde eu...", "De noite eu..."],
    },
    {
      tipo: "desenhe", titulo: "Minha família", instrucao: "Desenhe as pessoas (e os bichinhos!) que moram com você. Um adulto escreve o nome de cada um.",
      quadros: ["Esta é a minha família"],
    },
    {
      tipo: "circule", titulo: "Para que serve?", instrucao: "O adulto lê a pergunta. A criança aponta e circula a resposta.",
      linhas: [
        { pergunta: "Com o que a gente come a sopa?", opcoes: ["colher", "sapato", "bola"] },
        { pergunta: "O que a gente usa quando chove?", opcoes: ["sorvete", "guarda-chuva", "tambor"] },
        { pergunta: "Onde a gente dorme?", opcoes: ["cama", "trem", "livro"] },
      ],
    },
    {
      tipo: "lista", titulo: "Hora de conversar", instrucao: "Escolham uma pergunta por dia para conversar no jantar ou no banho. Marque as que já conversaram.",
      itens: [
        "Qual foi a parte mais legal do seu dia?",
        "Que bicho você queria ser? Por quê?",
        "O que tem na sua mochila?",
        "Qual é a sua comida preferida?",
        "Com quem você brincou hoje?",
        "O que você quer sonhar hoje?",
      ],
    },
    {
      tipo: "desenhe", titulo: "Meu livro de palavras", instrucao: "Desenhe ou cole figuras de coisas que você sabe dizer. Um adulto escreve a palavra embaixo.",
      quadros: ["Uma coisa da casa", "Um bicho", "Uma comida", "Um brinquedo"],
    },
  ],
  despedida: "Quantas palavras! Você conversou, contou e desenhou. Continue falando de tudo o que vê.",
  continuidade: [
    "Narre o que vocês estão fazendo: \"Agora estou lavando a maçã vermelha\".",
    "Leiam livros com figuras e deixe a criança apontar e contar.",
    "No app, experimente as atividades do mundo das Palavras para 2 a 4 anos.",
  ],
};

export const PEQUENOS_GRANDES_COMUNICADORES: Caderno = {
  slug: "pequenos-grandes-comunicadores",
  titulo: "Pequenos Grandes Comunicadores",
  trilha: "descobridores",
  mundo: "palavras",
  tipo: "caderno",
  descricao: "Quadrinhos, jornal da família, entrevista e desafios de explicar ideias, de 5 a 7 anos.",
  objetivo: "Praticar contar histórias em ordem, fazer perguntas, explicar escolhas e apresentar ideias para outras pessoas.",
  comoUsar: [
    "A criança pode escrever, desenhar ou ditar para um adulto. Tudo vale.",
    "Depois de cada página, peça que ela apresente o que fez, como se fosse para uma plateia.",
    "Algumas páginas pedem um entrevistado: chame avós, tios, vizinhos ou amigos.",
  ],
  materiais: ["Lápis e borracha", "Lápis de cor", "Celular para gravar a apresentação (opcional)"],
  recomendacoes: [
    "Valorize a ideia, não a ortografia. A escrita vai melhorando com o tempo.",
    "Escute até o fim antes de comentar. Depois pergunte: \"E o que aconteceu depois?\".",
    "Elogie o esforço e a coragem de falar: \"Você explicou do seu jeito e eu entendi\".",
  ],
  paginas: [
    {
      tipo: "desenhe", titulo: "Minha história em quadrinhos", instrucao: "Invente uma história com começo, meio e fim. Desenhe um momento em cada quadro e conte em voz alta.",
      quadros: ["1. Era uma vez...", "2. Um dia...", "3. Então...", "4. No final..."],
    },
    {
      tipo: "desenhe", titulo: "Jornal da família", instrucao: "Seja repórter por um dia! Descubra uma novidade da sua casa e faça a primeira página do jornal.",
      quadros: ["Nome do jornal", "Manchete", "A notícia", "Desenho da notícia"],
    },
    {
      tipo: "escreva", titulo: "Entrevista", instrucao: "Escolha uma pessoa da família para entrevistar. Faça as perguntas e anote (ou desenhe) as respostas.",
      itens: [
        "Como era a sua casa quando você era criança?",
        "Qual era a sua brincadeira preferida?",
        "O que você queria ser quando crescesse?",
        "Qual é uma coisa que você sabe fazer muito bem?",
      ],
    },
    {
      tipo: "numerar", titulo: "Qual vem primeiro?", instrucao: "Escreva 1, 2 e 3 nas bolinhas para colocar cada história em ordem. Depois conte a história.",
      linhas: [["planta", "semente", "broto"], ["bolo", "presente", "balao"], ["copo-cheio", "copo-vazio", "copo-meio"]],
    },
    {
      tipo: "escreva", titulo: "Isto ou aquilo?", instrucao: "Escolha uma das opções e explique o porquê. Não existe resposta certa!",
      itens: [
        "Praia ou montanha? Eu escolho... porque...",
        "Ser um leão ou um pássaro? Eu escolho... porque...",
        "Sorvete ou bolo? Eu escolho... porque...",
        "Voar ou ficar invisível? Eu escolho... porque...",
      ],
    },
    {
      tipo: "escreva", titulo: "Descubra a pergunta", instrucao: "Aqui estão as respostas. Que pergunta alguém fez? Invente uma pergunta para cada resposta.",
      itens: ["Resposta: \"Na árvore.\"", "Resposta: \"Porque estava chovendo.\"", "Resposta: \"Três.\"", "Resposta: \"Amanhã de manhã.\""],
    },
    {
      tipo: "desenhe", titulo: "Minha apresentação", instrucao: "Prepare uma apresentação sobre um assunto que você adora. Desenhe aqui e apresente para a família.",
      quadros: ["Meu assunto é...", "Três coisas que eu sei sobre ele"],
    },
  ],
  despedida: "Você contou, perguntou, explicou e apresentou. Isso é ser um grande comunicador!",
  continuidade: [
    "Brinquem de repórter no carro ou na fila: uma pessoa entrevista a outra.",
    "Peça que a criança explique as regras de um jogo para alguém que não conhece.",
    "No app, experimente as atividades do mundo das Palavras para 5 a 7 anos.",
  ],
};

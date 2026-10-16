import type { Caderno } from "./tipos";

export const MEU_MUNDO_DE_EMOCOES: Caderno = {
  slug: "meu-mundo-de-emocoes",
  titulo: "Meu Mundo de Emoções",
  trilha: "exploradores",
  mundo: "emocoes",
  tipo: "caderno",
  descricao: "Carinhas, situações do dia a dia e desenhos para dar nome ao que se sente, de 2 a 4 anos.",
  objetivo: "Ajudar a criança a reconhecer expressões, nomear emoções básicas e conversar sobre o que ajuda quando um sentimento fica grande.",
  comoUsar: [
    "Façam juntos, num momento tranquilo, nunca no meio de uma birra.",
    "Imitem as carinhas com o rosto antes de pintar ou apontar.",
    "Use as páginas como começo de conversa. Não existe resposta errada sobre o que alguém sente.",
  ],
  materiais: ["Giz de cera ou lápis de cor", "Um espelho (opcional)"],
  recomendacoes: [
    "Nunca obrigue a criança a dizer o que sente. Você pode contar como você se sente.",
    "Todas as emoções são aceitas. O que ensinamos é o que fazer com elas.",
    "Se houver preocupações persistentes com o comportamento ou o humor da criança, converse com o pediatra.",
  ],
  paginas: [
    {
      tipo: "rostos", titulo: "Que carinha é essa?", instrucao: "Aponte cada carinha e diga o nome da emoção. Depois faça a mesma carinha no espelho.",
      emocoes: ["alegria", "tristeza", "raiva", "medo"], escrever: false,
    },
    {
      tipo: "ligue", titulo: "Carinhas gêmeas", instrucao: "Ligue cada carinha à carinha igual do outro lado.",
      pares: [["emocao:alegria", "emocao:alegria"], ["emocao:surpresa", "emocao:surpresa"], ["emocao:tristeza", "emocao:tristeza"], ["emocao:calma", "emocao:calma"]],
    },
    {
      tipo: "colorir", titulo: "Pinte as carinhas", instrucao: "Pinte cada carinha com a cor que você quiser. Conte quando você já se sentiu assim.",
      figuras: [{ ref: "emocao:alegria", legenda: "alegria" }, { ref: "emocao:raiva", legenda: "raiva" }, { ref: "emocao:calma", legenda: "calma" }, { ref: "emocao:surpresa", legenda: "surpresa" }],
    },
    {
      tipo: "situacoes", titulo: "Como ele se sente?", instrucao: "Leia a situação para a criança. Ela aponta ou circula a carinha que combina.",
      itens: ["O ursinho ganhou um presente.", "A torre de blocos caiu.", "Ouviu um trovão bem alto.", "A vovó chegou para visitar."],
      emocoes: ["alegria", "tristeza", "raiva", "medo"],
    },
    {
      tipo: "desenhe", titulo: "Meu rosto hoje", instrucao: "Desenhe como está o seu rosto hoje. Um adulto pode escrever o nome da emoção embaixo.",
      quadros: ["Hoje eu estou assim"],
    },
    {
      tipo: "termometro", titulo: "Meu termômetro", instrucao: "Mostre com o dedo: como está o seu sentimento agora? Pequeno, médio ou bem grande?",
      niveis: [{ emocao: "calma", texto: "Tranquilo" }, { emocao: "frustracao", texto: "Chateado" }, { emocao: "raiva", texto: "Muito bravo" }],
    },
    {
      tipo: "desenhe", titulo: "O que me deixa feliz", instrucao: "Desenhe uma coisa que deixa você feliz.",
      quadros: ["Eu fico feliz quando..."],
    },
    {
      tipo: "lista", titulo: "O que me ajuda a ficar calmo", instrucao: "Leia com a criança e marquem o que ajuda. Experimentem juntos!",
      itens: ["Respirar como um balão", "Ganhar um abraço", "Abraçar meu bichinho", "Beber um pouco de água", "Ficar no meu cantinho tranquilo", "Ouvir uma música calma"],
      quadro: "Desenhe outra coisa que ajuda você",
    },
  ],
  despedida: "Que bonito! Você conheceu muitas emoções. Todas elas fazem parte da gente.",
  continuidade: [
    "Na hora de dormir, pergunte: \"Qual carinha foi o seu dia hoje?\".",
    "Ao ler livros, pergunte como os personagens estão se sentindo.",
    "No app, experimente \"Carinhas das Emoções\" e \"Vamos Respirar Juntos?\".",
  ],
};

export const EU_ENTENDO_MEUS_SENTIMENTOS: Caderno = {
  slug: "eu-entendo-meus-sentimentos",
  titulo: "Eu Entendo Meus Sentimentos",
  trilha: "descobridores",
  mundo: "emocoes",
  tipo: "caderno",
  descricao: "Nomes das emoções, situações, termômetro e um plano pessoal para se acalmar, de 5 a 7 anos.",
  objetivo: "Ampliar o vocabulário emocional, perceber a intensidade dos sentimentos e construir estratégias para lidar com eles.",
  comoUsar: [
    "Escolha um momento calmo para fazer as páginas.",
    "A criança pode escrever, desenhar ou ditar as respostas para um adulto.",
    "Guarde a página \"Meu plano para me acalmar\" em um lugar visível da casa.",
  ],
  materiais: ["Lápis e borracha", "Lápis de cor"],
  recomendacoes: [
    "Respeite o tempo da criança e o direito de não querer falar sobre algo.",
    "Conte também os seus sentimentos: crianças aprendem muito com o exemplo.",
    "Se houver preocupações persistentes com o humor ou o comportamento da criança, procure um profissional.",
  ],
  paginas: [
    {
      tipo: "rostos", titulo: "Dicionário das emoções", instrucao: "Escreva o nome de cada emoção embaixo da carinha. Se precisar, peça ajuda.",
      emocoes: ["alegria", "tristeza", "raiva", "medo", "surpresa", "calma"], escrever: true,
    },
    {
      tipo: "rostos", titulo: "Mais emoções", instrucao: "Essas são mais difíceis! Escreva o nome e conte quando já se sentiu assim.",
      emocoes: ["frustracao", "entusiasmo", "vergonha", "orgulho"], escrever: true,
    },
    {
      tipo: "situacoes", titulo: "O que eu sentiria?", instrucao: "Leia cada situação e circule uma ou mais carinhas. Pode sentir mais de uma coisa ao mesmo tempo!",
      itens: ["Primeiro dia na escola nova.", "Meu desenho rasgou sem querer.", "Ganhei uma medalha na corrida.", "Um amigo não quis brincar comigo.", "Vou dormir na casa da vovó."],
      emocoes: ["alegria", "tristeza", "medo", "frustracao", "entusiasmo"],
    },
    {
      tipo: "termometro", titulo: "Meu termômetro das emoções", instrucao: "Pinte até onde o sentimento chegou hoje. Converse: o que ajuda a descer o termômetro?",
      niveis: [{ emocao: "calma", texto: "Calmo" }, { emocao: "alegria", texto: "Bem" }, { emocao: "frustracao", texto: "Incomodado" }, { emocao: "raiva", texto: "Bravo" }, { emocao: "surpresa", texto: "Explodindo!" }],
    },
    {
      tipo: "lista", titulo: "Meu plano para me acalmar", instrucao: "Marque as estratégias que funcionam para você e desenhe a sua favorita.",
      itens: ["Respirar fundo: cheirar a flor, soprar a vela", "Contar até 10 bem devagar", "Apertar uma almofada", "Pedir um abraço", "Beber água", "Ir para o meu cantinho tranquilo", "Falar o que estou sentindo"],
      quadro: "Minha estratégia favorita",
    },
    {
      tipo: "desenhe", titulo: "Sentimentos misturados", instrucao: "Desenhe um dia em que você sentiu duas coisas ao mesmo tempo. Quais foram?",
      quadros: ["Um dia em que eu senti..."],
    },
    {
      tipo: "desenhe", titulo: "Pedindo desculpas", instrucao: "Pense em uma vez em que alguém ficou chateado. Desenhe o que você poderia fazer para consertar.",
      quadros: ["O que aconteceu", "Como eu posso consertar"],
    },
  ],
  despedida: "Você é especialista em sentimentos! Entender o que sentimos ajuda a cuidar da gente e dos outros.",
  continuidade: [
    "Criem o hábito de compartilhar uma emoção do dia no jantar.",
    "Quando a criança estiver calma, relembrem juntos o plano para se acalmar.",
    "No app, experimente \"Sentimentos Misturados\" e \"O Que Você Faria?\".",
  ],
};

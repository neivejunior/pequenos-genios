import type { Caderno } from "./tipos";

export const APRENDENDO_A_CONVIVER: Caderno = {
  slug: "aprendendo-a-conviver",
  titulo: "Aprendendo a Conviver",
  trilha: "exploradores",
  mundo: "amizade",
  tipo: "caderno",
  descricao: "Situações do dia a dia, gentilezas, palavras mágicas e uma trilha para esperar a vez, de 2 a 4 anos.",
  objetivo: "Brincar de perceber o outro, esperar a vez, dividir e usar palavras gentis no dia a dia.",
  comoUsar: [
    "Leia as situações como uma historinha e pergunte: \"Como ele se sente?\".",
    "Use a trilha de turnos como jogo de verdade, com um dado e tampinhas.",
    "Mostre com o exemplo: as crianças aprendem convivência vendo os adultos conviverem.",
  ],
  materiais: ["Giz de cera", "Um dado", "Tampinhas ou botões para a trilha"],
  recomendacoes: [
    "Dividir é difícil nessa idade, e tudo bem. Ajude a esperar com frases como \"Agora é a vez dele, depois é a sua\".",
    "Elogie quando acontecer: \"Você emprestou a bola e seu amigo ficou feliz\".",
    "Não obrigue a pedir desculpas. Ajude a perceber o outro e a reparar o que aconteceu.",
  ],
  paginas: [
    {
      tipo: "situacoes", titulo: "Como ele se sente?", instrucao: "Leia a situação. A criança aponta a carinha que combina com o amigo da história.",
      itens: ["O amigo emprestou o brinquedo dele.", "Ninguém chamou o coelho para brincar.", "A amiga caiu e ralou o joelho.", "Todo mundo cantou parabéns para o urso."],
      emocoes: ["alegria", "tristeza", "medo", "surpresa"],
    },
    {
      tipo: "colorir", titulo: "Brincar junto é bom", instrucao: "Pinte as coisas que dá para brincar com um amigo. Com quem você brincaria?",
      figuras: [{ ref: "bola", legenda: "bola" }, { ref: "blocos-3", legenda: "blocos" }, { ref: "tambor", legenda: "tambor" }, { ref: "balao", legenda: "balão" }],
    },
    {
      tipo: "desenhe", titulo: "Meu amigo e eu", instrucao: "Desenhe você e um amigo brincando juntos. Conte do que vocês gostam de brincar.",
      quadros: ["Eu e meu amigo"],
    },
    {
      tipo: "lista", titulo: "Gentilezas que eu sei fazer", instrucao: "Leia com a criança e marquem as gentilezas que ela já fez. Escolham uma para fazer hoje!",
      itens: ["Dar um abraço", "Emprestar um brinquedo", "Ajudar a guardar", "Fazer um desenho de presente", "Chamar alguém para brincar", "Esperar a minha vez"],
      quadro: "Desenhe a gentileza que você fez hoje",
    },
    {
      tipo: "ligue", titulo: "O que meu amigo quer?", instrucao: "Cada amigo precisa de uma coisa. Ligue o amigo ao que vai deixar ele feliz.",
      pares: [["coelho", "cenoura"], ["urso", "cama"], ["vaca", "bolo"], ["gato", "guarda-chuva"]],
    },
    {
      tipo: "trilha", titulo: "Trilha da minha vez", instrucao: "Joguem o dado, um de cada vez. Quem esperar a sua vez direitinho ganha um aplauso!",
      casas: 15, inicio: "casa", chegada: "arvore",
      surpresas: { 4: "Dê um abraço", 8: "Bata palmas", 12: "Diga um elogio" },
    },
    {
      tipo: "lista", titulo: "Palavras mágicas", instrucao: "Treinem as palavras mágicas. Marque cada uma que a criança usar durante a semana.",
      itens: ["Por favor", "Obrigado", "Com licença", "Desculpa", "Bom dia", "Posso brincar?"],
      quadro: "Desenhe alguém que usou uma palavra mágica",
    },
    {
      tipo: "desenhe", titulo: "Meu amigo imaginário", instrucao: "Invente um amigo imaginário. Como ele é? Do que ele gosta de brincar?",
      quadros: ["Este é o meu amigo imaginário"],
    },
  ],
  despedida: "Que bonito! Você aprendeu a esperar, dividir e usar palavras gentis. Isso deixa todo mundo mais feliz.",
  continuidade: [
    "Brinquem de jogos de tabuleiro simples para treinar a vez de cada um.",
    "Ao ler histórias, pergunte o que o personagem poderia fazer para ajudar o amigo.",
    "No app, experimente as atividades do mundo da Amizade para 2 a 4 anos.",
  ],
};

export const PEQUENOS_LIDERES_GENTIS: Caderno = {
  slug: "pequenos-lideres-gentis",
  titulo: "Pequenos Líderes Gentis",
  trilha: "descobridores",
  mundo: "amizade",
  tipo: "caderno",
  descricao: "Dilemas do dia a dia, missão gentileza de 7 dias, mediação de conflitos e trabalho em equipe, de 5 a 7 anos.",
  objetivo: "Desenvolver empatia, cooperação e a capacidade de resolver conflitos com conversa e respeito.",
  comoUsar: [
    "Converse antes de escrever: \"O que você faria? E o que o amigo sentiria?\".",
    "A missão gentileza dura uma semana. Deixe a página num lugar visível.",
    "Na trilha da cooperação, todos jogam no mesmo time e vencem juntos.",
  ],
  materiais: ["Lápis e borracha", "Lápis de cor", "Um dado e tampinhas"],
  recomendacoes: [
    "Ouça as ideias da criança sem julgar. Pergunte o que poderia acontecer depois de cada escolha.",
    "Liderança gentil é ajudar o grupo, não mandar no grupo. Valorize quem escuta.",
    "Reconheça as atitudes com palavras concretas: \"Você esperou todo mundo falar antes de decidir\".",
  ],
  paginas: [
    {
      tipo: "escreva", titulo: "O que você faria?", instrucao: "Leia cada situação e escreva, desenhe ou conte o que você faria.",
      itens: [
        "Um colega novo está sozinho no recreio.",
        "Dois amigos querem o mesmo balanço.",
        "Seu amigo errou no jogo e ficou chateado.",
        "Você quebrou sem querer o desenho de alguém.",
      ],
    },
    {
      tipo: "lista", titulo: "Missão gentileza: 7 dias", instrucao: "Uma missão por dia! Marque quando cumprir e conte para a família como foi.",
      itens: [
        "Dia 1: Elogiar alguém de verdade",
        "Dia 2: Ajudar em casa sem ninguém pedir",
        "Dia 3: Convidar alguém para brincar",
        "Dia 4: Fazer um cartão para alguém",
        "Dia 5: Ouvir um amigo até o fim",
        "Dia 6: Agradecer a alguém que trabalha para nós",
        "Dia 7: Inventar a minha própria missão",
      ],
    },
    {
      tipo: "escreva", titulo: "Frases de flor", instrucao: "Frases de espinho machucam. Frases de flor ajudam. Transforme cada espinho em flor.",
      itens: ["Espinho: \"Você é muito lento!\" Flor:", "Espinho: \"Seu desenho está feio.\" Flor:", "Espinho: \"Sai daqui, não quero você.\" Flor:"],
    },
    {
      tipo: "desenhe", titulo: "Cartão para um amigo", instrucao: "Faça um cartão para alguém especial. Desenhe na frente e escreva uma mensagem dentro.",
      quadros: ["Frente do cartão", "Minha mensagem"],
    },
    {
      tipo: "escreva", titulo: "Eu sou o mediador", instrucao: "Dois amigos brigaram pelo mesmo brinquedo. Ajude a resolver seguindo os passos.",
      itens: ["1. Respirar e ficar calmo. O que cada um está sentindo?", "2. Ouvir os dois lados. O que cada um quer?", "3. Pensar em ideias. O que pode ser bom para os dois?", "4. Combinar e testar. Qual ideia vocês escolheram?"],
    },
    {
      tipo: "desenhe", titulo: "Missão comunidade", instrucao: "Pense em algo que poderia deixar sua rua, escola ou prédio melhor. Desenhe o plano.",
      quadros: ["O que eu quero melhorar", "Como a gente pode ajudar"],
    },
    {
      tipo: "situacoes", titulo: "Entendendo o outro", instrucao: "Como cada pessoa pode estar se sentindo? Circule e conte o que você diria para ela.",
      itens: ["A professora pediu silêncio três vezes.", "Seu irmão não conseguiu montar o brinquedo.", "A vizinha se mudou para longe.", "Seu amigo ganhou o campeonato."],
      emocoes: ["frustracao", "tristeza", "orgulho", "calma"],
    },
    {
      tipo: "trilha", titulo: "Trilha da cooperação", instrucao: "Todos andam com a mesma tampinha. Joguem o dado em turnos e cheguem juntos ao final!",
      casas: 20, inicio: "casa", chegada: "coroa",
      surpresas: { 5: "Todos dão as mãos", 9: "Cada um diz um elogio", 14: "Ajude a guardar algo", 17: "Abraço coletivo" },
    },
  ],
  despedida: "Você mostrou que ser líder é cuidar, ouvir e ajudar o grupo. O mundo precisa de mais líderes gentis!",
  continuidade: [
    "Em família, decidam algo juntos (um passeio, um jantar) ouvindo a opinião de todos.",
    "Quando houver briga entre irmãos ou amigos, use os 4 passos do mediador.",
    "No app, experimente as atividades do mundo da Amizade para 5 a 7 anos.",
  ],
};

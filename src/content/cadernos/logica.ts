import type { Caderno } from "./tipos";

export const PEQUENOS_DETETIVES: Caderno = {
  slug: "pequenos-detetives",
  titulo: "Pequenos Detetives",
  trilha: "exploradores",
  mundo: "logica",
  tipo: "caderno",
  descricao: "Formas iguais, tamanhos, sequências, contagem e labirintos para pequenos detetives de 2 a 4 anos.",
  objetivo: "Brincar de observar, comparar e encontrar padrões, praticando as primeiras ideias de lógica com lápis e papel.",
  comoUsar: [
    "Faça uma página por vez, no ritmo da criança. Duas ou três páginas por dia já são bastante.",
    "Leia a instrução em voz alta e mostre com o dedo antes de a criança começar.",
    "Para ligar, a criança pode traçar com o dedo primeiro e depois com o giz.",
    "Não existe pressa nem nota. Comemore a tentativa e converse sobre o que ela observou.",
  ],
  materiais: ["Giz de cera ou lápis grosso", "Lápis de cor (opcional)"],
  recomendacoes: [
    "Aos 2 anos, faça junto: segure a mão por cima ou deixe a criança apontar enquanto você risca.",
    "Aos 3 e 4 anos, incentive a criança a explicar a escolha: \"Como você descobriu?\".",
    "Se a criança perder o interesse, pare e volte outro dia.",
  ],
  paginas: [
    {
      tipo: "ligue", titulo: "Formas gêmeas", instrucao: "Ligue cada forma à sua gêmea do outro lado.",
      pares: [["forma:circulo:azul", "forma:circulo:azul"], ["forma:quadrado:vermelho", "forma:quadrado:vermelho"], ["forma:triangulo:amarelo", "forma:triangulo:amarelo"], ["forma:estrela:verde", "forma:estrela:verde"]],
    },
    {
      tipo: "circule", titulo: "Qual é igual?", instrucao: "Olhe a figura do quadrinho e circule a que é igual a ela.",
      linhas: [
        { modelo: "maca", opcoes: ["banana", "maca", "uva"] },
        { modelo: "gato", opcoes: ["gato", "cachorro", "coelho"] },
        { modelo: "carro", opcoes: ["casa", "bola", "carro"] },
      ],
    },
    {
      tipo: "circule", titulo: "Quem é o maior?", instrucao: "Circule o maior de cada fileira.",
      linhas: [
        { opcoes: ["urso", "urso", "urso"], tamanhos: [0.55, 1, 0.75] },
        { opcoes: ["flor", "flor"], tamanhos: [1, 0.5] },
        { opcoes: ["balao", "balao", "balao"], tamanhos: [0.6, 0.8, 1] },
      ],
    },
    {
      tipo: "colorir", titulo: "Cada um com sua cor", instrucao: "Pinte cada figura com a cor de verdade dela. Diga o nome da cor enquanto pinta.",
      figuras: [{ ref: "maca", legenda: "maçã: vermelha" }, { ref: "banana", legenda: "banana: amarela" }, { ref: "arvore", legenda: "árvore: verde" }, { ref: "sol", legenda: "sol: amarelo" }],
    },
    {
      tipo: "padrao", titulo: "O que vem agora?", instrucao: "Fale a fileira em voz alta e desenhe no quadrinho vazio o que vem depois.",
      linhas: [["sol", "lua", "sol", "lua", "sol"], ["maca", "maca", "banana", "maca", "maca"], ["forma:circulo:azul", "forma:quadrado:vermelho", "forma:circulo:azul", "forma:quadrado:vermelho"]],
    },
    {
      tipo: "conte", titulo: "Vamos contar?", instrucao: "Conte as figuras, apontando uma por uma. Depois pinte o mesmo número de bolinhas.",
      linhas: [{ figura: "joaninha", n: 1 }, { figura: "flor", n: 2 }, { figura: "peixe", n: 3 }],
    },
    {
      tipo: "labirinto", titulo: "O caminho do coelho", instrucao: "Ajude o coelho a chegar até a cenoura. Passe o dedo primeiro, depois trace com o giz.",
      grade: ["S...#", "###.#", "#...#", "#.###", "#...C"], personagem: "coelho", chegada: "cenoura",
    },
    {
      tipo: "ligue", titulo: "Quem combina com quem?", instrucao: "Ligue o que combina: quem usa ou precisa de cada coisa?",
      pares: [["coelho", "cenoura"], ["nuvem", "guarda-chuva"], ["passaro", "arvore"], ["peixe", "copo-cheio"]],
    },
  ],
  despedida: "Parabéns, pequeno detetive! Você observou, comparou e descobriu um monte de coisas.",
  continuidade: [
    "Procure formas pela casa: o que é redondo? O que é quadrado?",
    "Faça fileiras com talheres ou brinquedos e peça para a criança continuar o padrão.",
    "No app, experimente \"Formas Iguais\", \"Quem É Maior?\" e \"Pequenos Labirintos\".",
  ],
};

export const DESAFIOS_DOS_PEQUENOS_GENIOS: Caderno = {
  slug: "desafios-dos-pequenos-genios",
  titulo: "Desafios dos Pequenos Gênios",
  trilha: "descobridores",
  mundo: "logica",
  tipo: "caderno",
  descricao: "Padrões, contagem, labirintos com becos sem saída e desafios de classificação para 5 a 7 anos.",
  objetivo: "Exercitar raciocínio, atenção aos detalhes e planejamento com desafios que pedem para pensar antes de fazer.",
  comoUsar: [
    "Deixe a criança ler (ou ouvir) a instrução e explicar o que precisa ser feito antes de começar.",
    "Use lápis de escrever: errar e apagar faz parte do desafio.",
    "Depois de cada página, peça para a criança contar como pensou.",
  ],
  materiais: ["Lápis e borracha", "Lápis de cor"],
  recomendacoes: [
    "Valorize a estratégia mais do que a resposta: \"Como você descobriu?\".",
    "Aos 7 anos, proponha que a criança invente um desafio parecido para alguém da família.",
    "Se uma página estiver difícil, pule e volte depois.",
  ],
  paginas: [
    {
      tipo: "padrao", titulo: "A regra escondida", instrucao: "Descubra a regra de cada fileira e desenhe o que vem depois.",
      linhas: [["maca", "banana", "uva", "maca", "banana"], ["blocos-1", "blocos-2", "blocos-3", "blocos-1", "blocos-2"], ["dado:1", "dado:2", "dado:3", "dado:4"], ["forma:estrela:amarelo", "forma:estrela:amarelo", "forma:coracao:vermelho", "forma:estrela:amarelo", "forma:estrela:amarelo"]],
    },
    {
      tipo: "circule", titulo: "O intruso", instrucao: "Em cada fileira, um não combina com os outros. Circule o intruso e explique por quê.",
      linhas: [
        { opcoes: ["gato", "cachorro", "carro", "coelho"] },
        { opcoes: ["maca", "uva", "banana", "sapato"] },
        { opcoes: ["forma:circulo:azul", "forma:circulo:vermelho", "forma:quadrado:azul", "forma:circulo:verde"] },
        { opcoes: ["sol", "lua", "nuvem", "peixe"] },
      ],
    },
    {
      tipo: "conte", titulo: "Detetive dos números", instrucao: "Conte e pinte o mesmo número de bolinhas. Depois escreva o número no quadrinho.",
      linhas: [{ figura: "maca", n: 4 }, { figura: "forma:estrela:amarelo", n: 6 }, { figura: "joaninha", n: 5 }, { figura: "balao", n: 3 }],
    },
    {
      tipo: "labirinto", titulo: "Labirinto do inventor", instrucao: "Leve o passarinho até a árvore. Cuidado com os caminhos sem saída!",
      grade: ["S..#...", ".#.#.#.", ".#...#.", ".#####.", "...#...", "##.#.##", "#..#..C"], personagem: "passaro", chegada: "arvore",
    },
    {
      tipo: "circule", titulo: "Quem nada?", instrucao: "Circule todos os bichos que vivem na água. Depois faça um X nos que voam.",
      linhas: [{ opcoes: ["peixe", "gato", "passaro"] }, { opcoes: ["joaninha", "peixe", "urso"] }, { opcoes: ["coelho", "passaro", "peixe"] }],
    },
    {
      tipo: "labirinto", titulo: "O caminho do sapo", instrucao: "Ajude o sapo a chegar à flor sem passar pelas paredes.",
      grade: ["S.#...", "#.#.#.", "#...#.", "###.#.", "#...#.", "#.###C"], personagem: "sapo", chegada: "flor",
    },
    {
      tipo: "desenhe", titulo: "Invente um padrão", instrucao: "Invente uma fileira com uma regra secreta. Peça para alguém da família descobrir o que vem depois.",
      quadros: ["Meu padrão secreto", "A regra era..."],
    },
    {
      tipo: "desenhe", titulo: "Planeje a ponte", instrucao: "Desenhe como seria uma ponte para um carrinho atravessar entre dois livros. Depois, construa e teste!",
      quadros: ["Meu plano", "Como ficou depois do teste"],
    },
  ],
  despedida: "Desafio cumprido! Pensar, testar e tentar de novo é o jeito dos grandes inventores.",
  continuidade: [
    "Brinque de intruso com objetos da casa: três colheres e um garfo, qual não combina?",
    "Desenhe labirintos em papel quadriculado para a família resolver.",
    "No app, experimente \"Descubra o Padrão\", \"Labirinto dos Inventores\" e \"Planeje a Solução\".",
  ],
};

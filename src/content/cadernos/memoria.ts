import type { Caderno } from "./tipos";

const CARTAS_PEQUENAS = ["gato", "cachorro", "maca", "bola", "sol", "flor"].flatMap((f) => [{ figura: f }, { figura: f }]);
const CARTAS_GRANDES = ["pato", "carro", "estrela", "coroa", "chave", "presente"].flatMap((f) => [{ figura: f }, { figura: f }]);

export const MINHA_MEMORIA_DIVERTIDA: Caderno = {
  slug: "minha-memoria-divertida",
  titulo: "Minha Memória Divertida",
  trilha: "exploradores",
  mundo: "memoria",
  tipo: "caderno",
  descricao: "Pares iguais, busca visual, observar e cobrir e um jogo da memória para recortar, de 2 a 4 anos.",
  objetivo: "Brincar de observar com calma, lembrar o que viu e encontrar o que é igual, com desafios curtos e alegres.",
  comoUsar: [
    "Mostre a página, conte devagar até cinco olhando junto, e só depois faça a pergunta.",
    "As cartas para recortar viram um jogo da memória de verdade. Comece com poucas cartas viradas.",
    "Se a criança cansar, guarde e volte outro dia. A memória gosta de pausas.",
  ],
  materiais: ["Giz de cera", "Tesoura sem ponta (uso do adulto)", "Um papel para cobrir as figuras"],
  recomendacoes: [
    "Recorte as cartas você mesmo. A criança pode ajudar a separar e guardar.",
    "Esquecer faz parte. Diga: \"Vamos olhar de novo?\" e brinque mais uma vez.",
    "Deixe a criança ganhar às vezes no jogo da memória: o importante é querer jogar de novo.",
  ],
  paginas: [
    {
      tipo: "ligue", titulo: "Pares iguais", instrucao: "Ligue cada figura à sua gêmea do outro lado.",
      pares: [["sol", "sol"], ["peixe", "peixe"], ["bola", "bola"], ["flor", "flor"]],
    },
    {
      tipo: "circule", titulo: "Igualzinho ao modelo", instrucao: "Olhe a figura do quadrinho. Circule a que é igualzinha a ela.",
      linhas: [
        { modelo: "pato", opcoes: ["vaca", "pato", "gato"] },
        { modelo: "forma:coracao:vermelho", opcoes: ["forma:coracao:vermelho", "forma:estrela:amarelo", "forma:circulo:azul"] },
        { modelo: "carro", opcoes: ["trem", "aviao", "carro"] },
      ],
    },
    {
      tipo: "circule", titulo: "Onde estão as joaninhas?", instrucao: "Procure e circule todas as joaninhas da página. Quantas você achou?",
      linhas: [
        { opcoes: ["flor", "joaninha", "flor", "borboleta"] },
        { opcoes: ["joaninha", "arvore", "flor", "joaninha"] },
        { opcoes: ["borboleta", "flor", "joaninha", "arvore"] },
      ],
    },
    {
      tipo: "circule", titulo: "Olhe e cubra", instrucao: "Olhe a fileira contando até cinco. Cubra com um papel. Quem estava lá? Descubra e circule para conferir.",
      linhas: [{ opcoes: ["urso", "bola", "maca"] }, { opcoes: ["lua", "estrela", "nuvem"] }, { opcoes: ["sapato", "chapeu", "mochila"] }],
    },
    {
      tipo: "cartas-recortar", titulo: "Jogo da memória (parte 1)", instrucao: "O adulto recorta as cartas. Virem todas para baixo e procurem os pares.",
      cartas: CARTAS_PEQUENAS,
    },
    {
      tipo: "cartas-recortar", titulo: "Jogo da memória (parte 2)", instrucao: "Mais pares para o jogo! Juntem com a parte 1 quando ficar fácil.",
      cartas: CARTAS_GRANDES,
    },
    {
      tipo: "labirinto", titulo: "O caminho do patinho", instrucao: "Leve o pato até a casa. Passe o dedo primeiro, depois trace.",
      grade: ["S..#", "##.#", "#...", "#.#C"], personagem: "pato", chegada: "casa",
    },
    {
      tipo: "padrao", titulo: "O que vem depois?", instrucao: "Fale a fileira em voz alta e desenhe no quadrinho vazio o que vem depois.",
      linhas: [["gato", "peixe", "gato", "peixe", "gato"], ["forma:circulo:azul", "forma:circulo:azul", "forma:estrela:amarelo", "forma:circulo:azul", "forma:circulo:azul"]],
    },
  ],
  despedida: "Que memória divertida! Você olhou com calma e lembrou de muita coisa.",
  continuidade: [
    "Brinquem de \"O que sumiu?\" com três brinquedos na mesa.",
    "Peça para a criança lembrar onde guardou o sapato, a escova ou o brinquedo.",
    "No app, experimente as atividades do mundo da Memória para 2 a 4 anos.",
  ],
};

export const MISSOES_DE_MEMORIA: Caderno = {
  slug: "missoes-de-memoria",
  titulo: "Missões de Memória",
  trilha: "descobridores",
  mundo: "memoria",
  tipo: "caderno",
  descricao: "Caminhos para lembrar, padrões para copiar de memória, sete diferenças e caça aos objetos, de 5 a 7 anos.",
  objetivo: "Exercitar atenção, memória de trabalho e observação de detalhes com missões que pedem foco e estratégia.",
  comoUsar: [
    "Nas páginas \"dobre aqui\", a criança olha o modelo, dobra a folha e desenha de memória embaixo.",
    "Pergunte qual truque ela usou para lembrar: repetir em voz alta, contar, inventar uma história.",
    "Use um cronômetro só se ela pedir. A missão é lembrar, não correr.",
  ],
  materiais: ["Lápis e borracha", "Lápis de cor", "Objetos pequenos da casa para a caça"],
  recomendacoes: [
    "Comece com menos itens para lembrar e aumente quando ficar fácil.",
    "Conte também os seus truques de memória. Isso ensina a criar estratégias.",
    "Se errar, peça para olhar de novo e comparar: \"O que mudou?\".",
  ],
  paginas: [
    {
      tipo: "labirinto", titulo: "O caminho secreto", instrucao: "Um adulto desenha um caminho com o dedo, devagar. A criança olha e depois traça o mesmo caminho de memória.",
      grade: ["S...", "....", "....", "...C"], personagem: "tartaruga", chegada: "estrela",
    },
    {
      tipo: "copie", titulo: "Desenhe de memória", instrucao: "Olhe a fileira de cima por 10 segundos. Dobre a folha na linha e desenhe a fileira embaixo, na mesma ordem.",
      linhas: [
        ["forma:circulo:azul", "forma:triangulo:vermelho", "forma:quadrado:verde"],
        ["forma:estrela:amarelo", "forma:coracao:rosa", "forma:estrela:amarelo", "forma:losango:roxo"],
        ["sol", "nuvem", "lua", "estrela", "sol"],
      ],
    },
    {
      tipo: "circule", titulo: "Superobservador", instrucao: "Em cada fileira, uma figura é diferente das outras. Circule a diferente.",
      linhas: [
        { opcoes: ["peixe", "peixe", "peixe", "sapo", "peixe"] },
        { opcoes: ["forma:hexagono:azul", "forma:hexagono:azul", "forma:hexagono:verde", "forma:hexagono:azul", "forma:hexagono:azul"] },
        { opcoes: ["chave", "chave", "chave", "chave", "coroa"] },
      ],
    },
    {
      tipo: "diferencas", titulo: "Encontre as diferenças", instrucao: "Compare os dois quadros e circule no Quadro 2 o que mudou.",
      a: ["sol", "nuvem", "passaro", "arvore", "casa", "flor", "gato", "bola", "flor"],
      b: ["lua", "nuvem", "passaro", "arvore", "casa", "borboleta", "gato", "balao", "flor"],
    },
    {
      tipo: "diferencas", titulo: "Mais diferenças", instrucao: "Agora são quatro diferenças. Olhe linha por linha!",
      a: ["maca", "banana", "uva", "pao", "bolo", "sorvete", "copo-cheio", "colher", "laranja"],
      b: ["maca", "cenoura", "uva", "pao", "presente", "sorvete", "copo-vazio", "colher", "maca"],
    },
    {
      tipo: "escreva", titulo: "Listas de memória", instrucao: "Um adulto lê a lista uma vez. Depois a criança escreve, desenha ou fala o que lembrou.",
      itens: [
        "Lista do mercado: pão, banana, leite.",
        "Lista da mochila: lápis, livro, garrafinha, casaco.",
        "Lista do zoológico: leão, elefante, pato, tartaruga, borboleta.",
      ],
    },
    {
      tipo: "copie", titulo: "Códigos secretos", instrucao: "Memorize o código de cada fileira, dobre a folha e desenhe o código embaixo.",
      linhas: [["dado:1", "dado:3", "dado:2"], ["dado:4", "dado:6", "dado:5", "dado:1"], ["forma:coracao:vermelho", "dado:2", "forma:estrela:amarelo", "dado:5"]],
    },
    {
      tipo: "lista", titulo: "Caça aos objetos", instrucao: "Leia a lista uma vez, guarde na cabeça e saia pela casa para encontrar tudo. Marque o que encontrou.",
      itens: ["Uma coisa redonda", "Uma coisa macia", "Uma coisa azul", "Uma coisa que faz barulho", "Uma coisa menor que a sua mão", "Uma coisa que começa com a letra do seu nome"],
      quadro: "Desenhe o objeto mais difícil de achar",
    },
  ],
  despedida: "Missões cumpridas! Você observou, lembrou e usou seus próprios truques de memória.",
  continuidade: [
    "Antes de sair de casa, peça que a criança confira de memória o que precisa levar.",
    "Brinquem de \"Fui à feira e comprei...\", cada um repetindo e acrescentando um item.",
    "No app, experimente as atividades do mundo da Memória para 5 a 7 anos.",
  ],
};

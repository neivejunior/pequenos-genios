import type { Caderno } from "../cadernos/tipos";

const COR_COMUNICADORES = { base: "#FF8C82", forte: "#B83D33", claro: "#FFE8E5" };
const COR_MATEMATICA = { base: "#FFD166", forte: "#8A5A00", claro: "#FFF3D1" };
const COR_INGLES = { base: "#A78BFA", forte: "#6A46D8", claro: "#EFE9FF" };

export const CADERNO_DA_CONVERSA: Caderno = {
  slug: "caderno-da-conversa",
  titulo: "Caderno da Conversa",
  trilha: "todas",
  mundo: null,
  tipo: "caderno",
  universo: { sku: "pequenos_comunicadores", nome: "Pequenos Comunicadores", cor: COR_COMUNICADORES },
  descricao: "Páginas para falar, contar, perguntar e apresentar, das semanas 1 e 2 do programa.",
  objetivo: "Levar para o papel as conversas, histórias e apresentações do programa Pequenos Comunicadores.",
  comoUsar: [
    "Use junto com o dia do programa ou em qualquer momento tranquilo.",
    "Crianças de 2 a 4 anos respondem apontando e falando; de 5 a 7 anos podem escrever ou ditar.",
    "A conversa vale mais do que terminar a página.",
  ],
  materiais: ["Lápis de cor ou giz de cera", "Lápis e borracha"],
  recomendacoes: ["Escute até o fim antes de corrigir.", "Repita a frase completa com carinho quando a criança usar só uma palavra.", "Valorize a coragem de falar."],
  paginas: [
    { tipo: "desenhe", titulo: "Esse sou eu", instrucao: "Desenhe você. Um adulto escreve o seu nome e uma coisa de que você gosta.", quadros: ["Esse sou eu", "Eu gosto de..."] },
    { tipo: "circule", titulo: "Quem faz esse som?", instrucao: "O adulto faz o som. A criança circula o bicho.", linhas: [
      { pergunta: "Au au!", opcoes: ["gato", "cachorro", "pato"] }, { pergunta: "Quá quá!", opcoes: ["pato", "vaca", "sapo"] }, { pergunta: "Muuu!", opcoes: ["leao", "passaro", "vaca"] },
    ] },
    { tipo: "escreva", titulo: "Perguntas mágicas", instrucao: "Invente uma pergunta com cada palavra e faça para alguém da família.", itens: ["Quem...?", "Onde...?", "Por quê...?", "Como...?"] },
    { tipo: "numerar", titulo: "Conte em ordem", instrucao: "Numere 1, 2 e 3 e conte a história em voz alta.", linhas: [["broto", "semente", "planta"], ["cama", "sol-nascente", "bola"]] },
    { tipo: "ligue", titulo: "Palavras que rimam", instrucao: "Ligue as figuras que rimam. Fale as palavras devagar.", pares: [["gato", "pato"], ["pao", "balao"], ["flor", "tambor"]] },
    { tipo: "desenhe", titulo: "Minha história em três partes", instrucao: "Invente uma história e desenhe o começo, o meio e o fim.", quadros: ["Começo", "Meio", "Fim"] },
    { tipo: "escreva", titulo: "Minha palestra", instrucao: "Planeje a sua apresentação sobre um assunto que você ama.", itens: ["Meu assunto é:", "Coisa interessante 1:", "Coisa interessante 2:", "Coisa interessante 3:"] },
    { tipo: "desenhe", titulo: "Meu show de talentos", instrucao: "Desenhe você no palco mostrando o seu talento.", quadros: ["No palco eu..."] },
  ],
  despedida: "Você falou, perguntou, contou e apresentou. Que comunicador!",
  continuidade: ["Continue o programa no app: cada dia traz uma conversa nova.", "Faça um diário falado toda sexta-feira."],
};

export const CADERNO_DOS_NUMEROS: Caderno = {
  slug: "caderno-dos-numeros",
  titulo: "Caderno dos Números",
  trilha: "todas",
  mundo: null,
  tipo: "caderno",
  universo: { sku: "matematica_divertida", nome: "Matemática Divertida", cor: COR_MATEMATICA },
  descricao: "Contar, comparar, formas, padrões e primeiras contas, das semanas 1 e 2 do programa.",
  objetivo: "Praticar no papel a contagem, as formas, os padrões e as primeiras operações do programa Matemática Divertida.",
  comoUsar: ["Use objetos de verdade (tampinhas, feijões) para contar junto com a página.", "Para 2 a 4 anos, faça as páginas de contar até 5 e de formas.", "Para 5 a 7 anos, todas as páginas, com lápis e borracha."],
  materiais: ["Lápis e borracha", "Lápis de cor", "Tampinhas ou feijões para contar"],
  recomendacoes: ["Errar e apagar faz parte.", "Pergunte \"como você pensou?\" mais do que \"está certo?\".", "Pare antes de cansar."],
  paginas: [
    { tipo: "conte", titulo: "Vamos contar", instrucao: "Conte apontando cada figura e pinte o mesmo número de bolinhas.", linhas: [{ figura: "maca", n: 2 }, { figura: "pato", n: 4 }, { figura: "estrela", n: 6 }, { figura: "joaninha", n: 8 }] },
    { tipo: "ligue", titulo: "Número e quantidade", instrucao: "Ligue cada número ao grupo com a mesma quantidade.", pares: [["numero:1", "grupo:sol:1"], ["numero:3", "grupo:peixe:3"], ["numero:5", "grupo:flor:5"], ["numero:7", "grupo:balao:7"]] },
    { tipo: "circule", titulo: "Onde tem mais?", instrucao: "Circule o grupo que tem mais.", linhas: [{ opcoes: ["grupo:banana:2", "grupo:banana:5"] }, { opcoes: ["grupo:bola:6", "grupo:bola:3"] }, { opcoes: ["grupo:coelho:4", "grupo:coelho:1"] }] },
    { tipo: "colorir", titulo: "Formas da casa", instrucao: "Pinte as formas e procure na sua casa algo com cada forma.", figuras: [{ ref: "forma:circulo:azul", legenda: "círculo" }, { ref: "forma:quadrado:vermelho", legenda: "quadrado" }, { ref: "forma:triangulo:verde", legenda: "triângulo" }, { ref: "forma:retangulo:amarelo", legenda: "retângulo" }] },
    { tipo: "padrao", titulo: "Qual vem depois?", instrucao: "Descubra a regra e desenhe o que vem depois.", linhas: [["sol", "lua", "sol", "lua"], ["numero:2", "numero:4", "numero:6", "numero:8"], ["forma:circulo:azul", "forma:circulo:azul", "forma:quadrado:vermelho", "forma:circulo:azul", "forma:circulo:azul"]] },
    { tipo: "escreva", titulo: "Continhas com histórias", instrucao: "Resolva com desenhos ou de cabeça. Escreva a resposta.", itens: ["Lia tem 3 balões e ganhou mais 2. Quantos balões?", "Tinha 8 biscoitos. Comemos 3. Quantos sobraram?", "6 uvas para 2 amigos. Quantas para cada um?"] },
    { tipo: "labirinto", titulo: "O caminho do coelho", instrucao: "Leve o coelho até a cenoura. Depois escreva o código do caminho com setas.", grade: ["S..#..", ".#.#.#", ".#...#", ".####.", "......", "####.C"], personagem: "coelho", chegada: "cenoura" },
    { tipo: "lista", titulo: "Missões dos números", instrucao: "Cumpra as missões pela casa e marque as que fez.", itens: ["Contar as janelas da casa", "Achar 3 coisas redondas", "Medir a mesa com palmos", "Arrumar a mesa com um prato para cada pessoa", "Contar de 2 em 2 até 20"] },
  ],
  despedida: "Números, formas e desafios: você é um pequeno matemático!",
  continuidade: ["Continue o programa no app: cada dia traz um desafio novo.", "No mercado, peça para a criança contar as frutas que vão na sacola."],
};

export const MY_FIRST_ENGLISH_BOOK: Caderno = {
  slug: "my-first-english-book",
  titulo: "My First English Book",
  trilha: "todas",
  mundo: null,
  tipo: "caderno",
  universo: { sku: "little_geniuses", nome: "Little Geniuses", cor: COR_INGLES },
  descricao: "Flashcards para recortar, cores e animais em inglês para pintar, ligar e brincar.",
  objetivo: "Levar para o papel o vocabulário dos mundos Colors e Animals.",
  comoUsar: ["Antes de pintar, ouça a palavra no app e repita em voz alta.", "Recorte os flashcards e use para brincar de memória e de mímica.", "Não precisa ler em inglês: o importante é ouvir e falar."],
  materiais: ["Lápis de cor", "Tesoura sem ponta (uso do adulto)"],
  recomendacoes: ["Fale as palavras em inglês com naturalidade, sem medo de errar a pronúncia.", "Misture inglês e português sem problema: é assim que se começa.", "Elogie a tentativa de falar."],
  paginas: [
    { tipo: "colorir", titulo: "Colors", instrucao: "Pinte cada balão com a cor indicada e fale a cor em inglês.", figuras: [{ ref: "balao", legenda: "red" }, { ref: "balao", legenda: "blue" }, { ref: "balao", legenda: "yellow" }, { ref: "balao", legenda: "green" }] },
    { tipo: "ligue", titulo: "Color match", instrucao: "Ligue as coisas que têm a mesma cor. Say the color!", pares: [["maca", "cor:vermelho"], ["sol", "cor:amarelo"], ["arvore", "cor:verde"], ["peixe", "cor:azul"]] },
    { tipo: "colorir", titulo: "Animals", instrucao: "Pinte e diga o nome em inglês.", figuras: [{ ref: "gato", legenda: "cat" }, { ref: "cachorro", legenda: "dog" }, { ref: "pato", legenda: "duck" }, { ref: "peixe", legenda: "fish" }] },
    { tipo: "circule", titulo: "Find the animal", instrucao: "O adulto fala em inglês. A criança circula o bicho.", linhas: [
      { pergunta: "lion", opcoes: ["urso", "leao", "coelho"] }, { pergunta: "frog", opcoes: ["sapo", "tartaruga", "passaro"] }, { pergunta: "butterfly", opcoes: ["joaninha", "passaro", "borboleta"] },
    ] },
    { tipo: "cartas-recortar", titulo: "Flashcards: colors", instrucao: "Recorte e brinque: mostre a carta e diga a cor em inglês.", cartas: [
      { figura: "cor:vermelho", texto: "red" }, { figura: "cor:azul", texto: "blue" }, { figura: "cor:amarelo", texto: "yellow" },
      { figura: "cor:verde", texto: "green" }, { figura: "cor:roxo", texto: "purple" }, { figura: "cor:rosa", texto: "pink" },
    ] },
    { tipo: "cartas-recortar", titulo: "Flashcards: animals", instrucao: "Recorte e brinque de mímica: Is it a...?", cartas: [
      { figura: "leao", texto: "lion" }, { figura: "elefante", texto: "elephant" }, { figura: "coelho", texto: "rabbit" },
      { figura: "urso", texto: "bear" }, { figura: "sapo", texto: "frog" }, { figura: "tartaruga", texto: "turtle" },
    ] },
  ],
  despedida: "Great job! Você deu os primeiros passos no inglês.",
  continuidade: ["Continue nos mundos do app: cada palavra tem voz em inglês.", "Diga \"good morning\" e \"good night\" todos os dias."],
};

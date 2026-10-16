import type { Caderno } from "../cadernos/tipos";
import { CADERNO_DA_CONVERSA, CADERNO_DOS_NUMEROS, MY_FIRST_ENGLISH_BOOK } from "./cadernos";

const COMUNICADORES = CADERNO_DA_CONVERSA.universo!;
const MATEMATICA = CADERNO_DOS_NUMEROS.universo!;
const INGLES = MY_FIRST_ENGLISH_BOOK.universo!;

export const CADERNO_DA_CONVERSA_2: Caderno = {
  slug: "caderno-da-conversa-2", titulo: "Caderno da Conversa 2", trilha: "todas", mundo: null, tipo: "caderno", universo: COMUNICADORES,
  descricao: "Palavras do dia a dia, cartas, personagens, adivinhas, sílabas e o planejamento do livro, dos dias 15 a 60.",
  objetivo: "Levar para o papel as conversas, histórias e brincadeiras de linguagem das semanas 3 a 9 do programa.",
  comoUsar: ["Use junto com o dia do programa ou quando quiser.", "Para 2 a 4 anos, a criança aponta, fala e desenha; o adulto escreve.", "Para 5 a 7 anos, ela escreve como conseguir ou dita."],
  materiais: ["Lápis e borracha", "Lápis de cor"],
  recomendacoes: ["Valorize a ideia, não a ortografia.", "Leia em voz alta tudo o que a criança escreveu.", "Guarde as páginas: elas contam a história do programa."],
  paginas: [
    { tipo: "ligue", titulo: "Contrários", instrucao: "Ligue cada figura ao seu contrário e fale as duas palavras.", pares: [["copo-cheio", "copo-vazio"], ["sol", "lua"], ["elefante", "joaninha"], ["blocos-3", "blocos-1"]] },
    { tipo: "lista", titulo: "Palavras do corpo", instrucao: "Toque em cada parte do corpo e marque quando disser o nome.", itens: ["Cabeça", "Ombro", "Joelho", "Pé", "Cotovelo", "Nariz", "Orelha", "Barriga"], quadro: "Desenhe você inteiro" },
    { tipo: "escreva", titulo: "Uma carta de verdade", instrucao: "Escreva (ou dite) uma carta para alguém querido.", itens: ["Querido(a)...", "Eu quero contar que...", "Um beijo de..."], linhas: 3 },
    { tipo: "escreva", titulo: "Ficha do personagem", instrucao: "Invente um personagem e responda.", itens: ["Nome:", "Do que gosta:", "Do que tem medo:", "Qual é o sonho dele:"] },
    { tipo: "desenhe", titulo: "Livro sem palavras", instrucao: "Conte uma história só com desenhos. Depois conte em voz alta.", quadros: ["1", "2", "3", "4"] },
    { tipo: "circule", titulo: "O que é, o que é?", instrucao: "O adulto lê a adivinha. A criança circula a resposta.", linhas: [
      { pergunta: "É amarela, comprida e o macaco adora.", opcoes: ["laranja", "banana", "uva"] },
      { pergunta: "É redonda, pula e a gente chuta.", opcoes: ["bola", "sol", "maca"] },
      { pergunta: "Tem rodas e apita na linha.", opcoes: ["aviao", "carro", "trem"] },
    ] },
    { tipo: "circule", titulo: "Palmas das sílabas", instrucao: "Fale o nome da figura batendo uma palma para cada pedacinho. Circule o número de palmas.", linhas: [
      { modelo: "gato", opcoes: ["numero:1", "numero:2", "numero:3"] }, { modelo: "banana", opcoes: ["numero:2", "numero:3", "numero:4"] }, { modelo: "borboleta", opcoes: ["numero:3", "numero:4", "numero:5"] },
    ] },
    { tipo: "escreva", titulo: "Stop falado", instrucao: "Escolha uma letra e escreva (ou diga) uma palavra de cada grupo.", itens: ["Letra:", "Nome:", "Bicho:", "Comida:", "Lugar:"], linhas: 1 },
    { tipo: "desenhe", titulo: "Meu livro: o roteiro", instrucao: "Planeje o seu livro em quatro quadros.", quadros: ["Começo", "Problema", "Tentativa", "Solução"] },
  ],
  despedida: "Você é um comunicador completo: fala, escreve, conta e apresenta!",
  continuidade: ["Releia o seu livro com a família de vez em quando.", "Continue o diário falado toda semana."],
};

export const CADERNO_DOS_NUMEROS_2: Caderno = {
  slug: "caderno-dos-numeros-2", titulo: "Caderno dos Números 2", trilha: "todas", mundo: null, tipo: "caderno", universo: MATEMATICA,
  descricao: "Formas, medidas, somas, dobros e amigos do 10, dos dias 15 a 49 do programa.",
  objetivo: "Praticar no papel formas, medidas e adição das semanas 3 a 7 do programa Matemática Divertida.",
  comoUsar: ["Use tampinhas ou feijões para apoiar as contas.", "Para 2 a 4 anos: páginas de formas, tamanhos e contar.", "Para 5 a 7 anos: todas as páginas."],
  materiais: ["Lápis e borracha", "Lápis de cor", "Tampinhas"],
  recomendacoes: ["Pergunte como a criança pensou.", "Errar e apagar faz parte.", "Pare antes de cansar."],
  paginas: [
    { tipo: "colorir", titulo: "Formas e lados", instrucao: "Pinte as formas e conte os lados de cada uma.", figuras: [{ ref: "forma:triangulo:verde", legenda: "3 lados" }, { ref: "forma:quadrado:azul", legenda: "4 lados" }, { ref: "forma:hexagono:roxo", legenda: "6 lados" }, { ref: "forma:circulo:vermelho", legenda: "sem lados retos" }] },
    { tipo: "circule", titulo: "Comprido, pesado, alto", instrucao: "Circule a resposta de cada pergunta.", linhas: [
      { pergunta: "Qual é o mais pesado?", opcoes: ["borboleta", "elefante", "passaro"] },
      { pergunta: "Qual torre é a mais alta?", opcoes: ["blocos-1", "blocos-2", "blocos-3"] },
      { pergunta: "Qual copo está pela metade?", opcoes: ["copo-cheio", "copo-meio", "copo-vazio"] },
    ] },
    { tipo: "conte", titulo: "Conte e escreva", instrucao: "Conte cada grupo, pinte as bolinhas e escreva o número.", linhas: [{ figura: "uva", n: 7 }, { figura: "estrela", n: 9 }, { figura: "peixe", n: 10 }] },
    { tipo: "ligue", titulo: "Amigos do 10", instrucao: "Ligue os números que juntos fazem 10.", pares: [["numero:7", "numero:3"], ["numero:6", "numero:4"], ["numero:8", "numero:2"], ["numero:9", "numero:1"]] },
    { tipo: "escreva", titulo: "Dobros", instrucao: "Escreva o dobro de cada número.", itens: ["Dobro de 2:", "Dobro de 4:", "Dobro de 5:", "Dobro de 7:", "Dobro de 10:"], linhas: 1 },
    { tipo: "escreva", titulo: "Problemas de juntar", instrucao: "Resolva com desenhos ou de cabeça.", itens: ["Na estante tem 8 livros. Ganhei mais 5. Quantos livros?", "Bia tem 9 figurinhas e Teo tem 6. Quantas juntos?", "Comprei 6 maçãs e 6 bananas. Quantas frutas?"] },
    { tipo: "desenhe", titulo: "O mapa do quarto", instrucao: "Desenhe o seu quarto visto de cima e marque um tesouro com X.", quadros: ["Meu quarto visto de cima"] },
    { tipo: "lista", titulo: "Minha linha do tempo", instrucao: "Numere os momentos do seu dia na ordem e escreva a hora de cada um.", itens: ["Acordar: ___ horas", "Almoçar: ___ horas", "Brincar: ___ horas", "Jantar: ___ horas", "Dormir: ___ horas"] },
  ],
  despedida: "Formas, medidas e somas: você está ficando craque!",
  continuidade: ["No mercado, peça para a criança somar dois preços.", "Meçam coisas da casa com palmos e clipes."],
};

export const CADERNO_DOS_NUMEROS_3: Caderno = {
  slug: "caderno-dos-numeros-3", titulo: "Caderno dos Números 3", trilha: "todas", mundo: null, tipo: "caderno", universo: MATEMATICA,
  descricao: "Subtração, padrões, dezenas, gráficos, dinheiro, frações e geometria, dos dias 43 a 90.",
  objetivo: "Praticar no papel subtração, padrões, valor posicional, dados, dinheiro e geometria das semanas 7 a 13 do programa.",
  comoUsar: ["Use objetos para apoiar as contas e o dinheiro de brinquedo.", "Para 2 a 4 anos: padrões, labirinto, simetria e formas.", "Para 5 a 7 anos: todas as páginas."],
  materiais: ["Lápis e borracha", "Lápis de cor", "Papel quadriculado (opcional)"],
  recomendacoes: ["Leia os problemas em voz alta junto com a criança.", "Peça para conferir a resposta de outro jeito.", "Comemore o esforço."],
  paginas: [
    { tipo: "escreva", titulo: "Problemas de tirar", instrucao: "Resolva e escreva a resposta.", itens: ["Tinha 15 balas. Dei 6. Com quantas fiquei?", "Havia 18 peixes. 8 foram para outro aquário. Quantos ficaram?", "Tinha 20 reais e gastei 7. Quanto sobrou?"] },
    { tipo: "padrao", titulo: "Padrões que crescem", instrucao: "Descubra a regra e desenhe ou escreva o que vem depois.", linhas: [["numero:2", "numero:4", "numero:6", "numero:8"], ["numero:5", "numero:10", "numero:15", "numero:20"], ["sol", "lua", "estrela", "sol", "lua"]] },
    { tipo: "escreva", titulo: "Dezenas e unidades", instrucao: "Escreva quantas dezenas e quantas unidades tem cada número.", itens: ["23 = ___ dezenas e ___ unidades", "17 = ___ dezenas e ___ unidades", "40 = ___ dezenas e ___ unidades", "35 = ___ dezenas e ___ unidades"], linhas: 1 },
    { tipo: "lista", titulo: "Minha pesquisa", instrucao: "Pergunte para a família qual fruta preferem. Faça um tracinho para cada resposta.", itens: ["Banana:", "Maçã:", "Uva:", "Laranja:"], quadro: "Faça o gráfico de colunas da pesquisa" },
    { tipo: "escreva", titulo: "Preço e troco", instrucao: "Calcule o troco de cada compra.", itens: ["Suco de 3 reais, paguei com 5. Troco:", "Livro de 12 reais, paguei com 20. Troco:", "Dois sorvetes de 6 reais, paguei com 20. Troco:"], linhas: 1 },
    { tipo: "desenhe", titulo: "Metades e quartos", instrucao: "Divida a primeira pizza em 2 partes iguais e a segunda em 4. Pinte uma parte de cada.", quadros: ["Metade", "Um quarto"] },
    { tipo: "copie", titulo: "Complete a simetria", instrucao: "Olhe o modelo, dobre a folha e desenhe igual. Depois confira com um espelho.", linhas: [["forma:coracao:vermelho", "borboleta", "forma:estrela:amarelo"], ["forma:hexagono:verde", "forma:losango:roxo", "forma:circulo:azul"]] },
    { tipo: "labirinto", titulo: "Programe o carro", instrucao: "Leve o carro até a estrela. Depois escreva o programa com setas.", grade: ["S..#....", ".#.#.##.", ".#...#..", ".####.#.", "......#.", "#.####..", "#......C"], personagem: "carro", chegada: "estrela" },
    { tipo: "escreva", titulo: "Eu crio um problema", instrucao: "Invente um problema de matemática para alguém da família resolver.", itens: ["Meu problema:", "A resposta é:"], linhas: 3 },
  ],
  despedida: "90 dias de matemática: você é um pequeno matemático!",
  continuidade: ["Joguem o tabuleiro matemático criado no programa.", "Peça para a criança conferir o troco na padaria."],
};

export const MY_ENGLISH_BOOK_2: Caderno = {
  slug: "my-english-book-2", titulo: "My English Book 2", trilha: "todas", mundo: null, tipo: "caderno", universo: INGLES,
  descricao: "Food, Numbers e Toys: pintar, ligar, circular e flashcards para recortar.",
  objetivo: "Levar para o papel o vocabulário dos mundos Food, Numbers e Toys.",
  comoUsar: ["Antes de cada página, ouça as palavras no app.", "Fale as palavras em inglês enquanto pinta e liga.", "Recorte os flashcards para brincar de memória."],
  materiais: ["Lápis de cor", "Tesoura sem ponta (uso do adulto)"],
  recomendacoes: ["Não precisa ler em inglês: ouvir e falar é o que importa.", "Elogie as tentativas de pronúncia.", "Misturar inglês e português é normal no começo."],
  paginas: [
    { tipo: "colorir", titulo: "Food", instrucao: "Pinte e diga o nome em inglês.", figuras: [{ ref: "maca", legenda: "apple" }, { ref: "banana", legenda: "banana" }, { ref: "pao", legenda: "bread" }, { ref: "bolo", legenda: "cake" }] },
    { tipo: "conte", titulo: "Numbers", instrucao: "Count in English! Conte em inglês e pinte as bolinhas.", linhas: [{ figura: "maca", n: 3 }, { figura: "estrela", n: 5 }, { figura: "pato", n: 7 }, { figura: "balao", n: 10 }] },
    { tipo: "ligue", titulo: "Number match", instrucao: "Ligue o número à quantidade. Say the number!", pares: [["numero:2", "grupo:bola:2"], ["numero:4", "grupo:carro:4"], ["numero:6", "grupo:uva:6"], ["numero:8", "grupo:estrela:8"]] },
    { tipo: "circule", titulo: "Find the toy", instrucao: "O adulto fala em inglês. A criança circula o brinquedo.", linhas: [
      { pergunta: "train", opcoes: ["carro", "trem", "aviao"] }, { pergunta: "drum", opcoes: ["tambor", "bola", "livro"] }, { pergunta: "balloon", opcoes: ["bola", "presente", "balao"] },
    ] },
    { tipo: "cartas-recortar", titulo: "Flashcards: food and toys", instrucao: "Recorte e brinque de memória dizendo os nomes em inglês.", cartas: [
      { figura: "maca", texto: "apple" }, { figura: "uva", texto: "grapes" }, { figura: "sorvete", texto: "ice cream" },
      { figura: "carro", texto: "car" }, { figura: "aviao", texto: "plane" }, { figura: "livro", texto: "book" },
    ] },
  ],
  despedida: "Great job! Food, numbers and toys in English!",
  continuidade: ["Brinquem de restaurante em inglês.", "Contem os degraus da escada em inglês."],
};

export const MY_ENGLISH_BOOK_3: Caderno = {
  slug: "my-english-book-3", titulo: "My English Book 3", trilha: "todas", mundo: null, tipo: "caderno", universo: INGLES,
  descricao: "Nature, My House e Feelings: pintar, ligar, circular e flashcards para recortar.",
  objetivo: "Levar para o papel o vocabulário dos mundos Nature, My House e Feelings.",
  comoUsar: ["Antes de cada página, ouça as palavras no app.", "Fale as palavras em inglês enquanto pinta e liga.", "Use os flashcards dos sentimentos para a mímica."],
  materiais: ["Lápis de cor", "Tesoura sem ponta (uso do adulto)"],
  recomendacoes: ["Use as palavras no dia a dia: good morning, good night, I feel happy.", "Elogie as tentativas.", "Brinquem juntos: o inglês é para ser divertido."],
  paginas: [
    { tipo: "colorir", titulo: "Nature", instrucao: "Pinte e diga o nome em inglês.", figuras: [{ ref: "sol", legenda: "sun" }, { ref: "lua", legenda: "moon" }, { ref: "arvore", legenda: "tree" }, { ref: "flor", legenda: "flower" }] },
    { tipo: "numerar", titulo: "The little seed", instrucao: "Numere 1, 2 e 3 e conte a história: seed, sprout, flower.", linhas: [["flor", "semente", "broto"]] },
    { tipo: "circule", titulo: "My house", instrucao: "O adulto fala em inglês. A criança circula.", linhas: [
      { pergunta: "bed", opcoes: ["cama", "casa", "livro"] }, { pergunta: "spoon", opcoes: ["chave", "colher", "escova"] }, { pergunta: "shoe", opcoes: ["chapeu", "mochila", "sapato"] },
    ] },
    { tipo: "rostos", titulo: "Feelings", instrucao: "Faça cada carinha no espelho e diga em inglês: happy, sad, angry, scared.", emocoes: ["alegria", "tristeza", "raiva", "medo"], escrever: true },
    { tipo: "cartas-recortar", titulo: "Flashcards: feelings", instrucao: "Recorte e brinque de mímica: How do you feel?", cartas: [
      { figura: "emocao:alegria", texto: "happy" }, { figura: "emocao:tristeza", texto: "sad" }, { figura: "emocao:raiva", texto: "angry" },
      { figura: "emocao:medo", texto: "scared" }, { figura: "emocao:surpresa", texto: "surprised" }, { figura: "emocao:orgulho", texto: "proud" },
    ] },
  ],
  despedida: "Great job! Você completou os oito mundos do Little Geniuses!",
  continuidade: ["Pergunte todos os dias: How do you feel today?", "Façam o tour da casa em inglês para as visitas."],
};

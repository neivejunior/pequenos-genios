import type { Caderno } from "./tipos";

export const EU_CONSIGO: Caderno = {
  slug: "eu-consigo",
  titulo: "Eu Consigo!",
  trilha: "exploradores",
  mundo: "ideias",
  tipo: "caderno",
  descricao: "Autonomia, rotinas em ordem, escolhas, rabiscos para completar e a primeira invenção, de 2 a 4 anos.",
  objetivo: "Fortalecer a autonomia e a confiança, com tarefas do dia a dia e desenhos livres que valorizam a ideia da criança.",
  comoUsar: [
    "Deixe a criança escolher a cor, o lápis e a página do dia.",
    "Nos desenhos livres, não existe jeito certo. Pergunte: \"Me conta o que você desenhou?\".",
    "Use a página \"Eu consigo sozinho\" para comemorar conquistas da semana.",
  ],
  materiais: ["Giz de cera ou lápis de cor", "Brinquedos para organizar"],
  recomendacoes: [
    "Dê tempo para a criança tentar antes de ajudar.",
    "Elogie o esforço: \"Você tentou de novo e conseguiu!\".",
    "Ofereça escolhas pequenas no dia a dia: \"Camiseta azul ou verde?\".",
  ],
  paginas: [
    {
      tipo: "lista", titulo: "Eu consigo sozinho", instrucao: "Marque o que a criança já consegue fazer sozinha. Comemorem cada conquista!",
      itens: ["Lavar as mãos", "Guardar os brinquedos", "Calçar o sapato", "Escovar os dentes (com ajuda)", "Beber água no copo", "Escolher minha roupa"],
      quadro: "Desenhe uma coisa nova que você aprendeu",
    },
    {
      tipo: "numerar", titulo: "Minha rotina", instrucao: "O que vem primeiro? Um adulto ajuda a escrever 1, 2 e 3. A criança conta como faz.",
      linhas: [["sol-nascente", "escova", "pao"], ["escova", "livro", "cama"]],
    },
    {
      tipo: "colorir", titulo: "Eu escolho", instrucao: "Escolha as cores que você quiser para cada figura. Você é quem decide!",
      figuras: [{ ref: "chapeu", legenda: "chapéu" }, { ref: "sapato", legenda: "sapato" }, { ref: "mochila", legenda: "mochila" }, { ref: "balao", legenda: "balão" }],
    },
    {
      tipo: "rabiscos", titulo: "Complete o desenho", instrucao: "Cada quadro tem um rabisco. O que ele pode virar? Complete com a sua ideia.",
      formas: ["circulo", "onda", "zigue", "curva"],
    },
    {
      tipo: "desenhe", titulo: "Meu personagem", instrucao: "Invente um personagem. Ele pode ser um bicho, um monstrinho ou uma pessoa. Qual é o nome dele?",
      quadros: ["Meu personagem se chama..."],
    },
    {
      tipo: "labirinto", titulo: "Vamos para casa", instrucao: "Leve o carro até a casa. Passe o dedo primeiro, depois trace.",
      grade: ["S.#.", "#...", "#.##", "#..C"], personagem: "carro", chegada: "casa",
    },
    {
      tipo: "lista", titulo: "Organizando os brinquedos", instrucao: "Vamos arrumar juntos? Marque cada parte da missão quando terminar.",
      itens: ["Juntar os bichinhos", "Guardar os blocos na caixa", "Colocar os livros na prateleira", "Pôr as bolas no cesto", "Dar um viva para a arrumação!"],
    },
    {
      tipo: "desenhe", titulo: "Minha primeira invenção", instrucao: "Invente uma coisa que ainda não existe. Para que ela serve? Conte para alguém!",
      quadros: ["Minha invenção"],
    },
  ],
  despedida: "Você conseguiu! Escolheu, inventou, organizou e fez muitas coisas sozinho.",
  continuidade: [
    "Monte com a criança um quadro de rotina com desenhos para a manhã e a noite.",
    "Deixe pequenas tarefas da casa para ela: regar a planta, pôr os guardanapos na mesa.",
    "No app, experimente as atividades do mundo das Ideias para 2 a 4 anos.",
  ],
};

export const INVENTORES_DE_IDEIAS: Caderno = {
  slug: "inventores-de-ideias",
  titulo: "Inventores de Ideias",
  trilha: "descobridores",
  mundo: "ideias",
  tipo: "caderno",
  descricao: "Máquinas imaginárias, mapa de ideias, ficha do autor, projetos e missões de invenção, de 5 a 7 anos.",
  objetivo: "Estimular criatividade, planejamento e resolução de problemas, do primeiro rabisco até testar a ideia.",
  comoUsar: [
    "Primeiro muitas ideias, depois escolher uma. Não descarte nenhuma ideia cedo demais.",
    "Algumas páginas viram projetos de verdade com sucata: caixas, rolos, tampinhas e fita.",
    "Peça que a criança explique como a invenção funciona, passo a passo.",
  ],
  materiais: ["Lápis e borracha", "Lápis de cor", "Sucata limpa (caixas, rolos, tampinhas)", "Fita adesiva e cola"],
  recomendacoes: [
    "Ideias \"malucas\" são bem-vindas: muitas invenções começaram assim.",
    "Quando algo não funcionar, pergunte: \"O que podemos mudar para testar de novo?\".",
    "Supervisione o uso de tesoura e cola.",
  ],
  paginas: [
    {
      tipo: "desenhe", titulo: "Minha máquina imaginária", instrucao: "Invente uma máquina que faz algo incrível. Desenhe e dê um nome para ela.",
      quadros: ["Nome da máquina e para que ela serve", "Como ela funciona"],
    },
    {
      tipo: "rabiscos", titulo: "Seis círculos", instrucao: "Transforme cada círculo em uma coisa diferente. Quantas ideias você consegue ter?",
      formas: ["circulo", "circulo", "circulo", "circulo", "circulo", "circulo"],
    },
    {
      tipo: "mapa", titulo: "Mapa de ideias", instrucao: "Escreva ou desenhe um tema no meio. Em cada balão, coloque uma ideia ligada a ele.",
      centro: "Meu tema", baloes: ["Onde?", "Quem?", "Como?", "Para quê?", "E se...?", "Cores"],
    },
    {
      tipo: "escreva", titulo: "Ficha do autor", instrucao: "Planeje uma história antes de contar. Depois conte para a família!",
      itens: ["Personagem: quem é?", "Lugar: onde acontece?", "Problema: o que deu errado?", "Solução: como resolveram?"],
    },
    {
      tipo: "lista", titulo: "Quadro do projeto", instrucao: "Escolha um projeto para construir com sucata. Marque cada etapa quando terminar.",
      itens: ["Escolher o que vou construir", "Separar os materiais", "Fazer um desenho do plano", "Construir", "Testar", "Melhorar uma parte", "Apresentar para a família"],
      quadro: "Desenhe como ficou",
    },
    {
      tipo: "desenhe", titulo: "Desenhe uma solução", instrucao: "O gato não alcança o livro na prateleira alta. Invente uma solução e desenhe.",
      quadros: ["O problema", "Minha solução"],
    },
    {
      tipo: "escreva", titulo: "Três jeitos", instrucao: "Para cada desafio, pense em três jeitos diferentes de resolver.",
      itens: ["Como levar água sem copo?", "Como fazer o irmão rir sem falar?", "Como atravessar um rio de mentirinha?"],
    },
    {
      tipo: "desenhe", titulo: "Missão invenção", instrucao: "Escolha uma ideia deste caderno, faça um plano e teste de verdade. O que você descobriu?",
      quadros: ["Meu plano", "O que aconteceu no teste"],
    },
  ],
  despedida: "Você pensou, planejou, testou e melhorou. É assim que os inventores trabalham!",
  continuidade: [
    "Guarde uma caixa de sucata limpa para invenções de fim de semana.",
    "Quando surgir um problema em casa, pergunte: \"Que ideia você tem para resolver?\".",
    "No app, experimente as atividades do mundo das Ideias para 5 a 7 anos.",
  ],
};

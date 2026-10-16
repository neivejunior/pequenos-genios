import { EMOCAO_NOME, EMOCOES } from "@/art/figuras-formas";
import { figurasDaHistoria, HISTORIAS } from "../historias";
import { JORNADA_NOME, JORNADAS } from "../jornada";
import type { Caderno, PaginaCaderno } from "./tipos";

const BASE: Pick<Caderno, "trilha" | "mundo" | "tipo" | "objetivo" | "materiais" | "recomendacoes" | "continuidade"> = {
  trilha: "todas", mundo: null, tipo: "bonus", objetivo: "", materiais: [], recomendacoes: [], continuidade: [],
};

export const CALENDARIO_30_DIAS: Caderno = {
  ...BASE,
  slug: "calendario-30-dias",
  titulo: "Calendário dos 30 Dias",
  descricao: `O calendário da jornada \"${JORNADA_NOME}\" para colar na geladeira e marcar cada descoberta.`,
  comoUsar: ["Imprima a página da trilha da sua criança e cole num lugar visível.", "Marque o quadradinho de cada dia feito. Pular um dia não tem problema: é só continuar de onde parou."],
  paginas: (["exploradores", "descobridores"] as const).map((t): PaginaCaderno => ({
    tipo: "calendario",
    titulo: t === "exploradores" ? "Minha jornada (2 a 4 anos)" : "Minha jornada (5 a 7 anos)",
    instrucao: "Faça a atividade do dia no app ou no papel e pinte o quadradinho. Cada dia é uma nova descoberta!",
    dias: JORNADAS[t].map((d) => ({ dia: d.dia, tema: d.tema })),
  })),
  despedida: "Trinta dias de descobertas! Que tal escolher as atividades preferidas e brincar de novo?",
};

const cartasEmocoes = (lista: readonly (typeof EMOCOES)[number][]) => lista.map((e) => ({ figura: `emocao:${e}`, texto: EMOCAO_NOME[e] }));

export const BARALHO_DAS_EMOCOES: Caderno = {
  ...BASE,
  slug: "baralho-das-emocoes",
  titulo: "Baralho das Emoções",
  descricao: "Dez cartas de emoções para recortar e brincar de mímica, adivinhar e contar histórias.",
  comoUsar: [
    "Imprima, recorte (o adulto usa a tesoura) e, se quiser, cole em papelão para durar mais.",
    "Mímica: tire uma carta e faça a carinha. Quem adivinhar a emoção?",
    "Conte uma vez: tire uma carta e conte uma vez em que você se sentiu assim.",
    "Hoje eu estou: de manhã ou à noite, cada um escolhe a carta do seu dia.",
  ],
  paginas: [
    { tipo: "texto", titulo: "Como brincar com o baralho", instrucao: "", secoes: [
      { titulo: "Mímica das emoções", paragrafos: ["Embaralhe as cartas viradas para baixo. Cada pessoa tira uma e faz a carinha e o corpo daquela emoção, sem falar. Os outros tentam adivinhar."] },
      { titulo: "Conte uma vez", paragrafos: ["Tire uma carta e conte uma vez em que você se sentiu assim. O adulto também participa: as crianças aprendem muito ouvindo que os adultos sentem as mesmas coisas."] },
      { titulo: "Hoje eu estou", paragrafos: ["Deixe as cartas num lugar fácil. A criança escolhe a carta que combina com o dia dela. Todas as emoções são aceitas, e vocês podem conversar sobre o que ajuda."] },
      { titulo: "O que ajuda?", paragrafos: ["Escolha uma carta e pensem juntos: o que ajuda quando a gente sente isso? Um abraço, respirar, conversar, desenhar, pedir ajuda."] },
    ] },
    { tipo: "cartas-recortar", titulo: "Cartas das emoções (1)", instrucao: "Recorte nas linhas tracejadas.", cartas: cartasEmocoes(EMOCOES.slice(0, 6)) },
    { tipo: "cartas-recortar", titulo: "Cartas das emoções (2)", instrucao: "Recorte nas linhas tracejadas.", cartas: cartasEmocoes(EMOCOES.slice(6)) },
  ],
  despedida: "Todas as emoções fazem parte da gente. O baralho ajuda a dar nome a cada uma.",
};

export const CINQUENTA_PERGUNTAS: Caderno = {
  ...BASE,
  slug: "50-perguntas-para-conversar",
  titulo: "50 Perguntas para Conversar",
  descricao: "Perguntas separadas por idade para o jantar, o carro, o banho ou a hora de dormir.",
  comoUsar: ["Escolha uma pergunta por dia. Não precisa seguir a ordem.", "Responda também! A conversa fica melhor quando todos participam.", "Se a criança não quiser responder, tudo bem. Tente outra hora."],
  paginas: [
    { tipo: "lista", titulo: "Para 2 e 3 anos", instrucao: "Perguntas curtas, para responder falando, apontando ou mostrando. Marque as que já conversaram.", itens: [
      "Qual é o seu bicho preferido? Como ele faz?", "De que cor é a sua roupa hoje?", "O que você comeu de gostoso?", "Com quem você brincou?",
      "Qual é o seu brinquedo preferido?", "O que tem no céu?", "Onde você dorme?", "O que deixa você feliz?",
      "Que música você gosta de cantar?", "O que você viu na rua hoje?", "Quem mora na nossa casa?", "O que você quer fazer amanhã?",
      "Qual é a sua fruta preferida?", "Que barulho a chuva faz?", "Me mostra como você faz uma careta engraçada?",
    ] },
    { tipo: "lista", titulo: "Para 4 e 5 anos", instrucao: "Perguntas para imaginar, lembrar e explicar. Marque as que já conversaram.", itens: [
      "Qual foi a parte mais legal do seu dia?", "Se você fosse um bicho, qual seria? Por quê?", "O que você faria se fosse invisível por um dia?",
      "O que deixa você com medo? O que ajuda?", "Quem é seu amigo? Do que vocês brincam?", "O que você aprendeu hoje?",
      "Se você pudesse voar, para onde iria?", "Qual é a coisa mais difícil de esperar?", "Como você ajudou alguém hoje?",
      "O que você quer ser quando crescer?", "Qual é a sua história preferida? Me conta?", "Se a gente tivesse um dragão, qual seria o nome dele?",
      "O que deixa você bravo?", "Qual é a comida mais estranha que você já provou?", "Que invenção você gostaria de criar?",
      "O que você gosta na sua escola?", "Qual foi o seu melhor sonho?",
    ] },
    { tipo: "lista", titulo: "Para 6 e 7 anos", instrucao: "Perguntas para pensar, opinar e argumentar. Marque as que já conversaram.", itens: [
      "Qual foi um momento em que você se sentiu orgulhoso de si?", "Se você pudesse mudar uma regra da casa, qual seria? Por quê?",
      "O que é ser um bom amigo?", "Qual é uma coisa que você ainda não sabe fazer, mas quer aprender?", "O que você faria com um dia inteiro livre?",
      "Se você mandasse na cidade, o que mudaria?", "O que você faz quando alguém está triste?", "Qual é o melhor jeito de resolver uma briga?",
      "Que pergunta você gostaria de fazer a um cientista?", "Se você escrevesse um livro, sobre o que seria?", "O que é mais legal: ser criança ou ser adulto? Por quê?",
      "Qual foi a coisa mais corajosa que você já fez?", "O que você agradece hoje?", "Se os bichos falassem, qual você queria ouvir?",
      "Como seria o planeta perfeito?", "O que você ensinaria para uma criança menor?", "Qual erro ensinou alguma coisa para você?",
      "Que pergunta você quer fazer para mim?",
    ] },
  ],
  despedida: "Conversar todos os dias, mesmo que por poucos minutos, é um presente para a criança e para você.",
};

export const QUADRO_DAS_CONQUISTAS: Caderno = {
  ...BASE,
  slug: "quadro-das-pequenas-conquistas",
  titulo: "Quadro das Pequenas Conquistas",
  descricao: "Um quadro de quatro semanas para pintar estrelas e comemorar o esforço de cada dia.",
  comoUsar: ["Pinte uma estrela no dia em que a criança tentar algo, fizer uma atividade ou ajudar alguém.", "Comemore o esforço, não o resultado: tentar já vale uma estrela.", "O quadro é da criança. Não compare com irmãos ou amigos."],
  paginas: [
    { tipo: "quadro-conquistas", titulo: "Minhas pequenas conquistas (2 a 4 anos)", instrucao: "Pinte uma estrela para cada dia em que você brincou, tentou ou ajudou.", semanas: 4, itens: [
      "Guardei os brinquedos", "Tentei uma coisa nova", "Usei uma palavra mágica", "Esperei a minha vez", "Contei como eu me sentia", "Fiz uma atividade com a família",
    ] },
    { tipo: "quadro-conquistas", titulo: "Minhas pequenas conquistas (5 a 7 anos)", instrucao: "Pinte uma estrela para cada dia de missão cumprida. Você decide qual foi a conquista do dia!", semanas: 4, itens: [
      "Terminei um desafio difícil", "Ajudei alguém sem ninguém pedir", "Tentei de novo depois de errar", "Resolvi uma briga conversando", "Inventei uma ideia nova", "Li ou contei uma história",
    ] },
  ],
  despedida: "Cada estrela é um passo. O mais bonito é ver o quanto você tentou!",
};

const CARTAS_KIT = [
  ["gato", "cachorro", "pato", "vaca", "sapo", "coelho"],
  ["maca", "banana", "uva", "bolo", "sorvete", "pao"],
  ["carro", "trem", "aviao", "bola", "tambor", "balao"],
];

export const KIT_JOGO_DA_MEMORIA: Caderno = {
  ...BASE,
  slug: "kit-jogo-da-memoria",
  titulo: "Kit Jogo da Memória",
  descricao: "Dezoito pares de cartas (bichos, comidas e brinquedos) para recortar e jogar em família.",
  comoUsar: [
    "Imprima e recorte as cartas (o adulto usa a tesoura). Colar em papelão deixa mais firme.",
    "Para 2 e 3 anos, comece com 3 pares. Para 4 e 5 anos, 6 a 8 pares. Para 6 e 7 anos, use todas.",
  ],
  paginas: [
    { tipo: "texto", titulo: "Como jogar", instrucao: "", secoes: [
      { titulo: "Jogo da memória clássico", paragrafos: ["Embaralhe as cartas viradas para baixo, em fileiras. Cada um, na sua vez, vira duas cartas. Se forem iguais, fica com o par e joga de novo. Se não forem, desvira e passa a vez."] },
      { titulo: "Versão para os pequenos", paragrafos: ["Comece com poucas cartas viradas para cima. Peça para a criança encontrar os pares. Depois, vire só uma carta de cada par para baixo."] },
      { titulo: "Versão cooperativa", paragrafos: ["Todos jogam no mesmo time contra o relógio de areia ou uma música. Vale ajudar: \"Acho que o gato estava ali!\"."] },
      { titulo: "Diga o nome", paragrafos: ["Ao virar cada carta, diga o nome, o som do bicho ou a cor da figura. É também um jogo de palavras."] },
    ] },
    ...CARTAS_KIT.map((grupo, k): PaginaCaderno => ({
      tipo: "cartas-recortar", titulo: `Cartas do jogo (${k + 1} de ${CARTAS_KIT.length})`, instrucao: "Recorte nas linhas tracejadas. Cada figura aparece duas vezes.",
      cartas: grupo.flatMap((f) => [{ figura: f }, { figura: f }]),
    })),
  ],
  despedida: "Bom jogo! Deixe a criança ganhar às vezes: o importante é querer jogar de novo.",
};

export const TRINTA_HISTORIAS: Caderno = {
  ...BASE,
  slug: "30-historias-para-ler-e-conversar",
  titulo: "30 Histórias para Ler e Conversar",
  descricao: "Histórias originais e curtas, com perguntas para conversar depois. Também dá para ler no app.",
  comoUsar: [
    "As 15 primeiras são para 2 a 4 anos. As 15 últimas, para 5 a 7 anos.",
    "Leia devagar, mudando a voz dos personagens. Pare para a criança imaginar o que vem depois.",
    "Depois, escolha uma ou duas perguntas. Não precisa fazer todas.",
  ],
  paginas: HISTORIAS.map((h): PaginaCaderno => ({
    tipo: "historia", titulo: h.titulo, instrucao: "",
    figuras: figurasDaHistoria(h), paragrafos: h.paginas.map((p) => p.texto), perguntas: h.perguntas, conversa: h.conversa,
  })),
  despedida: "Fim! Agora é a vez de vocês inventarem a história número 31.",
};

export const BONUS = [CALENDARIO_30_DIAS, TRINTA_HISTORIAS, BARALHO_DAS_EMOCOES, CINQUENTA_PERGUNTAS, QUADRO_DAS_CONQUISTAS, KIT_JOGO_DA_MEMORIA];

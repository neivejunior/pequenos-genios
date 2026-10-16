import { historia, type Historia } from "./tipos";

const E = "exploradores" as const;

/** 15 histórias para 2 a 4 anos: frases curtas, poucas personagens e uma pergunta no caminho. */
export const HISTORIAS_PEQUENOS: Historia[] = [
  historia("o-pato-que-dizia-oi", "O Pato que Dizia Oi", E, "palavras", [
    { texto: "O pato Quico acordou feliz. Ele abriu a asa e disse: \"Oi, sol!\".", figuras: ["pato", "sol"] },
    { texto: "No caminho, encontrou a vaca. \"Oi, vaca!\". E a vaca respondeu: \"Muuu! Oi, Quico!\".", figuras: ["pato", "vaca"] },
    { texto: "Depois, viu um bicho pequenininho numa flor. \"Oi! Quem é você?\".", figuras: ["joaninha", "flor"],
      pergunta: { texto: "Quem estava na flor?", opcoes: ["joaninha", "elefante", "peixe"], certa: 0 } },
    { texto: "\"Eu sou a joaninha!\". E os três foram passear juntos, dizendo oi para todo mundo.", figuras: ["pato", "vaca", "joaninha"] },
  ], ["Para quem você diz oi de manhã?", "Que som a vaca faz?", "Que outro bicho o Quico pode encontrar?"],
  "Brinquem de dizer oi para os objetos da casa, como o Quico: \"Oi, cama! Oi, colher!\"."),

  historia("a-mochila-da-lia", "A Mochila da Lia", E, "palavras", [
    { texto: "A coelha Lia ia passear. Ela pegou a mochila azul.", figuras: ["coelho", "mochila"] },
    { texto: "Dentro, ela colocou uma maçã, um livro e o chapéu.", figuras: ["maca", "livro", "chapeu"] },
    { texto: "No parque, começou a chover! Lia procurou na mochila...", figuras: ["nuvem", "mochila"],
      pergunta: { texto: "O que a Lia precisava?", opcoes: ["sorvete", "guarda-chuva", "bola"], certa: 1 } },
    { texto: "Ops! Ela esqueceu o guarda-chuva. Então usou o chapéu e voltou correndo, rindo na chuva.", figuras: ["coelho", "chapeu", "emocao:alegria"] },
  ], ["O que você leva na sua mochila?", "O que a gente usa quando chove?", "O que a Lia pode lembrar na próxima vez?"],
  "Arrumem juntos uma mochila de passeio e digam o nome de cada coisa que entra."),

  historia("o-trem-das-formas", "O Trem das Formas", E, "logica", [
    { texto: "Piuí! O trem chegou na estação. Ele levava caixas de muitas formas.", figuras: ["trem"] },
    { texto: "Tinha uma caixa redonda, uma quadrada e uma de triângulo.", figuras: ["forma:circulo:azul", "forma:quadrado:vermelho", "forma:triangulo:verde"] },
    { texto: "O urso pediu: \"Eu quero a caixa redonda, por favor!\".", figuras: ["urso"],
      pergunta: { texto: "Qual é a caixa redonda?", opcoes: ["forma:triangulo:verde", "forma:circulo:azul", "forma:quadrado:vermelho"], certa: 1 } },
    { texto: "Dentro dela tinha uma bola! O urso agradeceu, e o trem foi embora: piuí, piuí!", figuras: ["urso", "bola"] },
  ], ["Que coisas redondas tem na sua casa?", "O que mais poderia estar dentro das caixas?", "Que barulho o trem faz?"],
  "Procurem pela casa uma coisa redonda, uma quadrada e uma de triângulo."),

  historia("grande-e-pequeno", "Grande e Pequeno", E, "logica", [
    { texto: "O elefante Tonhão era grande, grande, grande.", figuras: ["elefante"] },
    { texto: "A joaninha Pitica era pequena, pequenininha.", figuras: ["joaninha"] },
    { texto: "Um dia, a bola caiu num buraco bem fundinho. Tonhão não cabia lá dentro.", figuras: ["elefante", "bola"],
      pergunta: { texto: "Quem cabe no buraco pequeno?", opcoes: ["elefante", "joaninha", "vaca"], certa: 1 } },
    { texto: "Pitica entrou e empurrou. Tonhão puxou com a tromba. Juntos, pegaram a bola!", figuras: ["elefante", "joaninha", "emocao:alegria"] },
  ], ["O que você consegue fazer porque é pequeno?", "E o que um adulto alcança porque é grande?", "Como os dois se ajudaram?"],
  "Comparem tamanhos em casa: o sapato do adulto e o da criança, a colher grande e a pequena."),

  historia("onde-esta-o-gato", "Onde Está o Gato?", E, "memoria", [
    { texto: "O gato Fofo adora brincar de esconder.", figuras: ["gato"] },
    { texto: "Primeiro, ele se escondeu atrás da árvore. Depois, embaixo da cama.", figuras: ["arvore", "cama"] },
    { texto: "Por último, ele entrou numa caixa de presente!", figuras: ["presente"],
      pergunta: { texto: "Onde o Fofo se escondeu por último?", opcoes: ["cama", "arvore", "presente"], certa: 2 } },
    { texto: "\"Achei!\", gritou a Lulu. E o Fofo pulou para fora: miau!", figuras: ["gato", "presente", "emocao:surpresa"] },
  ], ["Onde você gosta de se esconder?", "Você lembra dos três esconderijos do Fofo?", "Quem procura você?"],
  "Brinquem de esconde-esconde com um bichinho de pelúcia e lembrem juntos onde ele já esteve."),

  historia("a-feira-da-vovo", "A Feira da Vovó", E, "memoria", [
    { texto: "A vovó foi à feira com o Teo. Ela disse: \"Vamos comprar banana, uva e laranja\".", figuras: ["banana", "uva", "laranja"] },
    { texto: "Teo repetiu baixinho: \"Banana, uva, laranja. Banana, uva, laranja\".", figuras: ["emocao:calma"] },
    { texto: "Na banca, o moço perguntou: \"O que vocês querem?\".", figuras: ["cenoura", "maca"],
      pergunta: { texto: "O que eles iam comprar?", opcoes: ["banana", "cenoura", "bolo"], certa: 0 } },
    { texto: "Teo lembrou tudo! A vovó ficou orgulhosa e deu um abraço apertado nele.", figuras: ["banana", "uva", "laranja", "emocao:orgulho"] },
  ], ["Qual fruta você mais gosta?", "Que truque o Teo usou para lembrar?", "O que tem na feira?"],
  "Antes de sair, combinem três coisas para lembrar e repitam juntos, como o Teo."),

  historia("o-trovao-do-ursinho", "O Trovão do Ursinho", E, "emocoes", [
    { texto: "Era noite. O ursinho Bento estava na cama, quentinho.", figuras: ["urso", "cama", "lua"] },
    { texto: "De repente: BRUUUM! Um trovão bem alto!", figuras: ["nuvem", "emocao:medo"] },
    { texto: "Bento sentiu o coração batendo rápido.", figuras: ["urso", "emocao:medo"],
      pergunta: { texto: "O que pode ajudar o Bento?", opcoes: ["emocao:calma", "tambor", "livro"] } },
    { texto: "A mamãe ursa veio, deu um abraço e respiraram juntos. O trovão foi ficando longe, longe...", figuras: ["urso", "emocao:calma"] },
  ], ["Do que você tem um pouquinho de medo?", "O que ajuda você quando sente medo?", "Vamos respirar como o Bento?"],
  "Mostre que todo mundo sente medo às vezes, e que pedir colo é uma ótima ideia."),

  historia("a-torre-que-caiu", "A Torre que Caiu", E, "emocoes", [
    { texto: "O sapo Didi fez uma torre bem alta de blocos.", figuras: ["sapo", "blocos-3"] },
    { texto: "Então... CRASH! A torre caiu.", figuras: ["blocos-1"] },
    { texto: "Didi ficou bravo. Ele queria chutar os blocos.", figuras: ["sapo", "emocao:raiva"],
      pergunta: { texto: "O que o Didi pode fazer com a raiva?", opcoes: ["emocao:calma", "emocao:raiva", "emocao:surpresa"] } },
    { texto: "Didi respirou fundo, contou até três e começou de novo. A nova torre ficou ainda mais bonita!", figuras: ["sapo", "blocos-3", "emocao:orgulho"] },
  ], ["Você já ficou bravo quando algo caiu?", "O que o Didi fez para se acalmar?", "Vamos contar até três juntos?"],
  "Quando algo der errado, nomeie a emoção (\"você ficou bravo\") e ajude a tentar de novo."),

  historia("o-presente-surpresa", "O Presente Surpresa", E, "emocoes", [
    { texto: "Era aniversário da coelha Mel. Tinha bolo e balões!", figuras: ["coelho", "bolo", "balao"] },
    { texto: "O pato chegou com uma caixa enorme.", figuras: ["pato", "presente"] },
    { texto: "Mel abriu devagarinho... e lá dentro tinha um tambor!", figuras: ["tambor"],
      pergunta: { texto: "Como a Mel ficou?", opcoes: ["emocao:tristeza", "emocao:surpresa", "emocao:medo"] } },
    { texto: "Mel tocou: tum, tum, tum! E todo mundo dançou na festa.", figuras: ["coelho", "tambor", "emocao:alegria"] },
  ], ["Que surpresa você gostaria de ganhar?", "Como fica o seu rosto quando você se surpreende?", "Vamos fazer tum, tum, tum?"],
  "Façam caretas de surpresa no espelho e inventem o que poderia ter na caixa."),

  historia("minha-vez-sua-vez", "Minha Vez, Sua Vez", E, "amizade", [
    { texto: "No parque, tinha só um balanço. O gato e o cachorro queriam ir.", figuras: ["gato", "cachorro"] },
    { texto: "\"Eu primeiro!\", disse o gato. \"Não, eu!\", disse o cachorro.", figuras: ["emocao:raiva"] },
    { texto: "A tartaruga teve uma ideia.", figuras: ["tartaruga"],
      pergunta: { texto: "Qual é uma boa ideia?", opcoes: ["emocao:raiva", "emocao:calma", "emocao:tristeza"] } },
    { texto: "\"Cada um balança contando até dez!\". E assim foi: uma vez o gato, outra vez o cachorro. Todo mundo brincou.", figuras: ["gato", "cachorro", "emocao:alegria"] },
  ], ["É difícil esperar a vez?", "O que você faz enquanto espera?", "Vamos contar até dez juntos?"],
  "Usem a contagem até dez para revezar um brinquedo nesta semana."),

  historia("o-sorvete-dividido", "O Sorvete Dividido", E, "amizade", [
    { texto: "O leão Juba ganhou um sorvete enorme.", figuras: ["leao", "sorvete"] },
    { texto: "O passarinho olhou com vontade. Ele não tinha sorvete.", figuras: ["passaro", "emocao:tristeza"] },
    { texto: "Juba pensou um pouquinho.", figuras: ["leao"],
      pergunta: { texto: "O que o Juba pode fazer?", opcoes: ["colher", "sapato", "chave"] } },
    { texto: "Ele pegou uma colher e deu um pouco para o amigo. Os dois sorriram, com a boca geladinha!", figuras: ["leao", "passaro", "emocao:alegria"] },
  ], ["O que você gosta de dividir?", "Como o passarinho se sentiu no começo? E no fim?", "O que é difícil de dividir?"],
  "Na hora do lanche, deixe a criança servir um pedacinho para alguém da família."),

  historia("a-vaca-que-chegou", "A Vaca que Chegou", E, "amizade", [
    { texto: "Uma vaca nova chegou na fazenda. Ela ficou quietinha num canto.", figuras: ["vaca", "emocao:vergonha"] },
    { texto: "O pato viu e pensou: \"Ela está sozinha\".", figuras: ["pato"] },
    { texto: "O pato chegou perto da vaca.", figuras: ["pato", "vaca"],
      pergunta: { texto: "O que o pato pode dizer?", opcoes: ["emocao:alegria", "emocao:raiva", "emocao:medo"] } },
    { texto: "\"Oi! Quer brincar de bola?\". A vaca sorriu, e logo os dois eram amigos.", figuras: ["pato", "vaca", "bola"] },
  ], ["Você já foi o novo em algum lugar?", "Como a gente convida alguém para brincar?", "O que a vaca sentiu no fim?"],
  "Treinem com bonecos a frase \"Quer brincar comigo?\"."),

  historia("a-semente-da-nina", "A Semente da Nina", E, "ideias", [
    { texto: "Nina achou uma semente pequenininha. \"O que será que vai nascer?\".", figuras: ["semente"] },
    { texto: "Ela colocou na terra e regou com o copo d'água.", figuras: ["semente", "copo-cheio"] },
    { texto: "Esperou um dia, dois dias, três dias... e apareceu um brotinho!", figuras: ["broto", "sol"],
      pergunta: { texto: "O que vem depois do broto?", opcoes: ["semente", "planta", "nuvem"], certa: 1 } },
    { texto: "O broto cresceu e virou uma plantinha. Nina cuidou dela todos os dias.", figuras: ["planta", "emocao:orgulho"] },
  ], ["O que uma planta precisa para crescer?", "O que você gostaria de plantar?", "O que mais cresce devagarinho?"],
  "Plantem um grão de feijão num copo com algodão e observem juntos a cada dia."),

  historia("eu-consigo-sozinho", "Eu Consigo Sozinho", E, "ideias", [
    { texto: "O cachorrinho Bidu queria calçar o sapato sozinho.", figuras: ["cachorro", "sapato"] },
    { texto: "Na primeira vez, o sapato ficou no pé errado. Bidu riu.", figuras: ["sapato", "emocao:surpresa"] },
    { texto: "Na segunda vez, o sapato não entrou.", figuras: ["emocao:frustracao"],
      pergunta: { texto: "O que o Bidu pode fazer?", opcoes: ["emocao:calma", "cama", "emocao:raiva"] } },
    { texto: "Bidu respirou e tentou de novo, devagar. Conseguiu! \"Eu consigo!\", latiu feliz.", figuras: ["cachorro", "sapato", "emocao:orgulho"] },
  ], ["O que você já consegue fazer sozinho?", "O que você está aprendendo agora?", "Como é tentar de novo?"],
  "Escolha uma pequena tarefa para a criança fazer sozinha nesta semana e comemore cada tentativa."),

  historia("o-chapeu-magico", "O Chapéu Mágico", E, "ideias", [
    { texto: "Gênio achou um chapéu no baú. \"Será que é mágico?\".", figuras: ["chapeu"] },
    { texto: "Ele colocou o chapéu e disse: \"Quero ser um avião!\". E abriu os braços: vrum!", figuras: ["chapeu", "aviao"] },
    { texto: "Depois, imaginou outra coisa.", figuras: ["chapeu"],
      pergunta: { texto: "No que o Gênio pode se transformar?", opcoes: ["leao", "trem", "peixe"] } },
    { texto: "Leão, trem, peixe... O chapéu não era mágico. A mágica estava na imaginação do Gênio!", figuras: ["chapeu", "estrela", "emocao:alegria"] },
  ], ["No que você quer se transformar?", "Que barulho faz um avião?", "O que mais pode ser mágico?"],
  "Peguem um chapéu ou pano e brinquem de se transformar, cada um escolhendo uma vez."),
];

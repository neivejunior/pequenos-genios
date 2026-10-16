import type { FiguraRef } from "@/art/figuras";
import type { Atividade, Idade, PaginaHistoria } from "../tipos";
import { criarItem } from "./item";

type Palavra = [figura: FiguraRef, ingles: string, portugues: string];
type Historia = { titulo: string; paginas: PaginaHistoria[]; perguntas: string[] };
type Brincadeira = { titulo: string; descricao: string; para: string; passos: string[]; perguntas: string[]; ampliar: string; materiais?: string[]; cartas?: string[] };
type Mundo = {
  slug: string; nome: string; pt: string;
  pequenos: { palavras: Palavra[]; historia: Historia; brincadeira: Brincadeira };
  grandes: { palavras: Palavra[]; historia: Historia; brincadeira: Brincadeira };
};

const VOZ = "A palavra em inglês sai pela voz do aparelho. Se não houver voz em inglês, o adulto lê a palavra.";

/** Rodadas de ouvir: cada palavra vira uma rodada, com duas outras do mesmo mundo como opções. */
function rodadas(palavras: Palavra[]) {
  return palavras.map(([fig, en], k) => {
    const outras = [palavras[(k + 1) % palavras.length][0], palavras[(k + 2) % palavras.length][0]];
    const certa = k % 3;
    const opcoes = [...outras];
    opcoes.splice(certa, 0, fig);
    return { palavra: en, opcoes, certa };
  });
}

/** Quatro atividades por trilha: cartões, ouvir e tocar, história bilíngue e brincadeira. */
function criarMundo(m: Mundo): Atividade[] {
  const lista: Atividade[] = [];
  const faixas: ["pequenos" | "grandes", [Idade, Idade], Mundo["pequenos"]][] = [["pequenos", [2, 4], m.pequenos], ["grandes", [5, 7], m.grandes]];
  for (const [faixa, idade, dados] of faixas) {
    const sufixo = faixa === "grandes" ? "-plus" : "";
    const exemplo = dados.palavras.slice(0, 2).map((p) => p[1]).join(", ");
    lista.push(
      criarItem("palavras", {
        slug: `lg-${m.slug}-cards${sufixo}`, titulo: `${m.nome}: ${faixa === "pequenos" ? "My First Cards" : "Word Cards"}`, idade, minutos: 5,
        habilidade: `Vocabulário: ${m.pt.toLowerCase()}`, objetivo: `Ouvir e repetir ${dados.palavras.length} palavras do mundo ${m.nome} em inglês.`,
        descricao: `Cartões ilustrados com ${m.pt.toLowerCase()} em inglês: ${exemplo} e outras.`, paraCrianca: `Let's learn! Vamos aprender ${m.pt.toLowerCase()} em inglês!`,
        passos: ["Toque no botão de ouvir e repitam juntos cada palavra.", faixa === "pequenos" ? "Aponte para algo parecido na casa." : "Para cada cartão, a criança cria uma frase curta em inglês ou em português.", VOZ],
        jogo: { tipo: "flashcards", cartas: dados.palavras.map(([figura, palavra, traducao]) => ({ figura, palavra, traducao })) },
        adaptacoes: ["Fora da tela: escolham um objeto da casa por dia e digam o nome em inglês."],
        perguntas: ["Qual palavra foi mais fácil?", "Qual foi a mais engraçada de falar?"], mensagemFinal: "Great job! Palavras novas na cabeça!",
      }),
      criarItem("palavras", {
        slug: `lg-${m.slug}-listen${sufixo}`, titulo: `${m.nome}: ${faixa === "pequenos" ? "Listen and Touch" : "Listen and Find"}`, idade, minutos: 5,
        habilidade: "Compreensão auditiva", objetivo: `Reconhecer palavras do mundo ${m.nome} ouvidas em inglês.`,
        descricao: "A criança ouve a palavra em inglês e toca na figura certa.", paraCrianca: "Listen! Escute e toque na figura!",
        passos: ["Deixe a criança ouvir a palavra.", "Toque em \"Ouvir de novo\" quantas vezes quiser.", VOZ],
        jogo: { tipo: "ouvir", rodadas: rodadas(dados.palavras), rodadasPorIdade: faixa === "pequenos" ? { 2: 3, 3: 4 } : undefined },
        adaptacoes: ["Fora da tela: diga uma palavra em inglês e a criança aponta ou traz o objeto."],
        perguntas: ["Qual palavra confundiu você?", "Can you say one word in English?"], mensagemFinal: "Very good! Seus ouvidos entendem inglês!",
      }),
      criarItem("palavras", {
        slug: `lg-${m.slug}-story${sufixo}`, titulo: dados.historia.titulo, idade, habilidade: "História bilíngue",
        objetivo: `Ouvir uma história com palavras do mundo ${m.nome} em inglês.`, descricao: `Uma história em português com palavras em inglês sobre ${m.pt.toLowerCase()}.`,
        paraCrianca: "Vamos ler uma história com palavras em inglês?",
        passos: ["Leiam a história e falem as palavras em inglês com entusiasmo.", "A criança pode repetir as palavras.", "Na pergunta, ela escolhe."],
        jogo: { tipo: "historia", titulo: dados.historia.titulo, paginas: dados.historia.paginas },
        adaptacoes: ["Fora da tela: recontem a história trocando as palavras em inglês por gestos."],
        perguntas: dados.historia.perguntas, mensagemFinal: "The end! Que história gostosa!",
      }),
      criarItem("palavras", {
        slug: `lg-${m.slug}-play${sufixo}`, titulo: dados.brincadeira.titulo, idade, habilidade: "Inglês em movimento",
        objetivo: `Usar as palavras do mundo ${m.nome} numa brincadeira.`, descricao: dados.brincadeira.descricao, paraCrianca: dados.brincadeira.para,
        passos: dados.brincadeira.passos, materiais: dados.brincadeira.materiais,
        jogo: dados.brincadeira.cartas ? { tipo: "cartas", titulo: "Palavra da rodada", cartas: dados.brincadeira.cartas } : undefined,
        formatos: ["brincadeira"], adaptacoes: [dados.brincadeira.ampliar], perguntas: dados.brincadeira.perguntas, mensagemFinal: "Awesome! Brincar em inglês é demais!",
      }),
    );
  }
  return lista;
}

const FOOD: Mundo = {
  slug: "food", nome: "Food", pt: "Comidas",
  pequenos: {
    palavras: [["maca", "apple", "maçã"], ["banana", "banana", "banana"], ["pao", "bread", "pão"], ["bolo", "cake", "bolo"]],
    historia: { titulo: "The Hungry Bear", perguntas: ["What did the bear eat?", "Qual comida você mais gosta?"], paginas: [
      { texto: "O urso acordou com fome. \"I am hungry!\", disse ele.", figuras: ["urso", "emocao:surpresa"] },
      { texto: "Primeiro comeu uma apple, uma maçã vermelhinha. Nhac!", figuras: ["maca"] },
      { texto: "Depois comeu bread, um pão quentinho.", figuras: ["pao"], pergunta: { texto: "Qual é o bread?", opcoes: ["pao", "bolo", "maca"], certa: 0 } },
      { texto: "Por fim, um pedaço de cake! \"Yummy!\", disse o urso, com a barriga cheia.", figuras: ["bolo", "urso", "emocao:alegria"] },
    ] },
    brincadeira: { titulo: "Yummy or Yucky?", descricao: "O adulto fala uma comida em inglês e a criança responde se gosta (yummy!) ou não (yucky!).", para: "Apple! Yummy or yucky?",
      passos: ["Fale uma comida em inglês mostrando a fruta de verdade ou a figura.", "A criança responde \"Yummy!\" esfregando a barriga ou \"Yucky!\" fazendo careta.", "Troquem: ela fala e você responde.", "Terminem provando uma fruta e dizendo o nome em inglês."],
      perguntas: ["What is yummy for you?", "Qual comida é yucky para você?"], ampliar: "Fora da tela: na feira, digam o nome das frutas em inglês." },
  },
  grandes: {
    palavras: [["maca", "apple", "maçã"], ["banana", "banana", "banana"], ["uva", "grapes", "uvas"], ["laranja", "orange", "laranja"], ["cenoura", "carrot", "cenoura"], ["pao", "bread", "pão"], ["bolo", "cake", "bolo"], ["sorvete", "ice cream", "sorvete"]],
    historia: { titulo: "The Picnic", perguntas: ["What did Lily bring?", "What would you bring to a picnic?"], paginas: [
      { texto: "Lily e Tom combinaram um picnic no parque. \"Let's make a list!\"", figuras: ["sol", "arvore"] },
      { texto: "Lily levou bread e cheese... e Tom levou grapes e oranges.", figuras: ["pao", "uva", "laranja"] },
      { texto: "Na hora da sobremesa, faltou uma coisa!", figuras: ["emocao:surpresa"], pergunta: { texto: "O que faltou para a sobremesa?", opcoes: ["cenoura", "sorvete", "pao"] } },
      { texto: "O sorveteiro passou: \"Ice cream! Ice cream!\". Tom disse: \"Two, please!\"", figuras: ["sorvete", "emocao:alegria"] },
      { texto: "\"Thank you!\", disseram os dois. Foi o melhor picnic do ano!", figuras: ["sol", "emocao:alegria"] },
    ] },
    brincadeira: { titulo: "Restaurant Game", descricao: "Um restaurante em inglês: o garçom pergunta \"What do you want?\" e o cliente pede.", para: "Welcome to the restaurant! What do you want?",
      passos: ["Montem um cardápio com desenhos e os nomes em inglês.", "O garçom pergunta: \"What do you want?\".", "O cliente responde: \"I want bread, please\".", "Troquem de papel e incluam \"Thank you!\"."],
      materiais: ["Papel para o cardápio", "Comidinhas de brinquedo (opcional)"], perguntas: ["What did you order?", "Como se diz \"eu quero\" em inglês?"], ampliar: "Para ampliar: incluam números: \"Two apples, please\"." },
  },
};

const NUMBERS: Mundo = {
  slug: "numbers", nome: "Numbers", pt: "Números",
  pequenos: {
    palavras: [["numero:1", "one", "um"], ["numero:2", "two", "dois"], ["numero:3", "three", "três"], ["numero:4", "four", "quatro"], ["numero:5", "five", "cinco"]],
    historia: { titulo: "Five Little Ducks", perguntas: ["How many ducks?", "Quantos patinhos voltaram?"], paginas: [
      { texto: "Five little ducks, cinco patinhos, foram nadar no lago.", figuras: ["grupo:pato:5"] },
      { texto: "Um foi brincar longe. Agora são four, quatro!", figuras: ["grupo:pato:4"] },
      { texto: "Mais um foi embora. Agora são three!", figuras: ["grupo:pato:3"], pergunta: { texto: "Quantos patinhos? Three!", opcoes: ["numero:3", "numero:5", "numero:1"], certa: 0 } },
      { texto: "A mamãe pata chamou: \"Quack, quack!\". E os five little ducks voltaram correndo!", figuras: ["grupo:pato:5", "emocao:alegria"] },
    ] },
    brincadeira: { titulo: "Jump and Count", descricao: "Pular contando em inglês: one, two, three!", para: "Jump! One, two, three!",
      passos: ["Contem pulando: one, two, three, four, five.", "Batam palmas contando em inglês.", "O adulto fala um número e a criança pula aquela quantidade.", "Terminem com \"Five! High five!\" batendo as mãos."],
      perguntas: ["How many jumps?", "Como se diz três em inglês?"], ampliar: "Fora da tela: contem os degraus da escada em inglês." },
  },
  grandes: {
    palavras: [["numero:6", "six", "seis"], ["numero:7", "seven", "sete"], ["numero:8", "eight", "oito"], ["numero:9", "nine", "nove"], ["numero:10", "ten", "dez"], ["numero:3", "three", "três"], ["numero:4", "four", "quatro"], ["numero:5", "five", "cinco"]],
    historia: { titulo: "The Rocket Countdown", perguntas: ["What comes after nine?", "Can you count down from ten?"], paginas: [
      { texto: "A astronauta Maya entrou no foguete. \"Ready?\", perguntou o controle.", figuras: ["estrela", "lua"] },
      { texto: "Começou a contagem: ten, nine, eight, seven, six...", figuras: ["numero:10", "numero:9", "numero:8"] },
      { texto: "Five, four, three, two... Qual número falta?", figuras: ["numero:5", "numero:4", "numero:3"], pergunta: { texto: "Depois do two vem...", opcoes: ["numero:1", "numero:6", "numero:9"], certa: 0 } },
      { texto: "One! Liftoff! O foguete subiu até as stars.", figuras: ["estrela", "emocao:entusiasmo"] },
      { texto: "Lá de cima, Maya contou as estrelas em inglês até cansar. Good night, Earth!", figuras: ["estrela", "lua", "emocao:calma"] },
    ] },
    brincadeira: { titulo: "Number Hunt", descricao: "Caça aos números: o adulto fala um número em inglês e a criança encontra aquela quantidade de objetos.", para: "Find seven spoons! Ache sete colheres!",
      passos: ["Fale um número em inglês e um objeto: \"Find six blocks!\".", "A criança junta a quantidade e conta em inglês.", "Confiram juntos.", "Troquem: ela dá o desafio."],
      cartas: ["six", "seven", "eight", "nine", "ten", "four"], perguntas: ["What number was the hardest?", "Can you count to ten?"], ampliar: "Para ampliar: contem de 10 até 20 em inglês (eleven, twelve...)." },
  },
};

const TOYS: Mundo = {
  slug: "toys", nome: "Toys", pt: "Brinquedos",
  pequenos: {
    palavras: [["bola", "ball", "bola"], ["carro", "car", "carro"], ["trem", "train", "trem"], ["balao", "balloon", "balão"]],
    historia: { titulo: "Where Is My Ball?", perguntas: ["Where was the ball?", "What is your favorite toy?"], paginas: [
      { texto: "O cachorro Max procurava a ball. \"Where is my ball?\"", figuras: ["cachorro", "emocao:surpresa"] },
      { texto: "Olhou atrás do car. Não estava lá!", figuras: ["carro"] },
      { texto: "Olhou dentro do train. Também não!", figuras: ["trem"], pergunta: { texto: "Onde está a ball?", opcoes: ["bola", "carro", "trem"], certa: 0 } },
      { texto: "A ball estava embaixo da cama! \"Here it is!\" Max ficou feliz.", figuras: ["bola", "cama", "emocao:alegria"] },
    ] },
    brincadeira: { titulo: "Toy Box", descricao: "Uma caixa de brinquedos: a criança tira um e diz o nome em inglês com ajuda.", para: "What's in the box?",
      passos: ["Coloque 4 brinquedos numa caixa.", "Pergunte: \"What's in the box?\".", "A criança tira um e vocês dizem o nome em inglês juntos.", "Guardem dizendo \"Bye-bye, ball!\"."],
      materiais: ["Uma caixa", "Brinquedos"], perguntas: ["What's in the box?", "Qual brinquedo você pegou?"], ampliar: "Fora da tela: na hora de guardar, digam o nome dos brinquedos em inglês." },
  },
  grandes: {
    palavras: [["bola", "ball", "bola"], ["carro", "car", "carro"], ["trem", "train", "trem"], ["aviao", "plane", "avião"], ["tambor", "drum", "tambor"], ["balao", "balloon", "balão"], ["blocos-3", "blocks", "blocos"], ["livro", "book", "livro"]],
    historia: { titulo: "The Toy Shop", perguntas: ["What did Ben buy?", "What toy would you buy?"], paginas: [
      { texto: "Ben entrou na loja de brinquedos. \"Hello! Can I help you?\", perguntou a vendedora.", figuras: ["presente", "emocao:alegria"] },
      { texto: "Ele viu um plane, um train e um drum bem barulhento.", figuras: ["aviao", "trem", "tambor"] },
      { texto: "Ben só podia escolher um.", figuras: ["emocao:calma"], pergunta: { texto: "O que o Ben deve escolher?", opcoes: ["aviao", "trem", "tambor"] } },
      { texto: "Ele escolheu e disse: \"This one, please!\".", figuras: ["presente"] },
      { texto: "\"Thank you, have a nice day!\", disse a vendedora. Ben saiu sorrindo.", figuras: ["emocao:alegria", "sol"] },
    ] },
    brincadeira: { titulo: "I Spy", descricao: "\"I spy with my little eye something that is a... ball!\". Um clássico para usar as palavras.", para: "I spy with my little eye...",
      passos: ["Um escolhe um brinquedo em segredo.", "Diz: \"I spy with my little eye something... red\" (ou o nome em inglês).", "Os outros procuram e dizem o nome em inglês.", "Quem acertar escolhe o próximo."],
      cartas: ["ball", "car", "train", "plane", "drum", "book"], perguntas: ["What did you spy?", "Como se diz livro em inglês?"], ampliar: "Para ampliar: usem cores e tamanhos: \"a big red ball\"." },
  },
};

const NATURE: Mundo = {
  slug: "nature", nome: "Nature", pt: "Natureza",
  pequenos: {
    palavras: [["sol", "sun", "sol"], ["lua", "moon", "lua"], ["arvore", "tree", "árvore"], ["flor", "flower", "flor"]],
    historia: { titulo: "Good Night, Sun!", perguntas: ["What comes at night?", "Do you like the sun or the moon?"], paginas: [
      { texto: "De dia, o sun brilha no céu. Hello, sun!", figuras: ["sol"] },
      { texto: "A flower abre as pétalas, e o passarinho canta na tree.", figuras: ["flor", "arvore", "passaro"] },
      { texto: "Quando fica escuro, quem aparece?", figuras: ["nuvem"], pergunta: { texto: "Quem aparece de noite?", opcoes: ["lua", "sol", "flor"], certa: 0 } },
      { texto: "É a moon! Good night, sun. Hello, moon!", figuras: ["lua", "estrela", "emocao:calma"] },
    ] },
    brincadeira: { titulo: "Nature Walk", descricao: "Um passeio ao ar livre procurando a natureza e dizendo os nomes em inglês.", para: "Let's go for a walk! Tree! Flower!",
      passos: ["Façam um passeio no quintal, praça ou janela.", "Apontem e digam juntos: tree, flower, sun.", "A criança procura uma flower e uma tree.", "Em casa, desenhem o que viram."],
      perguntas: ["What did you see?", "Qual é a sua flor preferida?"], ampliar: "Fora da tela: à noite, procurem a moon pela janela." },
  },
  grandes: {
    palavras: [["sol", "sun", "sol"], ["lua", "moon", "lua"], ["estrela", "star", "estrela"], ["nuvem", "cloud", "nuvem"], ["arvore", "tree", "árvore"], ["flor", "flower", "flor"], ["guarda-chuva", "umbrella", "guarda-chuva"], ["semente", "seed", "semente"]],
    historia: { titulo: "The Little Seed", perguntas: ["What does the seed need?", "What happened at the end?"], paginas: [
      { texto: "Uma little seed dormia embaixo da terra.", figuras: ["semente"] },
      { texto: "Veio uma cloud e choveu: rain, rain! A seed bebeu a água.", figuras: ["nuvem", "guarda-chuva"] },
      { texto: "Depois, o sun esquentou a terra.", figuras: ["sol"], pergunta: { texto: "O que a seed precisa para crescer?", opcoes: ["sol", "carro", "bolo"], certa: 0 } },
      { texto: "A seed virou um broto, depois uma planta... e um dia, uma flower!", figuras: ["broto", "planta", "flor"] },
      { texto: "À noite, a moon e as stars vieram dizer: \"Beautiful flower!\".", figuras: ["lua", "estrela", "emocao:alegria"] },
    ] },
    brincadeira: { titulo: "Weather Report in English", descricao: "A criança apresenta a previsão do tempo usando palavras em inglês.", para: "Today is... sunny! Hoje está ensolarado!",
      passos: ["Olhem pela janela.", "Ensine: sunny (sol), cloudy (nublado), rainy (chuvoso).", "A criança apresenta: \"Today is sunny!\" com gestos.", "Gravem a previsão como um jornal."],
      cartas: ["sunny", "cloudy", "rainy", "windy", "starry night"], perguntas: ["What's the weather today?", "Do you like rainy days?"], ampliar: "Para ampliar: façam a previsão em inglês todos os dias da semana." },
  },
};

const HOUSE: Mundo = {
  slug: "house", nome: "My House", pt: "Minha casa",
  pequenos: {
    palavras: [["casa", "house", "casa"], ["cama", "bed", "cama"], ["colher", "spoon", "colher"], ["livro", "book", "livro"]],
    historia: { titulo: "Bedtime for Teddy", perguntas: ["Where does Teddy sleep?", "What do you do before bed?"], paginas: [
      { texto: "O ursinho Teddy chegou na house depois de brincar.", figuras: ["urso", "casa"] },
      { texto: "Comeu a sopa com a spoon. Nhac, nhac!", figuras: ["colher"] },
      { texto: "Depois, leu um book com a mamãe.", figuras: ["livro"], pergunta: { texto: "Onde o Teddy vai dormir?", opcoes: ["cama", "carro", "arvore"], certa: 0 } },
      { texto: "Na bed, quentinho. \"Good night, Teddy!\"", figuras: ["cama", "lua", "emocao:calma"] },
    ] },
    brincadeira: { titulo: "Touch the Thing", descricao: "O adulto fala um objeto da casa em inglês e a criança corre para tocar nele.", para: "Touch the bed! Toque na cama!",
      passos: ["Diga: \"Touch the... bed!\".", "A criança corre e toca.", "Repitam com door (porta), table (mesa), book.", "Ela dá a ordem para você."],
      perguntas: ["What did you touch?", "Qual é a palavra para cama?"], ampliar: "Fora da tela: colem etiquetas com os nomes em inglês nos objetos da casa." },
  },
  grandes: {
    palavras: [["casa", "house", "casa"], ["cama", "bed", "cama"], ["colher", "spoon", "colher"], ["copo-cheio", "cup", "copo"], ["escova", "toothbrush", "escova de dentes"], ["sapato", "shoe", "sapato"], ["chapeu", "hat", "chapéu"], ["chave", "key", "chave"]],
    historia: { titulo: "The Lost Key", perguntas: ["Where was the key?", "What's in your room?"], paginas: [
      { texto: "A família ia sair, mas o papai perguntou: \"Where is the key?\"", figuras: ["chave", "emocao:surpresa"] },
      { texto: "Mia procurou dentro do shoe. Não estava!", figuras: ["sapato"] },
      { texto: "Olhou embaixo do hat e perto da cup.", figuras: ["chapeu", "copo-cheio"], pergunta: { texto: "Onde você procuraria a key?", opcoes: ["cama", "escova", "sapato"] } },
      { texto: "Estava em cima da bed! \"I found it!\", gritou Mia.", figuras: ["cama", "chave", "emocao:orgulho"] },
      { texto: "\"Thank you, Mia!\" E todos saíram da house para passear.", figuras: ["casa", "emocao:alegria"] },
    ] },
    brincadeira: { titulo: "House Tour in English", descricao: "A criança faz um tour pela casa apresentando os objetos em inglês: \"This is my bed!\".", para: "Welcome to my house! This is my bed!",
      passos: ["A criança vira guia da casa.", "Em cada cômodo, mostra um objeto: \"This is my...\".", "Use as cartas como lista de palavras para encontrar.", "Gravem um vídeo do tour."],
      cartas: ["bed", "spoon", "cup", "toothbrush", "shoe", "hat", "key", "book"], perguntas: ["What's in your bedroom?", "Qual palavra foi nova?"], ampliar: "Para ampliar: incluam cores: \"This is my blue cup\"." },
  },
};

const FEELINGS: Mundo = {
  slug: "feelings", nome: "Feelings", pt: "Sentimentos",
  pequenos: {
    palavras: [["emocao:alegria", "happy", "feliz"], ["emocao:tristeza", "sad", "triste"], ["emocao:raiva", "angry", "bravo"], ["emocao:medo", "scared", "com medo"]],
    historia: { titulo: "How Do You Feel, Bunny?", perguntas: ["How did the bunny feel?", "How do you feel today?"], paginas: [
      { texto: "O coelho Bunny ganhou uma cenoura. Ele ficou happy!", figuras: ["coelho", "cenoura", "emocao:alegria"] },
      { texto: "A cenoura caiu no rio. Bunny ficou sad.", figuras: ["coelho", "emocao:tristeza"] },
      { texto: "Veio um trovão: BRUM! Bunny ficou scared.", figuras: ["nuvem", "emocao:medo"], pergunta: { texto: "Como o Bunny ficou com o trovão?", opcoes: ["emocao:medo", "emocao:alegria", "emocao:raiva"], certa: 0 } },
      { texto: "A mamãe deu um abraço e outra cenoura. Happy again!", figuras: ["coelho", "cenoura", "emocao:alegria"] },
    ] },
    brincadeira: { titulo: "Feelings Faces", descricao: "Fazer caras de emoção no espelho enquanto falam o nome em inglês.", para: "Show me happy! Show me sad!",
      passos: ["Fiquem na frente de um espelho.", "Diga: \"Show me happy!\" e façam juntos a cara feliz.", "Repitam com sad, angry e scared.", "Terminem com um abraço: \"I love you!\"."],
      materiais: ["Um espelho"], perguntas: ["How do you feel?", "Qual cara foi mais engraçada?"], ampliar: "Fora da tela: de manhã, perguntem \"How do you feel today?\"." },
  },
  grandes: {
    palavras: [["emocao:alegria", "happy", "feliz"], ["emocao:tristeza", "sad", "triste"], ["emocao:raiva", "angry", "bravo"], ["emocao:medo", "scared", "com medo"], ["emocao:surpresa", "surprised", "surpreso"], ["emocao:calma", "calm", "calmo"], ["emocao:orgulho", "proud", "orgulhoso"], ["emocao:entusiasmo", "excited", "animado"]],
    historia: { titulo: "Leo's Big Day", perguntas: ["How did Leo feel before the play?", "When do you feel proud?"], paginas: [
      { texto: "Hoje era o dia da peça da escola. Leo acordou excited!", figuras: ["sol-nascente", "emocao:entusiasmo"] },
      { texto: "Mas, na hora de entrar no palco, ficou scared.", figuras: ["emocao:medo"] },
      { texto: "A professora disse: \"Breathe in, breathe out\". Respire fundo.", figuras: ["emocao:calma"], pergunta: { texto: "Como o Leo ficou depois de respirar?", opcoes: ["emocao:calma", "emocao:raiva", "emocao:tristeza"], certa: 0 } },
      { texto: "Leo falou a sua fala direitinho. A plateia aplaudiu. Ele ficou surprised!", figuras: ["estrela", "emocao:surpresa"] },
      { texto: "No fim, Leo disse: \"I feel proud!\". Que dia incrível!", figuras: ["coroa", "emocao:orgulho"] },
    ] },
    brincadeira: { titulo: "Feelings Charades", descricao: "Mímica das emoções em inglês: um faz a cara, os outros dizem o nome.", para: "Guess the feeling! Is it happy?",
      passos: ["Sorteie uma carta em segredo.", "Faça a emoção só com o rosto e o corpo.", "Os outros perguntam: \"Are you happy?\". Responda \"Yes!\" ou \"No!\".", "Troquem de papel."],
      cartas: ["happy", "sad", "angry", "scared", "surprised", "calm", "proud", "excited"], perguntas: ["How do you feel today?", "When do you feel excited?"], ampliar: "Para ampliar: digam uma frase completa: \"I feel happy when...\"." },
  },
};

export const MUNDOS_INGLES_2 = [FOOD, NUMBERS, TOYS, NATURE, HOUSE, FEELINGS];
export const ATIVIDADES_INGLES_2 = MUNDOS_INGLES_2.flatMap(criarMundo);

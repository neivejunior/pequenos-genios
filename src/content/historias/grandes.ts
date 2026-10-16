import { historia, type Historia } from "./tipos";

const D = "descobridores" as const;

/** 15 histórias para 5 a 7 anos: enredo com problema e solução, e uma pergunta para pensar. */
export const HISTORIAS_GRANDES: Historia[] = [
  historia("o-jornal-da-floresta", "O Jornal da Floresta", D, "palavras", [
    { texto: "A coruja da floresta ficou rouca e não conseguia mais contar as novidades. Os bichos ficaram sem saber de nada.", figuras: ["arvore", "lua"] },
    { texto: "O coelho Tito teve uma ideia: \"E se a gente fizer um jornal?\". O pato trouxe papel, e a tartaruga trouxe o lápis.", figuras: ["coelho", "pato", "lapis"] },
    { texto: "Cada um foi repórter de um lugar. O peixe contou do rio, o passarinho contou do céu, e a joaninha contou das flores.", figuras: ["peixe", "passaro", "joaninha"],
      pergunta: { texto: "Quem contou as notícias do rio?", opcoes: ["passaro", "peixe", "joaninha"], certa: 1 } },
    { texto: "A manchete do primeiro jornal foi: \"Nasceram três flores amarelas perto da pedra grande!\".", figuras: ["flor", "livro"] },
    { texto: "Quando a coruja melhorou, ela leu o jornal inteiro e disse: \"Agora todos podem contar as novidades!\".", figuras: ["livro", "emocao:alegria"] },
  ], ["Qual seria a manchete do jornal da sua casa hoje?", "Por que é bom cada um contar um pedaço da notícia?", "Que lugar você gostaria de investigar como repórter?"],
  "Façam um jornal de uma página da família, com manchete, notícia e desenho."),

  historia("a-palavra-perdida", "A Palavra Perdida", D, "palavras", [
    { texto: "Lucas acordou e não lembrava de uma palavra. Era a palavra que a gente diz quando alguém nos ajuda.", figuras: ["sol-nascente", "emocao:surpresa"] },
    { texto: "Ele procurou no armário, embaixo da cama e dentro do sapato. Nada da palavra!", figuras: ["cama", "sapato"] },
    { texto: "Na cozinha, a vovó passou manteiga no pão dele. Lucas sentiu vontade de dizer alguma coisa...", figuras: ["pao", "colher"],
      pergunta: { texto: "Qual era a palavra perdida?", opcoes: ["emocao:alegria", "livro", "estrela"] } },
    { texto: "\"OBRIGADO!\", gritou Lucas. A palavra estava guardada no coração, esperando a hora certa de sair.", figuras: ["emocao:alegria"] },
    { texto: "Naquele dia, Lucas disse obrigado tantas vezes que a palavra nunca mais se perdeu.", figuras: ["estrela", "emocao:orgulho"] },
  ], ["Para quem você disse obrigado hoje?", "Quais outras palavras gentis você conhece?", "Por que essas palavras fazem as pessoas se sentirem bem?"],
  "Façam um pote de palavras gentis: cada vez que alguém usar uma, coloca um papelzinho no pote."),

  historia("a-entrevista-com-a-tartaruga", "A Entrevista com a Tartaruga", D, "palavras", [
    { texto: "Bia queria saber tudo sobre a tartaruga Dona Lenta, que tinha 80 anos. Ela preparou três perguntas.", figuras: ["tartaruga", "lapis"] },
    { texto: "\"Como era a lagoa quando a senhora era pequena?\". Dona Lenta contou que a lagoa era cheia de sapos cantores.", figuras: ["sapo", "copo-cheio"] },
    { texto: "\"Qual era a sua brincadeira preferida?\". \"Apostar corrida\", disse a tartaruga, rindo. \"E eu sempre chegava!\".", figuras: ["tartaruga", "emocao:alegria"],
      pergunta: { texto: "Qual pergunta você faria para a Dona Lenta?", opcoes: ["casa", "bola", "arvore"] } },
    { texto: "Bia escutou com atenção e anotou tudo no caderno. Algumas respostas viraram desenhos.", figuras: ["livro", "lapis"] },
    { texto: "No fim, Dona Lenta disse: \"Fazia tempo que ninguém queria ouvir as minhas histórias\". Bia ganhou uma amiga.", figuras: ["tartaruga", "emocao:orgulho"] },
  ], ["Que pessoa mais velha você gostaria de entrevistar?", "O que é importante fazer quando alguém responde?", "Quais seriam suas três perguntas?"],
  "Entrevistem alguém da família mais velho e guardem as respostas num caderno."),

  historia("o-mapa-do-tesouro", "O Mapa do Tesouro", D, "logica", [
    { texto: "Davi encontrou um papel dobrado na estante. Era um mapa! Tinha uma árvore, uma casa e um X vermelho.", figuras: ["arvore", "casa", "chave"] },
    { texto: "A primeira pista dizia: \"Saia da casa e ande até a árvore\". Davi contou os passos: um, dois, três... dez!", figuras: ["casa", "arvore"] },
    { texto: "A segunda pista: \"Da árvore, procure algo que voa mas não tem asa\". Davi olhou em volta.", figuras: ["balao", "passaro", "aviao"],
      pergunta: { texto: "O que voa e não tem asa?", opcoes: ["passaro", "balao", "borboleta"], certa: 1 } },
    { texto: "Preso na cerca, havia um balão com um bilhete: \"O tesouro está embaixo do vaso de flor\".", figuras: ["balao", "flor"] },
    { texto: "Embaixo do vaso, uma caixinha com um bilhete: \"O tesouro é a sua inteligência. Parabéns, detetive!\".", figuras: ["presente", "coroa", "emocao:orgulho"] },
  ], ["Como o Davi resolveu cada pista?", "Você consegue inventar uma pista difícil?", "Onde você esconderia um tesouro em casa?"],
  "Montem uma caça ao tesouro em casa com três pistas desenhadas."),

  historia("a-ponte-do-riacho", "A Ponte do Riacho", D, "logica", [
    { texto: "O riacho encheu depois da chuva, e os bichos não conseguiam atravessar para a outra margem.", figuras: ["nuvem", "copo-cheio"] },
    { texto: "O elefante tentou passar, mas a água era funda. O coelho tentou pular, mas era longe demais.", figuras: ["elefante", "coelho"] },
    { texto: "A tartaruga disse: \"Vamos pensar antes de fazer. O que temos aqui?\". Eles tinham galhos, pedras e cordas.", figuras: ["tartaruga", "arvore"],
      pergunta: { texto: "O que ajuda a fazer uma ponte?", opcoes: ["arvore", "sorvete", "chapeu"], certa: 0 } },
    { texto: "O elefante carregou os troncos, o coelho amarrou as cordas, e a tartaruga conferiu se estava firme.", figuras: ["elefante", "coelho", "tartaruga"] },
    { texto: "A primeira ponte balançou. Eles colocaram mais uma pedra embaixo e testaram de novo. Agora, sim!", figuras: ["emocao:orgulho", "estrela"] },
  ], ["Por que a tartaruga pediu para pensar antes?", "O que eles fizeram quando a ponte balançou?", "Como você faria uma ponte com coisas de casa?"],
  "Construam uma ponte com livros e palitos e testem quantos carrinhos ela aguenta."),

  historia("o-misterio-dos-biscoitos", "O Mistério dos Biscoitos", D, "logica", [
    { texto: "Na mesa tinha cinco biscoitos. Mais tarde, só tinha três. Quem pegou os outros dois?", figuras: ["pao", "emocao:surpresa"] },
    { texto: "A detetive Lara pegou a lupa. Pista 1: farelos no chão, indo para o quintal.", figuras: ["estrela"] },
    { texto: "Pista 2: pegadas pequenas e redondas, com quatro dedinhos. Pista 3: um latido baixinho atrás da árvore.", figuras: ["arvore", "sapato"],
      pergunta: { texto: "Quem pegou os biscoitos?", opcoes: ["gato", "cachorro", "peixe"], certa: 1 } },
    { texto: "Atrás da árvore estava o cachorro Pipoca, com a cara cheia de farelo!", figuras: ["cachorro", "arvore"] },
    { texto: "Lara riu e explicou que biscoito não é comida de cachorro. Ela deu um petisco de cachorro para ele. Caso resolvido!", figuras: ["cachorro", "emocao:alegria"] },
  ], ["Quais pistas ajudaram a Lara?", "Quantos biscoitos sumiram?", "Que outro mistério poderia acontecer na sua casa?"],
  "Brinquem de detetive: escondam um objeto e deixem três pistas para encontrar."),

  historia("o-colar-de-contas", "O Colar de Contas", D, "memoria", [
    { texto: "A vovó Rosa fazia colares com um padrão: azul, vermelho, azul, vermelho.", figuras: ["forma:circulo:azul", "forma:circulo:vermelho", "forma:circulo:azul"] },
    { texto: "Um dia, o fio arrebentou e as contas rolaram pelo chão!", figuras: ["emocao:surpresa"] },
    { texto: "Mila juntou todas. \"Vó, eu lembro o padrão!\". Ela fechou os olhos e repetiu baixinho.", figuras: ["emocao:calma"],
      pergunta: { texto: "Depois do azul, vem qual?", opcoes: ["forma:circulo:azul", "forma:circulo:vermelho", "forma:circulo:verde"], certa: 1 } },
    { texto: "Azul, vermelho, azul, vermelho... Mila refez o colar inteiro, sem errar uma conta.", figuras: ["forma:circulo:azul", "forma:circulo:vermelho"] },
    { texto: "A vovó colocou o colar no pescoço de Mila. \"Este é seu. Você tem uma memória de ouro!\".", figuras: ["coroa", "emocao:orgulho"] },
  ], ["Como a Mila lembrou o padrão?", "Que padrão você inventaria para um colar?", "O que você faz para lembrar das coisas?"],
  "Façam um colar ou pulseira com macarrão pintado seguindo um padrão de cores."),

  historia("a-lista-do-piquenique", "A Lista do Piquenique", D, "memoria", [
    { texto: "A turma ia fazer um piquenique. Cada um ficou responsável por lembrar de uma coisa.", figuras: ["sol", "arvore"] },
    { texto: "Pedro ia levar o pão. Ana, as frutas. Caio, os copos. E Júlia, a toalha.", figuras: ["pao", "maca", "copo-vazio"] },
    { texto: "No parque, abriram as mochilas. Tinha pão, frutas e copos...", figuras: ["mochila", "emocao:surpresa"],
      pergunta: { texto: "O que estava faltando?", opcoes: ["pao", "copo-vazio", "livro"] } },
    { texto: "Faltava a toalha! Júlia ficou triste. Mas a turma disse: \"Tudo bem, todo mundo esquece às vezes\".", figuras: ["emocao:tristeza", "emocao:calma"] },
    { texto: "Eles sentaram em cima dos casacos e foi o piquenique mais divertido do ano. Na volta, Júlia fez uma lista para lembrar.", figuras: ["livro", "emocao:alegria"] },
  ], ["O que você levaria para um piquenique?", "Como a turma ajudou a Júlia?", "Que truques ajudam a não esquecer?"],
  "Façam juntos uma lista desenhada antes do próximo passeio."),

  historia("o-labirinto-do-sonho", "O Labirinto do Sonho", D, "memoria", [
    { texto: "Naquela noite, Rafa sonhou que estava num jardim cheio de caminhos. No fim, havia uma estrela brilhando.", figuras: ["lua", "estrela"] },
    { texto: "Na entrada, uma borboleta disse: \"Lembre-se: direita na flor, esquerda na árvore, reto no sapo\".", figuras: ["borboleta", "flor", "arvore"] },
    { texto: "Rafa repetiu três vezes e começou a andar. Primeiro, chegou numa flor.", figuras: ["flor"],
      pergunta: { texto: "Para onde ele vira na flor?", opcoes: ["arvore", "flor", "sapo"] } },
    { texto: "Direita na flor! Esquerda na árvore! Reto no sapo! Rafa usou cada pista na ordem certa.", figuras: ["arvore", "sapo"] },
    { texto: "Ele chegou na estrela e acordou sorrindo. Na mesa do café, contou o caminho inteiro para a família.", figuras: ["estrela", "sol-nascente", "emocao:alegria"] },
  ], ["Você lembra das três pistas?", "Você lembra de algum sonho seu?", "Como você ensinaria um caminho para alguém?"],
  "Deem instruções de três passos pela casa (\"vá até a porta, toque na cadeira, volte\") e troquem de papel."),

  historia("o-semaforo-do-coracao", "O Semáforo do Coração", D, "emocoes", [
    { texto: "Gabi perdeu o jogo de cartas. Ela sentiu um calor subindo pelo rosto. Era a raiva chegando.", figuras: ["emocao:raiva"] },
    { texto: "Ela lembrou do semáforo que a professora ensinou. Vermelho: parar.", figuras: ["forma:circulo:vermelho"] },
    { texto: "Amarelo: respirar e pensar. Gabi respirou fundo, devagar, três vezes.", figuras: ["forma:circulo:amarelo", "emocao:calma"],
      pergunta: { texto: "O que vem depois de pensar?", opcoes: ["forma:circulo:verde", "forma:circulo:vermelho", "emocao:raiva"], certa: 0 } },
    { texto: "Verde: escolher o que fazer. Gabi disse: \"Fiquei chateada por perder. Quero jogar mais uma\".", figuras: ["forma:circulo:verde", "emocao:frustracao"] },
    { texto: "Na segunda partida ela também não ganhou, mas riu muito. Sentir raiva tudo bem. O que ela fez com a raiva foi uma ótima escolha.", figuras: ["emocao:alegria", "emocao:orgulho"] },
  ], ["O que você sente quando perde um jogo?", "Quais são as três cores do semáforo do coração?", "O que você pode fazer no verde?"],
  "Desenhem um semáforo do coração e deixem colado na geladeira."),

  historia("a-mochila-pesada", "A Mochila Pesada", D, "emocoes", [
    { texto: "Nico chegou da escola calado. A mochila parecia muito pesada.", figuras: ["mochila", "emocao:tristeza"] },
    { texto: "O pai perguntou: \"O que tem aí dentro?\". Nico abriu: só tinha livro e lápis.", figuras: ["livro", "lapis"] },
    { texto: "\"Acho que o peso está em outro lugar\", disse o pai, com calma.", figuras: ["emocao:calma"],
      pergunta: { texto: "Onde estava o peso?", opcoes: ["mochila", "emocao:tristeza", "sapato"] } },
    { texto: "Nico contou que um amigo não quis sentar com ele no lanche. Falar foi tirando o peso, aos pouquinhos.", figuras: ["emocao:tristeza", "emocao:calma"] },
    { texto: "Eles pensaram juntos no que fazer amanhã. Nico dormiu mais leve, como se a mochila do coração estivesse vazia.", figuras: ["cama", "lua", "emocao:calma"] },
  ], ["Você já sentiu o coração pesado?", "Com quem você gosta de conversar quando está triste?", "Por que falar ajuda?"],
  "Criem um momento do dia para \"esvaziar a mochila\": cada um conta uma coisa boa e uma difícil."),

  historia("o-time-das-cores", "O Time das Cores", D, "amizade", [
    { texto: "A escola ia pintar um mural. A turma azul queria tudo azul. A turma amarela queria tudo amarelo.", figuras: ["forma:quadrado:azul", "forma:quadrado:amarelo"] },
    { texto: "Ninguém ouvia ninguém, e o mural continuava branco.", figuras: ["emocao:frustracao"] },
    { texto: "Lia chamou todo mundo e propôs: \"Primeiro, cada um fala. Depois, a gente procura uma ideia boa para os dois\".", figuras: ["emocao:calma"],
      pergunta: { texto: "Que ideia junta as duas turmas?", opcoes: ["forma:quadrado:verde", "forma:quadrado:azul", "forma:quadrado:amarelo"] } },
    { texto: "Alguém lembrou: azul com amarelo dá verde! O mural ganhou céu azul, sol amarelo e grama verde.", figuras: ["sol", "nuvem", "arvore"] },
    { texto: "Todos assinaram no cantinho. Era o mural de todo mundo.", figuras: ["lapis", "emocao:orgulho"] },
  ], ["Como a Lia ajudou a resolver a briga?", "Você já misturou duas cores?", "Quando foi que você e alguém chegaram num acordo?"],
  "Misturem tintas azul e amarela e conversem sobre como ideias diferentes podem virar uma nova."),

  historia("o-aluno-novo", "O Aluno Novo", D, "amizade", [
    { texto: "Chegou um menino novo na turma. Ele se chamava Kenji e falava pouco português.", figuras: ["mochila", "emocao:vergonha"] },
    { texto: "No recreio, Kenji ficou sentado sozinho, olhando os outros brincarem de bola.", figuras: ["bola", "emocao:tristeza"] },
    { texto: "Sofia pensou: \"Se fosse eu, como eu ia me sentir?\".", figuras: ["emocao:calma"],
      pergunta: { texto: "O que a Sofia pode fazer?", opcoes: ["bola", "livro", "cama"] } },
    { texto: "Ela levou a bola até ele e apontou para o campo. Kenji sorriu: não precisava de palavras para jogar.", figuras: ["bola", "emocao:alegria"] },
    { texto: "Kenji ensinou a Sofia a dizer \"amigo\" em japonês: tomodachi. E ela ensinou a ele a palavra \"gol\".", figuras: ["estrela", "emocao:alegria"] },
  ], ["Como você ajudaria um colega novo?", "Que palavra de outra língua você conhece?", "Dá para brincar sem falar a mesma língua?"],
  "Aprendam juntos a dizer \"amigo\" em três idiomas diferentes."),

  historia("a-maquina-de-guardar", "A Máquina de Guardar Brinquedos", D, "ideias", [
    { texto: "O quarto de Theo era uma bagunça: blocos, carrinhos e bichinhos por todo lado.", figuras: ["blocos-2", "carro", "urso"] },
    { texto: "Theo pensou: \"Vou inventar uma máquina que guarda tudo sozinha!\". Ele desenhou o plano no papel.", figuras: ["lapis", "livro"] },
    { texto: "Usou uma caixa, um rolo de papel e um barbante. Puxando o barbante, a caixa andava pelo chão.", figuras: ["presente"],
      pergunta: { texto: "O que o Theo deve fazer agora?", opcoes: ["estrela", "cama", "emocao:raiva"] } },
    { texto: "No teste, a caixa virou e espalhou tudo de novo! Theo riu e mudou o plano: colocou rodinhas de tampinha.", figuras: ["emocao:surpresa", "carro"] },
    { texto: "A máquina não guardava sozinha, mas deixava a arrumação muito mais divertida. Theo chamou de \"Guarda-Tudo 2.0\".", figuras: ["estrela", "emocao:orgulho"] },
  ], ["O que o Theo fez quando o teste deu errado?", "Que máquina você inventaria?", "Que materiais você usaria?"],
  "Separem uma caixa de sucata limpa e inventem juntos uma máquina com rodinhas."),

  historia("e-se-chovesse-sorvete", "E Se Chovesse Sorvete?", D, "ideias", [
    { texto: "Na aula, a professora perguntou: \"E se chovesse sorvete?\". A turma inteira riu.", figuras: ["nuvem", "sorvete"] },
    { texto: "Bruno disse: \"A gente ia sair com um pote em vez de guarda-chuva!\".", figuras: ["guarda-chuva", "copo-vazio"] },
    { texto: "Luna disse: \"Os rios iam ficar de milk-shake, e os peixes iam ficar geladinhos!\".", figuras: ["peixe", "copo-cheio"],
      pergunta: { texto: "O que você usaria numa chuva de sorvete?", opcoes: ["guarda-chuva", "colher", "chapeu"] } },
    { texto: "Duda pensou diferente: \"E quem não pode comer sorvete? A gente ia ter que inventar um sorvete para todos\".", figuras: ["emocao:calma", "estrela"] },
    { texto: "A professora sorriu. Uma pergunta boba tinha virado mil ideias. Isso é imaginar!", figuras: ["sorvete", "emocao:alegria"] },
  ], ["E se chovesse sorvete, o que você faria?", "Qual ideia da turma você achou mais legal?", "Invente outra pergunta \"e se\"."],
  "No jantar, cada um traz uma pergunta \"e se...\" e todos imaginam respostas."),
];

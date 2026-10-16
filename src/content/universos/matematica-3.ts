import { curta, q } from "./item";

const m = curta("logica");

export const TEMAS_MATEMATICA_3 = [
  "Calendário", "Medindo na cozinha",
  "Juntar com os dedos", "Dominó da soma", "Dobros", "Amigos do 10", "Pulando na reta", "Problemas de juntar", "Bingo da soma",
  "Tirar com objetos", "Quanto falta?", "Diferença", "Contagem regressiva", "Problemas de tirar", "Juntar ou tirar?", "Lojinha das contas",
  "Padrões de som", "Padrões ABC", "Padrões que crescem",
];

/** Matemática Divertida, dias 34 a 52 (intercalado: 2–4 anos, 5–7 anos). */
export const ATIVIDADES_MATEMATICA_3 = [
  // 34
  m({ s: "md-ontem-hoje-amanha", t: "Ontem, Hoje e Amanhã", i: [2, 4], m: 5, h: "Noção de tempo", o: "Usar as palavras ontem, hoje e amanhã.", d: "Conversa com o calendário: o que fizemos ontem, o que faremos amanhã.", p: "O que a gente fez ontem? E amanhã?",
    ps: ["Mostre um calendário e marque o dia de hoje.", "Pergunte: \"O que fizemos ontem?\".", "Combinem algo para amanhã e marquem no calendário.", "Repitam todos os dias da semana."],
    mat: ["Um calendário"], ad: "Fora da tela: antes de dormir, falem do dia de hoje e do de amanhã.", pq: ["O que você fez ontem?", "O que vai acontecer amanhã?"], mf: "Você sabe o tempo!" }),
  m({ s: "md-meu-calendario", t: "Meu Calendário", i: [5, 7], m: 15, h: "Calendário", o: "Ler e preencher um calendário: dias da semana, datas e contagem de dias.", d: "A criança monta o calendário do mês, marca datas especiais e conta quantos dias faltam.", p: "Vamos montar o calendário do mês e descobrir quantos dias faltam para a festa?",
    ps: ["Desenhem uma tabela com os 7 dias da semana.", "Preencham as datas do mês.", "Marquem aniversários e eventos.", "Contem quantos dias faltam para uma data especial."],
    mat: ["Papel", "Lápis de cor"], ad: "Para ampliar: risquem cada dia que passa e contem regressivamente.", pq: ["Quantos dias tem uma semana?", "Quantos dias faltam para o seu aniversário?"], mf: "Calendário em dia!" }),
  // 35
  m({ s: "md-ajudante-de-receita", t: "Ajudante de Receita", i: [2, 4], m: 15, h: "Contar e medir na cozinha", o: "Contar colheres e medir ingredientes com ajuda.", d: "Uma receita simples em que a criança conta as colheres de cada ingrediente.", p: "Vamos cozinhar contando as colheres!",
    ps: ["Escolham uma receita simples (vitamina ou bolo de caneca).", "A criança coloca e conta as colheres: \"uma, duas, três\".", "Mostre a xícara cheia e a meia xícara.", "Provem juntos!"],
    mat: ["Ingredientes", "Colher e xícara"], seg: ["O adulto cuida do liquidificador e do fogão."], ad: "Fora da tela: na hora do lanche, contem as fatias de fruta.", pq: ["Quantas colheres de açúcar?", "O que tinha na receita?"], mf: "Receita contada!" }),
  m({ s: "md-chef-das-medidas", t: "Chef das Medidas", i: [5, 7], m: 15, h: "Medidas na receita", o: "Ler e usar medidas (xícara, meia xícara, colher) e dobrar uma receita.", d: "A criança segue uma receita, mede os ingredientes e calcula o dobro para mais pessoas.", p: "Chef, a receita é para 2 pessoas. E se forem 4?",
    ps: ["Leiam juntos a receita (cookies, panqueca ou vitamina).", "A criança mede cada ingrediente.", "Calculem: para o dobro de pessoas, quanto de cada ingrediente?", "Preparem e dividam em porções iguais."],
    mat: ["Ingredientes", "Xícaras e colheres medidoras"], seg: ["O adulto cuida de forno, fogão e facas."], ad: "Para ampliar: escrevam a receita dobrada num cartão.", pq: ["Qual é o dobro de 2 xícaras?", "E metade de 1 xícara?"], mf: "Chef matemático!" }),
  // 36
  m({ s: "md-um-mais-um", t: "Um Mais Um", i: [2, 4], m: 5, h: "Adição concreta", o: "Juntar pequenas quantidades e dizer o total.", d: "Um peixe e mais um peixe: dois peixes! A criança encontra o total.", p: "Juntando tudo, quantos ficam?",
    j: { tipo: "escolha", rodadas: [q("Um peixe e mais um peixe. Quantos?", ["grupo:peixe:2", "grupo:peixe:1", "grupo:peixe:3"], 0), q("Dois balões e mais um balão. Quantos?", ["grupo:balao:2", "grupo:balao:3", "grupo:balao:4"], 1), q("Uma flor e mais duas flores. Quantas?", ["grupo:flor:4", "grupo:flor:2", "grupo:flor:3"], 2)], rodadasPorIdade: { 2: 2 } },
    ad: "Fora da tela: ponha um biscoito no prato, depois mais um, e contem.", pq: ["Um mais um é quanto?", "E dois mais um?"], mf: "Juntou certinho!" }),
  m({ s: "md-somas-com-dedos", t: "Somas com os Dedos", i: [5, 7], m: 5, h: "Adição até 10", o: "Resolver adições até 10 com estratégias (dedos, contar a partir do maior).", d: "Contas de juntar para resolver usando os dedos ou contando a partir do maior número.", p: "Comece pelo número maior e conte o resto nos dedos!",
    ps: ["Mostre a estratégia: guarde o 5 na cabeça e conte mais 3 nos dedos: 6, 7, 8.", "A criança resolve as contas.", "Pergunte qual estratégia usou."],
    j: { tipo: "escolha", rodadas: [q("Quanto é 5 + 3?", ["numero:7", "numero:8", "numero:9"], 1), q("Quanto é 6 + 2?", ["numero:8", "numero:9", "numero:7"], 0), q("Quanto é 4 + 4?", ["numero:7", "numero:9", "numero:8"], 2), q("Quanto é 7 + 3?", ["numero:10", "numero:11", "numero:9"], 0)] },
    ad: "Para ampliar: resolvam 2 + 7 começando pelo 7. Ficou mais fácil?", pq: ["Por que começar pelo maior ajuda?", "Quanto é 3 + 6?"], mf: "Somas de cabeça!" }),
  // 37
  m({ s: "md-pontinhos-do-domino", t: "Pontinhos do Dominó", i: [2, 4], m: 5, h: "Juntar quantidades", o: "Contar os pontinhos dos dois lados juntos.", d: "Dois dados lado a lado: quantos pontinhos ao todo?", p: "Conte todos os pontinhos juntos!",
    j: { tipo: "escolha", rodadas: [q("Um dado com 1 e outro com 1. Quantos pontinhos ao todo?", ["numero:2", "numero:3"], 0), q("Um dado com 2 e outro com 1. Quantos ao todo?", ["numero:2", "numero:3"], 1), q("Um dado com 2 e outro com 2. Quantos ao todo?", ["numero:4", "numero:5"], 0)] },
    ad: "Fora da tela: joguem dominó de verdade contando os pontinhos.", pq: ["Qual peça tinha mais pontinhos?", "Quanto é 2 e 2?"], mf: "Dominó contado!" }),
  m({ s: "md-domino-da-soma", t: "Dominó da Soma", i: [5, 7], h: "Fatos da adição", o: "Encontrar diferentes somas que dão o mesmo resultado.", d: "Com peças de dominó, a criança encontra todas as peças que somam 6, 7 ou 8.", p: "Encontre todas as peças que somam 6!",
    ps: ["Espalhem as peças de dominó viradas para cima.", "Escolham um número alvo, como 6.", "A criança separa todas as peças que somam 6.", "Anotem as contas: 3+3, 4+2, 5+1, 6+0."],
    mat: ["Um jogo de dominó (ou peças desenhadas no papel)"], ad: "Para ampliar: descubram qual número alvo tem mais peças.", pq: ["Quantas formas de fazer 6 vocês acharam?", "Qual soma tem só uma peça?"], mf: "Dominó dominado!" }),
  // 38
  m({ s: "md-pares-de-meias", t: "Pares de Meias", i: [2, 4], m: 5, h: "Dobro", o: "Perceber que um par é dois e juntar pares.", d: "Separar meias em pares e contar: 1 par, 2 meias.", p: "Cada meia tem a sua irmã gêmea! Vamos juntar os pares?",
    ps: ["Separem 3 ou 4 pares de meias misturadas.", "A criança encontra os pares.", "Contem: um par tem duas meias.", "Quantas meias ao todo?"],
    mat: ["Meias limpas"], ad: "Fora da tela: contem pares de sapatos, de luvas e de olhos.", pq: ["Quantas meias tem um par?", "O que mais vem em par?"], mf: "Pares completos!" }),
  m({ s: "md-dobros", t: "Os Dobros", i: [5, 7], m: 5, h: "Dobros", o: "Memorizar os dobros até 10 e usar para somar.", d: "Dobros são fáceis de lembrar: 2+2, 3+3, 4+4... e ajudam em outras contas.", p: "Dobro é o mesmo número duas vezes!",
    j: { tipo: "escolha", rodadas: [q("Qual é o dobro de 3?", ["numero:5", "numero:6", "numero:9"], 1), q("Qual é o dobro de 5?", ["numero:10", "numero:15", "numero:8"], 0), q("Qual é o dobro de 4?", ["numero:6", "numero:7", "numero:8"], 2), q("Se 5 + 5 = 10, quanto é 5 + 6?", ["numero:11", "numero:12", "numero:10"], 0)] },
    ad: "Para ampliar: usem espelho com blocos para ver o dobro aparecer.", pq: ["Qual é o dobro de 6?", "Como o dobro ajuda a fazer 6 + 7?"], mf: "Dobros na memória!" }),
  // 39
  m({ s: "md-cinco-dedos", t: "Completando a Mão", i: [2, 4], m: 5, h: "Composição até 5", o: "Descobrir quantos dedos faltam para completar a mão.", d: "Três dedos levantados: quantos faltam para cinco?", p: "Quantos dedos faltam para a mão ficar completa?",
    ps: ["Levante alguns dedos.", "Pergunte: \"Quantos estão levantados? Quantos faltam?\".", "Levantem juntos os que faltam, contando.", "Troquem: ela mostra e você responde."],
    ad: "Fora da tela: com 5 brinquedos, esconda alguns e pergunte quantos sumiram.", pq: ["Se tenho 4 dedos levantados, quantos faltam?", "Quantos dedos tem a mão?"], mf: "Mão completa!" }),
  m({ s: "md-amigos-do-dez", t: "Amigos do 10", i: [5, 7], m: 5, h: "Composição do 10", o: "Conhecer os pares de números que somam 10.", d: "7 e 3 são amigos do 10! A criança encontra o par de cada número.", p: "Encontre o amigo que completa 10!",
    j: { tipo: "associar", pergunta: "Ligue os amigos que juntos fazem 10.", pares: [["numero:7", "numero:3"], ["numero:6", "numero:4"], ["numero:8", "numero:2"], ["numero:9", "numero:1"], ["numero:5", "numero:5"]] },
    ad: "Para ampliar: joguem \"amigos do 10\" com cartas de baralho de 1 a 9.", pq: ["Quem é o amigo do 2?", "Quantos pares de amigos do 10 existem?"], mf: "Amizade completa!" }),
  // 40
  m({ s: "md-amarelinha-dos-numeros", t: "Amarelinha dos Números", i: [2, 4], m: 15, h: "Sequência e movimento", o: "Pular em ordem pelos números de 1 a 5.", d: "Uma amarelinha simples com números para pular contando.", p: "Pule em cada número contando em voz alta!",
    ps: ["Desenhem quadrados numerados de 1 a 5 no chão (giz ou fita).", "A criança pula falando o número de cada casa.", "Depois, pula de volta: 5, 4, 3, 2, 1.", "Joguem uma tampinha e pule até o número sorteado."],
    mat: ["Giz ou fita crepe"], ad: "Fora da tela: aumentem a amarelinha até o 10.", pq: ["Em qual número você parou?", "Qual vem antes do 4?"], mf: "Pulos numéricos!" }),
  m({ s: "md-reta-numerica", t: "Pulando na Reta", i: [5, 7], m: 10, h: "Reta numérica", o: "Somar e subtrair dando saltos na reta numérica.", d: "Uma reta de 0 a 20 no chão: a criança pula para resolver contas.", p: "Fique no 4 e pule 5 casas. Onde você chegou?",
    ps: ["Façam uma reta de 0 a 20 no chão com fita e números.", "A criança fica num número e pula para somar ou volta para subtrair.", "Ela fala a conta: \"4 + 5 = 9\".", "Revezem: uma pessoa propõe, a outra pula."],
    mat: ["Fita crepe", "Papel para os números"], ad: "Para ampliar: deem pulos de 2 em 2 e de 5 em 5.", pq: ["Para somar, pulamos para que lado?", "Onde você chega saindo do 15 e voltando 6?"], mf: "Reta conquistada!" }),
  // 41
  m({ s: "md-chegou-mais", t: "Chegou Mais!", i: [2, 4], m: 5, h: "Problemas de juntar", o: "Resolver pequenas situações em que algo é acrescentado.", d: "Historinhas com bichos chegando: quantos ficaram?", p: "Chegou mais um amigo! Quantos ficaram?",
    j: { tipo: "escolha", rodadas: [q("Tinha 2 sapos no lago. Chegou mais 1. Quantos sapos?", ["grupo:sapo:3", "grupo:sapo:2"], 0), q("Tinha 1 urso. Chegaram mais 2. Quantos ursos?", ["grupo:urso:2", "grupo:urso:3"], 1), q("Tinha 3 joaninhas. Chegou mais 1. Quantas?", ["grupo:joaninha:4", "grupo:joaninha:3"], 0)] },
    ad: "Fora da tela: brinquem com bonecos chegando numa festa e contem.", pq: ["Quando chega mais, fica mais ou menos?", "Quantos amigos vieram na sua festa?"], mf: "Contas de festa!" }),
  m({ s: "md-problemas-de-juntar", t: "Problemas de Juntar", i: [5, 7], m: 10, h: "Resolução de problemas", o: "Interpretar e resolver problemas de adição até 20.", d: "Problemas do dia a dia com números maiores para resolver com estratégia.", p: "Leia com atenção e descubra o total!",
    j: { tipo: "escolha", rodadas: [q("Na estante tem 8 livros. Ganhei mais 5. Quantos livros agora?", ["numero:12", "numero:13", "numero:14"], 1), q("Bia tem 9 figurinhas e Teo tem 6. Quantas os dois têm juntos?", ["numero:15", "numero:14", "numero:16"], 0), q("No ônibus tinha 10 pessoas. Subiram 7. Quantas agora?", ["numero:16", "numero:18", "numero:17"], 2), q("Comprei 6 maçãs e 6 bananas. Quantas frutas?", ["numero:12", "numero:11", "numero:13"], 0)] },
    ad: "Para ampliar: a criança desenha a situação antes de resolver.", pq: ["Como você resolveu o problema do ônibus?", "Qual problema foi mais difícil?"], mf: "Problemas resolvidos!" }),
  // 42
  m({ s: "md-bingo-dos-numeros", t: "Bingo dos Números", i: [2, 4], m: 15, h: "Reconhecer números", o: "Reconhecer os números de 1 a 6 numa cartela.", d: "Um bingo com cartelas de 4 números e um dado para sortear.", p: "Bingo! Marque o número que sair no dado!",
    ps: ["Desenhem cartelas com 4 números de 1 a 6.", "Joguem o dado e falem o número.", "Quem tiver o número marca com uma tampinha.", "Quem completar grita \"Bingo!\"."],
    mat: ["Papel", "Um dado", "Tampinhas"], ad: "Fora da tela: troquem números por figuras de bichos para os menores.", pq: ["Qual número saiu mais?", "Qual número faltava na sua cartela?"], mf: "Bingo!" }),
  m({ s: "md-bingo-da-soma", t: "Bingo da Soma", i: [5, 7], m: 15, h: "Adição rápida", o: "Resolver somas rapidamente para marcar o resultado na cartela.", d: "Um bingo em que se sorteia uma conta e marca o resultado.", p: "Resolva a conta e marque o resultado!",
    ps: ["Cada um faz uma cartela com 6 números entre 2 e 12.", "Joguem dois dados e somem.", "Quem tiver o resultado marca.", "Joguem até alguém completar a cartela."],
    mat: ["Papel", "Dois dados", "Tampinhas"], ad: "Para ampliar: usem três dados e números até 18.", pq: ["Qual soma saiu mais vezes?", "Por que o 7 aparece tanto?"], mf: "Bingo da soma! Mais uma semana de contas!" }),
  // 43
  m({ s: "md-comeu-um", t: "Comeu Um!", i: [2, 4], m: 5, h: "Tirar quantidades", o: "Perceber o que sobra quando tiramos algo.", d: "O coelho comeu uma cenoura! Quantas sobraram?", p: "Nhac! O coelho comeu uma. Quantas sobraram?",
    j: { tipo: "escolha", rodadas: [q("Tinha 3 cenouras. O coelho comeu 1. Quantas sobraram?", ["grupo:cenoura:2", "grupo:cenoura:3"], 0), q("Tinha 2 uvas. Comi 1. Quantas sobraram?", ["grupo:uva:2", "grupo:uva:1"], 1), q("Tinha 4 bananas. O macaco levou 1. Quantas sobraram?", ["grupo:banana:3", "grupo:banana:4"], 0)] },
    ad: "Fora da tela: na hora do lanche, comam uma fruta de cada vez contando o que sobra.", pq: ["Quando a gente come, fica mais ou menos?", "Se tenho 2 e como 2, quanto sobra?"], mf: "Você sabe tirar!" }),
  m({ s: "md-tirar-com-objetos", t: "Tirar com Objetos", i: [5, 7], m: 10, h: "Subtração concreta", o: "Resolver subtrações até 15 com objetos e registrar a conta.", d: "Com feijões ou botões, a criança monta, tira e escreve a conta.", p: "Monte, tire e descubra quanto sobrou!",
    ps: ["Separem 15 feijões ou botões.", "Sorteiem uma conta (por exemplo, 12 - 4).", "A criança monta 12, tira 4 e conta o que sobrou.", "Ela escreve a conta completa."],
    j: { tipo: "cartas", titulo: "Conta para montar", cartas: ["12 - 4", "9 - 3", "15 - 5", "10 - 7", "14 - 6", "11 - 2"] },
    mat: ["Feijões ou botões", "Papel e lápis"], seg: ["Supervisione objetos pequenos."], f: ["brincadeira"], ad: "Para ampliar: resolvam de cabeça e confiram com os objetos.", pq: ["Quanto é 12 menos 4?", "Como você conferiu?"], mf: "Subtrações montadas!" }),
  // 44
  m({ s: "md-quanto-falta-pequeno", t: "Quanto Falta?", i: [2, 4], m: 5, h: "Completar", o: "Descobrir quanto falta para completar um grupo.", d: "Cada passarinho precisa de um ninho. Quantos ninhos faltam?", p: "Faltam alguns! Quantos?",
    j: { tipo: "escolha", rodadas: [q("Temos 3 passarinhos e 2 árvores. Quantas árvores faltam?", ["grupo:arvore:1", "grupo:arvore:2"], 0), q("4 crianças e 2 bolas. Quantas bolas faltam?", ["grupo:bola:1", "grupo:bola:2"], 1), q("3 coelhos e 1 cenoura. Quantas cenouras faltam?", ["grupo:cenoura:2", "grupo:cenoura:3"], 0)] },
    ad: "Fora da tela: arrume a mesa com menos pratos e peça para ela descobrir quantos faltam.", pq: ["Faltou algum prato?", "Como você descobriu?"], mf: "Ninguém ficou sem!" }),
  m({ s: "md-quanto-falta-grande", t: "Quanto Falta para...", i: [5, 7], m: 5, h: "Completar até um número", o: "Calcular quanto falta para chegar a um número (subtração como complemento).", d: "Tenho 7 e quero 12: quanto falta? Problemas de completar.", p: "Quanto falta para chegar lá?",
    j: { tipo: "escolha", rodadas: [q("Tenho 7 adesivos e quero 10. Quantos faltam?", ["numero:3", "numero:4", "numero:2"], 0), q("Li 8 páginas de 12. Quantas faltam?", ["numero:5", "numero:4", "numero:3"], 1), q("Faltam quantos dias de 15 para 20?", ["numero:4", "numero:6", "numero:5"], 2), q("Tenho 9 reais e o brinquedo custa 15. Quanto falta?", ["numero:6", "numero:5", "numero:7"], 0)] },
    ad: "Para ampliar: resolvam contando para frente nos dedos: de 7 até 10.", pq: ["Contar para frente ajuda?", "Quanto falta de 13 para 20?"], mf: "Complemento perfeito!" }),
  // 45
  m({ s: "md-quem-tem-mais", t: "Quem Tem Mais?", i: [2, 4], m: 5, h: "Comparar quantidades", o: "Comparar dois grupos e dizer quem tem mais.", d: "Duas pilhas de blocos: quem tem mais? Quanto a mais?", p: "Quem tem mais blocos?",
    ps: ["Façam duas torres de blocos com quantidades diferentes.", "A criança diz qual tem mais.", "Coloquem lado a lado e vejam quantos sobram na mais alta.", "Pergunte: \"Quantos a mais?\"."],
    mat: ["Blocos de montar"], ad: "Fora da tela: comparem os carrinhos de cada um.", pq: ["Qual torre tinha mais?", "Quantos a mais?"], mf: "Comparação feita!" }),
  m({ s: "md-diferenca", t: "A Diferença", i: [5, 7], m: 5, h: "Comparar com subtração", o: "Calcular a diferença entre duas quantidades.", d: "Quantos a mais? Quantos a menos? Problemas de comparação.", p: "Descubra quantos um tem a mais que o outro!",
    j: { tipo: "escolha", rodadas: [q("Teo tem 9 bolinhas e Bia tem 6. Quantas Teo tem a mais?", ["numero:3", "numero:2", "numero:4"], 0), q("O gato tem 4 anos e o cachorro tem 10. Quantos anos de diferença?", ["numero:5", "numero:6", "numero:7"], 1), q("Uma torre tem 12 blocos e outra tem 8. Quantos a menos tem a menor?", ["numero:5", "numero:3", "numero:4"], 2)] },
    ad: "Para ampliar: comparem a idade das pessoas da família.", pq: ["Qual a diferença de idade entre você e o papai?", "Como você calcula?"], mf: "Diferenças descobertas!" }),
  // 46
  m({ s: "md-foguete", t: "Contagem do Foguete", i: [2, 4], m: 5, h: "Contagem regressiva", o: "Contar de trás para frente a partir de 5.", d: "5, 4, 3, 2, 1... lançar! A criança vira foguete.", p: "Atenção, foguete! 5, 4, 3, 2, 1... decolar!",
    ps: ["Agachem como um foguete.", "Contem juntos: 5, 4, 3, 2, 1.", "No \"decolar\", pulem bem alto!", "Repitam começando do 10 quando ficar fácil."],
    ad: "Fora da tela: usem a contagem regressiva para trocar de atividade.", pq: ["Qual número vem antes do 3?", "Quando o foguete decola?"], mf: "Foguete no espaço!" }),
  m({ s: "md-contando-para-tras", t: "Contando para Trás", i: [5, 7], m: 5, h: "Sequência decrescente", o: "Contar para trás a partir de 20 e usar para subtrair.", d: "Sequências que diminuem e uma contagem regressiva desafiadora.", p: "Do 20 até o 0, de trás para frente!",
    j: { tipo: "sequencia", rodadas: [{ pergunta: "Do maior para o menor.", itens: ["numero:20", "numero:19", "numero:18", "numero:17"] }, { pergunta: "De 2 em 2, para trás.", itens: ["numero:16", "numero:14", "numero:12", "numero:10"] }, { pergunta: "De 5 em 5, para trás.", itens: ["numero:20", "numero:15", "numero:10", "numero:5"] }] },
    ad: "Para ampliar: contem de trás para frente a partir de 30.", pq: ["O que vem antes do 11?", "Como contar para trás ajuda a subtrair?"], mf: "Contagem regressiva completa!" }),
  // 47
  m({ s: "md-voaram", t: "Voaram!", i: [2, 4], m: 5, h: "Problemas de tirar", o: "Resolver situações em que algo vai embora.", d: "Passarinhos, balões e borboletas que voam embora: quantos ficaram?", p: "Alguns voaram! Quantos ficaram?",
    j: { tipo: "escolha", rodadas: [q("Tinha 3 passarinhos. Voou 1. Quantos ficaram?", ["grupo:passaro:2", "grupo:passaro:3"], 0), q("Tinha 4 borboletas. Voaram 2. Quantas ficaram?", ["grupo:borboleta:3", "grupo:borboleta:2"], 1), q("Tinha 2 balões. Voaram 2. Quantos ficaram?", ["grupo:balao:1", "numero:0"], 1)] },
    ad: "Fora da tela: soprem bolhas de sabão e contem as que estouraram.", pq: ["Quantos ficaram no fim?", "O que é zero?"], mf: "Contas no ar!" }),
  m({ s: "md-problemas-de-tirar", t: "Problemas de Tirar", i: [5, 7], m: 10, h: "Resolução de problemas", o: "Interpretar e resolver problemas de subtração até 20.", d: "Situações de gastar, perder, dar e comer para resolver.", p: "Leia com atenção: o que foi embora?",
    j: { tipo: "escolha", rodadas: [q("Tinha 15 balas. Dei 6 para a minha irmã. Com quantas fiquei?", ["numero:9", "numero:8", "numero:10"], 0), q("No aquário havia 18 peixes. Passaram 8 para outro aquário. Quantos ficaram?", ["numero:11", "numero:10", "numero:9"], 1), q("Tinha 20 reais e gastei 7. Quanto sobrou?", ["numero:12", "numero:14", "numero:13"], 2), q("A turma tem 17 crianças. 5 faltaram. Quantas vieram?", ["numero:12", "numero:13", "numero:11"], 0)] },
    ad: "Para ampliar: a criança inventa um problema de tirar para você resolver.", pq: ["Que palavra mostra que é de tirar?", "Como você conferiu a resposta?"], mf: "Problemas resolvidos!" }),
  // 48
  m({ s: "md-mais-ou-menos-agora", t: "Ficou Mais ou Menos?", i: [2, 4], m: 5, h: "Juntar ou tirar", o: "Perceber se a quantidade aumentou ou diminuiu.", d: "Chegou ou foi embora? A criança diz se ficou mais ou menos.", p: "Agora tem mais ou menos?",
    j: { tipo: "escolha", rodadas: [q("Chegaram mais patos. Ficou mais ou menos patos?", ["grupo:pato:4", "grupo:pato:1"], 0), q("Comi duas maçãs. Ficou mais ou menos maçãs?", ["grupo:maca:5", "grupo:maca:1"], 1), q("Ganhei mais bolas. Ficou mais ou menos?", ["grupo:bola:5", "grupo:bola:1"], 0)] },
    ad: "Fora da tela: coloque e tire brinquedos de uma caixa e pergunte se ficou mais ou menos.", pq: ["Quando ganhamos, fica mais ou menos?", "E quando damos?"], mf: "Você entendeu!" }),
  m({ s: "md-juntar-ou-tirar", t: "Juntar ou Tirar?", i: [5, 7], m: 10, h: "Escolher a operação", o: "Decidir se o problema pede adição ou subtração, e resolvê-lo.", d: "Problemas misturados: primeiro decidir a operação, depois resolver.", p: "Primeiro descubra: é de juntar ou de tirar?",
    j: { tipo: "escolha", rodadas: [q("Tinha 8 pássaros e chegaram 4. Quantos agora?", ["numero:12", "numero:4", "numero:11"], 0), q("Tinha 14 lápis e emprestei 5. Quantos ficaram?", ["numero:19", "numero:9", "numero:8"], 1), q("Ganhei 6 adesivos de manhã e 7 de tarde. Quantos ganhei?", ["numero:1", "numero:12", "numero:13"], 2), q("Tinha 16 morangos e comemos 8. Quantos sobraram?", ["numero:8", "numero:24", "numero:9"], 0)] },
    ad: "Para ampliar: sublinhem as palavras que dão pistas (chegaram, comemos, ganhei, emprestei).", pq: ["Que palavras indicam juntar?", "E tirar?"], mf: "Operações escolhidas!" }),
  // 49
  m({ s: "md-lojinha-de-brinquedos", t: "Lojinha de Brinquedos", i: [2, 4], m: 15, h: "Contar e trocar", o: "Brincar de loja trocando um objeto por uma quantidade de moedas de brinquedo.", d: "Cada brinquedo custa 1, 2 ou 3 tampinhas. A criança paga contando.", p: "Bem-vindo à lojinha! Esse custa duas tampinhas!",
    ps: ["Coloque etiquetas com 1, 2 ou 3 pontinhos nos brinquedos.", "A criança recebe 5 tampinhas.", "Ela escolhe e paga contando.", "Quantas tampinhas sobraram?"],
    mat: ["Brinquedos", "Tampinhas", "Etiquetas"], ad: "Fora da tela: na padaria, deixe a criança entregar o dinheiro e contar o troco com você.", pq: ["Quanto custou o brinquedo?", "Sobrou tampinha?"], mf: "Compras feitas! Mais uma semana de contas!" }),
  m({ s: "md-lojinha-das-contas", t: "Lojinha das Contas", i: [5, 7], m: 15, h: "Adição e subtração com dinheiro", o: "Somar preços e calcular troco até 20.", d: "Uma lojinha com preços de 1 a 10 e 20 moedas para gastar.", p: "Você tem 20 moedas. Faça suas compras e confira o troco!",
    ps: ["Etiquetem objetos com preços de 1 a 10.", "A criança escolhe dois ou três itens e soma.", "Ela paga com 20 e calcula o troco.", "Troquem: agora ela é a caixa."],
    mat: ["Objetos da casa", "Etiquetas", "Tampinhas como moedas"], ad: "Para ampliar: façam promoções: \"leve 2, pague 1\".", pq: ["Quanto gastou?", "Quanto recebeu de troco?"], mf: "Contas fechadas! Mais uma semana de contas!" }),
  // 50
  m({ s: "md-padroes-de-som", t: "Padrões de Som", i: [2, 4], m: 5, h: "Padrões sonoros", o: "Repetir padrões de som com palmas e batidas.", d: "Palma, pé, palma, pé... a criança continua o padrão.", p: "Escute e continue: palma, pé, palma...",
    ps: ["Faça um padrão: palma, batida no joelho, palma, batida no joelho.", "A criança repete e continua.", "Aumentem: palma, palma, pé.", "Ela cria um padrão para você copiar."],
    ad: "Fora da tela: façam padrões com instrumentos de cozinha.", pq: ["Qual padrão foi mais difícil?", "Você inventou qual?"], mf: "Padrão musical!" }),
  m({ s: "md-codigo-ritmico", t: "Código Rítmico", i: [5, 7], m: 10, h: "Padrões e símbolos", o: "Representar padrões sonoros com símbolos e ler o código.", d: "Desenhar o código de um ritmo (● palma, ▲ pé) e tocar o código do outro.", p: "Crie um código de ritmo e desafie a família!",
    ps: ["Combinem símbolos: círculo é palma, triângulo é pé, quadrado é estalo.", "A criança desenha uma sequência de 8 símbolos.", "A família lê e toca o ritmo.", "Descubram a parte que se repete (o núcleo do padrão)."],
    mat: ["Papel e lápis"], ad: "Para ampliar: toquem o padrão de trás para frente.", pq: ["Qual é a parte que se repete?", "Quantas vezes ela aparece?"], mf: "Ritmo codificado!" }),
  // 51
  m({ s: "md-padrao-de-cores", t: "Padrão de Cores", i: [2, 4], m: 5, h: "Padrões AB", o: "Continuar padrões de duas cores ou figuras.", d: "Azul, vermelho, azul... e agora?", p: "Que cor vem agora?",
    j: { tipo: "padrao", rodadas: [{ sequencia: ["cor:azul", "cor:vermelho", "cor:azul", "cor:vermelho"], opcoes: ["cor:azul", "cor:verde"], certa: 0 }, { sequencia: ["flor", "joaninha", "flor", "joaninha"], opcoes: ["joaninha", "flor"], certa: 1 }, { sequencia: ["cor:amarelo", "cor:verde", "cor:amarelo"], opcoes: ["cor:verde", "cor:amarelo"], certa: 0 }] },
    ad: "Fora da tela: façam filas de brinquedos alternando duas cores.", pq: ["Qual era o segredo?", "Faça um padrão com as suas roupas!"], mf: "Padrão descoberto!" }),
  m({ s: "md-padroes-abc", t: "Padrões ABC", i: [5, 7], m: 5, h: "Padrões complexos", o: "Identificar e continuar padrões ABC, AAB e ABB.", d: "Padrões com três elementos e repetições diferentes.", p: "Encontre o núcleo do padrão e continue!",
    j: { tipo: "padrao", rodadas: [{ sequencia: ["sol", "lua", "estrela", "sol", "lua"], opcoes: ["estrela", "sol", "lua"], certa: 0 }, { sequencia: ["forma:circulo:azul", "forma:circulo:azul", "forma:quadrado:vermelho", "forma:circulo:azul", "forma:circulo:azul"], opcoes: ["forma:circulo:azul", "forma:quadrado:vermelho", "forma:triangulo:verde"], certa: 1 }, { sequencia: ["gato", "peixe", "peixe", "gato", "peixe"], opcoes: ["gato", "pato", "peixe"], certa: 2 }, { sequencia: ["numero:1", "numero:2", "numero:3", "numero:1", "numero:2", "numero:3", "numero:1"], opcoes: ["numero:2", "numero:1", "numero:4"], certa: 0 }] },
    ad: "Para ampliar: crie padrões ABCD com objetos da casa.", pq: ["Qual era o núcleo do padrão dos peixes?", "Que padrão você criaria?"], mf: "Mestre dos padrões!" }),
  // 52
  m({ s: "md-escada-que-cresce", t: "A Escada que Cresce", i: [2, 4], m: 5, h: "Padrões crescentes", o: "Perceber padrões que crescem de um em um.", d: "Torres de 1, 2, 3 blocos: qual vem depois?", p: "A escada está crescendo! Qual é o próximo degrau?",
    j: { tipo: "padrao", rodadas: [{ sequencia: ["blocos-1", "blocos-2"], opcoes: ["blocos-3", "blocos-1"], certa: 0 }, { sequencia: ["grupo:estrela:1", "grupo:estrela:2"], opcoes: ["grupo:estrela:1", "grupo:estrela:3"], certa: 1 }, { sequencia: ["grupo:maca:1", "grupo:maca:2", "grupo:maca:3"], opcoes: ["grupo:maca:4", "grupo:maca:2"], certa: 0 }] },
    ad: "Fora da tela: construam uma escada de blocos de 1 a 5.", pq: ["Quantos blocos tem o próximo degrau?", "A escada cresce de quanto em quanto?"], mf: "Escada até o céu!" }),
  m({ s: "md-padroes-que-crescem", t: "Padrões que Crescem", i: [5, 7], m: 10, h: "Padrões numéricos crescentes", o: "Descobrir a regra de crescimento e prever termos seguintes.", d: "Figuras e números que crescem com uma regra: de 2 em 2, de 3 em 3, de 5 em 5.", p: "Descubra quanto cresce a cada passo!",
    j: { tipo: "padrao", rodadas: [{ sequencia: ["grupo:flor:2", "grupo:flor:4", "grupo:flor:6"], opcoes: ["grupo:flor:7", "grupo:flor:8", "grupo:flor:10"], certa: 1 }, { sequencia: ["numero:3", "numero:6", "numero:9"], opcoes: ["numero:12", "numero:10", "numero:11"], certa: 0 }, { sequencia: ["numero:5", "numero:10", "numero:15"], opcoes: ["numero:16", "numero:25", "numero:20"], certa: 2 }, { sequencia: ["numero:1", "numero:2", "numero:4", "numero:7"], opcoes: ["numero:11", "numero:10", "numero:9"], certa: 0 }] },
    ad: "Para ampliar: construam o padrão com palitos (triângulos que se juntam) e contem os palitos.", pq: ["Qual era a regra do último?", "Qual seria o próximo número depois do 20 de 5 em 5?"], mf: "Padrões previstos!" }),
];

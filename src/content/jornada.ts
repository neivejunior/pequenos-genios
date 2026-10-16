import { atividadePorSlug, atividadesDoMundo, serveParaIdade } from "./atividades";
import type { Atividade, Trilha } from "./tipos";

export const JORNADA_NOME = "30 Dias de Grandes Descobertas";

type Dia = { dia: number; tema: string; atividade: string };

const dias = (lista: [string, string][]): Dia[] => lista.map(([tema, atividade], i) => ({ dia: i + 1, tema, atividade }));

export const JORNADAS: Record<Trilha, Dia[]> = {
  exploradores: dias([
    ["Conhecendo as Cores", "vamos-nomear-as-cores"],
    ["Meu Primeiro Jogo da Memória", "jogo-da-memoria-dos-animais"],
    ["Vamos Conversar?", "pequenas-conversas"],
    ["Descobrindo as Emoções", "carinhas-das-emocoes"],
    ["Pequenos Detetives", "formas-iguais"],
    ["Brincadeira em Família", "minha-vez-sua-vez"],
    ["Eu Escolho!", "minha-pequena-escolha"],
    ["Bichinhos e Seus Nomes", "que-animal-e-esse"],
    ["Onde Se Escondeu?", "onde-esta-o-ursinho"],
    ["Respirar Como um Balão", "vamos-respirar-juntos"],
    ["Grande e Pequeno", "quem-e-maior"],
    ["Oi e Tchau", "cumprimentos-divertidos"],
    ["Rabiscos Mágicos", "complete-o-desenho"],
    ["Ouvidos Atentos", "o-que-faz-esse-som"],
    ["Faça Igual a Mim", "palmas-e-movimentos"],
    ["Como Eu Me Sinto", "como-estou-hoje"],
    ["Cada Cor no Seu Lugar", "separe-por-cores"],
    ["Gentileza em Casa", "pequenas-gentilezas"],
    ["Tudo no Lugar", "organizando-brinquedos"],
    ["O Que Sumiu?", "o-que-sumiu"],
    ["Começo, Meio e Fim", "historias-com-tres-figuras"],
    ["Quando Fico Bravo", "o-ursinho-ficou-bravo"],
    ["Qual Vem Depois?", "complete-a-sequencia"],
    ["Construir Juntos", "construindo-juntos"],
    ["Um Amigo Inventado", "crie-um-personagem"],
    ["Cores em Fila", "repita-as-cores"],
    ["Meu Cantinho", "meu-cantinho-tranquilo"],
    ["Caminhos e Labirintos", "pequenos-labirintos"],
    ["Brincar de Faz de Conta", "faz-de-conta"],
    ["Era Uma Vez...", "inventando-historias"],
  ]),
  descobridores: dias([
    ["Palavras Que Explicam", "palavras-e-significados"],
    ["Desafio da Memória", "desafio-das-cartas"],
    ["O Que Aconteceria Se?", "o-que-aconteceria-se"],
    ["Sentimentos Misturados", "sentimentos-misturados"],
    ["Detetive dos Números", "detetive-dos-numeros"],
    ["Escutar de Verdade", "escuta-atenta"],
    ["Máquinas Imaginárias", "minha-maquina-imaginaria"],
    ["A Regra Escondida", "descubra-o-padrao"],
    ["Superobservador", "missao-observacao"],
    ["Respirar e Tentar de Novo", "quando-fico-frustrado"],
    ["Descreva Sem Mostrar", "descreva-sem-mostrar"],
    ["Fazendo Acordos", "pequenos-acordos"],
    ["Histórias Sem Final", "historia-sem-final"],
    ["Sequências Gigantes", "memoria-das-sequencias"],
    ["Labirinto do Inventor", "labirinto-dos-inventores"],
    ["O Que Você Faria?", "o-que-voce-faria"],
    ["Equipe em Ação", "trabalho-em-equipe"],
    ["Organizando a História", "organize-os-acontecimentos"],
    ["O Que Mudou?", "o-que-mudou"],
    ["Palavras Gentis", "o-que-voce-diria"],
    ["Inventor por Um Dia", "inventor-por-um-dia"],
    ["Pedir Desculpas", "como-pedir-desculpas"],
    ["Separando Pistas", "organize-as-pistas"],
    ["Ouvidos de Memória", "memoria-auditiva"],
    ["Sentir Junto", "jogo-da-empatia"],
    ["Planejando uma Aventura", "planeje-uma-aventura"],
    ["Meu Plano da Calma", "meu-plano-para-me-acalmar"],
    ["Construindo Soluções", "planeje-a-solucao"],
    ["Repórter da Família", "entrevista-em-familia"],
    ["Meu Próprio Jogo", "crie-seu-proprio-jogo"],
  ]),
};

/**
 * Atividade do dia para a idade exata: se a sugerida não serve para a idade,
 * troca por outra do mesmo mundo e da mesma trilha que sirva.
 */
export function atividadeDoDia(trilha: Trilha, dia: number, idade: number): { tema: string; atividade: Atividade; adaptada: boolean } {
  const item = JORNADAS[trilha][dia - 1];
  const original = atividadePorSlug(item.atividade)!;
  if (serveParaIdade(original, idade)) return { tema: item.tema, atividade: original, adaptada: false };
  const alternativa = atividadesDoMundo(original.mundo, trilha).find((a) => a.slug !== original.slug && serveParaIdade(a, idade));
  return { tema: item.tema, atividade: alternativa ?? original, adaptada: Boolean(alternativa) };
}

import { g, heartPath, starPath, type Drawing, type V } from "./vector";

/**
 * Gênio — mascote original do Pequenos Gênios.
 * Um pequeno inventor-explorador: corpo azul arredondado, antena com uma
 * "ideia" amarela acesa, lenço verde de explorador e bochechas coradas.
 */
export const GENIO_EXPRESSOES = [
  "feliz", "curioso", "comemorando", "pensando", "apresentando", "estrela",
  "lendo", "lupa", "empatia", "descansando", "apontando", "boas-vindas",
] as const;
export type GenioExpressao = (typeof GENIO_EXPRESSOES)[number];

const C = {
  corpo: "#4A90E2",
  corpoEscuro: "#2F6FBF",
  barriga: "#D6E8FB",
  amarelo: "#FFD166",
  amareloEscuro: "#F2B33D",
  verde: "#7BCFA6",
  verdeEscuro: "#4FAE84",
  coral: "#FF8C82",
  tinta: "#263449",
  branco: "#FFFFFF",
  lilas: "#A78BFA",
};

type Point = [number, number];
type Pose = { left: Point; right: Point; wave?: boolean };

const SHOULDER_L: Point = [42, 128];
const SHOULDER_R: Point = [158, 128];

const POSES: Record<GenioExpressao, Pose> = {
  feliz: { left: [22, 154], right: [178, 154] },
  curioso: { left: [22, 154], right: [132, 134] },
  comemorando: { left: [12, 86], right: [188, 86] },
  pensando: { left: [22, 154], right: [122, 132] },
  apresentando: { left: [6, 136], right: [194, 136] },
  estrela: { left: [22, 154], right: [186, 82] },
  lendo: { left: [64, 162], right: [136, 162] },
  lupa: { left: [22, 154], right: [176, 104] },
  empatia: { left: [82, 168], right: [118, 168] },
  descansando: { left: [70, 166], right: [130, 166] },
  apontando: { left: [22, 154], right: [198, 112] },
  "boas-vindas": { left: [22, 154], right: [184, 84], wave: true },
};

function armLine(shoulder: Point, hand: Point): V {
  return { t: "line", x1: shoulder[0], y1: shoulder[1], x2: hand[0], y2: hand[1], stroke: C.corpoEscuro, sw: 15, cap: "round" };
}

function hand([x, y]: Point): V {
  return { t: "circle", cx: x, cy: y, r: 10, fill: C.corpo, stroke: C.corpoEscuro, sw: 3 };
}

function eyes(expressao: GenioExpressao): V[] {
  const closedHappy = expressao === "comemorando" || expressao === "boas-vindas";
  const sleeping = expressao === "descansando";
  if (closedHappy || sleeping) {
    const curve = sleeping ? 6 : -12;
    return [78, 122].map((x): V => ({
      t: "path", d: `M${x - 13} 100 Q${x} ${100 + curve} ${x + 13} 100`, stroke: C.tinta, sw: 5, cap: "round", fill: "none",
    }));
  }
  const gaze: Point =
    expressao === "pensando" ? [4, -6] :
    expressao === "curioso" ? [5, 0] :
    expressao === "apontando" || expressao === "apresentando" ? [6, 1] :
    expressao === "lendo" ? [0, 6] :
    expressao === "lupa" ? [6, -2] : [0, 2];
  return [78, 122].flatMap((x): V[] => [
    { t: "ellipse", cx: x, cy: 98, rx: 16, ry: 18, fill: C.branco },
    { t: "circle", cx: x + gaze[0], cy: 99 + gaze[1], r: 9.5, fill: C.tinta },
    { t: "circle", cx: x + gaze[0] + 3.5, cy: 99 + gaze[1] - 4, r: 3.4, fill: C.branco },
  ]);
}

function brows(expressao: GenioExpressao): V[] {
  const b = (d: string): V => ({ t: "path", d, stroke: C.corpoEscuro, sw: 4.5, cap: "round", fill: "none" });
  switch (expressao) {
    case "curioso": return [b("M66 74 Q78 68 90 74"), b("M110 70 Q122 60 134 68")];
    case "pensando": return [b("M66 76 Q78 72 90 76"), b("M110 72 Q122 64 134 70")];
    case "empatia": return [b("M66 76 Q78 70 88 72"), b("M112 72 Q122 70 134 76")];
    default: return [];
  }
}

function mouth(expressao: GenioExpressao): V[] {
  const line = (d: string): V => ({ t: "path", d, stroke: C.tinta, sw: 4.5, cap: "round", fill: "none" });
  switch (expressao) {
    case "comemorando":
    case "boas-vindas":
      return [
        { t: "path", d: "M84 120 Q100 146 116 120 Z", fill: C.tinta, join: "round", stroke: C.tinta, sw: 2 },
        { t: "path", d: "M92 132 Q100 140 108 132 Q100 128 92 132 Z", fill: C.coral },
      ];
    case "curioso": return [{ t: "ellipse", cx: 102, cy: 126, rx: 5.5, ry: 6.5, fill: C.tinta }];
    case "pensando": return [line("M92 126 Q100 124 110 122")];
    case "descansando": return [line("M93 124 Q100 129 107 124")];
    case "empatia": return [line("M88 122 Q100 130 112 122")];
    default: return [line("M86 120 Q100 134 114 120")];
  }
}

function prop(expressao: GenioExpressao, pose: Pose): V[] {
  const [hx, hy] = pose.right;
  switch (expressao) {
    case "estrela":
      return [
        { t: "circle", cx: hx + 2, cy: hy - 22, r: 22, fill: C.amarelo, op: 0.3 },
        { t: "path", d: starPath(hx + 2, hy - 22, 18), fill: C.amarelo, stroke: C.amareloEscuro, sw: 3, join: "round" },
      ];
    case "lendo":
      return [
        { t: "path", d: "M100 150 Q80 140 62 146 L62 176 Q80 170 100 180 Z", fill: C.branco, stroke: C.coral, sw: 4, join: "round" },
        { t: "path", d: "M100 150 Q120 140 138 146 L138 176 Q120 170 100 180 Z", fill: C.branco, stroke: C.coral, sw: 4, join: "round" },
        { t: "path", d: "M70 154 Q82 151 92 156 M70 162 Q82 159 92 164 M108 156 Q118 151 130 154 M108 164 Q118 159 130 162", stroke: "#B8C6D8", sw: 2.5, cap: "round", fill: "none" },
      ];
    case "lupa":
      return [
        { t: "line", x1: hx, y1: hy, x2: hx + 8, y2: hy - 16, stroke: C.amareloEscuro, sw: 7, cap: "round" },
        { t: "circle", cx: hx + 16, cy: hy - 34, r: 18, fill: "#EAF6FF", stroke: C.amareloEscuro, sw: 6 },
        { t: "path", d: `M${hx + 6} ${hy - 40} Q${hx + 10} ${hy - 48} ${hx + 18} ${hy - 48}`, stroke: C.branco, sw: 3.5, cap: "round", fill: "none" },
      ];
    case "empatia":
      return [{ t: "path", d: heartPath(100, 146, 17), fill: C.coral, stroke: "#E26A60", sw: 2.5 }];
    case "descansando":
      return [
        { t: "path", d: "M150 46 L164 46 L150 62 L164 62", stroke: C.lilas, sw: 4, cap: "round", join: "round", fill: "none" },
        { t: "path", d: "M168 26 L178 26 L168 38 L178 38", stroke: C.lilas, sw: 3.5, cap: "round", join: "round", fill: "none" },
      ];
    case "pensando":
      return [
        { t: "circle", cx: 160, cy: 62, r: 5, fill: C.branco, stroke: "#C9D6E6", sw: 2 },
        { t: "circle", cx: 172, cy: 46, r: 8, fill: C.branco, stroke: "#C9D6E6", sw: 2 },
      ];
    case "comemorando":
      return [
        { t: "path", d: starPath(26, 52, 9), fill: C.amarelo },
        { t: "path", d: starPath(176, 48, 7), fill: C.verde },
        { t: "circle", cx: 160, cy: 26, r: 4, fill: C.coral },
        { t: "circle", cx: 40, cy: 26, r: 4, fill: C.lilas },
      ];
    default:
      return [];
  }
}

export function genioDrawing(expressao: GenioExpressao = "feliz"): Drawing {
  const pose = POSES[expressao];
  const front = ["lendo", "empatia", "descansando", "pensando", "curioso"].includes(expressao);
  const glowing = expressao !== "descansando";
  const leftLine = armLine(SHOULDER_L, pose.left);
  const rightLine = armLine(SHOULDER_R, pose.right);

  const body: V[] = [
    { t: "ellipse", cx: 100, cy: 208, rx: 54, ry: 7, fill: C.tinta, op: 0.1 },
    // antena com a "ideia" acesa
    { t: "path", d: "M100 46 Q96 28 108 16", stroke: C.corpoEscuro, sw: 5, cap: "round", fill: "none" },
    ...(glowing ? [{ t: "circle", cx: 110, cy: 13, r: 17, fill: C.amarelo, op: 0.35 } as V] : []),
    { t: "circle", cx: 110, cy: 13, r: 10, fill: glowing ? C.amarelo : "#E8D9A8", stroke: C.amareloEscuro, sw: 2.5 },
    { t: "circle", cx: 107, cy: 10, r: 3, fill: C.branco, op: 0.9 },
    // pernas curtinhas
    { t: "ellipse", cx: 78, cy: 196, rx: 17, ry: 11, fill: C.corpoEscuro },
    { t: "ellipse", cx: 122, cy: 196, rx: 17, ry: 11, fill: C.corpoEscuro },
    // corpo
    { t: "path", d: "M100 44 C152 44 170 92 168 132 C166 174 138 194 100 194 C62 194 34 174 32 132 C30 92 48 44 100 44 Z", fill: C.corpo },
    { t: "path", d: "M60 70 Q74 54 96 52", stroke: C.branco, sw: 5, cap: "round", fill: "none", op: 0.35 },
    { t: "ellipse", cx: 100, cy: 172, rx: 40, ry: 18, fill: C.barriga },
    // lenço de explorador
    { t: "path", d: "M42 142 Q100 162 158 142 L160 154 Q100 176 40 154 Z", fill: C.verde, stroke: C.verdeEscuro, sw: 2, join: "round" },
    { t: "path", d: "M126 158 L146 186 L132 186 L118 162 Z", fill: C.verdeEscuro, join: "round" },
    { t: "ellipse", cx: 64, cy: 120, rx: 9, ry: 6, fill: C.coral, op: 0.75 },
    { t: "ellipse", cx: 136, cy: 120, rx: 9, ry: 6, fill: C.coral, op: 0.75 },
    ...eyes(expressao),
    ...brows(expressao),
    ...mouth(expressao),
  ];

  let shapes: V[];
  if (pose.wave) {
    // The waving arm animates as one piece (line + hand).
    shapes = [leftLine, g([rightLine, hand(pose.right)], undefined, "acenando"), ...body, ...prop(expressao, pose), hand(pose.left)];
  } else if (front) {
    shapes = [...body, leftLine, rightLine, ...prop(expressao, pose), hand(pose.left), hand(pose.right)];
  } else {
    shapes = [leftLine, rightLine, ...body, ...prop(expressao, pose), hand(pose.left), hand(pose.right)];
  }
  return { viewBox: "-18 -4 236 222", shapes };
}

const GENIO_ALT: Record<GenioExpressao, string> = {
  feliz: "Gênio sorrindo",
  curioso: "Gênio curioso",
  comemorando: "Gênio comemorando com os braços para cima",
  pensando: "Gênio pensando",
  apresentando: "Gênio apresentando uma atividade",
  estrela: "Gênio segurando uma estrela",
  lendo: "Gênio lendo um livro",
  lupa: "Gênio olhando com uma lupa",
  empatia: "Gênio com um coração, mostrando carinho",
  descansando: "Gênio descansando de olhos fechados",
  apontando: "Gênio apontando para o lado",
  "boas-vindas": "Gênio acenando e dando boas-vindas",
};

export function genioAlt(expressao: GenioExpressao) {
  return GENIO_ALT[expressao];
}

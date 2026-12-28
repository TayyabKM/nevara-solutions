// Every shape on the site is made of small blocks ("bytes").
// A shape is a list of blocks with a position and a colour, centred on 0,0,0.

export type Rgb = [number, number, number];
export interface Voxel {
  x: number;
  y: number;
  z: number;
  c: Rgb;
  /** Block size, 1 when left out */
  s?: number;
}

const hex = (h: string): Rgb => {
  const n = parseInt(h.slice(1), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};

const WHITE = "#ffffff";
const PALE = "#e4dcff";
const INK = "#1b1433";
const VIOLET = "#6a35f2";
const DEEP = "#3a12a8";
const SKY = "#7fd0ff";
const BLUE = "#1f86f0";
const CORAL = "#ff6a45";
const YELLOW = "#ffce3a";
const MINT = "#7be8bd";
const GREY = "#cfc8e2";

/** A tiny drawing board. x goes right, y goes down, z comes towards the viewer. */
class Board {
  private map = new Map<string, Voxel>();
  constructor(private w: number, private h: number) {}

  put(x: number, y: number, z: number, c: string) {
    this.map.set(`${x},${y},${z}`, { x, y, z, c: hex(c) });
  }
  rect(x: number, y: number, w: number, h: number, z: number, c: string) {
    for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) this.put(x + i, y + j, z, c);
    return this;
  }
  disc(cx: number, cy: number, r: number, z: number, c: string) {
    for (let i = -r; i <= r; i++)
      for (let j = -r; j <= r; j++) if (i * i + j * j <= r * r + r * 0.6) this.put(cx + i, cy + j, z, c);
    return this;
  }
  /** Hollow block, so no blocks are wasted on the inside. */
  box(x: number, y: number, w: number, h: number, z0: number, z1: number, front: string, side = front) {
    for (let k = z0; k <= z1; k++)
      for (let i = 0; i < w; i++)
        for (let j = 0; j < h; j++) {
          const edge = i === 0 || j === 0 || i === w - 1 || j === h - 1;
          if (k === z1) this.put(x + i, y + j, k, front);
          else if (edge) this.put(x + i, y + j, k, side);
        }
    return this;
  }
  clear(x: number, y: number, z: number) {
    this.map.delete(`${x},${y},${z}`);
    return this;
  }
  round(x: number, y: number, w: number, h: number, z: number) {
    for (const [i, j] of [[0, 0], [w - 1, 0], [0, h - 1], [w - 1, h - 1]]) this.clear(x + i, y + j, z);
    return this;
  }
  done(): Voxel[] {
    return [...this.map.values()].map((v) => ({ ...v, x: v.x - this.w / 2 + 0.5, y: this.h / 2 - v.y - 0.5 }));
  }
}

// The lightning mark from the Nevara logo, traced block by block (p purple, b blue, c cyan)
const MARK = [
  "p.......................................",
  "pp......................................",
  ".pp.....................................",
  "..pp....................................",
  "..pp....................................",
  "...pp...................................",
  "....pp..................................",
  "....ppp.................................",
  ".....ppp................................",
  ".....pppp...............................",
  "......pppp.........bccccc...............",
  ".......pppp........bbccc...bb...........",
  ".......ppppb......bbbccc...bb...........",
  "........ppbbb.....bbbcc...bbbb..........",
  "........ppbbbb...bbbbcc...bbbb..........",
  ".........ppbbbb.bbbbbc...bbbbbb.........",
  "..........pbbbbbbbbbc...bbbbbbbb........",
  "..........ppbbbbbbbbb...bbbbbbbb........",
  "...........bbbbbbbbb...bbbbbbbbbb.......",
  "...........bbbbbbbbb..ccbbbbbbbbp.......",
  "............bbbbbbb...cbbbbbbbbbbp......",
  ".............bbbbb...ccbbbb..bbbbpp.....",
  ".............bbbbb...cbbbb....bbbpp.....",
  "..............bbb...cccbbb.....bpppp....",
  "...............bb..ccccbb.......pppp....",
  "...............b...ccccc.........pppp...",
  "..................cccccb..........pppp..",
  "...................................ppp..",
  "....................................ppp.",
  ".....................................pp.",
  ".....................................ppp",
  "......................................pp",
];

function mark() {
  const b = new Board(40, 32);
  const inside = (x: number, y: number) => (MARK[y]?.[x] ?? ".") !== ".";
  const front: Record<string, string> = { p: WHITE, b: SKY, c: YELLOW };
  const side: Record<string, string> = { p: GREY, b: BLUE, c: "#dca61b" };
  MARK.forEach((row, y) =>
    [...row].forEach((kind, x) => {
      if (kind === ".") return;
      const edge = !inside(x - 1, y) || !inside(x + 1, y) || !inside(x, y - 1) || !inside(x, y + 1);
      b.put(x, y, 4, front[kind]);
      b.put(x, y, -4, side[kind]);
      if (edge) for (let z = -3; z < 4; z++) b.put(x, y, z, side[kind]);
    })
  );
  // Scaled up, because the mark is smaller than the other shapes
  return b.done().map((v) => ({ ...v, x: v.x * 1.4, y: v.y * 1.4, z: v.z * 1.4, s: 1.4 }));
}

function browser() {
  const W = 58, H = 40;
  const b = new Board(W, H);
  b.rect(0, 0, W, H, 0, WHITE).round(0, 0, W, H, 0);
  b.rect(1, 0, W - 2, 4, 1, INK);
  b.rect(2, 1, 2, 2, 2, CORAL).rect(5, 1, 2, 2, 2, YELLOW).rect(8, 1, 2, 2, 2, MINT);
  b.rect(14, 1, 30, 2, 2, "#4a4168");
  // Words and a button on the left
  b.rect(4, 8, 20, 3, 2, INK).rect(4, 12, 15, 3, 2, INK);
  b.rect(4, 17, 20, 1, 1, GREY).rect(4, 19, 17, 1, 1, GREY);
  b.box(4, 22, 13, 4, 1, 5, CORAL, "#d9472a");
  // Picture on the right: sky, sun and hills
  b.rect(28, 7, 26, 19, 1, SKY);
  b.disc(47, 12, 3, 4, YELLOW);
  for (let x = 0; x < 26; x++) {
    const far = Math.min(4 + Math.abs(x - 8), 8 + Math.round(Math.abs(x - 21) * 0.8), 18);
    const near = Math.min(10 + Math.round(Math.abs(x - 15) * 0.7), 14);
    for (let y = far; y < 19; y++) b.put(28 + x, 7 + y, 2, VIOLET);
    for (let y = near; y < 19; y++) b.put(28 + x, 7 + y, 3, DEEP);
  }
  // Three cards
  [YELLOW, MINT, CORAL].forEach((c, i) => {
    b.rect(4 + i * 17, 29, 16, 8, 2, PALE).rect(5 + i * 17, 30, 5, 6, 3, c).rect(12 + i * 17, 31, 7, 1, 3, INK).rect(12 + i * 17, 33, 5, 1, 3, VIOLET);
  });
  return b.done();
}

function phone() {
  const W = 48, H = 54;
  const b = new Board(W, H);
  const X = 10;
  b.box(X, 0, 28, 54, -2, 0, INK, "#3a2f5e").round(X, 0, 28, 54, 0).round(X, 0, 28, 54, -1).round(X, 0, 28, 54, -2);
  b.rect(X + 2, 3, 24, 48, 1, WHITE);
  b.rect(X + 10, 1, 8, 1, 1, "#5a4f7c");
  b.rect(X + 2, 3, 24, 15, 1, VIOLET);
  b.disc(X + 7, 8, 2, 2, YELLOW).rect(X + 12, 7, 10, 1, 2, WHITE).rect(X + 12, 9, 7, 1, 2, PALE);
  b.rect(X + 5, 13, 14, 2, 2, WHITE);
  b.box(X + 4, 20, 9, 9, 1, 3, SKY, BLUE).box(X + 15, 20, 9, 9, 1, 3, YELLOW, "#dca61b");
  b.rect(X + 6, 23, 5, 3, 4, WHITE).disc(X + 19, 24, 2, 4, INK);
  for (let i = 0; i < 3; i++) b.rect(X + 4, 32 + i * 4, 3, 3, 2, [MINT, CORAL, SKY][i]).rect(X + 9, 32 + i * 4, 12, 1, 2, INK).rect(X + 9, 34 + i * 4, 8, 1, 2, GREY);
  b.rect(X + 2, 46, 24, 5, 2, PALE);
  for (let i = 0; i < 4; i++) b.rect(X + 5 + i * 5, 47, 3, 3, 3, i === 0 ? VIOLET : "#a99bd0");
  // Message popping out of the phone
  b.box(27, 10, 21, 9, 7, 9, WHITE, GREY).round(27, 10, 21, 9, 9);
  b.rect(29, 12, 5, 5, 10, MINT).rect(36, 12, 10, 1, 10, INK).rect(36, 15, 7, 1, 10, GREY);
  // Heart popping out on the left
  const heart = ["0110110", "1111111", "1111111", "0111110", "0011100", "0001000"];
  heart.forEach((row, y) => [...row].forEach((v, x) => v === "1" && [7, 8].forEach((z) => b.put(2 + x, 34 + y, z, z === 8 ? YELLOW : "#dca61b"))));
  return b.done();
}

function dashboard() {
  const W = 60, H = 40;
  const b = new Board(W, H);
  b.rect(0, 0, W, H, 0, "#2c2350").round(0, 0, W, H, 0);
  b.rect(0, 1, 10, 38, 1, VIOLET).disc(4, 5, 2, 2, WHITE);
  for (let i = 0; i < 5; i++) b.rect(2, 11 + i * 4, 6, 2, 2, i === 1 ? YELLOW : "#9a77ff");
  [SKY, MINT, CORAL].forEach((c, i) => b.rect(13 + i * 15, 3, 14, 7, 1, "#443873").rect(15 + i * 15, 5, 6, 3, 2, c).rect(23 + i * 15, 6, 3, 1, 2, WHITE));
  // Bars that stand out towards the visitor
  [6, 9, 7, 12, 10, 15, 18].forEach((h, i) => b.box(14 + i * 4, 36 - h, 3, h, 1, 3 + Math.round(h / 2), i === 6 ? YELLOW : SKY, i === 6 ? "#dca61b" : BLUE));
  b.rect(13, 36, 29, 1, 1, "#7a6ab0");
  // Ring chart
  for (let i = -7; i <= 7; i++)
    for (let j = -7; j <= 7; j++) {
      const r = Math.hypot(i, j);
      if (r > 7.4 || r < 4) continue;
      const a = Math.atan2(j, i);
      const c = a < -0.6 ? CORAL : a < 1.5 ? MINT : "#9a77ff";
      for (let z = 1; z <= 3; z++) b.put(51 + i, 21 + j, z, c);
    }
  b.rect(45, 32, 13, 1, 1, WHITE).rect(45, 34, 9, 1, 1, "#9a77ff");
  return b.done();
}

function growth() {
  const W = 58, H = 48;
  const b = new Board(W, H);
  [8, 13, 19, 27].forEach((h, i) => b.box(2 + i * 13, 48 - h, 10, h, -4, 3, [CORAL, VIOLET, BLUE, INK][i], ["#d9472a", DEEP, "#1262b8", "#3a2f5e"][i]));
  // Arrow climbing over the bars
  for (let i = 0; i <= 40; i++) {
    const x = 3 + i;
    const y = Math.round(34 - i * 0.72);
    for (let t = 0; t < 4; t++) for (const z of [6, 7]) b.put(x, y + t, z, z === 7 ? WHITE : GREY);
  }
  for (let i = 0; i < 13; i++) for (const z of [6, 7]) b.rect(38 + i, 1, 1, 4, z, z === 7 ? WHITE : GREY).rect(47, 1 + i, 4, 1, z, z === 7 ? WHITE : GREY);
  return b.done();
}

function chat() {
  const b = new Board(56, 42);
  b.box(0, 0, 38, 22, -1, 1, WHITE, PALE).round(0, 0, 38, 22, 1);
  for (let i = 0; i < 6; i++) b.rect(5, 22 + i, 6 - i, 1, 1, WHITE);
  b.rect(5, 5, 24, 2, 2, INK).rect(5, 10, 28, 2, 2, GREY).rect(5, 15, 16, 2, 2, GREY);
  b.box(22, 17, 34, 18, 5, 7, YELLOW, "#dca61b").round(22, 17, 34, 18, 7);
  for (let i = 0; i < 6; i++) b.rect(45 + i, 35 + i, 6 - i, 1, 7, YELLOW);
  for (let i = 0; i < 3; i++) b.disc(31 + i * 8, 26, 2, 9, INK);
  return b.done();
}

function article() {
  const b = new Board(48, 50);
  b.rect(8, 0, 40, 46, -4, SKY);
  b.box(0, 4, 40, 46, -1, 0, WHITE, GREY);
  b.rect(4, 8, 32, 14, 1, VIOLET).disc(27, 14, 4, 3, YELLOW);
  for (let x = 0; x < 32; x++) for (let y = Math.round(9 - 5 * Math.sin(x / 8)); y < 14; y++) b.put(4 + x, 8 + y, 2, DEEP);
  b.rect(4, 25, 28, 3, 2, INK).rect(4, 29, 18, 3, 2, INK);
  for (let i = 0; i < 5; i++) b.rect(4, 35 + i * 3, i === 4 ? 18 : 32, 1, 1, GREY);
  b.box(33, 38, 13, 9, 4, 6, CORAL, "#d9472a").rect(36, 41, 7, 2, 7, WHITE);
  return b.done();
}

function bell() {
  const b = new Board(44, 46);
  for (let y = 0; y < 30; y++) {
    const half = y < 4 ? 5 + y * 1.6 : y < 22 ? 11 + y * 0.12 : 13.6 + (y - 22) * 0.75;
    for (let x = -Math.round(half); x <= Math.round(half); x++) {
      const depth = Math.round(Math.sqrt(Math.max(0, half * half - x * x)) * 0.5);
      b.put(22 + x, 6 + y, depth, x < -half * 0.45 ? "#fff0b8" : YELLOW);
      b.put(22 + x, 6 + y, -depth, "#dca61b");
    }
  }
  b.box(2, 36, 40, 3, -5, 5, WHITE, PALE);
  b.disc(22, 41, 3, 2, CORAL).disc(22, 41, 3, 1, CORAL).disc(22, 3, 2, 0, WHITE).disc(22, 3, 2, 1, WHITE);
  b.disc(36, 9, 5, 9, CORAL).disc(36, 9, 5, 8, "#d9472a").rect(35, 6, 2, 7, 10, WHITE);
  return b.done();
}

function team() {
  const b = new Board(60, 42);
  const person = (x: number, y: number, z: number, body: string, side: string, skin: string) => {
    b.box(x + 4, y, 10, 10, z - 3, z + 2, skin, skin);
    b.rect(x + 4, y, 10, 3, z + 3, INK).rect(x + 6, y + 5, 2, 2, z + 3, INK).rect(x + 10, y + 5, 2, 2, z + 3, INK);
    b.box(x, y + 12, 18, 20, z - 3, z + 2, body, side);
  };
  person(0, 8, -4, SKY, BLUE, "#c98d62");
  person(42, 8, -4, YELLOW, "#dca61b", "#f0c49a");
  person(21, 4, 4, WHITE, GREY, "#8d5a3b");
  b.box(12, 30, 36, 11, 9, 11, INK, "#3a2f5e").rect(26, 34, 8, 3, 12, CORAL);
  return b.done();
}

function group() {
  const b = new Board(60, 40);
  // Two blocks that lock together: data on the left, digital products on the right
  b.box(0, 2, 28, 36, -4, 2, WHITE, PALE);
  [8, 14, 11, 20].forEach((h, i) => b.rect(4 + i * 5, 32 - h, 4, h, 4, [SKY, VIOLET, SKY, CORAL][i]));
  b.box(32, 2, 28, 36, -4, 2, YELLOW, "#dca61b");
  b.rect(36, 8, 20, 24, 3, WHITE).rect(36, 8, 20, 3, 4, INK).rect(39, 14, 14, 7, 4, SKY).rect(39, 23, 14, 2, 4, INK).rect(39, 27, 8, 3, 5, CORAL);
  b.box(26, 14, 8, 12, 4, 7, CORAL, "#d9472a");
  return b.done();
}

export const SHAPES = { mark, browser, phone, dashboard, growth, chat, article, bell, team, group };
export type ShapeName = keyof typeof SHAPES;

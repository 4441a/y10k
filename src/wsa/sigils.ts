// Built: the field signs. A galaxy keeps one shuffle. The next galaxy rolls another, and that roll does not move.

export type Mark = { pen: number[][] };

const HULLS = ["colony", "scout", "fighter", "bomber", "frigate"] as const;
const WORLDS = ["scoria", "nimbus", "glint", "littoral", "ochre", "cinder", "zephyr", "aureate", "pelagic", "brine"] as const;

const ring = (n: number, r: number, turn = -Math.PI / 2) => {
  const pts: number[] = [];
  for (let i = 0; i <= n; i += 1) {
    const a = turn + (i % n) * ((Math.PI * 2) / n);
    pts.push(Math.cos(a) * r, Math.sin(a) * r);
  }
  return pts;
};

const star = (n: number, r: number) => {
  const pts: number[] = [];
  for (let i = 0; i <= n; i += 1) {
    const a = -Math.PI / 2 + (i % n) * ((Math.PI * 2) / n) * 2;
    pts.push(Math.cos(a) * r, Math.sin(a) * r);
  }
  return pts;
};

const TRI = ring(3, 0.86);
const SQUARE = ring(4, 0.78, Math.PI / 4);
const PENT = ring(5, 0.86);
const CIRC = ring(20, 1);
const INNER_TRI = ring(3, 0.52);
const INNER_SQ = ring(4, 0.46, Math.PI / 4);
const INNER_PENT = ring(5, 0.5);

const HULL_MARK: Mark[] = [
  { pen: [TRI] },
  { pen: [SQUARE] },
  { pen: [PENT] },
  { pen: [CIRC, INNER_TRI] },
  { pen: [CIRC, INNER_SQ] },
  { pen: [CIRC, INNER_PENT] },
  { pen: [SQUARE, INNER_TRI] },
  { pen: [SQUARE, ring(4, 0.42, Math.PI / 4)] },
  { pen: [SQUARE, INNER_PENT] },
  { pen: [TRI, [-0.86, 0.62, -0.55, 0.95], [0.86, 0.62, 0.55, 0.95], [0, -0.86, 0, -0.55]] },
  { pen: [[-0.72, -0.72, 0.72, -0.72, -0.72, 0.72, 0.72, 0.72, -0.72, -0.72]] },
  { pen: [star(5, 0.9)] },
];

const WORLD_MARK: Mark[] = [
  { pen: [[0, -0.9, 0, 0.9], [0, -0.65, 0.7, -0.2, 0, 0.2]] },
  { pen: [[-0.25, -0.9, -0.25, 0.9], [-0.25, -0.65, 0.55, -0.5, 0.55, -0.15, -0.25, 0], [-0.25, 0.05, 0.6, 0.2, 0.6, 0.65, -0.25, 0.8]] },
  { pen: [[-0.45, -0.9, -0.45, 0.9], [-0.45, 0, 0.6, -0.8], [-0.45, 0, 0.65, 0.85]] },
  { pen: [[-0.55, -0.9, -0.55, 0.45, 0.1, 0.45, 0.1, 0.9, 0.7, 0.9]] },
  { pen: [[-0.45, -0.9, -0.45, 0.9], [-0.45, -0.7, 0.45, -0.5, 0.45, 0.05, -0.45, 0.22], [-0.05, 0.15, 0.6, 0.9]] },
  { pen: [[0, 0.1, 0, 0.9], [0, 0.1, -0.6, -0.85], [0, 0.1, 0.6, -0.85]] },
  { pen: [[-0.55, -0.85, -0.55, 0.85], [-0.55, -0.85, 0.65, -0.85], [-0.55, 0, 0.4, 0], [-0.55, 0.85, 0.65, 0.85]] },
  { pen: [[0, -0.15, 0, 0.9], [-0.6, -0.1, 0, -0.85, 0.6, -0.1, 0, 0.4, -0.6, -0.1]] },
  { pen: [[-0.15, -0.15, -0.15, 0.9], [-0.75, -0.85, -0.35, -0.15, 0, -0.7, 0.4, -0.15, 0.75, -0.85]] },
  { pen: [[-0.2, -0.9, -0.2, 0.9], [-0.2, -0.25, 0.65, -0.55, 0.65, 0.2, -0.2, 0.5]] },
];

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(list: T[], rnd: () => number) {
  const next = list.slice();
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rnd() * (i + 1));
    const swap = next[i];
    next[i] = next[j];
    next[j] = swap;
  }
  return next;
}

export type Seal = { hull: Record<string, number>; world: Record<string, number> };

const cache = new Map<number, Seal>();

export function sealSeed(world: { sigil?: number; galaxy: string }) {
  if (typeof world.sigil === "number" && world.sigil > 0) return world.sigil >>> 0;
  let h = 2166136261;
  for (const c of world.galaxy) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return h >>> 0;
}

export function sealOf(seed: number): Seal {
  const key = seed >>> 0;
  const hit = cache.get(key);
  if (hit) return hit;
  const rnd = mulberry32(key || 1);
  const glyphs = shuffle(HULL_MARK.map((_, i) => i), rnd);
  const runes = shuffle(WORLD_MARK.map((_, i) => i), rnd);
  const hull: Record<string, number> = {};
  const world: Record<string, number> = {};
  HULLS.forEach((name, i) => {
    hull[name] = glyphs[i];
  });
  WORLDS.forEach((name, i) => {
    world[name] = runes[i];
  });
  const seal = { hull, world };
  cache.set(key, seal);
  return seal;
}

let live = sealOf(1);

export function setSeal(seed: number) {
  live = sealOf(seed);
}

export function hullMark(kind: string) {
  return HULL_MARK[live.hull[kind] ?? 0];
}

export function worldMark(kind: string) {
  return WORLD_MARK[live.world[kind] ?? 0];
}

export function hullRows(seed: number) {
  const seal = sealOf(seed);
  return HULLS.map((kind) => ({ kind, mark: HULL_MARK[seal.hull[kind]] }));
}

export function worldRows(seed: number) {
  const seal = sealOf(seed);
  return WORLDS.map((kind) => ({ kind, mark: WORLD_MARK[seal.world[kind]] }));
}

export function strokeMark(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, mark: Mark, color: string) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1, size * 0.09);
  ctx.lineJoin = "miter";
  ctx.lineCap = "square";
  for (const pen of mark.pen) {
    ctx.beginPath();
    for (let i = 0; i < pen.length; i += 2) {
      const px = pen[i] * size;
      const py = pen[i + 1] * size;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }
  ctx.restore();
}

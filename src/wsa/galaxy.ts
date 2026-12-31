import {
  CHARGE_SCAN_TICKS,
  WELLS,
  chargeSpoils,
  hiddenFrom,
  horizonLost,
  inCharge,
  inHorizon,
  pathHitsHorizon,
  shownEta,
  travelFactor,
  wellById,
  wellReach,
  wellLook,
  zoneKeys,
  zonesAt,
} from "./wells.ts";

export const GAL = 2000;
export const SUN_GAP = 250;
export const HOME = { i: 0, j: 0, x: 0, y: 0 };
const SIZE_CLASS = [1, 1, 2, 2, 2, 3, 4, 2, 1, 6];
const DOT_COLOR = ["#d24a3a", "#7dba45", "#6aa8d8", "#e0c15a", "#ececec", "#c46ad4"];

function mix(i: number, j: number, s: number) {
  let n = Math.imul(i + 17, 374761393) ^ Math.imul(j + s * 29, 668265263);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

export type Dot = { i: number; j: number; x: number; y: number; size: number; color: string; code: string };

export function dotAt(i: number, j: number): Dot | null {
  if (i < 0 || j < 0 || i >= GAL || j >= GAL) return null;
  const home = i === HOME.i && j === HOME.j;
  if (!home && mix(i, j, 1) > 0.58) return null;
  const size = home ? 2 : SIZE_CLASS[Math.floor(mix(i, j, 4) * SIZE_CLASS.length)];
  return {
    i,
    j,
    x: home ? i + 0.5 : i + 0.18 + mix(i, j, 2) * 0.64,
    y: home ? j + 0.5 : j + 0.18 + mix(i, j, 3) * 0.64,
    size,
    color: home ? "#6aa8d8" : DOT_COLOR[Math.floor(mix(i, j, 5) * DOT_COLOR.length)],
    code: `P${String(i).padStart(3, "0")}x${String(j).padStart(3, "0")}`,
  };
}

export function worldDiameter(size: number) {
  return (size / 2) * 0.125;
}

export const BASE_K = 72 / SUN_GAP;

export const GAL_SPAN = 160000;
export let TEN_SPAN = 42000;

export function zoomCap(w: number, h: number) {
  const kMax = BASE_K * 50;
  const kMin = Math.min(w, h) / TEN_SPAN;
  return { kMin: Math.max(0.004, kMin), kMax: Math.max(kMin * 4, kMax) };
}

type SunPlanet = {
  name: string;
  kind: string;
  a: number;
  phase: number;
  period: number;
  size: number;
  hue: Hue;
  tex: number;
};
type Sun = {
  id: number;
  name: string;
  x0: number;
  y0: number;
  x: number;
  y: number;
  color: string;
  hue: Hue;
  tex: number;
  scale: number;
  core: string;
  stream: number;
  phase: number;
  tideX: number;
  tideY: number;
  tideR: number;
  jump: number;
  jumpFrom: number;
  jumpT: number;
  vx: number;
  vy: number;
  v0: number;
  mx: number;
  my: number;
  push: number;
  reach: number;
  zPhase: number;
  zRate: number;
  pastX: number[];
  pastY: number[];
  pastVx: number[];
  pastVy: number[];
  pastI: number;
  pastAt: number;
  planets: SunPlanet[];
};

const HUES: Hue[] = ["mineral", "habitat", "fuel", "spice"];
const SUNS: Sun[] = [];
const R_MAX = 9000;
const ORBIT_CAP = SUN_GAP * 0.24;
const GAP2 = SUN_GAP * SUN_GAP;
const BAR_A = -0.55;
const BAR_C = Math.cos(BAR_A);
const BAR_S = Math.sin(BAR_A);
const buckets = new Map<string, { x: number; y: number }[]>();

type Hole = { x: number; y: number; r: number; base: number; mass: number; phase: number; push: number };
const HOLES: Hole[] = WELLS.map((well) => ({
  x: well.x,
  y: well.y,
  r: well.mass,
  base: well.mass,
  mass: well.mass,
  phase: well.phase,
  push: 0,
}));

const R_EXT = 74000;
const D_REF = 0.52 * R_EXT;
const T_FULL_REF = 60 * 2;

type Current = { ex: number; ey: number; d: number; clump: number; n: number };
const CURRENTS: Current[] = [];

function pushSeed(rot: number, ext: number, shells: number, stars: number, clump: number) {
  const ex = Math.cos(rot) * ext;
  const ey = Math.sin(rot) * ext;
  for (let i = 0; i < shells; i += 1) {
    const u = shells === 1 ? 0 : i / (shells - 1);
    CURRENTS.push({ ex, ey, d: ext * (0.52 + u * 0.34), clump, n: stars });
  }
}

pushSeed(0.25, 20000, 3, 24, 0.9);
pushSeed(1.15, 16000, 2, 18, 0.7);
pushSeed(2.05, 24000, 3, 20, 0.85);
pushSeed(3.4, 18000, 2, 16, 0.6);
pushSeed(4.55, 26000, 2, 14, 0.75);
pushSeed(5.4, 21000, 2, 17, 0.65);
pushSeed(0.9, 30000, 2, 15, 0.8);
pushSeed(2.8, 28000, 2, 13, 0.55);
pushSeed(0.12, 46000, 2, 12, 0.32);
pushSeed(Math.PI + 0.08, 43000, 2, 11, 0.28);
pushSeed(0.48, 70000, 2, 9, 0.16);
pushSeed(1.72, 64000, 2, 8, 0.12);
pushSeed(2.28, 76000, 1, 7, 0.18);
pushSeed(3.85, 68000, 2, 6, 0.1);
pushSeed(4.62, 72000, 2, 8, 0.14);
pushSeed(5.55, 61000, 1, 6, 0.11);
pushSeed(1.05, 74000, 1, 7, 0.2);

function keplerE(M: number, e: number) {
  const m = ((M % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
  let E = m;
  for (let k = 0; k < 5; k += 1) E -= (E - e * Math.sin(E) - m) / (1 - e * Math.cos(E));
  return E;
}

function gravOf(scale: number) {
  const core = 7 * scale;
  const bloom = core * 5.2;
  return { core, bloom, outer: bloom * 3 };
}

function bodyWorld(scale: number, size: number) {
  return 7 * scale * (0.14 + size * 0.056);
}

function onCurrent(stream: number, phase: number, t: number, _scale = 1) {
  const c = CURRENTS[stream];
  const elen = Math.hypot(c.ex, c.ey) || 1;
  const cx = c.ex - (c.ex / elen) * c.d;
  const cy = c.ey - (c.ey / elen) * c.d;
  const ang = phase + (t / (T_FULL_REF * (c.d / D_REF))) * Math.PI * 2;
  const ox = (c.ex - cx) / c.d;
  const oy = (c.ey - cy) / c.d;
  return {
    x: cx + (Math.cos(ang) * ox - Math.sin(ang) * oy) * c.d,
    y: cy + (Math.cos(ang) * oy + Math.sin(ang) * ox) * c.d,
  };
}

function sunAt(sun: Sun) {
  if (sun.jump > 0) {
    const u = 1 - sun.jump / sun.jumpT;
    const a = onCurrent(sun.jumpFrom, sun.phase, clock, sun.scale);
    const b = onCurrent(sun.stream, sun.phase, clock, sun.scale);
    return { x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u };
  }
  return onCurrent(sun.stream, sun.phase, clock, sun.scale);
}

function adjacentShell(stream: number) {
  const c = CURRENTS[stream];
  let best = -1;
  let bestGap = Infinity;
  for (let i = 0; i < CURRENTS.length; i += 1) {
    if (i === stream) continue;
    const o = CURRENTS[i];
    if (Math.abs(o.ex - c.ex) > 2 || Math.abs(o.ey - c.ey) > 2) continue;
    const gap = Math.abs(o.d - c.d);
    if (gap < bestGap) {
      bestGap = gap;
      best = i;
    }
  }
  return best;
}

const CHAIN: { kind: string; name: string; t: number; size: number; hue: Hue }[] = [
  { kind: "scoria", name: "scoria", t: 0.02, size: 1, hue: "mineral" },
  { kind: "nimbus", name: "nimbus", t: 0.1, size: 2, hue: "fuel" },
  { kind: "glint", name: "glint", t: 0.18, size: 1, hue: "fuel" },
  { kind: "littoral", name: "littoral", t: 0.28, size: 2, hue: "habitat" },
  { kind: "ochre", name: "ochre", t: 0.38, size: 1, hue: "mineral" },
  { kind: "cinder", name: "cinder", t: 0.48, size: 2, hue: "mineral" },
  { kind: "zephyr", name: "zephyr", t: 0.6, size: 4, hue: "fuel" },
  { kind: "aureate", name: "aureate", t: 0.72, size: 3, hue: "fuel" },
  { kind: "pelagic", name: "pelagic", t: 0.84, size: 4, hue: "habitat" },
  { kind: "brine", name: "brine", t: 1, size: 3, hue: "habitat" },
];

const STARS = [
  { scale: 1, core: "48, 124, 255", disk: "#307cff" },
  { scale: 1, core: "90, 186, 255", disk: "#5abafe" },
  { scale: 1, core: "70, 90, 255", disk: "#465aff" },
  { scale: 1.6, core: "255, 214, 40", disk: "#ffd628" },
  { scale: 1.6, core: "255, 168, 16", disk: "#ffa810" },
  { scale: 1.6, core: "255, 90, 130", disk: "#ff5a82" },
  { scale: 4, core: "255, 64, 36", disk: "#ff4024" },
  { scale: 4, core: "255, 120, 48", disk: "#ff7830" },
  { scale: 7.2, core: "255, 32, 28", disk: "#ff201c" },
  { scale: 7.2, core: "255, 70, 90", disk: "#ff465a" },
];

for (let stream = 0; stream < CURRENTS.length; stream += 1) {
  const seed = CURRENTS[stream];
  const center = mix(stream, 2, 4) * Math.PI * 2;
  for (let n = 0; n < seed.n; n += 1) {
    const phase = center + (mix(stream, n, 6) - 0.5) * seed.clump * Math.PI * 2;
    const at = onCurrent(stream, phase, 0, 1);
    const kind = Math.floor(mix(stream, n, 9) * STARS.length);
    const star = STARS[kind];
    const span = gravOf(star.scale);
    let orbit = span.core * 1.25;
    const planets: SunPlanet[] = CHAIN.map((body, p) => {
      const r = bodyWorld(star.scale, body.size);
      if (p === 0) orbit += r * 1.5;
      else {
        const prev = bodyWorld(star.scale, CHAIN[p - 1].size);
        orbit = (orbit * 1.118 + (prev + r) * 1.35) / 0.882;
      }
      return {
        name: body.name,
        kind: body.kind,
        a: orbit,
        phase: mix(stream + 3, n, 30 + p) * Math.PI * 2,
        period: (p < 6 ? 18 + p * 2 : 176 + (p - 6) * 12) * 300,
        size: body.size,
        hue: body.hue,
        tex: p,
      };
    });
    SUNS.push({
      id: SUNS.length,
      name: `S${String(SUNS.length).padStart(3, "0")}`,
      x0: at.x,
      y0: at.y,
      x: at.x,
      y: at.y,
      color: star.disk,
      hue: "fuel",
      tex: kind,
      scale: star.scale,
      core: star.core,
      stream,
      phase,
      tideX: 0,
      tideY: 0,
      tideR: 1e6,
      jump: 0,
      jumpFrom: 0,
      jumpT: 1,
      vx: 0,
      vy: 0,
      v0: 1,
      mx: 0,
      my: 0,
      push: 1,
      reach: 6400,
      zPhase: 0,
      zRate: 0.2,
      pastX: [],
      pastY: [],
      pastVx: [],
      pastVy: [],
      pastI: 0,
      pastAt: 0,
      planets,
    });
  }
}

const sol = SUNS.find((s) => s.stream === 6 && s.phase > 1 && s.phase < 2) ?? SUNS[0];
if (sol) {
  sol.name = "Sol";
  sol.scale = 1.6;
  sol.core = "255, 210, 40";
  sol.color = "#ffd020";
  HOME.x = sol.x;
  HOME.y = sol.y;
  HOME.i = sol.id;
}

for (const sun of SUNS) {
  const a = onCurrent(sun.stream, sun.phase, 0, 1);
  const b = onCurrent(sun.stream, sun.phase, 0.25, 1);
  sun.vx = (b.x - a.x) / 0.25;
  sun.vy = (b.y - a.y) / 0.25;
  sun.v0 = Math.hypot(sun.vx, sun.vy) || 1;
  sun.mx = sun.vx;
  sun.my = sun.vy;
  let rock = 0;
  let gas = 0;
  let sea = 0;
  for (const p of sun.planets) {
    if (p.hue === "mineral") rock += p.size;
    else if (p.hue === "fuel") gas += p.size;
    else sea += p.size;
  }
  sun.push = rock * 1.4 + gas * 0.65 + sea;
  sun.reach = 2200 + rock * 90 + gas * 280 + sea * 150;
  sun.zPhase = sun.phase * 2;
  sun.zRate = 0.11 + (sun.id % 7) * 0.015;
  const slots = 72;
  sun.pastX = Array.from({ length: slots }, (_, s) => sun.x - sun.vx * (slots - 1 - s) * 0.4);
  sun.pastY = Array.from({ length: slots }, (_, s) => sun.y - sun.vy * (slots - 1 - s) * 0.4);
  sun.pastVx = Array.from({ length: slots }, () => sun.vx);
  sun.pastVy = Array.from({ length: slots }, () => sun.vy);
  sun.pastI = slots - 1;
}

function measureTen() {
  if (SUNS.length < 2) return 42000;
  let acc = 0;
  let n = 0;
  const step = Math.max(1, Math.floor(SUNS.length / 36));
  for (let i = 0; i < SUNS.length; i += step) {
    const a = SUNS[i];
    let best = Infinity;
    for (let j = 0; j < SUNS.length; j += 1) {
      if (i === j) continue;
      const d = (a.x - SUNS[j].x) ** 2 + (a.y - SUNS[j].y) ** 2;
      if (d < best) best = d;
    }
    acc += Math.sqrt(best);
    n += 1;
  }
  return (acc / Math.max(1, n)) * 3.4;
}
TEN_SPAN = measureTen();

let clock = 0;

function planetXY(s: Sun, p: SunPlanet) {
  const ang = p.phase + (clock / p.period) * Math.PI * 2;
  let x = Math.cos(ang) * p.a;
  let y = Math.sin(ang) * p.a;
  const R = s.tideR;
  if (R > 30) {
    const nx = s.tideX / R;
    const ny = s.tideY / R;
    const along = x * nx + y * ny;
    const stretch = Math.min(0.118, (p.a / R) ** 3 * 3.4);
    x = x * (1 - stretch * 0.22) + nx * along * stretch;
    y = y * (1 - stretch * 0.22) + ny * along * stretch;
  }
  return { x: s.x + x, y: s.y + y };
}

const BODY: Record<string, [string, string]> = {
  scoria: ["#c4553a", "#ffb089"],
  nimbus: ["#e2b43a", "#fff0b0"],
  glint: ["#3a78e6", "#b9d4ff"],
  littoral: ["#2f86d0", "#d8ecff"],
  ochre: ["#d26528", "#ffd0a4"],
  cinder: ["#e23b32", "#ffc2b0"],
  zephyr: ["#f0c24a", "#fff4c4"],
  aureate: ["#f0a020", "#ffe7a0"],
  pelagic: ["#1f5ed0", "#b7dcff"],
  brine: ["#2450c8", "#d2e6ff"],
};

function paintWorld(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, kind: string, tilt: number, sx: number, sy: number) {
  const pair = BODY[kind] ?? ["#ddd", "#fff"];
  const dx = sx - x;
  const dy = sy - y;
  const len = Math.hypot(dx, dy) || 1;
  const lx = x + (dx / len) * r * 0.42;
  const ly = y + (dy / len) * r * 0.42;
  const g = ctx.createRadialGradient(lx, ly, r * 0.05, x, y, r);
  g.addColorStop(0, "#ffffff");
  g.addColorStop(0.38, "#ffffff");
  g.addColorStop(1, pair[0]);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function drawGalaxy(ctx: CanvasRenderingContext2D, cam: { x: number; y: number; k: number }, w: number, h: number, seen: string[] = [], wellsSeen: number[] = []) {
  const open = new Set(seen);
  const k = cam.k;
  const pad = 2800;
  const x0 = cam.x - w / 2 / k - pad;
  const y0 = cam.y - h / 2 / k - pad;
  const x1 = cam.x + w / 2 / k + pad;
  const y1 = cam.y + h / 2 / k + pad;
  const visible: Sun[] = [];
  for (const s of SUNS) {
    if (s.x < x0 || s.x > x1 || s.y < y0 || s.y > y1) continue;
    if (open.size && !open.has(String(s.id))) continue;
    visible.push(s);
  }
  for (const s of visible) {
    const sx = (s.x - cam.x) * k + w / 2;
    const sy = (s.y - cam.y) * k + h / 2;
    const span = gravOf(s.scale);
    const corePx = Math.max(0.8, span.core * k);
    const ringR = corePx;
    const inner0 = ringR * 0.87;
    const vastA = s.planets[s.planets.length - 1]?.a ?? span.core * 4;
    const endR = Math.max(ringR * 1.4, vastA * k);
    if (!Number.isFinite(endR) || endR <= inner0 + 0.5) continue;
    const fadeAt = Math.max(ringR * 1.05, endR * 0.25);
    const [cr, cg, cb] = s.core.split(",").map((n) => Number(n.trim()));
    const avg = (cr + cg + cb) / 3;
    const glow = ctx.createRadialGradient(sx, sy, inner0, sx, sy, endR);
    const spanG = endR - inner0;
    const tRing = Math.min(0.9, Math.max(0.02, (ringR - inner0) / spanG));
    const tFade = Math.min(0.98, Math.max(tRing + 0.02, (fadeAt - inner0) / spanG));
    glow.addColorStop(0, "rgba(255,255,255,0.98)");
    glow.addColorStop(tRing, `rgba(${cr},${cg},${cb},0.92)`);
    glow.addColorStop(Math.min(tFade - 0.01, tRing + 0.015), `rgba(${cr},${cg},${cb},0.16)`);
    glow.addColorStop(tFade, `rgba(${cr},${cg},${cb},0.16)`);
    glow.addColorStop(1, `rgba(${Math.round(cr * 0.65 + avg * 0.35)},${Math.round(cg * 0.65 + avg * 0.35)},${Math.round(cb * 0.65 + avg * 0.35)},0)`);
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(sx, sy, endR, 0, Math.PI * 2);
    ctx.fill();
    for (const p of s.planets) {
      const at = planetXY(s, p);
      const px = (at.x - cam.x) * k + w / 2;
      const py = (at.y - cam.y) * k + h / 2;
      const r = Math.max(1.2, span.core * (0.14 + p.size * 0.056) * k);
      paintWorld(ctx, px, py, r, p.kind, p.phase, sx, sy);
    }
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.arc(sx, sy, inner0, 0, Math.PI * 2);
    ctx.fill();
  }
  for (let h = 0; h < HOLES.length; h += 1) {
    const hole = HOLES[h];
    const well = wellById(h);
    if (!wellsSeen.includes(h)) continue;
    const sx = (hole.x - cam.x) * k + w / 2;
    const sy = (hole.y - cam.y) * k + h / 2;
    if (well) paintWellZones(ctx, sx, sy, k, well);
    paintHole(ctx, sx, sy, Math.max(2.4, hole.r * 70 * k));
  }
}

function paintWellZones(ctx: CanvasRenderingContext2D, x: number, y: number, k: number, well: (typeof WELLS)[number]) {
  const ring = (radius: number, color: string, dash: number[]) => {
    if (radius <= 0) return;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1;
    ctx.setLineDash(dash);
    ctx.beginPath();
    ctx.arc(x, y, Math.max(3, radius * k), 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  };
  ring(well.radii.drag, "rgba(126,176,210,0.46)", [2, 6]);
  ring(well.radii.charge, "rgba(143,175,98,0.5)", [1, 5]);
  ring(well.radii.slow, "rgba(224,177,90,0.44)", [4, 5]);
  ring(well.radii.hide, "rgba(213,221,230,0.52)", []);
  ring(well.radii.horizon, "rgba(210,74,58,0.72)", []);
  if (well.radii.drag > 0) {
    const r = Math.max(10, well.radii.drag * k * 0.72);
    ctx.save();
    ctx.strokeStyle = "rgba(126,176,210,0.7)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(x, y, r, -0.4, 1.1);
    ctx.stroke();
    const ax = x + Math.cos(1.1) * r;
    const ay = y + Math.sin(1.1) * r;
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(ax - 6, ay - 2);
    ctx.lineTo(ax - 2, ay - 7);
    ctx.stroke();
    ctx.restore();
  }
  ctx.save();
  ctx.fillStyle = "rgba(213,221,230,0.78)";
  ctx.font = "11px ui-monospace, monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.fillText(well.kind === "kerrNewman" ? "KERR-NEWMAN" : well.kind === "reissnerNordstrom" ? "REISSNER-NORDSTROM" : well.kind.toUpperCase(), x, y + Math.max(16, well.radii.horizon * k + 6));
  ctx.restore();
}

function paintHole(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  ctx.save();
  ctx.translate(x, y);
  const disk = ctx.createLinearGradient(-r * 3.4, 0, r * 3.4, 0);
  disk.addColorStop(0, "rgba(255,120,40,0)");
  disk.addColorStop(0.32, "rgba(255,186,90,0.85)");
  disk.addColorStop(0.5, "rgba(255,244,210,0.95)");
  disk.addColorStop(0.68, "rgba(255,150,60,0.8)");
  disk.addColorStop(1, "rgba(255,90,30,0)");
  ctx.fillStyle = disk;
  ctx.beginPath();
  ctx.ellipse(0, 0, r * 3.3, Math.max(1.2, r * 0.42), 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,214,150,0.82)";
  ctx.lineWidth = Math.max(1.2, r * 0.34);
  ctx.beginPath();
  ctx.ellipse(0, -r * 0.1, r * 2.4, r * 1.05, 0, Math.PI * 1.08, Math.PI * 1.92);
  ctx.stroke();
  ctx.fillStyle = "#000";
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

type Node = { x: number; y: number; vx: number; vy: number; mass: number };
const live = new Map<string, Node>();
const G = 0.04;

function spawnNode(d: Dot): Node {
  const mass = d.size * d.size;
  let vx = 0;
  let vy = 0;
  let best: Dot | null = null;
  for (let y = d.j - 2; y <= d.j + 2; y += 1) {
    for (let x = d.i - 2; x <= d.i + 2; x += 1) {
      if (x === d.i && y === d.j) continue;
      const o = dotAt(x, y);
      if (!o) continue;
      if (!best || o.size > best.size) best = o;
    }
  }
  if (best && best.size >= d.size) {
    const dx = d.x - best.x;
    const dy = d.y - best.y;
    const r = Math.hypot(dx, dy) || 0.35;
    const v = Math.sqrt((G * best.size * best.size) / r);
    vx = (-dy / r) * v;
    vy = (dx / r) * v;
  }
  return { x: d.x, y: d.y, vx, vy, mass };
}

export function bodyFile(i: number, j: number) {
  const s = SUNS[i];
  if (!s) return null;
  const orbits = s.planets.map((p, idx) => ({ j: idx, name: p.name, size: p.size }));
  const sunRows: [string, string][] = [
    ["Star", s.name],
    ["Star hue", s.hue],
    ["Scale", s.scale.toFixed(2)],
    ["Core", s.core],
    ["Color", s.color],
    ["Stream", String(s.stream)],
    ["Push", s.push.toFixed(2)],
    ["Reach", s.reach.toFixed(0)],
    ["Speed", s.v0.toFixed(2)],
    ["vx", s.vx.toFixed(2)],
    ["vy", s.vy.toFixed(2)],
    ["Tide", s.tideR.toFixed(0)],
    ["Depth", s.zPhase.toFixed(2)],
    ["Depth rate", s.zRate.toFixed(3)],
    ["X", s.x.toFixed(0)],
    ["Y", s.y.toFixed(0)],
    ["Planets", String(s.planets.length)],
    ["Chain", s.planets.map((p) => p.name).join(", ")],
  ];
  if (j >= 0 && s.planets[j]) {
    const p = s.planets[j];
    const at = planetXY(s, p);
    return {
      title: p.name,
      star: s.name,
      rows: [
        ["Body", "planet"],
        ...sunRows,
        ["Kind", p.kind],
        ["Hue", p.hue],
        ["Size", String(p.size)],
        ["Orbit", p.a.toFixed(1)],
        ["Year", String(Math.round(p.period))],
        ["Phase", p.phase.toFixed(2)],
        ["Texture", String(p.tex)],
        ["Place x", at.x.toFixed(0)],
        ["Place y", at.y.toFixed(0)],
      ] as [string, string][],
      orbits,
    };
  }
  return {
    title: s.name,
    star: s.name,
    rows: [["Body", "star"], ...sunRows] as [string, string][],
    orbits,
  };
}

export function placeOf(i: number, j: number) {
  const s = SUNS[i];
  if (!s) return null;
  if (j >= 0 && s.planets[j]) {
    const p = s.planets[j];
    const at = planetXY(s, p);
    return { i, j, x: at.x, y: at.y, code: p.name, size: p.size, color: s.color };
  }
  return { i, j: -1, x: s.x, y: s.y, code: s.name, size: 2, color: s.color };
}

export function drawSunMap(ctx: CanvasRenderingContext2D, x: number, y: number, mw: number, mh: number, seen: string[] = []) {
  const span = GAL_SPAN;
  const half = span / 2;
  const open = new Set(seen);
  for (const s of SUNS) {
    if (open.size && !open.has(String(s.id))) continue;
    ctx.fillStyle = s.color;
    ctx.fillRect(x + ((s.x + half) / span) * mw, y + ((s.y + half) / span) * mh, 1.3, 1.3);
  }
}

export function pickBody(wx: number, wy: number, reach: number, seen: string[] = []) {
  const open = new Set(seen);
  let best: { i: number; j: number; x: number; y: number; code: string; size: number; color: string } | null = null;
  let bestD = reach * reach;
  for (let i = 0; i < SUNS.length; i += 1) {
    const s = SUNS[i];
    if (open.size && !open.has(String(s.id))) continue;
    if (Math.abs(s.x - wx) > reach + 2800 || Math.abs(s.y - wy) > reach + 2800) continue;
    const d = (s.x - wx) ** 2 + (s.y - wy) ** 2;
    if (d < bestD) {
      bestD = d;
      best = { i, j: -1, x: s.x, y: s.y, code: s.name, size: 2, color: s.color };
    }
    for (let p = 0; p < s.planets.length; p += 1) {
      const pl = s.planets[p];
      const at = planetXY(s, pl);
      const dd = (at.x - wx) ** 2 + (at.y - wy) ** 2;
      if (dd < bestD) {
        bestD = dd;
        best = { i, j: p, x: at.x, y: at.y, code: pl.name, size: pl.size, color: s.color };
      }
    }
  }
  return best;
}

export function stepField(dt: number, _cam: { x: number; y: number; k: number }, _w: number, _h: number) {
  if (dt <= 0) return;
  clock += dt;
  const cell = 1600;
  const grid = new Map<string, Sun[]>();
  const slot = (sun: Sun) => (sun.pastI - 36 + sun.pastX.length) % sun.pastX.length;
  for (const sun of SUNS) {
    const k = slot(sun);
    const key = `${Math.floor(sun.pastX[k] / cell)},${Math.floor(sun.pastY[k] / cell)}`;
    const arr = grid.get(key);
    if (arr) arr.push(sun);
    else grid.set(key, [sun]);
  }
  const spin = clock * ((Math.PI * 2) / 75);
  const pushes = HOLES.map(() => 0);
  const lagged = (sun: Sun) => {
    const k = (sun.pastI - 36 + sun.pastX.length) % sun.pastX.length;
    return { x: sun.pastX[k], y: sun.pastY[k] };
  };
  for (const sun of SUNS) {
    let ax = 0;
    let ay = 0;
    const was = lagged(sun);
    const ix = Math.floor(was.x / cell);
    const iy = Math.floor(was.y / cell);
    for (let j = -5; j <= 5; j += 1) {
      for (let i = -5; i <= 5; i += 1) {
        const arr = grid.get(`${ix + i},${iy + j}`);
        if (!arr) continue;
        for (const o of arr) {
          if (o === sun) continue;
          const then = lagged(o);
          const dx = then.x - was.x;
          const dy = then.y - was.y;
          const d = Math.hypot(dx, dy);
          const reach = Math.min(8600, (sun.reach + o.reach) * 0.5);
          if (d >= reach || d < 1) continue;
          const squeeze = (reach - d) / reach;
          const mag = (sun.push * o.push * 14 * (Math.exp(4 * squeeze) - 1)) / (Math.exp(4) - 1);
          ax -= (dx / d) * mag;
          ay -= (dy / d) * mag;
          let near = 0;
          let best = Infinity;
          for (let h = 0; h < HOLES.length; h += 1) {
            const hole = HOLES[h];
            const hd = (hole.x - sun.x) ** 2 + (hole.y - sun.y) ** 2;
            if (hd < best) {
              best = hd;
              near = h;
            }
          }
          pushes[near] += mag;
        }
      }
    }
    for (const hole of HOLES) {
      const rx = was.x - hole.x;
      const ry = was.y - hole.y;
      const rad = Math.hypot(rx, ry);
      if (rad < 1) continue;
      const quiet = Math.exp(6 * (Math.min(rad, 6000) / 6000 - 1));
      const u = Math.min(rad / 32000, 3);
      const field = (hole.mass * 90 * (Math.exp(u) - 1)) / (Math.E - 1) * quiet;
      ax -= (rx / rad) * field;
      ay -= (ry / rad) * field;
      const slip = Math.sin(hole.phase + spin - Math.atan2(ry, rx));
      const tang = slip * field * 0.22;
      ax += (-ry / rad) * tang;
      ay += (rx / rad) * tang;
    }
    const am = Math.hypot(ax, ay);
    const cap = sun.v0 * 0.045;
    if (am > cap) {
      ax *= cap / am;
      ay *= cap / am;
    }
    sun.vx += ax * dt;
    sun.vy += ay * dt;
    const sp = Math.hypot(sun.vx, sun.vy);
    const hi = sun.v0 * 1.27;
    if (sp > hi) {
      sun.vx *= hi / sp;
      sun.vy *= hi / sp;
    }
    const take = 1 - Math.exp(-dt / 14);
    sun.mx += (sun.vx - sun.mx) * take;
    sun.my += (sun.vy - sun.my) * take;
    const cruise = GAL_SPAN / 3600;
    const spm = Math.hypot(sun.mx, sun.my) || 1;
    const len = sun.pastX.length;
    sun.x += (sun.mx / spm) * cruise * dt;
    sun.y += (sun.my / spm) * cruise * dt;
    if (clock - sun.pastAt >= 0.4) {
      sun.pastI = (sun.pastI + 1) % len;
      sun.pastX[sun.pastI] = sun.x;
      sun.pastY[sun.pastI] = sun.y;
      sun.pastVx[sun.pastI] = sun.vx;
      sun.pastVy[sun.pastI] = sun.vy;
      sun.pastAt = clock;
    }
  }
  for (let h = 0; h < HOLES.length; h += 1) {
    const hole = HOLES[h];
    hole.push += (pushes[h] - hole.push) * Math.min(1, dt * 0.35);
    const scale = 1 + Math.min(1.2, hole.push / 4e6);
    hole.mass = hole.base * scale;
    hole.r = hole.base * scale;
  }
  const tideCell = 480;
  const tideGrid = new Map<string, Sun[]>();
  for (const sun of SUNS) {
    const key = `${Math.floor(sun.x / tideCell)},${Math.floor(sun.y / tideCell)}`;
    const arr = tideGrid.get(key);
    if (arr) arr.push(sun);
    else tideGrid.set(key, [sun]);
  }
  for (const sun of SUNS) {
    let best = 1e12;
    let bx = 0;
    let by = 0;
    const ix = Math.floor(sun.x / tideCell);
    const iy = Math.floor(sun.y / tideCell);
    for (let j = -2; j <= 2; j += 1) {
      for (let i = -2; i <= 2; i += 1) {
        const arr = tideGrid.get(`${ix + i},${iy + j}`);
        if (!arr) continue;
        for (const o of arr) {
          if (o === sun) continue;
          const dx = o.x - sun.x;
          const dy = o.y - sun.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < best && d2 > 4) {
            best = d2;
            bx = dx;
            by = dy;
          }
        }
      }
    }
    const R = Math.sqrt(best);
    sun.tideX = bx;
    sun.tideY = by;
    sun.tideR = R;
    if (R > 1100) continue;
    for (const p of sun.planets) {
      if (p.a < 90) continue;
      const pull = (p.a / R) ** 3;
      if (pull < 0.02) continue;
      const omega = (Math.PI * 2) / p.period;
      p.phase += dt * Math.min(omega * 0.27, pull * 0.4);
    }
  }
}

type Orb = { x: number; y: number; vx: number; vy: number; mass: number };
let sysId = "";
let sysBodies: Orb[] = [];

export function stepSystem(i: number, j: number, dt: number) {
  const sys = systemOf(i, j);
  if (!sys || dt <= 0) return;
  const id = `${i},${j}`;
  if (id !== sysId) {
    sysId = id;
    const starM = 96;
    sysBodies = [{ x: 0, y: 0, vx: 0, vy: 0, mass: starM }];
    for (const p of sys.planets) {
      const ring = 34 + p.ring * 22;
      const ang = p.phase;
      const v = Math.sqrt((0.85 * starM) / ring);
      sysBodies.push({
        x: Math.cos(ang) * ring,
        y: Math.sin(ang) * ring,
        vx: -Math.sin(ang) * v,
        vy: Math.cos(ang) * v,
        mass: 1.4 + p.size * p.size,
      });
    }
  }
  const n = sysBodies.length;
  const ax = new Array<number>(n).fill(0);
  const ay = new Array<number>(n).fill(0);
  const SG = 0.85;
  for (let a = 0; a < n; a += 1) {
    for (let b = a + 1; b < n; b += 1) {
      const dx = sysBodies[b].x - sysBodies[a].x;
      const dy = sysBodies[b].y - sysBodies[a].y;
      const inv = SG / (dx * dx + dy * dy + 20) ** 1.5;
      ax[a] += dx * inv * sysBodies[b].mass;
      ay[a] += dy * inv * sysBodies[b].mass;
      ax[b] -= dx * inv * sysBodies[a].mass;
      ay[b] -= dy * inv * sysBodies[a].mass;
    }
  }
  let cx = 0;
  let cy = 0;
  let m = 0;
  for (let a = 0; a < n; a += 1) {
    const p = sysBodies[a];
    p.vx += ax[a] * dt;
    p.vy += ay[a] * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    cx += p.x * p.mass;
    cy += p.y * p.mass;
    m += p.mass;
  }
  cx /= m;
  cy /= m;
  for (const p of sysBodies) {
    p.x -= cx;
    p.y -= cy;
  }
}

export function systemBody(index: number) {
  return sysBodies[index + 1] ?? null;
}

export type Hue = "mineral" | "habitat" | "fuel" | "spice";

export type OrbitBody = {
  name: string;
  hue: Hue;
  size: number;
  ring: number;
  phase: number;
  period: number;
  tex: number;
};

export function systemOf(i: number, j: number) {
  const star = dotAt(i, j);
  if (!star) return null;
  const n = 3 + Math.floor(mix(i, j, 6) * 4);
  const hues: Hue[] = ["mineral", "habitat", "fuel", "spice"];
  const planets: OrbitBody[] = [];
  for (let p = 0; p < n; p += 1) {
    planets.push({
      name: `${star.code}-${"bcdefg"[p]}`,
      hue: hues[Math.floor(mix(i, j, 10 + p) * hues.length)],
      size: 1 + Math.floor(mix(i, j, 20 + p) * 3),
      ring: p,
      phase: mix(i, j, 30 + p) * Math.PI * 2,
      period: 0.015 + p * 0.012,
      tex: Math.floor(mix(i, j, 40 + p) * 6),
    });
  }
  return { star, planets };
}

const texCache = new Map<string, HTMLCanvasElement>();

function planetTexture(hue: Hue, tex: number) {
  const key = `${hue}-${tex}`;
  const hit = texCache.get(key);
  if (hit) return hit;
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const g = c.getContext("2d");
  if (!g) return c;
  const base = hue === "mineral" ? "#6b3b30" : hue === "habitat" ? "#1c4d68" : hue === "fuel" ? "#8d6a30" : "#3c5c28";
  g.fillStyle = base;
  g.fillRect(0, 0, 64, 64);
  for (let n = 0; n < 80; n += 1) {
    const x = (n * 47 + tex * 13) % 64;
    const y = (n * 29 + tex * 17) % 64;
    const r = 2 + ((n + tex) % 6);
    g.fillStyle =
      hue === "habitat"
        ? n % 3
          ? "rgba(220,236,220,0.4)"
          : "rgba(36,130,74,0.5)"
        : hue === "fuel"
          ? `rgba(236,206,120,${0.16 + (n % 4) * 0.08})`
          : hue === "spice"
            ? "rgba(176,196,64,0.45)"
            : "rgba(36,18,14,0.5)";
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
  }
  if (hue === "fuel") {
    for (let y = 0; y < 64; y += 4) {
      g.fillStyle = `rgba(255,228,160,${0.08 + (y % 8) / 40})`;
      g.fillRect(0, y, 64, 2);
    }
  }
  texCache.set(key, c);
  return c;
}

function paintBody(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, hue: Hue, tex: number, seed: number) {
  const face = planetTexture(hue, tex);
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.clip();
  ctx.drawImage(face, x - r, y - r, r * 2, r * 2);
  if (r >= 14) {
    const n = 2 + (seed % 3);
    for (let s = 0; s < n; s += 1) {
      const ang = (s / n) * Math.PI * 2 + seed;
      const dist = r * (0.28 + (s % 3) * 0.16);
      const bx = x + Math.cos(ang) * dist;
      const by = y + Math.sin(ang) * dist;
      const bw = Math.max(3, r * 0.18);
      const bh = Math.max(2, r * 0.12);
      if (s % 3 === 0) {
        ctx.fillStyle = "#d7c4a2";
        ctx.fillRect(bx - bw / 2, by - bh / 2, bw, bh);
        ctx.fillStyle = "#d24a3a";
        ctx.fillRect(bx - bw / 2, by - bh / 2 - Math.max(1.5, r * 0.04), bw, Math.max(1.5, r * 0.045));
      } else if (s % 3 === 1) {
        ctx.fillStyle = "#b7c0c8";
        ctx.beginPath();
        ctx.arc(bx, by, bw * 0.38, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.strokeStyle = "#e4ebf1";
        ctx.lineWidth = Math.max(1, r * 0.02);
        ctx.strokeRect(bx - bw, by - bh * 0.45, bw * 2, bh);
      }
    }
  }
  const shade = ctx.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.15, x, y, r);
  shade.addColorStop(0, "rgba(255,255,255,0.18)");
  shade.addColorStop(1, "rgba(0,0,0,0.5)");
  ctx.fillStyle = shade;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
  ctx.restore();
  if (r < 16 && seed % 2 === 0) {
    ctx.fillStyle = "#e6c56a";
    ctx.fillRect(x + r * 0.7, y - r * 0.2, Math.max(2, r * 0.22), Math.max(2, r * 0.16));
  }
}

export function drawSystem(ctx: CanvasRenderingContext2D, sx: number, sy: number, i: number, j: number, _day: number, k: number) {
  const sys = systemOf(i, j);
  if (!sys) return;
  const scale = Math.max(0.4, k / BASE_K);
  const star = systemBody(-1);
  const hx = sx + (star?.x ?? 0) * scale;
  const hy = sy + (star?.y ?? 0) * scale;
  const outer = (34 + (sys.planets.length - 1) * 22 + 18) * scale;
  const glow = ctx.createRadialGradient(hx, hy, 2, hx, hy, outer);
  glow.addColorStop(0, "rgba(255, 236, 200, 0.21)");
  glow.addColorStop(0.5, "rgba(255, 214, 160, 0.07)");
  glow.addColorStop(1, "rgba(255, 214, 160, 0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(hx, hy, outer, 0, Math.PI * 2);
  ctx.fill();
  for (const p of sys.planets) {
    const body = systemBody(p.ring);
    const ring = 34 + p.ring * 22;
    const px = sx + (body?.x ?? Math.cos(p.phase) * ring) * scale;
    const py = sy + (body?.y ?? Math.sin(p.phase) * ring) * scale;
    const r = (4.5 + p.size * 1.7) * scale;
    paintBody(ctx, px, py, r, p.hue, p.tex, i + p.ring * 5);
  }
  ctx.fillStyle = "#f6f1e6";
  ctx.beginPath();
  ctx.arc(hx, hy, 3.6 * scale, 0, Math.PI * 2);
  ctx.fill();
}

export function systemHit(i: number, j: number, _day: number, sx: number, sy: number, px: number, py: number, k = BASE_K) {
  const sys = systemOf(i, j);
  if (!sys) return -2;
  const scale = Math.max(0.4, k / BASE_K);
  let best = 16 * 16;
  let which = -2;
  const star = systemBody(-1);
  const hx = sx + (star?.x ?? 0) * scale;
  const hy = sy + (star?.y ?? 0) * scale;
  const starD = (hx - px) ** 2 + (hy - py) ** 2;
  if (starD < best) {
    best = starD;
    which = -1;
  }
  for (const p of sys.planets) {
    const body = systemBody(p.ring);
    const x = sx + (body?.x ?? 0) * scale;
    const y = sy + (body?.y ?? 0) * scale;
    const r = (4.5 + p.size * 1.7) * scale + 8;
    const d = (x - px) ** 2 + (y - py) ** 2;
    if (d < r * r && d < best) {
      best = d;
      which = p.ring;
    }
  }
  return which;
}

export type Planet = {
  id: number;
  name: string;
  gx: number;
  gy: number;
  hue: Hue;
  owner: string;
  pop: number;
  popMax: number;
  energy: number;
  mines: number;
  labs: number;
  constr: number;
  ground: number;
  shield: number;
  spaceDef: number;
  yards: number;
  troops: number;
  troopCap: number;
  free: number;
  loyalty: number;
  sx: number;
  sy: number;
  aAu: number;
  period: number;
  phase: number;
  re: number;
  dim: number;
  body: "star" | "planet";
  sunId: number;
  hostId: number;
  pj: number;
  kind: string;
  life?: number;
};

export type Fleet = {
  id: number;
  name: string;
  owner: string;
  x: number;
  y: number;
  tx: number;
  ty: number;
  eta: number;
  scout: number;
  fighter: number;
  bomber: number;
  frigate: number;
  colony: number;
  ti: number;
  tj: number;
  baseEff: number;
  realEff: number;
  exp: string;
  stance: string;
  form: "pack" | "file";
  homeI: number;
  homeJ: number;
  holdI: number;
  holdJ: number;
  phase: number;
  queue: { ti: number; tj: number }[];
  zones?: string[];
  horizonIn?: number[];
  scanLeft?: number;
  chartHold?: boolean;
};

export type World = {
  galaxy: string;
  tick: number;
  ticksLeft: number;
  you: string;
  wallet: string;
  credits: number;
  minerals: number;
  crystals: number;
  gases: number;
  rate: { credits: number; minerals: number; crystals: number; gases: number };
  planets: Planet[];
  fleets: Fleet[];
  research: number;
  tech: Record<string, number>;
  log: string[];
  seen: string[];
  wellsSeen?: number[];
  ally: string;
  war: string[];
  rivals: { name: string; points: number; buildings: number; ships: number; research: number }[];
};

export const LINES = [
  "Construction",
  "Environment",
  "Population",
  "Energy",
  "Mining",
  "Waves",
  "Fuel",
  "Propulsion",
  "Production",
  "Laser",
  "Rockets",
  "Shield",
  "Armour",
  "Spying",
  "Counterspy",
] as const;

export const HUE_COLOR: Record<Hue, string> = {
  mineral: "#d24a3a",
  habitat: "#6aa8d8",
  fuel: "#e0c15a",
  spice: "#7dba45",
};

const OWNERS = ["Red", "Green", "Blue", "Gold", "White"];

export function ownerColor(name: string) {
  if (name === "You") return "#8fd0ff";
  const n = OWNERS.indexOf(name);
  return n < 0 ? "#c8c8c8" : ["#d24a3a", "#7dba45", "#6aa8d8", "#e0c15a", "#ececec"][n];
}

export function dotRadius(p: Planet) {
  return Math.max(1, (worldDiameter(p.dim || 2) * 52) / 2);
}

export function toView(x: number, y: number) {
  return { x, y };
}

export function trueXY(p: Planet) {
  return { x: p.sx, y: p.sy };
}

export function place(p: Planet, cam: { x: number; y: number; k: number }, w: number, h: number) {
  return { sx: (p.sx - cam.x) * cam.k + w / 2, sy: (p.sy - cam.y) * cam.k + h / 2, hsx: 0, hsy: 0, arm: 0 };
}

export function nearestStar(_world: World, x: number, y: number) {
  const d = dotAt(Math.floor(x), Math.floor(y));
  return d ? d.code : "";
}

export function orbiters(_world: World, _p: Planet) {
  return [] as Planet[];
}

function blank(id: number, name: string, hue: Hue, owner: string, sx: number, sy: number, dim: number, body: "star" | "planet"): Planet {
  return {
    id, name, gx: sx, gy: sy, hue, owner,
    pop: owner ? 900 : 0, popMax: 1800, energy: 20,
    mines: hue === "mineral" ? 3 : 1, labs: hue === "habitat" ? 2 : 0, constr: 1,
    ground: 0, shield: 0, spaceDef: 0, yards: owner === "You" ? 1 : 0,
    troops: 0, troopCap: 200, free: 3000, loyalty: owner === "You" ? 80 : 40,
    sx, sy, aAu: 1, period: 365, phase: 0, re: dim, dim, body,
    sunId: -1, hostId: -1, pj: -1, kind: body,
    life: lifeOf(hue, dim),
  };
}

export function closestPlanets(x: number, y: number, n = 3) {
  const best: { d: number; i: number; j: number; name: string; sun: string }[] = [];
  for (const s of SUNS) {
    s.planets.forEach((p, j) => {
      const at = planetXY(s, p);
      const d = (at.x - x) ** 2 + (at.y - y) ** 2;
      const row = { d, i: s.id, j, name: p.name, sun: s.name };
      if (best.length < n) best.push(row);
      else if (d < best[best.length - 1].d) best[best.length - 1] = row;
      best.sort((a, b) => a.d - b.d);
    });
  }
  return best;
}

export function sunScale(i: number) {
  return SUNS[i]?.scale ?? 1;
}

export function sunName(id: number) {
  return SUNS[id]?.name ?? "—";
}

export function pushLog(world: World, text: string): string[] {
  return [`t${world.tick} ${text}`, ...world.log].slice(0, 40);
}

export function bodyAt(i: number, j: number) {
  const s = SUNS[i];
  if (!s) return null;
  if (j < 0 || !s.planets[j]) return { x: s.x, y: s.y, name: s.name, kind: "star", hue: "fuel" as Hue, size: 0 };
  const p = s.planets[j];
  const at = planetXY(s, p);
  return { x: at.x, y: at.y, name: p.name, kind: p.kind, hue: p.hue, size: p.size };
}

export function lifeOf(hue: string, size: number) {
  if (hue === "habitat") return Math.round(28 + size * 16);
  if (hue === "spice") return Math.round(12 + size * 8);
  if (hue === "mineral") return 3;
  return 7;
}

export function bodyRadius(i: number, j: number, k: number) {
  const s = SUNS[i];
  const p = j >= 0 ? s?.planets[j] : null;
  if (!s || !p) return 4;
  return Math.max(1.2, gravOf(s.scale).core * (0.14 + p.size * 0.056) * k);
}

export function bodyLabel(kind: string, hue: string) {
  if (hue === "habitat" || kind === "littoral" || kind === "pelagic" || kind === "brine") return "terrestrial";
  if (hue === "fuel" || kind === "nimbus" || kind === "zephyr" || kind === "aureate" || kind === "glint") return "gas";
  if (hue === "spice") return "spice";
  return "mineral";
}

function wingOf(owner: string, x: number, y: number, id: number, colony: number, fighter: number, holdI: number, holdJ: number): Fleet {
  return {
    id, name: owner === "You" ? "Skijlnienits" : `${owner} wing`, owner,
    x, y, tx: x, ty: y, eta: 0, ti: -1, tj: -1,
    scout: owner === "You" ? 0 : 1, fighter, bomber: 0, frigate: 0, colony,
    baseEff: 40, realEff: 40, exp: "Green", stance: "Normal",
    form: "pack", homeI: -1, homeJ: -1, holdI, holdJ, phase: id * 0.7, queue: [],
  };
}

export function factionTag(owner: string) {
  if (owner === "You") return "SE";
  if (owner === "Wisp") return "WI";
  return owner.slice(0, 2).toUpperCase();
}

export function shipPlate(fleet: Fleet) {
  const hull = fleet.colony > 0 ? ["C-12", "the colony ship"] : fleet.frigate > 0 ? ["R-16", "the frigate"] : fleet.bomber > 0 ? ["B-09", "the bomber"] : fleet.scout > 0 ? ["S-04", "the scout"] : ["F-08", "the fighter"];
  const code = `${hull[0].replace("-", "")}${factionTag(fleet.owner)}`;
  return { code, role: hull[1], title: `${fleet.name} ${code}` };
}

export function wingKind(fleet: Fleet) {
  if (fleet.colony > 0) return "colony";
  if (fleet.frigate > 0) return "frigate";
  if (fleet.bomber > 0) return "bomber";
  if (fleet.scout > 0) return "scout";
  return "fighter";
}

export function actsFor(fleet: Fleet) {
  const acts: string[] = [];
  if (fleet.colony > 0) acts.push("colonize");
  if (fleet.scout > 0) acts.push("scan", "spy");
  if (fleet.bomber > 0) acts.push("bomb");
  if (fleet.frigate > 0) acts.push("siege", "breach");
  if (fleet.fighter > 0) acts.push("destroy");
  return acts;
}

export function kindCounts(fleets: Fleet[]) {
  const counts = { colony: 0, scout: 0, fighter: 0, bomber: 0, frigate: 0 };
  for (const f of fleets) {
    counts.colony += f.colony;
    counts.scout += f.scout;
    counts.fighter += f.fighter;
    counts.bomber += f.bomber;
    counts.frigate += f.frigate;
  }
  return counts;
}

const HULL_FILE: Record<string, { velocity: number; cargo: number; capacity: number; exosystem: number }> = {
  colony: { velocity: 22, cargo: 40, capacity: 160, exosystem: 36 },
  scout: { velocity: 46, cargo: 4, capacity: 220, exosystem: 78 },
  fighter: { velocity: 40, cargo: 2, capacity: 120, exosystem: 30 },
  bomber: { velocity: 30, cargo: 4, capacity: 130, exosystem: 26 },
  frigate: { velocity: 28, cargo: 10, capacity: 160, exosystem: 40 },
};

export function shipFile(fleet: Fleet, propulsion = 0, fuel = 0) {
  const plate = shipPlate(fleet);
  const key = fleet.colony > 0 ? "colony" : fleet.frigate > 0 ? "frigate" : fleet.bomber > 0 ? "bomber" : fleet.scout > 0 ? "scout" : "fighter";
  const spec = HULL_FILE[key];
  return {
    ...plate,
    yours: fleet.owner === "You",
    velocity: spec.velocity,
    acceleration: propulsion,
    boost: fuel,
    cargo: spec.cargo,
    exosystem: spec.exosystem,
    capacity: spec.capacity,
  };
}

export type StatMod = { velocity: number; cargo: number; capacity: number; exosystem: number };

export function shipSheet(fleet: Fleet, world: World) {
  const file = shipFile(fleet, world.tech.Propulsion ?? 0, world.tech.Fuel ?? 0);
  const here = fleet.eta === 0 ? world.planets.find((p) => p.body === "planet" && p.sunId === fleet.ti && p.pj === fleet.tj) : undefined;
  const planet: StatMod = { velocity: 0, cargo: 0, capacity: 0, exosystem: 0 };
  if (here) {
    if (here.hue === "habitat") planet.velocity += 2;
    if (here.hue === "mineral") planet.cargo += 4;
    if (here.hue === "fuel") planet.capacity += 8;
    if (here.hue === "spice") planet.exosystem += 6;
  }
  const extra = Math.max(0, fleet.scout + fleet.fighter + fleet.bomber + fleet.frigate + fleet.colony - 1);
  const fitting: StatMod = { velocity: extra, cargo: 0, capacity: extra * 2, exosystem: 0 };
  const find: StatMod = { velocity: 0, cargo: 0, capacity: 0, exosystem: 0 };
  const base: StatMod = { velocity: file.velocity, cargo: file.cargo, capacity: file.capacity, exosystem: file.exosystem };
  return { file, posted: here?.name ?? "", base, planet, fitting, find };
}

export function makeWorld(galaxy: string, easy = true): World {
  const sol = SUNS.find((s) => s.name === "Sol") ?? SUNS[0];
  const homeJ = Math.max(0, sol.planets.findIndex((p) => p.hue === "habitat"));
  const homeAt = planetXY(sol, sol.planets[homeJ]);
  let next = 1;
  const held = (sun: Sun, pj: number, owner: string) => {
    const body = sun.planets[pj];
    const at = planetXY(sun, body);
    const row = blank(next, body.name, body.hue, owner, at.x, at.y, body.size, "planet");
    next += 1;
    row.sunId = sun.id;
    row.hostId = sun.id;
    row.pj = pj;
    row.kind = body.kind;
    row.yards = 1;
    row.mines = body.hue === "mineral" ? 2 : 1;
    return row;
  };
  const planets = [held(sol, homeJ, "You")];
  const ranked = SUNS.filter((s) => s.id !== sol.id).sort((a, b) => {
    const da = (a.x - sol.x) ** 2 + (a.y - sol.y) ** 2;
    const db = (b.x - sol.x) ** 2 + (b.y - sol.y) ** 2;
    return da - db;
  });
  const fleets: Fleet[] = [wingOf("You", homeAt.x, homeAt.y, 1, 1, 0, sol.id, homeJ)];
  let fid = 2;
  const rivalNames = easy ? ["Wisp"] : ["Red", "Green", "Blue"];
  rivalNames.forEach((name, n) => {
    const sun = ranked[Math.floor(((n + 1) / (rivalNames.length + 1)) * ranked.length)] ?? ranked[n];
    if (!sun) return;
    const pj = Math.max(0, sun.planets.findIndex((p) => p.hue === "habitat"));
    const row = held(sun, pj, name);
    if (easy) {
      row.ground = 0;
      row.yards = 0;
      row.mines = 1;
      row.pop = 200;
    }
    planets.push(row);
    fleets.push(wingOf(name, row.sx, row.sy, fid, easy ? 0 : 1, easy ? 0 : 4, sun.id, pj));
    fid += 1;
  });
  return {
    galaxy, tick: 0, ticksLeft: 2023, you: "You",
    wallet: `y10k1${Math.floor(Math.random() * 0xffffffff).toString(16).padStart(8, "0")}`,
    credits: 4000, minerals: 2500, crystals: 800, gases: 800,
    rate: { credits: 40, minerals: 20, crystals: 4, gases: 4 },
    planets, fleets, research: 1,
    tech: Object.fromEntries(LINES.map((line) => [line, line === "Mining" ? 1 : 0])),
    log: ["One world. One colony ship. Take the map."],
    seen: [String(sol.id)],
    ally: "", war: [],
    rivals: rivalNames.map((name) => ({ name, points: easy ? 8 : 40, buildings: easy ? 1 : 4, ships: easy ? 0 : 5, research: 1 })),
  };
}

function rates(planets: Planet[]) {
  const mine = planets.filter((p) => p.owner === "You" && p.body === "planet");
  return {
    credits: mine.reduce((s, p) => s + p.pop / 20, 0),
    minerals: mine.reduce((s, p) => s + (p.hue === "mineral" ? 40 : 8) * p.mines, 0),
    crystals: mine.reduce((s, p) => s + (p.hue === "spice" ? 18 : 4) * p.labs, 0),
    gases: mine.reduce((s, p) => s + (p.hue === "fuel" ? 30 : 3) * Math.max(1, p.energy / 20), 0),
  };
}

export type BookRow = { key: string; where: string; work: string; give: string; take: string };

function num(n: number) {
  const r = Math.round(n * 10) / 10;
  return Number.isInteger(r) ? String(r) : r.toFixed(1);
}

export function books(world: World): BookRow[] {
  const rows: BookRow[] = [];
  for (const p of world.planets) {
    if (p.owner !== world.you || p.body !== "planet") continue;
    const cr = p.pop / 20;
    const min = (p.hue === "mineral" ? 40 : 8) * p.mines;
    const cry = (p.hue === "spice" ? 18 : 4) * p.labs;
    const gas = (p.hue === "fuel" ? 30 : 3) * Math.max(1, p.energy / 20);
    rows.push({ key: `${p.id}-pop`, where: p.name, work: `people ${Math.round(p.pop)}`, give: `+${num(cr)} CR`, take: "—" });
    if (p.mines > 0) rows.push({ key: `${p.id}-min`, where: p.name, work: `mines ${p.mines}`, give: `+${num(min)} MIN`, take: "—" });
    if (p.labs > 0) rows.push({ key: `${p.id}-lab`, where: p.name, work: `labs ${p.labs}`, give: `+${num(cry)} CRY`, take: "—" });
    if (p.yards > 0) rows.push({ key: `${p.id}-yrd`, where: p.name, work: `yards ${p.yards}`, give: "—", take: "—" });
    if (p.ground > 0) rows.push({ key: `${p.id}-gun`, where: p.name, work: `guns ${p.ground}`, give: "—", take: "—" });
    rows.push({ key: `${p.id}-gas`, where: p.name, work: "fuel tap", give: `+${num(gas)} GAS`, take: "—" });
  }
  return rows;
}

export function step(world: World): World {
  const rate = rates(world.planets);
  let next: World = {
    ...world,
    tick: world.tick + 1,
    ticksLeft: Math.max(0, world.ticksLeft - 1),
    credits: world.credits + rate.credits,
    minerals: world.minerals + rate.minerals,
    crystals: world.crystals + rate.crystals,
    gases: world.gases + rate.gases,
    rate,
    fleets: world.fleets.map((fleet) => {
      const left = fleet.scanLeft ?? 0;
      if (left <= 0) return fleet;
      return { ...fleet, scanLeft: left - 1 };
    }),
    log: world.fleets.some((fleet) => fleet.owner === world.you && fleet.scanLeft === 1)
      ? pushLog(world, "scan stayed noise")
      : world.log,
  };
  if (next.tick % 36 === 0) next = press(next);
  next.rivals = next.rivals.map((r) => {
    const held = next.planets.filter((p) => p.owner === r.name);
    const ships = next.fleets.filter((f) => f.owner === r.name).reduce((s, f) => s + f.scout + f.fighter + f.bomber + f.frigate + f.colony, 0);
    const buildings = held.reduce((s, p) => s + p.mines + p.labs + p.yards + p.ground, 0);
    return { ...r, buildings, ships, points: buildings * 3 + ships };
  });
  return next;
}

function power(f: Fleet) {
  return f.scout + f.fighter * 2 + f.bomber * 3 + f.frigate * 6;
}

function press(world: World): World {
  const fleets = world.fleets.map((f) => ({ ...f }));
  const taken = new Set(world.planets.map((p) => `${p.sunId}:${p.pj}`));
  const easy = world.rivals.length === 1 && world.rivals[0]?.name === "Wisp";
  for (const name of world.rivals.map((r) => r.name)) {
    const fleet = fleets.find((f) => f.owner === name && f.eta === 0);
    if (!fleet) continue;
    const home = world.planets.find((p) => p.owner === name);
    if (easy) {
      if (world.tick % 108 === 0) fleet.fighter += 1;
      if (world.tick % 216 === 0 && fleet.colony < 1) fleet.colony = 1;
      let goal: { x: number; y: number; ti: number; tj: number } | null = null;
      if (fleet.fighter > 14) {
        const you = world.planets.find((p) => p.owner === world.you);
        if (you) goal = { x: you.sx, y: you.sy, ti: you.sunId, tj: you.pj };
      } else if (fleet.colony > 0 && home) {
        let bestD = Infinity;
        for (const sun of SUNS) {
          const pj = sun.planets.findIndex((p) => p.hue === "habitat");
          if (pj < 0 || taken.has(`${sun.id}:${pj}`)) continue;
          const at = bodyAt(sun.id, pj);
          if (!at) continue;
          const d = (at.x - home.sx) ** 2 + (at.y - home.sy) ** 2;
          if (d < bestD) {
            bestD = d;
            goal = { x: at.x, y: at.y, ti: sun.id, tj: pj };
          }
        }
      }
      if (goal) {
        fleet.tx = goal.x;
        fleet.ty = goal.y;
        fleet.ti = goal.ti;
        fleet.tj = goal.tj;
        fleet.eta = 1;
        if (fleet.x === 0 && home) {
          fleet.x = home.sx;
          fleet.y = home.sy;
        }
      }
      continue;
    }
    if (fleet.colony < 1) fleet.colony = 1;
    fleet.fighter += 2;
    let goal: { x: number; y: number; ti: number; tj: number } | null = null;
    const foe = world.planets.find((p) => p.owner && p.owner !== name && p.owner !== (name === world.ally ? world.you : ""));
    if (foe && fleet.fighter > (easy ? 14 : 6)) goal = { x: foe.sx, y: foe.sy, ti: foe.sunId, tj: foe.pj };
    if (!goal) {
      const sun = SUNS[(world.tick + name.length * 13) % SUNS.length];
      const pj = Math.max(0, sun.planets.findIndex((p) => p.hue === "habitat"));
      if (!taken.has(`${sun.id}:${pj}`)) {
        const at = bodyAt(sun.id, pj);
        if (at) goal = { x: at.x, y: at.y, ti: sun.id, tj: pj };
      }
    }
    if (!goal && home) continue;
    if (goal) {
      fleet.tx = goal.x;
      fleet.ty = goal.y;
      fleet.ti = goal.ti;
      fleet.tj = goal.tj;
      fleet.eta = 1;
      if (fleet.x === 0 && home) {
        fleet.x = home.sx;
        fleet.y = home.sy;
      }
    }
  }
  return { ...world, fleets };
}

export function glide(world: World, _day: number, dt: number): World {
  if (dt <= 0) return world;
  const planets = world.planets.map((p) => {
    if (p.sunId < 0) return p;
    const at = bodyAt(p.sunId, p.pj);
    return at ? { ...p, sx: at.x, sy: at.y } : p;
  });
  let log = world.log;
  let seen = world.seen ?? [];
  let nextPlanets = planets;
  const fleets: Fleet[] = [];
  let changed = false;
  for (const raw of world.fleets) {
    let f = { ...raw, queue: raw.queue.slice() };
    if (f.ti >= 0) {
      const at = bodyAt(f.ti, f.tj);
      if (at) {
        f.tx = at.x;
        f.ty = at.y;
      }
    }
    const dx = f.tx - f.x;
    const dy = f.ty - f.y;
    const dist = Math.hypot(dx, dy);
    if (f.eta > 0 && dist > 12) {
      const pace = travelFactor(f.x, f.y, dx, dy);
      const stepN = Math.min(42 * dt * pace, dist);
      f = { ...f, x: f.x + (dx / dist) * stepN, y: f.y + (dy / dist) * stepN, eta: shownEta(dist, stepN, pace) };
      changed = true;
    } else if (f.eta > 0) {
      f = { ...f, x: f.tx, y: f.ty, eta: 0, holdI: f.ti, holdJ: f.tj };
      const spoiledWatch = f.owner === world.you && inCharge(f.x, f.y) && chargeSpoils(world.tick, f.id);
      if (f.owner === world.you && f.ti >= 0 && !seen.includes(String(f.ti)) && !spoiledWatch && !f.chartHold) {
        seen = [...seen, String(f.ti)];
        log = pushLog({ ...world, log }, `charted ${sunName(f.ti)}`);
      } else if (spoiledWatch && f.ti >= 0 && !seen.includes(String(f.ti))) {
        f = { ...f, chartHold: true };
        log = pushLog({ ...world, log }, `chart withheld at ${sunName(f.ti)}`);
      } else if (f.chartHold && f.owner === world.you && f.ti >= 0 && !seen.includes(String(f.ti)) && !inCharge(f.x, f.y)) {
        seen = [...seen, String(f.ti)];
        f = { ...f, chartHold: false };
        log = pushLog({ ...world, log }, `charted ${sunName(f.ti)}`);
      }
      const landed = land(f, nextPlanets, world);
      f = landed.fleet;
      nextPlanets = landed.planets;
      if (landed.note) log = pushLog({ ...world, log }, landed.note);
      if (f.owner === world.you && f.ti >= 0) {
        const at = bodyAt(f.ti, f.tj);
        const hurt = f.stance === "bomb" ? 14 : f.stance === "siege" ? 22 : f.stance === "destroy" ? 8 : f.stance === "breach" ? 6 : 0;
        if (hurt > 0) {
          nextPlanets = nextPlanets.map((p) => {
            if (p.sunId !== f.ti || p.pj !== f.tj) return p;
            return { ...p, life: Math.max(0, (p.life ?? lifeOf(p.hue, p.dim)) - hurt) };
          });
        }
        if (hurt > 0 || f.stance === "scan" || f.stance === "spy") {
          const row = nextPlanets.find((p) => p.sunId === f.ti && p.pj === f.tj);
          const life = row?.life ?? (at ? lifeOf(at.hue, at.size) : 0);
          if ((f.stance === "scan" || f.stance === "spy") && spoiledWatch) {
            f = { ...f, scanLeft: CHARGE_SCAN_TICKS };
            log = pushLog({ ...world, log }, `${f.stance} spoiled by charge`);
          } else {
            log = pushLog({ ...world, log }, `${f.stance} ${at?.name ?? "world"} life ${life}`);
          }
        }
      }
      if (f.stance === "Patrol" && f.homeI >= 0) {
        const backI = f.homeI;
        const backJ = f.homeJ;
        f = { ...f, homeI: f.ti, homeJ: f.tj, ti: backI, tj: backJ, eta: 1 };
      } else if (f.queue.length > 0) {
        const next = f.queue[0];
        f = { ...f, queue: f.queue.slice(1), ti: next.ti, tj: next.tj, eta: 1, stance: "Waypoint" };
      }
      changed = true;
    } else {
      if (f.holdI < 0) {
        const near = closestPlanets(f.x, f.y, 1)[0];
        if (near) f = { ...f, holdI: near.i, holdJ: near.j };
      }
      const sun = SUNS[f.holdI];
      const body = sun?.planets[f.holdJ];
      const parked = body ? planetXY(sun, body) : sun ? { x: sun.x, y: sun.y } : null;
      if (parked && sun) {
        const rad = (body ? bodyWorld(sun.scale, body.size) : gravOf(sun.scale).core * 0.45) * 2.6;
        const phase = f.phase + dt * 0.08;
        f = { ...f, phase, x: parked.x + Math.cos(phase) * rad, y: parked.y + Math.sin(phase) * rad * 0.72 };
        changed = true;
      }
      if (f.chartHold && f.owner === world.you && f.holdI >= 0 && !seen.includes(String(f.holdI)) && !(inCharge(f.x, f.y) && chargeSpoils(world.tick, f.id))) {
        seen = [...seen, String(f.holdI)];
        f = { ...f, chartHold: false };
        log = pushLog({ ...world, log }, `charted ${sunName(f.holdI)}`);
        changed = true;
      }
    }
    const marked = markWells(f, world, log);
    f = marked.fleet;
    log = marked.log;
    if (marked.lost) changed = true;
    if (f.scout + f.fighter + f.bomber + f.frigate + f.colony > 0) fleets.push(f);
  }
  const wellsSeen = chartWells({ ...world, fleets, seen });
  const wellsSame = wellsSeen.join(",") === (world.wellsSeen ?? []).join(",");
  if (!changed && nextPlanets === planets && seen === (world.seen ?? []) && wellsSame) return world;
  return { ...world, fleets, planets: nextPlanets, log, seen, wellsSeen };
}

export function chartWells(world: World) {
  const known = new Set(world.wellsSeen ?? []);
  const stars = new Set(world.seen ?? []);
  for (const p of world.planets) if (p.owner === world.you && p.sunId >= 0) stars.add(String(p.sunId));
  for (const well of WELLS) {
    if (known.has(well.id)) continue;
    const nearStar = [...stars].some((id) => {
      const sun = SUNS[Number(id)];
      return sun && Math.hypot(sun.x - well.x, sun.y - well.y) <= wellReach(well);
    });
    const wingThere = world.fleets.some((f) => f.owner === world.you && Math.hypot(f.x - well.x, f.y - well.y) <= wellReach(well));
    if (nearStar || wingThere) known.add(well.id);
  }
  return [...known].sort((a, b) => a - b);
}

function markWells(fleet: Fleet, world: World, log: string[]) {
  let f = fleet;
  let nextLog = log;
  const now = zoneKeys(f.x, f.y);
  const was = f.zones ?? [];
  if (f.owner === world.you) {
    for (const key of now) {
      if (was.includes(key)) continue;
      const [id, zone] = key.split(":");
      const well = wellById(Number(id));
      if (well) nextLog = pushLog({ ...world, log: nextLog }, `${f.name} entered ${zone} at ${well.place}`);
    }
    for (const key of was) {
      if (now.includes(key)) continue;
      const [id, zone] = key.split(":");
      const well = wellById(Number(id));
      if (well) nextLog = pushLog({ ...world, log: nextLog }, `${f.name} left ${zone} at ${well.place}`);
    }
  }
  f = { ...f, zones: now };
  const inside = zonesAt(f.x, f.y).filter((row) => row.zones.includes("horizon")).map((row) => row.well.id);
  // A missing horizonIn means spawn or load. Seed it and do not roll.
  if (!f.horizonIn) return { fleet: { ...f, horizonIn: inside }, log: nextLog, lost: false };
  const crossed = f.horizonIn;
  let lost = false;
  for (const id of inside) {
    if (crossed.includes(id)) continue;
    if (horizonLost(world.tick, f.id, id)) {
      f = loseOne(f);
      lost = true;
      if (f.owner === world.you) nextLog = pushLog({ ...world, log: nextLog }, `${f.name} lost a ship crossing the horizon`);
    } else if (f.owner === world.you) {
      nextLog = pushLog({ ...world, log: nextLog }, `${f.name} crossed the horizon and held`);
    }
  }
  f = { ...f, horizonIn: inside };
  return { fleet: f, log: nextLog, lost };
}

function loseOne(fleet: Fleet): Fleet {
  if (fleet.scout > 0) return { ...fleet, scout: fleet.scout - 1 };
  if (fleet.fighter > 0) return { ...fleet, fighter: fleet.fighter - 1 };
  if (fleet.bomber > 0) return { ...fleet, bomber: fleet.bomber - 1 };
  if (fleet.frigate > 0) return { ...fleet, frigate: fleet.frigate - 1 };
  if (fleet.colony > 0) return { ...fleet, colony: fleet.colony - 1 };
  return fleet;
}

function land(fleet: Fleet, planets: Planet[], world: World) {
  const hit = fleet.ti >= 0 ? planets.find((p) => p.sunId === fleet.ti && p.pj === fleet.tj) : planets.find((p) => Math.hypot(p.sx - fleet.x, p.sy - fleet.y) < 600);
  if (!hit) {
    if (fleet.colony < 1 || fleet.ti < 0) return { fleet, planets, note: "" };
    const at = bodyAt(fleet.ti, fleet.tj);
    if (!at) return { fleet, planets, note: "" };
    const row = blank(Math.max(0, ...planets.map((p) => p.id)) + 1, at.name, at.hue, fleet.owner, at.x, at.y, 2, "planet");
    row.sunId = fleet.ti;
    row.hostId = fleet.ti;
    row.pj = fleet.tj;
    row.kind = at.kind;
    row.yards = 1;
    return { fleet: { ...fleet, colony: fleet.colony - 1 }, planets: [...planets, row], note: `${fleet.owner} colonized ${at.name}` };
  }
  if (hit.owner === fleet.owner) return { fleet, planets, note: "" };
  const friendly = (fleet.owner === world.you && hit.owner === world.ally) || (hit.owner === world.you && fleet.owner === world.ally);
  if (friendly || !hit.owner) {
    if (!hit.owner && fleet.colony > 0) {
      const planets2 = planets.map((p) => (p.id === hit.id ? { ...p, owner: fleet.owner } : p));
      return { fleet: { ...fleet, colony: fleet.colony - 1 }, planets: planets2, note: `${fleet.owner} colonized ${hit.name}` };
    }
    return { fleet, planets, note: "" };
  }
  const def = hit.ground * 3 + hit.troops + hit.spaceDef * 4 + 10;
  if (power(fleet) > def) {
    const planets2 = planets.map((p) => (p.id === hit.id ? { ...p, owner: fleet.owner, loyalty: 30 } : p));
    return {
      fleet: { ...fleet, fighter: Math.floor(fleet.fighter * 0.65), bomber: Math.floor(fleet.bomber * 0.7), scout: Math.floor(fleet.scout * 0.8) },
      planets: planets2,
      note: `${fleet.owner} took ${hit.name}`,
    };
  }
  return { fleet: { ...fleet, fighter: 0, bomber: 0, frigate: 0, scout: Math.min(1, fleet.scout) }, planets, note: `${hit.name} held` };
}

type Eye = { id: number; x: number; y: number };

export function watchEyes(world: World): Eye[] {
  const wings = world.fleets.filter((f) => f.owner === world.you).map((f) => ({ id: f.id, x: f.x, y: f.y }));
  const worlds = world.planets.filter((p) => p.owner === world.you).map((p) => ({ id: 1000 + p.id, x: p.sx, y: p.sy }));
  return [...wings, ...worlds];
}

export function eyeSpoiled(world: World, eye: Eye) {
  return inCharge(eye.x, eye.y) && chargeSpoils(world.tick, eye.id);
}

export function clearEyes(world: World) {
  return watchEyes(world).filter((eye) => !eyeSpoiled(world, eye));
}

export function sight(world: World) {
  const ids = new Set(world.seen ?? []);
  for (const p of world.planets) {
    if (p.owner === world.you && p.sunId >= 0) ids.add(String(p.sunId));
  }
  const eyes = watchEyes(world);
  if (!eyes.length || clearEyes(world).length) return [...ids];
  const kept = new Set<string>();
  for (const p of world.planets) {
    if (p.owner === world.you && p.sunId >= 0) kept.add(String(p.sunId));
  }
  return [...kept];
}

export function wingHidden(world: World, fleet: { owner: string; x: number; y: number }) {
  if (fleet.owner === world.you) return false;
  const eyes = clearEyes(world);
  if (!eyes.length) return true;
  return eyes.every((eye) => hiddenFrom(eye.x, eye.y, fleet.x, fleet.y));
}

export function holeAt(x: number, y: number, reach: number) {
  let best: { id: number; d: number } | null = null;
  for (const well of WELLS) {
    const d = Math.hypot(well.x - x, well.y - y);
    if (d <= reach && (!best || d < best.d)) best = { id: well.id, d };
  }
  return best ? wellById(best.id) : null;
}

export { inHorizon, wellById, wellLook, zonesAt };

export function chartedWorlds(world: World) {
  const open = new Set(sight(world));
  const rows: { i: number; j: number; name: string; kind: string; owner: string }[] = [];
  for (const id of open) {
    const sun = SUNS[Number(id)];
    if (!sun) continue;
    sun.planets.forEach((p, j) => {
      const held = world.planets.find((row) => row.sunId === sun.id && row.pj === j && row.body === "planet");
      if (held?.owner === world.you) return;
      rows.push({ i: sun.id, j, name: p.name, kind: p.kind, owner: held?.owner ?? "" });
    });
  }
  return rows;
}

export function scoutDark(world: World, fleetId: number) {
  const deny = (reason: string) => ({ world: { ...world, log: pushLog(world, reason) }, ok: false });
  const fleet = world.fleets.find((f) => f.id === fleetId);
  if (!fleet || fleet.owner !== world.you) return deny("no ship");
  const open = new Set(sight(world));
  let best: { i: number; j: number; d: number } | null = null;
  for (const sun of SUNS) {
    if (open.has(String(sun.id)) || !sun.planets.length) continue;
    const j = Math.max(0, sun.planets.findIndex((p) => p.hue === "habitat"));
    const at = planetXY(sun, sun.planets[j]);
    const d = (at.x - fleet.x) ** 2 + (at.y - fleet.y) ** 2;
    if (!best || d < best.d) best = { i: sun.id, j, d };
  }
  if (!best) return deny("the map is charted");
  const sent = sendFleet(world, fleetId, 0, 0, best.i, best.j);
  if (!sent.ok) return sent;
  return { ok: true, world: { ...sent.world, log: pushLog(world, "scout the dark") } };
}

export function sendFleet(world: World, fleetId: number, _gx: number, _gy: number, ti = -1, tj = -1): { world: World; ok: boolean } {
  const deny = (reason: string) => ({ world: { ...world, log: pushLog(world, reason) }, ok: false });
  const fleet = world.fleets.find((f) => f.id === fleetId);
  if (!fleet) return deny("no ship");
  if (fleet.owner !== world.you) return deny("not your ship");
  if (fleet.scout + fleet.fighter + fleet.bomber + fleet.frigate + fleet.colony < 1) return deny("empty wing");
  if (ti < 0 || tj < 0) return deny("no planet");
  const at = bodyAt(ti, tj);
  if (!at || at.kind === "star" || !Number.isFinite(at.x) || !Number.isFinite(at.y)) return deny("no planet");
  if (fleet.ti === ti && fleet.tj === tj && fleet.eta > 0) return deny("already ordered");
  if (fleet.eta === 0 && Math.hypot(at.x - fleet.x, at.y - fleet.y) < 480) return deny("already there");
  const warned = pathHitsHorizon(fleet.x, fleet.y, at.x, at.y) || inHorizon(at.x, at.y) || inHorizon(fleet.x, fleet.y);
  const ordered = pushLog(world, `order ${at.name}`);
  return {
    ok: true,
    world: {
      ...world,
      fleets: world.fleets.map((f) => (f.id === fleet.id ? { ...f, tx: at.x, ty: at.y, ti, tj, eta: 1 } : f)),
      log: warned ? pushLog({ ...world, log: ordered }, "horizon warning: this course crosses a horizon zone") : ordered,
    },
  };
}

export function commandFleet(
  world: World,
  fleetId: number,
  command: "move" | "patrol" | "waypoint" | "stop" | "file" | "pack",
  ti = -1,
  tj = -1,
): { world: World; ok: boolean } {
  const deny = (reason: string) => ({ world: { ...world, log: pushLog(world, reason) }, ok: false });
  const fleet = world.fleets.find((f) => f.id === fleetId);
  if (!fleet) return deny("no ship");
  if (fleet.owner !== world.you) return deny("not your ship");
  const patch = (next: Fleet, note: string) => ({
    ok: true,
    world: {
      ...world,
      fleets: world.fleets.map((f) => (f.id === fleet.id ? next : f)),
      log: pushLog(world, note),
    },
  });
  if (command === "stop") {
    return patch({ ...fleet, tx: fleet.x, ty: fleet.y, eta: 0, ti: -1, tj: -1, stance: "Normal", queue: [], homeI: -1, homeJ: -1 }, "stop");
  }
  if (command === "file" || command === "pack") return patch({ ...fleet, form: command }, command);
  if (ti < 0 || tj < 0) return deny("no planet");
  const at = bodyAt(ti, tj);
  if (!at || at.kind === "star" || !Number.isFinite(at.x) || !Number.isFinite(at.y)) return deny("no planet");
  if (command === "move") {
    const sent = sendFleet(world, fleetId, at.x, at.y, ti, tj);
    if (!sent.ok) return sent;
    return {
      ok: true,
      world: {
        ...sent.world,
        fleets: sent.world.fleets.map((f) => (f.id === fleet.id ? { ...f, stance: "Move", queue: [], homeI: -1, homeJ: -1 } : f)),
      },
    };
  }
  if (command === "patrol") {
    if (fleet.eta === 0 && Math.hypot(at.x - fleet.x, at.y - fleet.y) < 480) return deny("already there");
    let homeI = fleet.ti;
    let homeJ = fleet.tj;
    if (homeI < 0) {
      const near = closestPlanets(fleet.x, fleet.y, 1)[0];
      if (!near) return deny("no planet");
      homeI = near.i;
      homeJ = near.j;
    }
    if (homeI === ti && homeJ === tj) return deny("already there");
    const next = patch({ ...fleet, tx: at.x, ty: at.y, ti, tj, eta: 1, stance: "Patrol", homeI, homeJ, queue: [] }, `patrol ${at.name}`);
    return warnCourse(next, fleet, at.x, at.y);
  }
  if (fleet.eta === 0) return warnCourse(patch({ ...fleet, tx: at.x, ty: at.y, ti, tj, eta: 1, stance: "Waypoint" }, `waypoint ${at.name}`), fleet, at.x, at.y);
  return warnCourse(patch({ ...fleet, stance: "Waypoint", queue: [...fleet.queue, { ti, tj }] }, `waypoint ${at.name}`), fleet, at.x, at.y);
}

function warnCourse(result: { world: World; ok: boolean }, fleet: Fleet, x: number, y: number) {
  if (!result.ok) return result;
  if (!pathHitsHorizon(fleet.x, fleet.y, x, y) && !inHorizon(x, y) && !inHorizon(fleet.x, fleet.y)) return result;
  return { ok: true, world: { ...result.world, log: pushLog(result.world, "horizon warning: this course crosses a horizon zone") } };
}

export function raze(world: World, planetId: number, what: "mines" | "labs" | "yards" | "ground"): World {
  const planet = world.planets.find((p) => p.id === planetId);
  if (!planet || planet.owner !== world.you || planet[what] < 1) return world;
  const cost = { mines: 500, labs: 800, yards: 1500, ground: 400 }[what];
  const purse = what === "labs" ? "crystals" : "minerals";
  return {
    ...world,
    [purse]: world[purse] + Math.floor(cost / 2),
    planets: world.planets.map((p) => (p.id === planetId ? { ...p, [what]: p[what] - 1 } : p)),
    log: pushLog(world, `removed ${what}`),
  };
}

export function scrap(world: World, hull: "scout" | "fighter" | "bomber" | "frigate" | "colony"): World {
  const fleet = world.fleets.find((f) => f.owner === world.you && f[hull] > 0);
  if (!fleet) return world;
  const cost = { scout: 200, fighter: 400, bomber: 700, frigate: 1200, colony: 900 }[hull];
  return {
    ...world,
    minerals: world.minerals + Math.floor(cost / 2),
    fleets: world.fleets.map((f) => (f.id === fleet.id ? { ...f, [hull]: f[hull] - 1 } : f)),
    log: pushLog(world, `scrapped ${hull}`),
  };
}

export function forget(world: World, line: string): World {
  const level = world.tech[line] ?? 0;
  if (level < 1) return world;
  const refund = Math.floor((300 + (level - 1) * 220) / 2);
  return {
    ...world,
    credits: world.credits + refund,
    research: Math.max(0, world.research - 1),
    tech: { ...world.tech, [line]: level - 1 },
    log: pushLog(world, `dropped ${line}`),
  };
}

export function build(world: World, planetId: number, what: "mines" | "labs" | "yards" | "ground"): World {
  const cost = { mines: 500, labs: 800, yards: 1500, ground: 400 }[what];
  const purse = what === "labs" ? "crystals" : "minerals";
  if (world[purse] < cost) return world;
  return {
    ...world,
    [purse]: world[purse] - cost,
    planets: world.planets.map((p) => (p.id === planetId && p.owner === world.you ? { ...p, [what]: p[what] + 1 } : p)),
    log: pushLog(world, `built ${what}`),
  };
}

export function layKeel(world: World, planetId: number, hull: "scout" | "fighter" | "bomber" | "frigate" | "colony"): World {
  const cost = { scout: 200, fighter: 400, bomber: 700, frigate: 1200, colony: 900 }[hull];
  if (world.minerals < cost) return world;
  const planet = world.planets.find((p) => p.id === planetId);
  if (!planet || planet.yards < 1 || planet.owner !== world.you) return world;
  let fleet = world.fleets.find((f) => f.owner === world.you);
  let fleets = world.fleets;
  if (!fleet) {
    fleet = wingOf("You", planet.sx, planet.sy, Math.max(0, ...world.fleets.map((f) => f.id)) + 1, 0, 0, planet.sunId, planet.pj);
    fleets = [...fleets, fleet];
  }
  fleets = fleets.map((f) => (f.id === fleet!.id ? { ...f, [hull]: f[hull] + 1 } : f));
  return { ...world, minerals: world.minerals - cost, fleets, log: pushLog(world, `keel ${hull}`) };
}

export function study(world: World, line: string): World {
  const level = world.tech[line] ?? 0;
  const cost = 300 + level * 220;
  if (world.credits < cost) return world;
  return {
    ...world,
    credits: world.credits - cost,
    research: world.research + 1,
    tech: { ...world.tech, [line]: level + 1 },
    log: pushLog(world, `${line} ${level + 1}`),
  };
}

export function trade(world: World): World {
  if (world.minerals < 500) return world;
  return { ...world, minerals: world.minerals - 500, crystals: world.crystals + 200 };
}

export function setWar(world: World, name: string): World {
  const on = world.war.includes(name);
  const war = on ? world.war.filter((n) => n !== name) : [...world.war, name];
  return { ...world, war, ally: world.ally === name ? "" : world.ally, log: pushLog(world, on ? `peace ${name}` : `war ${name}`) };
}

export function setAlly(world: World, name: string): World {
  if (world.war.includes(name)) return world;
  const ally = world.ally === name ? "" : name;
  return { ...world, ally, log: pushLog(world, ally ? `allied ${name}` : `left ${name}`) };
}

export function spy(world: World, planetId: number): World {
  if ((world.tech.Spying ?? 0) < 1 || world.crystals < 80) return world;
  const planet = world.planets.find((p) => p.id === planetId);
  if (!planet) return world;
  return { ...world, crystals: world.crystals - 80, log: pushLog(world, `spy ${planet.name} mines ${planet.mines}`) };
}

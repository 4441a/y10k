// Proposed defaults for the four black-hole wells.
// Source: docs/cosmos/ASTROPHYSICS.md sections 5 and 11, on PR #12, not yet on main.
// Section 11 is unanswered. Every number here is a proposed default and can be tuned in this file.
// Sensing stays Technical. The Listening Array stays Linguistics. Server-side fog comes later.

export type WellKind = "schwarzschild" | "kerr" | "reissnerNordstrom" | "kerrNewman";
export type WellPlace = "centre" | "east" | "north-west" | "south";
export type ZoneName = "horizon" | "hide" | "slow" | "drag" | "charge";

export type WellRadii = {
  hide: number;
  slow: number;
  horizon: number;
  drag: number;
  charge: number;
};

export type WellSite = {
  id: number;
  place: WellPlace;
  kind: WellKind;
  x: number;
  y: number;
  // Existing field mass. The pull on stars stays as it is on main.
  mass: number;
  phase: number;
  radii: WellRadii;
  // Real minutes for one ship tick inside the slow band. 60 is the ordinary hour.
  slowMinutes: number;
};

// +1 means the spin carries a wing toward increasing atan2(y - hole.y, x - hole.x).
// Proposed default: every spinning well turns the same way.
export const SPIN_SIGN = 1;

// Proposed default: with the spin, travel time is one fifth shorter.
// Against the spin, travel time is one fifth longer. These are time factors, not speed factors.
// Speed is the reciprocal, so a fifth less time means speed 1 / 0.8.
export const SPIN_TIME_WITH = 0.8;
export const SPIN_TIME_AGAINST = 1.2;

// Quarter-course condition: the spin applies when at least this share of the motion is tangential.
export const SPIN_CROSSING = 0.25;

// Tick compression for each player is still open. The slow band changes flight and the shown ETA only.
// The match tick itself is not slowed here.

// Proposed default from the horizon trait: 2% loss on the tick the wing crosses the zone.
export const HORIZON_LOSS = 0.02;

// Proposed default: inside a charge band, a watch fails half the time.
export const CHARGE_FAIL = 0.5;

// Proposed default: a spoiled scan needs one more tick, which is twice a one-tick scan.
export const CHARGE_SCAN_TICKS = 2;

// The drawn disc is not a map radius. Proposed default: the horizon ring is the body that blocks sight.
export const SIGHT_CORE = "horizon" as const;

export const WELL_KIND_LABEL: Record<WellKind, string> = {
  schwarzschild: "Schwarzschild",
  kerr: "Kerr",
  reissnerNordstrom: "Reissner–Nordström",
  kerrNewman: "Kerr–Newman",
};

// Live hole positions on main, in the same order as the field.
// Map +x is east. Map +y is drawn downward, and the design calls +y north.
export const WELLS: WellSite[] = [
  {
    id: 0,
    place: "centre",
    kind: "kerrNewman",
    x: 0,
    y: 0,
    mass: 1,
    phase: 0,
    radii: { hide: 8000, slow: 10000, horizon: 1600, drag: 11000, charge: 10000 },
    slowMinutes: 120,
  },
  {
    id: 1,
    place: "east",
    kind: "kerr",
    x: 26000,
    y: 9000,
    mass: 0.42,
    phase: (Math.PI * 2) / 3,
    radii: { hide: 6500, slow: 8000, horizon: 1100, drag: 9000, charge: 0 },
    slowMinutes: 90,
  },
  {
    id: 2,
    place: "north-west",
    kind: "schwarzschild",
    x: -18000,
    y: 30000,
    mass: 0.32,
    phase: (Math.PI * 4) / 3,
    radii: { hide: 5000, slow: 7000, horizon: 900, drag: 0, charge: 0 },
    slowMinutes: 90,
  },
  {
    id: 3,
    place: "south",
    kind: "reissnerNordstrom",
    x: 7000,
    y: -32000,
    mass: 0.28,
    phase: Math.PI / 5,
    radii: { hide: 5500, slow: 7000, horizon: 1000, drag: 0, charge: 8000 },
    slowMinutes: 90,
  },
];

export function wellById(id: number) {
  return WELLS.find((well) => well.id === id) ?? null;
}

export function spins(well: WellSite) {
  return well.kind === "kerr" || well.kind === "kerrNewman";
}

export function charged(well: WellSite) {
  return well.kind === "reissnerNordstrom" || well.kind === "kerrNewman";
}

export function distTo(well: WellSite, x: number, y: number) {
  return Math.hypot(x - well.x, y - well.y);
}

export function zonesAt(x: number, y: number): { well: WellSite; zones: ZoneName[] }[] {
  const found: { well: WellSite; zones: ZoneName[] }[] = [];
  for (const well of WELLS) {
    const d = distTo(well, x, y);
    const zones: ZoneName[] = [];
    if (d <= well.radii.horizon) zones.push("horizon");
    if (d <= well.radii.hide) zones.push("hide");
    if (d <= well.radii.slow) zones.push("slow");
    if (well.radii.drag > 0 && d <= well.radii.drag) zones.push("drag");
    if (well.radii.charge > 0 && d <= well.radii.charge) zones.push("charge");
    if (zones.length) found.push({ well, zones });
  }
  return found;
}

export function zoneKeys(x: number, y: number) {
  return zonesAt(x, y).flatMap(({ well, zones }) => zones.map((zone) => `${well.id}:${zone}`));
}

// Fewer ship ticks: 60/90 inside the ordinary slow band, 60/120 at the centre.
export function slowFactor(x: number, y: number) {
  let factor = 1;
  for (const well of WELLS) {
    if (distTo(well, x, y) <= well.radii.slow) factor = Math.min(factor, 60 / well.slowMinutes);
  }
  return factor;
}

export function inCharge(x: number, y: number) {
  return WELLS.some((well) => well.radii.charge > 0 && distTo(well, x, y) <= well.radii.charge);
}

export function inHorizon(x: number, y: number) {
  return WELLS.some((well) => distTo(well, x, y) <= well.radii.horizon);
}

function segmentHits(ax: number, ay: number, bx: number, by: number, cx: number, cy: number, r: number) {
  const dx = bx - ax;
  const dy = by - ay;
  const len2 = dx * dx + dy * dy;
  if (len2 < 1) return Math.hypot(ax - cx, ay - cy) <= r;
  let t = ((cx - ax) * dx + (cy - ay) * dy) / len2;
  t = Math.max(0, Math.min(1, t));
  const px = ax + dx * t;
  const py = ay + dy * t;
  return Math.hypot(px - cx, py - cy) <= r;
}

// Hidden only inside the limited hiding radius, and only while the hole blocks this observer's line.
// An observer inside the horizon does not see through the hole.
export function hiddenFrom(ox: number, oy: number, tx: number, ty: number) {
  for (const well of WELLS) {
    if (distTo(well, tx, ty) > well.radii.hide) continue;
    if (segmentHits(ox, oy, tx, ty, well.x, well.y, well.radii.horizon)) return true;
  }
  return false;
}

export function hiddenFromAny(observers: { x: number; y: number }[], tx: number, ty: number) {
  if (!observers.length) return false;
  return observers.every((eye) => hiddenFrom(eye.x, eye.y, tx, ty));
}

// Crossing course: positive means with the spin.
export function spinSide(well: WellSite, x: number, y: number, dx: number, dy: number) {
  const rx = x - well.x;
  const ry = y - well.y;
  const rad = Math.hypot(rx, ry) || 1;
  const speed = Math.hypot(dx, dy) || 1;
  const tangent = (-ry / rad) * dx + (rx / rad) * dy;
  if (Math.abs(tangent) / speed < SPIN_CROSSING) return 0;
  return Math.sign(tangent) * SPIN_SIGN;
}

export function spinFactor(x: number, y: number, dx: number, dy: number) {
  let factor = 1;
  for (const well of WELLS) {
    if (!spins(well) || distTo(well, x, y) > well.radii.drag) continue;
    const side = spinSide(well, x, y, dx, dy);
    if (side > 0) factor *= 1 / SPIN_TIME_WITH;
    if (side < 0) factor *= 1 / SPIN_TIME_AGAINST;
  }
  return factor;
}

export function travelFactor(x: number, y: number, dx: number, dy: number) {
  return slowFactor(x, y) * spinFactor(x, y, dx, dy);
}

// Shown ETA uses the same pace as flight, so a slow band or a spin crossing changes the number.
export function shownEta(dist: number, stepN: number, pace: number) {
  const left = Math.max(0, dist - stepN);
  const rate = 40 * Math.max(pace, 0.05);
  return Math.max(1, Math.ceil(left / rate));
}

export function wellReach(well: WellSite) {
  return Math.max(well.radii.hide, well.radii.slow, well.radii.drag, well.radii.charge, well.radii.horizon);
}

// Stable 0..1 roll. Same tick, wing, and well always give the same result.
export function unitRoll(tick: number, salt: number) {
  let n = Math.imul(tick + 17, 374761393) ^ Math.imul(salt + 29, 668265263);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

export function horizonLost(tick: number, fleetId: number, wellId: number) {
  return unitRoll(tick, fleetId * 16 + wellId) < HORIZON_LOSS;
}

export function chargeSpoils(tick: number, salt: number) {
  return unitRoll(tick, salt) < CHARGE_FAIL;
}

export function pathHitsHorizon(ax: number, ay: number, bx: number, by: number) {
  return WELLS.some((well) => segmentHits(ax, ay, bx, by, well.x, well.y, well.radii.horizon));
}

export function wellLook(well: WellSite) {
  const bits = [
    WELL_KIND_LABEL[well.kind],
    well.place.toUpperCase(),
    `HIDE ${well.radii.hide}`,
    `SLOW ${well.radii.slow}`,
    `HORIZON ${well.radii.horizon}`,
  ];
  if (well.radii.drag) bits.push(`DRAG ${well.radii.drag}`);
  if (well.radii.charge) bits.push(`CHARGE ${well.radii.charge}`);
  bits.push(`TICK ${well.slowMinutes} MIN`);
  return bits.join(" · ");
}

import assert from "node:assert/strict";
import test from "node:test";
import {
  CHARGE_FAIL,
  HORIZON_LOSS,
  SPIN_CROSSING,
  WELLS,
  chargeSpoils,
  hiddenFrom,
  horizonLost,
  shownEta,
  slowFactor,
  spinFactor,
  spinSide,
  travelFactor,
  wellById,
  zonesAt,
} from "./wells.ts";
import { bodyAt, chartWells, commandFleet, glide, makeWorld, sight, wingHidden } from "./galaxy.ts";

test("the four live wells keep the proposed types", () => {
  assert.equal(wellById(0)?.kind, "kerrNewman");
  assert.equal(wellById(1)?.kind, "kerr");
  assert.equal(wellById(2)?.kind, "schwarzschild");
  assert.equal(wellById(3)?.kind, "reissnerNordstrom");
  assert.equal(WELLS.length, 4);
});

test("a wing behind a hole is hidden only inside the hiding radius", () => {
  const hole = wellById(2)!;
  const observer = { x: hole.x - hole.radii.hide - 400, y: hole.y };
  const behind = { x: hole.x + 200, y: hole.y };
  const outside = { x: hole.x + hole.radii.hide + 200, y: hole.y };
  const beside = { x: hole.x, y: hole.y + hole.radii.hide - 200 };
  assert.equal(hiddenFrom(observer.x, observer.y, behind.x, behind.y), true);
  assert.equal(hiddenFrom(observer.x, observer.y, outside.x, outside.y), false);
  assert.equal(hiddenFrom(observer.x, observer.y, beside.x, beside.y), false);
  const inside = { x: hole.x + 40, y: hole.y };
  assert.equal(hiddenFrom(inside.x, inside.y, behind.x, behind.y), true);
});

test("the slow band uses fewer ticks, and the centre is slower still", () => {
  const plain = wellById(2)!;
  const centre = wellById(0)!;
  assert.equal(slowFactor(plain.x + plain.radii.slow - 10, plain.y), 60 / 90);
  assert.equal(slowFactor(plain.x + plain.radii.slow + 10, plain.y), 1);
  assert.equal(slowFactor(centre.x, centre.y + 100), 60 / 120);
});

test("the horizon roll uses the proposed 2 percent", () => {
  assert.equal(HORIZON_LOSS, 0.02);
  let lost = 0;
  const n = 4000;
  for (let tick = 0; tick < n; tick += 1) if (horizonLost(tick, 1, 2)) lost += 1;
  assert.ok(lost > 40 && lost < 140, `lost ${lost}`);
  assert.equal(horizonLost(3, 1, 2), horizonLost(3, 1, 2));
});

test("spin makes a crossing faster with the spin and slower against it", () => {
  const east = wellById(1)!;
  const x = east.x + 2000;
  const y = east.y;
  // At the east of the hole, increasing angle moves toward +y. Spin sign is +1.
  const withSpin = spinFactor(x, y, 0, 10);
  const against = spinFactor(x, y, 0, -10);
  const radial = spinFactor(x, y, 10, 0);
  assert.equal(withSpin, 1 / 0.8);
  assert.equal(against, 1 / 1.2);
  assert.equal(radial, 1);
  assert.equal(spinFactor(wellById(2)!.x + 1000, wellById(2)!.y, 0, 10), 1);
  assert.ok(travelFactor(east.x + 2000, east.y, 0, 10) > travelFactor(east.x + 2000, east.y, 0, -10));
});

test("the shown ETA grows when the slow band cuts the pace", () => {
  const open = shownEta(400, 40, 1);
  const slow = shownEta(400, 40 * (60 / 90), 60 / 90);
  assert.ok(slow > open, `${slow} vs ${open}`);
});

test("spin changes travel time by a fifth, and the quarter-course threshold is in the config", () => {
  assert.equal(SPIN_CROSSING, 0.25);
  const east = wellById(1)!;
  const x = east.x + 2000;
  const y = east.y;
  assert.equal(spinSide(east, x, y, 0, 10), 1);
  assert.ok(Math.abs(spinFactor(x, y, 0, 10) * 0.8 - 1) < 1e-9);
  assert.ok(Math.abs(spinFactor(x, y, 0, -10) * 1.2 - 1) < 1e-9);
});

test("a charge spoil is judged for one observer, and a clear observer keeps the map", () => {
  const world = makeWorld("Milky Way");
  const south = wellById(3)!;
  const wing = world.fleets.find((f) => f.owner === "You")!;
  const home = world.planets.find((p) => p.owner === "You")!;
  let tick = 0;
  while (tick < 80 && !(chargeSpoils(tick, wing.id) && chargeSpoils(tick, 1000 + home.id))) tick += 1;
  const spoiled = {
    ...world,
    tick,
    seen: [...world.seen, "3"],
    fleets: world.fleets.map((f) => (f.id === wing.id ? { ...f, x: south.x, y: south.y } : f)),
    planets: world.planets.map((p) => (p.id === home.id ? { ...p, sx: south.x, sy: south.y } : p)),
  };
  assert.ok(sight(spoiled).includes(String(home.sunId)));
  assert.equal(sight(spoiled).includes("3"), false);
  const both = {
    ...spoiled,
    fleets: [...spoiled.fleets, { ...wing, id: 99, x: home.sx, y: home.sy }],
  };
  assert.equal(sight(both).includes("3"), true);
});

test("a foreign wing is hidden from a blocked observer and seen by a clear one", () => {
  const world = makeWorld("Milky Way");
  const hole = wellById(2)!;
  const target = { owner: "Wisp", x: hole.x + hole.radii.horizon + 80, y: hole.y };
  const blocked = {
    ...world,
    fleets: world.fleets.map((f) => (f.owner === "You" ? { ...f, x: hole.x - hole.radii.hide - 400, y: hole.y } : f)),
    planets: world.planets.map((p) => (p.owner === "You" ? { ...p, sx: hole.x - hole.radii.hide - 400, sy: hole.y } : p)),
  };
  assert.equal(wingHidden(blocked, target), true);
  const clear = {
    ...blocked,
    fleets: blocked.fleets.map((f) => (f.owner === "You" ? { ...f, x: hole.x + hole.radii.hide - 200, y: hole.y } : f)),
    planets: blocked.planets.map((p) => (p.owner === "You" ? { ...p, sx: hole.x + hole.radii.hide - 200, sy: hole.y } : p)),
  };
  assert.equal(wingHidden(clear, target), false);
});

test("a well stays off the chart until a known star or wing is near it", () => {
  const world = makeWorld("Milky Way");
  assert.equal(chartWells(world).includes(0), false);
  const hole = wellById(0)!;
  const near = {
    ...world,
    fleets: world.fleets.map((f) => (f.owner === "You" ? { ...f, x: hole.x + 100, y: hole.y } : f)),
  };
  assert.equal(chartWells(near).includes(0), true);
});

test("patrol and waypoint warn when the course crosses a horizon", () => {
  const world = makeWorld("Milky Way");
  const wing = world.fleets.find((f) => f.owner === "You")!;
  const hole = wellById(0)!;
  const placed = {
    ...world,
    fleets: world.fleets.map((f) => (f.id === wing.id ? { ...f, x: hole.x - 4000, y: hole.y, holdI: wing.holdI, ti: wing.holdI, tj: wing.holdJ } : f)),
  };
  const patrol = commandFleet(placed, wing.id, "patrol", 169, 0);
  const waypoint = commandFleet(placed, wing.id, "waypoint", 169, 0);
  assert.equal(patrol.ok, true);
  assert.equal(waypoint.ok, true);
  assert.match(patrol.world.log[0] ?? "", /horizon warning/);
  assert.match(waypoint.world.log[0] ?? "", /horizon warning/);
});

test("a wing that loads inside the horizon does not roll until it leaves and crosses again", () => {
  const world = makeWorld("Milky Way");
  const hole = wellById(2)!;
  const loaded = {
    ...world,
    fleets: world.fleets.map((f) => (f.owner === "You" ? { ...f, x: hole.x, y: hole.y, tx: hole.x, ty: hole.y, ti: -1, tj: -1, eta: 1, horizonIn: undefined } : f)),
  };
  const seeded = glide(loaded, 0, 0.016);
  const wing = seeded.fleets.find((f) => f.owner === "You")!;
  assert.deepEqual(wing.horizonIn, [2]);
  assert.equal(seeded.log.some((line) => line.includes("lost a ship") || line.includes("crossed the horizon")), false);
});

test("a spoiled arrival does not chart, and a colony can still land", () => {
  const world = makeWorld("Milky Way");
  const wing = world.fleets.find((f) => f.owner === "You")!;
  let tick = 0;
  while (!chargeSpoils(tick, wing.id) && tick < 40) tick += 1;
  const at = bodyAt(409, 0)!;
  const arriving = {
    ...world,
    tick,
    fleets: world.fleets.map((f) => (f.id === wing.id ? { ...f, x: at.x, y: at.y, tx: at.x, ty: at.y, ti: 409, tj: 0, eta: 1, colony: 1 } : f)),
  };
  const next = glide(arriving, 0, 0.016);
  assert.equal(next.seen.includes("409"), false);
  assert.ok(next.log.some((line) => line.includes("chart withheld")));
  assert.ok(next.log.some((line) => line.includes("colonized")));
});

test("a charge band spoils about half of the watches", () => {
  assert.equal(CHARGE_FAIL, 0.5);
  const south = wellById(3)!;
  assert.ok(zonesAt(south.x, south.y).some((row) => row.zones.includes("charge")));
  assert.equal(zonesAt(wellById(1)!.x, wellById(1)!.y).some((row) => row.zones.includes("charge")), false);
  let spoiled = 0;
  const n = 400;
  for (let tick = 0; tick < n; tick += 1) if (chargeSpoils(tick, 7)) spoiled += 1;
  assert.ok(spoiled > 140 && spoiled < 260, `spoiled ${spoiled}`);
});

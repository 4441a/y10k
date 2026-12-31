import assert from "node:assert/strict";
import test from "node:test";
import {
  CHARGE_FAIL,
  HORIZON_LOSS,
  WELLS,
  chargeSpoils,
  hiddenFrom,
  horizonLost,
  slowFactor,
  spinFactor,
  travelFactor,
  wellById,
  zonesAt,
} from "./wells.ts";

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
  assert.equal(withSpin, 1.2);
  assert.equal(against, 0.8);
  assert.equal(radial, 1);
  assert.equal(spinFactor(wellById(2)!.x + 1000, wellById(2)!.y, 0, 10), 1);
  assert.ok(travelFactor(east.x + 2000, east.y, 0, 10) > travelFactor(east.x + 2000, east.y, 0, -10));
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

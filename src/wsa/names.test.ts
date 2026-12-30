// Grok: checks Acroxdzqtaz PR #2. Planet names stay caps. Ship codes stay lowercase mirrored pairs.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import test from "node:test";
import { makeWorld, shipCode, shipPlate, SHIP_CODE } from "./galaxy.ts";
import { sha256Hex } from "./sha256.ts";

test("sha256Hex matches Node crypto for player names", () => {
  for (const name of ["You", "Wisp", "Red", "Green", "Blue", ""]) {
    assert.equal(sha256Hex(name), createHash("sha256").update(name).digest("hex"));
  }
});

test("planet names are stored in all caps", () => {
  const world = makeWorld("Milky Way");
  assert.ok(world.planets.length > 0);
  for (const planet of world.planets) {
    assert.equal(planet.name, planet.name.toUpperCase());
    assert.match(planet.name, /^[A-Z]+$/);
  }
});

test("ship codes are lowercase mirrored SHA-256 pairs", () => {
  const world = makeWorld("Milky Way");
  const colony = world.fleets.find((f) => f.owner === "You");
  assert.ok(colony);
  const plate = shipPlate(colony);
  const h = sha256Hex("You");
  assert.equal(plate.code, `${h[0]}100${h[63]}30`);
  assert.equal(plate.code, plate.code.toLowerCase());
  assert.match(plate.code, /^[0-9a-f]100[0-9a-f]30$/);

  for (const [kind, spec] of Object.entries(SHIP_CODE)) {
    const code = shipCode("You", kind);
    assert.equal(code, `${h[spec.k]}${spec.mid}${h[63 - spec.k]}${spec.tail}`);
    assert.equal(code, code.toLowerCase());
  }
});

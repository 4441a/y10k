import assert from "node:assert/strict";
import test from "node:test";
import { CODEX } from "./codex.ts";
import {
  canFit,
  DEFAULT_EMISSION,
  emissionOf,
  HULL_KINDS,
  hullEmission,
  OCHRE_SLOTS,
  scrambleLayersOf,
  wingEmission,
} from "./emission.ts";

test("profiles exist for all eleven hulls", () => {
  assert.equal(HULL_KINDS.length, 11);
  for (const kind of HULL_KINDS) {
    const profile = hullEmission(kind);
    assert.deepEqual(Object.keys(profile).sort(), ["beacon", "chatter", "drive", "handshake", "ping", "thermal"]);
  }
  assert.deepEqual(hullEmission("scout"), { beacon: 20, chatter: 10, drive: 25, thermal: 20, handshake: 10, ping: 30 });
  assert.deepEqual(hullEmission("troops"), { beacon: 0, chatter: 5, drive: 5, thermal: 10, handshake: 0, ping: 0 });
  assert.equal(OCHRE_SLOTS.battleship, 4);
  assert.equal(OCHRE_SLOTS.troops, 0);
});

test("default emission state applies when missing", () => {
  assert.deepEqual(emissionOf({}), DEFAULT_EMISSION);
  const wing = wingEmission({ scout: 1 });
  assert.deepEqual(wing, hullEmission("scout"));
});

test("beaconDamper zeroes the beacon and leaves the drive", () => {
  const wing = wingEmission({
    scout: 1,
    emission: { ...DEFAULT_EMISSION, components: ["beaconDamper"] },
  });
  assert.equal(wing.beacon, 0);
  assert.equal(wing.drive, 25);
});

test("coldPlug reduces drive and thermal as stated", () => {
  const wing = wingEmission({
    scout: 1,
    emission: { ...DEFAULT_EMISSION, components: ["coldPlug"] },
  });
  assert.equal(wing.chatter, 0);
  assert.equal(wing.drive, 10);
  assert.equal(wing.thermal, 12);
});

test("canFit rejects a component count above the hull slots", () => {
  assert.equal(canFit("fighter", ["beaconDamper"]), true);
  assert.equal(canFit("fighter", ["beaconDamper", "coldPlug"]), false);
  assert.equal(canFit("troops", ["beaconDamper"]), false);
  assert.equal(canFit("scout", ["beaconDamper", "coldPlug"]), true);
});

test("a scrambler adds two encoding layers", () => {
  assert.equal(scrambleLayersOf({}), 0);
  assert.equal(
    scrambleLayersOf({ emission: { ...DEFAULT_EMISSION, components: ["scrambler"] } }),
    2,
  );
});

test("B1 ships the Friend or Foe and OXCART codex entries", () => {
  assert.deepEqual(
    CODEX.map((entry) => entry.id),
    ["05", "26"],
  );
  assert.match(CODEX[0].source, /^https:\/\//);
  assert.match(CODEX[1].source, /^https:\/\//);
});

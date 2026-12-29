import assert from "node:assert/strict";
import test from "node:test";
import { books, build, makeWorld, rates, step, withIncome } from "./galaxy.ts";

function bookNet(world: ReturnType<typeof makeWorld>) {
  const net = { credits: 0, minerals: 0, crystals: 0, gases: 0 };
  for (const row of books(world)) {
    const match = row.give.match(/^\+([0-9.]+) (CR|MIN|CRY|GAS)$/);
    if (!match) continue;
    const n = Number(match[1]);
    if (match[2] === "CR") net.credits += n;
    if (match[2] === "MIN") net.minerals += n;
    if (match[2] === "CRY") net.crystals += n;
    if (match[2] === "GAS") net.gases += n;
  }
  return net;
}

test("a new match seeds the bar from the live rates", () => {
  const world = makeWorld("Milky Way");
  assert.deepEqual(world.rate, rates(world.planets, world.you));
  assert.deepEqual(world.rate, { credits: 45, minerals: 8, crystals: 8, gases: 3 });
  assert.deepEqual(bookNet(world), world.rate);
});

test("raising a mine refreshes the bar to the books net", () => {
  const world = makeWorld("Milky Way");
  const home = world.planets.find((p) => p.owner === world.you);
  assert.ok(home);
  const next = build(world, home.id, "mines");
  assert.equal(next.planets.find((p) => p.id === home.id)?.mines, home.mines + 1);
  assert.deepEqual(next.rate, rates(next.planets, next.you));
  assert.deepEqual(bookNet(next), next.rate);
  assert.equal(next.rate.minerals, 16);
});

test("a tick pays the same net the bar and books show", () => {
  const opened = makeWorld("Milky Way");
  const home = opened.planets.find((p) => p.owner === opened.you);
  assert.ok(home);
  const built = build(opened, home.id, "mines");
  const ticked = step(built);
  assert.deepEqual(ticked.rate, built.rate);
  assert.deepEqual(bookNet(ticked), ticked.rate);
  assert.equal(ticked.minerals, built.minerals + built.rate.minerals);
});

test("an old save with placeholder rates is rewritten on load", () => {
  const world = makeWorld("Milky Way");
  const stale = { ...world, rate: { credits: 40, minerals: 20, crystals: 4, gases: 4 } };
  assert.deepEqual(withIncome(stale).rate, world.rate);
});

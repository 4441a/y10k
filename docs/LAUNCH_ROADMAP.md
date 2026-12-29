# Y10K launch roadmap

This is the launch inventory for `main` at `8b31628` (29 Dec 2026). It is grounded in the code, a local play of the match, and the gate commands. It does not change gameplay.

Design sources on `main`:

- [`whitepaper.md`](../whitepaper.md) — Aether Relay (`wsa-game-core`) notes, plus §9 “Remembered for Y10K”.
- [`AGENTS.md`](../AGENTS.md) — App Builder workspace contract, not a Y10K contributor guide. Commit messages on `main` are short imperative sentences.

Two open pull requests sit beside `main` and are not merged: [#1 Concept README](https://github.com/4441a/y10k/pull/1) and [#2 planet/ship names](https://github.com/4441a/y10k/pull/2). This roadmap does not treat those branches as live.

---

## Gate status

| Command | Result |
| :--- | :--- |
| `npm install` | Pass. 3 audit findings (1 critical) in `better-auth` adapters. The match does not use auth. |
| `npm run typecheck` | Pass |
| `npm run build` | Pass. Nitro Vercel output. `db:migrate` skips with no `DATABASE_URL`. |
| `npm run lint` | Fail. 1 error in template `src/lib/app-data/client.server.ts` (`no-empty`). 18 warnings, most unused leftovers in `src/wsa/`. |
| `npm test` | Fail. 8 script tests need missing `.grok/` files (`app-env.json`, `skills/og`). The TypeScript tests that `npm test` never reached all passed (59/59) when run alone. There are no tests of match rules. |
| Dev server | Match renders. No console errors in the play session. |
| Production preview | Built output renders the same opening match. No console errors. |

The repo has no GitHub Actions, no homepage, and no recorded GitHub deployments.

---

## (a) What is built and actually works

The live match is a client-only canvas game. Entry is [`src/routes/index.tsx`](../src/routes/index.tsx) → [`src/wsa/View.tsx`](../src/wsa/View.tsx). Rules live in [`src/wsa/galaxy.ts`](../src/wsa/galaxy.ts). The dock is [`src/wsa/hud.tsx`](../src/wsa/hud.tsx). Reference plates are [`src/wsa/paper.ts`](../src/wsa/paper.ts) and [`src/wsa/blueprints.tsx`](../src/wsa/blueprints.tsx).

Verified in the browser on the opening match:

- Living galaxy: Sol, orbiting worlds, drifting stars, black holes, pan/zoom, minimap. Fog starts with only Sol charted (`makeWorld`, `sight`, `drawGalaxy`).
- Opening stocks: 4000 credits, 2500 minerals, 800 crystals, 800 gas. One held habitat world (`littoral`) and one colony wing (`Skijlnienits C12SE`).
- Command bar: Pause / 1x / 2x, Save / Load, Move / Patrol / Way / File / Pack / Stop.
- Hideable command dock: fleets, orders, groups, worlds, charted list, economy, construction, production, research, signed feed, books.
- Construction is live and instant. Raising a second mine spent 500 minerals and logged `BUILT MINES`.
- Production is live and instant. A fighter keel spent 400 minerals and logged `KEEL FIGHTER`. The new hull joins the first player wing (`layKeel`).
- Research is live and instant. Construction 0 → 1 spent 300 credits.
- Save writes `World` JSON to `localStorage` key `y10k-match`. Reload starts a new match. Load restored tick, stocks, and works.
- Books list held worlds and works. After the first tick the books net matched the bar. The page itself says nothing is spent per tick yet.
- Hull sheet shows base, planet, fitting, and find. Find is always zero (`shipSheet`).
- World rings and the LOOK neighborhood panel work. Standing rings are painted in `View.tsx`.
- A shuttle circuit is drawn only after the player holds more than one world (`View.tsx`). It does not move cargo.

Also present in code, not fully played in this pass:

- Move / patrol / waypoint / stop / file / pack (`commandFleet`).
- Scout the dark (`scoutDark`).
- Arrival charting, colonize-on-arrival if the wing has a colony hull, and a power-vs-defense capture (`glide`, `land`).
- Context-menu acts by hull kind: colonize, scan, spy, bomb, siege, breach, destroy (`actsFor`). Bomb / siege / destroy / breach lower `life` after arrival. They do not decide capture.
- Easy rival `Wisp`, with pressure every 36 ticks (`press`).
- World marks for yours / adversary / neutral / empty / used.

[`src/wsa/blueprints.tsx`](../src/wsa/blueprints.tsx) `Wiki` / `About` are not mounted. `trade`, `setWar`, `setAlly`, `spy`, `raze`, `scrap`, and `forget` exist in `galaxy.ts` and are not on the dock.

---

## (b) Whitepaper items missing or only stubbed

Whitepaper §§1–8 describe Aether Relay files under `src/core` and `src/ui`. Those folders are not in this repository.

| Whitepaper item | Live match |
| :--- | :--- |
| `secp256k1` vault, signed action chain | Unused random `wallet` string. Feed is the match log. |
| Blind start on Meridian; Pause / Step / 1x / 2x / 5x | Blind start on Sol. Pause / 1x / 2x. No Step, no 5x. |
| 10×8 quadrant map, 80 sectors | Drifting star field, 446 stars, 10 worlds each. |
| Four fog states; Deep Space Cartography gate | Binary charted / uncharted. Arrival charts a star. |
| Five planet kinds, strata, power vs consumption, entropy | Ten visual kinds and four hues. `energy` is a starting number. Life is a display / bombard counter. |
| Stocks: credits, metals, minerals, energy, research; fuels spice / oil / gas | Credits, minerals, crystals, gas. Research is a point count. |
| 23 strata-bound buildings | Four instant works: mines, labs, yards, ground. Catalog rows are REF. |
| 11 hulls, fuel caps, hangars, queues | Five hulls, instant keels, no fuel spend. |
| Missions `move` / `scout` / `colonize`; stances Passive / Normal / Aggressive | Move / patrol / waypoint / stop plus hull acts. Colonize happens on arrival if a colony hull is present. |
| 31 skills in three pillars, research queues | 15 WSA lines, instant study. Only Propulsion, Fuel, and Spying are read, and Propulsion / Fuel only change sheet numbers. |
| Listening posts, linguistics, diplomacy desks | Catalog REF only. |
| Double-entry ledger, trade hubs, AI market books | Stocks, rates, and a books list. No upkeep. |
| AI empires that build, marshal, and trade | `press` grows fighters and sends a wing. |
| 22-window shell, three commander modes, themes, SKNS, STAT Lens | Tactical dock and LOOK panel. |
| Save / load / export | Local Save / Load. No export. Galaxy clock is not in the save. |

Whitepaper §9, remembered for Y10K and not yet the match:

- Economy with visible income **and** upkeep; trade between held worlds.
- Tourism on living worlds with room and a route.
- Archaeology as a dig that can return finds.
- Transport hulls on a constant circuit.
- Industry itself as power.
- Traffic as an arrival that feeds power.
- Siege as bombard-then-take, with resistance after the fall.
- Books whose net matches the bar, including spend.
- Hull find column filled by a real dig.

---

## (c) Where the parts do not fit together

1. **Two maps and two empires.** The whitepaper map is a quadrant grid. The live map is a drifting star field. Catalog and whitepaper describe Aether Relay works, hulls, and skills. The dock plays four works, five hulls, and 15 lines.

2. **v1.00 said orders and construction were not live.** Later commits wired both. They still do not spend ticks. Whitepaper build times are 1–4 ticks.

3. **Starting rates are placeholders.** `makeWorld` seeds `+40 / +20 / +4 / +4`. After the first tick, `rates()` pays `+45 / +8 / +8 / +3` on the opening world. The bar and the books disagree until that tick.

4. **Books vs bar after a build.** A new mine updates the books at once. The bar rate stays stale until the next `step()`.

5. **Capture is not the remembered siege.** `land()` takes a hostile world when wing power beats `ground * 3 + troops + spaceDef * 4 + 10`. Life loss from bomb / siege happens after that check. A ranged wing can capture. There is no resistance period and no income cut.

6. **Colonize is not an order.** Arrival with a colony hull founds or claims an empty world, whatever the stance.

7. **Posted vs holding.** The starting wing holds at littoral (`eta === 0`, `holdI` / `holdJ` set) but `ti` / `tj` start at `-1`. The hull sheet therefore says `POSTED UNDERWAY` and the planet buff stays quiet.

8. **Research does not change the match**, except sheet labels for Propulsion and Fuel, and the unwired `spy()` gate.

9. **Shuttle art is not traffic.** The circuit appears only with two or more held worlds. It pays nothing. There is no transport hull.

10. **Save is partial.** Load restores `World`. Star positions, the galaxy clock, camera, selection, and speed stay where the current session left them. Reload does not auto-load.

11. **`ticksLeft` starts at 2023 and counts down.** Nothing reads it for a win, loss, or clock.

12. **Unwired rules.** War, ally, trade, spy, raze, scrap, and forget can change state in `galaxy.ts` and have no dock orders.

13. **LOOK covers DOCK.** On a 1280×800 view the LOOK tab sits on the bar DOCK button. The floating DOCK tab still opens the dock. On a 390×844 view LOOK covers the right end of the order row (FILE / PACK / STOP). The dock’s `max-height: calc(100% - 58px)` is shorter than the two-row bar, so the dock runs past the bottom of an 800px view.

14. **`AGENTS.md` and `README.md` do not describe this game.** README is the line `wsagame`. The favicon label is “Fibonacci Yard”.

---

## (d) Blockers to going live

**Launch definition is unset.** A public single-player match, a persistent hourly galaxy, and the full Aether Relay client are different products. See open questions.

**The current match is not yet one loop.** Instant builds, placeholder rates, capture-on-arrival, and a save that drops the galaxy clock are enough to confuse a public player.

**Saves are local only.** There is no account, no server match, and no migration for game state. That is enough for a local single-player release. It is not enough for shared or persistent play.

**Quality gates are red.** Lint fails. `npm test` fails because `.grok/` is absent. There is no CI. Match rules have no tests.

**Deploy path is thin.** `vercel.json` only sets `installCommand`. `startup.sh` `cd`s to `/workspace`, which is the App Builder preview contract, not a Vercel release. There is no public URL on the GitHub repo.

**Auth and database are unused by the match.** Template auth, PGLite, and Better Auth ship with the workspace. Turning them on is a separate product decision. The critical `better-auth` advisory matters only if auth is enabled.

**Performance is unmeasured under load.** `stepField` walks hundreds of stars every animation frame. The opening view was smooth in this pass. A full charted galaxy was not profiled.

**Mobile order row is clipped by LOOK.** The match is otherwise usable at 390×844: no horizontal overflow, dock opens, no console errors.

**Share card and public copy are missing.** No `og` image, no run sheet, leftover favicon name.

---

## (e) Milestones to launch

Each item is one pull request. Later Aether Relay systems stay off this list until Ionut says they belong in the launch.

### 1. Make the repo gates honest

Restore the missing `.grok/app-env.json` the tests expect, or narrow those tests to this repo. Fix the lint error. Add a short Y10K note so `AGENTS.md` is not only the App Builder contract.

**Done when:** `npm run lint`, `npm test`, `npm run typecheck`, and `npm run build` pass on a clean checkout.

### 2. Clear the command surface

Uncover the bar DOCK button, keep LOOK off the order row on a phone, and size the dock to the real bar so BOOKS can be reached by scrolling.

**Done when:** desktop and 390×844 can open DOCK, LOOK, BOOKS, and every order button without overlap.

### 3. Make the books and the bar the same net

Seed opening rates from `rates()`. Refresh the bar as soon as a work changes income. Keep the books net equal to the bar, including the current zero spend.

**Done when:** a new match and a newly raised mine show the same income on the bar and on BOOKS, before and after a tick.

### 4. Make Save / Load a real return

Validate a save before applying it. Persist or rebuild galaxy clock and star positions so a loaded match is the same sky. Decide with Ionut whether reload should restore the last save; do not invent that behavior here.

**Done when:** Save, reload or Load, and the restored match keep stocks, works, fleets, charted stars, and fleet posts together. A bad save leaves the current match alone.

### 5. Make construction, keels, and study spend ticks

Queue mines, labs, yards, ground, hulls, and research. Use the whitepaper build-tick numbers only after Ionut confirms those numbers for the live four works and five hulls.

**Done when:** a raise, a keel, and a study occupy ticks, finish on the clock, and show in the log. Instant completion is gone.

### 6. Make fleet orders resolve as one rule

Give colonize, move, and the hull acts a single arrival path. Stop capture-on-arrival from skipping the remembered siege, once Ionut confirms that §9 siege is the launch rule.

**Done when:** a colony order founds an empty world; a hostile world is not taken by a ranged wing alone; the log names what happened.

### 7. Open archaeology and the find column

A used or ruined world can be dug. A find fills the artefact column on the hull sheet. Mining stays a different work.

**Done when:** a dig can return a find, the find column leaves zero, and a wing underway still keeps base and fittings.

### 8. Pay industry, traffic, and the transport circuit

Held-world works and arrivals feed the grid as §9 describes. Transport hulls, if Ionut wants them in the launch set, run the circuit without dragging war wings. Tourism waits on the same decision.

**Done when:** a working world or a landed cargo changes power or yield; a sitting hull does not; the books show the new lines.

### 9. Close the public release

Write a run sheet. Replace the leftover favicon name. Add a share card if the public host needs one. Put the production build on the chosen host. Play the opening loop on that host: hold, build, keel, move, found or take, save, load.

**Done when:** a stranger can open the public URL, finish that loop, and reload the match they saved.

### After launch, unless Ionut pulls them forward

Aether Relay strata, fuels, three skill pillars, signals, diplomacy, markets, wallet, signed chain, SKNS, STAT Lens, other human commanders, and Prepopulation. Those need the launch questions below first.

---

## Open questions for Ionut

1. What does “live” mean for this release: a public single-player match in the browser, or a persistent galaxy with other commanders?
2. Which document is the launch design: whitepaper §§1–8, whitepaper §9, the unmerged Concept README, or the live match plus §9?
3. Is the launch map the drifting star field, or the whitepaper 10×8 quadrant grid?
4. Are the launch works and hulls the live four and five, or the whitepaper 23 and 11?
5. Should construction, keels, and research spend ticks before launch, and with which tick lengths?
6. Is §9 siege (bombard, then land, then resistance) required for launch?
7. Are archaeology, the find column, industry-as-power, traffic, transport, and tourism required for launch, or the first post-launch slice?
8. What is one tick in real time for the public match? The live client currently pays a tick after about 60 seconds at 1x.
9. Is local Save / Load enough for launch, or must a match survive across devices?
10. Should reload restore the last save?
11. Is the default campaign easy `Wisp`, or the harder color rivals?
12. Do wallet, signed orders, auth, or a server database belong in this release?
13. Should PR #1 and PR #2 land before feature work continues?

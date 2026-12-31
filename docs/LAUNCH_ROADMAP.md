# Y10K launch roadmap

This is the launch plan for `main` at `8b31628`, updated 29 Dec 2026 after Ionut answered the launch questions. The inventory below is still grounded in the code on `main`, a local play of that match, and the gate commands. This document does not change gameplay.

**GitHub `main` is the only source of truth.** A workspace change, an unmerged branch, or an open pull request does not count until it lands on `main` through a reviewed PR.

Design sources on `main`:

- [`whitepaper.md`](../whitepaper.md) — Aether Relay (`wsa-game-core`) notes in §§1–8, plus §9 “Remembered for Y10K”.
- [`AGENTS.md`](../AGENTS.md) — App Builder workspace contract, not a Y10K contributor guide. Commit messages on `main` are short imperative sentences.

Open candidate pull requests, not live until merged: [#1 Concept README](https://github.com/4441a/y10k/pull/1), [#2 planet/ship names](https://github.com/4441a/y10k/pull/2), [#4 repo gates](https://github.com/4441a/y10k/pull/4), [#5 command surface](https://github.com/4441a/y10k/pull/5), [#6 books and bar](https://github.com/4441a/y10k/pull/6).

---

## Launch decisions

Ionut decided:

1. **Live** means a persistent galaxy with other commanders. The match is shared and server-backed. A single-player browser match is not the release.
2. **Launch design** is the full whitepaper §§1–8, with §9 as remembered additions.
3. **Launch map** is the drifting star field, not the 10×8 quadrant grid. Where §§1–8 assume the grid, adapt the rule to the star field and flag the adaptation.
4. **Sensing is not listening.** Sensors & Radar stays in the Technical pillar. Charting comes from sensors: Orbital Satellite and Orbital Station envelopes, hull sensor stats, and Sensors & Radar. A built sensor dish charts neighboring stars within its envelope on its own, before any message is read. Deep Space Cartography still gates the full map overview. Linguistics, the Listening Array, and the 7-layer ladder intercept and read traffic. The Array also hears drive echoes, like primary radar: a fully silent wing can still be located by position, though not identified. The Array does not chart stars.
5. **File and Pack are not commands.** Remove them from the command bar. Replace them with the whitepaper stances Passive / Normal / Aggressive, wired into combat when fleet orders become one rule. Formations go to the after-launch list.
6. **GitHub `main` is the only source of truth.** Workspace changes count only once merged via reviewed PR.
7. **Clock, galaxy, and war, from `main`'s README.** 1 tick = 1 hour in release, and 1 second in development. The galaxy is persistent and holds about 100 players. Wars must be declared; skilled undeclared harassment remains possible.

Still open, and listed again at the end: tick lengths for builds, keels, and research; siege rules; and wallet / signed chain. PR #1 and PR #2 are reviewed below; whether to merge or close them is a recommendation, not a landed change.

---

## Star-field adaptations

These §§1–8 rules assume the quadrant grid. They stay in launch, rewritten onto the live star field. The rewrite is flagged here so it is not mistaken for the whitepaper text.

| Whitepaper §§1–8 | Star-field launch |
| :--- | :--- |
| Galaxy is a 10×8 grid of 80 quadrants (`A1`–`J8`, `900×720`) | Keep the drifting star field: stars, orbiting worlds, black holes. A “sector” is a star and its worlds, not a grid cell. |
| Blind start on homeworld **Meridian** | Live home is a habitat world at **Sol**. Keep Sol unless Ionut names a different home. Flagged, not decided as a rename. |
| Fog paints sectors `shroud` → `contact` → `explored` → `visible` | Apply the four states to stars and their worlds. A star opens from arrival or from a sensor envelope, not from a grid cell and not from a listening post. |
| Deep Space Cartography unlocks the full Galaxy Map and Minimap | The same gate opens the full star field and the minimap overview. Sensor dishes still chart their own neighborhood before that gate. |
| Sensor coverage and fleet visibility by sector | Coverage follows star position, world orbit, fleet post, hull sensor stats, Sensors & Radar, and built Orbital Satellite / Orbital Station dishes. |
| Trade hubs open a regional order book | A region is a neighborhood of nearby stars, not a quadrant. The neighborhood radius is still open. |
| Listening posts capture subspace traffic by sector | A Listening Post / Array captures traffic on the star field and hears drive echoes. A silent wing can be located by position and not identified. The Array does not chart stars. Linguistics decides how much of a captured message is readable. |
| Campaign creation and AI placement by quadrant | Seat commanders and AI empires on stars in the live field. |

The live ten visual kinds (scoria, littoral, pelagic, …) are not the whitepaper five strategic kinds. Binding those two lists is launch work and is flagged in the milestones below. Do not drop either list.

---

## Gate status

Recorded on `main` at `8b31628`, before milestones 1–3:

| Command | Result |
| :--- | :--- |
| `npm install` | Pass. 3 audit findings (1 critical) in `better-auth` adapters. Accounts are now in launch, so the critical advisory matters. |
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

Auth, Postgres helpers, and P2P multiplayer ship with the workspace and are unused by the match. There is no `/api/rtc` route. There is no game schema under `migrations/`.

---

## (b) Whitepaper items missing or only stubbed

Whitepaper §§1–8 describe Aether Relay files under `src/core` and `src/ui`. Those folders are not in this repository. Launch now requires those systems, ported onto the star field.

| Whitepaper item | Live match |
| :--- | :--- |
| `secp256k1` vault, signed action chain | Unused random `wallet` string. Feed is the match log. Wallet / signed chain remain an open question. |
| Blind start on Meridian; Pause / Step / 1x / 2x / 5x | Blind start on Sol. Pause / 1x / 2x. No Step, no 5x. |
| 10×8 quadrant map, 80 sectors | Drifting star field, 446 stars, 10 worlds each. Launch keeps the star field. |
| Four fog states; Deep Space Cartography gate | Binary charted / uncharted. Arrival charts a star. No sensor dish, hull sensor envelope, or Sensors & Radar charting yet. |
| Five planet kinds, strata, power vs consumption, entropy | Ten visual kinds and four hues. `energy` is a starting number. Life is a display / bombard counter. |
| Stocks: credits, metals, minerals, energy, research; fuels spice / oil / gas | Credits, minerals, crystals, gas. Research is a point count. |
| 23 strata-bound buildings | Four instant works: mines, labs, yards, ground. Catalog rows are REF. |
| 11 hulls, fuel caps, hangars, queues | Five hulls, instant keels, no fuel spend. |
| Missions `move` / `scout` / `colonize`; stances Passive / Normal / Aggressive | Move / patrol / waypoint / stop plus File / Pack formation and hull acts. Colonize happens on arrival if a colony hull is present. File / Pack are due to leave the bar. |
| 31 skills in three pillars, research queues | 15 WSA lines, instant study. Only Propulsion, Fuel, and Spying are read, and Propulsion / Fuel only change sheet numbers. |
| Listening posts, linguistics, diplomacy desks | Catalog REF only. A listening post must not be wired as radar. |
| Double-entry ledger, trade hubs, AI market books | Stocks, rates, and a books list. No upkeep. |
| AI empires that build, marshal, and trade | `press` grows fighters and sends a wing. |
| 22-window shell, three commander modes, themes, SKNS, STAT Lens | Tactical dock and LOOK panel. |
| Save / load / export | Local Save / Load. No server match. Galaxy clock is not in the save. |
| Other commanders, shared galaxy | Not present. Launch requires this. |

Whitepaper §9, remembered for Y10K and part of launch:

- Economy with visible income **and** upkeep; trade between held worlds.
- Tourism on living worlds with room and a route.
- Archaeology as a dig that can return finds.
- Transport hulls on a constant circuit.
- Industry itself as power.
- Traffic as an arrival that feeds power.
- Siege as bombard-then-take, with resistance after the fall. Whether this replaces the live capture rule is still open.
- Books whose net matches the bar, including spend.
- Hull find column filled by a real dig.

---

## (c) Where the parts do not fit together

1. **Two maps and two empires.** Launch keeps the drifting star field and now also requires the Aether Relay works, hulls, skills, and stocks. The dock still plays four works, five hulls, and 15 lines.

2. **v1.00 said orders and construction were not live.** Later commits wired both. They still do not spend ticks. Whitepaper build times are 1–4 ticks. Tick length is still open.

3. **Starting rates are placeholders.** `makeWorld` seeds `+40 / +20 / +4 / +4`. After the first tick, `rates()` pays `+45 / +8 / +8 / +3` on the opening world. The bar and the books disagree until that tick.

4. **Books vs bar after a build.** A new mine updates the books at once. The bar rate stays stale until the next `step()`.

5. **Capture is not the remembered siege.** `land()` takes a hostile world when wing power beats `ground * 3 + troops + spaceDef * 4 + 10`. Life loss from bomb / siege happens after that check. A ranged wing can capture. There is no resistance period and no income cut.

6. **Colonize is not an order.** Arrival with a colony hull founds or claims an empty world, whatever the stance.

7. **Posted vs holding.** The starting wing holds at littoral (`eta === 0`, `holdI` / `holdJ` set) but `ti` / `tj` start at `-1`. The hull sheet therefore says `POSTED UNDERWAY` and the planet buff stays quiet.

8. **Research does not change the match**, except sheet labels for Propulsion and Fuel, and the unwired `spy()` gate.

9. **Shuttle art is not traffic.** The circuit appears only with two or more held worlds. It pays nothing. There is no transport hull.

10. **Save is local and partial.** Load restores `World`. Star positions, the galaxy clock, camera, selection, and speed stay where the current session left them. Reload does not auto-load. A persistent galaxy cannot live in `localStorage`.

11. **`ticksLeft` starts at 2023 and counts down.** Nothing reads it for a win, loss, or clock.

12. **Unwired rules.** War, ally, trade, spy, raze, scrap, and forget can change state in `galaxy.ts` and have no dock orders.

13. **LOOK covers DOCK on `main`.** On a 1280×800 view the LOOK tab sits on the bar DOCK button. The floating DOCK tab still opens the dock. On a 390×844 view LOOK covers the right end of the order row (FILE / PACK / STOP). The dock’s `max-height: calc(100% - 58px)` is shorter than the two-row bar, so the dock runs past the bottom of an 800px view. PR #5 proposes the surface fix and is not on `main` yet.

14. **`AGENTS.md` and `README.md` do not describe this game.** README is the line `wsagame`. The favicon label is “Fibonacci Yard”.

15. **The client owns the match.** Tick, fleets, and rival pressure run in the browser. Other commanders cannot share that state.

16. **File and Pack are still bar commands on `main`.** They only change wing drawing. Launch removes them and puts Passive / Normal / Aggressive on the bar.

17. **Charting is arrival-only on `main`.** Listening is not live. When sensors land, a dish must chart neighboring stars on its own. A listening post must not.

---

## (d) Blockers to going live

**The release is a persistent shared galaxy.** Local Save / Load is not enough. Match state, the star-field clock, and each commander’s seat have to live on the server.

**Accounts are now in launch.** The match does not sign anyone in. Template Better Auth is present and unused. The critical `better-auth` advisory matters as soon as accounts turn on. Wallet / signed chain stay open and are not a substitute decision for accounts.

**There is no game schema.** `migrations/` holds only unused auth SQL under `migrations/auth/`. A shared galaxy needs ordered migrations and queries scoped to the verified commander.

**The current match is not yet the Aether Relay loop.** Instant builds, placeholder rates, capture-on-arrival, four works, five hulls, and 15 skills are not §§1–8.

**Quality gates are red.** Lint fails. `npm test` fails because `.grok/` is absent. There is no CI. Match rules have no tests.

**Deploy path is thin.** `vercel.json` only sets `installCommand`. `startup.sh` `cd`s to `/workspace`, which is the App Builder preview contract, not a Vercel release. There is no public URL on the GitHub repo. A server-backed galaxy also needs `DATABASE_URL` on that host.

**Performance is unmeasured under load.** `stepField` walks hundreds of stars every animation frame. The opening view was smooth in this pass. A full charted galaxy, and a server tick over that field, were not profiled.

**Mobile order row is clipped by LOOK.** The match is otherwise usable at 390×844: no horizontal overflow, dock opens, no console errors.

**Share card and public copy are missing.** No `og` image, no run sheet, leftover favicon name.

---

## (e) Milestones to launch

Each item is one pull request. Milestones 1–3 can land on the current client. From milestone 4 the match becomes a shared server galaxy, then the Aether Relay systems port onto the star field.

### 1. Make the repo gates honest

Restore the missing `.grok/app-env.json` the tests expect, or narrow those tests to this repo. Fix the lint error. Add a short Y10K note so the contributor rules are not only the App Builder contract.

**Done when:** `npm run lint`, `npm test`, `npm run typecheck`, and `npm run build` pass on a clean checkout.

### 2. Clear the command surface

Uncover the bar DOCK button, keep LOOK off the order row on a phone, and size the dock to the real bar so BOOKS can be reached by scrolling. This milestone does not have to change the order row. FILE and PACK stay until milestone 16 unless a later surface PR chooses to drop them.

**Done when:** desktop and 390×844 can open DOCK, LOOK, BOOKS, and every order button without overlap.

### 3. Make the books and the bar the same net

Seed opening rates from `rates()`. Refresh the bar as soon as a work changes income. Keep the books net equal to the bar, including the current zero spend.

**Done when:** a new match and a newly raised mine show the same income on the bar and on BOOKS, before and after a tick.

### Stealth briefs B1–B7, placed in this order

These briefs are specified in `docs/stealth/BUILD_BRIEFS.md` once that docs PR lands. They do not replace the milestones above.

- **B1** emission profiles and emission state: after milestones 1–3, before detection. No UI.
- **B2** listening points and detection: after B1. The Array hears traffic and drive echoes.
- **B3** contacts, filter, and tracks: after B2.
- **B4** ladder and classification: after B3. A drive-echo contact can be located and still unidentified.
- **B5** incidents and attribution: after B4.
- **B6** contact plot, incident log, and codex: after B3–B5.
- **B7** server views: after B3–B5 and milestones 5–6. Until those land, B7 ships the pure view function and tests only.

Sensing charting stays on milestone 15 and is not a Listening Array effect.

### 4. Turn accounts on and clear the auth advisory

Enable sign-in for a persistent commander. Upgrade or otherwise clear the critical `better-auth` advisory before accounts ship. Add the auth routes the workspace contract requires. Do not invent a second identity system.

**Done when:** a commander can sign in on the deployed host; unauthenticated match writes fail closed; `npm audit` no longer reports the critical Better Auth advisory; lint, test, typecheck, and build pass.

### 5. Add the galaxy schema

Add ordered `migrations/0002_*.sql` (and later files) for commanders, galaxies, seats, and match state. Keep auth tables out of those files.

**Done when:** `npm run db:migrate` applies the new files on Postgres; preview PGLite applies the same files; a fresh database has the tables the next milestone writes.

### 6. Put match state on the server

Move the authoritative `World`, star-field clock, and tick off the browser. The client sends orders and reads state. Scope every query to the verified commander.

**Done when:** two browsers signed in as the same commander see the same tick, stocks, and fleets after a refresh; a client-only edit cannot change another commander’s state.

### 7. Seat more than one commander in one galaxy

Create or join a persistent galaxy. Sync visible state to each seated commander. Fog still hides what that commander has not earned.

**Done when:** two signed-in commanders can occupy one galaxy, each sees their own fog, and a move by one is visible to the other only when the rules say it should be.

### 8. Persist the star field across sessions

Save and restore star positions, the galaxy clock, fleets, and charted stars on the server. Local Save / Load may remain as a debug tool; it is not the launch save.

**Done when:** a commander can leave, return on another device, and find the same sky, tick, and holdings.

### 9. Port the Aether Relay stocks and fuels

Replace the live four stocks with credits, metals, minerals, energy, research, spice, oil, and gas. Keep the books and the bar on the same net.

**Done when:** the bar, the books, and a tick all use the whitepaper stocks; spice, oil, and gas are real purses.

### 10. Bind live world kinds to the five strategic kinds

Keep the ten visual kinds on the star field. Give each world a strategic kind, allowed strata, medium, and fuel lean from whitepaper §3. Flag any visual kind whose strategic bind is not obvious.

**Done when:** every live world shows a strategic kind, and construction later can read its strata.

### 11. Port strata, power, and entropy onto those worlds

Add Deep / Surface / InSubstance, potency vs consumption, life, and entropy as whitepaper §§1 and 3 describe, using star-field worlds rather than grid sectors.

**Done when:** a world can brown out; strata gate at least one raise; entropy is readable only after the matching skill exists.

### 12. Port the 23 buildings

Replace the four instant works with the whitepaper structures, costs, strata, and functions. Tick lengths wait on Ionut; until then, record the whitepaper build-tick numbers and do not invent new ones.

**Done when:** each of the 23 buildings can be raised on a legal world and appears in the books.

### 13. Port the 11 hulls, fuel, and yards

Add the missing hulls, fuel caps, and the shipyard vs Fleet Command Yard split. Adapt “desert world” to the strategic kinds bound in milestone 10.

**Done when:** a legal yard can lay each of the 11 hulls; an illegal world cannot; fleets spend the whitepaper fuel.

### 14. Port the 31 skills and research queues

Replace the 15 live lines with the three pillars. Keep Sensors & Radar on the Technical pillar, as whitepaper §7 writes it. Keep Linguistics and Diplomacy sequential.

**Done when:** each skill can be trained, prerequisites hold, and a finished level changes the matching rule.

### 15. Port fog, sensors, and cartography onto stars

Apply the four visibility states to stars and worlds. Charting comes from sensors only: Orbital Satellite and Orbital Station envelopes, hull sensor stats, and Sensors & Radar in the Technical pillar. A built sensor dish charts neighboring stars inside its envelope on its own, before any message is read. Deep Space Cartography still gates the full map and minimap overview. A Listening Post / Array does not chart. It may hear a drive echo and locate a silent wing without identifying it; that contact is not a charted star.

**Done when:** a new commander starts blind on their home star; a scout, hull sensor, or built dish can raise a neighboring star without reading a message; a listening post alone charts nothing; a silent wing heard only as a drive echo is located and not identified; the full field stays shut until cartography.

### 16. Port movement, stances, and colonize orders

Make `move`, `scout`, and `colonize` real orders. Remove File and Pack from the command bar and the dock. Put Passive / Normal / Aggressive on the bar. Fuel limits travel. Adapt sector hops to star-to-star flight. Formations stay off this milestone.

**Done when:** File and Pack are gone from the bar; a wing shows Passive, Normal, or Aggressive; a colony order founds an empty world; a move spends fuel.

### 17. Port combat resolution

Add attack / defense resolution from hull stats and combat skills. Wire Passive / Normal / Aggressive into that fight. Do not replace the live capture rule with §9 siege until Ionut answers that question.

**Done when:** two wings in the same place resolve a fight from ATK / DEF and stance; the log names the result.

### 18. Port the double-entry ledger and planetary P&L

Write income, upkeep, production, and research as ledger rows. The books net stays the bar net.

**Done when:** a tick writes ledger rows; a world P&L matches the books; upkeep can reduce a stock.

### 19. Port trade hubs and regional books

Open a market on a world with a Trade Hub. Define a region as a star neighborhood and flag the radius for Ionut if the whitepaper’s “regional” has no star-field measure.

**Done when:** a hub opens a book; a buy or sell changes stocks; AI empires can post later.

### 20. Port AI empires

Each AI empire builds, marshals, flies, and refreshes market orders on the tick. Seat them on stars, not quadrants.

**Done when:** an AI empire raises a work, lays a hull, and moves a fleet without a human order.

### 21. Port signals, linguistics, and diplomacy

A Listening Post / Array captures subspace traffic and hears drive echoes. It does not chart stars. Linguistics opens headers, then bodies. A drive echo can locate a silent wing and does not identify it. Diplomacy opens contact, treaties, pacts, and alliances. The stealth briefs B2–B6 land with this milestone, after B1.

**Done when:** an unread intercept is ciphertext; training the chain reveals the next layer; raising a listening post does not chart a neighboring star; a silent wing heard only as a drive echo is located and not identified; a pact can be offered only after the matching skill.

### 22. Port the command shell that §§1–8 name

Add the missing desks the whitepaper lists: Overview, Galaxy, Market, Alliance, Diplomacy, Comms, Accounting, and the rest of the 22-button menu, on the existing tactical surface. Keep REF plates labeled until a desk is live.

**Done when:** each whitepaper desk opens and shows live state or a labeled empty state, on desktop and 390×844.

### 23. Add the §9 remembered systems

Economy between held worlds, tourism, archaeology and the find column, transport circuits, industry-as-power, traffic as arrival, and books that include spend. Siege stays here only after Ionut confirms the §9 rule.

**Done when:** each remembered system that is not waiting on an open question pays out on a tick and appears in the books.

### 24. Close the public release

Write a run sheet. Replace the leftover favicon name. Add a share card if the public host needs one. Put the production build on the chosen host with `DATABASE_URL`. Play the shared loop: sign in, seat, hold, build, keel, move, found or take, leave, return.

**Done when:** two commanders can open the public URL, share one galaxy, and resume it after a refresh.

Wallet unlock, signed orders, CRDT, STAT, SKNS, and wing formations wait on the after-launch list. Formations are not launch commands. Do not start wallet work until Ionut answers.

---

## Review of candidate PRs

These branches are not live. Recommendation only.

### PR #1 — Concept README

**Recommendation: close, do not merge as written.**

It names itself the single source of truth. GitHub `main` is the only source of truth. It also disagrees with the launch design:

- Listening / Array is treated as radar and as a fog lift. Launch sensing charts from dishes, hulls, and Sensors & Radar. Listening only captures traffic.
- Sensors & Radar is moved into Linguistics. Whitepaper §§1–8 keep Sensors & Radar on the Technical pillar.
- File and Pack are still live orders.
- Tick real time is written as 1 tick = 1 real hour. That question is still open.
- The live-match inventory is already behind `main`.

A later rewrite could land as player notes that defer to `main` and `whitepaper.md`. That rewrite is not this PR.

### PR #2 — planet names and ship codes

**Recommendation: do not merge yet. Close, or rewrite after the 11-hull port.**

All-caps planet names are a display choice and do not block the star field or multiplayer. The SHA-256 ship-code scheme is not in the whitepaper, covers only the five live hulls, and would have to be redone when the 11 hulls land. `main` stays the source of truth until Ionut asks for that naming.

---

## Open questions for Ionut

1. What are the tick lengths for builds, keels, and research? Whitepaper tables list 1–4 build ticks. Confirm those numbers, or name others.
2. Is §9 siege (bombard, then land, then resistance) the launch capture rule, or does the live power-vs-defense capture stay?
3. Do the `secp256k1` wallet and signed action chain belong in this release, beside commander accounts?
4. Whitepaper homeworld is Meridian; the live home is Sol. Keep Sol?
5. What star-field radius is a trade “region”?
6. Do you accept the close recommendations for PR #1 and PR #2?

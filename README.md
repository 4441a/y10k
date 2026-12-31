<!-- updated by Acroxdzqtaz (2026-12-29): README rewrite -->
# Y10K

Y10K (`wsagame`) is a tick-based galaxy space-strategy game. You command from a hideable tactical dock over a living, drifting star field: hold worlds, raise works, lay keels, fly fleets, and chart the dark. It is built with TanStack Start, React, TypeScript, and Vite, and deployed on Vercel. The galaxy map is drawn on a 2D canvas; Three.js and React Three Fiber are installed as dependencies but are not used by the game code on `main`.

The design lives in three places: [`whitepaper.md`](whitepaper.md) on `main` (the Aether Relay / `wsa-game-core` reference notes and the "Remembered for Y10K" rules), [`CONCEPT_README.md`](https://github.com/4441a/y10k/blob/cursor/concept-readme-7e89/CONCEPT_README.md) on branch `cursor/concept-readme-7e89` (PR #1, not on `main`), and the live code in [`src/wsa/`](src/wsa).

## Run it

```bash
npm install
npm run dev        # Vite dev server on http://localhost:8080
```

| Script | What it does |
| :--- | :--- |
| `npm run dev` | Start the dev server (`vite dev --host 0.0.0.0 --port 8080`) |
| `npm run build` | Production build, then `db:migrate` |
| `npm run build:dev` | Development-mode build |
| `npm run preview` | Preview the production build |
| `npm run preview:restart` / `npm run preview:stop` | Restart or stop the managed preview server |
| `npm run db:migrate` | Apply database migrations |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint |
| `npm test` | Script tests and TypeScript tests |
| `npm run check:auth` | Check the auth invariant |
| `npm run format` | Prettier |

Controls: drag to pan, wheel or pinch to zoom, click to select a world or wing, double-click to jump the camera. Arm MOVE / PATROL / WAY and click a world, then Enter to confirm or Escape to cancel. Keys 1–9 recall fleet groups; Ctrl/Cmd + 1–9 binds the selected wing. The bar has PAUSE / 1X / 2X, SAVE / LOAD (local save in the browser), and HIDE / DOCK.

## Game concept

**Setting and lineage.** Y10K remembers the 2005–2007 browser empire game Web Space Alliance and rebuilds it as a Supreme Commander control center: WSA gives the tick, the worlds, the fleets, and the dense command rail; EVE Online gives the multi-window workspace, the books, the markets, and the skills; Tiberian Sun gives the shroud, the power bar, and short map orders. You start with one world and one colony wing. The opening line is *One world. One colony ship. Take the map.*

**The galaxy.** The live map is a drifting star field: stars ride slow currents and nudge one another, worlds orbit their star, and four black holes sit on the field. Each system holds a fixed orbital chain of ten world kinds: Scoria, Nimbus, Glint, Littoral, Ochre, Cinder, Zephyr, Aureate, Pelagic, Brine. Worlds are read by ring: yours (solid cool), adversary (solid warm red), neutral (dashed gold), empty (faint gray), used (broken gray). A shuttle runs a visible circuit between the worlds you hold. v1.00 opens blind: only your star is lit, and a wing charts the next star by arriving. The whitepaper's reference galaxy is instead a 10×8 grid of 80 quadrants (`A1`–`J8`) with five strategic planet kinds (Habitable, Desert Arid, Desert Tundra, Oceanic, Storm), vertical strata (Deep, Surface, In-Substance, two of three per world), power as potency versus consumption, and life and entropy.

**Economy.** The live match runs on Credits, Minerals, Crystals, and Gas. The whitepaper's full economy adds Metals, Energy, Research, Populations, and the three fuels **Spice, Oil, and Gas**, whose conversion ratios depend on planet kind; light craft burn Gas, heavy hulls and colony ships burn Oil. The books list each held world and its works with the income that tick actually pays, and the net on that page is the same net as the bar.

**Works and hulls.** On `main` a held world can raise Mines, Labs, Yards, and Ground guns, and a world with a yard can lay Scout, Fighter, Bomber, Frigate, and Colony keels. The whitepaper catalogues 23 buildings and 11 hulls (Scout, Colony Ship, Troop Carrier, Transporter, Fighter, Bomber, Frigate, Cruiser, Warship, Battleship, Troops). A hull's sheet shows its base stat plus three buffs: green for the world it is posted on, ochre for the hulls and items riding with it, and artefact for a find from a dig.

**Remembered rules (whitepaper §9).** Economy and trade between your own worlds; tourism on living worlds with room and a route; archaeology on used or ruined worlds; transport routes that run a constant circuit; the world marks above; power comes from the work itself (harvesting, refining, converting, transforming, transporting, extracting); traffic is an arrival, not a ship; siege as in Civilization V (bombardment brings the wall down, a hull must land to take the world, then resistance cuts income); the books; and the ship buff sheet.

**Three skill pillars.**

- **Technical** builds, moves, fights, and hides: Construction, Mining, Energy, Propulsion, Fuel, Production, Deep Space Cartography, weapons and defense (Laser, Rockets, Shield, Armour), Spying, Counter-Spying, Entropy Detection, Entropy Harvesting. The live match trains a fifteen-line WSA-style table.
- **Linguistics** covers signal capture and decryption. Listening posts (working name **Listening Array**) capture subspace traffic; the reader works through a **7-layer decryption ladder**, from headers only, through partial word and sentence reveals, to level 6 (whole text, names hashed with SHA-256) and full plaintext. A decryption pass takes two ticks and can be refined. The whitepaper lists 7 Linguistics skills. Sensing hardware stays in Technical: Sensors & Radar and Signal Interception belong to the Listening Array station. Linguistics holds the crew that reads what that station catches.
- **Diplomatic** turns a known power into a counterpart. Its seven skills are First Contact Protocols, Diplomatic Etiquette, Subtext & Intent Analysis, Trade Treaties, Non-Aggression Pacts, Alliance Charter, and Cultural Fluency. The split with Linguistics: Linguistics recovers the literal text of a message, Diplomacy recovers its meaning (courtesy, conditions, threats, intent).

**Diplomatic pillar (design in progress, not in the repository).** Treaties are structured objects with typed clauses, not chat messages, so the server can enforce some clauses while players are offline; others rest on reputation. Proposals can be public, private, or carry secret annexes, and rivals can intercept treaty traffic through the Linguistics ladder. A diplomatic reading below "Good" shows optional clauses as "[condition unclear]". A visible reputation ledger records kept and broken words. Harassment leaves incident logs with an attribution confidence from Unknown to Confirmed. On `main`, diplomacy is only a pair of local switches (`setWar`, `setAlly`, with one ally at a time).

**Decided rules.**

- **Planet names** are ALL CAPS. **Ship codes** are lowercase and built from mirrored characters of the SHA-256 of the owning player's name: for digest `h`, hull index `k` takes `h[k]` and `h[63 - k]`, giving codes like `a100z30` for a colony ship. These changes are **pending in [PR #2](https://github.com/4441a/y10k/pull/2)** (`cursor/planet-ship-names-7c0b`); on `main` planet names are still lowercase and ship codes still look like `C12SE`.
- **Clock:** 1 tick = 1 hour in the release; 1 tick = 1 second in production (development).
- **War:** wars must be declared. A highly skilled player can still harass without declaring, using a combination of ships and Linguistics hacking manoeuvres; some ships carry signal scramblers. The named hacks are left for a follow-up.
- **The 7 Dynasties** (Solis, Aeris, Salis, Nitra, Vitra, Cinna, Quinta) are principles of culture that any player can adopt. Players who choose the same culture are sympathetic to each other, and neighbours of the same culture benefit from shared traffic routes.
- **Multiplayer:** the target is about 100 players in a persistent shared galaxy. Late joiners can take over a bot-played seat (Prepopulation, Concept README §5A).

**Open questions.**

- Alliance member cap.
- Whether Linguistics has 7 skills (whitepaper) or 9 (Concept README).
- The name of the listening building ("Listening Array" is a proposed working name).
- Protection for players who are offline for days.

## File division

Files and folders on `main`:

| Path | What it does |
| :--- | :--- |
| `README.md` | This file |
| `whitepaper.md` | Aether Relay (`wsa-game-core`) reference notes: core loop, quadrants and planet kinds, resources and fuels, 23 buildings, 11 hulls, the 31-skill tree in three pillars, HUD layout, and §9 "Remembered for Y10K" |
| `AGENTS.md` | Generic workspace instructions for coding agents (environment, lifecycle, browser QA) |
| `src/wsa/galaxy.ts` | Simulation and map: star field and orbits, world and fleet state, tick `step`, fog `sight`, fleet orders, build, lay keel, study, books, ship sheets, war/ally switches, canvas drawing of the galaxy |
| `src/wsa/View.tsx` | React view: canvas, camera, pan/zoom, selection, context menus, claim rings, minimap, local save/load, mounts the HUD |
| `src/wsa/hud.tsx` | Command bar and dock: orders, construction, keels, research, books, catalog, ship sheets |
| `src/wsa/blueprints.tsx` | Reference plates for ships, buildings, stars, and planets, with plate art, About, and Wiki views |
| `src/wsa/paper.ts` | Catalog tree shown in the dock, including the reference skill pillars |
| `src/routes/__root.tsx`, `src/routes/index.tsx` | TanStack Start root route (title Y10K) and the `/` route that renders `View` |
| `src/router.tsx`, `src/routeTree.gen.ts` | Router setup and generated route tree |
| `src/styles.css` | Global styles and HUD styling |
| `src/lib/` | App scaffold: `auth/`, `app-data/`, `db.ts`, `multiplayer/` (peer-to-peer room helper, not wired into the match), preview bridge helpers, error component |
| `src/components/preview-host-bridge.tsx` | Preview host bridge component |
| `server/` | Server middleware for the installable web app and an OG identity type |
| `scripts/` | Build, preview, migration, environment, smoke-test, and check scripts with their tests |
| `migrations/auth/0001_auth.sql` | Auth database migration |
| `public/` | `favicon.svg`, `plates/` (reference images for hulls and works), and install-page assets |
| `package.json`, `package-lock.json` | Dependencies and npm scripts |
| `vite.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `.prettierrc` | Build, TypeScript, lint, and format configuration |
| `vercel.json` | Vercel install command |
| `startup.sh` | Starts the dev server in the workspace if it is not already running |
| `.gitignore`, `.project_id` | Ignore rules and project identifier |

Work that exists only on branches or open pull requests:

| Where | What it adds |
| :--- | :--- |
| [PR #1](https://github.com/4441a/y10k/pull/1) `cursor/concept-readme-7e89` | `CONCEPT_README.md`, the full concept and vision document, and a longer `README.md` with run and control instructions |
| [PR #2](https://github.com/4441a/y10k/pull/2) `cursor/planet-ship-names-7c0b` | ALL CAPS planet names, lowercase SHA-256 ship codes, `src/wsa/sha256.ts`, `src/wsa/names.test.ts` |
| [PR #3](https://github.com/4441a/y10k/pull/3) `cursor/launch-roadmap-a9fb` | `docs/LAUNCH_ROADMAP.md`, launch decisions and milestones |
| [PR #4](https://github.com/4441a/y10k/pull/4) `cursor/repo-gates-a9fb` | Lint, test, and auth-environment fixes, and `AGENTS.project.md` |
| [PR #5](https://github.com/4441a/y10k/pull/5) `cursor/command-surface-a9fb` | Command surface layout fixes on desktop and phone (`src/styles.css`) |
| [PR #6](https://github.com/4441a/y10k/pull/6) `cursor/books-bar-net-a9fb` | Books and bar show the same net, `src/wsa/income.test.ts` |
| Branch `cursor/tactical-hud-dock-f72a` (no pull request) | Collapsible tactical HUD dock redesign (`src/wsa/hud.tsx`, `src/wsa/View.tsx`, `src/styles.css`) |

## Division of labour

| Who | Work |
| :--- | :--- |
| **Ionut Beldean** (owner, GitHub `4441a`) | Game concept, design direction, the Linguistics pillar and the encryption/decryption system. Git history shows every commit on `main` under `4441a` / BELDEAN: the playable galaxy, command bar, command dock, v1.00, the remembered rules, the live books, and hull buffs. The concept branch also carries owner edits (v1.00, siege, traffic, live books, hull buffs). |
| **Nhodianamv** (AI collaborator) | Concept README ([PR #1](https://github.com/4441a/y10k/pull/1)) and the tactical HUD dock redesign (branch `cursor/tactical-hud-dock-f72a`) |
| **Acroxdzqtaz** (AI collaborator) | `whitepaper.md`, planet and ship naming ([PR #2](https://github.com/4441a/y10k/pull/2)), the Diplomatic pillar design, and this README |

Git records agent commits as "Cursor Agent", so the agent names above come from the project record rather than from commit authors. The authors of PRs #3–#6 are not identified in the repository.

**Convention.** An agent that edits a file adds a comment with its name or id and the date, so other agents can see what changed, for example `<!-- updated by Acroxdzqtaz (2026-12-29): README rewrite -->`.

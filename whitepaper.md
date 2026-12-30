# Aether Relay (`wsa-game-core`) — Game Core Whitepaper

A dark sci-fi strategy client inspired by classic browser space empires. The simulation core lives in `src/core` and owns the tick loop, asset database, double-entry ledger, fog of war, planetary physics and vertical strata, three skill pillars, cryptography, diplomacy, markets, and AI empires. The HUD in `src/ui` is a reactive view over that state.

---

## 1. Core Game Loop

1. **Key Vault & Signed Action Chain:** Players unlock a local `secp256k1` keypair vault (`WalletModal`). Every player command is hashed with SHA-256 and appended to a verifiable signed action chain (`actionChain.ts`).
2. **Blind Start & Tick Progression:** Campaigns begin blind on homeworld **Meridian** and advance tick-by-tick (`Pause`, `Step`, `1x`, `2x`, `5x`).
3. **Fog of War & Cartography:** Sectors progress through four visibility states (`shroud` → `contact` → `explored` → `visible`). Training **Deep Space Cartography** unlocks the full Galaxy Map and Minimap overview.
4. **Planetary Strata, Power & Entropy:** Each world supports two of three vertical strata (`Deep`, `Surface`, `InSubstance`) and a physical medium (`crust`, `air`, `space`, `water`, `storms`). Players balance planetary **Power Potency vs. Consumption** (avoiding brownouts) and **Life vs. Entropy** (eventually tapping entropy for bonus fuel and energy).
5. **Production, Colonization & Fleet Warfare:** Ships are built in `Shipyard`s on Habitable or Desert worlds; new fleets are marshaled at `Fleet Command Yard`s (Desert Arid / Desert Tundra only) and dispatched on `move`, `scout`, or `colonize` missions under `Passive`, `Normal`, or `Aggressive` stances.
6. **Signals, Cryptography & Diplomacy:** `Listening Post`s capture subspace traffic. Training **Linguistics** progressively resolves headers and decrypts message bodies; training **Diplomatic** unlocks formal contact, treaties, non-aggression pacts, and alliances.
7. **Economy & Markets:** A double-entry ledger tracks taxes, facility/fleet upkeep, production, research, and planetary P&L. `Trade Hub`s open regional order books shared with autonomous AI empires.

---

## 2. Architecture: Sectors, Mechanics, Files & UI Windows

| Sector | Mechanics & Dynamics | Core / Store Files | UI Windows & HUD Surfaces |
| :--- | :--- | :--- | :--- |
| **1. Simulation & Game Loop** | Tick loop (`Pause`, `Step`, `1x`/`2x`/`5x`), campaign creation (start blind on Meridian), seeded RNG, entity queries, state store & React sync | `src/core/tick.ts`, `src/core/newGame.ts`, `src/core/types.ts`, `src/core/db.ts`, `src/core/rng.ts`, `src/store/gameStore.ts`, `src/ui/useGame.ts` | Top bar (`App.tsx`: tick counter, progress bar, speed controls, clock, focus pill) |
| **2. Map, Fog & Cartography** | Galaxy generation & quadrants, sensor coverage & fog-of-war shroud, fleet visibility, Deep Space Cartography unlock | `src/core/galaxy.ts`, `src/core/fog.ts` | `StarMap.tsx` (main canvas), `Minimap.tsx`, **Galaxy** (`galaxy`) window |
| **3. Planets, Physics & Strata** | Planet types, life & entropy dynamics, entropy harvesting, planetary power, vertical strata gating (which buildings, shipyards, and fleet marshaling each stratum allows) | `src/core/planetPhysics.ts`, `src/core/strata.ts`, `src/core/catalog.ts` | **Planets** (`planets`), **Planet** (`planet`) inspector, **Construction** (`construction`), Tactical HUD `PowerColumn` & `StrataDock` (`Cockpit.tsx`) |
| **4. Economy, Ledger & Market** | Resource production & tax rates, income previews, double-entry accounting ledger & planetary P&L, regional trade hubs, buy/sell orders, market intel | `src/core/economy.ts`, `src/core/ledger.ts`, `src/core/market.ts` | **Overview** (`overview`), **Accounting** (`accounting`), **Market** (`market`), Strategic/Unified `OverviewTable` dock (`Cockpit.tsx`) |
| **5. Fleets, Hangars & Combat** | Ship production queues, hangar attachment/transfers, fleet marshaling, fuel limits, movement (`move`/`scout`/`colonize`), scout detachment, stances, attack/defense combat resolution | `src/core/movement.ts`, `src/core/combat.ts`, `src/core/catalog.ts` | **Fleets** (`fleets`), **Fleet** (`fleet`) inspector, **Production** (`production`), Tactical HUD `FuelReadout` (`Cockpit.tsx`) |
| **6. Research & Skills** | Three skill pillars, research queues & cost/tick scaling, Linguistics power & Diplomacy power unlocks | `src/core/catalog.ts`, `src/core/commands.ts` | **Research** (`research`) |
| **7. Signals, Cryptography & Diplomacy** | Intercepted signals, header/body decryption tiers driven by Linguistics, scrambled-to-clear diplomatic mail, alliances, spying, espionage & combat reports | `src/core/signals.ts`, `src/core/crypto.ts` | **Comms / Signals** (`comms`), **Diplomacy** (`diplomacy`), **Alliance** (`alliance`), **Spying** (`spying`), **Messages** (`messages`), **Reports** (`reports`) |
| **8. AI Empires** | Autonomous AI empire building, ship production, fleet marshaling, and AI market order-book refreshes each tick | `src/core/ai.ts` | Visible via **Galaxy**, **Overview**, **Diplomacy**, **Market**, and **Reports** |
| **9. Wallet, Signed Chain, SKNS & STAT Lens** | `secp256k1` keypair vault lock/unlock, SHA-256 signed action chain & verification, SKNS treasury & unlockable HUD skins (`obsidian`, `solar`, `ghost`), STAT Lens telemetry | `src/core/cryptoWallet.ts`, `src/core/actionChain.ts`, `src/core/skns.ts`, `src/core/statLens.ts` | `WalletModal` lock screen (`Cockpit.tsx`), **Wallet & Chain** (`wallet`), **SKNS / Treasury** (`treasury`), **STAT Lens** (`statlens`), **Signed Feed** (`chain`) + Unified `signed-feed` dock |
| **10. Commands, Hotkeys & Shell** | All player command handlers, context-aware keyboard shortcuts, Tactical / Strategic / Unified commander modes, draggable/resizable windows, save/load/export, themes & sandbox boost | `src/core/commands.ts`, `src/core/commandsDb.ts`, `src/core/hotkeys.ts`, `src/core/persistence.ts` | `App.tsx` (mode switcher, theme selector, menu), `WindowFrame.tsx`, `panels.tsx`, **Game Notes** (`notes`), **Options** (`options`), **Help!** (`help`) |

---

## 3. Galaxy, Quadrants & Planets (5 Planet Kinds)

There are no separate star entities; the galaxy is a **10×8 grid of 80 quadrants (`A1`–`J8`, `900×720` map)** where each quadrant contains 0–3 procedurally named worlds in 5 visual colors (`Blue`, `Yellow`, `White`, `Red`, `Green`).

| Planet Kind | Allowed Strata | Medium | Slots | Fuel Ratio (Spice / Oil / Gas) | Entropy Baseline | Power Curve & Fleet Rules |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- |
| **Habitable** | `Surface` + `InSubstance` | `air` | 14 | 20% / 40% / 40% | 0.28 | Linear baseline (`base * (1 + 0.01 * strataLoad)`); builds ships (no fleet marshaling) |
| **Desert (Arid)** | `Deep` + `Surface` | `crust` / `space` | 11 | 50% / 40% / 10% | 0.36 | Cooling penalty (`1 - min(0.28, strataLoad * 0.015)`); **builds ships + marshals fleets** |
| **Desert (Tundra)** | `Deep` + `Surface` | `crust` / `space` | 11 | 10% / 35% / 55% | 0.41 | Thermal bonus (`1 + 0.12 * strataLoad^1.15 * 0.08`); **builds ships + marshals fleets** |
| **Oceanic** | `Deep` + `InSubstance` | `water` | 14 | 15% / 55% / 30% | 0.48 | Pressure curve (`1 + 0.04 * log2(2 + strataLoad)`); no shipyards |
| **Storm** | `Surface` + `InSubstance` | `storms` | 11 | 8% / 12% / 80% | 0.62 | Sinusoidal surge (`1.08 + 0.06 * sin(tick/3)`); no shipyards |

---

## 4. Resources & Fuels

- **Core Economy (5):** `Credits` (also displayed as `CRDT`), `Metals`, `Minerals`, `Energy`, `Research`.
- **Fuels (3):** `Spice`, `Oil`, `Gas`.
  - **Planetary Power:** Each world's fuel ratio feeds base potency via `fuelStock = spice*8 + oil*6 + gas*5`, combined with reactors (`+55`), power plants (`+42`), and orbital relays (`+12`). Excess entropy above baseline lowers potency and raises consumption, risking brownout.
  - **Fleet Propulsion & Upkeep:** Light craft (`Scout`, `Fighter`, `Bomber`) consume `Gas`; heavy combat hulls, `Colony Ship`, `Transporter`, and `Troop Carrier` consume `Oil`.

---

## 5. Building Structures (23 Total, by Role)

> **Colonization & Habitation Note:** There is no standalone colonization building—colonization is performed by building a `Colony Ship` at a `Shipyard`, marshaling it into a fleet at a `Fleet Command Yard`, and issuing a `colonize` order. Planetary morale and shelter are provided by `Bunker` and `Embassy`.

| Role | Building | Stratum (Medium) | Power Draw | Build Ticks | Function |
| :--- | :--- | :--- | :---: | :---: | :--- |
| **Energy Plants & Stations** | `Power Plant` | Surface | 1 | 2 | Surface power generation (+42 potency) |
| | `Subterranean Reactor` | Deep | 2 | 2 | Buried reactor (+55 potency) |
| | `Orbital Satellite` | InSubstance (`space`) | 6 | 2 | Space-medium sensor & power relay (+12 potency) |
| | `Entropy Tap` | Deep (any world) | 11 | 3 | Draws bonus fuel/energy from entropy (requires `Entropy Harvesting`) |
| **Research** | `Research Lab` | Surface | 11 | 2 | Produces research points |
| **Production & Colonization Pipeline** | `Factory` | Surface | 10 | 2 | Industrial output and credit yield |
| | `Shipyard` | Surface | 14 | 3 | Builds individual hulls (`Habitable` or `Desert` worlds) |
| | `Fleet Command Yard` | Surface | 15 | 3 | Marshals new fleet formations (`Desert Arid` or `Desert Tundra` only) |
| **Upper / Orbital / Medium Stations** | `Orbital Station` | InSubstance (`space`) | 12 | 3 | Orbital anchorage, sensors & +12 potency |
| | `Atmospheric Collector` | InSubstance (`air`) | 7 | 2 | Air-medium `Spice` & `Gas` collector |
| | `Abyssal Platform` | InSubstance (`water`) | 8 | 2 | Water-medium `Oil` & `Minerals` platform |
| | `Storm Harvester` | InSubstance (`storms`) | 10 | 2 | Storm-medium `Gas` & trace `Spice` harvester |
| **Resource & Fuel Extraction** | `Deep Core Extractor` | Deep | 9 | 2 | Draws `Metals` & `Minerals` from planetary crust |
| | `Metal Extractor` | Surface | 8 | 2 | Surface refinery for structural `Metals` |
| | `Mineral Extractor` | Surface | 7 | 2 | Surface mine for planetary `Minerals` |
| | `Spice Extractor` | Surface | 7 | 2 | Surface `Spice` harvest |
| | `Oil Extractor` | Surface | 7 | 2 | Surface `Oil` wells |
| | `Gas Extractor` | Surface | 7 | 2 | Surface `Gas` taps |
| **Habitation, Defense & Ops** | `Bunker` | Deep | 4 | 2 | Hardened stores and morale shelter |
| | `Vault` | Deep | 3 | 2 | Secures treasury reserves |
| | `Embassy` | Surface | 5 | 2 | Diplomatic bandwidth and morale |
| | `Listening Post` | Surface | 8 | 2 | Captures subspace transmissions |
| | `Trade Hub` | Surface | 7 | 3 | Opens a local market order book |

---

## 6. Ships & Units (11 Total)

| Ship / Unit | Role | ATK / DEF | Speed | Fuel Cap | Cargo | Sensor | Build Ticks | Upkeep Fuel |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `Scout` | Fast sensor picket | 2 / 2 | 46 | 220 | 4 | 78 | 1 | Gas |
| `Colony Ship` | Founds a new colony | 1 / 6 | 22 | 160 | 40 | 36 | 3 | Oil |
| `Troop Carrier` | Moves ground forces | 3 / 8 | 26 | 150 | 30 | 28 | 2 | Oil |
| `Transporter` | Bulk cargo hauler | 1 / 5 | 28 | 170 | 80 | 24 | 1 | Oil |
| `Fighter` | Screen interceptor | 6 / 3 | 40 | 120 | 2 | 30 | 1 | Gas |
| `Bomber` | Strike craft | 12 / 4 | 30 | 130 | 4 | 26 | 2 | Gas |
| `Frigate` | Escort warship | 16 / 14 | 28 | 160 | 10 | 40 | 2 | Oil |
| `Cruiser` | Line combatant | 28 / 26 | 24 | 180 | 16 | 48 | 3 | Oil |
| `Warship` | Heavy combat hull | 42 / 40 | 20 | 190 | 20 | 52 | 3 | Oil |
| `Battleship` | Capital ship | 70 / 68 | 16 | 210 | 28 | 60 | 4 | Oil |
| `Troops` | Planetary infantry | 1 / 2 | 8 | 40 | 0 | 4 | 1 | Credits only |

---

## 7. Skill Tree (31 Skills Across 3 Pillars)

### Technical Pillar (15 Skills)
- `Construction` (max 10) — Faster planetary builds and extra slots
- `Mining` (max 10) — Extractor yield for metals and minerals
- `Energy` (max 10) — Power plant output and grid stability
- `Propulsion` (max 10) — Fleet speed and lower ETA
- `Fuel` (max 10) — Fuel range and cheaper jumps
- `Production` (max 10) — Shipyard throughput and factory efficiency
- `Deep Space Cartography` (max 5, prereq `Sensors & Radar` 1) — Unlocks the full Galaxy Map and Minimap overview. The prerequisite sits in Linguistics.
- `Entropy Detection & Measurement` (max 5) — Reveals each surveyed planet's Entropy Index
- `Entropy Harvesting` (max 5, prereq `Entropy Detection` 1) — Draw fuel and energy from planetary entropy (enables `Entropy Tap`)
- `Laser` (max 10) — Beam weapon damage for combat fleets
- `Rockets` (max 10) — Missile payloads for bombers and cruisers
- `Shield` (max 10) — Defensive screens that absorb fire
- `Armour` (max 10) — Hull plating and troop survivability
- `Spying` (max 10) — Covert scans of foreign worlds
- `Counter-Spying` (max 10) — Detect and spoil hostile probes

### Linguistics Pillar (9 Skills)
Sensing lives here, not under Technical. The building is the Listening Array. It does not find a star by its light. It finds a neighbor because something next door is transmitting structure. A mind that never speaks is never charted by this pillar.

1. `Sensors & Radar` (max 10) — How far the Array listens. A neighbor is charted when the signal has the shape of speech, not because the star is bright.
2. `Signal Interception` (max 10, prereq `Sensors & Radar` 1) — The Array catches more traffic inside that reach.
3. `Signal Parsing` (max 5, prereq `Signal Interception` 1) — Zipf's test. A few tokens are constant and most are rare. That slope is a lexicon. Star noise fails it.
4. `Header Extraction` (max 5, prereq `Signal Parsing` 1) — Who, where, when. A sender who can transmit has a history. The body stays sealed.
5. `Cipher Analysis` (max 8, prereq `Header Extraction` 1) — The layer may be an engineered code, in the manner of Lincos, and not a mother tongue. Math and a repeated family come before a sentence.
6. `Frequency Decryption` (max 8, prereq `Cipher Analysis` 1) — The common tokens, by rank. Fragments start to look like words.
7. `Xenolinguistics` (max 8, prereq `Frequency Decryption` 1) — Map their words onto yours. You study the lexicon. You do not absorb it. It works only if they still talk about someone, somewhere, sometime. Hierarchy is a bet, not a promise.
8. `Semantic Reconstruction` (max 8, prereq `Xenolinguistics` 1) — Their cuts of the world are not yours. Clauses and conditions, not a glossary.
9. `Deep Cryptanalysis` (max 5, prereq `Semantic Reconstruction` 1) — Plaintext. A mind with no speaker never arrives here.

### Diplomatic Pillar (7 Skills)
- `First Contact Protocols` (max 5) — Open a channel once a foreign power is identified
- `Diplomatic Etiquette` (max 8, prereq `First Contact` 1) — Formal address and implied courtesy
- `Subtext & Intent Analysis` (max 8, prereq `Etiquette` 1) — Reveal stance, threats, and hidden conditions
- `Trade Treaties` (max 6, prereq `Etiquette` 1) — Negotiate structured trade pacts
- `Non-Aggression Pacts` (max 6, prereq `Subtext` 1) — Bind rivals to ceasefire and NAP terms
- `Alliance Charter` (max 5, prereq `NAP` 1) — Found or join a formal alliance
- `Cultural Fluency` (max 8, prereq `First Contact` 1) — Full comprehension of alien diplomatic register

---

## 8. Menu & HUD Layout

- **Top Bar (`App.tsx`):** `SUPREME COMMANDER` brand, Arena name, Commander + truncated wallet address, **3 Commander Mode buttons** (`Tactical` | `Strategic` | `Unified Cockpit`), Tick counter + progress bar, Speed controls (`Pause`, `Step`, `1x`, `2x`, `5x`), Theme selector (`Rigel Blue`, `Capella Crimson`, `Phad Classic`, plus unlockable SKNS skins `Obsidian Command`, `Solar Gold`, `Ghost Protocol`), `Key Vault` button, `FOCUS` indicator, and live clock.
- **Center Stage & Mode Docks:** Full-bleed interactive `StarMap` canvas with `Minimap` and draggable/resizable `WindowFrame` panels.
  - **Tactical** (and Unified): Left-side `PowerColumn`, `StrataDock`, and `FuelReadout`.
  - **Strategic** (and Unified): Docked compact `OverviewTable`.
  - **Unified Cockpit**: Adds the live `Signed Feed` dock.
- **22-Button Window Menu:** `Overview`, `Galaxy`, `Planets`, `Fleets`, `Construction`, `Production`, `Research`, `Market`, `Alliance`, `Diplomacy`, `Spying`, `Messages`, `Reports`, `Accounting`, `Comms / Signals`, `Wallet & Chain`, `SKNS / Treasury`, `STAT Lens`, `Signed Feed`, `Game Notes`, `Options`, `Help!` (plus context-opened `Planet` and `Fleet` inspectors).
- **Bottom Resource Bar:** Live totals and `+income / -upkeep` deltas for `Credits`, `CRDT`, `Metals`, `Minerals`, `Spice`, `Oil`, `Gas`, `Energy`, and `Research`, plus `STAT` lens award, `Pop / Hulls` & world count, and `UDP` / `CON` status LEDs.

---

## 9. Remembered for Y10K

Not in the match yet. Do not drop these.

- **Economy.** Worlds earn and spend. Income and upkeep stay visible. Trade between your own worlds is part of the economy, not a separate toy.
- **Tourism.** A living world can take visitors. Tourism is a yield on habitable worlds that have life, room, and a route.
- **Archaeology.** A used or ruined world can be dug. Archaeology reads what was there and can return finds. It is not the same as mining.
- **Transport routes.** Transport hulls do not wait for an order. They run a constant circuit between the worlds you hold, carrying cargo and, later, tourists. The route is visible. One ship on the circuit does not drag the war wings with it.
- **World marks.** A world must be readable at a glance:
  - **Yours** — solid cool ring.
  - **Adversary** — solid warm-red ring.
  - **Neutral** — dashed gold ring. An ally, or a holder who is not at war.
  - **Empty** — faint gray ring. Charted, nobody lives there.
  - **Used** — broken gray ring. Nobody holds it, but something was built or spent there.
- **Power is the work, not a separate plant.** Harvesting, refining, converting, transforming, transporting, and extracting each generate energy. A world that only mines is still making power. A route that only carries cargo is still making power. A refinery, a converter, and a dig do the same. This is the balance. A player who is behind in ships can still stay in the match by working the chain, because the chain itself feeds the grid. A player who only fights and does not work the chain runs short. No one job is the whole of power, so an uneven start does not decide the match.
- **Traffic is an arrival, not a ship.** Workers and transports are not orders. You place the work and the route, and they carry people and goods because the work exists, the way KeeperRL imps take the next job. Traffic is a cargo, a person, a visitor, or a find that actually lands this tick. That arrival feeds power and the yields that ride the route. A hull that only sits there is not traffic. A cut route, a full world, or nothing left to carry drops it. Past the room on a world, extra hulls queue and each one pays less.
- **Siege, as in Civilization V.** An adversary world has a wall: its life and its guns. Bombardment brings the wall down. It does not take the world. A hull has to land and take it once the wall is low, the way a melee unit takes a city. The world shoots back. After the fall the world is in resistance and its income is cut until that resistance ends. A ranged wing never captures by itself.
- **The books.** The catalog is the ledger. It lists the worlds you hold and the works on them — mines, labs, yards, guns, people — and the income or the consumption each one causes this tick. The net on that page is the same net as the bar. Reference plates stay under the books. They are not the books.
- **Ship stats and the buff zone.** A hull has a base stat. Three modifiers sit on top of it, and the sheet shows each one apart from the sum. Green is the world the wing is posted on. Ochre is the other hulls and the items riding with it. Artefact is a find from a dig. A wing underway keeps its base and its fittings. The planet line goes quiet until it is posted again. Archaeology is not in the match yet, so the find column is empty until a world actually yields one.


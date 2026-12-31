# Y10K — Concept README

**Web Space Alliance (WSA 2007 Remembrance)**  
**The Supreme Commander Control Center**

This is the complete game-design and vision document for Y10K. It describes what a commander sees, decides, and orders. It also records, without mixing the two, what the live match in this repository already lets you play, and what is still staged.

Read this first. Then open the match. Then, if you want the older Aether Relay prototype notes, read [`whitepaper.md`](whitepaper.md).

| Document | Role |
| :--- | :--- |
| **This Concept README** | Single source of truth for identity, systems, player experience, and the staged path |
| [`README.md`](README.md) | How to open and run the live match |
| [`whitepaper.md`](whitepaper.md) | Aether Relay (`wsa-game-core`) reference notes: deeper mechanics prototyped outside this playable canvas |

---

## 1. Identity and lineage

Y10K is a persistent, tick-based planetary empire. You sit in a Supreme Commander control center, look out over a living galaxy, and grow a civilization from one homeworld. The intended cadence is asynchronous: **1 tick = 1 real hour**. You log in, give orders, log out, and return later once those hours have resolved. The full cadence is in [section 3.1](#31-game-cadence).

The game remembers the classic 2005–2007 browser and client strategy game **Web Space Alliance**. Those years ran through named eras — **Phad**, **Alkes**, **Rigel**, and **Capella** — and they left a specific visual and command memory:

- A dark starfield galaxy, laid out as a readable field of worlds
- Glowing planets that you could pick, name, and hold
- Fleet trajectory lines drawn from origin to destination
- A live tick bar that made time feel shared and countable
- Dense tabular research, where every skill sat in a row you could scan
- Skinnable command chrome in blue, crimson, and classic palettes

Y10K keeps that remembrance and rebuilds it as a modern control center. The galaxy is alive: stars drift, worlds orbit, fleets draw their own course lines, and the command surface stays dense, tabular, and readable.

The working title on the live match is **Y10K**. The galaxy name on the bar is **Milky Way**. Home is **Sol**. The opening order in the match log is still the old promise: *One world. One colony ship. Take the map.*

---

## 2. Three-way synthesis — the Supreme Commander Control Center

Y10K is one control center assembled from three games. Each parent contributes a different job.

### 2.1 Web Space Alliance 2007 — the persistent empire

From WSA comes the spine of play:

- A planetary empire that advances tick by tick
- A dense command rail of worlds, fleets, research, and orders
- A fleet roster you can select, inspect, and send
- Resource flows you can watch as stocks and income
- Research as a long, readable table of levels and costs

You hold worlds. You raise works. You lay keels. You move a fleet. You take the next world, or you bind a rival by pact.

### 2.2 EVE Online, distilled — the spatial workspace

From EVE comes the commander’s desk, focused on planetary assets and resources rather than flying a single ship:

- A deep multi-window spatial workspace
- A sortable **Overview** of everything that matters right now
- Double-entry financial accounting
- Live order-book markets
- Asset memory: planets, stations, factories, ships, fleets, markets, known powers, mail, reports, notes
- Skill queues that train while you command
- Diplomatic and alliance structures

You are the commander of a civilization. Ships are assets. Worlds are balance sheets. Markets are regional books. Diplomacy is a skill, not a chat box.

### 2.3 Tiberian Sun — the tactical board

From Tiberian Sun comes the feel of a living tactical map:

- Black-shroud fog of war
- Local radar and sensor sweep
- Planetary power shown as **potency versus consumption**
- A tactical quick-build strata sidebar
- Harvester and fuel logistics
- Crisp map orders: select, arm a command, click a world

The galaxy is a board. Fog hides what you have not earned. Power is a bar you can read at a glance. Orders are short, armed, and confirmed on the map.

### 2.4 What the synthesis asks of the player

A full Y10K session should feel like this:

1. You wake on a homeworld with a thin local sensor picture.
2. You raise works, balance power, and train skills while ticks pass.
3. Scouts and listening posts push the shroud back.
4. You read intercepted traffic as it slowly becomes language.
5. You meet other powers, first as signals, then as names, then as treaties or wars.
6. You keep books, markets, fleets, and alliances in one control center.

---

## 3. How a match is meant to feel

You are a commander, not a pilot. The camera sits above a living galaxy. Stars ride slow currents and nudge one another. Worlds orbit. Black holes sit on the field as dark wells with bright disks. Your held worlds wear a box and a name. Your fleets draw a course when they are underway.

Time is countable. The match advances in ticks. While a tick is open, production, research, travel, and rival pressure continue. Income is a rate, not a one-time gift: every tick pays what your worlds can actually produce, then charges what your empire costs to keep.

### 3.1 Game cadence

Y10K is tick-based and asynchronous: **1 tick = 1 real hour**.

You log in, read what the last hours did, give orders and make changes, then log out. Fleets keep flying, works keep rising, decryption passes keep running, and rival empires keep acting while you are away. You come back a few hours later, once those moves have resolved, and decide again.

A decryption pass takes two ticks, so a sealed letter is a two-hour wait, and a stubborn message can take many hours of refinement. See [section 7](#7-cryptography-linguistics-and-partial-understanding-comms).

A late joiner may be dozens or hundreds of hourly ticks behind a galaxy that started without them. That gap is why Prepopulation keeps unclaimed seats playing from tick 1. See [section 5A](#5a-prepopulation-bot-takeover).

The live match in this repository still offers Pause, 1x, and 2x so a local session can be watched in minutes. That local speed is a playtest convenience. The intended galaxy clock is one tick per real hour.

Every important choice is an order:

- Select a world or a fleet
- Arm a command
- Click the destination or the work
- Confirm

The control center answers in the same language every time: a short log line, a changed stock, a new course on the map, a research level that ticked up.

---

## 4. Interface, HUD, and tactile feel

The command surface is a tactical instrument. It is meant to be scanned, not admired.

### 4.1 Bold titles, indented lined rows

The dock is a vertical tree. Each major desk — **FLEETS**, **ORDERS**, **WORLDS**, **CONSTRUCTION**, **RESEARCH** — opens as a bold all-caps title. Under an open title, rows sit indented, with a hairline under each row and a guide line down the left of the branch.

This replaces sprawling overlapping columns. You open one desk, read its rows, and close it. Nested rows (a fleet’s hull counts, a catalog branch) stay inside the same tree.

### 4.2 Razor-sharp geometry

Every command surface uses square corners. There is no rounded chrome. The geometry is 90-degree tactical: bars, docks, tabs, hints, and rows all meet as hard edges.

### 4.3 Hover, cursor, and touch

Interactive controls use a custom gold crosshair. Hover paints a crisp gold bar on the left edge of the control and nudges the row a single pixel, so the surface feels like a detent rather than a fade. Pressed and selected rows keep that gold bar. On devices that support it, a short touch pulse fires when a control is pressed.

The galaxy canvas uses the same crosshair, so aiming at a world or a fleet feels like using a sight.

### 4.4 Collapsible dock

The command dock can hide down to a small **DOCK** tab in the corner. With the dock closed, the living galaxy fills the viewport on desktop and on a phone. **HIDE** and **DOCK** sit on the bar so the map can stay the main instrument.

On a narrow screen the dock starts closed. The bar stacks: stocks on top, orders underneath, hide control at the right.

### 4.5 Mouse and context-sensitive hotkeys

The match is fully mouse-driven:

| Gesture | What you do |
| :--- | :--- |
| Drag | Pan the galaxy |
| Wheel or pinch | Zoom toward the pointer |
| Click a fleet | Select that wing |
| Double-click a fleet or world | Jump the camera to it |
| Click a world | Select it; if an order is armed, send the fleet there |
| Arm Move / Patrol / Waypoint, then click a world | Issue that order |
| Enter | Confirm the armed order on the selected world |
| Escape | Cancel the armed order |

Hotkeys follow focus. Number keys **1–9** recall fleet groups. **Ctrl** or **Cmd** with a number binds the selected wing to that group. The intended full design goes further: when Overview, Market, Research, or the galaxy viewport has focus, the same keys change meaning so the commander never leaves the desk they are using.

Right-click, or a long press on a touchscreen, opens a short menu on that world or wing. The menu lists hull kinds and only the acts that kind can do. The order names one wing. The other wings keep their own courses. The bar can still arm Move, Patrol, or Waypoint for the wing the camera is on.

### 4.6 The live command bar

On the live match the top bar shows:

- **Y10K** and the galaxy name
- Credits, minerals, crystals, and gas, each with its income rate
- The selected wing’s name and role
- **PAUSE**, **1X**, **2X**
- **SAVE** and **LOAD**
- **MOVE**, **PATROL**, **WAY**, **FILE**, **PACK**, **STOP**
- **HIDE** / **DOCK**
- The latest order note

When an order is armed, a gold hint appears: the order name, *click a world*, and *Enter confirms*.

### 4.7 Complete HUD and window inventory

The full control center is a set of named desks. Some are live on the current match. Others are catalogued as reference, or staged for later.

| Desk | What the commander uses it for | Live match today |
| :--- | :--- | :--- |
| **Overview** | Sortable picture of worlds, fleets, stocks, and threats | Partial: stocks on the bar; worlds and fleets in the dock |
| **Galaxy** | The living map, minimap, selection, course lines | Live |
| **Planets** | Held worlds, kinds, works, and local state | Live list of held worlds |
| **Fleets** | Roster, hull counts, speed, cargo, sensors, formation | Live |
| **Construction** | Raise works on the selected held world | Live for mines, labs, yards, ground guns |
| **Production** | Lay keels when the selected world has a yard | Live for five hulls |
| **Research** | Train skill levels against credits | Live for the fifteen match lines |
| **Market** | Regional order books opened by trade hubs | Catalog / staged |
| **Accounting** | Double-entry books: income, upkeep, net per tick | Partial: stocks and rates; full ledger staged |
| **Alliance** | Charter, members, shared worlds and fleets | Catalog / staged |
| **Diplomacy** | First contact, etiquette, treaties, pacts | Catalog / staged |
| **Spying** | Covert scans and counter-spy work | Catalog / staged; a spy action exists in match rules |
| **Comms / Signals** | Intercepted subspace traffic | Catalog / staged |
| **Messages / Email** | Diplomatic mail | Catalog / staged |
| **Chat Boxes** | Live commander channels once powers are known | Staged |
| **Reports** | Espionage and combat reports | Catalog / staged |
| **Wallet & Signed Ledger** | Key vault and the chain of signed orders | Catalog / staged; a wallet tag is created and unused |
| **SKNS Treasury** | Skins and treasury spend | Catalog / staged |
| **Game Notes** | The commander’s own page | Catalog / staged |
| **Options** | Speed, theme, save of the match | Partial: speed, save, load on the bar |
| **Help** | Hold a world. Build. Lay keels. Move a fleet. Take the next world, or bind it by pact. | Catalog help line |
| **STAT Lens** | Operational telemetry and awards | Catalog / staged |
| **Signed Feed** | The running order log | Live as the match log |

The dock also holds **GROUPS** (nine recall slots), **ECONOMY** (stocks), and **CATALOG**. Catalog rows are marked **REF**. They teach the intended empire. They do not issue live orders.

---

## 5. Blind start, fog of war, and exploration

### 5.1 The intended opening

A full Y10K campaign begins **blind**.

You hold one homeworld. Around it the galaxy is black shroud. You do not start with a complete map of every star. You start with local planetary sensors: the world under your feet, the near sky, and whatever a scout or a listening post can actually hear or see.

Other empires are unseen and unreachable until one of two things happens:

- A scout, fleet, or sensor physically discovers them
- A listening post intercepts a subspace signal that proves someone else is transmitting

Until that discovery, there is no player list, no diplomatic mail, and no chat. The galaxy feels empty because you have not earned the right to see it.

### 5.2 What lifts the shroud

Visibility is earned in layers:

| Source | What it reveals |
| :--- | :--- |
| Homeworld sensors | The local neighborhood around worlds you hold |
| Active scouts | A moving sensor envelope that paints what the scout passes |
| Listening Array *(proposed working name)* | Subspace traffic in range; captured traffic also lifts fog enough to know someone is out there |
| **Sensors & Radar** *(Technical)* | Wider antenna range and sharper sensitivity on every Array |
| **Signal Interception** *(Technical)* | How much of the traffic in range the Array actually catches |
| **Deep Space Cartography** | The full Galaxy Map and the minimap overview |

Until Deep Space Cartography is researched, the galaxy map is a privilege, not a birthright. You command from local sensors, scout reports, captured traffic, and whatever the shroud has already given back. Hardware decides what is heard and from where. Linguistics decides what that traffic means. See [section 6.1](#61-technical-pillar), [section 6.2](#62-linguistics-pillar--xenolinguistics-crew-and-layered-cryptography), and [section 7](#7-cryptography-linguistics-and-partial-understanding-comms).

### 5.3 Visibility states

The intended fog model uses four states:

1. **Shroud** — black. You do not know what is there.
2. **Contact** — something is present: a signal, a sensor ping, a course line.
3. **Explored** — you have been there or scanned it; the terrain remains, the live picture may fade.
4. **Visible** — a current sensor, scout, or held world is watching it now.

Fleets you cannot see do not draw on your map. Worlds you have not surveyed do not offer their true kind, power, or owner.

### 5.4 The live match today

v1.00 opens blind. You see your own star and the worlds of any star a wing of yours has reached. Everything else stays dark, including rival wings that are not in a charted star. A scout sent into the dark charts the next nearest star when it arrives. Listening posts and the Deep Space Cartography gate are still the intended design. They are not what opens the map today. Arriving does.

### 5.5 How this sits with Prepopulation

Blind start and fog of war govern play after a commander is seated. **Prepopulation (Bot Takeover)** is the late-join path at the galaxy portal: a one-time look at the present tick, with fog covering only empires already held by human players, and every still-available bot empire left visible so the newcomer can inspect and take one over. After that choice, the taken empire becomes human-controlled, future newcomers see it under fog, and the commander plays forward under the same shroud, charting, and command rules as everyone else. The full portal flow is in [section 5A](#5a-prepopulation-bot-takeover).

---

## 5A. Prepopulation (Bot Takeover)

Prepopulation is how a running galaxy stays fair when commanders arrive on different ticks. It is a seating rule at the portal. After the seat is taken, the match uses the ordinary fog of section 5.

### 5A.1 Why it exists — late-join balance

Every empire slot in a galaxy begins at tick 1 with one home planet and one colony ship. Players join a running galaxy or server at different times. Because **1 tick = 1 real hour** ([section 3.1](#31-game-cadence)), a late joiner may be dozens or hundreds of hourly ticks behind. A latecomer who started fresh on that late tick, with only a homeworld and a colony ship, would be hopelessly behind early players who have already expanded, built, and evolved.

The galaxy therefore keeps every slot alive from the first tick. A commander who arrives later inherits a living empire that has already been played forward, rather than a lonely start on an old clock. Bot empires also send traffic, so a newcomer's signal archive is not empty once the Array is listening.

### 5A.2 How Prepopulation works

Unclaimed player slots are prepopulated and actively played by bots from tick 1. Those bot empires expand, build, and evolve alongside human commanders, so the galaxy stays balanced and alive while seats wait for a person.

A bot empire is a real seat: worlds, fleets, works, and a standing that has grown with the tick. The seat has been played forward from tick 1, so a latecomer inherits a living empire on the present clock.

### 5A.3 Galaxy portal and start-game flow

When a new player enters at the **galaxy portal / start game**, they can choose the **Prepopulation** option.

Choosing Prepopulation grants a **one-time view of the whole galaxy at the present tick**. That view shows the live state of players and bots as the galaxy stands now.

Fog of war during this selection is asymmetric:

| What the newcomer sees | Why |
| :--- | :--- |
| **Empires already taken over by human players** | Covered by fog of war, protecting active human positions and intel |
| **Available bot empires** | Visible beyond the fog of war, so the newcomer can judge a seat before taking it |

The incoming player can select and inspect each available bot empire: its standing, its worlds, and its situation. After that inspection, the player chooses one bot empire to **take over**.

This portal view is the one-time exception named in section 5.5. It does not remain open after the seat is taken.

### 5A.4 After takeover

Once the player takes over the chosen bot empire, that empire becomes human-controlled. From that moment it is shielded under fog of war from future newcomers, the same way every other human-held empire is shielded.

The player then plays forward under standard fog-of-war and command rules: local sight, charting by arrival or sensors, and the desks of the control center. The bot that held the seat steps aside. The commander inherits the empire as it stood at takeover and continues from the present tick.

### 5A.5 Live match today

The live match in this repository still opens as a local campaign: one homeworld, one colony wing, and rival pressure. The galaxy portal, bot-played seats, the one-time selection view, and human takeover of a bot empire remain the intended late-join design, staged for a later seating pass.

---

## 6. Three-pillar skill system

Research is how a commander grows. Skills sit in three pillars. Technical skill wins the board and holds the listening hardware. Linguistics staffs that hardware, decrypts, and translates. Diplomacy turns contact into durable arrangements. Sensing stays in Technical, separate from listening. Elements of the Listening Array sit in both pillars: the station in Technical, the crew in Linguistics.

The live match currently trains a fifteen-line table drawn from classic WSA research: Construction, Environment, Population, Energy, Mining, Waves, Fuel, Propulsion, Production, Laser, Rockets, Shield, Armour, Spying, Counterspy. Each study costs credits that rise with the current level. The three-pillar tree below is the intended full system, and it already appears in the catalog as reference.

### 6.1 Technical pillar

Technical skills build, move, sense, fight, and hide. Sensing stays in Technical, separate from listening.

Technical holds the station hardware:

- The **Listening Array** building on a held world
- Its antenna field, which is range
- Receivers and direction finders as upgradable components
- Its power draw

**Sensors & Radar** sets range and sensitivity. **Signal Interception** sets how much traffic is caught. **Counter-Spying** detects taps on your own lines. Hardware decides what is heard and from where. Drive echoes give position only, never meaning.

| Skill | What it changes for the commander |
| :--- | :--- |
| **Construction** | Faster planetary builds and more room to raise works |
| **Mining** | Higher extractor yield for metals and minerals |
| **Energy** | Stronger plants and a steadier grid |
| **Propulsion** | Faster fleets and a shorter arrival time |
| **Fuel** | Longer range and cheaper jumps |
| **Production** | Faster yards and more efficient factories |
| **Sensors & Radar** | Range and sensitivity of the Listening Array and its antenna field |
| **Signal Interception** | How much traffic in range the Array actually catches |
| **Deep Space Cartography** | Unlocks the full galaxy map and minimap; needs Sensors & Radar |
| **Weapons & Defense** | The combat family: beam damage, missile payloads, screens that absorb fire, hull plating |
| **Spying** | Covert scans of foreign worlds |
| **Counter-Spying** | Detects taps on your own lines, and spoils hostile probes |
| **Entropy Detection & Measurement** | Reveals a surveyed world’s Entropy Index |
| **Entropy Harvesting** | Draws bonus fuel and energy from entropy; enables the Entropy Tap |

In the Aether Relay reference tree, Weapons & Defense is split into Laser, Rockets, Shield, and Armour. The player-facing technical family is: build faster, fly farther, hear farther, catch more traffic, hit harder, hide better, chart the map, and eventually read and tap a world’s entropy.

### 6.2 Linguistics pillar — xenolinguistics, crew, and layered cryptography

Linguistics holds the crew: listeners who staff each Array and gain experience. Linguistics covers **xenolinguistics** and **layered cryptography**. Sensing hardware stays in Technical.

The Array is still the device where signals are **captured, sorted, decrypted, decoded, interpreted, and understood or confirmed**. Capture and direction belong to the station. Meaning belongs to the crew. The proposed working name is **Listening Array**. The owner did not name it; that name is a proposed default.

| Skill | What it changes for the commander |
| :--- | :--- |
| **Signal Parsing** | Noise separates from structured traffic |
| **Header Extraction** | Sender direction, time, size, and type become readable while the body stays sealed |
| **Cipher Analysis** | The crew can attack a sender's encoding layer |
| **Frequency Decryption** | Revealed fragments begin to look like words |
| **Xenolinguistics** | An alien or bot lexicon maps onto operational language |
| **Semantic Reconstruction** | Clauses and conditions rebuild into literal meaning |
| **Deep Cryptanalysis** | The highest reading of intercepted comms, including name confirmation |

A veteran crew learns players' **fists** — sending habits — even through scramblers, and drives attribution from **Unknown** to **Suspected**, **Probable**, and **Confirmed**.

Linguistics level is also the reading ladder in [section 7](#7-cryptography-linguistics-and-partial-understanding-comms): there are **7 layers / levels**. You do not jump from ciphertext to a briefing. You earn each layer, wait two ticks for a pass, and refine what is still hidden.

### 6.3 Diplomatic pillar

Diplomacy is how a known power becomes a counterpart.

| Skill | What it unlocks |
| :--- | :--- |
| **First Contact Protocols** | Open a channel once a foreign power is identified |
| **Etiquette** (Diplomatic Etiquette) | Formal address and implied courtesy |
| **Subtext & Intent Analysis** | Stance, threats, and hidden conditions |
| **Trade Treaties** | Structured trade pacts |
| **Non-Aggression Pacts** | Ceasefire and non-aggression terms |
| **Alliance Charter** | Found or join a formal alliance; follows a non-aggression pact |
| **Cultural Fluency** | Full comprehension of an alien diplomatic register |

A commander can intercept a message with Linguistics and still fail to understand what the other power *means*. That split is deliberate. See the next section.

---

## 7. Cryptography, linguistics, and partial-understanding comms

Signals from other players can be decrypted depending on the level of cryptographic encoding they used. There are **7 layers / levels**. Technical holds the Listening Array hardware. Linguistics holds the crew that reads what the Array catches. Diplomacy still decides whether a readable letter is fully meant.

Owner rules in this section are marked as such. Anything inferred beyond those rules is marked **proposed default**, so the owner can tune it.

### 7.1 The Listening Array — hardware and crew

**Proposed default — working name: Listening Array.** The owner did not name the building.

The Array is the station on a held world. Its antenna field is how far you hear. Sensors & Radar sets range and sensitivity. Signal Interception sets how much traffic is caught. Receivers and direction finders are upgradable components. The station draws power. Captured traffic also lifts fog: you learn that someone is out there before you see them. Drive echoes give position only.

**Proposed default — upgrades.** Hardware upgrades extend range, add receivers, and add parallel decryption slots, so more than one sealed signal can be worked in the same two-tick window. Crew experience sits on the Linguistics side of the same Array.

The commander watches this flow:

1. **Hear.** The Array picks up a transmission within range.
2. **Cross bearings.** Two Arrays, or one Array and an Echo Buoy, give a fix. A single bearing is a direction, not a place.
3. **Filter-room rule.** Two agreeing reports are required before the contact is treated as real.
4. **Decrypt.** The crew attacks the cipher. This is the two-tick pass. Effective reading is crew skill minus the target's scrambler.
5. **Classify.** The signal is tagged by type: fleet order, trade, diplomatic letter, broadcast, or drive echo.
6. **Attribute and log.** The crew names the sender as Unknown, Suspected, Probable, or Confirmed, and the incident is logged.

Inside decryption, the older six reading stages still apply: capture, sort, decrypt, decode, interpret, and understood or confirmed. Linguistics gives the literal meaning. Diplomacy adds intent and tone. Low Diplomacy still leaves clauses ambiguous.

### 7.2 Sender side — encoding layer

**Proposed default.** Every outgoing message is sealed at an encoding layer from 1 to 7.

- You cannot seal above your own Linguistics level.
- Higher layers cost more power.
- Sealing at layer 5 or higher delays sending by one tick.
- Plain broadcasts (layer 0) are readable by anyone in range.

The sender chooses how hard the letter is to read. The reader pays in Linguistics, power, and hours.

### 7.3 Reader side — effective level

Effective reading on a pass is **crew skill minus the target's scrambler**.

**Proposed default — how that subtraction is counted.** Your effective reading level on a message equals your Linguistics level, minus one for every scrambler layer the sender sealed above your level.

- You are level 6 and the letter is sealed at layer 7, so you read it at level 5.
- You are level 3 against layer 7, so you get nothing past headers.
- Below effective level 1 you see only headers (sender direction, time, size, type). Headers still come before content.

### 7.4 The seven-level ladder

Owner levels are marked. Levels 0, 4, 5, and 7 are **proposed defaults**.

| Level | What you read |
| :--- | :--- |
| **0** *(proposed)* | Headers only; body stays ciphertext |
| **1** *(owner)* | Decrypts 5% of the message, as random single words (names included) |
| **2** *(owner)* | Decrypts 25% of the text, revealed in whole sentence blocks |
| **3** *(owner)* | Each verb has a 50% chance to decrypt; sentence-block reveals from level 2 carry on |
| **4** *(proposed)* | All verbs, plus about half the nouns and numbers; sentence shape is clear |
| **5** *(proposed)* | About 90% of text; names and exact coordinates or quantities still masked |
| **6** *(owner)* | The whole text is readable, but names are hashed out with SHA-256 |
| **7** *(proposed)* | Full plaintext with real names, and the sender's wallet signature verified so you know it is genuine and untampered |

### 7.5 Two-tick passes and refinement

A decryption pass takes **two ticks**, and you can refine the encrypted text by trying multiple times.

Because 1 tick = 1 real hour, one pass is a two-hour wait. You log out, come back, and see what the pass revealed.

**Proposed default — refinement.** Words revealed on earlier passes stay revealed. Each new pass rolls again only on the still-hidden parts, so a level-1 or level-3 reader slowly fills the message in over many hours.

**Proposed default — limits.** Each pass costs power from the Array's world. A level can never reveal more than its own ceiling: a level-2 reader cannot reach full text no matter how many passes.

**Proposed default — archive.** Captured signals are kept in a signal archive so you can return to them later after leveling up.

### 7.6 Name hashes and confirmation

**Proposed default, built on the owner's level-6 hash rule.** At level 6 the same name always produces the same SHA-256 hash, so you can tell that two letters mention the same person or world without knowing who it is. That hash is a fingerprint.

When you discover a name elsewhere — exploration, a treaty, a scout report — the Array can hash it and check. If it matches, the name is **confirmed** and unmasked in every archived message. This is what the confirmed stage means.

### 7.7 Incoming messages — Linguistics versus Diplomacy

When another empire messages you, two skills share the work.

- **Linguistics** recovers the literal text.
- **Diplomacy** recovers the diplomatic meaning: courtesy, conditions, threats, and true intent.

If Diplomacy is too low, comprehension falls back to Linguistics alone. You receive a **partially understandable literal message**. Diplomatic clauses, conditions, and true intent stay redacted or ambiguous. You can read the words and still miss the offer, the warning, or the trap.

Advancing Diplomacy unlocks full comprehension, intent reading, and treaty replies. First Contact opens the channel. Etiquette lets you answer in the right register. Subtext shows what was left unsaid. Cultural Fluency makes the whole diplomatic register available.

This is why the two pillars stay separate. A cryptographer can hand you a transcript. A diplomat can tell you what the transcript is for.

### 7.8 Interplay with other systems

**Proposed default.**

- Captured traffic can reveal fleet movements and trade before you have the galaxy map.
- Counter-Spying detects taps on your own lines. Spying can still spoil or expose a rival's traffic.
- Bot empires from Prepopulation send traffic too, so a newcomer's archive is not empty.

### 7.9 Precedents

The split between station hardware and listening crew follows two historical services.

**WWII Y-service.** British Y-stations kept antenna fields, receivers, and HF/DF direction finders. Wren operators copied traffic and learned enemy operators' fists, the sending habits that stayed recognisable even when the text itself was cipher. Direction finding gave a position. The meaning of the groups was a separate job. Sources: Bletchley Park, [Y Station interception](https://www.bletchleypark.org.uk/about-y-stations/work-at-the-y-stations/y-stations-interception/) and [Y Station direction finding](https://www.bletchleypark.org.uk/about-y-stations/work-at-the-y-stations/y-stations-direction-finding/); BBC People's War, [The Listeners: WRNS Listening Posts](https://www.bbc.com/history/ww2peopleswar/stories/03/a2059003.shtml).

**SOSUS.** The Sound Surveillance System laid hydrophone arrays on the ocean floor and ran the cables to shore stations. Analysts at those stations read the traces, classified contacts, and logged them. The hydrophones heard. The analysts decided what the sound was. Sources: U.S. Naval Institute, [66 Years of Undersea Surveillance](https://www.usni.org/magazines/naval-history/2021/february/66-years-undersea-surveillance); Naval Submarine League, [Remembering SOSUS, Part II](https://archive.navalsubleague.org/2007/remembering-the-sound-surveillance-system-sosus-part-ii).

### 7.10 Live match today

The catalog describes Comms, Messages, Diplomacy, and the Linguistics chain. The live match does not yet intercept traffic, run two-tick decryption passes, or redact mail. Those desks are staged. The Listening Array hardware, the listening crew, and the 7-level ladder are planned work; see [section 15](#15-phased-roadmap--stages-1-through-5).

---

## 8. Crypto wallet identity, signed actions, and the dual-token economy

### 8.1 Wallet as player identity

A commander’s identity is a cryptographic wallet.

- The key family is **secp256k1**.
- Orders and identity material are hashed with **SHA-256**.
- You may log in with an existing private key, or generate a new private key, public key, and address.

The address is the player ID. There is no separate account name required to *be* a commander. The key is the commander.

The live match creates a short wallet tag when a campaign starts. That tag is not yet shown, unlocked, or used to sign orders.

### 8.2 Cryptographically signed in-game actions

In the full design, every mutating order is signed with the player’s key and appended to a verifiable action ledger.

What the commander experiences:

- Unlock the key vault
- Issue an order
- See that order appear on a signed feed
- Later verify that the chain of orders is intact

The live **SIGNED FEED** is the match log: build, keel, study, move, colonize, siege. It is the right desk for that future chain. It is not yet a signed chain.

### 8.3 AI economic and operational statistical lens

A statistical engine watches the match through an operational lens. It scores play. It does not read personality.

The lens evaluates:

- Economics: income, upkeep, reserves, waste
- Production-to-destruction ratio: what you built versus what you lost
- Intelligent tactical maneuvers: useful movement, scouting, and engagement
- Power and logistics efficiency: grids that hold, fleets that arrive fueled
- A composite operational score

The lens is strictly economic and operational. It is not psychometry. It does not claim to know who you are. It measures how the empire is being run.

### 8.4 Two tokens

| Token | What it is | How it moves |
| :--- | :--- | :--- |
| **CRDT** (Credit Token) | The credit unit of the empire | Pegged to in-game credits at **1 CRDT = 1,000 Credits**. Displayed CRDT = credits / 1000 |
| **STAT** (Statistics Token) | Awarded by the operational lens for strong play and efficiency | Spendable in-game to buy **SKNS** (visual and HUD skins). Designed with exchange-tradable tokenomics |

Credits remain the everyday purse for study, works, and upkeep. CRDT is the same wealth shown in token scale. STAT is earned by running a tight empire. SKNS are the skins that STAT can buy: command palettes beyond the classic blue, crimson, and classic WSA looks. The reference treasury names three unlockable skins: Obsidian, Solar, and Ghost.

The live match spends and shows **Credits**, **Minerals**, **Crystals**, and **Gas**. CRDT, STAT, and SKNS are catalogued and staged.

---

## 9. Core resources, asset database, and accounting

### 9.1 Resources

The full empire runs on a wide stock list. The live match currently runs on a shorter one. Both are listed so the two economies stay distinguishable.

**Intended full stocks**

| Stock | Role |
| :--- | :--- |
| **Credits** / **CRDT** | Treasury, study, trade, upkeep |
| **Metals** | Structural industry and hulls |
| **Minerals** | Extraction and construction |
| **Spice** | A fuel; conversion ratio depends on planet type |
| **Oil** | A fuel; heavy hulls and many yards drink it |
| **Gas** | A fuel; light craft drink it |
| **Populations** | Tax base, morale, and world capacity |
| **Fleets** | The mobile force: hulls, cargo, sensors, stance |
| **Research Points** | The pace of skill training |
| **Planetary Power** | Potency versus consumption on each world |
| **Energy** | The usable output of fuels, plants, and life |

**Live match stocks**

| Stock | Role today |
| :--- | :--- |
| **Credits** | Research and the treasury display |
| **Minerals** | Mines, yards, ground guns, and keels |
| **Crystals** | Labs |
| **Gas** | A live stock with its own income rate |
| **Research** | A running point count as levels are trained |

On the live map, world hue still hints at yield: mineral worlds pay mines harder, spice worlds pay labs harder, fuel worlds pay gas harder, habitat worlds are the usual home.

### 9.2 Asset memory

The full control center keeps a persistent database of everything the commander owns or has learned:

- Planets and stations
- Factories, yards, and other works
- Ships and fleets
- Markets
- Visible players and known powers
- Chat boxes
- Messages and email
- Reports
- Notes

If you discovered it, built it, or were sent it, the desk can find it again.

### 9.3 Double-entry ledger

Accounting is a live double-entry ledger. Each tick writes:

- **+ income** from taxes, extractors, factories, and trade
- **− upkeep** from facilities, fleets, and research
- **net** for the empire and for each planet

The commander can open Accounting and read a planetary profit-and-loss sheet, not only a single credit total. The live bar already shows stocks and income rates. The full ledger is staged.

---

## 10. Planetary specialization, station strata, and power / life / entropy

Worlds are not interchangeable tiles. Geography decides what a world can become.

### 10.1 Ship versus fleet building

| Work | Where it may be raised |
| :--- | :--- |
| **Individual ships** (shipyards) | Desert planets (**Tundra** or **Arid**) and **Habitable** planets |
| **Fleets** (full formations / Fleet Command Yards) | **Strictly** Desert planets (**Tundra** or **Arid**) |

A habitable world can lay keels. Only a desert world can marshal a new fleet formation. Oceanic and storm worlds do not host shipyards in the reference design.

Colonization has no standalone colony building. You build a colony ship, marshal it into a fleet, and issue a colonize order on an empty world.

### 10.2 Three station strata and the two-of-three limit

Every world is built in vertical layers:

| Stratum | What it is | Typical works |
| :--- | :--- | :--- |
| **Deep (Underground)** | Buried industry and hardened stores | Reactors, deep extractors, bunkers, vaults, entropy taps |
| **Surface (On-Plane)** | The working face of the world | Plants, labs, factories, yards, embassies, listening posts, trade hubs |
| **In-Substance (Geospatial)** | Stations in the world’s own medium | Satellites in **air**, **space**, **water**, or **storms**, depending on the planet |

Most planets can hold **only two of the three strata**. That limit is the specialization engine. A world that can go deep and stand on the surface cannot also hang stations in its medium. A world that can stand on the surface and hang stations in air or storm cannot also bury a deep works. Commanders choose worlds for the two layers they need, then accept the layer they cannot have.

### 10.3 Planet kinds in the reference design

The Aether Relay reference uses five strategic kinds:

| Kind | Allowed strata | Medium | Fuel lean (Spice / Oil / Gas) | Power character | Ships and fleets |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Habitable** | Surface + In-Substance | Air | Balanced toward oil and gas | Linear baseline | Builds ships; does not marshal fleets |
| **Desert (Arid)** | Deep + Surface | Crust / space | Spice-heavy | Cooling penalty as load rises | Builds ships and marshals fleets |
| **Desert (Tundra)** | Deep + Surface | Crust / space | Gas-heavy | Thermal bonus as load rises | Builds ships and marshals fleets |
| **Oceanic** | Deep + In-Substance | Water | Oil-heavy | Pressure curve | No shipyards |
| **Storm** | Surface + In-Substance | Storms | Gas-dominant | Surge that rises and falls with the tick | No shipyards |

### 10.4 Planet kinds on the live map

The living galaxy currently paints ten visual kinds in a fixed orbital chain. These are the worlds you actually click today:

| Kind | Belt | Hue | What the map tells you |
| :--- | :--- | :--- | :--- |
| **Scoria** | Inner | Mineral | Small cinder, close to the star |
| **Nimbus** | Inner | Fuel | Thin gas veil |
| **Glint** | Inner | Fuel | Fast inner runner |
| **Littoral** | Warm | Habitat | Shore world; the usual start |
| **Ochre** | Warm | Mineral | Dry mine world |
| **Cinder** | Mid | Mineral | Burnt rock, heavier than ochre |
| **Zephyr** | Outer | Fuel | Broad, slow gas world |
| **Aureate** | Outer | Fuel | Fat outer payworld |
| **Pelagic** | Far | Habitat | Deep water, large and slow |
| **Brine** | Far | Habitat | Salt sea, last in the chain |

Stars also have scale: dwarf, sun, giant, and elder. Sol is a sun-class star. The intended empire design will bind these visual kinds to the strategic kinds, strata, and fuel ratios above.

### 10.5 Power in potency versus consumption

Every building draws from planetary power. The commander reads a world as two numbers that must stay in balance:

- **Potency** — what the world can supply from fuels, plants, reactors, and relays
- **Consumption** — what the raised works actually draw

If consumption outruns potency, the world browns out. Works slow or fail. Different planet types use different power-consumption mathematics: a habitable world scales gently, an arid desert pays a cooling penalty, a tundra desert gains a thermal bonus, an ocean world follows a pressure curve, a storm world surges.

The Tiberian Sun power bar is the player-facing form of this: one glance tells you whether the world is holding.

### 10.6 Planetary life and fuel ratios

A world’s **Life** is its potential energy reservoir: the total energy that can still be harvested from it.

Fuels — **Spice**, **Oil**, and **Gas** — convert to energy in natural ratios set by planet type. A storm world is a gas world. An arid desert leans on spice. An ocean leans on oil. Extractors and medium stations follow those ratios. Harvester logistics matter because the wrong fuel on the wrong world is a thin harvest.

### 10.7 Dynamic medium entropy

Each planet has an **Entropy Index** derived from its medium. That index gives a baseline mean rate. The rate **shifts dynamically** as energy and fuel are extracted from entropy.

The living quantity is **Life + Entropy**:

- Life is the remaining harvestable reservoir
- Entropy is the medium’s disorder, readable only after the right science
- Drawing from entropy can yield bonus fuel and energy
- Drawing too hard shifts the index, lowers potency, and raises consumption

**Entropy Detection & Measurement** is tech-gated and unlocks later. Until then the commander runs the world on life, fuels, and power, without a true entropy reading. **Entropy Harvesting** comes after detection and enables the Entropy Tap.

---

## 11. Works, hulls, fleets, and orders

### 11.1 Live works

On a held world the live match can raise four works:

| Work | Cost | What it does |
| :--- | :--- | :--- |
| **Mines** | 500 minerals | Pull minerals; mineral worlds pay more per level |
| **Labs** | 800 crystals | Pull crystals; spice worlds pay more |
| **Yards** | 1,500 minerals | Lets the world lay keels |
| **Ground** | 400 minerals | Guns on the world; each level makes a siege harder |

### 11.2 Reference works — twenty-three structures

The catalog lists the full intended construction set. These rows are reference until the empire design is wired into the live match.

| Role | Works |
| :--- | :--- |
| Energy | Power Plant, Subterranean Reactor, Orbital Satellite, Entropy Tap |
| Research and industry | Research Lab, Factory, Shipyard, Fleet Command Yard |
| Medium stations | Orbital Station, Atmospheric Collector, Abyssal Platform, Storm Harvester |
| Extractors | Deep Core Extractor, Metal Extractor, Mineral Extractor, Spice Extractor, Oil Extractor, Gas Extractor |
| Holdings | Bunker, Vault, Embassy, Listening Post, Trade Hub |

### 11.3 Live hulls

With a yard on the selected world, the live match can lay five keels:

| Hull | Cost | Role |
| :--- | :--- | :--- |
| **Scout** | 200 minerals | Fast eye; finds worlds; does almost no harm |
| **Fighter** | 400 minerals | The arm that takes a world |
| **Bomber** | 700 minerals | Drops on ground works |
| **Frigate** | 1,200 minerals | Heavy hull; worth several fighters in a siege |
| **Colony** | 900 minerals | Spent when it founds an empty world |

### 11.4 Reference hulls — eleven units

The catalog also lists the full intended roster: Scout, Colony Ship, Troop Carrier, Transporter, Fighter, Bomber, Frigate, Cruiser, Warship, Battleship, and Troops. Light craft drink gas. Heavy hulls, colony ships, transporters, and troop carriers drink oil. Troops are planetary infantry paid in credits.

### 11.5 Fleet orders

A selected wing can take these orders:

| Order | What the fleet does |
| :--- | :--- |
| **Move** | Fly to a world and resolve arrival: colonize, reinforce, or siege |
| **Patrol** | Shuttle between the current post and a chosen world |
| **Waypoint** | Queue further worlds onto the current course |
| **File** | Draw the wing as a line |
| **Pack** | Draw the wing as a block |
| **Stop** | Cancel the course and hold |

Arrival is where the match decides. An empty world can be colonized by a colony hull. A friendly world is a landing. A hostile world is a siege: fleet strength against ground guns, troops, and space defense. A failed siege wrecks the attacking wing. A successful siege takes the world and leaves loyalty shaken.

Stances in the reference design are Passive, Normal, and Aggressive. Missions include move, scout, and colonize.

### 11.6 Groups

Nine group slots bind wings for recall. Tap an empty slot to bind the selected wing. Tap a filled slot, or press its number, to jump to that wing.

---

## 12. The living galaxy

The live map is a drifting star field, not a static grid.

- Stars ride slow currents around the galactic field
- Nearby stars nudge one another
- Worlds orbit their star and feel a tidal stretch when another star passes close
- Four black holes sit on the field
- A minimap in the corner shows the star field and the current view box
- Owned worlds wear a standing ring, not only a box
- **Yours** is a solid cool ring and a name
- **Adversary** is a solid red ring
- **Neutral** is a dashed gold ring
- **Empty** is a faint gray ring: charted, nobody lives there
- **Used** is a broken gray ring: nobody holds it, but something was built or spent there
- A shuttle runs a visible circuit between the worlds you hold. It does not pull war wings onto that route
- Fleets underway draw a course line to their destination

You can follow a world or a fleet, or break follow by dragging the map. Zoom has a floor and a ceiling so the field never collapses into noise or vanishes into empty black.

This living map is the board the rest of the control center looks out on.

---

## 13. Rivals, pressure, and the opening campaign

A live campaign currently opens in an easy field: you, one homeworld, one colony wing, and a distant rival named **Wisp**. On a harder field the rivals are the classic color empires.

Rival wings move on a slow pressure clock. They colonize, grow fighters, and eventually come looking for held worlds. The match log records colonization, sieges, and failed assaults.

Alliance and war flags exist in match state. The live dock does not yet offer those orders. The intended path is discovery, first contact, etiquette, treaty or pact, and only then a charter.

---

## 14. Current build status

This section is the honest inventory. The Concept README describes the full game. The repository currently plays a thinner match, with the fuller empire present as catalog and whitepaper.

### 14.1 Playable in `4441a/y10k` today

On `main`, a commander can:

- Open a living galaxy and pan, zoom, pinch, and follow
- Start blind: only your star is lit, and a wing charts the next star by arriving
- See Sol, orbiting worlds, drifting stars, black holes, and a minimap of what you have charted
- Read a world by its ring: yours, adversary, neutral, empty, or used
- See the shuttle circuit between worlds you hold
- Start with one held habitat world and one colony wing
- Select one world or wing, or several, and keep the camera on one of them
- Right-click or hold a world and order one named wing, by the kind of work that hull can do
- Issue Move, Patrol, Waypoint, File, Pack, and Stop without sending every selected wing
- Bind and recall groups 1–9
- Pause, run at 1x or 2x
- Save and load the match locally
- Raise mines, labs, yards, and ground guns on a held world
- Lay scout, fighter, bomber, frigate, and colony keels when a yard is present
- Train the fifteen live research lines
- Watch stocks and income rates
- Hide the command dock and play on the open map
- Read the order log in the signed feed
- Browse the intended empire in the catalog, marked REF

The command surface uses square corners, a gold crosshair, gold left-edge hover, lined indented rows, and a short touch pulse.

### 14.2 Catalogued, not yet live

These appear as reference rows or whitepaper notes. They do not yet change the live match:

- Deep Space Cartography as a map gate
- Hourly galaxy cadence: 1 tick = 1 real hour
- Listening Array hardware in Technical, listening crew in Linguistics, ciphertext, headers, and the 7-level decryption ladder
- The Linguistics versus Diplomacy split on incoming mail
- The three-pillar skill tree as the live research desk
- Station strata and the two-of-three planet limit
- Power potency versus consumption
- Life, fuel ratios, and dynamic entropy
- The twenty-three reference buildings and eleven reference hulls
- Markets, alliances, diplomacy, spying desks, mail, reports, notes
- Wallet unlock, signed action chain, CRDT, STAT, SKNS
- Other human commanders
- Prepopulation: bot-played seats from tick 1, the galaxy-portal takeover view, and human seating into a living bot empire

### 14.2a Remembered in the whitepaper, not yet the match

Written into [`whitepaper.md`](whitepaper.md) after v1.00. The map can show a shuttle and a life number. These rules do not yet pay out:

- **Tourism.** A living world with room and a route can take visitors.
- **Archaeology.** A used world can be dug for what was there. A dig is not a mine.
- **Continuous transport.** Transport hulls keep a circuit between the worlds you hold. They carry cargo and, later, tourists. They do not drag war wings with them.
- **Industry is power.** Harvesting, refining, converting, transforming, transporting, and extracting each generate energy. The chain is the balance: a commander who is behind in ships can stay in the match by working it, and a commander who only fights runs short.
- **Traffic is an arrival.** A cargo, a person, a visitor, or a find that lands this tick is traffic. That is what feeds power. A hull that only sits on the route is not. Workers and transports take the next job on their own.
- **Siege, as in Civilization V.** Bombardment brings an adversary world's wall down. It does not take the world. A hull has to land once the wall is low. The world shoots back. After the fall, income is cut until resistance ends. A ranged wing never captures by itself.
- **The books.** The catalog lists the worlds you hold and the works on them, with the income each one pays this tick. The net on that page is the net on the bar. Reference plates stay underneath. Spend per tick is still none.
- **Ship stats.** A hull sheet shows the base, then three modifiers. Green is the world it is posted on. Ochre is the other hulls and, later, the items with it. Artefact is a find from a dig. The find column is empty until archaeology pays out. A wing underway loses the planet line and keeps the fitting.

### 14.3 The tactical HUD dock branch

The collapsible tactical dock was developed on [`cursor/tactical-hud-dock-f72a`](https://github.com/4441a/y10k/tree/cursor/tactical-hud-dock-f72a). That work replaced a catalog overlay with a hideable command dock so the galaxy could stay clear.

`main` has since carried that dock forward: live construction, production, research, pause, speed, save, load, and a books page over the old reference catalog. The branch remains the named home of the dock pass.

### 14.4 Aether Relay (`wsa-game-core`)

[`whitepaper.md`](whitepaper.md) describes **Aether Relay**, the deeper reference prototype named `wsa-game-core`. That prototype is where fog states, strata, planetary physics, the three skill pillars, cryptography, markets, the key vault, SKNS, and the STAT lens were written down as a simulation core.

Those folders are not the live match in this repository. The whitepaper is the reference well. This Concept README is the player-facing design that the live match is growing toward.

### 14.5 Two economies, named clearly

Until the empire design is fully wired, two languages coexist:

| Topic | Live match | Intended empire |
| :--- | :--- | :--- |
| Worlds | Scoria, littoral, pelagic, and the rest of the orbital chain | Habitable, desert arid, desert tundra, oceanic, storm |
| Works | Mines, labs, yards, ground | Twenty-three strata-bound structures |
| Hulls | Five live keels | Eleven units |
| Research | Fifteen classic lines | Three pillars; Array hardware sits in Technical, crew and layered cryptography sit in Linguistics |
| Stocks | Credits, minerals, crystals, gas | Credits/CRDT, metals, minerals, spice, oil, gas, population, power, research, energy |
| Map | Blind start; stars light when a wing arrives | Four fog states, then a cartography gate |

The catalog keeps the intended language visible. The live desks only offer what the match can actually do.

---

## 15. Phased roadmap — Stages 1 through 5

Each stage should leave a match a commander can understand without reading the whitepaper.

### Stage 1 — Make the current match readable

**Status: landed on `main`, born on the tactical HUD dock branch.**

Keep the living map, minimap, fleet orders, and live stocks. Put credits, the selected wing, and the order buttons on a compact command surface. Let the dock hide. Mark catalog rows that cannot change the match as reference.

The player can see their world, their ship, and give an order while the galaxy stays on screen.

### Stage 2 — Reconnect the rules that already exist

**Status: largely landed on `main`.**

Wire Build, Lay keel, Study, pause, speed, and a local save to the four live works and five live hulls. Show income. Keep one live research list until the three-pillar tree is ready to replace it.

The opening line becomes true: hold a world, build, lay keels, grow a fleet, take or found the next world.

### Stage 3 — Split the map from leftover prototypes, then choose the empire design

**Status: staged.**

Name one map: the drifting star field. Keep match rules, drawing, and HUD as separate concerns. Bring hull and works plates back as inspectors for live assets.

Then choose, in the open, how far Y10K grows toward Aether Relay. The blind start is already the opening of the live match. Next, one intended system at a time, and only after Stages 1 and 2 feel playable. Rewrite supporting notes so they describe this repository.

Construction, Research, and Accounting stop mixing two economies.

### Stage 4 — Fog, planetary physics, skills, signals, and diplomacy

**Status: started. The blind opening is live. The rest is still staged.**

v1.00 already hides every star you have not reached. A wing charts a star by arriving there. What is still ahead: the four visibility states, the Listening Array hardware in Technical, the listening crew in Linguistics, the 7-level decryption ladder with two-tick passes, and the Deep Space Cartography gate on the full map. Give worlds their strategic kinds, two-of-three strata, power bar, fuels, and later entropy. Life is already a number on a charted world; spending it is only partly in the match. Train the three pillars. Let intercepted traffic open from headers through the seven reading levels. Let Diplomacy decide whether a message is only literal or fully meant. Bind the galaxy clock to 1 tick = 1 real hour.

This is the stage where Y10K becomes the Supreme Commander control center rather than a colony-and-fleet match with a catalog beside it.

### Stage 5 — Identity, signed ledger, tokens, and other commanders

**Status: staged.**

Wallet unlock, signed orders, CRDT, STAT, SKNS, markets with other powers, and other human commanders wait until a single commander can finish a session, reload it, and understand the empire they are running.

Prepopulation belongs with that same seating work: bots hold unclaimed slots from tick 1, and a latecomer takes over a living bot empire at the portal, then plays under ordinary fog. Persistence and other players arrive after the core loop is stable.

---

## 16. How to read the rest of the repository

1. Read this Concept README for the game.
2. Open the live match and play the Stage 1–2 loop: hold Sol’s world, build, lay a keel, move the wing, found or take the next world.
3. Use the dock catalog as a picture of the intended empire, remembering that REF rows are reference.
4. Read [`whitepaper.md`](whitepaper.md) for the Aether Relay prototype tables: planet kinds, buildings, hulls, and skill maxima.
5. Treat [`README.md`](README.md) as the run sheet.

---

## 17. Design laws

These laws keep the game coherent as it grows.

1. **The player is a commander.** The camera, the desks, and the orders all serve planetary empire, not single-ship piloting.
2. **The galaxy is earned.** Sight, names, mail, and maps arrive through sensors, scouts, intercepts, and cartography. The one-time Prepopulation view at the portal is the seating exception; after takeover, fog returns.
3. **Language is a skill.** Ciphertext, headers, literal text, and diplomatic meaning are different unlocks. The Listening Array hardware sits in Technical. The crew that reads it sits in Linguistics. A decryption pass takes two hourly ticks.
4. **Worlds specialize.** Strata limits, fuel ratios, and ship-versus-fleet rules make geography a decision.
5. **Power and entropy are readable.** Potency versus consumption is a bar. Life and entropy are a later science.
6. **Books stay honest.** Income, upkeep, and net belong on a ledger the commander can open.
7. **Identity can be a key.** The wallet is the player ID; signed orders are the record of command.
8. **The lens scores operations.** STAT measures economics, logistics, and results.
9. **The surface stays tactical.** Square corners, lined rows, a hideable dock, a crosshair, and short orders.
10. **Live and intended stay labeled.** A catalog row marked REF teaches. A live row changes the match.

---

## 18. Closing picture

Y10K is a remembrance of Web Space Alliance, rebuilt as a Supreme Commander control center. WSA gives the tick, the worlds, the fleets, and the dense rail. EVE gives the workspace, the books, the markets, and the skills. Tiberian Sun gives the shroud, the power bar, the strata sidebar, and the crisp map order.

You begin with one world and one colony ship. In the full design you also begin blind. The galaxy clock is one tick per real hour: you log in, give orders, and return when those hours have resolved. A latecomer may first take over a bot empire that has been playing since tick 1, after one portal look at the present galaxy. Then you learn the galaxy by sending eyes, raising Arrays, training language, and earning the map. You hold worlds that cannot all do the same work. You keep a grid from browning out. You read a rival first as a header, then as a handful of words, then as a hashed name, then as an intent. You sign what you order. You spend credits to live, and STAT to wear the command skin you earned.

The live match already lets you open that galaxy blind, chart it by sending a wing, read a world by its ring, hide the dock, and fly. Orders and yards are on the desks; making them spend a tick is the next work. Tourism, archaeology, the working transport circuit, and industry-as-power are written down and not yet paid out. The rest of this document is the empire those orders are growing toward.

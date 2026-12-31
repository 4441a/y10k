<!-- edited for Ionut's binding decisions (2026-12-31) -->
# Y10K: Build briefs for the stealth and scanning concept (v2)

**Approved to build.** Seven briefs, each one pull request against `4441a/y10k`. Binding decisions: Sensors & Radar stays Technical; the Listening Array hears traffic and drive echoes; 1 tick = 1 hour in release and 1 second in development; GitHub `main` is the only source of truth. Rules for every brief:

- GitHub `main` is the only source of truth. Branch from current `main`, open a pull request, **do not merge**.
- Game code lives in `src/wsa/galaxy.ts` (rules), `src/wsa/View.tsx` (canvas), `src/wsa/hud.tsx` (dock).
- Commit messages are short imperative sentences (e.g. "Add emission profiles to hulls.").
- Follow `AGENTS.md` and `AGENTS.project.md` if present.
- Run `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`. If a gate is red only because PR #4 is not merged, say so in the pull request.
- All numbers below are **proposed defaults**; put them in one exported constants object so they can be tuned.
- Do not decide open design questions; implement the default and leave a `// proposed default` comment.

## Dependency graph

- **B1** (data model) → **B2** (detection engine) → **B3** (contacts, filter, tracks) → **B4** (ladder and classification) → **B5** (incidents and attribution).
- **B6** (UI) depends on B3, B4, B5.
- **B7** (server-side views) depends on B3–B5 and on roadmap milestones 5–6 (schema, server state). Until those land, B7 ships the pure view function and tests only.

---

## B1. Add emission profiles and emission state

**Goal:** Every hull and component has an emission profile, and every wing has an emission state.

**Context:** `galaxy.ts` defines `Fleet` and `HULL_FILE`. Five hulls are live; the whitepaper lists eleven.

**Definitions:**
```ts
export type EmissionChannel = "beacon" | "chatter" | "drive" | "thermal" | "handshake" | "ping";
export type EmissionProfile = Record<EmissionChannel, number>; // 0..100 strength units
export type HullKind = "scout" | "colony" | "troopCarrier" | "transporter" | "fighter" | "bomber" | "frigate" | "cruiser" | "warship" | "battleship" | "troops";
export type ComponentId = "beaconDamper" | "coldPlug" | "scrambler" | "shadowDrive" | "seamPlotter" | "driftSail" | "glareScreen" | "falseBeacon" | "windowDispenser" | "passiveEar" | "handshakeChoke" | "ferretProbe";
export type EmissionState = { beaconOn: boolean; emcon: boolean; scrambleLayers: number; spoofCode: string | null; shadowing: boolean; components: ComponentId[] };
```
Add `emission?: EmissionState` to `Fleet`; missing means defaults: beacon on, emcon off, scramble 0, no spoof, not shadowing, no components.

Proposed hull profiles (beacon, chatter, drive, thermal, handshake, ping):
- scout 20, 10, 25, 20, 10, 30
- colony 30, 20, 45, 40, 20, 10
- troopCarrier 30, 20, 50, 45, 20, 10
- transporter 30, 25, 50, 45, 20, 10
- fighter 20, 10, 35, 30, 10, 15
- bomber 20, 10, 40, 35, 10, 15
- frigate 30, 20, 50, 45, 20, 25
- cruiser 35, 25, 60, 55, 25, 30
- warship 40, 25, 70, 60, 25, 35
- battleship 45, 30, 85, 75, 30, 40
- troops 0, 5, 5, 10, 0, 0

Export `hullEmission(kind)`, `wingEmission(fleet)` (sum over hulls present, modified by state and components), and `OCHRE_SLOTS` per hull: scout 2, fighter 1, bomber 1, frigate 2, cruiser 3, warship 3, battleship 4, colony 2, transporter 2, troopCarrier 2, troops 0.

Component modifiers (proposed): beaconDamper sets beacon to 0; coldPlug sets chatter 0, drive ×0.4, thermal ×0.6; scrambler sets scrambleLayers +2; glareScreen drive and thermal ×0.6 (full effect only with cover, handled in B2).

**Acceptance / tests:** profiles exist for all eleven hulls; default state applied when missing; beaconDamper zeroes beacon; coldPlug reduces drive and thermal as stated; component count above slots is rejected by a validator `canFit(kind, components)`.

**Do not:** change drawing, movement, fog, or ship codes; add UI.

**Codex shipped:** 05 Friend or Foe; 26 OXCART.

---

## B2. Add listening points and detection

**Goal:** Compute reports: which listening points detect which wings, on which channels, each tick.

**Depends on:** B1.

**Definitions:**
```ts
export type ListeningKind = "array" | "mast" | "buoy" | "ear";
export type ListeningPoint = { id: string; owner: string; x: number; y: number; kind: ListeningKind; range: number; threshold: number };
export type Report = { pointId: string; listener: string; tick: number; targetFleetId: number; bearingDeg: number; loudness: Partial<Record<EmissionChannel, number>>; channels: EmissionChannel[] };
```
Proposed defaults: array range 3000 map units, threshold 2; mast range 2000, threshold 2; buoy range 1200, threshold 3; ear range 800, threshold 3.
Loudness: `L = E / (1 + (d / 500)^2)`. A channel is detected if `L >= threshold` and `d <= range`. Active `ping` echoes use `L = E / (1 + (d / 500)^4)`.
A Listening Array hears traffic channels and the `drive` channel, including a drive echo from a wing that is otherwise silent. A drive-only report locates the wing by bearing or position area. It does not identify the wing.
A wing with `emcon` still emits drive and thermal as modified in B1. Own wings are always known to their owner and do not create reports.
Sensors & Radar does not belong in this brief. Charting a star is sensing, handled with milestone 15, not by the Array.
Cover: if a black hole disc intersects the segment from listener to wing, no report. If a star lies within 150 units of that segment, drive and thermal ×0.6; if the wing also has glareScreen, ×0.36 in total.

Export `detect(world, points): Report[]`, deterministic.

**Acceptance / tests:** loudness falls with distance; detection stops beyond range; beaconDamper hides beacon but not drive; black hole blocks; results identical across runs.

**Do not:** expose reports to other players' UI; change fog.

**Codex shipped:** 01 Chain Home Looks Outward; 23 Listening to the Deep; 31 Daventry.

---

## B3. Add contacts, the filter step and tracks

**Goal:** Merge reports into contacts and follow contacts as tracks, and record expected-arrival gaps.

**Depends on:** B2.

**Definitions:**
```ts
export type ContactClass = "unconfirmed" | "knownWing" | "circuitTransport" | "orbitalStation" | "drift" | "blackHoleEcho" | "decoy" | "darkWing" | "scrambledIntruder" | "unknown";
export type Contact = { id: string; listener: string; reportKeys: string[]; firstTick: number; lastTick: number; bearingDeg: number; reports: number; cls: ContactClass; confidence: number };
export type Track = { contactId: string; points: { tick: number; x: number | null; y: number | null; bearingDeg: number }[]; headingDeg: number | null; speed: number | null };
```
Filter rule (Dowding): reports by the same listener within 10 degrees of bearing and within 1 tick belong to one contact. A contact with fewer than 2 reports is `unconfirmed`.
Tracks store estimated positions only when triangulation exists (two listening points of the same owner); otherwise bearing only.

Export `filterReports(reports, previousContacts): Contact[]`, `updateTracks(contacts, previousTracks): Track[]`.

**Acceptance / tests:** duplicate reports merge; single report stays unconfirmed; two reports form a contact; tracks extend across ticks.

**Do not:** classify beyond `unconfirmed`/`unknown`; add UI.

**Codex shipped:** 02 The Filter Room; 35 The Space Catalogue.

---

## B4. Add the decryption ladder and classification

**Goal:** Apply the 7-layer ladder to contacts and classify them with the decision tree.

**Depends on:** B3.

**Definitions:**
```ts
export type LadderLevel = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;
export type Reading = { contactId: string; level: LadderLevel; passes: number; startedTick: number; readyTick: number };
```
Effective level = reader Linguistics level − max(0, sender scrambleLayers − reader level), minimum 0 (Concept README proposed rule).
A pass takes 2 ticks; refinement adds a pass and never lowers the level.
Classification by level: level 0–1 branches 1–2 (corroboration, beacon match); 2–3 branches 3–5 (orbit, drift, black-hole echo); 3–4 branches 6–8 (decoy kinematics, located silent wing, dark wing); 4–6 branch 9 (scrambled/spoofed); else `unknown`. A drive echo alone may locate a contact and must not identify it.
Confidence 0..1 rises with reports and level.

Export `startPass`, `advanceReadings(tick)`, `classify(contact, reading, context)`.

**Acceptance / tests:** pass completes after exactly 2 ticks; scramble lowers effective level; classification never exceeds what the level allows; refinement does not lower level.

**Do not:** reveal owner names below level 7; add UI.

**Codex shipped:** 12 Opana Point; 13 Collective Call Signs; 33 Moving Targets.

---

## B5. Add incidents and attribution

**Goal:** Record incidents from anomalies with attribution Unknown → Suspected → Probable → Confirmed.

**Depends on:** B4.

**Definitions:**
```ts
export type Attribution = "unknown" | "suspected" | "probable" | "confirmed";
export type IncidentKind = "ghostWing" | "spoofedCode" | "missedArrival" | "extraArrival" | "missingHandshake" | "relightPing" | "beaconFlicker" | "decoyCloud" | "ferretProbe" | "scrambledBurst";
export type Incident = { id: string; victim: string; tick: number; x: number; y: number; kind: IncidentKind; attribution: Attribution; suspectHash: string | null; codex: string[] };
```
Attribution mapping: level 0–2 unknown; 3–4 suspected; 5–6 probable (level 6 gives `suspectHash`, a SHA-256 hash); 7 confirmed.
Incidents are visible only to the victim.

Export `recordIncident`, `updateAttribution(incident, reading)`.

**Acceptance / tests:** mapping as stated; hash only at level ≥6; incidents carry codex ids.

**Do not:** apply diplomatic consequences; add UI.

**Codex shipped:** 17 Huff-Duff; 36 The Missed Check-in.

---

## B6. Add contact plot, incident log and codex to the dock

**Goal:** Show the player their contacts, incidents and unlocked codex entries.

**Depends on:** B3, B4, B5.

**Definitions:** three new dock sections: `CONTACTS`, `INCIDENTS`, `CODEX`. Contacts table columns: ID, CLASS, CONFIDENCE, BEARING, LAST TICK, LEVEL. Incidents: TICK, KIND, ATTRIBUTION, codex links. Codex: list of unlocked entries with title, year, text, source link.
Codex data lives in `src/wsa/codex.ts` with entries from `CODEX.md` (id, title, year, text, source, unlock).
Unlocks are stored per world as `codexUnlocked: string[]`.

**Acceptance / tests:** sections render on desktop and phone widths; locked entries are hidden; no foreign hidden data shown.

**Do not:** change existing dock sections' behaviour; show true positions of untriangulated contacts.

**Codex shipped:** 03 Plotting the Table, plus all entries shipped by B1–B5.

---

## B7. Compute player views on the server

**Goal:** Produce, for each player, only the information that player may see.

**Depends on:** B3–B5 and roadmap milestones 5–6.

**Definitions:**
```ts
export type PlayerView = { you: string; tick: number; planets: Planet[]; fleets: Fleet[]; contacts: Contact[]; tracks: Track[]; incidents: Incident[]; codexUnlocked: string[] };
export function viewFor(world: World, player: string, signals: SignalState): PlayerView;
```
Rules: include the player's own fleets and planets; include foreign fleets only if visible under existing fog rules; include only contacts, tracks and incidents whose `listener`/`victim` is the player; strip `emission` state from foreign fleets.

**Acceptance / tests:** a hidden foreign wing in fog does not appear anywhere in the serialized view; another player's contacts never appear; own wings keep emission state.

**Do not:** deploy server changes before milestones 5–6; change client save format without migration.

**Codex shipped:** 18 Guarding Ultra.

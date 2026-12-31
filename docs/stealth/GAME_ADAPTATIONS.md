<!-- edited for Ionut's binding decisions (2026-12-31) -->
# Y10K: Game adaptations for the stealth and scanning concept (v2)

**Approved to build, with the binding decisions applied.** Based on `main` at `f65a7e3`, the README on `main`, `whitepaper.md`, and the launch roadmap (PR #3). GitHub `main` is the only source of truth.

## 1. What exists today

| Area | Today on `main` | Needed |
| :--- | :--- | :--- |
| Fog | `sight(world)` returns `world.seen` plus stars of worlds the player owns; `scoutDark` sends a scout to the nearest uncharted star; arrival charts it. Binary charted/uncharted. | Four states (shroud, contact, explored, visible) per star. Charting comes from sensors: Orbital Satellite, Orbital Station, hull sensor stats, and Sensors & Radar. The Listening Array does not chart. Contacts stay separate from charting. |
| Foreign wings | `View.tsx` draws a foreign fleet only if its hold or target star is in the known set (lines ~257–258). The full `World`, including all fleets, lives in the browser and in `localStorage` (`y10k-match`). | Server computes what each player may see; hidden contacts never reach the client. |
| Hulls | Five live hulls (scout, fighter, bomber, frigate, colony) with `exosystem` as the sensor stat. | Eleven whitepaper hulls with emission profiles. |
| Hull sheet | `shipSheet` returns base, planet (green), fitting (ochre), find (artefact). | Ochre fitting includes components. |
| Skills | 15 live lines (`LINES`), none of them Linguistics. | Three pillars, including Linguistics. |
| Signals | None live. | Emissions, reports, contacts, tracks, ladder, incidents. |
| Ship codes | `shipPlate` builds codes like `C12SE`. PR #2 proposes lowercase SHA-256 codes. | Beacon carries the PR #2 code. |

## 2. Data model changes (proposed)

All names are proposed defaults; see `BUILD_BRIEFS.md` for exact types.

- **Emission profile** per hull and component: `beacon`, `chatter`, `drive`, `thermal`, `handshake`, `ping` strengths.
- **Emission state** per wing: `beaconOn`, `emcon` (cold), `scrambleLayers`, `spoofCode`, `shadowing`.
- **Listening point**: owner, position, range, threshold, kind (array, mast, buoy, hull ear).
- **Report**: listening point, tick, direction, loudness per channel, detected channels.
- **Contact**: merged reports, first/last tick, bearing, class, confidence.
- **Track**: contact over time, heading, speed, route history.
- **Signal archive**: captured signals with ladder level reached and passes run.
- **Incident**: tick, location, kind, attribution level, linked codex entries.
- **Codex**: entry id, unlock condition, unlocked flag per player.

## 3. Skills

- Add the Linguistics pillar: Signal Parsing, Header Extraction, Cipher Analysis, Frequency Decryption, Xenolinguistics, Semantic Reconstruction, Deep Cryptanalysis. Linguistics intercepts and reads traffic.
- Sensors & Radar stays in the Technical pillar. It is sensing, not listening. Signal Interception remains the skill that helps a listener catch more traffic; it does not chart stars.
- Proposed new uses, not new skills: traffic analysis under Signal Parsing; triangulation under Header Extraction; signature matching under Frequency Decryption. Sensors & Radar widens envelopes and charting.

## 4. Hull sheet slots

- Ochre fitting gains a component list. Proposed slots per hull as in CONCEPT section 5.
- Components modify emission profile and stats; the sheet shows the resulting loudness per channel to the owner only.

## 5. UI surfaces

- **Contact plot**: a table and map overlay of contacts and tracks with class, confidence, last tick. Modelled on the Dowding plotting table.
- **Incident log**: incidents with attribution Unknown → Confirmed and codex links.
- **Codex**: unlocked entries.
- **Wing emission panel**: beacon, EMCON, scrambler, spoof settings.
- **Signal archive**: captured signals and decryption passes.

## 6. Server authority (persistent ~100-player galaxy)

- The server owns `World`, emissions, reports, contacts, tracks and incidents.
- Each client receives a **view** computed for that player: own assets, charted stars, and only contacts/tracks that player's listening produced.
- Never send hidden fleets, foreign emission states, or other players' contacts.
- Decryption passes advance on server ticks (2 ticks each).
- Saves move from `localStorage` to server persistence (roadmap milestones 5–6).

## 7. Roadmap fit

| Roadmap milestone | Relation |
| :--- | :--- |
| 5–6 schema and server state | Prerequisite for server-side fog and contacts. |
| 13 port 11 hulls | Add emission profiles per hull. |
| 14 port 31 skills | Add Linguistics for reading traffic. Keep Sensors & Radar in Technical. |
| 15 fog, sensors, cartography | Sensor dishes, hull sensors, and Sensors & Radar chart neighboring stars. Contacts stay a separate layer. The Array does not chart. |
| 16 movement, stances, orders | Add emission orders (beacon, EMCON, shadow). |
| 21 signals, linguistics, diplomacy | Listening Array, drive echoes, ladder, incidents. |
| 23 §9 remembered systems | Traffic circuits feed expected-arrival bookkeeping. |

B1–B7 sequence, placed in the launch order:
- **B1** emission profiles and state: after the current client milestones, before detection. Does not need the server.
- **B2** listening points and detection: after B1. The Array hears traffic and drive echoes.
- **B3** contacts, filter, tracks: after B2.
- **B4** ladder and classification: after B3. A drive-echo contact can be located and still unidentified.
- **B5** incidents and attribution: after B4.
- **B6** dock UI: after B3–B5.
- **B7** server views: after B3–B5 and roadmap milestones 5–6. Until those land, B7 ships the pure view function and tests only.

Sensing charting (milestone 15) can proceed beside this sequence. It must not be implemented as a Listening Array effect.

## 8. Conflicts to flag

1. **Sensing vs listening.** Decided. Sensors & Radar stays Technical. Charting comes from sensor dishes, hull sensors, and that skill. The Listening Array intercepts traffic and also hears drive echoes: position, not identity. The README line that puts radar and sensing in Linguistics does not stand for this work.
2. **Whitepaper §§1–8** describe a 10×8 quadrant grid; launch uses the drifting star field. Envelopes and seams must be defined on star positions.
3. **Whitepaper fog** has four states; `main` is binary.
4. **Linguistics skill count**: 7 (whitepaper) vs 9 (Concept README).
5. **Ship codes**: `main` uses codes like `C12SE`; PR #2 SHA-256 codes are pending.
6. **Local simulation**: `main` runs and saves in the browser; hidden-contact secrecy requires the server.

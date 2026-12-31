<!-- edited for Ionut's binding decisions (2026-12-31): sensing stays Technical; the Listening Array hears drive echoes; GitHub main is the only source of truth -->
# Y10K: Stealth, Scanning and Contact Identification — v2, from military history

**Status: approved to build, with Ionut's binding decisions applied.** Every number that is not one of those decisions remains a **proposed default**. This version rebuilds the stealth concept on documented military history, so that players learn how detection and deception really worked and the game behaves the way that history says it should.

Companion files in this folder:
- `CODEX.md`: the in-game learning layer, 37 archival entries.
- `GAME_ADAPTATIONS.md`: what the code and design must change.
- `BUILD_BRIEFS.md`: seven pull-request briefs for the build agents.

**Binding decisions (these override anything else in this folder):**
- Sensing lives in the Technical pillar (`Sensors & Radar`), separate from listening. Linguistics, the Listening Array, and the 7-layer decryption ladder are about intercepting and reading traffic.
- The Listening Array also hears drive echoes, like primary radar: a fully silent wing can still be located by position, though not identified.
- From `main`'s README: 1 tick = 1 hour in release, 1 second in development; persistent galaxy of about 100 players; wars must be declared, with skilled undeclared harassment still possible; GitHub `main` is the only source of truth.

**Design fit kept from the recorded rules:** drifting star field with orbiting worlds and black holes; fog where wings chart stars by arriving, and later by sensors; hull sheet as base + green (world) + ochre (hulls and items riding) + artefact (dig find); lowercase SHA-256 ship codes; ALL CAPS planet names; incident logs with attribution from Unknown to Confirmed; seven Dynasties sharing traffic routes; traffic as an arrival; transport circuits between held worlds.

---

## 0. How to read the sources

Each historical claim carries a link. Where I could open a primary or official source (Imperial War Museums, GCHQ, National Park Service, CIA, RAF Air Power Review, the National WWII Museum, the Australian Defence Science and Technology Group), I cite it. Where the best reachable account was a specialist or reference work (uboat.net, the Association of Old Crows, the 617 Squadron Association, Smithsonian, Wikipedia), I say so by naming it. Two points are **disputed between sources** and are marked where they appear: whether the British "bent" the German beams, and whether Serbian radar acquired the F-117 in 1999.

---

## 1. The physics the game must respect

These are standard radar and thermodynamics relations. They decide which game rules are realistic and which are abstractions.

| Principle | Statement | Consequence for Y10K |
| :--- | :--- | :--- |
| **Radar equation (active)** | A radar sends a pulse and receives its echo. Power spreads as 1/R² going out and 1/R² coming back, so the echo falls as **1/R⁴**. Range grows only with the fourth root of power or antenna gain. | An active "ping" is expensive and short-ranged. Doubling range costs 16× the power. Active sensing is a deliberate, costly act, not a default. |
| **One-way link (passive)** | Listening to someone else's transmission, the signal falls as **1/R²**. | A listener hears much farther than an active radar sees. Passive listening is the natural long-range sense, which fits the Listening Array. The Array also hears drive echoes: position without identity. |
| **Radar cross-section (RCS)** | The echo strength depends on the target's RCS, which depends on shape, materials and the radar wavelength, not only on size. | Hull class, fittings and aspect change how loud a wing's echo is. |
| **Stealth trades angles** | Shaping sends energy away from the emitter; it does not absorb everything. Low-frequency radars, whose wavelength is comparable to the aircraft's features, are less affected by shaping. | Stealth is never total. Long-wave listening and other geometries still catch something. |
| **Thermal radiation** | In vacuum a hull can only lose heat by radiating it. Drives, reactors and life support make heat that must go somewhere. | A wing that runs its drive has a thermal signature. Going cold lowers it but costs speed and systems. |
| **Light-speed delay** | Signals travel at c. Across interstellar distances the delay is years. | **Abstraction:** Y10K treats subspace traffic as effectively prompt within the Array's envelope, and uses ticks (hours) as the delay unit instead. Stated openly in the codex. |
| **Emission vs passive detection** | Anything that transmits can be heard by anyone in range, including parties that were not the intended receiver. | Every broadcast, handshake, hail and active ping is an emission that others may log. |

---

## 2. Historical dossiers

Each dossier gives: what it was, the physics or procedure, how it was countered, and the lesson for Y10K.

### 2.1 Chain Home and the Dowding system (1935–1940)
- **What:** A chain of radar stations on Britain's south and east coasts gave early warning of raids. Reports flowed to the **Filter Room** at Fighter Command HQ, Bentley Priory, then to Groups and Sector Stations, which scrambled fighters ([Imperial War Museums](https://www.iwm.org.uk/history/second-world-war/battle-of-britain/what-was-the-dowding-system)).
- **Physics/procedure:** Chain Home used HF around 25 MHz because Britain could build high-power HF transmitters quickly; it could detect German aircraft assembling about 150 km away ([Association of Old Crows](https://crows.org/stem-blog/identification-friend-or-foe-iff/)). Radar looked out to sea and could not follow raids inland, and low raids were hard to see, so the **Observer Corps** filled the gaps by eye ([IWM](https://www.iwm.org.uk/history/second-world-war/battle-of-britain/what-was-the-dowding-system)). The Filter Room compared overlapping reports from several stations and removed duplicates and errors before plotting.
- **Countered by:** Low-level flight, and later German electronic measures; inland tracking depended on human observers.
- **Lesson:** Detection is a **pipeline**: sensors → filtering and correlation → plotting → decision → orders. No single sensor is trusted alone. Y10K's scanning sequence is this pipeline.

### 2.2 Identification Friend or Foe (IFF), from 1939
- **What:** IFF grew from the need to tell whether an aircraft detected by Chain Home was friendly ([Association of Old Crows](https://crows.org/stem-blog/identification-friend-or-foe-iff/)).
- **Procedure:** Early IFF reflected the radar signal back with a characteristic modulation; later a **transponder** received the radar pulse and replied with an encoded signal. As radar frequencies multiplied, IFF moved to its own band near 150 MHz (same source).
- **Countered by:** A transponder can be switched off, spoofed, or simply absent; absence is not proof of hostility.
- **Lesson:** Identity is a **cooperative reply**. A contact with no reply is unidentified, not enemy. Y10K's identity beacon is IFF; the SHA-256 ship code is the reply.

### 2.3 The Battle of the Beams (1940–41)
- **What:** Knickebein let German bombers navigate blind through cloud; X-Gerät used one approach beam and three cross beams with automatic bomb release. RAF No. 80 Wing jammed them from November 1940 ([RAF Air Power Review](https://www.raf.mod.uk/what-we-do/centre-for-air-and-space-power-studies/aspr/apr-vol10-iss1-5-pdf/); [MiGFlug](https://migflug.com/afterburner/battle-of-the-beams-knickebein-x-gerat-bent-beam-myth/)).
- **Procedure:** Jammers code-named ASPIRIN radiated unsynchronised Morse dashes on the German frequencies, so a pilot in the steady-note lane still heard dashes and could not hold the beam ([MiGFlug](https://migflug.com/afterburner/battle-of-the-beams-knickebein-x-gerat-bent-beam-myth/)).
- **Disputed:** The popular story that the British **bent** the beams is rejected by historian Alfred Price: "These stories are not true" (same MiGFlug article).
- **Lesson:** Navigation and guidance signals are a language an enemy can **jam or counterfeit**. Deception works by corrupting the signal, not by magic. Y10K's scramblers and spoofing follow this.

### 2.4 Window (chaff), 1943
- **What:** Metal strips cut to half the radar wavelength created false plots. Britain held Window back for years, fearing Germany would copy it; Churchill authorised its use from July 1943 ([RAF Air Power Review](https://www.raf.mod.uk/what-we-do/centre-for-air-and-space-power-studies/aspr/apr-vol10-iss1-5-pdf/)).
- **Countered by:** Radar modifications that filtered chaff; later Doppler/MTI processing.
- **Lesson:** A cheap decoy can flood a sensor. Every decoy also teaches the enemy. Y10K decoys create false contacts that correlation must sort.

### 2.5 Operations Taxable and Glimmer (5/6 June 1944)
- **What:** 617 Squadron flew elongated orbits dropping Window to paint an invasion fleet on German radar approaching Cap d'Antifer, away from the real beaches ([617 Squadron Association](https://617squadronassociation.org/d-day-617-squadron)).
- **Procedure:** Aircraft at nearly 200 mph had to simulate ships at 7 knots by timed orbits, constant height by radio altimeter, and Window bundles of increasing size dropped in sequence (same source).
- **Lesson:** A false contact must **move like the thing it imitates**. Deception fails on kinematics. Y10K ghost contacts must obey plausible speed.

### 2.6 Bruneval raid (27/28 February 1942)
- **What:** Paratroops seized components of a German Würzburg radar at Bruneval and evacuated by sea ([Imperial War Museums](https://www.iwm.org.uk/collections/item/object/205198252)).
- **Lesson:** Capturing the enemy's sensor hardware reveals its wavelength and weaknesses. Y10K: capturing or salvaging an Array or component (or a dig find) can reveal a rival's listening capability.

### 2.7 Opana Point, Pearl Harbor (7 December 1941)
- **What:** Privates Lockard and Elliott detected a large flight at 07:02, 137 miles north of O'ahu, and reported it. Lieutenant Tyler, on his second day of training, thought it was scheduled B-17s and told them not to worry ([National Park Service](https://www.nps.gov/valr/learn/historyculture/opana-mobile-radar-site.htm)).
- **Procedure:** Tyler later said there were no identification staff yet (same source).
- **Lesson:** **Detection is not identification.** A real contact can be dismissed because it matches an expectation. Y10K's classify step must weigh expectations explicitly, and the codex teaches this failure.

### 2.8 Japanese radio silence and deception before Pearl Harbor (1941)
- **What:** The Imperial Japanese Navy combined radio silence, active radio deception and its own radio intelligence ([Military Times, R. J. Hanyok](https://www.militarytimes.com/veterans/military-history/2024/12/07/the-scale-of-japanese-radio-deception-in-the-days-before-pearl-harbor/)).
- **Procedure:** In November 1941 it replaced open addressee call signs with collective call signs, burying specific addresses in the encrypted part; this "nearly crippled" American traffic analysis. Deceptive transmissions placed carriers in home waters (same source).
- **Lesson:** Hiding the **headers** blinds traffic analysis. False traffic creates a false picture. Y10K headers (FROM, TO, SECTOR…) are exactly this layer.

### 2.9 Y-service, traffic analysis and direction finding
- **What:** RAF "Y" stations intercepted enemy wireless from the 1920s. Counting German call signs helped gauge the Luftwaffe; operators learned call signs and **recognised the style of individual users**, anticipating which aircraft were preparing ([GCHQ](https://www.gchq.gov.uk/information/branston-mere)).
- **Procedure:** Direction finding located where traffic came from; traffic volume warned of attacks, sometimes earlier than radar. At midnight the Germans changed frequencies and call signs (same source).
- **Lesson:** You can learn a lot **without reading content**: who talks, how often, from where, and in what personal style ("fist"). Y10K: traffic analysis and operator accent are low-ladder skills.

### 2.10 HF/DF ("Huff-Duff")
- **What:** Shore stations and, from 1942, escort ships took bearings on U-boat HF transmissions ([uboat.net](https://uboat.net/allies/technical/hfdf.htm)).
- **Procedure:** It was "not necessarily important to understand what the U-boat was saying"; two or more bearings fixed a position. Shadowing U-boats sent homing signals that escorts tracked (same source).
- **Countered by:** Strict radio silence; some commanders ran away, transmitted, then returned.
- **Lesson:** **Transmitting reveals position** even if the message is unreadable. Bearings from two listeners triangulate. Y10K triangulation step.

### 2.11 Enigma, Ultra and protecting the source
- **What:** Ultra decrypts gave warnings to Fighter Command. Dowding and Park handled Ultra "with extreme care… never once hinting on their original source" ([GCHQ](https://www.gchq.gov.uk/information/how-codebreakers-helped-fight-battle-britain)).
- **Procedure:** Intelligence from code-breaking was often attributed to a fictional spy network, "Boniface" ([Wikipedia: Ultra](https://en.wikipedia.org/wiki/Ultra_(cryptography))).
- **Lesson:** Acting on secret knowledge can **reveal how you know**. Y10K: a defender who reacts too precisely to a decrypted message tells the intruder the message was read. Attribution cuts both ways.

### 2.12 Deception: Fortitude, the Ghost Army, Mincemeat (1943–44)
- **Fortitude:** created a fictitious army group (FUSAG) through false radio traffic, dummy equipment and double agents, to suggest the invasion would land at the Pas de Calais ([Wikipedia: Operation Fortitude](https://en.wikipedia.org/wiki/Operation_Fortitude)). Decrypts later showed Germany believed Normandy was a feint even after D-Day ([Wikipedia: Ultra](https://en.wikipedia.org/wiki/Ultra_(cryptography))).
- **Ghost Army:** the 23rd Headquarters Special Troops used inflatable tanks, loudspeakers playing recorded battle sounds and false radio traffic; about 1,100 men simulated forces of up to 40,000 ([Smithsonian](https://www.smithsonianmag.com/history/how-the-ghost-army-of-wwii-used-art-to-deceive-the-nazis-180980336/)).
- **Mincemeat:** a corpse carrying false papers washed ashore in Spain, suggesting landings in Greece and Sardinia instead of Sicily ([National WWII Museum](https://www.nationalww2museum.org/war/articles/secret-agents-secret-armies-operation-mincemeat)).
- **Lesson:** Deception succeeds when it **feeds what the enemy already expects** through several channels at once. Y10K deception should combine false beacons, false traffic and false routes.

### 2.13 SOSUS (1950s–)
- **What:** A US Navy passive sonar system of seabed hydrophone arrays that tracked Soviet submarines; its existence was classified and covered as oceanographic research ([Wikipedia: SOSUS](https://en.wikipedia.org/wiki/SOSUS)).
- **Procedure:** LOFARgrams plotted acoustic energy and frequency against time; trained personnel identified submarine **signatures**. Two or more arrays gave bearings for triangulation (same source).
- **Lesson:** Passive listening plus a **signature library** identifies by sound. Y10K's Accent Library.

### 2.14 Cold War ELINT, ferrets, U-2/SR-71 and OXCART
- **Ferrets:** aircraft and satellites that provoked or recorded radar emissions to map air defences ([The Space Review](https://www.thespacereview.com/article/1360/1)).
- **OXCART:** the CIA's A-12 was "America's first stealth plane", though never completely stealth, because fuel needs forced airframe changes that made it easier to track; its radar-absorbing structures and shaping laid the foundation for later stealth ([CIA](https://www.cia.gov/stories/story/oxcart-vs-blackbird-do-you-know-the-difference/)).
- **Lesson:** Reconnaissance often works by **making the other side transmit**. Stealth is a compromise with range, fuel and payload.

### 2.15 Ufimtsev, Have Blue and the F-117 (1962–1983)
- **What:** Ufimtsev's 1962 work on edge waves in the physical theory of diffraction was translated by the US Air Force in 1971 and "played a critical role" in F-117 and B-2 design ([Wikipedia: Ufimtsev](https://en.wikipedia.org/wiki/Pyotr_Ufimtsev)). Have Blue was the first aircraft whose shape was set by radar engineering; facets deflected waves away from the emitter ([Wikipedia: Have Blue](https://en.wikipedia.org/wiki/Have_Blue)).
- **Lesson:** Stealth is **geometry and materials**, computed, and it reduces but does not remove detection.

### 2.16 The F-117 shootdown (27 March 1999)
- **What:** An SA-3 battery under Zoltán Dani downed F-117 "Vega 31" ([Wikipedia](https://en.wikipedia.org/wiki/1999_F-117A_shoot-down)).
- **Procedure (one account):** The battery relocated often and used radar in bursts of about 20 seconds to avoid anti-radiation missiles; a lower-frequency P-18 radar could detect the aircraft's presence without giving targeting data; the F-117 was caught with bomb bay doors open ([National Security Journal](https://nationalsecurityjournal.org/what-about-stealth-how-the-f-117-nighthawk-was-shot-down/)).
- **Disputed:** Wikipedia reports the aircraft "was not acquired on radar, despite claims by the Serbian military", but was tracked visually and by its repeated route, with missiles launched at the expected crossover point ([Wikipedia](https://en.wikipedia.org/wiki/1999_F-117A_shoot-down)).
- **Lesson:** Either way, **predictable routes, brief exposure of openings, and emission discipline** decided the outcome. Y10K: repeating a route builds a pattern the defender can exploit; opening a "door" (re-light, arrival) spikes signature.

### 2.17 Wild Weasel and SEAD (1965–)
- **What:** Aircraft that baited enemy radars into transmitting, traced the emissions to their source, and attacked them; first success 22 December 1965 against a Fan Song radar at Yên Bái ([Air & Space Forces Magazine](https://www.airandspaceforces.com/this-day-in-airpower/december-22-1965/); [Wikipedia](https://en.wikipedia.org/wiki/Wild_Weasel)).
- **Lesson:** An active sensor is also a **beacon**. Y10K: an active ping reveals the pinger.

### 2.18 Passive coherent location
- **What:** Radar that uses other transmitters' signals. The first British radar experiment in 1935 detected a bomber at 12 km using the BBC shortwave transmitter at Daventry ([Wikipedia: Passive radar](https://en.wikipedia.org/wiki/Passive_radar)).
- **Lesson:** A silent watcher can use **someone else's emissions** as illumination. Y10K: a star's radio noise or a rival's broadcasts can light up a quiet wing for a passive listener.

### 2.19 Emission control at sea: Pearl Harbor approach and the Falklands
- **Pearl Harbor:** see 2.8; radio silence plus deception hid the strike force.
- **Falklands, 4 May 1982:** HMS Sheffield's UAA1 warning receiver was blocked by an "unauthorised" transmission from the ship's own satellite communications (SCOT) when the Exocet was launched ([Wikipedia: HMS Sheffield](https://en.wikipedia.org/wiki/HMS_Sheffield_(D80))).
- **Lesson:** Your own transmissions can **blind your own listening**. Y10K: transmitting and listening compete for the Array.

### 2.20 Doppler and moving target indication (MTI)
- **What:** MTI separates moving targets from clutter by comparing successive returns or by Doppler shift ([Wikipedia: MTI](https://en.wikipedia.org/wiki/Moving_target_indication)).
- **Lesson:** Motion leaves a frequency signature; a drifting object and a thrusting one look different. Y10K: drive accent and Doppler drift.

### 2.21 Over-the-horizon radar
- **What:** Australia's JORN refracts HF waves off the ionosphere to see 1,000–3,000 km, beyond the horizon ([DST Group](https://www.dst.defence.gov.au/innovation/jindalee-operational-radar-network)).
- **Lesson:** Long wavelengths and indirect paths extend reach but reduce precision. Y10K: long-range listening gives direction and presence, not identity.

### 2.22 Space surveillance: SPADATS, space fence, catalogue correlation
- **What:** SPADATS (1960) integrated US space tracking under NORAD, combining the Air Force Spacetrack network and Navy systems ([Wikipedia: SPADATS](https://en.wikipedia.org/wiki/Space_Detection_and_Tracking_System)). New detections that fail to match known orbits are "uncorrelated tracks" until an orbit is fitted and attributed ([SatCat SSA guide](https://satcatssa.com/orbital-debris-cataloging-analyst-objects-tracking.html)).
- **Lesson:** Identification in space is **catalogue matching**: correlate against what should be there; the unmatched is the anomaly. Y10K's correlate step.

### 2.23 MH370 (from v1) and UAP identification (from v1)
- **MH370:** transponder off at the handoff, ACARS cut without log-off, border seam, blending into traffic, turn after leaving coverage; leaked by primary radar replay, missed check-in, a phone connecting, Inmarsat handshakes and Doppler (transcript, see v1 section 1).
- **UAP:** multi-sensor registration, kinematic envelopes, distance first, parallax checks, baseline of normal, catalogue and orbit correlation ([ODNI 2021](https://www.project1947.com/oni/odniuap2021.htm); [NASA 2023](https://science.nasa.gov/wp-content/uploads/2023/09/uap-independent-study-team-final-report.pdf); [AARO FY2024](https://media.c5n.com/adjuntos/326/documentos/000/304/0000304376.pdf); [Galileo Project](https://arxiv.org/abs/2305.18566)).

---

## 3. Historical-precedent table

| Y10K mechanic | Real precedent(s) | Realistic | Game abstraction |
| :--- | :--- | :--- | :--- |
| Listening Array captures traffic and drive echoes | Y-service, HF/DF, SOSUS, primary radar | Passive listening hears farther than active sensing; a drive echo can locate a silent wing without identifying it | Subspace is prompt; range in map units |
| Charting a star | Chain Home coverage; Sensors & Radar | Sensing is not listening. A dish, a hull sensor, or Sensors & Radar charts a neighboring star. The Array does not. | Envelopes on the drifting star field |
| Identity beacon with SHA-256 ship code | IFF transponder | Cooperative reply identifies; silence means unidentified | Code derived from owner name hash |
| Headers readable first (FROM, TO, SECTOR…) | Call signs and addressing in traffic analysis; Japanese collective call signs | Headers carry routing and identity even when bodies are sealed | 7 fixed ladder levels |
| Drive echo (passive reflection) | Primary radar, Chain Home | Echo falls as 1/R⁴ if actively pinged; passive bounce needs an illuminator | Echo modelled as an emission-like "loudness" |
| Active ping | Radar, Wild Weasel bait | Reveals the pinger | Ping costs energy and logs an emission |
| Filter / correlate step | Dowding Filter Room; catalogue correlation | Compare reports, remove duplicates, match against expected | One tick |
| Traffic analysis | Y-service call-sign counts, volume warnings | Patterns reveal intent without content | Counts per tick |
| Direction finding / triangulation | HF/DF bearings from two escorts | Two bearings fix a position | Two listening points |
| Signature / accent library | SOSUS LOFARgrams; Y-service operator "fist" | Repeated signatures identify class and operator | Accent Library component |
| EMCON / going dark | Japanese radio silence; MH370 | Silence hides identity but absence can be noticed | Cold Plug, Beacon Damper |
| Emission discipline vs own listening | HMS Sheffield SCOT blocking | Own transmissions blind own receivers | Array cannot listen fully while transmitting |
| Decoys | Window; Taxable/Glimmer | False contacts must move plausibly | Decoy buoys and ghost contacts |
| Jamming / scrambling | Battle of the Beams jammers | Corrupts the signal | Scrambler raises encoding layers |
| Spoofing | Fortitude false radio traffic; Ghost Army | Multi-channel false picture | False Beacon, false traffic |
| Misclassification | Opana Point | Detection is not identification | Classify step with confidence |
| Protecting a source | Ultra / Boniface | Reacting reveals knowledge | Attribution penalty for overt reaction (proposed) |
| Capturing enemy sensors | Bruneval | Hardware reveals capability | Salvage / dig reveals rival Array level |
| Stealth shaping | Ufimtsev, Have Blue, OXCART | Reduces RCS, never zero; fuel and payload trade-offs | Glare Screen, hull stealth factors |
| Low-frequency / long-wave detection | F-117 shootdown accounts; OTH radar | Long waves less affected by shaping | Long-wave Array upgrade sees stealth partially |
| Passive illumination by others | Daventry 1935 | Silent watcher uses others' signals | Star noise and rival broadcasts as illuminators |
| Predictable routes | F-117 repeated track (disputed account) | Patterns let defenders anticipate | Route repetition raises detection chance |
| Missed check-in | MH370; MH370 projected track | Absence of expected signal is evidence | Roll-call and circuit expectations |
| Satellite handshakes | Inmarsat arcs | Timing gives distance | Handshake timing gives range rings |
| Sensor fusion | Dowding system; UAP multi-sensor | Multiple independent senses corroborate | Contacts need two reports to become tracks |

---

## 4. The detection model (proposed)

### 4.1 Emissions
Every object has an **emission profile** per tick, made of channels:

| Channel | Source | Falls with distance | Readable content |
| :--- | :--- | :--- | :--- |
| `beacon` | identity beacon (IFF-like) | 1/R² | ship code, dynasty tag |
| `chatter` | routine status traffic, orders | 1/R² | message on the ladder |
| `drive` | drive under thrust (echo/harmonics) | 1/R² as radiated noise | accent = hull class |
| `thermal` | heat radiated by drive, reactor, life support | 1/R² | rough size |
| `handshake` | arrival, re-light, roll-call reply | 1/R² | timing gives range |
| `ping` | active sensor pulse | 1/R² for listeners | reveals pinger |

### 4.2 Loudness and detection
Proposed default: received loudness `L = E / (1 + (d / d0)^2)`, where `E` is emitted strength, `d` distance, `d0` a reference distance. A listening point detects a channel when `L` exceeds its threshold. Signal Interception lowers the threshold for traffic channels (`beacon`, `chatter`, `handshake`). Sensors & Radar is the Technical sensing skill: it widens sensor envelopes and charting, and it is not a Linguistics skill. The Listening Array still hears the `drive` channel, including a silent wing's drive echo, so the wing can be located by position without being identified. Active pings use a 1/R⁴ echo rule and are short-range.

### 4.3 Contacts, reports, tracks
- A **report** is one listening point's detection in one tick: direction, loudness, channels.
- A **contact** is a filtered set of reports believed to be one object (Filter Room).
- A **track** is a contact followed over ticks, with heading and speed estimates.
- A contact becomes a track only after **two reports** from different ticks or points (sensor fusion).

### 4.4 Cover and noise
- **Black holes:** block line of sight; lensing may duplicate a contact.
- **Star glare:** reduces drive and thermal loudness for listeners behind the star.
- **Drift currents:** cold drifting wings emit little drive noise.
- **Traffic:** circuits and dynasty routes raise background; shadowing hides in it.

---

## 5. Components (revised, each with precedent)

Ochre "items riding" on the hull sheet. Proposed slots: Scout 2, Fighter/Bomber 1, Frigate 2, Cruiser 3, Warship 3, Battleship 4, Colony/Transporter/Troop Carrier 2.

| Component | Precedent | Effect (proposed default) | Cost | Leaks |
| :--- | :--- | :--- | :--- | :--- |
| **Beacon Damper** | IFF off; MH370 transponder | Stops beacon broadcast | 40 CR, 2 energy/tick | 10% chance of a one-tick flicker showing the code |
| **Cold Plug** | EMCON, radio silence | Cuts chatter; drive loudness −60%; thermal −40% | 80 CR | Re-light handshake |
| **Scrambler** | Beams jamming; Ionut's scrambler rule | +2 encoding layers | 120 CR, 4 energy/tick | Scrambled traffic is flagged anomalous |
| **Shadow Drive** | Blending into traffic; MH370 Strait | Match a circuit or dynasty route | 150 CR, +15% fuel | Extra arrival on the circuit |
| **Seam Plotter** | Border seam flying | Shows envelope seams; −25% loudness on seams | 90 CR | none |
| **Drift Sail** | Cold drifting | Ride currents, no drive emission | 110 CR | Slow; mass at close range |
| **Glare Screen** | Stealth shaping | −40% drive/thermal when star or hole between wing and listener | 130 CR, 3 energy/tick | Lensing doubles near holes |
| **False Beacon** | Fortitude false traffic | Broadcast another code or dynasty | 160 CR, 3 energy/tick | Accent mismatch at level 4+ |
| **Window Dispenser** | Window, Taxable | Drops decoys that create 1–3 false contacts for 2 ticks | 100 CR | Decoys move at decoy speed; kinematics betray them |
| **Passive Ear** | Passive radar, Daventry | Listen without replying; uses others' emissions | 70 CR | none |
| **Handshake Choke** | Avoiding log-on | Suppress re-light and arrival handshake | 140 CR | Missing handshake on a seen arrival |
| **Ferret Probe** | Ferret flights | Provokes nearby Arrays to respond; reveals their position | 130 CR | Probe itself is heard |
| **Echo Buoy** | Forward listening posts | Extra listening point | 60 CR, 1 Gas | Can be found |
| **Chorus Mast** | HF/DF shore network | Second listening point for bearings | 300 CR, 6 energy/tick | none |
| **Accent Library** | SOSUS signatures; Y-service fist | −1 tick classification | 250 CR | none |
| **Roll-Call Beacon** | Check-ins, MH370 | Scheduled hails; missing reply logged | 100 CR, 2 energy/tick | Hails heard by others |
| **Long-Wave Array** | Low-frequency radar, OTH | Sees stealth partially: ignores half of Glare Screen reduction | 350 CR | Large, fixed |

---

## 6. Traffic as a language (Linguistics), grounded

Sensing and listening stay separate. `Sensors & Radar` is Technical: it charts and widens sensor envelopes. The Listening Array is Linguistics: it intercepts traffic and, by the binding decision, also hears drive echoes. A drive echo can give position. It does not identify the wing. Identification still needs the ladder, a beacon reply, or a sensor contact.

| Ladder level | Reading | Historical analogue | Skill |
| :--- | :--- | :--- | :--- |
| 0 | Headers: direction, star, time, type | Traffic analysis, call signs | Header Extraction |
| 1 | Presence of beacon, thrust | IFF reply present or absent | Signal Parsing |
| 2 | Signal history blocks | Traffic volume patterns | Cipher Analysis |
| 3 | Verbs: moving, turning, arriving; Doppler | MTI, Doppler | Frequency Decryption |
| 4 | Hull class by accent | SOSUS signatures | Frequency Decryption, Xenolinguistics |
| 5 | Route and habits; owner masked | Operator "fist", dialect | Xenolinguistics |
| 6 | Full history, names hashed | Decrypts with protected identities | Deep Cryptanalysis |
| 7 | Plaintext, owner confirmed | Full decrypt | Deep Cryptanalysis |

A pass takes 2 ticks and can be refined. A contact that is only a drive echo stays unidentified until a later reading or a sensor identification.

---

## 7. Scanning sequence, each step a real procedure

| Step | Procedure | Historical model | Time | Output |
| :--- | :--- | :--- | :--- | :--- |
| 1. Listen | Collect reports from Array, buoys, masts | Y-service, SOSUS | continuous | reports |
| 2. Parse | Separate signal from noise; tag channels | Signal Parsing | 1 tick | tagged reports |
| 3. Filter and correlate | Merge duplicates; match against expected traffic, circuits, catalogue | Dowding Filter Room; space catalogue | 1 tick | contacts; gaps and silences |
| 4. Triangulate | Bearings from two or more points; timing rings | HF/DF; Inmarsat arcs | 1–2 ticks | position area, heading |
| 5. Classify | Decision tree (section 8) | Opana lesson; UAP methods | 2 ticks | class + confidence |
| 6. Attribute | Hash matching, dialect, incident history | Ultra; level 6–7 | 2 ticks per pass | attribution |
| 7. Log and decide | Incident log; choose reaction without revealing source | Ultra source protection | same tick | incident |

---

## 8. Decision tree (revised)

1. **Corroborated?** Fewer than two reports → *unconfirmed report* (Filter Room rule).
2. **Beacon readable and matches catalogue?** → *known wing* or *circuit transport*; check accent. A drive echo with no readable beacon is located, not identified.
3. **Repeats an orbit each cycle?** → *orbital station / satellite*.
4. **Moves with a current, no drive channel?** → *drifting debris / star current*.
5. **Near a black hole and paired or displaced?** → *black-hole echo*.
6. **Kinematics implausible for any hull, short-lived?** → *decoy (Window)*.
7. **No beacon, drive echo present, accent not yet read?** → located silent wing, still unidentified.
8. **No beacon, drive accent fits a hull, plausible route?** → *dark wing*.
9. **Scrambled, spoofed, extra arrival, missing handshake?** → *scrambled intruder*, open incident.
10. Else → *unknown*, archive for refinement.

---

## 9. Anomaly catalog

Ghost wing; spoofed code; traffic that doesn't arrive; one arrival too many; missing handshake; re-light ping; beacon flicker; black-hole echo; drift contact; silent sector; late debris; scrambled burst; **decoy cloud**; **ferret probe**; **repeated route pattern**; **reaction that reveals a read message**.

---

## 10. Counterplay and balance

- Stealth costs speed, sensors, fuel, energy or slots, and leaks.
- Defenders win by bookkeeping: expected arrivals, roll-calls, archives, signature libraries.
- Active sensing reveals the sensor (Wild Weasel).
- Declared war: stealth is tactical. Undeclared harassment leaves incidents; attribution rises with ladder level.
- Protecting a source: reacting too precisely can reveal that a message was read.
- Offline players: Arrays keep filtering and classifying automatically; cap undeclared harassment while offline.

---

## 11. Decided, and still open

Decided by Ionut:
- The Listening Array hears drive echoes. A fully silent wing can be located by position, not identified.
- Sensing stays in Technical (`Sensors & Radar`). Linguistics reads traffic. Reading an echo as language does not move sensing into Linguistics.
- 1 tick = 1 hour in release, 1 second in development.
- Persistent galaxy of about 100 players. Wars are declared; undeclared harassment remains possible for a skilled player.
- GitHub `main` is the only source of truth.

Still open:
1. Is the beacon-off flicker a fair leak?
2. Should shadowing a dynasty route be easier for the same dynasty?
3. Should black holes lens echoes or only hide?
4. How many ochre slots per hull, and do components compete with riding hulls?
5. Offline protection: automatic classification and harassment caps?
6. Which attribution levels sit between Unknown and Confirmed?
7. Should active pings exist at all, given they reveal the pinger, or is all sensing passive listening?
8. Should decoys (Window) be allowed, and should their kinematics betray them?
9. Should reacting to intelligence risk revealing the source, as with Ultra?
10. Should light-speed delay be modelled at all, or abstracted into ticks as proposed?
11. Should the codex be visible to all players from the start, or unlocked only through play?

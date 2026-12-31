<!-- updated by Nhodianamv (2026-12-31): year-10000 intelligence and space-security design; Listening Array split into Technical hardware and Linguistics crew per the owner's 31 Dec ruling -->
# Y10K: Intelligence disciplines and space security, ten thousand years on

**Status: design only.** This file adds no gameplay code. Every number is a **proposed default**. The owner decides what becomes a rule.

The owner's ask: *What other -INT can we speculate to evolve in year 10000? Explore space theoretical speculation of SPACEINT and SPACESEC things that can be put in this game.*

This document takes today's intelligence disciplines, carries each one into a spacefaring galaxy, and turns the strongest into playable Y10K mechanics. The owner reads mechanics as what the player sees, decides, and waits for. Real history and real physics are cited. Speculation is marked where it begins.

Companion files in this folder, on the stealth design branch:

- `CONCEPT.md` — stealth, scanning, and contact identification.
- `CODEX.md` — 37 archival entries.
- `GAME_ADAPTATIONS.md` — what the code must change.
- `BUILD_BRIEFS.md` — briefs B1–B7. B1 is emission profiles.

`docs/stealth/` is not on `main`. This branch is based on `cursor/stealth-docs-a9fb` (PR #7).

---

## How to read this document

- **Grounded** means the claim is a present-day discipline, a measured physical fact, or a documented historical practice, with a link.
- **Speculative** means a year-10000 extrapolation. The physics root is real. The game use is a proposal.
- **Abstraction** means Y10K already treats a real limit loosely, and this file keeps that looseness unless the owner says otherwise. The main abstraction, already stated in `CONCEPT.md`, is that subspace traffic is prompt inside the Listening Array's envelope, and ticks stand in for delay.
- A **conflict** is flagged. It is not resolved here, unless the owner has since ruled. The Listening Array split below is such a ruling.

**Binding decisions this file does not contradict:**

- Persistent shared galaxy, about 100 players. 1 tick = 1 real hour in release, 1 second in development.
- Three pillars: Technical, Linguistics, Diplomatic.
- The 7-layer decryption ladder. Headers are FROM, TO, SECTOR, CLASSIFICATION, TIMESTAMP. Then partial words and sentences. Level 6 is the whole text with names hashed by SHA-256. Then full plaintext. A pass takes 2 ticks.
- Wars must be declared. A skilled player can still harass without declaring, with ships plus Linguistics hacking. Some ships carry signal scramblers. Incidents carry attribution Unknown / Suspected / Probable / Confirmed.
- Hull sheet: base stat plus three buffs. Green is the world the wing is posted on. Ochre is hulls and items riding with it. Artefact is a dig find. Stealth components take their own slots.
- Seven Dynasties: Solis, Aeris, Salis, Nitra, Vitra, Cinna, Quinta. Same-culture neighbours share traffic routes.
- Fog and contacts are computed on the server. Hidden information never reaches another player's client.
- The galaxy is a drifting star field: stars on slow currents, orbiting worlds, four black holes.
- **Listening Array split, ruled by the owner on 31 December 2026.** Elements of the Array sit in both pillars. This ruling settles the earlier conflict between the 29 December note, Concept README 6.2, PR #7, and the launch roadmap. This file follows the ruling.

**Technical holds the station hardware.** The Array building, the antenna field and its range, the receivers, the direction finders, and the power draw. Sensors & Radar sets range and sensitivity. Signal Interception sets how much traffic is caught. Counter-Spying detects taps on your own lines. Hardware gives position. It never gives meaning.

**Linguistics holds the crew.** Listeners staff each Array. They gain experience. They work the 7-level ladder. They learn a player's fist, the personal style of a sender, even through a scrambler. They drive attribution from Unknown to Confirmed.

**Flow.** Hear. Cross bearings from two Arrays, or from an Array and an Echo Buoy. Require two agreeing reports. Run 2-tick passes, at crew skill minus the target's scrambler. Classify. Attribute. Log.

**Precedents.** RAF Y stations intercepted traffic and took bearings ([GCHQ](https://www.gchq.gov.uk/information/branston-mere)). SOSUS listened passively and identified contacts from signatures, with two arrays giving a position (`CODEX.md` entries 23 and 24). The station hears and places. The watch floor reads.

---

## 1. Today's intelligence disciplines, sourced

The U.S. Intelligence Community names six basic collection disciplines: SIGINT, IMINT, MASINT, HUMINT, OSINT, and GEOINT ([Intel.gov](https://www.intelligence.gov/how-the-ic-works)). The table adds the further disciplines the owner asked for, plus the two space-awareness terms. Each row is one present-day definition and one authoritative link.

| Discipline | One-line definition | Source |
| :--- | :--- | :--- |
| **HUMINT** | Intelligence collected from human sources. It is the oldest collection method. | [CIA Spy Speak Glossary](https://www.cia.gov/resources/spy-glossary/) |
| **SIGINT** | Intelligence derived from electronic signals and systems used by foreign targets, including communications, radars, and weapons systems. | [NSA SIGINT Overview](https://www.nsa.gov/Signals-Intelligence/Overview/) |
| **COMINT** | Technical and intelligence information derived from foreign communications by other than the intended recipients. | [JP 3-55 glossary](https://irp.fas.org/doddir/dod/jp3-55/3-55gl.htm) |
| **ELINT** | Technical and intelligence information derived from foreign non-communications electromagnetic radiations, other than nuclear detonations or radioactive sources. | [JP 3-55 glossary](https://irp.fas.org/doddir/dod/jp3-55/3-55gl.htm) |
| **FISINT** | Technical and intelligence information derived from intercept of foreign instrumentation signals, including telemetry, beaconry, tracking, and video data links. | [JP 3-55 glossary](https://irp.fas.org/doddir/dod/jp3-55/3-55gl.htm) |
| **MASINT** | Measurement and signature intelligence: quantitative and qualitative analysis of physical attributes, so a target can be detected, located, and identified from what it is and how it performs. | [ODNI MASINT Primer](https://www.odni.gov/files/ODNI/documents/21-113_MASINT_Primer__2022.pdf) |
| **MASINT, acoustic** | Airborne, underwater, and ground acoustic systems locate fire, vehicles, ships, and submarines from the sound they make. | [ODNI MASINT Primer](https://www.odni.gov/files/ODNI/documents/21-113_MASINT_Primer__2022.pdf) |
| **MASINT, nuclear** | Detection, identification, and characterization of nuclear sources and events, including gamma rays, neutrons, and X-rays. | [ODNI MASINT Primer](https://www.odni.gov/files/ODNI/documents/21-113_MASINT_Primer__2022.pdf) |
| **MASINT, radiometric** | Measurement of the strength of emitted or reflected energy, including infrared sensors that track heat. | [ODNI MASINT Primer](https://www.odni.gov/files/ODNI/documents/21-113_MASINT_Primer__2022.pdf) |
| **MASINT, spectral** | Measurement of the frequencies and wavelengths of radiation associated with a target or event. | [ODNI MASINT Primer](https://www.odni.gov/files/ODNI/documents/21-113_MASINT_Primer__2022.pdf) |
| **MASINT, seismic** | Geophysical measurement of vibrations and pressure waves, used to detect explosions, vehicles, and underground activity. | [ODNI MASINT Primer](https://www.odni.gov/files/ODNI/documents/21-113_MASINT_Primer__2022.pdf); [CTBTO seismic monitoring](https://www.ctbto.org/what-we-do/monitoring-technologies/seismic-monitoring) |
| **IMINT** | Representations of objects reproduced electronically or by optical means. Imagery can come from visual photography, radar, and electro-optics. | [Intel.gov](https://www.intelligence.gov/how-the-ic-works) |
| **GEOINT** | Exploitation and analysis of imagery and geospatial information to describe, assess, and depict physical features and geographically referenced activities. | [10 U.S.C. § 467](https://uscode.house.gov/us/usc/t10/s467/); [NGA](https://www.nga.mil/resources/Products_&_Services.html) |
| **OSINT** | Intelligence derived exclusively from publicly or commercially available information that addresses a specific intelligence requirement. | [IC OSINT Strategy 2024–2026](https://www.dni.gov/files/ODNI/documents/IC_OSINT_Strategy.pdf) |
| **TECHINT** | Intelligence derived from exploitation of foreign material. | [JP 2-0 glossary](https://irp.fas.org/doddir/dod/jp2-0/j2-0gl.htm) |
| **CYBINT** | Cyber intelligence: collection, processing, analysis, and dissemination of information from all sources on foreign actors' cyber programs, intentions, capabilities, tactics, and operations, and on the structure of foreign information systems. The 2014 National Intelligence Strategy uses this name. Joint doctrine does not list CYBINT as one of the six basic disciplines. | [2014 National Intelligence Strategy](https://nsarchive.gwu.edu/sites/default/files/documents/Document-22-national-intelligence-strategy-2014.pdf) |
| **FININT** | Financial intelligence: collection, analysis, and dissemination of financial information to follow money trails. FinCEN is the U.S. financial intelligence unit. | [FinCEN](https://www.fincen.gov/about-fincen); [Treasury TFI](https://home.treasury.gov/about/offices/terrorism-and-financial-intelligence) |
| **ACINT** | Intelligence derived from the collection and processing of acoustic phenomena. Navy specialists classify a contact from its acoustic signature. | [JP 2-0 glossary](https://irp.fas.org/doddir/dod/jp2-0/j2-0gl.htm); [U.S. Navy](https://www.navy.mil/Press-Office/News-Stories/display-news/Article/2265228/lassen-oni-train-together/) |
| **SSA** | Space situational awareness: knowledge and characterization of space objects and their operational environment, needed for safe, stable, and sustainable space activities. | [NASA Space Sustainability Strategy](https://www.nasa.gov/wp-content/uploads/2024/04/nasa-space-sustainability-strategy-march-20-2024-tagged3.pdf); [ESA SSA](https://www.esa.int/articles/about-us/directorates/operations/about-ssa) |
| **SDA** | Space domain awareness: the timely, relevant, and actionable understanding of the operational environment that lets forces plan, execute, and assess space operations. It is broader than tracking objects. | [Space Force SDP 3-100](https://www.starcom.spaceforce.mil/Portals/2/SDP%203-100%20Space%20Domain%20Awareness%20%28Change%201%20Final%29.pdf) |

**SPACEINT**, as used in this file, is a proposed name for intelligence about activity in space: who is moving, who is talking, what a drive or a world is doing, and what the sky itself is doing. It is not a present-day official discipline name. SSA and SDA are the closest official terms. **SPACESEC** is a proposed name for the security practice that protects those activities: emission control, cryptography, counter-intelligence, and the protection of routes, sources, and absent commanders.

---

## 2. Year-10000 extrapolations

Each subsection starts from a real root, says what the future discipline would detect, states limits and countermeasures, and marks where real physics ends.

### 2.1 HUMINT becomes station HUMINT

**Real root.** HUMINT is intelligence from people ([CIA](https://www.cia.gov/resources/spy-glossary/)). Most collection is overt: debriefers, attachés, interviews ([Intel.gov](https://www.intelligence.gov/how-the-ic-works)).

**Year 10000.** People still talk. A diplomat, a tourist on a living world, a transport crew, or a defector from a rival seat can carry intent that a sensor cannot read. Tourism and transport circuits, remembered in whitepaper section 9, are the natural meeting places.

**Detects.** Plans, grievances, treaty meaning, and the difference between a bot seat and a human seat, once a person has spoken.

**Limits and countermeasures.** A source can lie, be doubled, or be burned. Cultural Fluency and Subtext sit on the Diplomatic pillar: Linguistics can recover the words, and Diplomacy recovers the meaning (Concept README 7.7).

**Grounded vs speculative.** People as sources are grounded. A galaxy-wide human network across light-years is speculative. In Y10K, light-delay is abstracted into ticks, so a "meeting" is a diplomatic or tourist arrival, not a radio call across the galaxy.

### 2.2 SIGINT becomes subspace SIGINT

**Real root.** SIGINT covers COMINT, ELINT, and FISINT ([JP 3-55](https://irp.fas.org/doddir/dod/jp3-55/3-55gl.htm); [NSA](https://www.nsa.gov/Signals-Intelligence/Overview/)). Traffic analysis can learn who talks, how often, and from where, without reading the content ([GCHQ, Y stations](https://www.gchq.gov.uk/information/branston-mere)).

**Year 10000.** The Listening Array is the Y10K SIGINT station. Technical builds and powers it, sets its range, and decides how much traffic it catches. The Linguistics crew reads what the station caught. COMINT is the message on the ladder. ELINT is the non-message radiation: drive harmonics, radar-like pings, scrambler noise. FISINT is telemetry: handshake timing, roll-call replies, fuel and status bursts.

**Detects.** The hardware gives a bearing, and with a second Array or an Echo Buoy, a position. The crew then reads headers, then fragments. A drive echo can locate a silent wing. The hardware still does not name it. Meaning comes from the crew's ladder work.

**Limits and countermeasures.** Silence, header masking, scramblers, and false traffic. Japanese forces in 1941 buried addressees inside encrypted text and nearly blinded traffic analysis (`CODEX.md` entry 13, citing a secondary account already used by the stealth docs).

**Grounded vs speculative.** Intercept, direction finding, and traffic analysis are grounded. "Subspace" as a prompt medium is a Y10K abstraction, stated in `CONCEPT.md`.

### 2.3 MASINT becomes signature intelligence of hulls and worlds

**Real root.** MASINT measures intrinsic signatures: sound, heat, spectrum, vibration, nuclear radiation ([ODNI MASINT Primer](https://www.odni.gov/files/ODNI/documents/21-113_MASINT_Primer__2022.pdf)). The primer notes that MASINT is difficult to deceive, because it measures how a thing actually performs.

**Year 10000.** A hull's drive accent, thermal glow, and spectral lines are MASINT. A world's industry changes its heat and its spectrum. Entropy Detection, already on the Technical pillar in the whitepaper, is a world-signature skill.

**Detects.** Hull class, rough size, whether a yard is working, whether a drive is lit. It does not, by itself, read a name.

**Limits and countermeasures.** Cold running, glare screens, star cover, and blending into traffic. A signature library helps, and a spoofed accent fails when the kinematics do not match (`CONCEPT.md` decision tree).

**Grounded vs speculative.** Signature measurement is grounded. Calling a drive harmonic "acoustic" in vacuum is an analogy: space has no air, so the game's "sound" is radiated energy and echo, not pressure waves. That analogy is already in the stealth docs (SOSUS as the model for the Accent Library).

### 2.4 IMINT and GEOINT become star-field GEOINT

**Real root.** IMINT is a picture of an object ([Intel.gov](https://www.intelligence.gov/how-the-ic-works)). GEOINT ties imagery to place ([10 U.S.C. § 467](https://uscode.house.gov/us/usc/t10/s467/)).

**Year 10000.** Charting a star, seeing a world's ring, and watching an orbit are GEOINT. The live map already marks worlds as yours, adversary, neutral, empty, or used (whitepaper section 9).

**Detects.** Where a world is, what ring it wears, whether a star has been charted. A picture of a posted wing, once sensors allow it.

**Limits and countermeasures.** Fog. A star opens by arrival or by a sensor envelope, depending on the launch design in the roadmap. Black holes block line of sight (`CONCEPT.md`).

**Grounded vs speculative.** Imaging and mapping are grounded. Under the 31 December ruling, Sensors & Radar is Technical hardware: it sets Array range and sensitivity, and the hardware returns a position. Charting a silent star remains a map question for Deep Space Cartography and for whatever sensor the launch design uses. The Array crew does not chart by reading a message.

### 2.5 OSINT becomes the open sky

**Real root.** OSINT is intelligence from publicly or commercially available information ([IC OSINT Strategy](https://www.dni.gov/files/ODNI/documents/IC_OSINT_Strategy.pdf)).

**Year 10000.** Public treaty notices, market books at a Trade Hub, dynasty route habits, and the books a player chooses to show are open sources. A rival who publishes a trade price has given OSINT away.

**Detects.** What a power is willing to say in the open: prices, pacts, public accusations.

**Limits and countermeasures.** Open sources can be planted. The OSINT strategy itself warns about provenance and validity, including machine-generated text.

**Grounded vs speculative.** Reading public traffic is grounded. A galactic public square is speculative. In play, OSINT is the desks that are already meant to be visible: market, diplomacy notices, world rings.

### 2.6 TECHINT becomes salvage and dig intelligence

**Real root.** TECHINT exploits foreign material ([JP 2-0 glossary](https://irp.fas.org/doddir/dod/jp2-0/j2-0gl.htm)). The Bruneval raid seized Würzburg radar parts and revealed the set's technology (`CODEX.md` entry 11).

**Year 10000.** A captured component, a wreck, or a dig find can reveal a rival's listening level, scrambler family, or hull fitting. Archaeology is already a remembered rule: a used world can be dug, and a find fills the artefact line of the hull sheet.

**Detects.** Capability, not current intent. A recovered scrambler tells you the family. It does not tell you tonight's order.

**Limits and countermeasures.** A planted wreck is a Mincemeat problem: false papers on a real object (`CODEX.md` entry 22).

**Grounded vs speculative.** Exploiting captured hardware is grounded. Reading a ten-thousand-year-old drive from a ruin is speculative, and it belongs with archaeological intelligence below.

### 2.7 CYBINT becomes Linguistics hacking

**Real root.** Cyber intelligence studies foreign cyber programs, operations, and the structure of information systems ([2014 National Intelligence Strategy](https://nsarchive.gwu.edu/sites/default/files/documents/Document-22-national-intelligence-strategy-2014.pdf)).

**Year 10000.** The owner's war rule already allows skilled undeclared harassment by ships plus Linguistics hacking. A scrambler raises encoding layers. Spying and Counter-Spying can raise or lower a sender's effective layer (Concept README 7.8, proposed default).

**Detects.** A successful hack can open a sealed letter further, or show that a channel was touched. The incident log records the attempt with an attribution level.

**Limits and countermeasures.** Counter-Spying is Technical hardware work: it detects a tap on your own lines. Higher sealing is the sender's choice. Hidden state stays on the server. A hack that reaches another player's client would break the fog rule. It must not.

**Grounded vs speculative.** Intrusion and defense are grounded. The named hacks are still an open follow-up on the README. This file does not invent their names.

### 2.8 FININT becomes credit and route intelligence

**Real root.** Financial intelligence follows money ([FinCEN](https://www.fincen.gov/about-fincen)).

**Year 10000.** Credits, trade hubs, and transport circuits leave a trail. A sudden credit movement, a hub that goes quiet, or a circuit that stops arriving is financial and traffic intelligence together. Whitepaper section 9 says traffic is an arrival, not a ship.

**Detects.** Who is buying fuel, which route is paying, whether a world has stopped receiving cargo.

**Limits and countermeasures.** False trades, split routes, and dynasty neighbours who share traffic and therefore share a noisy background.

**Grounded vs speculative.** Following transactions is grounded. Reading a rival's private ledger is not OSINT and must stay behind fog and the server view.

### 2.9 ACINT becomes drive-accent intelligence

**Real root.** ACINT classifies a contact from its acoustic signature ([U.S. Navy](https://www.navy.mil/Press-Office/News-Stories/display-news/Article/2265228/lassen-oni-train-together/)). SOSUS used signature libraries (`CODEX.md` entries 23 and 24).

**Year 10000.** In Y10K the analogue is the drive accent: hull class from the way a drive radiates. The Array hardware hears that channel and can place it. The Linguistics crew, helped by an Accent Library, learns the fist and shortens classification (`CONCEPT.md`). A scrambler hides the words. It does not fully hide the fist.

**Detects.** Class and operator habit. A drive echo alone locates and does not identify.

**Limits and countermeasures.** Cold Plug, Drift Sail, shadowing a circuit. An accent mismatch exposes a False Beacon at higher ladder levels.

**Grounded vs speculative.** Signature libraries are grounded. Vacuum "acoustics" are the game analogy named above.

### 2.10 SSA and SDA become the contact plot

**Real root.** SSA is knowledge of space objects and their environment ([NASA](https://www.nasa.gov/wp-content/uploads/2024/04/nasa-space-sustainability-strategy-march-20-2024-tagged3.pdf)). SDA adds intent, the electromagnetic environment, and the links between systems ([SDP 3-100](https://www.starcom.spaceforce.mil/Portals/2/SDP%203-100%20Space%20Domain%20Awareness%20%28Change%201%20Final%29.pdf)). Space identification is largely catalogue matching: an unmatched track stays uncorrelated until an orbit is fitted (`CONCEPT.md` section 2.22).

**Year 10000.** The contact plot is Y10K's SSA. Attribution, incidents, and diplomatic reading are the step from SSA to SDA: not only where the contact is, but what it is doing and who may be responsible.

**Detects.** Presence, track, class, confidence. Intent comes later, from Linguistics and Diplomacy.

**Limits and countermeasures.** One report stays unconfirmed. Two reports make a contact (`CONCEPT.md`). Hidden fleets never appear in another player's view.

**Grounded vs speculative.** Catalogue matching is grounded. A 100-player galaxy catalogue is a game system built on that practice.

### 2.11 Gravitational-wave intelligence (GRAVINT, proposed)

**Real root.** On 14 September 2015, LIGO observed gravitational waves from two black holes merging. The waves are ripples in spacetime, and the arrival-time difference between detectors helped locate the source ([LIGO](https://ligo.org/detections/gw150914/); [Caltech press release](https://www.ligo.caltech.edu/page/press-release-gw150914)).

**Year 10000, speculative.** A violent mass event — a black-hole encounter, a catastrophic drive failure, a weapon that moves a great mass — could in principle leave a gravitational signature. Four black holes already sit on the Y10K field.

**Detects, if the owner wants it.** A rare, loud event. Direction from two listening points. Not a quiet wing on patrol.

**Limits.** Today's detectors measure strains far smaller than a proton's width, and only for enormous masses ([LIGO](https://ligo.org/detections/gw150914/)). A ship drive is not a plausible gravitational-wave source with any physics we can cite. **Speculation begins** if the game treats a capital-ship jump as a gravitational event. This file does not recommend that.

**Playable residue.** Black-hole passages and rare disasters can log a "mass event" that every Array in range notices as a time-stamped disturbance, without identifying who caused it. Ordinary fleet movement stays on drive, thermal, and traffic channels.

### 2.12 Neutrino intelligence (NUINT, proposed)

**Real root.** Neutrinos pass through matter and are hard to stop. On 23 February 1987, Kamiokande-II recorded a neutrino burst from supernova 1987A ([IAU Circular 4338](https://www.cbat.eps.harvard.edu/iauc/04300/04338.html); [Nobel Prize 2002](https://www.nobelprize.org/prizes/physics/2002/9650-the-nobel-prize-in-physics-2002-2002-10/)). SNEWS exists to warn of a core-collapse supernova from neutrinos before the light arrives ([NASA GCN, SNEWS](https://gcn.nasa.gov/missions/snews)). IceCube watches a cubic kilometre of Antarctic ice ([NASA GCN, IceCube](https://gcn.nasa.gov/missions/icecube/)).

**Year 10000, speculative.** A reactor, a star, or a supernova is a neutrino source. A ship is not, at any detector scale we can cite.

**Detects.** A world's power state, if the owner wants reactors to be visible to a rare instrument. A stellar event.

**Limits.** Detection needs huge instruments and a huge source. Shielding a star is impossible. Shielding a conversation is irrelevant, because conversations are not neutrino sources.

**Playable residue.** Optional late skill: a Neutrino Watch that notices a world whose reactor output changed, even when the world is dark to ordinary sensors. It should be rare, slow, and easy to misread. It should not see fleets.

### 2.13 Light-delay and archaeological light (ARCHAEO-LIGHT, proposed)

**Real root.** Light takes time to travel. NASA states that looking out in space is looking back in time, because light needs time to cross the distance ([NASA Webb](https://science.nasa.gov/mission/webb/science-overview/science-explainers/how-does-webb-see-back-in-time/)). One-way light time is a standard spaceflight term ([NASA glossary](https://science.nasa.gov/learn/basics-of-space-flight/glossary/)). Light from one astronomical unit takes about 499 seconds ([JPL](https://ssd.jpl.nasa.gov/astro_par.html)). Mars messages take about 4 to 24 minutes one way ([NASA](https://www.nasa.gov/centers-and-facilities/goddard/space-communications-7-things-you-need-to-know/)).

**Year 10000.** Across a galaxy, the light you see left its source long ago. A distant battle, a yard flare, or a world's glow is a record of the past.

**Detects.** What a distant star looked like when the light left. Old traffic, if the light of a beacon is still crossing the field.

**Limits.** The picture is stale. Acting on it as if it were current is the Opana error in a new form: the detection can be real and the situation already changed (`CODEX.md` entry 12).

**Grounded vs speculative.** Light delay is grounded. **Y10K abstraction, already decided in the stealth docs:** subspace traffic inside the Array envelope is treated as prompt, and ticks carry the delay. This file keeps that abstraction for play inside the envelope, and proposes archaeological light only for distant, charted-or-glimpsed stars outside current sensor watch. The owner may refuse even that, and keep all delay inside ticks. See Open Questions.

**Playable form, if accepted.** A distant star shows a "light age" in ticks. The player sees the star as it was. A scout who arrives later may find the picture was old. The codex says plainly that the delay is real physics, and that the match shortens it so a 100-player hour-tick game can be played.

### 2.14 Entropy and thermal intelligence (THERMINT, proposed)

**Real root.** Hot objects radiate. The radiated power rises steeply with temperature, and the peak wavelength shifts as temperature changes ([NASA Goddard, Planck](https://pwg.gsfc.nasa.gov/stargaze/Q4.htm); [NASA SVS](https://svs.gsfc.nasa.gov/11005/)). In vacuum, a hull loses heat by radiating it (`CONCEPT.md` physics table). Whitepaper worlds already have an entropy baseline, and Entropy Detection reveals a surveyed world's Entropy Index.

**Year 10000.** Every working yard, lit drive, and living world is a heat source. A cold wing is dimmer. A world that only mines is still making power, and power becomes heat (whitepaper section 9).

**Detects.** Rough size of a contact. Whether a world is working. A re-light that spikes thermal output.

**Limits and countermeasures.** Cold Plug cuts thermal loudness and costs speed and systems. Star glare hides heat. A world cannot go fully cold and still pay its books.

**Grounded vs speculative.** Thermal radiation is grounded. The exact loudness numbers in the stealth briefs are proposed defaults.

### 2.15 Drive-wake intelligence (WAKEINT, proposed)

**Real root.** A moving ship leaves a wake that can outlast the moment of passage. NASA radar imagery has shown a ship wake about 28 kilometres long ([NASA JPL](https://www.jpl.nasa.gov/images/pia01799-space-radar-image-of-north-atlantic-ocean/)). The wake is a record of motion, separate from the hull.

**Year 10000, speculative.** Space has no water. The grounded analogue is a drive trail: exhaust, disturbed dust, or a fading drive echo along the path just flown. `CONCEPT.md` already lets the Array hear a drive echo and locate a silent wing.

**Detects.** That something thrust through a lane in the last few ticks. Heading, roughly. Not the name.

**Limits and countermeasures.** Drift Sail rides a current with little drive emission. A cold wing leaves a shorter trail. Traffic on a dynasty route fills the lane with ordinary wakes, so one more wake is hard to pick out.

**Grounded vs speculative.** Wakes in a medium are grounded. A persistent drive trail in vacuum is speculative. The playable version should be short-lived: a trail fades after a few ticks, so it is a clue, not a permanent road.

### 2.16 Stellar-current intelligence (CURRENTINT, proposed)

**Real root.** Stars move in families. ESA's Gaia mission maps stellar streams: groups of stars that share motion through the Milky Way ([ESA Gaia](https://www.cosmos.esa.int/web/gaia/iow_20180930)). Y10K's own map already puts stars on slow currents and lets nearby stars nudge one another (Concept README section 12; README on `main`).

**Year 10000.** A current is a road and a hiding place. A wing that rides a current with the Drift Sail spends little drive. A wing that fights the current burns louder.

**Detects.** Which lanes are cheap this season. Whether a contact is drifting with the field or thrusting across it. The decision tree in `CONCEPT.md` already treats "moves with a current, no drive channel" as drift.

**Limits and countermeasures.** Currents change as stars nudge one another. A chart from last week can be stale. Deep Space Cartography still gates the full map overview.

**Grounded vs speculative.** Stellar motion and streams are grounded. Treating a current as a stealth lane is a game extrapolation from the live star field, and it should stay slow enough that the player can see the drift.

### 2.17 Black-hole lensing intelligence (LENSINT, proposed)

**Real root.** Mass bends light. The 1919 eclipse expeditions measured starlight deflected by the Sun, as general relativity predicted ([NASA Hubble](https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-gravitational-lenses/); [ESA](https://sci.esa.int/web/observational-astronomy/-/13851-relativity-and-the-1919-eclipse)). A black hole can lens background light into distorted or multiple images ([LIGO science pages](https://ligo.org/detections/gw150914/) describe lensing in the merger simulations).

**Year 10000.** Four black holes sit on the field. `CONCEPT.md` already says a hole blocks line of sight, and that lensing may duplicate a contact. Open question 3 in that file asks whether holes lens or only hide.

**Detects.** A contact that appears twice, displaced, near a hole. A wing hidden behind the disk.

**Limits and countermeasures.** A doubled contact is easy to misclassify. The decision tree already has a branch for a paired or displaced contact near a hole. Glare Screen is weaker near a hole if lensing copies the signature (`CONCEPT.md` component table).

**Grounded vs speculative.** Lensing is grounded. Using a hole as a deliberate telescope is speculative and should stay a rare map event, not a default sensor.

### 2.18 Quantum-channel intelligence (QUANTINT, proposed)

**Real root.** Quantum key distribution uses quantum states to create a shared secret. Measuring the quantum channel disturbs it, so eavesdropping can be detected in principle ([NIST background](https://www.nist.gov/news-events/news/2004/04/background-quantum-key-distribution)). NIST also records that QKD still has technological and theoretical loopholes, and that NSA does not recommend QKD for national security systems ([NIST](https://www.nist.gov/cybersecurity-and-privacy/what-quantum-cryptography)). Separately, NIST has standardized post-quantum algorithms, including ML-KEM, meant to resist a future quantum computer ([NIST FIPS 203](https://csrc.nist.gov/pubs/fips/203/final)). SHA-256, already used for Y10K name hashes, is specified in FIPS 180-4 ([NIST](https://csrc.nist.gov/pubs/fips/180-4/upd1/final)).

**Year 10000, speculative.** A sealed channel might warn its owners that someone measured it. That is a security property, not a way to read the message.

**Detects.** That a tap was attempted. Not the plaintext.

**Limits.** Real QKD needs a quantum channel and still has loopholes. A year-10000 "untappable letter" would erase the Listening Array. This file does not recommend unreadable traffic as a default.

**Playable residue.** A high Linguistics seal can log "channel disturbed" to the sender when a rival starts a pass. The reader still waits 2 ticks. The sender learns that someone is working the letter, not who, until attribution rises. That is counter-intelligence, and it is optional.

### 2.19 Archaeological intelligence from digs (DIGINT, proposed)

**Real root.** Cultural heritage includes elements of an archaeological nature and archaeological sites ([UNESCO](https://whc.unesco.org/en/glossary/224)). Whitepaper section 9: archaeology reads what was on a used or ruined world and can return finds. It is not mining.

**Year 10000.** A used world is a record. A dig can return a component, a route habit, a dynasty mark, or a fragment of old traffic.

**Detects.** Past capability and past presence. The artefact buff on the hull sheet.

**Limits and countermeasures.** A rival can dig the same ruin. A planted find can mislead. The find column stays empty until a world actually yields one (whitepaper section 9).

**Grounded vs speculative.** Digging a site for what it holds is grounded. The game fiction of year-10000 ruins is the setting, not a physics claim.

### 2.20 Cultural and dynasty intelligence (CULTINT, proposed)

**Real root.** Traffic analysis and operator habit identify a sender by style, even after call signs change ([GCHQ](https://www.gchq.gov.uk/information/branston-mere)). Diplomatic meaning is a separate skill from literal text (Concept README 7.7).

**Year 10000.** Seven Dynasties are cultural principles. Same-culture neighbours share traffic routes. A route habit, a greeting formula, or a preferred seal can suggest a culture before it names a player.

**Detects.** Culture, register, and likely sympathy. Not a confirmed identity.

**Limits and countermeasures.** A False Beacon can wear another dynasty tag. Cultural Fluency is Diplomatic. A shared route also hides a shadowing wing in friendly traffic (`CONCEPT.md` open question 2).

**Grounded vs speculative.** Culture as an intelligence cue is grounded in traffic analysis and diplomatic practice. The seven named Dynasties are Y10K setting.

### 2.21 Economic and traffic intelligence (TRAFFINT, proposed)

**Real root.** Convoys were grouped because single merchant ships were easy to find and hard to protect; grouping made them harder to find and harder to attack ([Imperial War Museums](https://www.iwm.org.uk/history/second-world-war/battle-of-the-atlantic/the-convoys-that-helped-save-britain)). Expected arrivals and missed check-ins are evidence (`CODEX.md` entry 36).

**Year 10000.** Transport hulls run a constant circuit. Traffic is an arrival. A missing arrival, an extra arrival, or a route that goes quiet is intelligence.

**Detects.** That a circuit is alive, cut, or shadowed. Which worlds are trading.

**Limits and countermeasures.** Shadow Drive matches a circuit and adds an arrival. Dynasty routes raise the background. A cut route drops traffic and the power that traffic was feeding (whitepaper section 9).

**Grounded vs speculative.** Convoy practice and arrival bookkeeping are grounded. The Y10K circuit rule is already a remembered design rule.

### 2.22 Bot-behaviour intelligence (BOTINT, proposed)

**Real root.** Identification fails when a real contact is dismissed because it matches an expectation ([NPS, Opana Point](https://www.nps.gov/valr/learn/historyculture/opana-mobile-radar-site.htm)). OSINT tradecraft must watch for machine-generated text and false provenance ([IC OSINT Strategy](https://www.dni.gov/files/ODNI/documents/IC_OSINT_Strategy.pdf)). Prepopulation seats bots on unclaimed empires from tick 1, and those bots send traffic (Concept README 5A and 7.8).

**Year 10000.** A bot seat has habits: build order, route timing, reply delay. A human who takes the seat inherits the empire and then plays differently. Reading the change is intelligence.

**Detects.** Whether a neighbour still behaves like the bot that held the seat. A sudden change in route timing or seal habit.

**Limits and countermeasures.** A careful human can keep the bot's habits for a while. A bot can be written to vary. The one-time portal view is a seating exception; after takeover, fog returns (Concept README 5A).

**Grounded vs speculative.** Behavioural baselines are grounded in the Opana lesson and in traffic analysis. Prepopulation bots are a Y10K rule. Hidden bot-versus-human state must stay off other players' clients, except for cues the rules deliberately emit.

---

## 3. SPACESEC

Each practice below is tied to a historical precedent. The game rule is the security half of the intelligence half above.

### 3.1 Emission security

**Precedent.** NSA's TEMPEST program certifies equipment and test labs against compromising emanations from systems that process classified information ([NSA TEMPEST Certification Program](https://www.nsa.gov/Portals/75/documents/Cybersecurity/National%20Security%20Agency%20TEMPEST%20Certification%20Program.pdf)). DoD communications security includes transmission security and emissions security ([DoDI 8523.01](https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodi/852301p.pdf)). At sea, radio silence hid the approach to Pearl Harbor, and HMS Sheffield's own satellite transmission blocked its warning receiver (`CONCEPT.md` sections 2.8 and 2.19).

**What the player does.** The player sets beacon, cold running, and scrambler on a wing. The player sees the wing's own loudness on the hull sheet. Going quiet hides identity and can still leave a drive echo. Transmitting while the Array listens can blind the Array.

**Proposed default.** Emission state stays on the owner's view only. Other players receive contacts, not the rival's switch settings.

### 3.2 Cryptography over light-delay

**Precedent.** Real links have delay: Mars is minutes away, and deep-space messages are scheduled around that delay ([NASA](https://www.nasa.gov/centers-and-facilities/goddard/space-communications-7-things-you-need-to-know/)). Codes still have to work when the reply comes late. Ultra handling assumed the enemy must not learn the cipher was read ([GCHQ](https://www.gchq.gov.uk/information/how-codebreakers-helped-fight-battle-britain)).

**What the player does.** The player seals a letter. A rival who catches it waits 2 ticks per pass. The sender does not get an instant answer from a distant reader. Inside the Array envelope, Y10K keeps traffic prompt and uses the 2-tick pass as the wait.

**Proposed default.** Sealing higher costs power. A pass never reveals more than the reader's ceiling. Refinement keeps words already revealed (Concept README 7.5, proposed default).

**Flag.** If the owner later turns on true light-delay, a key agreed today may be stale when the reply arrives. That design is not required for launch.

### 3.3 Counter-intelligence

**Precedent.** Counter-intelligence is the activity of identifying, deceiving, exploiting, disrupting, or protecting against espionage and related hostile intelligence activity ([ODNI NCSC](https://www.odni.gov/about/mission-centers-directorates/ncsc/about/)).

**What the player does.** Counter-Spying, a Technical hardware skill, watches for a tap on the player's own lines. The incident log shows harassment. The player decides whether to answer, accuse, or stay quiet. Attribution stays Unknown until the Linguistics crew has read enough.

**Proposed default.** A detected probe opens an incident at Unknown. The crew's later passes raise attribution.

### 3.4 Insider and defector risk

**Precedent.** Aldrich Ames, a CIA officer, passed source identities to the Soviet Union; sources were arrested and some were executed ([CIA](https://www.cia.gov/legacy/museum/artifact/office-computer-used-by-aldrich-ames/); [CIA account of the hunt](https://www.cia.gov/stories/story/spy-catcher-jeanne-vertefeuille/)). NCSC coordinates insider-risk programs ([ODNI NCSC](https://www.odni.gov/about/mission-centers-directorates/ncsc/about/)).

**What the player does.** In a 100-player galaxy, the insider is another commander, a shared treaty annex, or a seat that changed hands. The player limits who sees a secret annex. A defector's report is HUMINT and can be false.

**Proposed default.** No persistent "spy unit" that walks into another player's worlds. Insider risk is informational: a leaked annex, a turned diplomat, a Prepopulation seat whose habits change. The listener crew is the sharper case, and it is set out in section 3.10.

### 3.10 The listener crew as an insider and a captive

**Precedent.** A listening station is only as safe as the people who staff it. Y-station crews intercepted traffic and took bearings; encoded traffic went on to the cryptographers, and the operators themselves knew where signals came from and how the watch was kept ([GCHQ, Aguila Wrens](https://www.gchq.gov.uk/sites/default/files/pdfs/publication/aguila-wrns.pdf)). Operators learned to recognise the fist of individual senders ([GCHQ, Branston](https://www.gchq.gov.uk/information/branston-mere)). When USS Pueblo was seized in January 1968, North Korea held a crew that included experienced signals technicians, and much classified material was not destroyed before capture ([NSA release summary](https://www.nsa.gov/portals/75/documents/news-features/declassified-documents/uss-pueblo/release-summary/USS_Pueblo_Release_20_Nov_2012.pdf)). A turned communications insider is the other half of the same risk: John Walker, a Navy communications specialist, passed cryptographic key material that let Soviet readers open naval traffic, and NSA's own history records that the damage followed from what he could read and from the keys he held ([National Archives, NSA cryptologic history](https://www.archives.gov/files/declassification/iscap/pdf/2016-220-pt-4-release-material-completed.pdf)).

**What the player sees.** Each Array has a crew. The crew's experience is visible to the owner: how far up the ladder they can read, and which fists they already know. A rival does not see that sheet.

**What a turned or captured crew leaks.** If a listener crew is turned, or if an Array world falls and the crew is taken, the captor learns two things the hardware alone does not hold. First, what that station can read: the crew's ladder ceiling, and which sealed traffic it has already opened. Second, the fists the crew has learned: which senders it can recognise through a scrambler. The captor does not automatically receive the victim's whole archive. The leak is the crew's skill and memory.

**What the player decides.** After a leak, the player can change seals, change fists by altering route habits and scrambler settings, move the remaining crew, or keep reading and accept that the rival now knows the ceiling. Counter-Spying can warn that a line is tapped. It does not, by itself, prove that a crew has turned.

**Proposed default.** A captured Array yields hardware facts at once: range, and that a station stood there. Crew memory leaks only if the crew is taken with the world, or if a later incident raises a crew compromise to Probable or Confirmed. A turned crew is an incident on the owner's log. Hidden crew sheets never reach another player's client. Numbers stay proposed: a leak lasts until the owner reseals, proposed 6 ticks, or until the crew is replaced, proposed 4 ticks of retraining at a lower ceiling.

### 3.5 Deception and denial

**Precedent.** Fortitude used false radio traffic, dummy equipment, and double agents ([stealth codex entry 20](https://en.wikipedia.org/wiki/Operation_Fortitude), already cited in `CODEX.md`). Window flooded radar with false plots (`CODEX.md` entry 09). Denial is the other half: silence, header masking, and routes that do not repeat.

**What the player does.** The player can fly dark, send false traffic, or keep a route irregular. The defender keeps a baseline of normal arrivals and treats a missing check-in as evidence.

**Proposed default.** Decoys, if allowed, must move plausibly. The stealth docs already leave decoys as an open question. This file does not decide it.

### 3.6 Protecting a source: the Ultra problem

**Precedent.** Formal Ultra rules said no action could be taken on Ultra information unless the same fact could have come from another source, or adequate cover was manufactured, such as a reconnaissance flight over a target Ultra had already revealed ([U.S. Navy history, Secret Messengers](https://media.defense.gov/2025/Jul/25/2003761271/-1/-1/0/SECRET_MESSENGERS.PDF)). Dowding and Park handled Battle of Britain decrypts with extreme care ([GCHQ](https://www.gchq.gov.uk/information/how-codebreakers-helped-fight-battle-britain)).

**What the player does.** The player reads a letter at level 5 or higher. If the player then moves a wing to the exact world named in the letter, the sender may infer the letter was read. The player can wait, send a scout first, or act on a second source.

**Proposed default, not a binding rule.** A reaction that matches a freshly read letter more closely than any open source can explain raises a "source risk" note on the reader's own incident desk. It does not automatically reveal the reader to the sender. The stealth docs already list this as open question 9. This file keeps it open.

### 3.7 Attribution and incident response

**Precedent.** Incident response is detect, respond, and recover, inside a wider cycle of preparation ([NIST SP 800-61 Rev. 3](https://csrc.nist.gov/pubs/sp/800/61/r3/final)). Public cyber attribution is a separate, careful act: agencies investigate before they name a responsible actor ([CISA advisory AA20-352A](https://www.cisa.gov/news-events/cybersecurity-advisories/aa20-352a); [DHS joint statement](https://www.dhs.gov/archive/news/2020/12/17/joint-statement-fbi-cisa-and-odni)).

**What the player does.** An incident appears with attribution Unknown. Ladder work can raise it to Suspected, Probable, or Confirmed. The player decides whether to declare war, protest, or watch.

**Proposed default.** The mapping already in build brief B5: levels 0–2 unknown, 3–4 suspected, 5–6 probable, 7 confirmed. Level 6 may show a SHA-256 hash, not a name. Incidents are visible to the victim. Diplomatic consequences wait on the owner.

### 3.8 Security of trade routes and transport circuits

**Precedent.** Britain grouped merchant ships into escorted convoys because there were not enough warships to guard each ship alone, and a convoy was harder to find and harder to attack ([Imperial War Museums](https://www.iwm.org.uk/history/second-world-war/battle-of-the-atlantic/the-convoys-that-helped-save-britain)).

**What the player does.** The player lays a circuit between held worlds. The route is visible (whitepaper section 9). Escorts, roll-calls, and expected arrivals protect it. A missed arrival is an incident.

**Proposed default.** One transport on the circuit does not drag war wings with it. A cut route stops the arrival and the power that arrival was feeding. Same-dynasty neighbours share routes, which helps trade and raises the traffic background.

### 3.9 Protection for offline players

**Precedent.** There is no single historical statute for "a commander who is away." The closest practices are standing orders, watch floors that keep classifying while the commander sleeps, and the Ultra rule that action must be covered. NIST incident response likewise assumes detection and recovery continue as an organizational watch, not only while one person is present ([NIST SP 800-61](https://csrc.nist.gov/pubs/sp/800/61/r3/final)).

**What the player does.** The player logs out. Arrays keep filtering. The player returns to contacts, incidents, and finished passes. The README already lists offline protection as an open question.

**Proposed default, from `CONCEPT.md` section 10.** The hardware keeps hearing. The crew keeps the watch: agreeing reports, passes already started, classification, and the incident log continue while the player is away. Undeclared harassment against an offline player is capped. The cap's size is an open question. Hidden information still never reaches another client. A crew left on watch is also a crew that can be taken if the world falls while the owner is away. That risk is part of section 3.10.

---

## 4. Game fit

Mechanics are written as what the player sees, decides, and waits for. The Listening Array follows the 31 December split: Technical hardware hears and places; the Linguistics crew reads, classifies, and attributes.

### 4.0 The Array, as the player uses it

1. **Hear.** The player raises an Array. Sensors & Radar sets how far and how faintly it hears. Signal Interception sets how much of the traffic in that envelope is caught. The station draws power. The player sees bearings and loudness. The player does not yet see meaning.
2. **Cross bearings.** A second Array, or an Echo Buoy, gives a second bearing. Two agreeing reports make a contact. One report stays unconfirmed.
3. **Pass.** The crew starts a 2-tick pass. Effective reading is crew skill minus the target's scrambler. A weak crew against a heavy scrambler stays on headers.
4. **Classify.** The crew names a class: circuit transport, dark wing, decoy, unknown. A drive echo can be located and still unclassified.
5. **Attribute.** Further passes move an incident from Unknown toward Confirmed. Level 6 may show a hash. The fist can support Probable before a name is confirmed.
6. **Log.** The incident is written for the victim. The player decides whether to watch, protest, or declare.

Hardware never skips to meaning. A crew never hears beyond the station's range.

### 4.1 What becomes playable

| Discipline | Playable? | Pillar and skill | Building or component | What the player sees | Wait | Counterplay |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Subspace SIGINT | Yes, core | Technical hardware catches and places. Linguistics crew works the ladder. | Listening Array; Echo Buoy | A bearing, then a crossed position, then headers and fragments | 2 ticks per pass | Silence, scrambler, false traffic |
| Drive echo / ACINT analogue | Yes, core | Hardware hears the echo and gives position. Crew reads accent and fist. | Listening Array; Accent Library | A located wing with no name | Two agreeing reports, then crew classification | Cold Plug, Drift Sail, shadowing |
| Thermal / entropy | Yes | Technical Entropy Detection for a surveyed world. Array hardware can show a heat band as a signature. The crew does not turn heat into a name. | Entropy skill; Cold Plug; Array receivers | A heat mark: dim, warm, or hot. A world entropy index after the skill. | 1 tick to refresh | Cold running; star glare |
| Star-field GEOINT | Yes | Deep Space Cartography still gates the full map. Array hardware gives position of what it hears, not a chart of a silent star. | Sensor dish or hull sensor for charting; Array for heard positions | A charted star, a world ring, or a heard position | Arrival or sensor tick | Fog; black-hole cover |
| Traffic and economic | Yes | Linguistics for intercepts; Technical for running the circuit; Diplomatic for trade treaties | Trade Hub; transport circuit | Expected arrivals, missing arrivals, hub prices the player is allowed to see | Circuit ticks | Escorts, irregular timing, dynasty cover |
| Dig / TECHINT | Yes, with archaeology | Technical for the dig. Linguistics if the find is a signal fragment. | Dig on a used world | A find on the artefact line, or a codex unlock | Dig ticks, proposed 3 | Rival dig; planted find |
| Dynasty / cultural | Yes | Diplomatic: Cultural Fluency. Linguistics for greeting formulas. | Embassy | A culture cue, not a name | 2 ticks if the cue is in a letter | False dynasty tag |
| Bot behaviour | Yes, lightly | Hardware catches the traffic. Linguistics crew notices the fist and the habit change. Diplomatic subtext weighs intent. | Listening Array | A habit change on a neighbour seat | Several ticks of baseline | Keep old habits; vary timing |
| Light-age | Optional | Map and sensor desks. Not a crew reading. | None new | "Light age: N ticks" on a distant star | The age itself | Arrive and look; do not trust the old picture |
| Drive wake | Optional | Hardware hears the fading trail and places it. Crew may later read an accent. | Drift Sail as counter | A fading trail behind a recent thrust | Trail fades in 3 ticks, proposed | Drift; blend into route traffic |
| Stellar current | Yes, as map fact | Technical Fuel and Propulsion for riding it | Drift Sail | Current arrows on charted lanes | Slow, visible drift | Burn across the current, louder |
| Black-hole lens | Optional | Hardware may show a doubled bearing. Crew classifies the pair. | Glare Screen interacts | A doubled contact near a hole | 2 ticks to classify | Treat pairs as suspect |
| Quantum tap warning | Optional, late | Technical Counter-Spying detects the tap. Linguistics sets the seal. | High seal | Sender sees "channel disturbed" | Same tick as the rival's pass start | Do not start a pass; or accept the warning |
| Gravitational watch | Optional, rare | Technical hardware upgrade | None at launch | A mass-event mark, no identity | 1 tick | Rare events only |
| Neutrino watch | No for launch | — | — | — | — | Too far from cited detector reality for fleets |
| HUMINT / defector | Light | Diplomatic | Embassy | A report with a confidence, not a fact | 2 ticks to weigh | Doubt; check a second source |
| CYBINT hacking | Yes, unnamed | Linguistics hacking, as the war rule already says. Technical Counter-Spying detects a tap on your own lines. | Scrambler on the defender | Incident; maybe a deeper reading | 2 ticks | Counter-Spying; higher seal |
| Listener crew | Yes, core | Linguistics crew on each Array. Technical Counter-Spying watches the lines. | Array crew; Echo Buoy | Crew ceiling, known fists, and a leak warning if the crew is taken | Passes of 2 ticks; retraining proposed 4 ticks | Reseal; change habits; replace the crew |
| OSINT | Yes | Diplomatic and the public desks | Trade Hub, diplomacy notices | Public prices and public notices | None beyond the tick | Say less in public |

### 4.2 Ladder and sensor plot

- **Headers** can carry TIMESTAMP. If light-age is accepted, a distant intercept also carries LIGHT AGE. Inside the Array envelope, light age is zero by the standing abstraction.
- **Bearing** appears as soon as one Array hears. **Position** appears only after two agreeing reports from two Arrays, or from an Array and an Echo Buoy.
- **Drive echo** appears on the contact plot as located, unidentified. It does not fill FROM or TO. Hardware stops at position.
- **Thermal** appears as a size band: small, medium, heavy. It does not name a hull.
- **Wake** appears as a fading line on the plot for the listener who heard it.
- **Fist** is a crew note: this sender matches a habit the crew has heard before, even through a scrambler. It supports attribution. It is not a name.
- **Level 6** still hashes names with SHA-256. A dynasty cue may appear earlier as a culture tag, never as a player name.
- **Level 7** is full plaintext and a confirmed sender, as the Concept README proposes.
- **Crew leak** appears on the owner's desk only: the rival may now know this station's ceiling and the fists it had learned.

### 4.3 Tick costs, proposed defaults

- Decryption pass: 2 ticks. Effective level is crew skill minus the target's scrambler. Unchanged wait.
- Two agreeing reports before a contact is confirmed. One report stays unconfirmed.
- Form a track from two reports: 1 tick after the second report.
- Classify: 2 ticks. Accent Library: minus 1 tick.
- Crew retraining after a leak: proposed 4 ticks, at a lower ceiling.
- Reseal after a leak: proposed 6 ticks of changed fists and seals.
- Thermal refresh: 1 tick.
- Wake lifetime: 3 ticks, then gone.
- Dig: 3 ticks, proposed, and only after archaeology is in the match.
- Quantum disturbance notice: same tick the pass starts, sender only.
- Offline watch: continues every tick. Harassment cap: proposed 1 undeclared incident per 24 ticks against a player who has been absent more than 24 ticks. The owner may change both numbers.

### 4.4 Conflicts with binding decisions and the whitepaper

1. **Listening Array split.** Settled on 31 December 2026. Technical holds the hardware. Linguistics holds the crew. Older texts still disagree with each other and with this ruling: Concept README 6.2 puts Sensors & Radar in Linguistics; the whitepaper keeps Sensors & Radar and Signal Interception in Technical; PR #7 keeps sensing Technical and listening Linguistic. Builders should follow the 31 December ruling. The older files are not rewritten by this document.
2. **Whitepaper map.** Sections 1–8 use a 10×8 quadrant grid. Launch uses the drifting star field. Currents, wakes, and lensing are written for the star field.
3. **Whitepaper fog.** Four states. `main` is binary charted or uncharted. Light-age and wakes assume the later fog, and can wait until that fog exists.
4. **Skill lists.** The 31 December ruling places Sensors & Radar, Signal Interception, and Counter-Spying with the Technical hardware, and places the ladder, fists, and attribution with the Linguistics crew. Whitepaper and Concept README skill counts still differ. This file does not add a new skill.
5. **Light delay.** Real delay conflicts with prompt subspace. The stealth docs already chose the abstraction. Archaeological light is the only place this file asks to show delay, and only as an option.
6. **Local simulation.** `main` runs in the browser. Server-side fog is a binding decision for the shared galaxy. New contacts must follow that rule when multiplayer lands.
7. **Offline protection.** Still open on the README. The cap above is a proposal.

### 4.5 Five strongest new disciplines for play

These five are the ones a player can understand in one sitting.

1. **Light-age.** The player looks at a distant star and sees a picture with an age on it, then decides whether to trust the old light or send a wing to look.
2. **Drive wake.** The player sees a fading trail and decides whether to follow it, knowing the trail gives heading and not a name.
3. **Thermal watch.** The player sees which worlds and wings are running hot, and decides whether to go cold and accept the slower, weaker wing.
4. **Stellar current.** The player reads the drift of charted stars and decides whether to ride a quiet lane or burn across it.
5. **Traffic bookkeeping.** The player watches expected arrivals on a circuit and treats a missing or extra arrival as the incident.

Black-hole lensing and bot-habit reading are close behind. Neutrino fleet detection is not recommended.

---

## 5. Codex entries

Sober archival voice, matching `CODEX.md`. Each entry is for the in-game learning layer. Word counts are in the body text only.

### 38. The Six Collections

The Intelligence Community describes six basic kinds of collection. Signals intelligence intercepts communications and other electronic signals. Imagery intelligence records objects by optical or electronic means. Measurement and signature intelligence reads the physical traces a target leaves. Human intelligence comes from people. Open-source intelligence comes from public or commercial information. Geospatial intelligence ties imagery to place. Later disciplines grew beside these six. They did not replace them. A commander who knows the six can see which older craft a new sensor is extending.

- **Era:** 20th–21st century
- **Source:** https://www.intelligence.gov/how-the-ic-works
- **Unlocks / explains:** The intelligence desks. Unlocked when the player first opens Research.

### 39. Words, Radars, and Telemetry

Signals intelligence is not one catch. Communications intelligence reads messages meant for someone else. Electronic intelligence reads non-communications radiation, such as a radar or a weapon seeker. Foreign instrumentation intelligence reads telemetry, beacons, and tracking signals sent by a machine to its own operators. A listener who hears only that a transmitter is active has learned something, even when the message stays sealed. Direction, timing, and type often arrive before content. That order is why a captured signal shows its headers first, and why a silent wing can still be placed by the radiation of its drive.

- **Era:** 20th century
- **Source:** https://irp.fas.org/doddir/dod/jp3-55/3-55gl.htm
- **Unlocks / explains:** COMINT, ELINT, and FISINT on the Array. Unlocked by researching Header Extraction.

### 40. The Signature

Measurement and signature intelligence records how a thing actually performs: its heat, spectrum, vibration, or radiation. A signature is a set of traits that marks one object or event off from another. Because the measurement is physical, it is hard to fake completely. A hull can dim its beacon and still radiate heat from a lit drive. A working yard changes the spectrum of its world. The reading gives class, size, and condition. It does not, by itself, give a name. A commander who watches only names will miss a wing that has gone quiet and is still warm.

- **Era:** 20th–21st century
- **Source:** https://www.odni.gov/files/ODNI/documents/21-113_MASINT_Primer__2022.pdf
- **Unlocks / explains:** Thermal and accent readings. Unlocked when a contact shows a thermal band.

### 41. Following the Money

Financial intelligence follows transactions. The Financial Crimes Enforcement Network describes its work as receiving and analysing financial data, because people who move value leave a trail. In a galaxy the trail is credits, hub prices, and cargo that actually arrives. A quiet ledger can mean thrift, or a cut route. The books a commander is allowed to see are the open part of that trail. A rival's private purse stays closed. A sudden purchase of fuel, read beside a route that has gone silent, is often the first public sign that a fleet is preparing to move.

- **Era:** 20th–21st century
- **Source:** https://www.fincen.gov/about-fincen
- **Unlocks / explains:** Trade and credit cues. Unlocked when a Trade Hub is raised, or when a circuit arrival is first logged.

### 42. Knowing the Space Around You

Space situational awareness is the knowledge of space objects and their environment needed for safe operations. Catalogues track what should be there. A new detection that matches no known orbit stays uncorrelated until it is fitted and attributed. Space domain awareness goes further: it asks what the object is doing, and what the electromagnetic links around it mean. A contact plot is the first of these. An incident with attribution is the second. Presence comes before identity, and identity comes before any claim about intent.

- **Era:** 21st century
- **Source:** https://www.nasa.gov/wp-content/uploads/2024/04/nasa-space-sustainability-strategy-march-20-2024-tagged3.pdf
- **Unlocks / explains:** Contact plot and catalogue matching. Unlocked when the first track is formed.

### 43. Looking Back by Looking Out

Light needs time to cross space. The Moon's light is about 1.3 seconds old when it reaches Earth. A more distant star is seen as it was when its light left. Telescopes are therefore time machines of a plain kind. A commander who treats an old picture as the present can act on a battle that has already moved. The match shortens this delay inside a listening envelope, and the record says so. The physics remains: distance is also age.

- **Era:** Physics, stated for the Webb mission
- **Source:** https://science.nasa.gov/mission/webb/science-overview/science-explainers/how-does-webb-see-back-in-time/
- **Unlocks / explains:** Light-age, if the owner accepts it. Otherwise it explains the standing abstraction. Unlocked when a distant star is first inspected.

### 44. Heat Must Leave

A warm object radiates. Its brightness and the wavelength of its peak emission depend on temperature. In vacuum there is no air to carry heat away, so a hull, a yard, and a living world all glow in the infrared according to how hard they are working. Going cold dims that glow and costs speed or output. A world that only mines is still making power, and that power becomes heat. A sensor that reads heat learns that work is being done. It does not learn the worker's name. Star glare and a cold hull can hide the glow for a time. They cannot hide a world that keeps its books open.

- **Era:** Physics
- **Source:** https://pwg.gsfc.nasa.gov/stargaze/Q4.htm
- **Unlocks / explains:** Thermal channel and Cold Plug. Unlocked when a contact shows a thermal band, or when Cold Plug is fitted.

### 45. The Wake Behind the Ship

A moving ship leaves a wake that can remain visible after the hull has passed. Radar images from orbit have shown wakes stretching many kilometres, sometimes lengthened by what the ship discharged. The wake records motion. It is not the ship. A drive trail in the game is a shorter cousin of that record: a fading line that says something thrust here, and says nothing certain about who. The trail is a clue for a few ticks. A commander who follows it still needs a second report before the contact can be trusted.

- **Era:** 1994 radar image; older wake practice
- **Source:** https://www.jpl.nasa.gov/images/pia01799-space-radar-image-of-north-atlantic-ocean/
- **Unlocks / explains:** Drive wakes, if accepted. Unlocked when the player first sees a fading trail.

### 46. Stars That Travel Together

Stars are not fixed lamps. Some travel in families, and tidal forces can draw those families into streams. The Gaia mission maps such streams by measuring how stars move. A chart of positions without motions is already out of date. On a drifting field, a current is both a road and a cover. A hull that rides the current spends less drive. A hull that fights it burns louder. A contact that moves with the field and shows no drive may be drift, debris, or a wing that has chosen to coast. The chart must be read again as the stars nudge one another.

- **Era:** 2018 Gaia stream map
- **Source:** https://www.cosmos.esa.int/web/gaia/iow_20180930
- **Unlocks / explains:** Stellar currents and Drift Sail. Unlocked when the player charts a second star, or fits a Drift Sail.

### 47. Mass Bends the Path of Light

In 1919, eclipse expeditions measured starlight bent by the Sun, close to the amount general relativity predicted. Later measurements confirmed the bending more tightly. A stronger mass bends light more. Near a black hole, a background source can appear displaced, stretched, or doubled. A contact that appears twice beside a hole may be one object seen along two paths. The disk itself can hide what lies behind it. The safe reading is suspicion first, and classification after a second report from a different line of sight.

- **Era:** 1919, and later confirmations
- **Source:** https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-gravitational-lenses/
- **Unlocks / explains:** Black-hole lensing on the contact plot. Unlocked when a contact appears near a black hole.

### 48. Ripples From a Merger

On 14 September 2015, the two LIGO observatories recorded gravitational waves from two black holes merging more than a billion light-years away. The waves are ripples in spacetime. They carried news of a catastrophe of enormous mass. The arrival time at the two sites helped place the source on the sky. Ordinary ships do not make such waves at any strength present instruments could use. A rare mass event on the field may still be logged as a disturbance. A patrol wing should not be. The record is a limit, not a promise of a new fleet sensor.

- **Era:** 2015
- **Source:** https://ligo.org/detections/gw150914/
- **Unlocks / explains:** The limit of gravitational sensing. Unlocked if a mass-event mark ever appears. Otherwise it stays in the archive as a physics note.

### 49. The Burst Before the Light

Neutrinos barely interact with matter. In February 1987, detectors recorded a burst of neutrinos from supernova 1987A, hours before the optical sighting was widely reported. Later warning networks were built to notice such a burst before the visible light of a collapsing star arrives. The sources that matter are stars and other huge engines. A conversation is not among them. A watch that claims to hear a fleet by neutrinos is claiming more than the record supports. The honest use, if any, is a rare watch on a star or a world's great power source.

- **Era:** 1987
- **Source:** https://www.nobelprize.org/prizes/physics/2002/9650-the-nobel-prize-in-physics-2002-2002-10/
- **Unlocks / explains:** Why neutrino watch is not a fleet sensor. Unlocked from the archive, or if a stellar event is logged.

### 50. Measuring the Channel

Quantum key distribution sends quantum states so that two parties can share a secret. A measurement disturbs those states, so a tap can in principle be noticed. The shared secret is then used to protect an ordinary message. The method still has loopholes, and it is not recommended for every national-security use. A sealed letter in the game may warn its sender that someone has begun to work it. The warning is not the text, and it is not a name. A commander who wants unread letters to stay unread still depends on the seal, the wait, and the silence of the reader.

- **Era:** 1984 protocol; NIST notes in 2004 and later
- **Source:** https://www.nist.gov/news-events/news/2004/04/background-quantum-key-distribution
- **Unlocks / explains:** Channel-disturbed notices, if accepted. Unlocked when the player first seals a letter at a high layer.

### 51. No Action Without Cover

Ultra decrypts were handled under a hard rule: do not act on them unless the same fact could have come from another source, or a cover could be made, such as a reconnaissance flight over the place already named. The source and the contents were kept to officers with a need to know. A careless reaction could tell the enemy that the cipher was broken, and the cipher would then be changed. A commander who reads a sealed letter and then moves straight to the named world teaches the sender the same lesson. Waiting for a second source is slower. It keeps the reading alive.

- **Era:** 1943 regulations
- **Source:** https://media.defense.gov/2025/Jul/25/2003761271/-1/-1/0/SECRET_MESSENGERS.PDF
- **Unlocks / explains:** Source protection. Unlocked when the player reads a message at level 5 or higher.

### 52. The Convoy

In the Second World War, merchant ships were grouped into escorted convoys because there were not enough warships to guard each ship alone. The first Atlantic convoy sailed on 2 September 1939. A convoy was harder to find than a single ship, and an attacker met the escort. A transport circuit is the same idea on a star field: cargo moves because the route exists, and a missed arrival is a warning. One transport on the circuit does not pull the war wings onto that road. A cut route stops the arrival, and the power that arrival was feeding.

- **Era:** 1939–1945
- **Source:** https://www.iwm.org.uk/history/second-world-war/battle-of-the-atlantic/the-convoys-that-helped-save-britain
- **Unlocks / explains:** Circuit security and missed arrivals. Unlocked when the player holds two worlds and a circuit runs.

### 53. The Crew Knows the Fist

A listening station is hardware and people. The aerials and receivers catch a signal and can say where it came from. The operators learn the rest: which traffic matters, how far a sealed message has been opened, and the fist of a sender they have heard before. In January 1968 USS Pueblo was seized with experienced signals technicians aboard, and material that had not been destroyed went with the ship. A captured or turned crew can tell an outsider what the station could read, and which fists it knew. Changing the aerial does not repair that leak. Changing the seal, the habits, and the watch does.

- **Era:** 1968, and the older Y-station practice
- **Source:** https://www.nsa.gov/portals/75/documents/news-features/declassified-documents/uss-pueblo/release-summary/USS_Pueblo_Release_20_Nov_2012.pdf
- **Unlocks / explains:** Crew experience, fists, and the leak if a crew is taken. Unlocked when the player first staffs an Array, or when an Array world is lost.

---

## 6. Glossary

This list extends the stealth documents. Terms already used there are kept, with the same meaning.

| Term | Meaning |
| :--- | :--- |
| **ACINT** | Acoustic intelligence: intelligence from collected and processed acoustic phenomena. |
| **ARCHAEO-LIGHT** | Proposed name for reading distant light as a record of the past. |
| **BOTINT** | Proposed name for reading bot and seat behaviour against a baseline. |
| **COMINT** | Communications intelligence: foreign communications taken by other than the intended recipient. |
| **COMSEC** | Communications security: measures that protect communications, including transmission security and emission security. |
| **CULTINT** | Proposed name for cultural and dynasty cues. |
| **CYBINT** | Cyber intelligence, as named in the 2014 National Intelligence Strategy. |
| **DIGINT** | Proposed name for intelligence from digs and salvage. |
| **ELINT** | Electronic intelligence: foreign non-communications electromagnetic radiation, other than nuclear or radioactive sources. |
| **EMCON** | Emission control: limiting what a ship or station radiates. |
| **EMSEC** | Emission security: denying an outsider information from compromising emanations. |
| **FININT** | Financial intelligence: intelligence drawn from financial records and trails. |
| **FISINT** | Foreign instrumentation signals intelligence: telemetry, beacons, tracking, and similar signals. |
| **GEOINT** | Geospatial intelligence: imagery and geospatial information used to describe places and activities. |
| **GRAVINT** | Proposed name for gravitational-wave or mass-event sensing. |
| **HF/DF** | High-frequency direction finding: bearings on a radio transmission, used to locate the sender. |
| **HUMINT** | Human intelligence: intelligence from human sources. |
| **IFF** | Identification Friend or Foe: a cooperative reply that identifies a contact. Silence is unidentified, not automatically hostile. |
| **IMINT** | Imagery intelligence: pictures of objects from optical, radar, or electro-optical sensors. |
| **LENSINT** | Proposed name for intelligence from gravitational lensing near a black hole. |
| **MASINT** | Measurement and signature intelligence. |
| **MTI** | Moving target indication: separating a moving target from clutter, often by Doppler. |
| **NUINT** | Proposed name for neutrino sensing. |
| **OSINT** | Open-source intelligence. |
| **OTH** | Over-the-horizon: sensing beyond the direct horizon, with longer reach and less precision. |
| **QUANTINT** | Proposed name for quantum-channel security and tap detection. |
| **RCS** | Radar cross-section: how strongly a target reflects radar, depending on shape, material, and wavelength. |
| **SDA** | Space domain awareness. |
| **SEAD** | Suppression of enemy air defences: finding and attacking sensors that must transmit to work. |
| **SIGINT** | Signals intelligence: COMINT, ELINT, and FISINT together. |
| **SOSUS** | Sound Surveillance System: a Cold War passive hydrophone network used to track submarines. |
| **SPACEINT** | Proposed name, in this file, for intelligence about activity in space. Not an official present-day discipline title. |
| **SPACESEC** | Proposed name, in this file, for security practice that protects space activity, sources, routes, and absent commanders. |
| **SSA** | Space situational awareness. |
| **TECHINT** | Technical intelligence from exploitation of foreign material. |
| **TEMPEST** | The NSA program name associated with controlling compromising emanations. |
| **THERMINT** | Proposed name for thermal and entropy intelligence. |
| **TRAFFINT** | Proposed name for traffic, circuit, and arrival intelligence. |
| **UAP** | Unidentified anomalous phenomena: the current official term for objects that remain unidentified after study. Used in the stealth docs as a model for careful classification. |
| **ULTRA** | The Allied name for intelligence from high-grade enemy ciphers, and the handling rules that protected that source. |
| **WAKEINT** | Proposed name for drive-wake intelligence. |
| **CURRENTINT** | Proposed name for intelligence drawn from stellar currents. |
| **SHA-256** | The hash used at ladder level 6 so a name can be matched later without being shown. Specified in NIST FIPS 180-4. |
| **Listening Array** | The station. Technical hardware hears and places. The Linguistics crew reads. Proposed working name. |
| **Echo Buoy** | A second listening point, so one Array can cross bearings. |
| **Fist** | The personal style of a sender. A crew can learn it even through a scrambler. |
| **Crew** | The Linguistics listeners who staff an Array, gain experience, work the ladder, and drive attribution. |
| **Ladder** | The 7-layer reading of a captured signal, from headers to plaintext. A pass takes 2 ticks. Effective reading is crew skill minus the target's scrambler. |
| **Attribution** | Unknown, Suspected, Probable, or Confirmed, on an incident. |
| **Sensors & Radar** | Technical hardware skill: Array range and sensitivity. |
| **Signal Interception** | Technical hardware skill: how much traffic an Array catches. |
| **Counter-Spying** | Technical hardware skill: detecting taps on your own lines. |

---

## 7. Open questions for the owner

1. **Light-age.** Should distant stars show an age on their light, or should all delay stay abstracted into ticks, as the stealth docs propose?
2. **Drive wakes.** Should a recent thrust leave a fading trail for a few ticks, or is the drive echo on the Array enough?
3. **Black holes.** Do the four holes only hide what is behind them, or can they also double a contact by lensing?
4. **Channel warning.** If a rival starts a decryption pass, should the sender see "channel disturbed"?
5. **Mass events.** Should rare disasters log a gravitational-style disturbance, with no identity attached?
6. **Neutrino watch.** Leave it out, as this file recommends for fleets, or allow a late watch on world reactors only?
7. **Offline cap.** Is automatic classification plus a harassment cap the right protection for a player who is away for days? What should the cap be?
8. **Ultra rule.** Should a too-precise reaction risk revealing that a letter was read?
9. **New skill names.** Should any proposed name in this file — light-age, wake, thermal watch — become a skill, or stay a use of skills that already exist?
10. **Codex.** Should entries 38–53 join the stealth codex, and should the codex be visible from the start or unlocked by play?
11. **Hacking names.** The war rule allows Linguistics hacking. Which hacks exist, and what does the victim see?
12. **Crew leak.** If an Array world falls, does the captor learn the crew's ceiling and known fists at once, or only after the crew is taken? The default in section 3.10 is a proposal.

Nothing in this list is decided by this document.

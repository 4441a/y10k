<!-- updated by Nhodianamv (2026-12-31): first astrophysics design from Harababura atomilor pp. 85-88, 94-95, and the black-hole page -->
# Y10K: Astrophysics of the living galaxy

**Status: design only.** This file adds no gameplay code. Every number that is not one of the owner's binding decisions is a **proposed default**. The owner decides what becomes a rule.

The owner asked to bring black holes and related physics from a Romanian book into Y10K, and said more pages will follow. This file is the place those pages land. It describes what a commander sees, decides, and risks. It does not change the match.

Companion files, none of them on `main` yet:

- Concept and living galaxy: [`CONCEPT_README.md`](https://github.com/4441a/y10k/blob/cursor/concept-readme-7e89/CONCEPT_README.md) on [PR #1](https://github.com/4441a/y10k/pull/1).
- Stealth, cover, and the first 37 codex entries: [`docs/stealth/`](https://github.com/4441a/y10k/tree/cursor/stealth-docs-a9fb/docs/stealth) on [PR #7](https://github.com/4441a/y10k/pull/7).
- Year-10000 intelligence, including lensing: [`INT_FUTURES.md`](https://github.com/4441a/y10k/blob/cursor/int-futures-adc7/docs/stealth/INT_FUTURES.md) on [PR #10](https://github.com/4441a/y10k/pull/10). Codex numbering there runs 38–53.
- Game theory, two clocks, ship-loss traits, and black-hole time: [`GAME_THEORY.md`](https://github.com/4441a/y10k/blob/cursor/game-theory-69db/docs/stealth/GAME_THEORY.md) on [PR #11](https://github.com/4441a/y10k/pull/11). Codex numbering there runs 54–70.

---

## How this file grows

The owner will send more photographed pages. Later work appends; it does not rewrite the sections already here, unless a later page corrects a figure.

1. **One section per book chapter.** Photographed chapters already have a section. Unphotographed chapters wait as a stub with the chapter number and the words "pages not yet sent."
2. **A running game-uses table** in section 7. New phenomena add rows. Old rows stay, even if a later page changes a proposed rule; the change is noted in the row.
3. **Codex entries** continue after the highest number already used. This file starts at 71, because [PR #11](https://github.com/4441a/y10k/pull/11) reaches 70.
4. **Open questions** stay at the end. A question the owner answers moves into the binding list and leaves the open list.

Each physical claim from the book is summarised in English, with a modern link beside it. Where the book's figure differs from the current value, the difference is written down.

---

## How to read this document

- **Book** means Marius Chiriță, *Harababura atomilor*, vol. I: *Geneza și evoluția universului*, Editura Sedona, ISBN 973-96013-1-6. Page numbers are the photographed pages.
- **Modern source** means NASA, ESA, a university page, or a peer-reviewed paper.
- **Proposed default** marks a radius, a tick cost, or a chance the owner may change.
- **Decided** marks a rule the owner has already given.
- **Open** marks a choice this file does not make.

The owner understands the match as what a player sees, decides, and risks. The prose below stays in that language.

---

## Binding decisions this file does not contradict

- Persistent shared galaxy, about 100 players.
- Drifting star field. Stars ride slow currents. Worlds orbit. **Four black holes** sit on the field.
- **Two clocks.** Ships and constructs resolve on ticks. Each player has one of 100 tick offsets. Listening, scanning, and sensing run live while the commander is logged in.
- Black holes **hide** what is behind them, inside a **limited hiding radius**. A hole gives **no ambush bonus** beyond that blocked line of sight.
- Time is **compressed** near a black hole. The direction is still open. [PR #11](https://github.com/4441a/y10k/pull/11) proposes **fewer ticks per real hour** near a hole, because real clocks run slow there.
- Resources: credits, metals, minerals, the fuels spice, oil, and gas, populations, and fleets. Worlds have Life and Entropy harvesting.
- A hull can carry a **horizon zone** ship-loss trait: a proposed 2% chance of loss on the tick the ship crosses that zone ([PR #11](https://github.com/4441a/y10k/pull/11), section 3.10).
- Sensing stays Technical. The Listening Array hears traffic and drive echoes. It does not chart stars.
- 1 tick = 1 real hour in release, 1 second in development.

The live map on `main` already places four holes: the largest at the centre of the field, and three smaller wells to the east, the north-west, and the south. Stars already feel a pull toward each hole and a sideways slip. This file gives those four wells names, types, and player-facing rules. It does not add a fifth hole.

---

## 1. The owner's source

Marius Chiriță, *Harababura atomilor*, vol. I: *Geneza și evoluția universului*, Editura Sedona, ISBN 973-96013-1-6.

The photographed pages covered so far:

| Pages | Chapter | What the pages cover |
| :--- | :--- | :--- |
| 85–88 | 4, protogalaxy evolution | Infalling gas, shocks, cooling, fragments, stellar generations, rotation, Parker instability |
| 94–95 | 5 | Heavy elements, star-formation rate, multiple stars, Roche lobes, stellar energy |
| Black-hole page | Page number not given in the summary | Four stellar types, primordial holes, supermassive holes, novae and supernovae |

A used copy of volume I is listed as 136 pages, Editura Sedona, Timișoara ([Okazii listing](https://www.okazii.ro/harababura-atomilor-marius-chirita-vol-1-a221795741)). The ISBN is the owner's citation.

---

## 2. Chapter 4 — Protogalaxy evolution (pp. 85–88)

### 2.1 What the pages say

Gas falls into a young galaxy. The inner layer grows denser, hotter, and higher in pressure. That inner pressure pushes back while outer gas keeps falling. When the speed difference equals the speed of sound, two shock waves form and separate the dense inner layers from the outer layer. Heating breaks the gas into fragments. The fragments stay bound by gravity and become galaxies after stars form.

The book sets the free-fall time equal to the time from the start of expansion to the isolation of protogalaxy clumps, about **3 billion years**. It writes a heating time \( t_f = R / v_g = R (GM/R)^{-1/2} \) and a cooling time \( t_c = (3/2) k \mu m_H T / (\Lambda \rho) \). When cooling beats heating, the core condenses: a dense compact nucleus inside a rarefied membrane. The book calls this a phase transformation.

Thermal instability splits the core. Gravitational instability makes condensations of **3×10⁷ to 10⁹ solar masses**. In a protogalaxy of about **100 billion solar masses** there can be tens of clouds up to 10⁹ solar masses, and hundreds to thousands of clouds of a few hundred thousand to tens of millions of solar masses. The clouds collide. Their motion becomes heat and leaves as light.

Star birth stops when the gas reaches **10⁷–10⁸ K** and resumes when the gas cools. Each cycle adds heavy elements. Later generations are richer in carbon, oxygen, nitrogen, and metals, and they sit toward the galactic centre and in the spiral arms. The book names **four stellar generations** in our galaxy, with the largest age gap about **5×10⁹ years** between halo stars and disc stars.

Section 4.2.2: angular momentum \( J = r \times Mv \) is conserved, so a contracting rotating cloud spins faster. Spin resists collapse only in the plane of rotation, so matter slides into that plane and a disc forms. Perfectly spherical galaxies are rare. Elliptical galaxies rotate slowly.

Parker's magneto-hydrodynamic instability (1966; the book cites Elmegreen's calculations in the 1980s): in spiral arms, gas flows along curved magnetic field lines toward the galactic plane and makes compressed zones that become self-gravitating, with fragments of about **10⁷ solar masses**. These are giant molecular clouds of hydrogen. Cosmic rays and ultraviolet light ionise only the surface of a dense cloud. As density rises, ionisation drops and the gas sheds its magnetic field. Angular momentum is then no longer braked, written as \( d(I\omega)/dt = -H^2 R^3 / 8 \), so the cloud can collapse and fragment into protostars.

### 2.2 Modern reading

The heating-versus-cooling picture is still the right family of ideas. A cloud collapses on a free-fall time set by its density. Pressure can halt the collapse unless the gas radiates heat away. When cooling is fast, the cloud fragments. University reviews of early galaxy formation still compare free-fall, cooling, and sound-crossing times, and they still use a Jeans mass for the fragment scale ([Johnson, Caltech / NASA NED](https://ned.ipac.caltech.edu/level5/Sept15/Johnson/Johnson2.html); [Madau, UC Santa Cruz](https://arxiv.org/html/0706.0123v1); [Safranek-Shrader, Bromm and Milosavljević, UT Austin](https://arxiv.org/html/1004.0267v2)).

The book's **3 billion year** free-fall is a galaxy-wide clock from an older collapse picture. Current cosmology puts the age of the universe near 13.8 billion years, and the first galaxies appear within the first billion years, not after a single 3-billion-year fall ([NASA Webb, early galaxies](https://science.nasa.gov/mission/webb/science-overview/)). A present-day molecular cloud collapses on a much shorter clock, typically millions of years, not billions.

The fragment masses **10⁷–10⁹ solar masses** match the scale of giant cloud complexes and small galaxy pieces more than the scale of a single star. Giant molecular clouds run from thousands to about **100,000 solar masses** and are the birthplaces of stars ([NASA Webb](https://science.nasa.gov/missions/webb/piercing-the-dark-birthplaces-of-massive-stars-with-webb/)). The book's 10⁷ figure sits closer to a Parker "supercloud" than to one molecular cloud.

The **100 billion solar mass** protogalaxy is in the right range for a Milky Way-class galaxy. The Milky Way holds on the order of 100 billion stars.

The hot-gas pause at **10⁷–10⁸ K** is a fair sketch of a starburst that heats its own gas and then waits to cool. Modern galaxy models add supernova winds and the central black hole as the heaters ([NASA Webb, AGN](https://science.nasa.gov/mission/webb/science-overview/science-explainers/what-are-active-galactic-nuclei/)).

Metallicity by place is confirmed. ESA's Gaia map shows metal-rich stars in the thin disc and metal-poor stars in the halo, with disc stars richer toward the centre ([ESA Gaia DR3](https://www.cosmos.esa.int/web/gaia/dr3-what-are-they-made-of)). Halo globular clusters are about **12 billion years** old ([NASA, Messier 15](https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-15/)). The Sun is about 4.6 billion years old. A gap of several billion years between halo and disc is real. The book's single figure of **5×10⁹ years** and its count of **four generations** are a simplification. Modern work speaks of halo, thick disc, thin disc, and bulge populations, with star formation still going on.

Angular momentum and disc formation remain standard. A collapsing cloud that keeps its spin flattens into a disc ([NASA Astrobiology](https://astrobiology.nasa.gov/news/universe-of-disks/); [Silk, galaxy discs](https://ned.ipac.caltech.edu/level5/Sept13/Silk/Silk7.html)). Slow-rotating ellipticals are a real class.

Parker's 1966 paper is real: galactic gas threaded by a magnetic field gathers into pockets along the field ([Parker 1966, ApJ](https://doi.org/10.1086/148828)). Later work places the instability in spiral arms and grows massive clouds there ([Mouschovias, Shu and Woodward, summarised in IAU](https://doi.org/10.1017/s0074180900243167)). The book's claim that a dense cloud sheds its field and can then collapse is the magnetic-braking problem of star formation. The braking formula on the page is a simplified textbook form.

### 2.3 What a commander would take from chapter 4

The galaxy is a disc because spin flattened it. The arms and the inner disc are richer in metals. The halo is older and poorer. Dark clouds hide what is inside them and also make new stars. Shock fronts and magnetic ridges are moving ground, not empty space.

---

## 3. Chapter 5 — Stars, multiples, and energy (pp. 94–95)

### 3.1 What the pages say

The heaviest elements for planets and life come from massive stars, **at least 8 solar masses**, scattered by novae and supernovae. The book says the largest stars do not exceed **100 solar masses**, and it cites A. G. Masevich that the galactic centre might hold up to **10⁶**.

Most stars form in spiral arms. The book gives a star-formation rate of **5 solar masses per year** in a ring between **4 and 10 kpc**. Single stars are rare. Most stars are double or multiple. A stable multiple needs a hierarchy: two stars orbit each other, and a third orbits the pair. Otherwise the motion is chaotic and collisions follow. Multiples with near-equal masses are unstable. Unequal masses are stable. Double stars are **about 70–80%** of multiples.

Roche lobes: the equal-potential figure-eight around two masses. The touching point is the first Lagrange point, L1. When a star fills its Roche lobe, matter flows through L1 to the companion. That pair is semi-detached. If the flow reaches L2, the book says the pair is in contact. The time of mass transfer depends on the mass ratio and the distance.

A star radiates **10³⁰ to 10³⁹ erg/s**. Per unit mass, the book says a star radiates less than a human body, and it claims about **10⁴ erg/g/s** for the body. Earth's atmosphere receives **1.4 kW per square metre**.

### 3.2 Modern reading

Stars of about **8 solar masses and above** end as core-collapse supernovae ([NASA Imagine the Universe](https://imagine.gsfc.nasa.gov/science/objects/supernovae1.html)). The heavy elements of planets and life are made in stars and spread by winds, novae, and supernovae. A nova is a surface blast on a white dwarf in a binary. A supernova destroys the star. The book groups them; the game should keep them apart.

The **100 solar mass** ceiling is out of date. In 2005 Hubble work put a working limit near 150 solar masses ([NASA, 2005](https://science.nasa.gov/missions/hubble/hubble-weighs-in-on-the-heaviest-stars-in-the-galaxy/)). Later work found stars born above 150 solar masses, with R136a1 estimated near 250–320 solar masses at birth ([ESO, 2010](https://www.eso.org/public/news/eso1030/); [NASA, 2016](https://science.nasa.gov/missions/hubble/hubble-unveils-monster-stars/)). The Masevich figure of **10⁶ solar masses** at the galactic centre is the right order for a central compact mass, but the measured object is the black hole Sagittarius A*, about **4 million solar masses**, not a star ([Event Horizon Telescope, 2022](https://eventhorizontelescope.org/publications/first-sagittarius-event-horizon-telescope-results-i-shadow-supermassive-black-hole); [ESO](https://www.eso.org/public/news/eso2208-eht-mw/)).

The star-formation rate of **5 solar masses per year** matches older indirect estimates. Current values for the whole Milky Way sit nearer **1–2 solar masses per year** ([NASA, about 1](https://www.nasa.gov/universe/under-construction-distant-galaxy-churning-out-stars-at-remarkable-rate/); [Spitzer, 0.68–1.45](https://www.spitzer.caltech.edu/news/feature10-03-spitzer-detects-the-heartbeat-of-star-formation-in-the-milky-way-galaxy); [Chomiuk and Povich, 1.9 ± 0.4](https://arxiv.org/abs/1110.4105)). Star formation is concentrated in the disc and arms, including a ring of that kind, so the book's geography is fair and its rate is high.

Most stars form with companions. NASA says more than half of stars have partners ([NASA](https://science.nasa.gov/universe/stars/multiple-star-systems/)). A 2022 review finds consensus that most stars are born in multiples ([Offner, Moe, Kratter, Sadavoy, Jensen and Tobin](https://www.arxiv.org/abs/2203.10066)). The book's "single stars are rare" is stronger than the field-star count, where many systems are single after early ejections. Hierarchy is the real stability rule: a tight pair plus a distant third can last ([Harrington 1975](https://adsabs.harvard.edu/pdf/1975AJ.....80.1081H); [NASA Ames, Black 1982](https://ntrs.nasa.gov/search.jsp?R=19820061026)). The book's claim that near-equal masses are unstable and unequal masses are stable is too simple. Stability depends mainly on spacing, eccentricity, and tilt. Mass ratio matters, and it does not reduce to "equal bad, unequal good."

Roche lobes and L1 are standard. When a star fills its Roche lobe, gas falls through L1 onto the companion ([Penn State ASTRO 801](https://courses.ems.psu.edu/astro801/content/l6_p6.html); [NASA HEASARC](http://heasarc.gsfc.nasa.gov/docs/objects/binaries/binariestext.html)). L2 sits outside the pair, on the far side of the lighter star. Overflow through L2 can spill mass out of the system. A contact binary is a pair that shares an envelope, usually because both stars fill their lobes. The book's "if it reaches L2 they are in contact" mixes two different pictures. NASA's Lagrange note is the clean map of the five points ([NASA](https://science.nasa.gov/solar-system/resources/faq/what-are-lagrange-points/)).

Stellar power of **10³⁰ to 10³⁹ erg/s** brackets real stars. The Sun radiates about **3.8×10³³ erg/s** ([NASA Sun fact sheet](https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html); [NASA Marshall](https://solarscience.msfc.nasa.gov/index.html)). Per unit mass the Sun produces about **2 erg/g/s**, which is less than a human body. The book's **10⁴ erg/g/s** for a body is the right order: a person near 100 watts and 70 kg is about 1.4×10⁴ erg/g/s. Massive stars radiate far more per unit mass than the Sun, so the "less than a human" line holds for the Sun and fails for the brightest stars.

**1.4 kW per square metre** is the older solar-constant figure. Satellite measurements now give about **1,361 W/m²** at the top of the atmosphere, and the value moves by about 0.1% over the solar cycle ([NASA Earth](https://earth.gsfc.nasa.gov/climate/projects/solar-irradiance/science)).

### 3.3 What a commander would take from chapter 5

Rich worlds sit where later stars lived and died. Binary stars are ordinary. A pair that shares a throat at L1 is a lane, a hazard, and a place to hang a station. A triple that is not nested will not stay on the map. Novae and supernovae are different events.

---

## 4. The black-hole page

The summary did not give a page number. Later photographs should fill that in.

### 4.1 What the page says

A black hole is characterised by **mass, charge, and angular momentum**. An observer cannot tell whether it was made of matter or antimatter.

Four stellar types:

- **Schwarzschild:** mass only.
- **Kerr:** mass and angular momentum, no charge.
- **Reissner–Nordström:** mass and charge, no rotation.
- **Newman**, meaning **Kerr–Newman:** mass, angular momentum, and charge.

The page also names **primordial** black holes from the Big Bang, citing Hawking, about **10¹² kg**, called mini black holes, and **supermassive** black holes tied to quasars and active galactic nuclei.

Novae and supernovae end stars above **8–10 solar masses**. A supernova is given as about **30,000 times** brighter than the Sun. The book says **20–50** supernovae per year in our galaxy, with only **2–3** observed because of dust.

### 4.2 Modern reading

The three numbers are the no-hair result: a settled black hole is described by mass, spin, and charge ([Einstein Online](https://www.einstein-online.info/en/spotlight/bh_uniqueness/); [Bambi and Nampalliwar](https://arxiv.org/abs/1810.07032)). NASA notes that antimatter falling in adds mass the same way matter does ([NASA Cosmicopia](https://science.gsfc.nasa.gov/attic/cosmicopia.gsfc.nasa.gov/qa_sp_bh.html)). The four named solutions are the standard gallery ([Penn State Astro 130](https://oer.hax.psu.edu/axm63/sites/astro130/unit-3-evaporation-of-black-holes-wormholes-and-time-travel/lesson-12-schwarzschild-radius-and-tides/physical-properties-and-types-of-black-holes); [NASA Space Math](https://spacemath.gsfc.nasa.gov/SMBooks/BlackHoleMathV4.pdf)). Real astrophysical holes are expected to be Kerr: mass and spin, with charge too small to matter, because surrounding plasma neutralises a charged hole ([Bambi and Nampalliwar](https://arxiv.org/abs/1810.07032); [charge of Sagittarius A*](https://academic.oup.com/mnras/article/480/4/4408/5069413)). A charged hole in the game is therefore a **stylised rule**.

Nothing that crosses the event horizon comes back ([NASA Chandra](https://www.chandra.harvard.edu/blackhole/)). Clocks run slower closer to a hole ([NASA Science](https://science.nasa.gov/universe/what-happens-when-something-gets-too-close-to-a-black-hole/)). A spinning hole drags space around with it. Gravity Probe B measured that frame-dragging around Earth ([NASA](https://www.nasa.gov/image-article/results-implications/)).

Hawking radiation is predicted, and it has not been observed. A hole of about **10¹⁵ grams**, which is **10¹² kg**, would be ending its life in the present epoch. Lighter primordial holes would already have evaporated ([Hawking 1975](http://ui.adsabs.harvard.edu/abs/1975CMaPh..43..199H/abstract); [Carr review](https://arxiv.org/html/2406.05736v4)). The book's mass figure matches Hawking's classic number. Primordial holes remain hypothetical. Searches have set limits; they have not confirmed a detection ([NASA NTRS, Milagro](https://ntrs.nasa.gov/citations/20160010312)).

Supermassive holes sit in galaxy centres. Quasars and other active nuclei are those holes while they feed ([NASA Hubble, quasars](https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-quasars/); [NASA Webb, AGN](https://science.nasa.gov/mission/webb/science-overview/science-explainers/what-are-active-galactic-nuclei/)).

The **8–10 solar mass** death line is close to the modern **about 8 solar masses** for core collapse. The **30,000× Sun** figure is far too faint for a supernova. NASA describes a supernova as **billions** of times the Sun's brightness, and a nova as typically about **200,000** times the Sun ([NASA Hubble, stellar explosions](https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-stellar-explosions/)). The **20–50 per year** figure matches the modern **nova** rate, not the supernova rate. NASA estimates 20 to 50 novae a year in the Milky Way, most hidden by dust ([NASA SVS](https://svs.gsfc.nasa.gov/11608/)). Supernovae in the Milky Way run at a few per **century**: ESA's Integral result is about one every 50 years, or about 2 per century ([ESA Integral](https://www.esa.int/ga/articles/about-us/directorates/science/integral/integral-identifies-supernova-rate-for-milky-way)). Dust does hide many of them. The book's "2–3 observed" fits a historical naked-eye count better than a modern survey count.

### 4.3 What a commander would take from the black-hole page

A hole is known by mass, spin, and, in this game, a stylised charge. The four wells on the field can be four different problems. Mini holes are rare finds that fade. A quasar at the core is a separate decision, because the four holes are already fixed.

---

## 5. The four black holes

The live field already has four wells. This section assigns one book type to each well and says what the player meets. Radii are in the same map units the live field already uses. The outer field radius on `main` is 74,000. Nearby stars nudge one another inside a few thousand units. A hiding radius of several thousand units is a neighbourhood, not the whole galaxy.

**Shared rules, already decided.** Inside the hiding radius, a wing behind the hole is out of sight. The hole gives no extra combat bonus for that hide. Crossing the horizon zone risks the ship. Time changes near the hole. Lensing, which can copy a contact, stays open on [PR #7](https://github.com/4441a/y10k/pull/7) and is not added here.

**Proposed shared defaults.**

| Zone | Proposed default | What the player sees |
| :--- | :--- | :--- |
| Hiding radius | Limited, a few thousand map units, scaled with the hole | A wing on the far side drops off the contact plot |
| Slow-time band | A little wider than the hiding radius | The ship's own ticks come less often, if the owner accepts fewer ticks |
| Horizon zone | A tight inner ring | A warning before the order is sealed; 2% loss on the crossing tick, as [PR #11](https://github.com/4441a/y10k/pull/11) proposes |
| Live watch | Unchanged | Listening and scanning still run while the commander is logged in |

**Time direction stays open.** Real clocks run slow near a hole. "Compressed" can be read as fewer ship ticks per real hour, which is the [PR #11](https://github.com/4441a/y10k/pull/11) proposal, or as more game happening in less ship time. This file follows the slower-tick proposal and does not decide it. Live scans stay on the commander's real minutes either way, unless the owner says otherwise.

### 5.1 Assignment

| Well on the live field | Place | Type | Why this well |
| :--- | :--- | :--- | :--- |
| The great well | Centre of the field, largest | **Kerr–Newman** | All three numbers. The most dangerous well, and the most rewarding. |
| The eastern well | East of centre, second largest | **Kerr** | Spin without charge. Routes bend. Late harvest. |
| The north-west well | North-west, smaller | **Schwarzschild** | Mass only. The plain well: hide, slow time, horizon risk. |
| The southern well | South, smallest | **Reissner–Nordström** | Charge without spin. Electronics suffer. A stylised rule. |

The centre well is Kerr–Newman because that well already dominates the field. Making it the full type gives the middle of the map a reason to be feared and a reason to be visited. The owner can swap any two names.

### 5.2 Schwarzschild — the north-west well

**What it is.** Mass only. No spin. No charge. The teaching well.

**What the player sees.** A dark well with a bright disc, the same paint the live map already uses. A faint ring marks the hiding radius. A tighter ring marks the horizon zone. Inside the slow-time band the ship's tick clock on the dock runs long.

**What the player decides.** Hide a wing behind the well, inside the limited radius, and accept that a listener outside the radius can still wait for the wing to leave. Park a construct in the slow band and accept fewer ticks. Skirt the horizon, or cross it and take the 2% risk.

**What the player risks.** The wing is hidden only while the line of sight stays blocked. There is no ambush bonus. A ship that crosses the horizon zone can be lost. A ship that lingers in the slow band answers later than a rival outside it, if ticks are slowed.

**Proposed defaults.** Hiding radius 5,000. Slow-time band 7,000. Horizon zone 900. Inside the slow band, one ship tick takes 90 real minutes instead of 60, which is the "fewer ticks" reading. Harvest: none beyond ordinary Life and Entropy on nearby worlds.

### 5.3 Kerr — the eastern well

**What it is.** Mass and spin. No charge. Space near the hole is dragged around with the spin.

**What the player sees.** The disc looks the same. A curved arrow on the map shows the spin. A course line that enters the drag band bends with the spin. A wing that flies with the spin arrives sooner. A wing that flies against the spin arrives later and burns more fuel.

**What the player decides.** Ride the drag as a cheap lane, or fight it. Post a picket on the lane that leaves the well, because the drag gathers traffic onto a curve. Later, after Entropy Harvesting, send a harvest ship into the ergosphere band and draw Energy from the spin. That harvest is the Penrose process, written as a late Technical skill beside Entropy work ([NASA, Penrose variant](https://www.nasa.gov/universe/nasa-simulation-suggests-black-holes-may-make-ideal-dark-matter-labs/); [APS Physics](https://physics.aps.org/articles/v8/60)).

**What the player risks.** The drag can pull a careless wing closer to the horizon. Harvesting sits in the dangerous band. The harvest ship is loud: a working tap is an emission other listeners can hear. Frame-dragging is real; using it as a fuel lane is a game rule built on that fact ([NASA Gravity Probe B](https://www.nasa.gov/image-article/results-implications/)).

**Proposed defaults.** Hiding radius 6,500. Drag band 9,000. Slow-time band 8,000. Horizon zone 1,100. With the spin: travel time on a crossing course cut by about one fifth. Against the spin: travel time raised by about one fifth, and fuel raised with it. Penrose harvest, once unlocked: Energy each of the harvester's ticks while the ship holds the ergosphere band, at the horizon-zone risk plus a proposed extra 1% loss while the tap is open.

### 5.4 Reissner–Nordström — the southern well

**What it is.** Mass and charge. No spin. **Flag:** real holes are thought to be nearly neutral. This well is a stylised rule so that one of the four holes attacks electronics rather than routes.

**What the player sees.** The same dark well. Nearby Array traces jump and smear. A scan that would have finished cleanly comes back as noise. Drive echoes still exist, but bearings wander.

**What the player decides.** Listen from outside the charge band, or accept a spoiled watch. Send a hardened scout, if such a fitting is later approved, or keep Arrays and scanners out of the band. Use the spoiled band as cover for a wing that wants its echo to look like noise.

**What the player risks.** A watch posted too close fails. A live scan can finish and still be useless. The hide is paid for with bad information, including the hider's own.

**Proposed defaults.** Hiding radius 5,500. Charge band 8,000. Slow-time band 7,000. Horizon zone 1,000. Inside the charge band, a listening report has a proposed 50% chance to fail, and a successful report loses one step of bearing quality. A live scan takes twice as long and cannot raise a contact above Suspected until a second report arrives from outside the band. No Penrose harvest: this well does not spin.

### 5.5 Kerr–Newman — the centre well

**What it is.** Mass, spin, and charge. Every effect of the other three wells, stronger.

**What the player sees.** The largest disc on the field. Course lines bend. Nearby watches smear. The slow-time band is wide. The horizon ring is the widest of the four.

**What the player decides.** Treat the centre as a prize and a trap. Hide, ride the drag, harvest the spin, and accept that every watch near the well is dirty. Or stay out and let rivals pay those costs.

**What the player risks.** All of the risks above, in one place. A wing can be dragged toward the horizon while its own listener cannot hear a clean warning. The 2% horizon trait still applies, and this file proposes 2% as the floor, with the centre well using the same trait rather than a higher chance, so the owner can raise it later if the centre should be deadlier.

**Proposed defaults.** Hiding radius 8,000. Drag band 11,000. Charge band 10,000. Slow-time band 10,000. Horizon zone 1,600. Spin help and harm as for Kerr, at the same one-fifth. Charge spoil as for Reissner–Nordström. Penrose harvest as for Kerr, unlocked by the same late skill. Slow-time, if accepted: one ship tick takes 120 real minutes inside the inner slow band.

### 5.6 Mini and primordial holes

These are **not** a fifth great well. They are rare marks on the field.

**What the player sees.** A faint, short-lived spark, or a cold tiny well that a scout can mistake for debris. A dying mini hole brightens as it evaporates, then vanishes.

**What the player decides.** Divert a scout to a find, or leave it. A live mini hole can be a one-time Energy cache if Entropy Detection is trained. A dying hole is a hazard for a few ticks: nearby electronics flicker, then the mark is gone.

**What the player risks.** Chasing a spark spends a scout and can end in an empty report. Sitting on a dying hole can spoil a watch the way the charged well does, on a smaller radius.

**Proposed defaults.** At most one live mini hole on the field at a time. Lifetime 12 to 48 ticks. Find chance: a scout that passes within 1,500 map units has a proposed 5% chance to notice it. Evaporation flash: one tick of local sensor noise inside 2,000 units. No hiding radius large enough to matter for fleets. Hawking's 10¹² kg figure is the book's mini-hole mass; the game uses the idea of a small evaporating hole, not that exact mass.

### 5.7 Supermassive hole and quasar — open

The four holes are fixed. A supermassive hole or a quasar at the galaxy core would be a fifth landmark, or it would mean renaming the centre well as the galaxy's own Sagittarius-class hole and dropping the Kerr–Newman assignment.

This file **leaves the quasar out** as a proposed default, and lists the choice as an open question. If the owner wants a core, the clean options are: (a) declare the centre Kerr–Newman well to be the galaxy's supermassive hole, with no extra quasar; (b) add a quiet core mark with no fifth hiding radius; (c) add a rare quasar flare that blinds sensors across a wide region for a few ticks, without adding a fifth hole.

Sagittarius A* is quiet today. A quasar is a feeding supermassive hole. The Milky Way is not a quasar now ([NASA Webb, AGN](https://science.nasa.gov/mission/webb/science-overview/science-explainers/what-are-active-galactic-nuclei/)).

---

## 6. More game uses from the book

### 6.1 Star generations and metals by region

Halo stars and halo worlds are old and metal-poor. Disc stars, and especially arm stars, are younger and richer. A world's metal and mineral income follows the region: halo poor, disc richer, arms richest. Later stellar generations sit toward the centre and the arms, which matches the Gaia metallicity map.

**Player view.** The dock shows a region's richness as Poor, Fair, or Rich. A halo world can still be held. It pays less metal and mineral. An arm world pays more and draws more rivals.

**Proposed default.** Halo metal and mineral income ×0.6. Disc ×1.0. Arm ×1.3. Fuels stay tied to planet kind, as the whitepaper already does.

### 6.2 Giant molecular clouds

A giant cloud is a dark volume. Dust hides what is inside. Stars are born there. Cosmic rays and ultraviolet light ionise only the skin.

**Player view.** A cloud is a blot on the map. A wing inside drops off ordinary sight. A scout must enter, or a Sensors & Radar sweep must spend a live scan, to chart what the cloud holds. A cloud can later light a new star. That birth is rare.

**Proposed default.** Four to eight clouds on the field, sitting on the arms. Hiding works only inside the cloud, with no ambush bonus, the same limit already set for holes. Charting a star inside a cloud needs arrival or a dedicated scan.

### 6.3 Binary stars, Roche lobes, L1 and L2

Most systems can be pairs. When one star fills its Roche lobe, gas runs through L1. L1 and L2 are parking places that drift unless a station spends upkeep.

**Player view.** A binary is drawn as two stars and a figure-eight. L1 is a bright throat. A transport can use the throat as a short lane between the two stars' worlds. A station at L1 or L2 holds only while it pays station-keeping. A mass-transfer event is a timed spill: extra gas for a few ticks, and a loud emission.

**Proposed default.** About half of charted systems are binaries. One in eight binaries is close enough to show a Roche throat. A station at L1 or L2 costs Energy each tick. A mass-transfer event lasts 3 ticks, raises local Gas income, and lights the pair on every nearby Array.

### 6.4 Hierarchical multiples for map generation

A triple stays on the map only if it is nested: a tight pair, and a third star farther out. A flat triple of similar stars is not generated. This keeps the field from filling with systems that would fly apart.

**Player view.** A stable triple looks like a pair with a distant companion. Worlds can orbit the pair or the companion. An unstable triple is simply never drawn.

### 6.5 Novae and supernovae

A nova is a binary surface blast. It can recur. A supernova is a massive star's death. It is rarer and brighter. Both scatter metals. Both blind sensors. A nearby world can lose Life.

**Player view.** A flash on the map. Arrays in range file a saturated report. Worlds close to a supernova take a Life hit and later show richer metals. A nova is smaller, more common, and tied to a binary.

**Proposed default, scaled to a 100-player hour-tick galaxy rather than to the real Milky Way clock.** A nova somewhere on the field every 80 to 160 ticks. A supernova every 400 to 800 ticks. Blind radius: nova 4,000, supernova 10,000, for 2 ticks. Metal richness of worlds inside half that radius rises one step for 24 ticks. A world inside the supernova's inner 2,000 units loses a proposed 10% of Life.

The book's 20–50 per year is the real nova rate. The game rate above is slower on purpose, so a flash is an event, not weather.

### 6.6 Angular momentum and the drifting currents

The disc exists because spin flattened the galaxy. The live map already puts stars on slow currents. This file treats those currents as the leftover spin of the disc: inner currents run faster, outer currents run slower, and a wing that rides a current spends less drive.

**Player view.** Currents are already visible as the drift of stars. A Drift Sail wing, from the stealth docs on [PR #7](https://github.com/4441a/y10k/pull/7), rides them cold.

### 6.7 Parker ridges and shock fronts

In an arm, magnetic ridges gather gas into clouds. Shock fronts separate hot inner gas from falling outer gas. Both can be moving terrain.

**Player view.** A ridge is a faint arc along an arm. A wing that crosses a ridge pays extra fuel and shows a brighter drive echo. A shock front is a moving band. Crossing it costs a tick of delay and can spoil a live scan for that wait.

**Proposed default.** Two or three ridges, drifting with the arms. One shock front on the field at a time, crossing a neighbourhood over 24 ticks. Neither ridge nor front hides a wing by itself.

---

## 7. Game uses

| Phenomenon | Book page | Modern source | Pillar or system | Proposed rule | Conflict with binding decisions |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Schwarzschild hole | Black-hole page | [NASA Chandra](https://www.chandra.harvard.edu/blackhole/); [NASA time dilation](https://science.nasa.gov/universe/what-happens-when-something-gets-too-close-to-a-black-hole/) | Hide, ticks, horizon trait | North-west well: hide inside 5,000; slow ticks; 2% horizon loss | None, if hiding stays limited and gives no ambush bonus. Time direction still open. |
| Kerr hole | Black-hole page | [NASA Gravity Probe B](https://www.nasa.gov/image-article/results-implications/); [NASA Penrose](https://www.nasa.gov/universe/nasa-simulation-suggests-black-holes-may-make-ideal-dark-matter-labs/) | Movement, fuel, late Entropy/Technical harvest | Eastern well: drag bends routes; Penrose harvest after Entropy Harvesting | Harvest must not become a safe harbour. Horizon risk stays. |
| Reissner–Nordström hole | Black-hole page | [Bambi and Nampalliwar](https://arxiv.org/abs/1810.07032); [Sgr A* charge](https://academic.oup.com/mnras/article/480/4/4408/5069413) | Listening, scanning | Southern well: charge band spoils watches and scans | Stylised. Real holes are nearly neutral. Say so in the codex. |
| Kerr–Newman hole | Black-hole page | Same four-type sources | All of the above | Centre well: all effects | Same conflicts as Kerr and charged holes, stacked. |
| Mini / primordial hole | Black-hole page | [Hawking 1975](http://ui.adsabs.harvard.edu/abs/1975CMaPh..43..199H/abstract); [NASA, evaporation](https://science.nasa.gov/solar-system/10-questions-you-might-have-about-black-holes/) | Rare find, brief hazard | At most one; fades; small noise flash | Must not become a fifth great well. Four holes stay fixed. |
| Supermassive hole / quasar | Black-hole page | [NASA Hubble quasars](https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-quasars/); [ESO Sgr A*](https://www.eso.org/public/news/eso2208-eht-mw/) | Map landmark, rare flare | Left out unless the owner adds it | Four holes are fixed. A fifth landmark needs a ruling. |
| Metallicity by region | pp. 85–88 | [ESA Gaia DR3](https://www.cosmos.esa.int/web/gaia/dr3-what-are-they-made-of) | Metals, minerals, expansion | Halo poor, disc fair, arms rich | None. Fuels still follow planet kind. |
| Four stellar generations | p. 87 area, ch. 4 | [NASA M15](https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-15/) | Codex, region ages | Halo old, disc younger; do not hard-code four ages | Book's four generations and 5 Gyr gap are simplified. |
| Giant molecular clouds | pp. 85–88 | [NASA Webb](https://science.nasa.gov/missions/webb/piercing-the-dark-birthplaces-of-massive-stars-with-webb/) | Hide, charting, star birth | Cloud hides only inside itself; no ambush bonus | Same hide rule as holes. Charting stays arrival or Sensors & Radar. |
| Parker ridges | pp. 85–88 | [Parker 1966](https://doi.org/10.1086/148828) | Movement, drive echo | Ridge costs fuel and brightens the echo | None. |
| Shock fronts | pp. 85–86 | [UT Austin fragmentation](https://arxiv.org/html/1004.0267v2) | Movement, live scan | Crossing delays a tick and can spoil a scan | Live scans stay live. A spoiled scan is a failed watch, not a tick step. |
| Disc currents | p. 88, §4.2.2 | [NASA Astrobiology](https://astrobiology.nasa.gov/news/universe-of-disks/) | Drift, Drift Sail | Currents are the disc's leftover spin | Matches the living galaxy already on `main`. |
| Binary stars and Roche lobes | pp. 94–95 | [Penn State](https://courses.ems.psu.edu/astro801/content/l6_p6.html); [NASA Lagrange](https://science.nasa.gov/solar-system/resources/faq/what-are-lagrange-points/) | Lanes, stations, Gas | L1 throat as a lane; L1/L2 stations pay upkeep | Book's L2-as-contact line is corrected in the codex. |
| Hierarchical triples | pp. 94–95 | [Harrington 1975](https://adsabs.harvard.edu/pdf/1975AJ.....80.1081H) | Map generation | Only nested triples are drawn | Book's equal-mass rule is not used. |
| Star-formation rate | pp. 94–95 | [NASA, ~1 M☉/yr](https://www.nasa.gov/universe/under-construction-distant-galaxy-churning-out-stars-at-remarkable-rate/) | Rare new stars | New stars stay rare | Book's 5 M☉/yr is high versus current 1–2. |
| Stellar mass ceiling | pp. 94–95 | [ESO R136a1](https://www.eso.org/public/news/eso1030/) | Codex | No 100 M☉ cap in game text | Book figure is out of date. |
| Galactic-centre mass | pp. 94–95 | [EHT 2022](https://eventhorizontelescope.org/publications/first-sagittarius-event-horizon-telescope-results-iv-variability-morphology-and) | Open core question | Cite 4 million solar masses if a core is added | Book's 10⁶ is low by about four times. |
| Novae | Black-hole page; pp. 94–95 | [NASA SVS, 20–50/yr](https://svs.gsfc.nasa.gov/11608/); [NASA Hubble, nova brightness](https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-stellar-explosions/) | Rare event, listening, metals | Binary flash; blinds nearby Arrays | Book's 20–50/yr matches novae, not supernovae. |
| Supernovae | Black-hole page | [ESA Integral](https://www.esa.int/ga/articles/about-us/directorates/science/integral/integral-identifies-supernova-rate-for-milky-way); [NASA, billions of Suns](https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-stellar-explosions/) | Rare event, Life, metals, sensors | Rarer than novae; Life hit; metal rise | Book's 30,000× Sun and 20–50/yr do not match supernovae. |
| Solar constant | pp. 94–95 | [NASA, 1,361 W/m²](https://earth.gsfc.nasa.gov/climate/projects/solar-irradiance/science) | Codex | Use 1,361 W/m² in player text | Book's 1.4 kW/m² is the older rounded figure. |
| Horizon zone | Binding trait; black-hole page | [NASA Chandra](https://www.chandra.harvard.edu/blackhole/) | Ship-loss trait | Warning, then 2% on the crossing tick | Already proposed on [PR #11](https://github.com/4441a/y10k/pull/11). This file keeps that chance. |
| Lensing | Not on the photographed pages | [PR #7](https://github.com/4441a/y10k/pull/7) open question 3; [PR #10](https://github.com/4441a/y10k/pull/10) LENSINT | Contact plot | Not added | Still open. Holes hide; they do not copy contacts in this file. |

---

## 8. Codex entries

Sober archival voice, matching [`CODEX.md`](https://github.com/4441a/y10k/blob/cursor/stealth-docs-a9fb/docs/stealth/CODEX.md) on [PR #7](https://github.com/4441a/y10k/pull/7). Numbering continues after 70, the highest entry on [PR #11](https://github.com/4441a/y10k/pull/11). These entries live in this file until the owner wants them copied into the stealth codex.

### 71. Three Numbers Only

A settled black hole is known by mass, spin, and charge. Other details of the star that made it do not remain readable from outside. Antimatter falling in adds mass the same way ordinary matter does. Two holes with the same three numbers look the same to a distant watch. The four named kinds are the combinations of those numbers: mass alone, mass and spin, mass and charge, or all three.

- **Era:** 1960s–1970s uniqueness theorems; textbook gallery still taught
- **Source:** https://www.einstein-online.info/en/spotlight/bh_uniqueness/
- **Book:** Chiriță, *Harababura atomilor*, vol. I, Editura Sedona, ISBN 973-96013-1-6, black-hole page
- **Unlocks / explains:** The four wells. Unlocked when the player first charts a black hole.

### 72. The Plain Well

A hole with mass alone is round and still. It hides what lies behind it, and only inside a limited radius. A listener outside that radius can still wait. The well gives no extra strength in a fight. Near it, clocks run slow. A ship that crosses the inner horizon zone can be lost. Nothing that passes the true horizon returns.

- **Era:** 1916 solution; horizon confirmed as a working idea by later X-ray work
- **Source:** https://www.chandra.harvard.edu/blackhole/
- **Book:** black-hole page
- **Unlocks / explains:** Schwarzschild hide, slow time, and horizon risk. Unlocked when one of the player's wings first enters the north-west well's hiding radius.

### 73. Space Dragged Around

A spinning mass drags nearby space with it. Gravity Probe B measured that drag around the Earth. Near a spinning hole the drag is far stronger. A course that runs with the spin is helped. A course that runs against it is hindered. The help is a lane. It is also a pull toward the dangerous inner ring.

- **Era:** 1918 prediction; measured 2004–2011
- **Source:** https://www.nasa.gov/image-article/results-implications/
- **Book:** black-hole page, Kerr type
- **Unlocks / explains:** Frame-dragging on the eastern and centre wells. Unlocked when a course line first bends near a spinning hole.

### 74. Energy From the Spin

Outside the horizon of a spinning hole lies a band where the drag is so strong that nothing can sit still. In 1969 Roger Penrose described a way to take energy from that spin: some material falls in on a path that leaves the hole lighter, and other material escapes with more energy than it brought. The harvest is real physics. It is also a late art. A ship that opens such a tap sits in the dangerous band and shines while it works.

- **Era:** 1969; later NASA simulations of collisional variants
- **Source:** https://www.nasa.gov/universe/nasa-simulation-suggests-black-holes-may-make-ideal-dark-matter-labs/
- **Book:** black-hole page, Kerr type
- **Unlocks / explains:** Penrose harvest. Unlocked when Entropy Harvesting is trained, or when the player first opens a harvest at a spinning well.

### 75. A Charged Well Is a Game Rule

A hole can carry charge in the equations. In a real galaxy, surrounding plasma is expected to neutralise that charge quickly, so observed holes are treated as nearly neutral. A charged well in this galaxy is a made rule: nearby electronics suffer, bearings wander, and a live scan can return noise. The rule is kept so that one well attacks information rather than routes. The record should say that the sky does not usually provide such a hole.

- **Era:** Reissner–Nordström solution; modern charge limits
- **Source:** https://arxiv.org/abs/1810.07032
- **Book:** black-hole page, Reissner–Nordström and Newman types
- **Unlocks / explains:** Charge spoil on the southern and centre wells. Unlocked when a watch first fails inside a charge band.

### 76. A Small Hole That Fades

Hawking argued that a black hole is not perfectly black. It radiates, slowly if it is heavy, faster if it is light. A hole of about 10¹² kilograms would be ending its life in the present age of the universe. Such mini holes, if they formed in the early universe, have not been confirmed. A spark that brightens and vanishes is a rare find. It is not a fifth great well.

- **Era:** 1974–1975
- **Source:** http://ui.adsabs.harvard.edu/abs/1975CMaPh..43..199H/abstract
- **Book:** black-hole page, primordial mini holes
- **Unlocks / explains:** Mini-hole finds and evaporation flashes. Unlocked when a scout first reports a fading spark.

### 77. Metals Remember Where Stars Died

Halo stars are old and poor in heavy elements. Disc stars, and especially arm stars, are richer, because later generations formed from gas already seeded by earlier deaths. Worlds inherit that history. A halo world pays metal and mineral poorly. An arm world pays well. The heavy elements of planets and life come from stars, and massive stars scatter much of that yield when they die.

- **Era:** Galactic chemical map, Gaia DR3
- **Source:** https://www.cosmos.esa.int/web/gaia/dr3-what-are-they-made-of
- **Book:** pp. 85–88 and 94–95
- **Unlocks / explains:** Region richness. Unlocked when the player first holds a world outside the home neighbourhood, or first reads a world's metal yield.

### 78. The Throat Between Two Stars

Two stars that orbit close together share a figure-eight of equal pull. The touching point is L1. If one star swells to fill its lobe, gas falls through that throat onto the companion. L2 lies outside the pair. A station can sit at L1 or L2 only while it spends fuel to stay. The throat is a lane, a spill, and a place to hang a work. Contact means a shared envelope, not merely a flow that has reached L2.

- **Era:** Roche lobes; Lagrange points, 1772
- **Source:** https://science.nasa.gov/solar-system/resources/faq/what-are-lagrange-points/
- **Book:** pp. 94–95
- **Unlocks / explains:** Binary lanes, mass-transfer events, and L1/L2 stations. Unlocked when the player first charts a close binary.

### 79. The Dark Cloud That Makes Stars

A giant molecular cloud is cold, dense, and thick with dust. Visible light does not pass. Stars are born inside, hidden until they break the cloud. A wing that enters such a cloud leaves ordinary sight. A scout must go in, or a sensor must spend a live scan, before the contents can be trusted. The cloud is cover. It is also a nursery.

- **Era:** Infrared surveys of infrared-dark clouds
- **Source:** https://science.nasa.gov/missions/webb/piercing-the-dark-birthplaces-of-massive-stars-with-webb/
- **Book:** pp. 85–88, giant molecular clouds
- **Unlocks / explains:** Cloud hide and cloud charting. Unlocked when the player first loses a wing inside a cloud, or first charts a star inside one.

### 80. Two Kinds of Stellar Flash

A nova is a surface blast on a white dwarf that has taken gas from a companion. The star survives, and the blast can recur. A supernova destroys the star. In the Milky Way, novae run at tens per year, and most are hidden by dust. Supernovae run at a few per century. A supernova outshines the Sun by billions. Both events scatter metals and blind nearby watches. A commander who treats the two flashes as one event will misread the sky.

- **Era:** Modern Galactic rates
- **Source:** https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-stellar-explosions/
- **Book:** black-hole page; pp. 94–95
- **Unlocks / explains:** Nova and supernova events. Unlocked when the first such flash is logged.

---

## 9. Conflicts to flag

1. **Four holes stay four.** Mini holes and any quasar must not become extra great wells.
2. **Time direction.** The owner said time is compressed near a hole. [PR #11](https://github.com/4441a/y10k/pull/11) proposes fewer ticks. This file follows that proposal and does not decide it.
3. **Lensing.** Still open on [PR #7](https://github.com/4441a/y10k/pull/7). This file does not add copied contacts.
4. **Charged holes.** Real holes are nearly neutral. The southern and centre wells use charge as a stylised rule, and the codex says so.
5. **Book figures that should not enter player text unchanged.** Supernova brightness 30,000× Sun; 20–50 supernovae per year; stellar ceiling 100 solar masses; galactic-centre mass 10⁶; star-formation rate 5 solar masses per year; free-fall 3 billion years; solar constant 1.4 kW/m²; L2 as the definition of contact; equal-mass multiples always unstable.
6. **Live clock.** Charge spoil and shock fronts may spoil a live scan. They do not move listening back onto the tick.
7. **Horizon trait.** [PR #11](https://github.com/4441a/y10k/pull/11) already proposes 2%. This file uses that chance and does not invent a second horizon rule.

---

## 10. Chapters not yet sent

| Chapter | Status |
| :--- | :--- |
| 1 | Pages not yet sent. |
| 2 | Pages not yet sent. |
| 3 | Pages not yet sent. |
| 4 | Photographed, pp. 85–88. Summarised above. |
| 5 | Photographed, pp. 94–95. Summarised above. |
| Black-hole page | Photographed. Page number still needed. Summarised above. |
| Later chapters | Pages not yet sent. |

When new pages arrive, add a section here, add rows to the game-uses table, and add codex entries after the highest number then in use.

---

## 11. Open questions for the owner

1. **Hole names.** Should the four wells keep the assignment in section 5.1: centre Kerr–Newman, east Kerr, north-west Schwarzschild, south Reissner–Nordström?
2. **Black-hole time.** Should a ship near a hole get fewer ticks per real hour, as [PR #11](https://github.com/4441a/y10k/pull/11) proposes, or more ticks? Should live scans slow down as well, or stay on real minutes?
3. **Radii.** Are the proposed hiding, drag, charge, slow-time, and horizon radii acceptable as starting numbers?
4. **Penrose harvest.** Should spin harvest be a late Technical skill beside Entropy Harvesting, and should an open tap raise the ship-loss chance?
5. **Charged wells.** Keep the stylised charge spoil, knowing real holes are nearly neutral?
6. **Supermassive core.** Leave the quasar out, treat the centre well as the galaxy's supermassive hole, or add a rare quasar flare with no fifth hole?
7. **Mini holes.** Allow rare evaporating finds, or keep the field to the four great wells only?
8. **Clouds, ridges, and fronts.** Add giant clouds as hiding volumes, and Parker ridges and shock fronts as moving terrain?
9. **Binaries.** Draw close pairs with L1 throats and L1/L2 stations, or keep every star single on the map for now?
10. **Novae and supernovae.** Use the slow game rates in section 6.5, and keep the two events distinct?
11. **Region richness.** Should halo, disc, and arm set metal and mineral income as proposed?
12. **Lensing.** Still open from the stealth docs: should a hole only hide, or also copy a contact?
13. **Page number.** What is the page number of the photographed black-hole page?
14. **Codex home.** Keep entries 71–80 in this file, or copy them into `docs/stealth/CODEX.md` after the stealth pull requests land?

Nothing in this list is decided by this document.

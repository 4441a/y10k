<!-- updated by Nhodianamv (2026-12-31): per-player tick phase, visible absence, ship orders, ship-loss traits, and conquest -->
# Y10K: Game theory of stealth, hide-and-seek, and interruption

**Status: design only.** This file adds no gameplay code. Every number that is not one of the owner's binding decisions is a **proposed default**. The owner decides what becomes a rule.

The owner's ask: *we need to find out games for the game theory. what plays between players will be. what phenomena will there be developed. what games analogous to hide and seek will players develop. we need to find out how a player would be interrupting another to do an action of attacking, defending or dissimulation maneuver. what other maneuvers can we implement from the concept.*

This document names the games players will actually play, the crowd phenomena a galaxy of about 100 commanders will grow, the way one player cuts across another's action that is already in flight, and the maneuvers the stealth concept already makes possible. The owner reads mechanics as what each player knows, wants, and risks. Real game theory and real military history are cited. Speculation is marked where it begins.

Companion files in this folder, on the intelligence-design branch:

- `CONCEPT.md` — stealth, scanning, and contact identification.
- `CODEX.md` — 37 archival entries. `INT_FUTURES.md` continues the numbering through 53.
- `GAME_ADAPTATIONS.md` — what the code must change.
- `BUILD_BRIEFS.md` — briefs B1–B7. B1 is emission profiles.
- `INT_FUTURES.md` — year-10000 intelligence and space security.

`docs/stealth/` is not on `main`. This branch is based on `cursor/int-futures-adc7` (PR #10), which itself carries the stealth docs from PR #7.

---

## How to read this document

- **Grounded** means the claim is a published game, a documented historical practice, or a binding Y10K rule, with a link.
- **Speculative** means a play prediction. The game-theory root is real. The claim that Y10K players will invent this habit is a proposal.
- **Proposed default** marks a number, a tick cost, or a ship-order rule that builders may implement and the owner may change.
- A **conflict** is flagged. It is not resolved here, unless the owner has already ruled.

Three words from game theory, in plain language, used throughout:

- **Payoff.** What a player gets or loses from a choice: worlds, hulls, hours, reputation, or the chance to keep a secret. A payoff is not a score on a screen. It is the thing the player actually cares about.
- **Information set.** The pile of situations a player cannot tell apart. If two different hidden fleets would look the same on your contact plot, you are in one information set: you must choose without knowing which fleet is real. Harsanyi showed how to reason when players do not know each other's aims or holdings ([Nobel Prize, 1994](https://www.nobelprize.org/prizes/economic-sciences/1994/press-release/)).
- **Equilibrium.** A stable outcome. Each player, knowing what the others are doing, has no better move left. Nash showed that such a resting point exists in a wide class of games, and that it need not be the outcome everyone would have preferred ([Nobel Prize, 1994](https://www.nobelprize.org/prizes/economic-sciences/1994/press-release/); [ceremony speech](https://www.nobelprize.org/prizes/economic-sciences/1994/ceremony-speech/)). An equilibrium can be a quiet treaty, an arms race, or a habit of hiding. Stability is not the same as fairness.

**Binding decisions this file does not contradict:**

- Persistent shared galaxy, about 100 players. 1 tick = 1 real hour in release, 1 second in development.
- **Two clocks, ruled by the owner on 31 December 2026.** Ships and constructs move on the tick clock. Listening, probing, scanning, filming, and sensing run on a live clock of seconds to minutes, and only while the commander is logged in. A scan is started by the commander and finishes after a wait. A commander who is away may leave listening or scanning to run unattended, and that unattended watch can fail. Section 3 sets out the failures. This ruling answers the old question of where listening sits in the tick: listening is no longer a step inside the tick.
- Drifting star field with four black holes.
- Three pillars: Technical, Linguistics, Diplomatic.
- Listening Array hardware sits in Technical: the building, antennas, receivers, direction finders, Sensors & Radar, Signal Interception, and Counter-Spying. The listener crew sits in Linguistics: the 7-level ladder, fists, and attribution. Hardware gives position. The crew gives meaning.
- A decryption pass takes 2 ticks. **Conflict, flagged and not resolved:** decoding may now belong on the live clock, like listening. The Concept README and the earlier binding decisions still say 2 ticks. See section 7.
- Wars must be declared. Undeclared harassment remains allowed, with ships plus Linguistics hacking. Some ships carry scramblers.
- Attribution is Unknown, Suspected, Probable, or Confirmed.
- A contact needs two agreeing reports.
- Hull sheet: base plus three buffs. Stealth components take their own slots.
- Stances are Passive, Normal, and Aggressive. File and Pack are removed.
- Seven Dynasties. Prepopulation bot seats. Fog and contacts are computed on the server.

**Owner's answers of 31 December 2026, now treated as decided in this file:**

- A ship has 1 tick to answer a contact. The contact itself arrives on the live clock.
- Players may drop decoys. After 2 ticks, the way a decoy moves gives it away.
- Players may stage an incident under another player's code. A public accusation waits until attribution is Probable or Confirmed.
- Players may sell reports. A bought report counts as one report until the buyer's own listeners agree.
- Black holes hide what is behind them, inside a limited hiding radius. A hole gives no ambush bonus beyond that blocked line of sight.
- If a commander acts on a freshly read letter in a way no open source can explain, that raises source risk. The exact rule still needs the research note in section 3.8.
- A maneuver is available whenever the ship or the world carries the equipment it needs. There is no separate launch list that unlocks maneuvers.

**Owner's rulings of 31 December 2026, 21:33, now treated as decided in this file:**

- Ticks do not fire for everyone at the top of the hour. Each player's tick comes every 60 minutes from that player's own offset. Each player is given one of 100 equally likely offsets.
- Time changes near a black hole. The owner said time is compressed there. Whether a nearby ship's ticks come slower or faster is still open. Section 3.3 proposes slower ticks, because real clocks run slow near a strong gravitational field.
- Other players can see that a commander is offline.
- Ships use unit orders in the manner of Command & Conquer: Red Alert. The owner named patrol, guard, waypoint, free flight, and follow. Section 3.4 records what Red Alert actually had, and marks the extra orders as proposed.
- A colony ship works like the Mobile Construction Vehicle in Red Alert: it travels to a destination, it is not a group, and it is defenceless unless guarded. A second-tier colony ship exists for mass transport and repopulation.
- There are no acts of treason. Ships and crews cannot be bribed or defect. A crew is lost only when its world is captured.
- Some skill traits, when put on a ship, carry a chance of 0.20% to 2% that the ship is lost at a certain tick. Section 3.10 proposes the traits.
- Conquest follows the three choices of Rome: Total War, written for a planet. Raze is decided. Occupy and the population-moving choice are proposed in section 4.3. If the planet is not razed, the former owner keeps a better than 50% chance to recover it by a mass transport campaign. An unmanaged conquest can rebel.

---

## 1. Player-versus-player games as formal games

Each game below is a real, named game. For each one: who the players are, what they know, what they want, the stable outcome in plain words, the source, and the Y10K situation it becomes.

Hide-and-seek is the family the owner named. Several of the games are hide-and-seek under another name: the hider wants time, the seeker wants a find, and neither sees the other until a report lands.

### 1.1 Search games

**Players.** A searcher and a hider. In Y10K the searcher is a commander with a Listening Array, an Echo Buoy, or a scout. The hider is a wing, a circuit, or a world that does not want to be found.

**What they know.** The searcher knows the map they have charted and the reports their listeners have filed. The hider knows their own position and, often, that someone is looking. Neither sees the other's plan.

**What they want.** The searcher wants a find, soon. The hider wants the find delayed, or never made. Time is the payoff.

**Stable outcome.** Neither side has a single best hiding place or a single best search path that always wins. The stable play is a mixture: the hider uses several places, the searcher spreads effort, and each keeps the other guessing. Koopman's wartime search work treated search as a problem of allocating scarce looking ([INFORMS, Koopman](https://www.informs.org/Recognizing-Excellence/Community-Prizes/Military-and-Security-Society/Koopman-Prize/Who-Was-Bernard-Koopman)). Gal and Alpern later treated the hider as a player who chooses where to hide, not as a rock ([Springer, *The Theory of Search Games and Rendezvous*](https://link.springer.com/book/10.1007/b100809)).

**Y10K.** Charting a star, sweeping a lane, and listening for a drive echo are search. Listening and scanning happen on the live clock, while the commander is logged in, and finish after a wait of seconds to minutes. A wing that always hides behind the same black hole teaches the searcher that hole, but only inside the hole's limited hiding radius. The hide-and-seek games in sections 1.14 onward are the variants players will invent on top of this root.

### 1.2 Pursuit and evasion

**Players.** A pursuer and an evader. Both move.

**What they know.** In the classic pursuit game the pursuer may see the evader. Isaacs also studied pursuit when information is incomplete: the pursuer does not know where the evader is ([RAND RM-791](https://www.rand.org/pubs/research_memoranda/RM791.html)).

**What they want.** The pursuer wants to close and catch. The evader wants to stay free, or to reach a safe star first.

**Stable outcome.** If the pursuer is faster and can see, the catch comes. If the pursuer cannot see, the chase becomes a search, and speed alone does not win. Incomplete information turns pursuit into hide-and-seek.

**Y10K.** A wing ordered to intercept another wing is pursuit. A cold wing that breaks contact and drifts is evasion. Because fog and contacts are server-side, the pursuer often chases a bearing, not a named hull. The chase stays a search until two agreeing reports make a track.

### 1.3 Cops and robbers

**Players.** One or more cops, and a robber, moving on a network of places and roads.

**What they know.** In the textbook game both sides see each other. The cop wins by landing on the robber's place. Nowakowski and Winkler characterised when one cop can always catch the robber ([DOI](https://doi.org/10.1016/0012-365x(83)90160-7)). Aigner and Fromme showed that some maps need many cops, and that three cops suffice on a flat map ([DOI](https://doi.org/10.1016/0166-218x(84)90073-8)).

**What they want.** The cops want a capture. The robber wants to stay uncaught forever.

**Stable outcome.** The map decides. A tree, with few loops, favours the cop. A ring of four or more places favours the robber, who can always stay two steps away. Extra cops close the loops.

**Y10K.** Stars and lanes are the network. A single patrol cannot seal a neighbourhood that has several ways out. Two or three pickets, posted on the lanes that leave a black hole or a seam, can. The textbook game assumes both sides see. Y10K cops often do not see, so this game sits beside the search game: first find, then corner.

### 1.4 The Princess and the Monster

**Players.** A monster who searches, and a princess who hides and may move. Isaacs posed the game. Neither player knows where the other is. The monster wins by coming close enough to catch the princess. The payoff is the time until that happens.

**What they know.** Almost nothing about the other's path. Each knows the room, the island, or the network they share.

**What they want.** The monster wants a short hunt. The princess wants a long one.

**Stable outcome.** On many rooms the hunt has a finite expected length even though both players are blind. Alpern and Gal treat this blind hunt as a search game with a mobile hider, and they record that Isaacs posed it ([Springer, *The Theory of Search Games and Rendezvous*](https://link.springer.com/book/10.1007/b100809)). The lesson for a player is plain: blind search still ends, but a moving hider lasts longer than a still one, and a still hider who picks a random place lasts longer than one who always picks the same corner.

**Y10K.** This is the closest formal cousin of the owner's hide-and-seek. A dark wing in a charted neighbourhood is the princess. An Array watch plus a scout is the monster. The drifting star field and the four black holes are the room. Players will learn that sitting still in one hole is worse than moving among holes, and that a searcher who always sweeps the same lane is easy to wait out.

### 1.5 Kriegspiel: hidden information with a referee

**Players.** Two commanders. Each sees their own forces. Neither sees the other's.

**What they know.** A referee, who sees everything, answers only a few questions: whether a move is legal, whether something was taken, whether a king is in check. RAND's rules, written for the games played there, are a clear statement of that referee ([Kriegspiel, RAND rules](https://kriegspiel.org/rules/rand)).

**What they want.** Each wants to win while learning the other's position from the referee's short answers.

**Stable outcome.** Play becomes a contest of inference. A refused move, a capture, or a silence is information. A player who treats silence as "nothing happened" loses to a player who treats silence as a clue.

**Y10K.** The server is the referee. It never shows a hidden fleet. It does answer, in the player's own view: a contact, a missed arrival, a refused order, an incident. A live scan can bring that answer while the commander is logged in. Two agreeing reports are the referee saying "this is real enough to plot." A single report stays an unconfirmed rumour, which is the referee declining to confirm. A ship still waits for the next tick before it can answer.

### 1.6 Inspection games

**Players.** An inspector and an inspectee. The inspectee has promised to keep a rule. The inspector cannot watch every hour.

**What they know.** The inspectee knows whether they cheated. The inspector knows only what an inspection reveals. Dresher modelled a limited number of inspections spread over many chances to cheat, for arms-control agreements ([RAND RM-2972](https://www.rand.org/pubs/research_memoranda/RM2972.html)). von Stengel's survey sets out the later inspection games used for treaties and safeguards ([LSE](http://www.maths.lse.ac.uk/Personal/stengel/TEXTE/insp.pdf)).

**What they want.** The inspectee wants the gain from cheating, if the cheat stays hidden. The inspector wants cheating to be rare, or caught.

**Stable outcome.** If inspection is certain, cheating stops. If inspection is rare and predictable, cheating clusters in the unwatched hours. The stable inspection is irregular: often enough to make cheating a poor bet, never on a timetable the inspectee can read. Both sides mix.

**Y10K.** A non-aggression pact, a trade treaty, or a promise not to harass is an inspection game. The inspector is the wronged player's Array, roll-call, and incident log. While the commander is logged in, a listen or a scan is a live inspection that finishes after a wait. A decryption pass is written here as a 2-tick inspection, and that wait is now in conflict with the live clock; see section 7. Undeclared harassment is the cheat. Attribution that rises from Unknown toward Confirmed is the inspection result. An unattended watch can fail, so a rival who knows the owner is away may find the inspection thinner than a watched one.

### 1.7 Colonel Blotto

**Players.** Two commanders, each with a fixed force.

**What they know.** Each knows their own strength. Each may or may not know the other's strength. Neither knows, until the clash, how the other split the force.

**What they want.** Each wants to win more of the valuable places than the other. A place goes to whoever put more force there.

**Stable outcome.** Spreading evenly is rarely stable, because the rival can pile onto the places you left thin. Putting everything on one place is rarely stable, because the rival takes the rest. The stable play mixes: sometimes heavy here, sometimes heavy there, so the rival cannot aim at a known thin spot. Borel posed the allocation problem in 1921 ([Econometrica translation, 1953](https://www.econometricsociety.org/publications/econometrica/1953/01/01/theory-play-and-integral-equations-skew-symmetric-kernels)). Gross and Wagner named and solved a continuous version at RAND ([RM-408](https://www.rand.org/pubs/research_memoranda/RM408.html)). Roberson characterised the equilibrium payoffs for the modern statement ([Economic Theory, 2006](https://link.springer.com/article/10.1007/s00199-005-0071-5)).

**Y10K.** Worlds, circuits, Array watches, and siege fronts are the places. A commander cannot escort every circuit and also mass for a declared war. The hide is part of the split: a wing that is dark is still a force, but the rival cannot see which place it covers. Blotto under fog is the ordinary strategic game of the galaxy.

### 1.8 Signaling and cheap talk

**Players.** A sender who knows something, and a receiver who must act.

**What they know.** The sender knows their own strength, intent, or the content of a letter. The receiver sees a message, a beacon, a fleet posture, or a public notice.

**What they want.** The sender wants the receiver to act in a way that helps the sender. The receiver wants to act on the truth.

**Stable outcome.** Talk that costs nothing is believed only when the two players' interests are close. When interests diverge, cheap talk carries less, and the receiver discounts it. Crawford and Sobel showed that costless messages can still carry partial truth when interests are near, and carry less as interests split ([Econometrica, 1982](https://www.econometricsociety.org/publications/econometrica/1982/11/01/strategic-information-transmission)). A signal that costs something — a fleet moved, a bond posted, a seal that takes power — can carry more, because a weak sender cannot afford the same display. Spence's signaling work is the costly case ([Nobel Prize, 2001](https://www.nobelprize.org/prizes/economic-sciences/2001/spence/facts/)).

**Y10K.** A public treaty notice is cheap talk. A declared war is costlier: it opens legal attack. A wing that lights its beacon and sits on a rival's lane is a costly signal of presence. Linguistics recovers the words. Diplomacy recovers whether the words were meant. A False Beacon is a cheap signal wearing a stolen name, and it fails when the accent does not match.

### 1.9 Bluffing

**Players.** A player who can appear stronger, weaker, or elsewhere, and a player who must decide whether to call the appearance.

**What they know.** The bluffer knows the truth. The caller sees the display and must guess.

**What they want.** The bluffer wants the caller to fold, or to chase the wrong contact. The caller wants to call only when the display is false, and to fold when it is real.

**Stable outcome.** A bluff that is never real stops working, because the caller learns to ignore it. A display that is always real stops being a bluff and becomes a signal. The stable mix uses the false display often enough to be feared, and rarely enough that calling it is sometimes right. This is the same mixture logic as search and as Blotto: a predictable habit is exploitable.

**Y10K.** A ghost fleet, a demonstration that never lands, and a beacon that claims a dynasty the wing does not belong to are bluffs. The call is a classify step, a second report, or a scout sent to look. Kinematics betray a decoy that does not move like a hull (`CONCEPT.md`). A bluff that leaks its tell becomes a gift to the caller.

### 1.10 War of attrition

**Players.** Two sides in a contest that costs both of them for as long as it lasts. The winner is the one who stays longer.

**What they know.** Each knows their own remaining patience and stores. Each sees that the other has not yet quit.

**What they want.** Each wants the prize, and each wants to stop paying. Quitting first loses the prize. Staying costs fuel, hours, hulls, and attention.

**Stable outcome.** No fixed "always stay this long" rule is stable, because the rival can stay one hour longer. The stable habit is a spread of quitting times: sometimes leave early, sometimes hold, so the rival cannot read a clock. Maynard Smith analysed contests of this kind and found that persistence should vary, not sit on one timetable ([Journal of Theoretical Biology, 1974](https://doi.org/10.1016/0022-5193(74)90110-6)).

**Y10K.** A siege that bombards for many ticks, a blockade of a circuit, a decryption race on the same letter, and a cold war of harassment are attrition. Hour-long ticks make the cost visible: each hour of siege is an hour the rest of the empire is thinner. A player who always holds to the last hull teaches rivals to wait them out on a cheaper front.

### 1.11 Chicken and brinkmanship

**Players.** Two commanders on a collision course. Each can hold course or give way.

**What they know.** Each sees the other's posture. Neither is sure the other will swerve.

**What they want.** Each prefers that the other give way. Both giving way is tolerable. Neither giving way is the worst outcome for both.

**Stable outcome.** There are two stable one-sided outcomes: one holds, the other yields. There is also a risky mixture in which each sometimes holds, and sometimes both hold and the crash happens. Schelling's account of brinkmanship is the deliberate creation of a shared risk that neither side fully controls, so that the other finds the risk intolerable and yields ([Nobel lecture](https://www.nobelprize.org/prizes/economic-sciences/2005/schelling/lecture/); [Nobel committee background](https://www.nobelprize.org/uploads/2018/06/advanced-economicsciences2005.pdf)).

**Y10K.** Two fleets closing on the same world, a declared war that neither side wants to fight in full, and a harassment spiral that can tip into a declaration are chicken. Wars must be declared, so the brink is often the hour before a declaration: both sides mass, both sides listen, and the one who declares accepts the legal fight. A player who can make a guard order commit them — a wing that will move toward a threat — has moved the risk partly out of their own hands, which is Schelling's point.

### 1.12 The security dilemma

**Players.** Several commanders who would each prefer to be safe, and who cannot fully trust the others.

**What they know.** Each sees the other's Arrays, yards, and fleets only in part. A listening build can look like preparation for a hunt.

**What they want.** Each wants security. A neighbour's new Array, new scrambler, or new war wing lowers that security even if the neighbour meant only to defend.

**Stable outcome.** If defence and offence look the same, each build invites a matching build, and the galaxy arms. If defence can be told apart from offence, and if defence has the advantage, cooperation is easier. Jervis set out this dilemma and the conditions that ease it ([World Politics, 1978](https://doi.org/10.2307/2009958); [Cambridge Core](https://www.cambridge.org/core/journals/world-politics/article/abs/cooperation-under-the-security-dilemma/C8907431CCEFEFE762BFCA32F091C526)).

**Y10K.** An Array hears farther than it shoots. A Cold Plug hides a wing that might be fleeing or stalking. Because stealth and listening look like preparation, neighbours arm in answer. The dilemma eases when a player can show a defensive posture that is hard to mistake: a roll-call, a public pact, a Passive stance on a posted wing. It worsens when every quiet wing looks like a raider.

### 1.13 The prisoner's dilemma, for treaties

**Players.** Two commanders who can keep a pact or break it.

**What they know.** Each knows their own choice. Each learns the other's choice after the tick, or after an inspection.

**What they want.** Each does better by breaking the pact if the other keeps it. Both do better if both keep it than if both break it.

**Stable outcome.** If the pact is played once, breaking it is the selfish resting point, and both lose the gain of keeping it. If the same pair will meet again, and if a break can be answered, keeping the pact can become stable. Axelrod's tournaments found that a simple reciprocity — cooperate first, then answer the other's last move, and forgive after answering — did well, provided the future was long enough to matter ([Stanford summary of Axelrod](https://ee.stanford.edu/~hellman/Breakthrough/book/chapters/axelrod.html); [American Political Science Review, 1981](https://doi.org/10.2307/1961366)).

**Y10K.** Trade treaties, non-aggression pacts, and dynasty route-sharing are repeated games. The galaxy is persistent, so the future is long. A visible reputation ledger, already in the design notes on `main`'s README, is how a break is remembered. Attribution matters: a break that stays Unknown cannot be answered cleanly, and reciprocity fails. A pact whose clauses the server can enforce while a player is offline is closer to a binding agreement. A pact that rests only on reputation is the repeated dilemma.

### 1.14 Hide-and-seek variants players will develop

These are proposed play patterns. The formal roots are the games above. The claim that a 100-player galaxy will grow these habits is **speculative**, and it is the kind of speculation the owner asked for.

| Variant | Who hides | Who seeks | What the hider does | What the seeker does | Root game |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hole hide** | A dark wing | An Array watch | Sit or drift inside a black hole's limited hiding radius, where the line of sight is blocked | Post a second listener outside that radius, or wait for the wing to leave | Princess and Monster; search |
| **Seam run** | A wing crossing between two listening envelopes | Two neighbouring Arrays | Fly the edge where neither envelope is strong | Overlap envelopes, or plant an Echo Buoy on the seam | Search; cops and robbers |
| **Circuit shadow** | A raider | The circuit owner | Match a transport circuit or a dynasty route and arrive with the ordinary traffic | Count arrivals; treat one arrival too many as an incident | Inspection; Kriegspiel |
| **Traffic blend** | A wing in a busy neighbourhood | A listener | Stay inside the noise of same-dynasty routes | Separate contacts by accent and kinematics | Search |
| **Decoy flood** | The real wing, behind false contacts | A classify crew | Drop decoys that move plausibly for 2 ticks | Wait for the third tick, when the way the decoy moves gives it away; do not chase every plot | Bluff; search |
| **Ghost fleet** | A commander with no fleet in that lane | A rival deciding where to mass | Send false traffic, false beacons, and decoy plots that agree with each other | Demand two agreeing reports from independent listeners, and a scout | Bluff; Fortitude |
| **Silent sector** | A player who stops expected traffic | A neighbour | Cut chatter and roll-calls | Treat the missing check-in as evidence | Inspection; MH370 lesson in the codex |
| **Rendezvous** | Two allies who want to meet unseen | A rival who wants to catch the meeting | Meet behind cover, on a cold drift | Watch the lanes that lead to likely meeting stars | Search, with the hider wanting to be found by a friend. Alpern and Gal treat rendezvous as the twin of search ([Springer](https://link.springer.com/book/10.1007/b100809)) |
| **Offline ambush** | A player who is away, and whose absence is visible | A raider | Leave ship orders and an unattended watch, knowing the watch can fail | Strike in the hours the owner is absent, and hope the unattended watch misses | Inspection; interruption, section 3 |
| **Baited lane** | A defender | A greedy seeker | Show a weak circuit or a flickering beacon | Decide whether the bait is worth the escort it will draw | Bluff; chicken |

The hide-and-seek the owner asked about is therefore not one game. It is a family. Players will invent the variants that the map, the two clocks, and the Array make cheap. The design job is to keep each variant answerable: a hider should be able to hide, and a seeker who spends a live scan, a second report, and a ship order for the next tick should be able to find.

---

## 2. Emergent phenomena at about 100 players

A pair of players can play the games in section 1. A galaxy of about 100 players grows habits that no single pair designed. For each phenomenon: what it is, what to encourage, what to dampen, and the lever.

### 2.1 Arms race of listening against stealth

**What it is.** One player raises an Array. The neighbour fits a Cold Plug and a scrambler. The first player trains the crew and adds a second listening point. The neighbour goes darker. Each step is a reply to the last. Richardson described an arms race as each side's preparedness rising with the other's, held back by cost and fatigue ([Nature, 1935](https://doi.org/10.1038/1361025a0); [Arms and Insecurity, 1960](https://archive.org/details/armsinsecurity0000lewi)).

**Encourage.** A race in which listening and stealth both cost something, so a player who only races falls behind on worlds and books.

**Dampen.** A race that never rests, and a stealth kit that makes a wing unfindable.

**Lever.** Stealth already costs speed, fuel, slots, or a leak (`CONCEPT.md`). Keep that trade. A drive echo still locates a silent wing. Long-wave listening, if accepted, sees stealth only in part. Neither side gets a final answer.

### 2.2 Crew loss only when the world falls

**What it is.** A veteran crew knows fists and ladder ceilings. The owner ruled that there is no treason: a ship or a crew cannot be bribed, and cannot defect. A crew is lost only when its world is captured. The captor then learns what that station could read, as `INT_FUTURES.md` section 3.10 already describes.

**Encourage.** Defence of Array worlds, because the crew and its memory go with the world.

**Dampen.** Any market in crews, and any rule that lets a listener change sides for credits.

**Lever.** Capture of the world is the only way a crew changes hands. Reseal and retraining still close a leak after a proposed wait. Hidden crew sheets never reach another client. The old defection market is withdrawn.

### 2.3 Decoy inflation

**What it is.** The first decoy works. Everyone buys decoys. The contact plot fills with false wings. Classify crews spend their hours on junk. A real raid hides inside the flood. Window was held back for years because the other side would copy it (`CODEX.md` entry 09).

**Encourage.** Decoys as a costly, short-lived tool.

**Dampen.** A plot so crowded that two agreeing reports no longer mean much.

**Lever.** The owner decided on 31 December that players may drop decoys, and that after 2 ticks the way a decoy moves gives it away. A decoy that costs almost nothing still inflates. The cost of the drop, and the 2-tick life, are the dampers. Refreshing a decoy is a new drop, at a cost.

### 2.4 Deterrence by attribution

**What it is.** Harassment is legal without a declaration. What deters it is the chance of being named. A player who can raise attribution from Unknown to Confirmed can answer, protest, or declare. A player who cannot name the harasser eats the loss.

**Encourage.** Attribution as the price of undeclared action. Skilled crews and two agreeing reports should be able to climb the ladder.

**Dampen.** Instant certainty, which would erase harassment entirely, and permanent Unknown, which would make harassment free.

**Lever.** The B5 mapping stays: low ladder levels leave attribution Unknown; level 7 confirms. Scramblers slow the climb. A fist can support Probable before a name is confirmed. Diplomatic consequences wait on the owner.

### 2.5 False-flag spirals

**What it is.** A player stages an incident and dresses it as another player's work. Neighbours retaliate against the wrong seat. The real author watches. On 31 August 1939 the Gleiwitz radio station was seized and a broadcast was staged to look like a Polish attack; the Nuremberg affidavit of Alfred Naujocks is a primary account ([Harvard Nuremberg archive](https://nuremberg.law.harvard.edu/documents/1202-affidavit-concerning-the-staging?mode=text&q=trial%3Aimt%2Btype%3A%22document%22)). The Polish Institute of National Remembrance records the same provocation ([IPN](https://ipn.gov.pl/pl/historia-z-ipn/246765,Ryszard-Sodel-Prowokacja-gliwicka-Od-wojny-w-eterze-do-wojny-swiatowej.html)).

**Encourage.** The attempt, as a high-skill deception that can fail.

**Dampen.** A spiral in which nobody can tell a real raid from a dressed one, and blocs shoot at neutrals.

**Lever.** The owner decided on 31 December that players may stage an incident under another player's code, and that a public accusation waits until attribution is Probable or Confirmed. A false flag must still survive accent, fist, kinematics, and a second report. A wrong public accusation costs reputation.

### 2.6 Dynasty blocs

**What it is.** Seven Dynasties share culture and, for neighbours, traffic routes. Same-culture players will cluster, share warnings, and treat an outsider's wing in their traffic as more suspicious.

**Encourage.** Blocs as culture and trade, so the galaxy has neighbourhoods.

**Dampen.** A bloc that becomes a hidden alliance with shared fog, or a bloc that can see every member's contacts.

**Lever.** Shared routes raise the traffic background. They do not merge player views. Fog stays per player, computed on the server. A False Beacon can wear a dynasty tag and still fail an accent check.

### 2.7 Kingmaking

**What it is.** A player who cannot win alone helps a second player beat a third, and takes a share of the result. With 100 players, the third-place seat often decides who leads.

**Encourage.** Kingmaking as diplomacy: pacts, shared warnings, a timely escort.

**Dampen.** Kingmaking by feeding one leader contacts stolen from everyone else, or by dogpiling a player who is offline.

**Lever.** The owner decided on 31 December that players may sell reports, and that a bought report counts as one report until the buyer's own listeners agree. A traded contact is only as good as the seller's own reports. It does not become a track on the buyer's plot by itself.

### 2.8 Griefing players who are offline

**What it is.** The owner ruled that other players can see when a commander is offline. A raider can therefore choose the hours the owner is away, and strike a watch that may fail.

**Encourage.** Ship orders that keep working while the owner is away, an unattended watch the owner chose to leave running, and a return report the owner can read. Seeing the absence is fair warning to neighbours as well: they can escort a friend who is away.

**Dampen.** Unlimited undeclared harassment against a commander whose absence is public. Also dampen an unattended watch that never fails, because then a visible absence would cost nothing.

**Lever.** Absence is visible. The unattended watch can still fail, for the reasons in section 3.6. The offline harassment cap is still open: `INT_FUTURES.md` proposes 1 undeclared incident per 24 ticks against a player absent more than 24 ticks. Declared war is a separate case. See section 3.7.

### 2.9 Information as a tradable good

**What it is.** A contact, a fist, a decrypted fragment, or a warning has value to a neighbour who cannot hear that lane. Players will sell, swap, and fake such goods. When the buyer cannot check quality, bad information drives out good. Akerlof's account of markets with hidden quality is the root ([Nobel Prize, 2001](https://www.nobelprize.org/prizes/economic-sciences/2001/press-release/); [Akerlof essay](https://www.nobelprize.org/prizes/economic-sciences/2001/akerlof/article/)).

**Encourage.** Trade in warnings and in public notices, so listening has a use beyond one's own wars.

**Dampen.** A market in which a buyer can purchase another player's hidden view, and a market flooded with forged contacts.

**Lever.** The owner decided that reports may be sold. The server never sells a hidden fleet. A traded report arrives marked with its source and its confidence, and it counts as one report. It does not enter the buyer's plot as a confirmed contact until the buyer's own listeners agree. A forged report that fails that check becomes an incident against the seller, once attribution rises.

### 2.10 Other phenomena a crowd will grow

**Reputation cascades.** One Confirmed incident changes how a whole neighbourhood reads that player. Encourage a ledger that records kept and broken words. Dampen a cascade started by a false flag. Lever: the owner decided that public naming waits on Probable or Confirmed.

**Prepopulation habit shock.** A bot seat has a fist and a route habit. A human who takes the seat changes both. Neighbours will read the change. Encourage the reading as intelligence. Dampen a rule that reveals "this seat is now human" on another player's client. Lever: the habit change is a cue the rules emit; the hidden seat state stays hidden (`INT_FUTURES.md` section 2.22).

**Black-hole tourism.** Players will park watches and ambushes on the four holes because cover is scarce and famous. Encourage the holes as terrain. Dampen a hole that becomes a safe harbour no search can touch. Lever: the owner decided that a hole hides what is behind it only inside a limited hiding radius, and that a hole gives no ambush bonus beyond that blocked line of sight. A listener outside the radius, or a wing that must eventually leave, reopens the hunt. Whether holes also lens a contact is still open in `CONCEPT.md`; this file does not add a lensing bonus.

**Tick sniping.** Players will learn the hour boundary and issue ship orders in the last minutes, hoping to move after a rival has already committed. Section 3 answers this with a closed order window and a published tick order for ships and constructs. Live listening does not wait for that boundary. Dampen any rule that rewards being awake at the exact second the tick turns.

**Unattended-watch gambling.** Players who are away will leave listening running, and raiders will bet that the watch fails. Encourage a watch that usually works when the hardware, the crew, and the power are sound. Dampen a watch that always works, and a watch that always fails. Lever: the failure reasons in section 3.6, each with a chance the owner can pick.

---

## 3. Interruption

Two clocks now share the match. Ships and constructs — movement, ship and fleet building, construction of buildings and stations, digs, circuits, and sieges — resolve on the tick, one real hour in release. Listening, probing, scanning, filming, and sensing run live, in seconds to minutes, and only while the commander is logged in. A scan is started by the commander and finishes after a wait. Interruption is how another player cuts across an action before it finishes, in order to attack, to defend, or to dissimulate.

A live contact can arrive at any moment while a commander is online. That contact does not move a ship by itself. The commander, or a ship order already given, turns the contact into a move. The move waits and executes when that commander's own tick resolves. There is no single moment when the whole galaxy ticks together.

### 3.1 Precedents

**The OODA loop.** Boyd described combat as a cycle of observe, orient, decide, and act. The side that completes the cycle faster, or that spoils the other's cycle, leaves the other reacting to a picture that is already old ([Boyd, *Patterns of Conflict*, 1986](https://www.coljohnboyd.com/static/documents/1986-12__Boyd_John_R__Patterns_of_Conflict__PDF.pdf)). In Y10K, observe and orient can happen live, while the commander is logged in. Decide can happen in that same sitting. Act, for a ship or a construct, waits for the tick. Interruption is getting inside the other player's cycle: spoiling the live picture, or striking while a ship order is still waiting for the tick.

**Interception.** A convoy escort that hears a shadowing boat on HF/DF can turn toward the bearing and drive the boat off before the attack lands. Two sets can fix the boat by crossed bearings ([Canada.ca, Battle of the Atlantic](https://www.canada.ca/en/navy/services/history/naval-service-1910-2010/battle-atlantic-1939-1945.html)). The hearing can be live. The turn of the escort is a ship move, and it executes on the tick.

**Ambush.** An ambush is an attack from a concealed position against a moving or temporarily halted enemy, using surprise ([FM 3-90, 2023](https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN38160-FM_3-90-000-WEB-1.pdf)). The ambusher interrupts a march. The march itself is a ship move on the tick clock.

**Convoy defence.** Merchant ships were grouped with escorts because there were not enough warships to guard each ship alone, and a convoy was harder to find and harder to attack ([Imperial War Museums](https://www.iwm.org.uk/history/second-world-war/battle-of-the-atlantic/the-convoys-that-helped-save-britain)). Defence of a circuit is the same idea: the escort's job is to interrupt the raid. The escort is a ship, so its answer executes on the tick.

**Pearl Harbor's late warning.** Detection and warning failed in more than one way. At Opana, a real radar contact was dismissed as expected bombers ([National Park Service](https://www.nps.gov/valr/learn/historyculture/opana-mobile-radar-site.htm)). Separately, the congressional investigation found that a warning dispatch left Washington on the morning of 7 December and was not delivered to the Hawaiian commanders until after the attack had begun ([Joint Committee findings](https://ibiblio.org/pha/pha/narrative/35.html)). A live contact that the commander never sees, or sees only after the ships have already resolved, is a late warning. The return report must say what was known, and when.

**Jutland's signalling.** At Jutland, orders and sighting reports moved by flag, searchlight, and wireless. A flag signal that could not be read at distance left a squadron on the old course. Wireless could be intercepted, and caution about signals limited its use. Jellicoe received late and conflicting reports of the enemy fleet ([Jutland 1916, signalling](https://www.jutland1916.com/tactics-and-technologies-4/signaling/); [Jutland 1916, battlefield intelligence](https://www.jutland1916.com/tactics-and-technologies-4/british-battlefield-intelligence/)). A sighting can arrive live. An order that does not reach the wing does not change the wing. The interrupted player must be told what their own side actually received.

### 3.2 What "in progress" means

A ship or construct action is in progress from the tick it is accepted until the tick it completes. A live action is in progress from the moment the logged-in commander starts it until the wait ends.

| Action | Clock | Starts | Completes | What an interrupter can do |
| :--- | :--- | :--- | :--- | :--- |
| **Order in flight** | Tick | The tick the move, patrol, or waypoint is accepted | The tick the wing arrives | Intercept, ambush, shadow, or force the wing to scatter, on a later tick |
| **Build** | Tick | The tick the work is begun | The tick the work stands | Raid the world, cut the power, or harass the builders |
| **Dig** | Tick | The tick the dig starts | The tick the find is rolled | Contest the used world, or arrive first |
| **Transport circuit** | Tick | Continuous, once laid | Never, until the route is cut | Raid an arrival, shadow the circuit, or cut the route |
| **Siege** | Tick | The tick bombardment or the landing begins | The tick the wall falls and a hull lands, or the tick the attacker withdraws | Relieve the world, counterattack, or break the besieger's supply |
| **Listen, probe, scan, film, sense** | Live, while logged in | The moment the commander starts it | After a wait of seconds to minutes. Proposed default: a short scan finishes in under a few minutes | Jam the watch, spoof it, or act before the wait ends. The commander may stop the scan |
| **Decryption pass** | **Conflict** | The earlier rule starts a pass and finishes it 2 ticks later | The live-clock rule may instead finish a decode after a live wait | Jam or spoil the read. Until the owner decides, builders must not shorten the 2-tick wait on their own |

### 3.3 Each player's own tick, and how a live contact feeds it

**Decided.** Listening is not a step inside the tick. Ticks do not fire for everyone at the top of the hour. Each player's tick comes every 60 minutes from that player's own offset. Each player is given one of 100 equally likely offsets. In release, those offsets are 36 seconds apart across the hour. In development, the same offsets shrink with the 1-second tick.

**Decided, with the direction still open.** Time changes near a black hole. The owner said time is compressed there. Real clocks run slower closer to a black hole than farther away, because the hole's gravity curves spacetime ([NASA Science](https://science.nasa.gov/universe/what-happens-when-something-gets-too-close-to-a-black-hole/)). A NASA visualization notes that an astronaut who flew close to a black hole and returned would be younger than colleagues who stayed far away ([NASA, 2024](https://science.nasa.gov/universe/black-holes/supermassive-black-holes/new-nasa-black-hole-visualization-takes-viewers-beyond-the-brink/)). **Proposed, not decided:** a ship deep near a hole gets fewer ticks per real hour. Its builds, its travel, and its answers lag. A wing parked near a hole ages slowly, and a rival who stays outside the slow zone acts more often. Whether the game should instead make those ticks come faster is an open question.

**Proposed default for one player's tick.** Orders accepted since that player's last tick are sealed when that player's tick comes. The server then resolves only that player's ships and constructs, in a fixed order:

1. **Ship orders continue** if they are still in force: patrol, guard, waypoint, free flight, follow, and any proposed order the owner keeps. Go dark and decoy launch, if ordered, apply here.
2. **Movement.** That player's wings in flight advance. Arrivals land.
3. **Encounters.** If this tick puts one of that player's ships in the same place as another player's ship, the encounter resolves under the rule below.
4. **Slow work advances.** That player's builds, digs, and sieges count their tick. A decryption pass counts its tick only while the owner still keeps decoding on the tick clock.
5. **Logs and views.** The return report is written. Each player still receives only their own view.

A commander who is logged in may start a scan at any moment. When the scan finishes, the contact appears. A ship order given because of that contact waits for that commander's own next tick.

**How two phases meet.** Player A seals a move at A's tick. The target belongs to player B, whose tick comes later. A's ship does not arrive in B's world at A's tick if the flight still has ticks left. When A's ship arrives, the arrival is resolved at A's tick. B's ships do not get a free move at A's tick. B's answer waits for B's own tick.

**Proposed fair rule for an encounter between different phases.** The encounter resolves at the first tick, of either owner, that finds the two ships in the same place. Both ships fight with the orders already sealed. The ship whose tick has not yet come does not move again until its own tick. Neither side gets a second action inside the other's hour. A ship that is following, guarding, or patrolling uses the order it already had. It does not invent a new order because the other player's tick just fired.

**Game-theory consequences.** Players will watch when a rival's fleets jump, and learn that rival's phase. A phase is intelligence worth hiding. The stable habit is to vary departure times, so a rival cannot read the offset from one jump. A player who knows a rival's phase can time an attack to land just after the rival's tick, so the rival cannot answer until the rival's next tick. That is a timing game on top of hide-and-seek. Diplomacy is the contrast: in that game every player writes orders in secret, and the orders are revealed and resolved together ([Hasbro rules](https://www.hasbro.com/common/instruct/diplomacy.pdf)). Y10K does not resolve everyone together. The player who knows the other's hour has a window the other player does not.

A commander who is away does not receive live contacts on a screen they are not watching. Other players can see that the commander is offline. An unattended watch may still run, and it may fail. See section 3.6.

### 3.4 Ship orders, and the one-tick answer

A reaction window is the time a ship has to answer what the commander has just learned.

**Decided.** The reaction window is 1 tick. It applies to ship responses. The contact itself arrives live. Because each player has their own tick, that 1 tick is the ship's own next tick, not a galaxy-wide hour.

**Decided.** Ships use unit orders in the manner of Command & Conquer: Red Alert. The owner named patrol, guard, waypoint, free flight, and follow.

What Red Alert actually had, from the manual ([Red Alert manual](https://static.wikia.nocookie.net/cnc_gamepedia_en/images/4/46/Red_Alert_-_English.pdf/revision/latest?cb=20190403044813)):

- A selected unit moves to a clicked place, or attacks a clicked target.
- **Stop** (S) stops moving, firing, or mining.
- **Guard** (G) makes units aggressive. They move toward threats that come near, until moved or given another order.
- **Scatter** (X) moves units once in a random direction, and they keep any attack order.
- **Escort**, also called follow in the manual: selected units follow another unit wherever it goes. Units without weapons do not escort.
- **Formation** (F) keeps a saved team in order, at the speed of the slowest unit.
- **Deploy** turns the Mobile Construction Vehicle into a Construction Yard, if the ground around it is clear. The MCV has no weapon.
- Teams can be saved and recalled.

The manual does not name a player order called patrol, free flight, or attack-move. Westwood's own Red Alert questions file says waypoints are set with the Q key, are not drawn on the map, and may number up to 10 per unit or group ([Westwood Red Alert questions, version 1.9](http://ftp.idtech.space/westwood/redalert/info/RAFAQ19.TXT)). A later player archive says that Q waypointing was never completely implemented ([Red Alert Archive hotkeys](http://ra.afraid.org/html/ra/hotkeys.html)). This file treats a waypoint queue as a real Red Alert intention, and treats a looping patrol as a proposed Y10K order.

| Order | Status | Across ticks | While the player is offline |
| :--- | :--- | :--- | :--- |
| **Patrol** | Named by the owner. Proposed as a looping waypoint route, because Red Alert had no player patrol button. | Each of the owner's ticks, the wing flies the next leg and engages what its stance allows. | Continues on the owner's ticks. |
| **Guard** | Named by the owner. Matches Red Alert Guard. | Holds, and on the owner's tick moves toward a confirmed threat in range. | Continues, if the watch or the local sensors delivered the threat. |
| **Waypoint** | Named by the owner. Red Alert allowed a queue of waypoints. | Each tick, the wing flies toward the next point. | Continues. |
| **Free flight** | Named by the owner. Not a Red Alert order. Proposed: pick an angle and fly, with no destination world. | Each tick, the wing advances on that heading until stopped or given a new order. | Continues. |
| **Follow** | Named by the owner. Matches Red Alert escort. | Each tick, the wing closes on the followed ship. | Continues while the followed ship still exists. |
| **Stop** | Proposed. Red Alert had it. | The wing holds at the next tick. | Holds. |
| **Attack-move** | Proposed. Not a named Red Alert order. Guard is the closest real order. | Flies toward a place and engages on the way. | Continues. |
| **Guard area** | Proposed. Present in Red Alert mission scripts, not as the ordinary Guard key. | Holds a named area and intercepts on the owner's tick. | Continues. |
| **Scatter** | Proposed. Red Alert had it. | On the owner's tick, hulls break apart once. | Fires only if the order was left in force. |
| **Deploy** | Proposed, for the colony ship. Red Alert deploy turns an MCV into a yard. | The colony ship founds or unpacks at the destination, if the place is legal. | Does not deploy unless the order was already given. |
| **Waypoint loop** | Proposed. A waypoint queue that repeats. | Same as waypoint, then returns to the first point. | Continues. |

**Go dark** and **decoy launch** stay equipment actions from the stealth docs. They are not Red Alert orders. Go dark needs a Cold Plug, a Beacon Damper, or the beacon switched off. Decoy launch needs a Window Dispenser. Decoys last 2 ticks, then their motion gives them away.

**Colony ship. Decided.** It works like the Red Alert MCV. It can only travel to a destination. It is not a group. It is defenceless unless a guard is following or posted with it. The MCV in Red Alert has no weapon and must be deployed to become a yard ([Red Alert manual](https://static.wikia.nocookie.net/cnc_gamepedia_en/images/4/46/Red_Alert_-_English.pdf/revision/latest?cb=20190403044813)). A second-tier colony ship exists for mass transport and repopulation. Its rules are proposed in section 4.3.

A ship order cannot invent a contact the watch never delivered. An absent commander still plays through the orders already given.

### 3.5 What the interrupted player sees, and when

The interrupted player sees only their own view.

- **While logged in,** a commander sees their own orders, their own worlds, and live contacts as each scan finishes. They do not see the interrupter's hidden wing.
- **When the tick resolves,** the return report says what the ships and constructs did: the wing was intercepted, the build was hit, the circuit missed an arrival, the siege was relieved. Each line carries the time the contact was known and the tick the ship answered.
- **If the commander was away,** the report waits. It includes what an unattended watch actually caught, and it says when a watch failed. It does not invent a contact the failed watch never filed.
- **A late warning** is marked late. If a live contact finished at one time and the ship answer resolved on a later tick, the report says both. The Pearl Harbor lesson is that a warning delivered after the blow is a different fact from a warning that never existed.

The interrupter does not get a notice that names the victim's ship orders. They see the result their own side can observe: a fight, a scatter of drive echoes, a decoy cloud.

### 3.6 Why an unattended watch can fail

**Decided.** A commander who is away may leave listening or scanning to run unattended, and that watch can fail.

The reasons below are **proposed for the owner to pick**. Each has a real precedent. The failure chances are proposed defaults, for one unattended watch-hour. They are not binding.

| Failure | What goes wrong | Precedent | Proposed chance | What lowers it |
| :--- | :--- | :--- | :--- | :--- |
| **Unattended post misses the signal** | The watch is running, and nobody is there to notice the contact. The report is never filed. | An officer of the deck on a cutter was likely asleep on watch and did not detect a vessel that the radar could have shown ([NTSB, Key Largo](https://www.ntsb.gov/investigations/AccidentReports/Reports/MAB1609.pdf)). | 15 in 100 | A second watcher on the same Array; a louder contact |
| **Equipment fault or power loss** | The Array, the dish, or the world's power drops, and the watch goes deaf for that stretch. | The Board of Inquiry into the loss of HMS Sheffield examined whether sensors and warning receivers were ready, and the ship's own transmission had already blinded a warning receiver ([National Archives, DEFE 25/555](https://discovery.nationalarchives.gov.uk/details/r/C16517022); `CODEX.md` entry 32). | 10 in 100 | Better hardware; a power reserve on the world |
| **Jamming or scrambling** | Noise or a scrambler covers the channel the unattended watch was set to hear. | RAF 80 Wing jammed the German Knickebein beams so crews could not hold the lane ([RAF Air Historical Branch](https://www.raf.mod.uk/what-we-do/our-history/air-historical-branch/second-world-war-thematic-studies/signals-vol-vii-radio-counter-measures/)). | 20 in 100 if a rival is jamming that lane; otherwise 0 | Counter-Spying; a second Array on another bearing; a crew that can still take a bearing on the noise |
| **Crew without supervision misfiles or misses a fist** | The unattended crew copies the traffic into the wrong contact, or fails to recognise a sender it already knows. | Y-station operators learned individual fists, and that recognition was a trained habit, not a machine stamp ([GCHQ](https://www.gchq.gov.uk/information/branston-mere)). A captured crew showed how much of the watch lived in the people (`CODEX.md` entry 53). | 15 in 100 | Crew experience; a supervisor rule that holds a doubtful fist for the owner's return |
| **Automated filter tuned wrongly** | The filter drops a real contact, or floods the plot with false ones. | Automatic radar plotting aids can swap tracks and lose targets in clutter, and the standard requires the user to be told how clutter causes those errors ([IMO A.823(19)](https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/AssemblyDocuments/A.823%2819%29.pdf)). UK guidance warns against over-reliance on the automatic plot ([MGN 379](https://www.gov.uk/government/publications/mgn-379-mf-amendment-1-use-of-electronic-navigational-aids/mgn-379-mf-amendment-1-use-of-electronic-navigational-aids)). | 10 in 100 | Better Sensors & Radar; a filter the commander set while logged in; a second Array to confirm |
| **Spoofing aimed at the automatic watch** | A false beacon or false track is accepted because no person is checking it against a second sense. | CISA warns that positioning signals can be blocked or replaced, and that systems built to trust the signal fail when it is corrupted ([CISA](https://www.cisa.gov/resources-tools/resources/understanding-vulnerabilities-pnt-fact-sheet)). | 15 in 100 if a rival is spoofing; otherwise 0 | A second Array; Counter-Spying; requiring two agreeing reports before a guard order moves the wing |
| **Coverage gap** | The station's watch has a blind sector, or the drifting field opens a gap the unattended watch does not close. | Ship radar installations are required to keep blind sectors small, because a blocked arc is a real hole in the watch ([IMO SN.1/Circ.271](https://wwwcdn.imo.org/localresources/en/OurWork/Safety/Documents/IMO%20Documents%20related%20to/SN.1-Circ.271.pdf)). | 10 in 100 | A second Array covering the gap; an Echo Buoy |

**Proposed default for combining them.** Roll the failures that apply. Power loss and a missed watch are always possible. Jamming and spoofing apply only when a rival is actually doing them. The first failure that lands ends that watch-hour: the contact is missed, misfiled, or falsely confirmed, and the return report says the watch failed, without naming a hidden rival unless the commander's own rules would have shown that rival anyway.

A commander who is logged in and watching does not take these unattended rolls. The live scan can still be jammed or spoofed, because those are acts by another player, not failures of an empty chair.

### 3.7 Fairness for players who are offline

**Proposed default, with the offline cap still open.**

- A commander who is away may leave an unattended watch. The watch can fail, for the reasons in section 3.6.
- Other players can see that the commander is offline. That ruling is decided.
- Ship orders keep the 1-tick reaction window, measured on that commander's own tick, and only when the watch actually delivered the contact.
- The offline harassment cap is still open. The proposed cap remains 1 undeclared incident per 24 ticks against a player absent more than 24 ticks. Declared war stays a separate case.
- A commander who returns can read the report, including failed watches, before issuing a new order.
- Hidden information still never reaches another player's client.

### 3.8 Source risk, and how Ultra was protected

**Decided.** If a commander acts on a freshly read letter in a way no open source can explain, that raises source risk.

**Research note.** The real Ultra rule was stricter than a warning light. No Axis ship was attacked until the enemy had learned that an aircraft or a warship had sighted it, and that sighting had been arranged so the decrypt itself stayed hidden ([Hinsley, Harmon Memorial Lecture](https://www.usafa.edu/app/uploads/Harmon31.pdf)). Officers who held Ultra were told they needed a second source as cover before they acted, and reconnaissance aircraft were sent to find the tanker so the later attack looked like a sighting ([Powell interview, Air Force history](https://media.defense.gov/2025/Jun/13/2003738066/-1/-1/0/ULTRA.PDF)). Formal handling said no action on Ultra unless the same fact could have come from another source, or a cover could be made ([Secret Messengers](https://media.defense.gov/2025/Jul/25/2003761271/-1/-1/0/SECRET_MESSENGERS.PDF)). Dowding and Park handled Battle of Britain decrypts without hinting at the source ([GCHQ](https://www.gchq.gov.uk/information/how-codebreakers-helped-fight-battle-britain)). There were limits: in the Atlantic, decrypts were often used only to route convoys away, because steering escorts straight onto the U-boats would have shown that the orders were being read (Hinsley, same lecture). Cover had to be controlled. A cover story that was itself impossible taught the enemy the same lesson as a naked decrypt.

**Candidate rules, proposed. The owner picks one.**

1. **Note only.** The reader's own desk shows a source-risk note. The sender is not told. The reader may still act.
2. **Cover required.** A ship order that matches a freshly read letter is refused unless the commander also has an open source for the same fact: a scout arrival, a public notice, or a contact their own Array filed without the decrypt.
3. **Sender learns the leak.** If the commander acts with no open source, the sender is told that the letter was read. The sender may then change seals. This is the harsh form of the historical rule.

Until the owner picks, builders should implement candidate 1 and leave a comment that the rule is not final.

### 3.9 Three kinds of interruption

**Attacking interruption.** The interrupter cuts an action in order to harm it: ambush a wing in flight, raid a build, spoil a live scan, strike a circuit arrival, or hit a siege train. Precedent: ambush, and the U-boat attack on a convoy.

**Defending interruption.** The interrupter cuts an action in order to stop a harm: intercept a raider on the next tick, relieve a siege, escort a circuit, or go dark when a hunter appears. Precedent: convoy escort, and HF/DF-directed sweeps.

**Dissimulating interruption.** The interrupter cuts an action in order to spoil the other player's picture: launch decoys as a scan finishes, go dark when a watch starts, swap a beacon, or flood false traffic while a rival is classifying. Precedent: radio deception before Pearl Harbor, and Fortitude. The aim is a wrong decision, not a wrecked hull.

A live scan and a tick can hold all three. A defender can go dark, launch decoys, and order a guard or a follow, if the wings allow it. Blotto still applies: the wings spent on the dissimulation are not also sitting on the siege.

---

### 3.10 Ship-loss traits

**Decided.** There is no treason. Instead, some skill traits, when put on a ship, carry a chance of 0.20% to 2% that the ship is lost at a certain tick. The owner's example: after the ship gathers a certain type of information, it carries that chance for n ticks.

The traits below are **proposed**. The owner picks which to keep, and picks n. Each chance sits inside 0.20% to 2%. The roll is taken on the ship's own tick while the trait is active. The owner sees the trait on the ship sheet, and sees the loss on the return report. A loss is not a defection. The ship is gone.

| Trait | Trigger | Proposed chance | Proposed duration | What lowers it | What the owner sees | Precedent |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hunted after a deep listen** | The ship gathered deep-listening intelligence | 1.0% | 6 ticks | Go dark; a guard; leave the lane | A hunted mark, and the ticks left | Acting on a decrypt without cover taught the enemy the source was compromised ([Hinsley](https://www.usafa.edu/app/uploads/Harmon31.pdf)). |
| **Ferret flash** | A ferret probe lit its emitter | 1.5% | 3 ticks | Do not light the probe; go dark after | An emitter mark | A radar that transmits can be found. Knickebein beams were jammed once they were understood ([RAF](https://www.raf.mod.uk/what-we-do/our-history/air-historical-branch/second-world-war-thematic-studies/signals-vol-vii-radio-counter-measures/)). |
| **Horizon zone** | The ship went past a black hole's horizon zone | 2.0% | The tick of the crossing | Stay outside the zone | A horizon warning before the order is sealed | Nothing that passes the event horizon can escape ([NASA Chandra](https://chandra.harvard.edu/blackhole/)). |
| **Overworked crew** | The ship has been under continuous orders with no rest tick | 0.4% | While the overwork lasts | A rest tick; a second crew | A fatigue mark | Fatigued watchstanders contributed to the loss of situational awareness on USS Fitzgerald ([NTSB](https://www.ntsb.gov/investigations/AccidentReports/Reports/MAR2002.pdf)). |
| **Prototype fit** | The ship carries prototype equipment | 0.8% | 8 ticks after the fit | Time; a proven refit | A prototype mark | The first X-43A flight was lost after control-system modelling failed ([NASA](https://www.nasa.gov/news-release/nasa-dryden-flight-research-center-news-room-news-releases-nasa-mishap-board-identifies-cause-of-x-43a-failure/)). |
| **Captured artefact** | The ship carried a captured artefact | 1.2% | 10 ticks | Hand the artefact to a world; escort the ship | A cargo mark | A captured set is itself a prize, and the holder becomes a target. Bruneval was a raid to seize radar equipment (`CODEX.md` entry 04). |
| **Blinded watch** | The ship transmitted while its own warning receiver was in use | 0.6% | 2 ticks | Do not transmit on that watch | A blinded-receiver mark | HMS Sheffield's warning receiver was blanked by the ship's own satellite transmission ([National Archives, DEFE 25/555](https://discovery.nationalarchives.gov.uk/details/r/C16517022)). |
| **Unescorted colony run** | A colony ship flew with no guard | 0.5% | Each tick of the unescorted flight | A follow order on a guard | An unguarded mark | The Red Alert MCV has no weapon and is a favourite target ([Red Alert manual](https://static.wikia.nocookie.net/cnc_gamepedia_en/images/4/46/Red_Alert_-_English.pdf/revision/latest?cb=20190403044813)). |

---

## 4. Maneuver catalog

Maneuvers are the plays. Each one is an attack, a defence, or a dissimulation, and many can serve more than one of those jobs. **Decided:** a maneuver is available whenever the ship or the world carries the equipment it needs. There is no separate launch list that unlocks maneuvers. Costs and tells are **proposed defaults**. Ship moves still execute on the tick. A listen or a scan that supports a maneuver runs live while the commander is logged in. Historical notes point at real practice. They do not claim that a star-field wing is a submarine.

### 4.1 Summary

| Maneuver | Kind | Equipment needed | Cost | Main tell | Main counter |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Feint | Attack, dissimulation | A combat wing | 1 tick to commit, 1 tick to break off | The threatened place sees a real approach | Hold a reserve; do not strip the true front |
| Demonstration | Dissimulation | A wing with its beacon on, or a world transmitter | 1 tick | A show that never closes | Wait for contact; do not move the reserve on a show alone |
| Ghost fleet | Dissimulation | False Beacon, Window Dispenser, and a transmitter | 2 ticks to stage | Accents and motion disagree | Two independent listeners; a scout |
| Beacon swap | Dissimulation | False Beacon on a hull | Live to set; the leak grows over ticks | Accent does not match the code | Ladder level 4 and above |
| Seam run | Dissimulation, attack | Seam Plotter on a hull | Travel ticks | A faint contact on the edge of two envelopes | Overlap the envelopes; buoy the seam |
| Shadow a circuit | Attack, dissimulation | Shadow Drive on a hull | Travel ticks | One arrival too many | Arrival count; escort |
| Black-hole ambush | Attack | A wing that can wait cold, inside a hole's limited hiding radius | Wait, then 1 tick to strike | A drive echo as the ambusher lights | Listen from outside the hiding radius |
| Decoy screen | Defence, dissimulation | Window Dispenser | Drop on the tick; decoys last 2 ticks | After 2 ticks, the motion gives the decoy away | Classify; ignore plots that fail that check |
| Bait and bleed | Attack | A circuit, or a beacon the rival can see | Several ticks | The bait is cheaper than the force it draws | Refuse the bait; strike the baiter |
| Radio deception | Dissimulation | A Listening Array or a world transmitter | 1 tick | Traffic that no arrival matches | Bookkeeping of expected arrivals |
| Header mask | Dissimulation | A Linguistics seal, and an Array to send it | Seal cost | Collective or empty headers | Traffic volume and bearings, not names |
| Taken crew | Attack | Capture of the Array world | The capture itself | The station goes quiet, then reads for the captor | Defend the Array world; reseal after a fall |
| Counter-battery on a listener | Attack | A strike wing; the target is an Array building | Travel ticks | The Array goes quiet | Move the Array; keep a second listener |
| Ferret | Attack, search | Ferret Probe on a hull | 1 tick | The probe itself is heard | Stay silent; do not answer the probe |
| Go dark | Defence, dissimulation | Cold Plug, Beacon Damper, or beacon off | Set at once; the wing answers on the next tick | A missing beacon; a drive echo may remain | Drive-echo watch; roll-call |
| Scatter | Defence | A wing with more than one hull, or several wings | Next tick | Several echoes leaving one place | Pick the real hull by accent |
| Intercept | Defence, attack | A war wing that can reach the contact | Travel ticks | The intercept burn | Turn away; decoy the track |
| Escort | Defence | A war wing posted to a circuit | Continuous ticks | The escort's own emissions | Avoid the escorted arrival; raid the unescorted one |
| Spoiling strike | Attack | A war wing, and a live contact on a force that is forming | Travel ticks | The strike arrives before the enemy is ready | Disperse the forming force; finish sooner |
| Raid | Attack | A war wing that can hit and leave | Travel ticks, plus 1 tick on the target | A short fight, then withdrawal | Standing intercept; local guns |
| Counterattack | Defence | A reserve wing, and a siege or raid underway | 1 tick | The reserve lights its drives | Keep a screen; do not spend the whole force on the first blow |
| Relay ambush | Attack | Two wings, one willing to be seen | Several ticks | The bait retreats toward a quiet lane | Do not chase past the second report |
| Cover story | Dissimulation | A scout, or an Array that can file an open contact | 1 tick | A reaction that is a little too neat | Ask what open source explains the move |
| Roll-call trap | Defence, search | Roll-Call Beacon on a world or a hull | Continuous | A missed reply | Answer on time; or accept the incident |
| Current drift | Dissimulation | Drift Sail on a hull, and a charted current | Slow travel ticks | A contact moving with the field and no drive | Close the range; mass still shows |
| Glare hide | Dissimulation | Glare Screen, and a star or hole on the line | Travel ticks | Weaker drive and thermal | Listen from another angle |
| Handshake choke | Dissimulation | Handshake Choke on a hull | Set at once | A seen arrival with no handshake | Treat the missing handshake as an incident |
| Jam the pass | Attack | A Scrambler, or a Linguistics hack, against an Array | 1 tick, or a live jam if decoding is ruled live | Scrambled or spoiled traffic | Counter-Spying; a second Array |
| Planted find | Dissimulation | A dig on a used world, or a wreck | Dig ticks | A find that teaches the wrong lesson | A second dig; provenance |
| Kingmaker escort | Defence, diplomacy | A war wing, and a pact or a quiet understanding | Travel ticks | A third player's wing on the lane | Read the third player as a party to the fight |

### 4.2 Entries

**Feint.** Equipment: a combat wing that can threaten a place the rival cares about, and a second place that is the real aim. Tick cost: 1 tick to commit the feint, 1 tick to break off. Tells: the threatened world sees a real approach, and listeners hear the drives. Counters: keep a reserve; do not move the whole defence to the feint. Precedent: a feint makes contact solely to deceive the adversary about the place or the time of the real attack ([FM 3-90](https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN38160-FM_3-90-000-WEB-1.pdf)).

**Demonstration.** Equipment: a wing, or false traffic, that can be seen. Tick cost: 1. Tells: a show of force that does not close. Counters: do not shift the reserve on a demonstration alone. Precedent: a demonstration is a show of force where no decision is sought and contact is not intended (same manual).

**Ghost fleet.** Equipment: False Beacon, Window Dispenser, and a transmitter. Tick cost: 2 ticks to stage. Tells: accents disagree with codes; after 2 ticks the decoys' motion gives them away; traffic names arrivals that never land. Counters: two agreeing reports from independent listeners, then a scout. Precedent: Fortitude and the Ghost Army built a false force from traffic, dummies, and agents (`CODEX.md` entries 20 and 21).

**Beacon swap.** Equipment: False Beacon. Tick cost: none to set. Tells: at ladder level 4 and above, the accent does not match the stolen code. Counters: read the accent; do not trust a beacon alone. Precedent: identity is a cooperative reply, and a reply can be spoofed (`CODEX.md` entry 05).

**Seam run.** Equipment: a charted edge between two listening envelopes, helped by a Seam Plotter. Tick cost: the travel time of the lane. Tells: a faint contact that neither Array hears well. Counters: overlap the envelopes, or plant an Echo Buoy on the seam. Precedent: coverage has edges; Chain Home could not see everything (`CODEX.md` entry 01).

**Shadow a circuit.** Equipment: Shadow Drive, and a circuit or dynasty route to match. Tick cost: travel time. Tells: one arrival too many on the circuit books. Counters: count arrivals; escort the circuit. Precedent: blending into traffic, and the extra arrival already listed in the anomaly catalog (`CONCEPT.md`).

**Black-hole ambush.** Equipment: a wing that can wait cold. The hole must lie on the prey's lane. Decided: the hole hides only inside a limited hiding radius, and it gives no ambush bonus beyond that blocked line of sight. Tick cost: the wait, then 1 tick to light and strike. Tells: the ambusher's drive echo when it lights. Counters: listen from outside the hiding radius; do not fly the hole lane alone and dark. Precedent: ambush from concealment against a moving enemy ([FM 3-90](https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN38160-FM_3-90-000-WEB-1.pdf)).

**Decoy screen.** Equipment: Window Dispenser on a hull. Decided: players may drop decoys, and after 2 ticks the way a decoy moves gives it away. Tells: plots that do not move like hulls, once those 2 ticks have passed. Counters: classify; do not chase. Precedent: Window, and the foil fleet that had to imitate slow ships (`CODEX.md` entries 09 and 10).

**Bait and bleed.** Equipment: something the rival wants to chase — a weak circuit, a flickering beacon, a lone transport. Tick cost: several ticks of showing the bait. Tells: the bait is cheaper than the force that answers it. Counters: refuse the chase; look for the wing that is waiting. Precedent: Wild Weasel baited radars into transmitting and then struck them (`CODEX.md` entry 30). The Y10K form baits a fleet into a lane, then bleeds it.

**Radio deception.** Equipment: the ability to send traffic. Tick cost: 1. Tells: traffic with no matching arrival, or carriers that are not where the traffic places them. Counters: arrival books and bearings. Precedent: Japanese radio deception before Pearl Harbor placed forces where they were not (`CONCEPT.md` section 2.8).

**Header mask.** Equipment: a Linguistics seal high enough to bury the addressee. Tick cost: none beyond the seal. Tells: headers that name everyone and no one. Counters: count volume and take bearings; do not rely on FROM and TO. Precedent: collective call signs in November 1941 (`CODEX.md` entry 13).

**Taken crew.** Equipment: a force that can capture the Array world. Tick cost: the capture. **Decided:** there is no treason. A crew cannot be bribed or turned while its world still stands. It is lost only when the world is captured. Tells: the station goes quiet, then its later reads serve the captor. Counters: defend the Array world; reseal after a fall. Precedent: a captured signals crew leaks what the station could read (`INT_FUTURES.md` section 3.10; `CODEX.md` entry 53).

**Counter-battery on a listener.** Equipment: a located Array, and a wing that can reach it. Tick cost: travel time. Tells: the strike wing's drives; then the Array goes quiet. Counters: a second listener; move the Array; do not let one station be the only watch. Precedent: Bruneval seized a radar to learn it (`CODEX.md` entry 11). The strike itself is a raid on the sensor.

**Ferret.** Equipment: Ferret Probe. Tick cost: 1. Tells: the probe is heard. Counters: do not answer; stay silent. Precedent: ferret aircraft learned defences by listening to what those defences emitted (`CODEX.md` entry 25).

**Go dark.** Equipment: beacon off, Cold Plug, or both. Tick cost: none to set. Tells: a missing beacon; a drive echo may still locate the wing; a re-light later. Counters: watch drive echoes; keep the roll-call. Precedent: radio silence, and a transponder switched off (`CONCEPT.md`).

**Scatter.** Equipment: a wing that can split, or several wings in one place. Tick cost: 0 to 1, on the owner's own tick. Tells: several drive echoes leaving one point. Counters: read accents and follow the hull that matters. Precedent: Red Alert Scatter moves units once in a random direction so they can dodge a threat ([Red Alert manual](https://static.wikia.nocookie.net/cnc_gamepedia_en/images/4/46/Red_Alert_-_English.pdf/revision/latest?cb=20190403044813)). Scatter is a proposed ship order in section 3.4.

**Intercept.** Equipment: a war wing that can reach the estimated position. The track itself comes from a live contact, or from an unattended watch that did not fail. Tick cost: travel ticks. The order executes on the tick. Tells: the intercept burn. Counters: break the track; decoy it. Precedent: escorts turned toward an HF/DF bearing ([Canada.ca](https://www.canada.ca/en/navy/services/history/naval-service-1910-2010/battle-atlantic-1939-1945.html)).

**Escort.** Equipment: a war wing posted to a circuit. Tick cost: continuous. Tells: the escort's emissions. Counters: raid the unescorted arrival. Precedent: convoys with escorts ([Imperial War Museums](https://www.iwm.org.uk/history/second-world-war/battle-of-the-atlantic/the-convoys-that-helped-save-britain)).

**Spoiling strike.** Equipment: a war wing. The contact on the forming force arrives live, or from an unattended watch that did not fail. Tick cost: travel ticks. Tells: the strike lands before the enemy is ready. Counters: disperse; finish the preparation sooner. Precedent: a spoiling attack disrupts an enemy who is preparing to attack, and does not aim to seize the ground ([FM 3-90](https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN38160-FM_3-90-000-WEB-1.pdf)).

**Raid.** Equipment: a wing that can hit and leave. Tick cost: travel, plus 1 tick on the target. Proposed. Tells: a short fight and a withdrawal. Counters: standing intercept; ground guns. Precedent: a raid seizes or strikes for a limited purpose and withdraws (same manual).

**Counterattack.** Equipment: a reserve, and an attack already underway. Tick cost: 1. Tells: the reserve's drives. Counters: keep a screen; do not assume the first blow was the whole defence. Precedent: a counterattack is a defending force striking an attacker to deny the attacker's aim ([FM 3-90](https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN38160-FM_3-90-000-WEB-1.pdf)).

**Relay ambush.** Equipment: two wings, one of them willing to be seen. Tick cost: several ticks. Tells: the bait breaks off toward a quiet lane. Counters: stop the chase at the second report; do not follow into cover. Precedent: a retreat that draws pursuit onto a prepared force. **Speculative** as a named combination of feint and ambush.

**Cover story.** Equipment: a scout, or an Array that can file an open contact. Decided: acting on a freshly read letter in a way no open source explains raises source risk. The exact rule is still open; section 3.8 proposes three candidates. Tick cost: 1. Tells: a reaction that matches a secret letter more closely than any open source can explain. Counters: watch for the too-neat move. Precedent: Ultra was not acted on without cover ([Hinsley](https://www.usafa.edu/app/uploads/Harmon31.pdf); [Secret Messengers](https://media.defense.gov/2025/Jul/25/2003761271/-1/-1/0/SECRET_MESSENGERS.PDF); `CODEX.md` entry 51).

**Roll-call trap.** Equipment: Roll-Call Beacon. Tick cost: continuous. Tells: a missed reply. Counters: answer on time. Precedent: a missed check-in is evidence (`CODEX.md` entry 36).

**Current drift.** Equipment: Drift Sail, and a charted current. Tick cost: slow travel. Tells: motion with the field and little drive. Counters: close the range. Precedent: riding a current is a stealth lane proposed in `INT_FUTURES.md`. The stellar-stream root is cited there.

**Glare hide.** Equipment: a star or a hole between the wing and the listener, helped by Glare Screen. Tick cost: travel to the covered line. Tells: weaker drive and thermal from that angle only. Counters: listen from another angle. Precedent: stealth trades angles; it does not erase the wing (`CONCEPT.md`).

**Handshake choke.** Equipment: Handshake Choke. Tick cost: none. Tells: an arrival that was seen and did not handshake. Counters: log the missing handshake. Precedent: avoiding a log-on, as in the MH370 lesson already in the codex.

**Jam the pass.** Equipment: a Scrambler, or a Linguistics hack, against a rival Array. Tick cost: 1 tick while decoding stays on the tick clock. If the owner rules decoding live, the jam is a live act against a scan that is still running. Tells: scrambled or spoiled traffic; an incident. Counters: Counter-Spying; another Array. Precedent: jamming corrupts the signal (`CODEX.md` entry 06). The named hacks remain an open follow-up. The 2-tick decryption rule is flagged in section 7.

**Planted find.** Equipment: a used world, a wreck, or a dig. Tick cost: the dig. Tells: a find that teaches the wrong lesson. Counters: a second dig; do not trust a single planted paper. Precedent: Mincemeat planted false papers on a real body. The National Archives holds the plan file ([CAB 154/67](https://discovery.nationalarchives.gov.uk/details/r/C385335)). `CODEX.md` entry 22 already carries the stealth-doc account.

**Kingmaker escort.** Equipment: a pact, or a quiet understanding, and a wing that can reach the fight. Tick cost: travel. Tells: a third player's wing on the lane. Counters: treat the third player as a party, and read their dynasty and their ledger. Precedent: a third party whose arrival changes who wins. **Speculative** as a named Y10K maneuver; the phenomenon is section 2.7.

---

### 4.3 Conquest of a world

**Decided.** Conquest follows the three choices of Rome: Total War. After a settlement falls, that game offers occupy, enslave, or exterminate ([Rome: Total War manual](https://cdn.akamai.steamstatic.com/steam/apps/4760/manuals/manual_en.pdf)). Occupy leaves the population in place, and the people may resent the conqueror. Enslave ships people to the conqueror's other settlements. Exterminate cuts the population at once, and income falls until the population grows again.

**Decided, raze.** The space version of exterminate is to raze the planet. Population drops by 20% to 50%. There are fewer workers and less traffic. No revolt is possible.

**Proposed, occupy.** The population stays. The buildings stay. The people may resent the new owner. The world keeps its workers, and it stays open to recovery.

**Proposed, move the population.** The space version of enslave. A share of the population is carried to the conqueror's other worlds on the second-tier colony ship. The taken world is thinner, and less likely to rebel. The receiving worlds gain workers. Rome did this by shipping people to settlements that had a governor.

**Decided, recovery.** If the planet is not razed, the former owner keeps a better than 50% chance to recover it, by repopulating it through mass transport campaigns on the second-tier colony ship. That ship is not the first colony ship. The first colony ship founds or unpacks a world, like an MCV. The second-tier ship carries people in bulk.

**Decided, unmanaged conquest.** If the planet is not conquered correctly and managed soon, the remaining population rebels against the conqueror's population. The world enters a contested draw for n ticks, and both sides fight for it. The value of n is open.

**Proposed, ships stationed on the world.**

- After a raze, ships of the former owner on that world are destroyed or forced off on their owner's next tick. The conqueror's ships may stay.
- After an occupy, ships of the former owner are held, not destroyed. If the world is recovered, those ships return to the former owner.
- After a population move, ships of the former owner are held in the same way. The second-tier ships that carry people away are the conqueror's, and they can be intercepted on the lane.

**Game theory.** Raze is a commitment. The conqueror gives up workers and traffic in order to remove the recovery race. Keeping the world is a deterrence choice: the world is worth more, and the former owner has a better than even chance to come back. The recovery campaign is a war of attrition. Each side spends ships and people across many ticks, and the side that stops first loses the world ([Maynard Smith, 1974](https://doi.org/10.1016/0022-5193(74)90110-6)). A conqueror who razes has refused that contest. A conqueror who occupies has entered it.

**Note for later.** The Concept README should absorb these conquest rules. This file does not edit that README.

---

## 5. Proposed mechanics and build briefs

These briefs continue after B7. They are for a coding agent. They change no code in this pull request. Numbers are proposed defaults and belong in one constants object. GitHub `main` remains the only source of truth. Branch, open a pull request, and do not merge.

The two clocks bind these briefs. Listening, probing, scanning, filming, and sensing are live sessions with a duration, and they run only while the commander is logged in, unless the commander left an unattended watch. Ships and constructs resolve on that player's own tick. An unattended watch takes a failure roll.

Dependency: B8 needs the per-player tick and a live session for scans. B9 needs B8. B10 needs B3 and B8. B11 needs B5 and B8. B12 needs B4, B8, and B9. B13 needs B8. B14 needs B8 and the second-tier colony ship. None of these briefs should land hidden fleets on a client. Decoding stays on the 2-tick rule until the owner answers the conflict in section 7.

### B8. Give each player a tick phase, and run scans as live sessions

**Goal:** Each player is assigned one of 100 equally likely offsets. That player's tick comes every 60 minutes from that offset. There is no galaxy-wide tick close. A ship or construct order waits for that player's next tick. Listening is not a tick step. A logged-in commander can start a scan, and the scan finishes after a live wait.

**Outcome:** Two players with different offsets resolve at different moments. An encounter uses the proposed rule in section 3.3. A contact can appear while the commander is online. A ship ordered because of that contact moves only on that commander's next tick.

**Data:** `TickPhase` with `offsetIndex` from 0 to 99, and `nextTickAt`. `Order` with `acceptedAt` and `sealed`. `LiveSession` with `kind` (`listen`, `probe`, `scan`, `film`, `sense`), `startedAt`, and `finishesAt`. A return report per player.

**Acceptance:** two players with different offsets do not resolve on the same clock; a scan started while logged in finishes after its wait and can show a contact; that contact does not move a ship until the owner's next tick; an encounter between two phases resolves once, at the first tick that finds the ships together, and neither side moves twice inside the other's hour; each player receives only their own report; the same inputs give the same result.

**Do not:** fire one tick for the whole galaxy; put listening back inside the tick; shorten a decryption pass; show foreign hidden wings; decide whether black-hole time runs slower or faster.

### B9. Add ship orders and a one-tick ship reaction

**Goal:** A player can give the ship orders the owner named: patrol, guard, waypoint, free flight, and follow. Go dark and decoy launch stay equipment actions. A contact from two agreeing reports opens a reaction window of 1 tick, measured on that player's own tick. A colony ship can only travel to a destination, is not a group, and is defenceless unless guarded.

**Outcome:** An absent player still plays through the orders already given, if the watch delivered the contact. An unconfirmed single report does not start a fight. A decoy lasts 2 ticks, then its motion gives it away.

**Data:** `ShipOrder` with kind, target, and waypoints. `ReactionWindow` with `opensAt` and `closesAt`. `ColonyShip` with `tier` 1, `destination`, and `guarded`.

**Acceptance:** the five named orders continue across the owner's ticks while the player is offline; a colony ship refuses a group order and refuses an attack; one report does not start an automatic fight; two agreeing reports open the window; a failed unattended watch does not invent a contact for a guard order; the return report names the order that ran.

**Do not:** add the proposed Red Alert orders until the owner picks them; let an order see a hidden fleet the player's listeners have not contacted.

### B10. Record interruption of actions in progress

**Goal:** An order in flight, a build, a dig, a circuit, a siege, and a live scan can be interrupted. The victim's report says what was cut, when the contact was known, and on which tick a ship answered.

**Outcome:** A returning player can read the interruption, including a failed watch, before issuing a new order.

**Data:** `Interruption` with `kind` (`attack`, `defence`, `dissimulation`), `targetAction`, `knownAt`, `answeredTick`, `reportLines`.

**Acceptance:** each action kind can be interrupted in a test; a live scan can be jammed while it is running; a decryption pass still takes 2 ticks if it is not spoiled, until the owner rules otherwise; a spoiled pass does not reveal text; the victim sees the report and the interrupter does not see the victim's ship orders.

**Do not:** shorten the 2-tick pass; apply diplomatic consequences; decide the decoding conflict.

### B11. Roll failures on an unattended watch, and keep the offline cap as a proposal

**Goal:** A commander who is away may leave listening or scanning to run unattended. Each unattended watch-hour rolls the failure reasons the owner has adopted from section 3.6. A failed watch misses, misfiles, or falsely confirms, and the return report says the watch failed. The offline harassment cap stays a proposal: 1 undeclared incident per 24 ticks after 24 ticks away. Declared war is not capped by that proposal.

**Outcome:** Absence is not a perfect watch, and it is not an automatic loss either.

**Data:** `Absence` with `lastSeenTick`. `WatchFailure` with reason, chance, and the modifiers that lower it. `HarassmentCap` constants, marked proposed.

**Acceptance:** a logged-in watched scan does not take the unattended failure roll; an unattended watch can fail for each adopted reason; better hardware, crew experience, a second Array, or a power reserve lowers the matching chance; a failed watch does not invent a hidden rival on the return report; a declared-war attack is not refused by the harassment-cap proposal.

**Do not:** pause the galaxy for an absent player; hide the fact that a commander is offline. Absence is visible. Which failure reasons to adopt is still open. The harassment cap is still open.

### B12. Add the first maneuver orders, gated by equipment

**Goal:** A player can order feint, go dark, scatter, intercept, escort, decoy launch, and shadow when the ship or the world carries the equipment that maneuver needs. There is no separate launch unlock. Each order writes its tell into the emission and incident systems already specified in B1–B5.

**Outcome:** The seven orders change the match when the equipment is present, and they are refused when it is not. A feint can be broken off. A shadow can add an arrival. A decoy can be classified after its 2-tick life.

**Data:** maneuver id, equipment check, cost, tell. Constants for costs.

**Acceptance:** each order is refused when its equipment is missing; a shadow adds an extra arrival; a decoy fails the motion check after 2 ticks; go dark drops the beacon and can still leave a drive echo; a black-hole hide works only inside the limited hiding radius and grants no extra ambush bonus; no foreign client receives the order itself.

**Do not:** implement the whole catalog in one pull request; decide the open questions in section 7.

### B13. Roll ship-loss traits

**Goal:** A skill trait placed on a ship can carry a loss chance of 0.20% to 2% for a set number of ticks. The roll is taken on that ship's own tick. There is no bribe and no defection.

**Outcome:** The owner sees the trait, the chance, and the ticks left. A failed roll removes the ship. The return report says the ship was lost, and names the trait.

**Data:** `LossTrait` with trigger, chance, ticks remaining, and the modifiers that lower it. Constants for the chances in section 3.10.

**Acceptance:** a ship with no active trait takes no loss roll; each adopted trait rolls only while its trigger is active; the chance stays between 0.20% and 2%; a rest tick, a guard, or the other listed lowerer reduces the matching chance; the loss appears on the owner's report and not as a change of side.

**Do not:** implement treason, bribery, or defection; decide which traits or which value of n the owner will keep.

### B14. Resolve conquest, recovery, and rebellion

**Goal:** After a world is taken, the conqueror razes it, or takes one of the two non-raze choices the owner keeps. Raze cuts population by 20% to 50% and leaves no revolt. If the world is not razed, the former owner can run a recovery campaign on the second-tier colony ship, with a better than 50% chance to recover the world. An unmanaged conquest can rebel and enter a contested draw for n ticks.

**Outcome:** The world shows its conquest state. Stationed ships follow the proposed rules in section 4.3 until the owner changes them. The first colony ship still only travels to a destination and unpacks.

**Data:** `Conquest` with choice (`raze`, and the non-raze choices), `populationLost`, `managed`, `contestedUntil`. `ColonyShip` with `tier` 2 for mass transport.

**Acceptance:** a raze drops population inside 20% to 50% and blocks revolt; a non-raze world can be recovered by a second-tier transport campaign, and the former owner's chance is better than 50% in the test fixture the owner accepts; an unmanaged world enters the contested draw; a tier-1 colony ship cannot carry a recovery campaign; stationed ships follow the rule for the chosen conquest option.

**Do not:** edit the Concept README in this brief; decide n; decide the two non-raze options.

Later briefs, not specified here, can add ghost fleet, beacon swap, and the information trade, after B12 and after the diplomatic desks exist. A bought report counts as one report until the buyer's own listeners agree. A public accusation waits for Probable or Confirmed. Crews are not turned. A crew is lost only when its world is captured.

### 5.1 Codex entries

Sober archival voice, matching `CODEX.md`. Numbering continues after 53.

### 54. The Blind Hunt

A searcher who cannot see the hider still has a problem with an answer. The hider chooses where to be. The searcher chooses where to look. If the hider always picks the same corner, the searcher learns the corner. If the searcher always sweeps the same lane, the hider learns the lane. The hunt ends when the searcher comes close enough. A hider who can move lasts longer than a hider who sits still. The game called the Princess and the Monster is this hunt, with both players blind.

- **Era:** 1960s, formal search games
- **Source:** https://link.springer.com/book/10.1007/b100809
- **Unlocks / explains:** Hide-and-seek on the star field. Unlocked when the player first searches for a contact they cannot see.

### 55. The Referee Who Sees

In Kriegspiel each player sees only their own pieces. A referee sees the whole board and answers only a few questions: whether a move is allowed, whether a piece was taken, whether the king is in check. The players infer the rest. A refused move is information. Silence is information. A commander who treats every silence as safety will miss the piece that never announced itself.

- **Era:** 19th century game; RAND rules, 1950
- **Source:** https://kriegspiel.org/rules/rand
- **Unlocks / explains:** The server as referee, and contacts as the referee's short answers. Unlocked when the first contact is confirmed from two reports.

### 56. The Unwatched Hour

An inspector cannot watch every hour. An inspectee who knows the timetable cheats in the unwatched hour. The stable inspection is irregular, and frequent enough that cheating is a poor bet. A treaty without inspection is a promise. A treaty with a predictable inspection is a promise with a hole in it. A watch left running with nobody in the chair can also miss the cheat.

- **Era:** 1962
- **Source:** https://www.rand.org/pubs/research_memoranda/RM2972.html
- **Unlocks / explains:** Pacts, harassment, and attribution as an inspection game. Unlocked when the player first signs a pact, or first logs an undeclared incident.

### 57. Splitting a Fixed Force

Two commanders with fixed forces must cover several places at once. The place goes to whoever put more force there. Spreading evenly lets the rival pile onto a thin place. Putting everything on one place gives the rival the rest. The stable habit is to mix, so the rival cannot aim at a known weakness. Listening does not repeal the split. A wing that is dark is still a force, and it still cannot be in two places.

- **Era:** 1921, and RAND in 1950
- **Source:** https://www.rand.org/pubs/research_memoranda/RM408.html
- **Unlocks / explains:** Allocation of fleets, escorts, and watches. Unlocked when the player holds three worlds or posts two wings on different lanes.

### 58. The Brink

Two drivers who both hold course will crash. Each prefers that the other swerve. Brinkmanship is not standing on a cliff and choosing to jump. It is stepping onto a slope where the situation may slip out of either driver's hands, so that the shared risk becomes intolerable to the other. A commitment that removes one's own easy way out can make a threat believable. A threat one can freely abandon is easier to dismiss.

- **Era:** 1960, Nobel lecture 2005
- **Source:** https://www.nobelprize.org/prizes/economic-sciences/2005/schelling/lecture/
- **Unlocks / explains:** Declarations, standing intercept orders, and the hour before a war. Unlocked when two fleets close on the same world, or when a war is declared.

### 59. Safety That Frightens

A commander who builds a stronger watch, a quieter wing, or a heavier escort may mean only to be safe. A neighbour who cannot tell defence from preparation feels less safe, and builds in answer. The race continues when each side's new strength is read as a threat. Cooperation is easier when defence can be told apart from offence, and when defence is the stronger posture. A public pact and a posted Passive wing are attempts to be readable.

- **Era:** 1978
- **Source:** https://doi.org/10.2307/2009958
- **Unlocks / explains:** The listening-versus-stealth race. Unlocked when a neighbour raises an Array, or when the player fits a first stealth component.

### 60. Meeting Again

If two players meet once, breaking a promise can pay. If they will meet again, and if a break can be answered, keeping the promise can pay better. Reciprocity needs a memory. A break that cannot be attributed cannot be answered cleanly. A persistent galaxy gives the future weight. A ledger of kept and broken words is that memory, written down.

- **Era:** 1981–1984
- **Source:** https://ee.stanford.edu/~hellman/Breakthrough/book/chapters/axelrod.html
- **Unlocks / explains:** Treaties as repeated play. Unlocked when the player first keeps or breaks a pact.

### 61. Inside the Other Hour

Observation, orientation, decision, and action form a cycle. The side that finishes the cycle sooner acts on a picture the other side has not yet replaced. A commander who is logged in can observe live. A ship still waits for the tick to act. Spoiling the live picture, or striking while a ship order is still waiting, is how one commander gets inside the other's hour.

- **Era:** 1986 briefing
- **Source:** https://www.coljohnboyd.com/static/documents/1986-12__Boyd_John_R__Patterns_of_Conflict__PDF.pdf
- **Unlocks / explains:** Interruption and ship orders. Unlocked when one of the player's actions is interrupted, or when a ship order first continues while the player is away.

### 62. The Warning That Arrived Late

A warning can exist and still fail. On 7 December 1941 a dispatch was sent from Washington and was not delivered to the Hawaiian commanders until after the attack had begun. A separate failure, at Opana, dismissed a real contact as an expected flight. The two failures are different. One is a picture misread. The other is a true warning that arrived after the blow. A return report must say what was known, and when it was known.

- **Era:** 1941, investigated afterward
- **Source:** https://ibiblio.org/pha/pha/narrative/35.html
- **Unlocks / explains:** The timing of warnings and return reports. Unlocked when a contact or a warning is logged before the harm it foretold.

### 63. The Signal That Did Not Carry

At Jutland, fleets depended on flags, lights, and wireless. A flag that could not be read at distance left a squadron on the old course. Wireless could be heard by the enemy, and caution limited its use. Sighting reports arrived late, wrong, or not at all. An order that does not reach the wing does not change the wing. A report that does not reach the commander does not change the decision.

- **Era:** 1916
- **Source:** https://www.jutland1916.com/tactics-and-technologies-4/signaling/
- **Unlocks / explains:** Orders in flight, and the difference between sending and receiving. Unlocked when a wing fails to receive a change of order, or when a sighting report arrives late.

### 64. The Concealed Attack

An ambush strikes from a concealed position against an enemy who is moving or briefly halted. Surprise is the weapon. The ambush force does not usually stay to hold the ground. A black hole hides only inside a limited radius. A seam, or a quiet lane, can conceal as well. A wing in flight is the moving enemy. The marcher who expected an empty hour loses that hour.

- **Era:** Doctrine, 2023 manual
- **Source:** https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN38160-FM_3-90-000-WEB-1.pdf
- **Unlocks / explains:** Ambush and black-hole ambush. Unlocked when one of the player's wings is ambushed, or when the player first posts an ambush.

### 65. The Staged Incident

On the evening of 31 August 1939 the radio station at Gleiwitz was seized and a broadcast was staged to look like a Polish attack. The next day Germany invaded Poland. After the war, a sworn affidavit described the staging. A false flag is an incident dressed as another player's work. It succeeds only while the dress holds. Accent, habit, and a second report are how the dress fails. A public accusation waits until the dress has been tested to Probable or Confirmed.

- **Era:** 1939
- **Source:** https://nuremberg.law.harvard.edu/documents/1202-affidavit-concerning-the-staging?mode=text&q=trial%3Aimt%2Btype%3A%22document%22
- **Unlocks / explains:** False flags and the danger of answering a Suspected incident as if it were Confirmed. Unlocked when an incident's attribution later changes, or when a spoofed code is classified.

### 66. The Empty Chair

A watch can be left running, and still fail. An officer alone on a bridge has missed a vessel the radar could have shown. A set without power, or blinded by its own transmission, hears nothing. A filter tuned for clutter drops a real contact or fills the plot with false ones. The record of the watch must say when the chair was empty, and what the watch failed to file.

- **Era:** 2014 casualty investigation; older watch practice
- **Source:** https://www.ntsb.gov/investigations/AccidentReports/Reports/MAB1609.pdf
- **Unlocks / explains:** Unattended listening, and why an offline watch can fail. Unlocked when the player first leaves a watch running, or returns to a failed watch.

### 67. Cover Before the Strike

Ultra decrypts were not acted on naked. In the Mediterranean, no Axis ship was attacked until the enemy knew that an aircraft or a warship had sighted it, and that sighting had been arranged so the decrypt stayed hidden. A reconnaissance flight was the usual cover. Where no cover could be made, the decrypt was sometimes used only to steer convoys away, not to send escorts straight to the U-boat. A commander who moves straight to the world named in a freshly read letter teaches the sender that the letter was read.

- **Era:** 1940–1945
- **Source:** https://www.usafa.edu/app/uploads/Harmon31.pdf
- **Unlocks / explains:** Source risk after a freshly read letter. Unlocked when the player reads a message and then issues a ship order that names the same place.

### 68. Each Commander Keeps a Different Hour

A shared galaxy does not have to share one clock. If every commander resolves at the same moment, the last order before that moment is a race. If each commander resolves on a personal hour, the race becomes a reading of the other person's hour. A player who learns when a rival's fleets jump can strike just after that jump. A player who varies the hour is harder to read. The phase is intelligence.

- **Era:** design note, after the ruling of 31 December 2026
- **Source:** https://www.hasbro.com/common/instruct/diplomacy.pdf
- **Unlocks / explains:** Per-player tick phase. Unlocked when the player first sees a rival's fleet move on a rhythm, or first varies their own departures.

### 69. The Clock That Runs Slow

Near a black hole, a clock runs slower than a clock farther away. NASA describes time dilation as time passing slower closer to the hole, because the hole's gravity curves spacetime. A ship parked deep near a hole can age slowly while the rest of the galaxy keeps its ordinary hour. Whether the game should slow those ticks, or speed them, is still the owner's choice.

- **Era:** general relativity, described by NASA
- **Source:** https://science.nasa.gov/universe/what-happens-when-something-gets-too-close-to-a-black-hole/
- **Unlocks / explains:** Time near a black hole. Unlocked when one of the player's ships first enters a hole's slow zone.

### 70. Three Choices After the Fall

After a settlement fell in Rome: Total War, the conqueror chose to occupy, to enslave, or to exterminate. Occupy left the people in place, and they might resent the new lord. Enslave shipped people to the conqueror's other settlements. Exterminate cut the population at once, and the settlement earned little until people returned. A planet in this galaxy faces the same three kinds of choice, written as raze, keep, or move the people. A world that is kept can be recovered. A world that is neglected can rebel.

- **Era:** 2004, the Rome: Total War manual
- **Source:** https://cdn.akamai.steamstatic.com/steam/apps/4760/manuals/manual_en.pdf
- **Unlocks / explains:** Conquest choices. Unlocked when the player first takes a world.

---

## 6. Conflicts to flag

1. **Listening Array split.** Settled on 31 December 2026. This file follows that ruling. Older texts still disagree with each other. Builders follow the ruling.
2. **Concept README orders.** The Concept README still lists File and Pack. The launch roadmap removes them and uses Passive, Normal, and Aggressive. This file follows the roadmap.
3. **Clock wording.** `main`'s README says 1 tick = 1 second in production (development). The binding decision for this work is 1 tick = 1 real hour in release and 1 second in development. This file follows the binding decision.
4. **Two clocks against the decryption pass.** The owner ruled on 31 December that listening, probing, scanning, filming, and sensing are live. The Concept README and the earlier binding decisions say a decryption pass takes 2 ticks. Decoding may now be live like listening. This file flags the conflict and does not resolve it. See section 7.
5. **Lensing.** Whether black holes also lens a contact is still open in `CONCEPT.md`. The owner decided that holes hide inside a limited radius and give no ambush bonus. This file does not add lensing.
6. **Named hacks.** The war rule allows Linguistics hacking. The hacks are still unnamed. Jam the pass uses the rule without inventing the names.
7. **Local simulation.** `main` runs in the browser. Live scans, hidden contacts, and per-player reports require the server. Until then, these briefs are design.
8. **Information trade.** Selling a contact can conflict with server-side fog if the sale copies a hidden view. The owner decided that reports may be sold, and that a bought report counts as one report until the buyer's own listeners agree. The server still never sells a hidden fleet.
9. **Conquest and the Concept README.** The owner ruled conquest on 31 December. The Concept README does not yet carry raze, recovery, or rebellion. This file records the rules and asks that the Concept README absorb them later.
10. **Black-hole time.** The owner decided that time changes near a black hole, and said time is compressed there. Whether ticks come slower or faster is still open. Section 3.3 proposes slower ticks and does not decide the direction.

---

## 7. Open questions for the owner

These are still open. The questions the owner answered on 31 December are recorded above and are not repeated here.

1. **Offline cap.** Other players can already see that a commander is offline. After that commander has been away for 24 ticks, should undeclared harassment be capped at 1 incident per 24 ticks? Should a declared war stay uncapped?
2. **Decoding.** Does decoding stay a 2-tick pass, as the Concept README and the earlier binding decisions say, or does it become live like listening, finishing after a wait while the commander is logged in?
3. **Unattended failures.** Which of the seven failure reasons in section 3.6 should the match use: missed watch, power or equipment fault, jamming, unsupervised crew, wrong filter, spoofing, or a coverage gap? And are the proposed chances acceptable as starting numbers?
4. **Source-risk rule.** Source risk itself is decided. Which candidate in section 3.8 should the match use: a note on the reader's desk, a required open cover, or telling the sender that the letter was read?
5. **Black-hole time.** Time changes near a black hole. Should a ship deep near a hole get fewer ticks per real hour, as section 3.3 proposes, or more ticks?
6. **Values of n.** How many ticks should a ship-loss trait last, and how many ticks should a contested draw last?
7. **Proposed ship orders.** Which of the proposed orders should the match keep: stop, attack-move, guard area, scatter, deploy, and waypoint loop?
8. **The two non-raze conquest options.** Raze is decided. Should the match also offer occupy, and the moving of population to the conqueror's other worlds?

Nothing in this list is decided by this document.

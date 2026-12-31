<!-- updated by Nhodianamv (2026-12-31): game theory of player-versus-player play, emergent phenomena, interruption, and maneuvers -->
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
- **Proposed default** marks a number, a tick cost, or a standing-order rule that builders may implement and the owner may change.
- A **conflict** is flagged. It is not resolved here, unless the owner has already ruled.

Three words from game theory, in plain language, used throughout:

- **Payoff.** What a player gets or loses from a choice: worlds, hulls, hours, reputation, or the chance to keep a secret. A payoff is not a score on a screen. It is the thing the player actually cares about.
- **Information set.** The pile of situations a player cannot tell apart. If two different hidden fleets would look the same on your contact plot, you are in one information set: you must choose without knowing which fleet is real. Harsanyi showed how to reason when players do not know each other's aims or holdings ([Nobel Prize, 1994](https://www.nobelprize.org/prizes/economic-sciences/1994/press-release/)).
- **Equilibrium.** A stable outcome. Each player, knowing what the others are doing, has no better move left. Nash showed that such a resting point exists in a wide class of games, and that it need not be the outcome everyone would have preferred ([Nobel Prize, 1994](https://www.nobelprize.org/prizes/economic-sciences/1994/press-release/); [ceremony speech](https://www.nobelprize.org/prizes/economic-sciences/1994/ceremony-speech/)). An equilibrium can be a quiet treaty, an arms race, or a habit of hiding. Stability is not the same as fairness.

**Binding decisions this file does not contradict:**

- Persistent shared galaxy, about 100 players. 1 tick = 1 real hour in release, 1 second in development.
- Drifting star field with four black holes.
- Three pillars: Technical, Linguistics, Diplomatic.
- Listening Array hardware sits in Technical: the building, antennas, receivers, direction finders, Sensors & Radar, Signal Interception, and Counter-Spying. The listener crew sits in Linguistics: the 7-level ladder, fists, and attribution. Hardware gives position. The crew gives meaning.
- A decryption pass takes 2 ticks.
- Wars must be declared. Undeclared harassment remains allowed, with ships plus Linguistics hacking. Some ships carry scramblers.
- Attribution is Unknown, Suspected, Probable, or Confirmed.
- A contact needs two agreeing reports.
- Hull sheet: base plus three buffs. Stealth components take their own slots.
- Stances are Passive, Normal, and Aggressive. File and Pack are removed.
- Seven Dynasties. Prepopulation bot seats. Fog and contacts are computed on the server.

---

## 1. Player-versus-player games as formal games

Each game below is a real, named game. For each one: who the players are, what they know, what they want, the stable outcome in plain words, the source, and the Y10K situation it becomes.

Hide-and-seek is the family the owner named. Several of the games are hide-and-seek under another name: the hider wants time, the seeker wants a find, and neither sees the other until a report lands.

### 1.1 Search games

**Players.** A searcher and a hider. In Y10K the searcher is a commander with a Listening Array, an Echo Buoy, or a scout. The hider is a wing, a circuit, or a world that does not want to be found.

**What they know.** The searcher knows the map they have charted and the reports their listeners have filed. The hider knows their own position and, often, that someone is looking. Neither sees the other's plan.

**What they want.** The searcher wants a find, soon. The hider wants the find delayed, or never made. Time is the payoff.

**Stable outcome.** Neither side has a single best hiding place or a single best search path that always wins. The stable play is a mixture: the hider uses several places, the searcher spreads effort, and each keeps the other guessing. Koopman's wartime search work treated search as a problem of allocating scarce looking ([INFORMS, Koopman](https://www.informs.org/Recognizing-Excellence/Community-Prizes/Military-and-Security-Society/Koopman-Prize/Who-Was-Bernard-Koopman)). Gal and Alpern later treated the hider as a player who chooses where to hide, not as a rock ([Springer, *The Theory of Search Games and Rendezvous*](https://link.springer.com/book/10.1007/b100809)).

**Y10K.** Charting a star, sweeping a lane, and listening for a drive echo are search. A wing that always hides behind the same black hole teaches the searcher that hole. The hide-and-seek games in sections 1.14 onward are the variants players will invent on top of this root.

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

**Y10K.** The server is the referee. It never shows a hidden fleet. It does answer, in the player's own view: a contact, a missed arrival, a refused order, an incident. Two agreeing reports are the referee saying "this is real enough to plot." A single report stays an unconfirmed rumour, which is the referee declining to confirm.

### 1.6 Inspection games

**Players.** An inspector and an inspectee. The inspectee has promised to keep a rule. The inspector cannot watch every hour.

**What they know.** The inspectee knows whether they cheated. The inspector knows only what an inspection reveals. Dresher modelled a limited number of inspections spread over many chances to cheat, for arms-control agreements ([RAND RM-2972](https://www.rand.org/pubs/research_memoranda/RM2972.html)). von Stengel's survey sets out the later inspection games used for treaties and safeguards ([LSE](http://www.maths.lse.ac.uk/Personal/stengel/TEXTE/insp.pdf)).

**What they want.** The inspectee wants the gain from cheating, if the cheat stays hidden. The inspector wants cheating to be rare, or caught.

**Stable outcome.** If inspection is certain, cheating stops. If inspection is rare and predictable, cheating clusters in the unwatched hours. The stable inspection is irregular: often enough to make cheating a poor bet, never on a timetable the inspectee can read. Both sides mix.

**Y10K.** A non-aggression pact, a trade treaty, or a promise not to harass is an inspection game. The inspector is the wronged player's Array, roll-call, and incident log. A decryption pass that takes 2 ticks is a slow inspection. Undeclared harassment is the cheat. Attribution that rises from Unknown toward Confirmed is the inspection result. A player who inspects only when they are online teaches the rival which hours are safe.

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

**Y10K.** Two fleets closing on the same world, a declared war that neither side wants to fight in full, and a harassment spiral that can tip into a declaration are chicken. Wars must be declared, so the brink is often the hour before a declaration: both sides mass, both sides listen, and the one who declares accepts the legal fight. A player who can make their own standing orders commit them — intercept if fired upon — has moved the risk partly out of their own hands, which is Schelling's point.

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
| **Hole hide** | A dark wing | An Array watch | Sit or drift behind a black hole that blocks the line of sight | Post a second listener on the far side, or wait for the wing to leave | Princess and Monster; search |
| **Seam run** | A wing crossing between two listening envelopes | Two neighbouring Arrays | Fly the edge where neither envelope is strong | Overlap envelopes, or plant an Echo Buoy on the seam | Search; cops and robbers |
| **Circuit shadow** | A raider | The circuit owner | Match a transport circuit or a dynasty route and arrive with the ordinary traffic | Count arrivals; treat one arrival too many as an incident | Inspection; Kriegspiel |
| **Traffic blend** | A wing in a busy neighbourhood | A listener | Stay inside the noise of same-dynasty routes | Separate contacts by accent and kinematics | Search |
| **Decoy flood** | The real wing, behind false contacts | A classify crew | Drop decoys that move plausibly for a few ticks | Wait for kinematics to betray the decoy; do not chase every plot | Bluff; search |
| **Ghost fleet** | A commander with no fleet in that lane | A rival deciding where to mass | Send false traffic, false beacons, and decoy plots that agree with each other | Demand two agreeing reports from independent listeners, and a scout | Bluff; Fortitude |
| **Silent sector** | A player who stops expected traffic | A neighbour | Cut chatter and roll-calls | Treat the missing check-in as evidence | Inspection; MH370 lesson in the codex |
| **Rendezvous** | Two allies who want to meet unseen | A rival who wants to catch the meeting | Meet behind cover, on a cold drift | Watch the lanes that lead to likely meeting stars | Search, with the hider wanting to be found by a friend. Alpern and Gal treat rendezvous as the twin of search ([Springer](https://link.springer.com/book/10.1007/b100809)) |
| **Offline ambush** | A player who is away | A raider | Leave standing orders and a watch | Strike in the hours the owner is absent, until the cap stops them | Inspection; interruption, section 3 |
| **Baited lane** | A defender | A greedy seeker | Show a weak circuit or a flickering beacon | Decide whether the bait is worth the escort it will draw | Bluff; chicken |

The hide-and-seek the owner asked about is therefore not one game. It is a family. Players will invent the variants that the map, the tick, and the Array make cheap. The design job is to keep each variant answerable: a hider should be able to hide, and a seeker who spends listeners, hours, and a second report should be able to find.

---

## 2. Emergent phenomena at about 100 players

A pair of players can play the games in section 1. A galaxy of about 100 players grows habits that no single pair designed. For each phenomenon: what it is, what to encourage, what to dampen, and the lever.

### 2.1 Arms race of listening against stealth

**What it is.** One player raises an Array. The neighbour fits a Cold Plug and a scrambler. The first player trains the crew and adds a second listening point. The neighbour goes darker. Each step is a reply to the last. Richardson described an arms race as each side's preparedness rising with the other's, held back by cost and fatigue ([Nature, 1935](https://doi.org/10.1038/1361025a0); [Arms and Insecurity, 1960](https://archive.org/details/armsinsecurity0000lewi)).

**Encourage.** A race in which listening and stealth both cost something, so a player who only races falls behind on worlds and books.

**Dampen.** A race that never rests, and a stealth kit that makes a wing unfindable.

**Lever.** Stealth already costs speed, fuel, slots, or a leak (`CONCEPT.md`). Keep that trade. A drive echo still locates a silent wing. Long-wave listening, if accepted, sees stealth only in part. Neither side gets a final answer.

### 2.2 Crew poaching and defection markets

**What it is.** A veteran crew knows fists and ladder ceilings. A rival who takes an Array world, or who turns a listener, buys that memory (`INT_FUTURES.md` section 3.10). With 100 players, crews become a prize, and players will try to hire, ransom, or spoil them.

**Encourage.** The leak as a real consequence of losing a listening world, so Array worlds are worth defending.

**Dampen.** A market that lets one player buy another's whole archive, or that makes crew theft the dominant strategy.

**Lever.** The leak is the crew's skill and memory, not the victim's whole archive. Reseal and retraining close the leak after a proposed wait. Hidden crew sheets never reach another client. **Speculative:** players may offer credits for a defecting listener. If the owner wants that, it should be slow, visible as an incident, and deniable only while attribution is low.

### 2.3 Decoy inflation

**What it is.** The first decoy works. Everyone buys decoys. The contact plot fills with false wings. Classify crews spend their hours on junk. A real raid hides inside the flood. Window was held back for years because the other side would copy it (`CODEX.md` entry 09).

**Encourage.** Decoys as a costly, short-lived tool.

**Dampen.** A plot so crowded that two agreeing reports no longer mean much.

**Lever.** Decoys must move plausibly, and kinematics betray them after a short life (`CONCEPT.md`). A decoy that lives too long, or that costs almost nothing, inflates. Proposed default: a decoy contact lasts 2 ticks and then fails the kinematics check unless it is refreshed at a cost.

### 2.4 Deterrence by attribution

**What it is.** Harassment is legal without a declaration. What deters it is the chance of being named. A player who can raise attribution from Unknown to Confirmed can answer, protest, or declare. A player who cannot name the harasser eats the loss.

**Encourage.** Attribution as the price of undeclared action. Skilled crews and two agreeing reports should be able to climb the ladder.

**Dampen.** Instant certainty, which would erase harassment entirely, and permanent Unknown, which would make harassment free.

**Lever.** The B5 mapping stays: low ladder levels leave attribution Unknown; level 7 confirms. Scramblers slow the climb. A fist can support Probable before a name is confirmed. Diplomatic consequences wait on the owner.

### 2.5 False-flag spirals

**What it is.** A player stages an incident and dresses it as another player's work. Neighbours retaliate against the wrong seat. The real author watches. On 31 August 1939 the Gleiwitz radio station was seized and a broadcast was staged to look like a Polish attack; the Nuremberg affidavit of Alfred Naujocks is a primary account ([Harvard Nuremberg archive](https://nuremberg.law.harvard.edu/documents/1202-affidavit-concerning-the-staging?mode=text&q=trial%3Aimt%2Btype%3A%22document%22)). The Polish Institute of National Remembrance records the same provocation ([IPN](https://ipn.gov.pl/pl/historia-z-ipn/246765,Ryszard-Sodel-Prowokacja-gliwicka-Od-wojny-w-eterze-do-wojny-swiatowej.html)).

**Encourage.** The attempt, as a high-skill deception that can fail.

**Dampen.** A spiral in which nobody can tell a real raid from a dressed one, and blocs shoot at neutrals.

**Lever.** A false flag must survive accent, fist, kinematics, and a second report. Attribution that stops at Suspected should not by itself justify a declaration in the public ledger. Proposed default: a public accusation names a suspect only at Probable or Confirmed. A wrong public accusation costs reputation.

### 2.6 Dynasty blocs

**What it is.** Seven Dynasties share culture and, for neighbours, traffic routes. Same-culture players will cluster, share warnings, and treat an outsider's wing in their traffic as more suspicious.

**Encourage.** Blocs as culture and trade, so the galaxy has neighbourhoods.

**Dampen.** A bloc that becomes a hidden alliance with shared fog, or a bloc that can see every member's contacts.

**Lever.** Shared routes raise the traffic background. They do not merge player views. Fog stays per player, computed on the server. A False Beacon can wear a dynasty tag and still fail an accent check.

### 2.7 Kingmaking

**What it is.** A player who cannot win alone helps a second player beat a third, and takes a share of the result. With 100 players, the third-place seat often decides who leads.

**Encourage.** Kingmaking as diplomacy: pacts, shared warnings, a timely escort.

**Dampen.** Kingmaking by feeding one leader contacts stolen from everyone else, or by dogpiling a player who is offline.

**Lever.** Information can be traded (section 2.9), but a traded contact is only as good as the seller's own reports, and the buyer still needs their own second report before the server treats a contact as confirmed for them. Proposed default: a bought report counts as one report, not as a track.

### 2.8 Griefing players who are offline

**What it is.** Hour ticks and real lives mean every player is away for many ticks. A raider who strikes only in those hours turns absence into a loss the owner cannot answer.

**Encourage.** Standing orders, a watch that keeps classifying, and a return report the owner can read.

**Dampen.** Unlimited undeclared harassment against a player who has been away for days.

**Lever.** `CONCEPT.md` already proposes automatic classification while offline, and a cap on undeclared harassment. `INT_FUTURES.md` proposes 1 undeclared incident per 24 ticks against a player absent more than 24 ticks. Those numbers stay proposals. Declared war is a separate case: a declaration is public, and the absent player chose to be in a war. See section 3.6.

### 2.9 Information as a tradable good

**What it is.** A contact, a fist, a decrypted fragment, or a warning has value to a neighbour who cannot hear that lane. Players will sell, swap, and fake such goods. When the buyer cannot check quality, bad information drives out good. Akerlof's account of markets with hidden quality is the root ([Nobel Prize, 2001](https://www.nobelprize.org/prizes/economic-sciences/2001/press-release/); [Akerlof essay](https://www.nobelprize.org/prizes/economic-sciences/2001/akerlof/article/)).

**Encourage.** Trade in warnings and in public notices, so listening has a use beyond one's own wars.

**Dampen.** A market in which a buyer can purchase another player's hidden view, and a market flooded with forged contacts.

**Lever.** The server never sells a hidden fleet. A traded report arrives marked with its source and its confidence. It does not enter the buyer's plot as a confirmed contact until the buyer's own listeners agree. A forged report that fails that check becomes an incident against the seller, once attribution rises.

### 2.10 Other phenomena a crowd will grow

**Reputation cascades.** One Confirmed incident changes how a whole neighbourhood reads that player. Encourage a ledger that records kept and broken words. Dampen a cascade started by a false flag. Lever: public naming waits on Probable or Confirmed.

**Prepopulation habit shock.** A bot seat has a fist and a route habit. A human who takes the seat changes both. Neighbours will read the change. Encourage the reading as intelligence. Dampen a rule that reveals "this seat is now human" on another player's client. Lever: the habit change is a cue the rules emit; the hidden seat state stays hidden (`INT_FUTURES.md` section 2.22).

**Black-hole tourism.** Players will park watches and ambushes on the four holes because cover is scarce and famous. Encourage the holes as terrain. Dampen a hole that becomes a safe harbour no search can touch. Lever: a hole blocks line of sight; a listener on the far side, or a wing that must eventually leave, reopens the hunt. Whether holes also lens a contact is still open (`CONCEPT.md`).

**Tick sniping.** Players will learn the hour boundary and issue orders in the last minutes, hoping to move after a rival has already committed. Section 3 answers this with a closed order window and a published resolution order. Dampen any rule that rewards being awake at the exact second the tick turns.

---

## 3. Interruption

A tick is one real hour in release. Players are not all present for that hour. An action — an order in flight, a build, a dig, a decryption pass, a transport circuit, a siege — takes one or more ticks. Interruption is how another player cuts across that action before it finishes, in order to attack, to defend, or to dissimulate.

### 3.1 Precedents

**The OODA loop.** Boyd described combat as a cycle of observe, orient, decide, and act. The side that completes the cycle faster, or that spoils the other's cycle, leaves the other reacting to a picture that is already old ([Boyd, *Patterns of Conflict*, 1986](https://www.coljohnboyd.com/static/documents/1986-12__Boyd_John_R__Patterns_of_Conflict__PDF.pdf)). In Y10K the cycle is stretched across ticks. Interruption is getting inside the other player's cycle: acting while their order is still in flight.

**Interception.** A convoy escort that hears a shadowing boat on HF/DF can turn toward the bearing and drive the boat off before the attack lands. Two sets can fix the boat by crossed bearings ([Canada.ca, Battle of the Atlantic](https://www.canada.ca/en/navy/services/history/naval-service-1910-2010/battle-atlantic-1939-1945.html)). Interception is a defence that happens while the attacker's move is still underway.

**Ambush.** An ambush is an attack from a concealed position against a moving or temporarily halted enemy, using surprise ([FM 3-90, 2023](https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN38160-FM_3-90-000-WEB-1.pdf)). The ambusher interrupts a march. The marcher who expected an empty lane loses the hour.

**Convoy defence.** Merchant ships were grouped with escorts because there were not enough warships to guard each ship alone, and a convoy was harder to find and harder to attack ([Imperial War Museums](https://www.iwm.org.uk/history/second-world-war/battle-of-the-atlantic/the-convoys-that-helped-save-britain)). Defence of a circuit is the same idea: the escort's job is to interrupt the raid, not to chase every contact.

**Pearl Harbor's late warning.** Detection and warning failed in more than one way. At Opana, a real radar contact was dismissed as expected bombers ([National Park Service](https://www.nps.gov/valr/learn/historyculture/opana-mobile-radar-site.htm)). Separately, the congressional investigation found that a warning dispatch left Washington on the morning of 7 December and was not delivered to the Hawaiian commanders until after the attack had begun ([Joint Committee findings](https://ibiblio.org/pha/pha/narrative/35.html)). A warning that arrives after the tick has resolved is not a warning. Y10K must say, in the return report, what was known and when.

**Jutland's signalling.** At Jutland, orders and sighting reports moved by flag, searchlight, and wireless. A flag signal that could not be read at distance left a squadron on the old course. Wireless could be intercepted, and caution about signals limited its use. Jellicoe received late and conflicting reports of the enemy fleet ([Jutland 1916, signalling](https://www.jutland1916.com/tactics-and-technologies-4/signaling/); [Jutland 1916, battlefield intelligence](https://www.jutland1916.com/tactics-and-technologies-4/british-battlefield-intelligence/)). An order that does not arrive, or that arrives as a rumour, does not interrupt anything. The interrupted player must be told what their own side actually received.

### 3.2 What "in progress" means

An action is in progress from the tick it is accepted until the tick it completes.

| Action | Starts | Completes | What an interrupter can do |
| :--- | :--- | :--- | :--- |
| **Order in flight** | The tick the move, patrol, or waypoint is accepted | The tick the wing arrives | Intercept, ambush, shadow, or force the wing to scatter |
| **Build** | The tick the work is begun | The tick the work stands | Raid the world, cut the power, or harass the builders. A finished Array is a different target from a half-built one |
| **Dig** | The tick the dig starts | The tick the find is rolled | Contest the used world, or arrive first |
| **Decryption pass** | The tick the pass starts | Two ticks later | Jam the Array, spoil the catch, or act on the letter before the reader finishes. The reader may also stop the pass |
| **Transport circuit** | Continuous, once laid | Never, until the route is cut | Raid an arrival, shadow the circuit, or cut the route |
| **Siege** | The tick bombardment or the landing begins | The tick the wall falls and a hull lands, or the tick the attacker withdraws | Relieve the world, counterattack, or break the besieger's supply |

A decryption pass is binding at 2 ticks. Nothing in this file shortens that wait.

### 3.3 Order resolution within a tick

**Proposed default.** The hour is one tick. Orders accepted during the open hour are sealed when the tick closes. The server then resolves the tick in a fixed order, the same for every player:

1. **Standing orders fire** if their trigger is already true from the previous tick: overwatch, intercept-on-contact, scatter, go dark, decoy launch.
2. **Movement.** Wings in flight advance. Arrivals land.
3. **Listening.** Arrays, buoys, and ears file reports. Two agreeing reports form or extend a contact.
4. **Interruption.** Ambushes, intercepts, raids, and relief fights resolve against wings and worlds that are now in contact.
5. **Slow work advances.** Builds, digs, sieges, and decryption passes count their tick.
6. **Logs.** Incidents, missed arrivals, and the return report are written.
7. **Views.** Each player receives only their own view.

A player who is online during the hour may still change an order that has not yet been sealed. Once the tick closes, that hour's orders are in flight. The next chance to answer is the next hour, unless a standing order answers for them.

This order is a proposal. The owner may move listening before movement, if a contact should be able to divert a wing in the same tick. The fairness point is that the order is published and the same for everyone.

### 3.4 Reaction windows and standing orders

A reaction window is the time a player has to answer what they have just learned.

**Proposed default.**

- A single unconfirmed report opens no automatic fight. The player may set a standing order to watch, not to fire.
- A contact formed from two agreeing reports opens a reaction window of **1 tick**. During that next hour the player may divert, intercept, go dark, or launch a decoy.
- A player who is away does not lose the window. Their standing orders use it.

Standing orders, proposed:

| Standing order | Trigger | What it does | What it leaks |
| :--- | :--- | :--- | :--- |
| **Overwatch** | A contact enters a named lane | Hold position and keep listening. Do not chase | Little, if the wing stays cold |
| **Intercept on contact** | A confirmed hostile or undeclared intruder on a named lane | Move to the contact's estimated position | Drive loudness on the intercept burn |
| **Scatter** | The wing is fired upon, or a siege begins on its world | Break formation and leave on preset headings | Several drive echoes instead of one |
| **Go dark** | A contact is classified as a listener, or the wing is detected | Beacon off, cold running | A re-light later; a possible flicker |
| **Decoy launch** | The wing is detected, or a raid is inbound | Drop decoys and continue on the real heading, or reverse | Decoy kinematics, after a delay |

Standing orders are how an absent player still plays. They are also how a present player commits, in Schelling's sense: a wing that will intercept if fired upon has made the reply less of a free choice.

### 3.5 What the interrupted player sees, and when

The interrupted player sees only their own view, and only when that view is allowed to update.

- **During the open hour,** an online player sees their own orders, their own worlds, and contacts their listeners have already earned. They do not see the interrupter's hidden wing.
- **When the tick resolves,** the return report says what changed: the wing was intercepted, the build was hit, the pass was spoiled, the circuit missed an arrival, the siege was relieved. Each line carries the tick and, if a contact exists, the attribution level so far.
- **If the player was away,** the same report waits. Nothing is hidden from them that their own listeners and worlds recorded. Nothing is shown that they did not earn.
- **A late warning** is marked late. If a contact formed on tick 40 and the intercept resolved on tick 41, the report says both ticks. The Pearl Harbor lesson is that a warning delivered after the blow is a different fact from a warning that never existed.

The interrupter does not get a notice that names the victim's standing orders. They see the result their own side can observe: a fight, a scatter of drive echoes, a decoy cloud.

### 3.6 Fairness for players who are offline

**Proposed default.**

- Arrays keep hearing. Crews keep filtering, classifying, and finishing passes already started.
- Standing orders keep the reaction window.
- Undeclared harassment against a player who has been absent more than 24 ticks is capped. The cap proposed in `INT_FUTURES.md` is 1 undeclared incident per 24 ticks. This file keeps that number as a proposal.
- Declared war is not capped by the offline rule. A declaration is public and lasts. The absent player's standing orders and posted defences still fight.
- A player who returns can read the report before they are asked to issue a new order. The next tick does not resolve until the hour has passed, so a returning player has the open hour to answer.
- Hidden information still never reaches another player's client.

The README already lists offline protection as an open question. This section proposes a model. It does not close the question.

### 3.7 Three kinds of interruption

**Attacking interruption.** The interrupter cuts an action in order to harm it: ambush a wing in flight, raid a build, spoil a pass, strike a circuit arrival, or hit a siege train. Precedent: ambush, and the U-boat attack on a convoy.

**Defending interruption.** The interrupter cuts an action in order to stop a harm: intercept a raider, relieve a siege, escort a circuit, or go dark when a hunter appears. Precedent: convoy escort, and HF/DF-directed sweeps.

**Dissimulating interruption.** The interrupter cuts an action in order to spoil the other player's picture: launch decoys as a scout arrives, go dark when a pass starts, swap a beacon when a listener crosses a bearing, or flood false traffic while a rival is classifying. Precedent: radio deception before Pearl Harbor, and Fortitude. The aim is a wrong decision, not a wrecked hull.

A single tick can hold all three. A defender can go dark, launch decoys, and intercept, if the standing orders and the wings allow it. Blotto still applies: the wings spent on the dissimulation are not also sitting on the siege.

---

## 4. Maneuver catalog

Maneuvers are the plays. Each one is an attack, a defence, or a dissimulation, and many can serve more than one of those jobs. Prerequisites, tick costs, and tells are **proposed defaults**. Historical notes point at real practice. They do not claim that a star-field wing is a submarine.

### 4.1 Summary

| Maneuver | Kind | Prerequisites | Tick cost | Main tell | Main counter |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Feint | Attack, dissimulation | A wing that can threaten a second place | 1 to commit, 1 to break off | The threatened place sees a real approach | Hold a reserve; do not strip the true front |
| Demonstration | Dissimulation | A visible wing or false traffic | 1 | A show that never closes | Wait for contact; do not move the reserve on a show alone |
| Ghost fleet | Dissimulation | False Beacon, decoys, false traffic | 2 to stage | Accents and kinematics disagree | Two independent listeners; a scout |
| Beacon swap | Dissimulation | False Beacon | 0 to set, leaks over time | Accent does not match the code | Ladder level 4 and above |
| Seam run | Dissimulation, attack | Seam Plotter, or a charted seam | Travel time | A faint contact on the edge of two envelopes | Overlap the envelopes; buoy the seam |
| Shadow a circuit | Attack, dissimulation | Shadow Drive | Travel time | One arrival too many | Arrival count; escort |
| Black-hole ambush | Attack | A hole on the lane, a cold wing | Wait until the prey enters | A drive echo as the ambusher lights | Scout the far side; do not fly the hole lane dark and alone |
| Decoy screen | Defence, dissimulation | Window Dispenser | 0 to drop, 2 of decoy life | Short-lived plots with odd motion | Classify; ignore plots that fail kinematics |
| Bait and bleed | Attack | A tempting circuit or beacon | Several ticks | The bait is cheaper than the force it draws | Refuse the bait; strike the baiter |
| Radio deception | Dissimulation | Ability to send traffic | 1 | Traffic that no arrival matches | Bookkeeping of expected arrivals |
| Header mask | Dissimulation | Linguistics seal | 0, plus seal cost | Collective or empty headers | Traffic volume and bearings, not names |
| Crew turning | Attack, dissimulation | Access to a listener, or a taken Array world | Several ticks | A crew whose reads suddenly serve another | Counter-Spying; reseal; replace the crew |
| Counter-battery on a listener | Attack | A located Array, a strike wing | Travel time | The Array goes quiet | Move the Array; keep a second listener |
| Ferret | Attack, search | Ferret Probe | 1 | The probe itself is heard | Stay silent; do not answer the probe |
| Go dark | Defence, dissimulation | Cold Plug or beacon off | 0 to set | A missing beacon; a drive echo may remain | Drive-echo watch; roll-call |
| Scatter | Defence | A wing with more than one hull, or several wings | 0 to 1 | Several echoes leaving one place | Pick the real hull by accent |
| Intercept | Defence, attack | A track, a wing that can reach it | Travel time | The intercept burn | Turn away; decoy the track |
| Escort | Defence | A war wing posted to a circuit | Continuous | The escort's own emissions | Avoid the escorted arrival; raid the unescorted one |
| Spoiling strike | Attack | A track on a force that is forming | Travel time | The strike arrives before the enemy is ready | Disperse the forming force; finish sooner |
| Raid | Attack | A wing that can hit and leave | Travel plus 1 | A short fight, then withdrawal | Standing intercept; local guns |
| Counterattack | Defence | A reserve, a siege or raid underway | 1 | The reserve lights its drives | Keep a screen; do not spend the whole force on the first blow |
| Relay ambush | Attack | Two wings, one as bait | Several ticks | The bait retreats toward a quiet lane | Do not chase past the second report |
| Cover story | Dissimulation | A second source the rival can see | 1 | A reaction that is a little too neat | Ask what open source explains the move |
| Roll-call trap | Defence, search | Roll-Call Beacon | Continuous | A missed reply | Answer on time; or accept the incident |
| Current drift | Dissimulation | Drift Sail, a charted current | Slow travel | A contact moving with the field and no drive | Close the range; mass still shows |
| Glare hide | Dissimulation | A star or hole between wing and listener | Travel | Weaker drive and thermal | Listen from another angle |
| Handshake choke | Dissimulation | Handshake Choke | 0 | A seen arrival with no handshake | Treat the missing handshake as an incident |
| Jam the pass | Attack | A scrambler or a Linguistics hack | 1 | Scrambled or spoiled traffic | Counter-Spying; a second Array |
| Planted find | Dissimulation | A dig site or a wreck | Dig time | A find that teaches the wrong lesson | A second dig; provenance |
| Kingmaker escort | Defence, diplomacy | A pact or a quiet understanding | Travel | A third player's wing on the lane | Read the third player as a party to the fight |

### 4.2 Entries

**Feint.** Prerequisites: a wing that can threaten a place the rival cares about, and a second place that is the real aim. Tick cost: 1 tick to commit the feint, 1 tick to break off. Proposed. Tells: the threatened world sees a real approach, and listeners hear the drives. Counters: keep a reserve; do not move the whole defence to the feint. Precedent: a feint makes contact solely to deceive the adversary about the place or the time of the real attack ([FM 3-90](https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN38160-FM_3-90-000-WEB-1.pdf)).

**Demonstration.** Prerequisites: a wing, or false traffic, that can be seen. Tick cost: 1. Tells: a show of force that does not close. Counters: do not shift the reserve on a demonstration alone. Precedent: a demonstration is a show of force where no decision is sought and contact is not intended (same manual).

**Ghost fleet.** Prerequisites: False Beacon, decoys, and false traffic that agree with one another. Tick cost: 2 to stage. Proposed. Tells: accents disagree with codes; decoys fail kinematics; traffic names arrivals that never land. Counters: two agreeing reports from independent listeners, then a scout. Precedent: Fortitude and the Ghost Army built a false force from traffic, dummies, and agents (`CODEX.md` entries 20 and 21).

**Beacon swap.** Prerequisites: False Beacon. Tick cost: none to set. Tells: at ladder level 4 and above, the accent does not match the stolen code. Counters: read the accent; do not trust a beacon alone. Precedent: identity is a cooperative reply, and a reply can be spoofed (`CODEX.md` entry 05).

**Seam run.** Prerequisites: a charted edge between two listening envelopes, helped by a Seam Plotter. Tick cost: the travel time of the lane. Tells: a faint contact that neither Array hears well. Counters: overlap the envelopes, or plant an Echo Buoy on the seam. Precedent: coverage has edges; Chain Home could not see everything (`CODEX.md` entry 01).

**Shadow a circuit.** Prerequisites: Shadow Drive, and a circuit or dynasty route to match. Tick cost: travel time. Tells: one arrival too many on the circuit books. Counters: count arrivals; escort the circuit. Precedent: blending into traffic, and the extra arrival already listed in the anomaly catalog (`CONCEPT.md`).

**Black-hole ambush.** Prerequisites: a black hole on the prey's lane, and a wing that can wait cold behind the disk. Tick cost: the wait, then 1 tick to light and strike. Tells: the ambusher's drive echo when it lights; a lensed double contact if lensing is accepted. Counters: do not fly the hole lane alone and dark; post a listener on the far side. Precedent: ambush from concealment against a moving enemy ([FM 3-90](https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN38160-FM_3-90-000-WEB-1.pdf)). Whether holes only hide, or also lens, is still open.

**Decoy screen.** Prerequisites: Window Dispenser. Tick cost: none to drop; decoys last 2 ticks. Proposed. Tells: plots that do not move like hulls. Counters: classify; do not chase. Precedent: Window, and the foil fleet that had to imitate slow ships (`CODEX.md` entries 09 and 10).

**Bait and bleed.** Prerequisites: something the rival wants to chase — a weak circuit, a flickering beacon, a lone transport. Tick cost: several ticks of showing the bait. Tells: the bait is cheaper than the force that answers it. Counters: refuse the chase; look for the wing that is waiting. Precedent: Wild Weasel baited radars into transmitting and then struck them (`CODEX.md` entry 30). The Y10K form baits a fleet into a lane, then bleeds it.

**Radio deception.** Prerequisites: the ability to send traffic. Tick cost: 1. Tells: traffic with no matching arrival, or carriers that are not where the traffic places them. Counters: arrival books and bearings. Precedent: Japanese radio deception before Pearl Harbor placed forces where they were not (`CONCEPT.md` section 2.8).

**Header mask.** Prerequisites: a Linguistics seal high enough to bury the addressee. Tick cost: none beyond the seal. Tells: headers that name everyone and no one. Counters: count volume and take bearings; do not rely on FROM and TO. Precedent: collective call signs in November 1941 (`CODEX.md` entry 13).

**Crew turning.** Prerequisites: a way to reach a listener, or an Array world that has fallen. Tick cost: several ticks. Proposed. Tells: a crew whose later reads serve another player; an incident of compromise. Counters: Counter-Spying, reseal, replace the crew. Precedent: a captured or turned signals crew leaks what the station could read (`INT_FUTURES.md` section 3.10; `CODEX.md` entry 53).

**Counter-battery on a listener.** Prerequisites: a located Array, and a wing that can reach it. Tick cost: travel time. Tells: the strike wing's drives; then the Array goes quiet. Counters: a second listener; move the Array; do not let one station be the only watch. Precedent: Bruneval seized a radar to learn it (`CODEX.md` entry 11). The strike itself is a raid on the sensor.

**Ferret.** Prerequisites: Ferret Probe. Tick cost: 1. Tells: the probe is heard. Counters: do not answer; stay silent. Precedent: ferret aircraft learned defences by listening to what those defences emitted (`CODEX.md` entry 25).

**Go dark.** Prerequisites: beacon off, Cold Plug, or both. Tick cost: none to set. Tells: a missing beacon; a drive echo may still locate the wing; a re-light later. Counters: watch drive echoes; keep the roll-call. Precedent: radio silence, and a transponder switched off (`CONCEPT.md`).

**Scatter.** Prerequisites: a wing that can split, or several wings in one place. Tick cost: 0 to 1. Tells: several drive echoes leaving one point. Counters: read accents and follow the hull that matters. Precedent: dispersal under attack, so one blow does not take the whole force. **Speculative** as a named Y10K order; the standing order in section 3.4 is the proposal.

**Intercept.** Prerequisites: a track, and a wing that can reach the estimated position. Tick cost: travel time. Tells: the intercept burn. Counters: break the track; decoy it. Precedent: escorts turned toward an HF/DF bearing ([Canada.ca](https://www.canada.ca/en/navy/services/history/naval-service-1910-2010/battle-atlantic-1939-1945.html)).

**Escort.** Prerequisites: a war wing posted to a circuit. Tick cost: continuous. Tells: the escort's emissions. Counters: raid the unescorted arrival. Precedent: convoys with escorts ([Imperial War Museums](https://www.iwm.org.uk/history/second-world-war/battle-of-the-atlantic/the-convoys-that-helped-save-britain)).

**Spoiling strike.** Prerequisites: a track on a force that is still forming. Tick cost: travel time. Tells: the strike lands before the enemy is ready. Counters: disperse; finish the preparation sooner. Precedent: a spoiling attack disrupts an enemy who is preparing to attack, and does not aim to seize the ground ([FM 3-90](https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN38160-FM_3-90-000-WEB-1.pdf)).

**Raid.** Prerequisites: a wing that can hit and leave. Tick cost: travel, plus 1 tick on the target. Proposed. Tells: a short fight and a withdrawal. Counters: standing intercept; ground guns. Precedent: a raid seizes or strikes for a limited purpose and withdraws (same manual).

**Counterattack.** Prerequisites: a reserve, and an attack already underway. Tick cost: 1. Tells: the reserve's drives. Counters: keep a screen; do not assume the first blow was the whole defence. Precedent: a counterattack is a defending force striking an attacker to deny the attacker's aim ([FM 3-90](https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN38160-FM_3-90-000-WEB-1.pdf)).

**Relay ambush.** Prerequisites: two wings, one of them willing to be seen. Tick cost: several ticks. Tells: the bait breaks off toward a quiet lane. Counters: stop the chase at the second report; do not follow into cover. Precedent: a retreat that draws pursuit onto a prepared force. **Speculative** as a named combination of feint and ambush.

**Cover story.** Prerequisites: a second source the rival could have seen — a scout, a public notice, a contact anyone could have heard. Tick cost: 1. Tells: a reaction that matches a secret letter more closely than any open source can explain. Counters: watch for the too-neat move. Precedent: Ultra was not acted on without cover ([Secret Messengers](https://media.defense.gov/2025/Jul/25/2003761271/-1/-1/0/SECRET_MESSENGERS.PDF); `CODEX.md` entry 51). Whether a too-precise reaction should risk the source is still open.

**Roll-call trap.** Prerequisites: Roll-Call Beacon. Tick cost: continuous. Tells: a missed reply. Counters: answer on time. Precedent: a missed check-in is evidence (`CODEX.md` entry 36).

**Current drift.** Prerequisites: Drift Sail, and a charted current. Tick cost: slow travel. Tells: motion with the field and little drive. Counters: close the range. Precedent: riding a current is a stealth lane proposed in `INT_FUTURES.md`. The stellar-stream root is cited there.

**Glare hide.** Prerequisites: a star or a hole between the wing and the listener, helped by Glare Screen. Tick cost: travel to the covered line. Tells: weaker drive and thermal from that angle only. Counters: listen from another angle. Precedent: stealth trades angles; it does not erase the wing (`CONCEPT.md`).

**Handshake choke.** Prerequisites: Handshake Choke. Tick cost: none. Tells: an arrival that was seen and did not handshake. Counters: log the missing handshake. Precedent: avoiding a log-on, as in the MH370 lesson already in the codex.

**Jam the pass.** Prerequisites: a scrambler, or a Linguistics hack against a pass in progress. Tick cost: 1. Tells: scrambled or spoiled traffic; an incident. Counters: Counter-Spying; another Array. Precedent: jamming corrupts the signal (`CODEX.md` entry 06). The named hacks remain an open follow-up.

**Planted find.** Prerequisites: a used world, a wreck, or a dig. Tick cost: the dig. Tells: a find that teaches the wrong lesson. Counters: a second dig; do not trust a single planted paper. Precedent: Mincemeat planted false papers on a real body. The National Archives holds the plan file ([CAB 154/67](https://discovery.nationalarchives.gov.uk/details/r/C385335)). `CODEX.md` entry 22 already carries the stealth-doc account.

**Kingmaker escort.** Prerequisites: a pact, or a quiet understanding, and a wing that can reach the fight. Tick cost: travel. Tells: a third player's wing on the lane. Counters: treat the third player as a party, and read their dynasty and their ledger. Precedent: a third party whose arrival changes who wins. **Speculative** as a named Y10K maneuver; the phenomenon is section 2.7.

---

## 5. Proposed mechanics and build briefs

These briefs continue after B7. They are for a coding agent. They change no code in this pull request. Numbers are proposed defaults and belong in one constants object. GitHub `main` remains the only source of truth. Branch, open a pull request, and do not merge.

Dependency: B8 needs the order and tick loop. B9 needs B8. B10 needs B3 and B8. B11 needs B5 and B8. B12 needs B4, B8, and the crew rules in `INT_FUTURES.md`. None of these briefs should land hidden fleets on a client.

### B8. Seal orders and resolve a tick in a published order

**Goal:** An order accepted during the open hour stays in flight until the tick closes. The server then resolves standing orders, movement, listening, interruption, slow work, logs, and views, in that order.

**Outcome:** Two players who issue orders in the same hour see the same resolution order. A late order does not jump the queue.

**Data:** `Order` with `acceptedTick`, `sealed` flag. `TickPhase` listing the seven steps in section 3.3. A return report per player.

**Acceptance:** an order issued after seal waits for the next tick; the seven steps run in order; each player receives only their own report; the same inputs give the same result.

**Do not:** add maneuvers yet; show foreign hidden wings.

### B9. Add standing orders and a one-tick reaction window

**Goal:** A player can leave overwatch, intercept-on-contact, scatter, go dark, and decoy launch. A contact from two agreeing reports opens a reaction window of 1 tick. Standing orders may use that window while the player is away.

**Outcome:** An absent player still answers a confirmed contact. An unconfirmed single report does not launch an intercept.

**Data:** `StandingOrder` with trigger, action, and lane. `ReactionWindow` with `opensTick` and `closesTick`.

**Acceptance:** one report does not fire intercept-on-contact; two agreeing reports open the window; a standing order fires inside the window with no player present; the return report names the standing order that fired.

**Do not:** let a standing order see a hidden fleet the player's listeners have not contacted.

### B10. Record interruption of actions in progress

**Goal:** An order in flight, a build, a dig, a decryption pass, a circuit, and a siege can be interrupted. The victim's report says what was cut, on which tick, and what the victim's own listeners recorded.

**Outcome:** A returning player can read the interruption before issuing a new order.

**Data:** `Interruption` with `kind` (`attack`, `defence`, `dissimulation`), `targetAction`, `tick`, `reportLines`.

**Acceptance:** each of the six action kinds can be interrupted in a test; a decryption pass still takes 2 ticks if it is not spoiled; a spoiled pass does not reveal text; the victim sees the report and the interrupter does not see the victim's standing orders.

**Do not:** shorten the 2-tick pass; apply diplomatic consequences.

### B11. Cap undeclared harassment against an absent player

**Goal:** While a player has been absent more than 24 ticks, undeclared harassment against that player is capped at 1 incident per 24 ticks. Declared war is not capped by this rule. The numbers are proposed defaults.

**Outcome:** An offline player is not a free target for unlimited undeclared raids.

**Data:** `Absence` with `lastSeenTick`. `HarassmentCap` constants.

**Acceptance:** a second undeclared incident inside the cap window is refused; a declared-war attack is not refused by this cap; the absent player's Arrays still file reports.

**Do not:** pause the galaxy for an absent player; reveal that a player is offline on another player's client beyond what the rules deliberately show. Whether absence is visible at all is an open question.

### B12. Add the first maneuver orders

**Goal:** A player can order feint, go dark, scatter, intercept, escort, decoy launch, and shadow. Each order checks its prerequisite and writes its tell into the emission and incident systems already specified in B1–B5.

**Outcome:** The seven orders change the match. A feint can be broken off. A shadow can add an arrival. A decoy can be classified.

**Data:** maneuver id, prerequisite check, tick cost, tell. Constants for costs.

**Acceptance:** each order is refused when its prerequisite is missing; a shadow adds an extra arrival; a decoy fails kinematics after its lifetime; go dark drops the beacon and can still leave a drive echo; no foreign client receives the order itself.

**Do not:** implement the whole catalog in one pull request; decide the open questions in section 7.

Later briefs, not specified here, can add ghost fleet, beacon swap, crew turning, and the information trade, after B12 and after the diplomatic desks exist.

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

An inspector cannot watch every hour. An inspectee who knows the timetable cheats in the unwatched hour. The stable inspection is irregular, and frequent enough that cheating is a poor bet. A treaty without inspection is a promise. A treaty with a predictable inspection is a promise with a hole in it.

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

Observation, orientation, decision, and action form a cycle. The side that finishes the cycle sooner acts on a picture the other side has not yet replaced. Spoiling the other's observation, or acting while the other's order is still in flight, is the same advantage stretched across ticks. An hour is long enough to decide. It is not long enough to assume the rival stood still.

- **Era:** 1986 briefing
- **Source:** https://www.coljohnboyd.com/static/documents/1986-12__Boyd_John_R__Patterns_of_Conflict__PDF.pdf
- **Unlocks / explains:** Interruption and standing orders. Unlocked when one of the player's actions is interrupted, or when a standing order first fires.

### 62. The Warning That Arrived Late

A warning can exist and still fail. On 7 December 1941 a dispatch was sent from Washington and was not delivered to the Hawaiian commanders until after the attack had begun. A separate failure, at Opana, dismissed a real contact as an expected flight. The two failures are different. One is a picture misread. The other is a true warning that arrived after the blow. A return report must say what was known, and on which tick it was known.

- **Era:** 1941, investigated afterward
- **Source:** https://ibiblio.org/pha/pha/narrative/35.html
- **Unlocks / explains:** Tick timing of warnings and return reports. Unlocked when a contact or a warning is logged on an earlier tick than the harm it foretold.

### 63. The Signal That Did Not Carry

At Jutland, fleets depended on flags, lights, and wireless. A flag that could not be read at distance left a squadron on the old course. Wireless could be heard by the enemy, and caution limited its use. Sighting reports arrived late, wrong, or not at all. An order that does not reach the wing does not change the wing. A report that does not reach the commander does not change the decision.

- **Era:** 1916
- **Source:** https://www.jutland1916.com/tactics-and-technologies-4/signaling/
- **Unlocks / explains:** Orders in flight, and the difference between sending and receiving. Unlocked when a wing fails to receive a change of order, or when a sighting report arrives late.

### 64. The Concealed Attack

An ambush strikes from a concealed position against an enemy who is moving or briefly halted. Surprise is the weapon. The ambush force does not usually stay to hold the ground. A black hole, a seam, or a quiet lane is the concealment. A wing in flight is the moving enemy. The marcher who expected an empty hour loses that hour.

- **Era:** Doctrine, 2023 manual
- **Source:** https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN38160-FM_3-90-000-WEB-1.pdf
- **Unlocks / explains:** Ambush and black-hole ambush. Unlocked when one of the player's wings is ambushed, or when the player first posts an ambush.

### 65. The Staged Incident

On the evening of 31 August 1939 the radio station at Gleiwitz was seized and a broadcast was staged to look like a Polish attack. The next day Germany invaded Poland. After the war, a sworn affidavit described the staging. A false flag is an incident dressed as another player's work. It succeeds only while the dress holds. Accent, habit, and a second report are how the dress fails.

- **Era:** 1939
- **Source:** https://nuremberg.law.harvard.edu/documents/1202-affidavit-concerning-the-staging?mode=text&q=trial%3Aimt%2Btype%3A%22document%22
- **Unlocks / explains:** False flags and the danger of answering a Suspected incident as if it were Confirmed. Unlocked when an incident's attribution later changes, or when a spoofed code is classified.

---

## 6. Conflicts to flag

1. **Listening Array split.** Settled on 31 December 2026. This file follows that ruling. Older texts still disagree with each other. Builders follow the ruling.
2. **Concept README orders.** The Concept README still lists File and Pack. The launch roadmap removes them and uses Passive, Normal, and Aggressive. This file follows the roadmap.
3. **Clock wording.** `main`'s README says 1 tick = 1 second in production (development). The binding decision for this work is 1 tick = 1 real hour in release and 1 second in development. This file follows the binding decision.
4. **Decoys, lensing, Ultra, offline caps.** Still open in `CONCEPT.md` and `INT_FUTURES.md`. This file proposes defaults and leaves the decisions open.
5. **Named hacks.** The war rule allows Linguistics hacking. The hacks are still unnamed. Jam the pass uses the rule without inventing the names.
6. **Local simulation.** `main` runs in the browser. Interruption, hidden contacts, and per-player reports require the server. Until then, these briefs are design.
7. **Information trade.** Selling a contact can conflict with server-side fog if the sale copies a hidden view. The lever in section 2.9 keeps the buyer's confirmation on the buyer's own listeners.

---

## 7. Open questions for the owner

1. **Tick order.** Should listening resolve before movement, so a contact can divert a wing in the same tick, or after movement, as section 3.3 proposes?
2. **Reaction window.** Is 1 tick the right window after two agreeing reports?
3. **Offline cap.** Is 1 undeclared incident per 24 ticks, after 24 ticks of absence, the right protection? Should declared war stay uncapped?
4. **Absence.** May other players see that a commander is away, or only that a wing did not answer?
5. **Standing orders.** Which of the five standing orders belong at launch: overwatch, intercept on contact, scatter, go dark, decoy launch?
6. **Decoys.** May players drop decoys, and should kinematics betray them after 2 ticks?
7. **False flags.** May a player stage an incident under another player's code, and should a public accusation wait until Probable or Confirmed?
8. **Information trade.** May players sell reports, if a bought report counts as only one report until the buyer's own listeners agree?
9. **Crew market.** May a listener defect for credits, or is crew loss only a consequence of a fallen Array world?
10. **Black holes.** Do the four holes only hide, or may a hole also set an ambush bonus beyond the blocked line of sight?
11. **Ultra rule.** Should a reaction that matches a freshly read letter more closely than any open source can explain raise a source-risk note?
12. **Catalog.** Which maneuvers belong at launch, and which wait until listening, diplomacy, and server views exist?

Nothing in this list is decided by this document.

// Built: EVE ship-tree classes. Racial hulls are skins of these types, not extra types. Colony is the one Y10K hull EVE does not have.

export type HullMark = "scout" | "fighter" | "bomber" | "frigate" | "colony";

export type HullSpec = {
  id: string;
  group: string;
  name: string;
  cost: number;
  mark: HullMark;
  line: string;
  scout: number;
  fighter: number;
  bomber: number;
  frigate: number;
  colony: number;
};

type Gun = { scout?: number; fighter?: number; bomber?: number; frigate?: number; colony?: number };

function hull(group: string, id: string, name: string, cost: number, mark: HullMark, line: string, gun: Gun = {}): HullSpec {
  return {
    id, group, name, cost, mark, line,
    scout: gun.scout ?? 0,
    fighter: gun.fighter ?? 0,
    bomber: gun.bomber ?? 0,
    frigate: gun.frigate ?? 0,
    colony: gun.colony ?? 0,
  };
}

export const HULLS: HullSpec[] = [
  hull("Frigate", "shuttle", "Shuttle", 80, "scout", "The pod taxi. It does not fight.", { scout: 1 }),
  hull("Frigate", "corvette", "Corvette", 150, "fighter", "The rookie hull. One light gun.", { fighter: 1 }),
  hull("Frigate", "frigate", "Frigate", 400, "fighter", "The standard gunboat.", { fighter: 1 }),
  hull("Frigate", "interceptor", "Interceptor", 650, "fighter", "A fast frigate. It catches, then it dies.", { fighter: 1 }),
  hull("Frigate", "assault", "Assault Frigate", 800, "fighter", "A frigate built to stay in the fight.", { fighter: 2 }),
  hull("Frigate", "covert", "Covert Ops", 700, "scout", "Eyes and a cloak. Almost no gun.", { scout: 1 }),
  hull("Frigate", "eaf", "Electronic Attack", 750, "scout", "Jams a fight. The hull is thin.", { scout: 1, fighter: 1 }),
  hull("Frigate", "logi-frigate", "Logistics Frigate", 700, "scout", "Keeps a small gang alive.", { scout: 1 }),
  hull("Frigate", "stealth-bomber", "Stealth Bomber", 900, "bomber", "One bomb run, then it leaves.", { bomber: 2 }),
  hull("Destroyer", "destroyer", "Destroyer", 900, "fighter", "Built to kill frigates.", { fighter: 3 }),
  hull("Destroyer", "interdictor", "Interdictor", 1400, "fighter", "Holds ships from leaving.", { fighter: 2 }),
  hull("Destroyer", "command-destroyer", "Command Destroyer", 1600, "fighter", "A destroyer with a fleet trick.", { fighter: 2 }),
  hull("Destroyer", "tactical", "Tactical Destroyer", 1800, "fighter", "One hull, three ways to fight.", { fighter: 3 }),
  hull("Cruiser", "cruiser", "Cruiser", 1600, "frigate", "The line ship. One takes a bare world.", { frigate: 2 }),
  hull("Cruiser", "hac", "Heavy Assault Cruiser", 2400, "frigate", "A cruiser that brawls.", { frigate: 2, fighter: 2 }),
  hull("Cruiser", "hictor", "Heavy Interdictor", 2600, "frigate", "Stops a fleet from warping off.", { frigate: 2 }),
  hull("Cruiser", "recon", "Recon", 2200, "scout", "Long eyes and a jam.", { scout: 1, fighter: 2 }),
  hull("Cruiser", "logi", "Logistics Cruiser", 2200, "scout", "Repairs the line.", { scout: 1 }),
  hull("Cruiser", "strategic", "Strategic Cruiser", 3200, "frigate", "One hull, many roles.", { frigate: 2, fighter: 1 }),
  hull("Battlecruiser", "battlecruiser", "Battlecruiser", 2800, "frigate", "Between a cruiser and a battleship.", { frigate: 3 }),
  hull("Battlecruiser", "command", "Command Ship", 3600, "frigate", "Boosts every ship near it.", { frigate: 3 }),
  hull("Battleship", "battleship", "Battleship", 5000, "frigate", "The heavy gun.", { frigate: 6 }),
  hull("Battleship", "marauder", "Marauder", 8000, "frigate", "A battleship built to siege.", { frigate: 6, bomber: 2 }),
  hull("Battleship", "blackops", "Black Ops", 9000, "bomber", "Jumps a bomb wing onto a world.", { frigate: 3, bomber: 4 }),
  hull("Capital", "carrier", "Carrier", 14000, "frigate", "Carries a wing of fighters.", { frigate: 6 }),
  hull("Capital", "dreadnought", "Dreadnought", 16000, "bomber", "A siege gun for a world.", { frigate: 4, bomber: 6 }),
  hull("Capital", "fax", "Force Auxiliary", 15000, "scout", "Capital repair. A small gun.", { frigate: 2 }),
  hull("Capital", "supercarrier", "Supercarrier", 28000, "frigate", "A carrier for a whole war.", { frigate: 12 }),
  hull("Capital", "titan", "Titan", 40000, "frigate", "The bridge and the gun.", { frigate: 20 }),
  hull("Industrial", "industrial", "Industrial", 500, "scout", "Hauls between your worlds. No gun.", { scout: 1 }),
  hull("Industrial", "transport", "Transport", 1200, "scout", "A hauler that can take a hit.", { scout: 1 }),
  hull("Industrial", "freighter", "Freighter", 6000, "scout", "Bulk cargo. No gun.", { scout: 1 }),
  hull("Industrial", "jump-freighter", "Jump Freighter", 12000, "scout", "A freighter that jumps.", { scout: 1 }),
  hull("Mining", "venture", "Mining Frigate", 350, "scout", "The small miner.", { scout: 1 }),
  hull("Mining", "barge", "Mining Barge", 2000, "scout", "Pulls a belt.", { scout: 1 }),
  hull("Mining", "exhumer", "Exhumer", 4000, "scout", "A barge that pulls harder.", { scout: 1 }),
  hull("Mining", "orca", "Orca", 8000, "scout", "Mining command.", { scout: 1, fighter: 1 }),
  hull("Mining", "rorqual", "Rorqual", 18000, "frigate", "Capital miner. It can fight.", { frigate: 3 }),
  hull("Colony", "colony", "Colony", 900, "colony", "Founds an empty world. EVE has no hull for this.", { colony: 1 }),
];

export const HULL_GROUPS = [...new Set(HULLS.map((row) => row.group))].map((name) => ({
  id: name.toLowerCase(),
  name: name.toUpperCase(),
  rows: HULLS.filter((row) => row.group === name),
}));

const byId = new Map(HULLS.map((row) => [row.id, row]));

export function hullById(id: string) {
  return byId.get(id) ?? null;
}

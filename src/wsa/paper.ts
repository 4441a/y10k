import { PLATES } from "@/wsa/blueprints";

export type Leaf = {
  id: string;
  title: string;
  sub?: string;
  detail?: string;
  children?: Leaf[];
  run?: () => void;
};

function rows(group: string, items: [string, string][]): Leaf[] {
  return items.map(([title, detail]) => ({ id: `${group}-${title}`, title, detail }));
}

function pillar(title: string, items: [string, string][]): Leaf {
  return { id: `sk-${title}`, title, sub: String(items.length), children: rows(title, items) };
}

const line = (name: string, fallback: string) => PLATES.find((plate) => plate.name === name)?.line ?? fallback;

export function catalog(): Leaf[] {
  const by = (group: Leaf["title"]) => PLATES.filter((plate) => plate.group === group);
  return [
    {
      id: "construction",
      title: "Construction",
      sub: "works",
      children: [
        { id: "on-world", title: "On the world", sub: "4", children: by("Building").map((plate) => ({ id: plate.id, title: plate.name, detail: plate.line })) },
        {
          id: "energy",
          title: "Energy",
          sub: "4",
          children: rows("en", [
            ["Power Plant", "Surface power. Adds 42 potency."],
            ["Subterranean Reactor", "Deep reactor. Adds 55 potency."],
            ["Orbital Satellite", "Space relay. Adds 12 potency."],
            ["Entropy Tap", "Draws fuel and energy from entropy. Needs Entropy Harvesting."],
          ]),
        },
        {
          id: "yards",
          title: "Yards",
          sub: "4",
          children: rows("yd", [
            ["Research Lab", "Produces research points."],
            ["Factory", "Industrial output and credit yield."],
            ["Shipyard", "Builds hulls on habitable or desert worlds."],
            ["Fleet Command Yard", "Marshals a fleet. Desert arid or desert tundra only."],
          ]),
        },
        {
          id: "stations",
          title: "Stations",
          sub: "4",
          children: rows("st", [
            ["Orbital Station", "Anchorage and sensors in space."],
            ["Atmospheric Collector", "Spice and gas from air."],
            ["Abyssal Platform", "Oil and minerals from water."],
            ["Storm Harvester", "Gas and a trace of spice from storms."],
          ]),
        },
        {
          id: "extractors",
          title: "Extractors",
          sub: "6",
          children: rows("ex", [
            ["Deep Core Extractor", "Metals and minerals from the crust."],
            ["Metal Extractor", "Surface metals."],
            ["Mineral Extractor", "Surface minerals."],
            ["Spice Extractor", "Surface spice."],
            ["Oil Extractor", "Surface oil."],
            ["Gas Extractor", "Surface gas."],
          ]),
        },
        {
          id: "holdings",
          title: "Holdings",
          sub: "5",
          children: rows("ho", [
            ["Bunker", "Stores and shelter."],
            ["Vault", "Holds the treasury."],
            ["Embassy", "Diplomatic bandwidth."],
            ["Listening Post", "Catches subspace traffic."],
            ["Trade Hub", "Opens a local market book."],
          ]),
        },
      ],
    },
    {
      id: "production",
      title: "Production",
      sub: "11 hulls",
      children: rows("hull", [
        ["Scout", line("Scout", "Fast sensor picket. Gas. Attack 2, defense 2.")],
        ["Colony Ship", line("Colony", "Founds a colony. Oil.")],
        ["Troop Carrier", "Moves ground forces. Oil."],
        ["Transporter", "Bulk cargo. Oil."],
        ["Fighter", line("Fighter", "Screen interceptor. Gas.")],
        ["Bomber", line("Bomber", "Strike craft. Gas.")],
        ["Frigate", line("Frigate", "Escort. Oil.")],
        ["Cruiser", "Line combatant. Oil."],
        ["Warship", "Heavy hull. Oil."],
        ["Battleship", "Capital ship. Oil."],
        ["Troops", "Planetary infantry. Credits only."],
      ]),
    },
    {
      id: "stars",
      title: "Stars",
      sub: "4 scales",
      children: by("Star").map((plate) => ({ id: plate.id, title: plate.name, detail: plate.line })),
    },
    {
      id: "kinds",
      title: "Planet kinds",
      sub: "10",
      children: by("Planet").map((plate) => ({ id: plate.id, title: plate.name, detail: plate.line })),
    },
    {
      id: "research",
      title: "Research",
      sub: "3 pillars",
      children: [
        pillar("Technical", [
          ["Construction", "Faster builds and extra slots."],
          ["Mining", "Extractor yield for metals and minerals."],
          ["Energy", "Power output and grid stability."],
          ["Propulsion", "Fleet speed and a lower ETA."],
          ["Fuel", "Range and cheaper jumps."],
          ["Production", "Shipyard throughput."],
          ["Deep Space Cartography", "Unlocks the galaxy map. Needs Sensors & Radar from Linguistics."],
          ["Entropy Detection & Measurement", "Shows a world's entropy index."],
          ["Entropy Harvesting", "Draws fuel from entropy. Enables the Entropy Tap."],
          ["Laser", "Beam damage."],
          ["Rockets", "Missile payloads."],
          ["Shield", "Screens that absorb fire."],
          ["Armour", "Hull plating."],
          ["Spying", "Covert scans of foreign worlds."],
          ["Counter-Spying", "Detects hostile probes."],
        ]),
        // Built: sensing stays in Linguistics. The nine lines carry the xenolinguistics reading order.
        pillar("Linguistics", [
          ["Sensors & Radar", "How far the Listening Array hears. A neighbor is charted when the signal has the shape of speech."],
          ["Signal Interception", "The Array catches more traffic inside that reach."],
          ["Signal Parsing", "Zipf's test. A few tokens are constant and most are rare. Star noise fails it."],
          ["Header Extraction", "Who, where, when. A sender who can transmit has a history. The body stays sealed."],
          ["Cipher Analysis", "The layer may be an engineered code, not a mother tongue."],
          ["Frequency Decryption", "The common tokens, by rank. Fragments start to look like words."],
          ["Xenolinguistics", "Map their words onto yours. You study the lexicon. You do not absorb it."],
          ["Semantic Reconstruction", "Their cuts of the world are not yours. Clauses, not a glossary."],
          ["Deep Cryptanalysis", "Plaintext. A mind that never speaks never arrives here."],
        ]),
        pillar("Diplomatic", [
          ["First Contact Protocols", "Opens a channel once a power is identified."],
          ["Diplomatic Etiquette", "Formal address."],
          ["Subtext & Intent Analysis", "Shows stance and hidden conditions."],
          ["Trade Treaties", "Structured trade pacts."],
          ["Non-Aggression Pacts", "Ceasefire terms."],
          ["Alliance Charter", "Found or join an alliance."],
          ["Cultural Fluency", "Full diplomatic register."],
        ]),
      ],
    },
    { id: "market", title: "Market", detail: "Trade hubs open a regional order book shared with the other empires." },
    { id: "alliance", title: "Alliance", detail: "An alliance charter binds worlds and fleets. It unlocks after a non-aggression pact." },
    { id: "diplomacy", title: "Diplomacy", detail: "First contact, etiquette, treaties, pacts, and the charter." },
    { id: "spying", title: "Spying", detail: "Covert scans, and counter-spying that spoils them." },
    { id: "messages", title: "Messages", detail: "Diplomatic mail. Linguistics recovers the words. Diplomacy recovers the intent." },
    { id: "reports", title: "Reports", detail: "Espionage and combat reports." },
    { id: "comms", title: "Comms", detail: "Signals caught by a listening post. Headers open before the body." },
    { id: "wallet", title: "Wallet", detail: "A local key vault. Each order is hashed and appended to the signed chain." },
    { id: "treasury", title: "Treasury", detail: "SKNS treasury. Skins: obsidian, solar, ghost." },
    { id: "lens", title: "STAT Lens", detail: "Telemetry over the match: potency, entropy, hulls, worlds." },
    { id: "notes", title: "Notes", detail: "A page for the commander's own notes." },
    { id: "options", title: "Options", detail: "Speed, theme, and the save of the match." },
    { id: "help", title: "Help", detail: "Hold a world. Build. Lay keels. Move a fleet. Take the next world, or bind it by pact." },
  ];
}

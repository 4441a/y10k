// B1 emission profiles and state. Numbers are proposed defaults.
// Sensing stays Technical. This file does not detect, chart, or listen.

export type EmissionChannel = "beacon" | "chatter" | "drive" | "thermal" | "handshake" | "ping";
export type EmissionProfile = Record<EmissionChannel, number>; // 0..100 strength units
export type HullKind =
  | "scout"
  | "colony"
  | "troopCarrier"
  | "transporter"
  | "fighter"
  | "bomber"
  | "frigate"
  | "cruiser"
  | "warship"
  | "battleship"
  | "troops";
export type ComponentId =
  | "beaconDamper"
  | "coldPlug"
  | "scrambler"
  | "shadowDrive"
  | "seamPlotter"
  | "driftSail"
  | "glareScreen"
  | "falseBeacon"
  | "windowDispenser"
  | "passiveEar"
  | "handshakeChoke"
  | "ferretProbe";
export type EmissionState = {
  beaconOn: boolean;
  emcon: boolean;
  scrambleLayers: number;
  spoofCode: string | null;
  shadowing: boolean;
  components: ComponentId[];
};

export const EMISSION_CHANNELS: EmissionChannel[] = ["beacon", "chatter", "drive", "thermal", "handshake", "ping"];

export const HULL_KINDS: HullKind[] = [
  "scout",
  "colony",
  "troopCarrier",
  "transporter",
  "fighter",
  "bomber",
  "frigate",
  "cruiser",
  "warship",
  "battleship",
  "troops",
];

// proposed default profiles: beacon, chatter, drive, thermal, handshake, ping
export const HULL_EMISSION: Record<HullKind, EmissionProfile> = {
  scout: { beacon: 20, chatter: 10, drive: 25, thermal: 20, handshake: 10, ping: 30 },
  colony: { beacon: 30, chatter: 20, drive: 45, thermal: 40, handshake: 20, ping: 10 },
  troopCarrier: { beacon: 30, chatter: 20, drive: 50, thermal: 45, handshake: 20, ping: 10 },
  transporter: { beacon: 30, chatter: 25, drive: 50, thermal: 45, handshake: 20, ping: 10 },
  fighter: { beacon: 20, chatter: 10, drive: 35, thermal: 30, handshake: 10, ping: 15 },
  bomber: { beacon: 20, chatter: 10, drive: 40, thermal: 35, handshake: 10, ping: 15 },
  frigate: { beacon: 30, chatter: 20, drive: 50, thermal: 45, handshake: 20, ping: 25 },
  cruiser: { beacon: 35, chatter: 25, drive: 60, thermal: 55, handshake: 25, ping: 30 },
  warship: { beacon: 40, chatter: 25, drive: 70, thermal: 60, handshake: 25, ping: 35 },
  battleship: { beacon: 45, chatter: 30, drive: 85, thermal: 75, handshake: 30, ping: 40 },
  troops: { beacon: 0, chatter: 5, drive: 5, thermal: 10, handshake: 0, ping: 0 },
};

// proposed default ochre slots
export const OCHRE_SLOTS: Record<HullKind, number> = {
  scout: 2,
  fighter: 1,
  bomber: 1,
  frigate: 2,
  cruiser: 3,
  warship: 3,
  battleship: 4,
  colony: 2,
  transporter: 2,
  troopCarrier: 2,
  troops: 0,
};

// proposed default component modifiers
export const COMPONENT_MODS = {
  coldPlugDrive: 0.4, // drive loudness −60%
  coldPlugThermal: 0.6, // thermal −40%
  glareScreen: 0.6, // full effect only with cover, handled in B2
  scramblerLayers: 2,
} as const;

export const DEFAULT_EMISSION: EmissionState = {
  beaconOn: true,
  emcon: false,
  scrambleLayers: 0,
  spoofCode: null,
  shadowing: false,
  components: [],
};

export type WingCounts = Partial<Record<HullKind, number>> & { emission?: EmissionState };

export function hullEmission(kind: HullKind): EmissionProfile {
  return { ...HULL_EMISSION[kind] };
}

export function emissionOf(fleet: { emission?: EmissionState }): EmissionState {
  const state = fleet.emission;
  if (!state) return { ...DEFAULT_EMISSION, components: [] };
  return {
    beaconOn: state.beaconOn,
    emcon: state.emcon,
    scrambleLayers: state.scrambleLayers,
    spoofCode: state.spoofCode,
    shadowing: state.shadowing,
    components: [...state.components],
  };
}

function blankProfile(): EmissionProfile {
  return { beacon: 0, chatter: 0, drive: 0, thermal: 0, handshake: 0, ping: 0 };
}

export function wingEmission(fleet: WingCounts): EmissionProfile {
  const state = emissionOf(fleet);
  const sum = blankProfile();
  for (const kind of HULL_KINDS) {
    const count = fleet[kind] ?? 0;
    if (count <= 0) continue;
    const profile = HULL_EMISSION[kind];
    for (const channel of EMISSION_CHANNELS) sum[channel] += profile[channel] * count;
  }
  const fitted = new Set(state.components);
  if (!state.beaconOn || fitted.has("beaconDamper")) sum.beacon = 0;
  if (fitted.has("coldPlug")) {
    sum.chatter = 0;
    sum.drive *= COMPONENT_MODS.coldPlugDrive;
    sum.thermal *= COMPONENT_MODS.coldPlugThermal;
  }
  if (fitted.has("glareScreen")) {
    sum.drive *= COMPONENT_MODS.glareScreen;
    sum.thermal *= COMPONENT_MODS.glareScreen;
  }
  return sum;
}

export function scrambleLayersOf(fleet: { emission?: EmissionState }): number {
  const state = emissionOf(fleet);
  const extra = state.components.includes("scrambler") ? COMPONENT_MODS.scramblerLayers : 0;
  return state.scrambleLayers + extra;
}

export function canFit(kind: HullKind, components: ComponentId[]): boolean {
  return components.length <= OCHRE_SLOTS[kind];
}

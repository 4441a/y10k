export type Plate = {
  id: string;
  group: "Ship" | "Building" | "Star" | "Planet";
  name: string;
  line: string;
  specs: [string, string][];
};

export const PLATES: Plate[] = [
  { id: "scout", group: "Ship", name: "Scout", line: "Fast eye. It finds worlds and does almost no harm.", specs: [["Cost", "200 min"], ["Role", "sight"], ["Hull", "light"]] },
  { id: "fighter", group: "Ship", name: "Fighter", line: "The arm that takes a world. Two of these beat a bare garrison.", specs: [["Cost", "400 min"], ["Role", "assault"], ["Hull", "wedge"]] },
  { id: "bomber", group: "Ship", name: "Bomber", line: "Drops on ground works. Use it when a world has yards and guns.", specs: [["Cost", "700 min"], ["Role", "ground"], ["Hull", "bay"]] },
  { id: "frigate", group: "Ship", name: "Frigate", line: "The heavy hull. One frigate is worth six fighters in a siege.", specs: [["Cost", "1200 min"], ["Role", "line"], ["Hull", "keel"]] },
  { id: "colony", group: "Ship", name: "Colony", line: "Spent when it founds an empty world. It does not fight.", specs: [["Cost", "900 min"], ["Role", "found"], ["Hull", "module"]] },
  { id: "mines", group: "Building", name: "Mines", line: "Pulls minerals. Red worlds pay more per level.", specs: [["Cost", "500 min"], ["Gives", "minerals"], ["Needs", "a world"]] },
  { id: "labs", group: "Building", name: "Labs", line: "Pulls crystals. Spice worlds pay more.", specs: [["Cost", "800 cry"], ["Gives", "crystals"], ["Needs", "a world"]] },
  { id: "yards", group: "Building", name: "Yards", line: "One yard lets the world lay keels. No yard, no ships.", specs: [["Cost", "1500 min"], ["Gives", "ships"], ["Needs", "minerals"]] },
  { id: "ground", group: "Building", name: "Ground", line: "Guns on the world. Each level makes a siege harder.", specs: [["Cost", "400 min"], ["Gives", "defense"], ["Needs", "a world"]] },
  { id: "dwarf", group: "Star", name: "Dwarf", line: "Scale 1. A blue core. Tight orbits, small worlds.", specs: [["Scale", "1"], ["Core", "blue"], ["Orbits", "short"]] },
  { id: "sun", group: "Star", name: "Sun", line: "Scale 1.6. Yellow or amber. Sol is this class.", specs: [["Scale", "1.6"], ["Core", "yellow"], ["Orbits", "wide"]] },
  { id: "giant", group: "Star", name: "Giant", line: "Scale 4. Orange. Worlds sit far out in the shell.", specs: [["Scale", "4"], ["Core", "orange"], ["Orbits", "far"]] },
  { id: "elder", group: "Star", name: "Elder", line: "Scale 7.2. Old red. The largest shell in the catalog.", specs: [["Scale", "7.2"], ["Core", "red"], ["Orbits", "vast"]] },
  { id: "scoria", group: "Planet", name: "Scoria", line: "Inner cinder. Mineral. Small and close to the core.", specs: [["Hue", "mineral"], ["Size", "1"], ["Belt", "inner"]] },
  { id: "nimbus", group: "Planet", name: "Nimbus", line: "A thin gas veil. Fuel, still near the star.", specs: [["Hue", "fuel"], ["Size", "2"], ["Belt", "inner"]] },
  { id: "glint", group: "Planet", name: "Glint", line: "Hot spark. Fuel. The fast inner runner.", specs: [["Hue", "fuel"], ["Size", "1"], ["Belt", "inner"]] },
  { id: "littoral", group: "Planet", name: "Littoral", line: "Shore world. Habitat. This is the usual start.", specs: [["Hue", "habitat"], ["Size", "2"], ["Belt", "warm"]] },
  { id: "ochre", group: "Planet", name: "Ochre", line: "Dry rust. Mineral. A mine world.", specs: [["Hue", "mineral"], ["Size", "1"], ["Belt", "warm"]] },
  { id: "cinder", group: "Planet", name: "Cinder", line: "Burnt rock. Mineral. Heavier than ochre.", specs: [["Hue", "mineral"], ["Size", "2"], ["Belt", "mid"]] },
  { id: "zephyr", group: "Planet", name: "Zephyr", line: "Broad gas. Fuel. Slow, past the warm belt.", specs: [["Hue", "fuel"], ["Size", "4"], ["Belt", "outer"]] },
  { id: "aureate", group: "Planet", name: "Aureate", line: "Gold gas. Fuel. A fat outer payworld.", specs: [["Hue", "fuel"], ["Size", "3"], ["Belt", "outer"]] },
  { id: "pelagic", group: "Planet", name: "Pelagic", line: "Deep water. Habitat. Large and slow.", specs: [["Hue", "habitat"], ["Size", "4"], ["Belt", "far"]] },
  { id: "brine", group: "Planet", name: "Brine", line: "Salt sea. Habitat. The last world in the chain.", specs: [["Hue", "habitat"], ["Size", "3"], ["Belt", "far"]] },
];

export function plateById(id: string) {
  return PLATES.find((p) => p.id === id) ?? null;
}

export function starPlate(scale: number) {
  if (scale >= 7) return "elder";
  if (scale >= 3) return "giant";
  if (scale >= 1.5) return "sun";
  return "dwarf";
}

const SHEET = new Set(["scout", "fighter", "bomber", "frigate", "colony", "mines", "labs", "yards", "ground"]);

export function PlateArt({ id }: { id: string }) {
  if (SHEET.has(id)) {
    return <img src={`/plates/${id}.jpg`} alt="" className="bg-[#07111c] h-40 w-full border border-sky-900 object-cover" />;
  }
  const ink = "stroke-sky-200";
  return (
    <svg viewBox="0 0 240 160" className="bg-[#07111c] h-40 w-full border border-sky-900">
      <rect x="8" y="8" width="224" height="144" fill="none" className={ink} strokeWidth="0.6" />
      <path d="M8 28 H232 M28 8 V152 M212 8 V152" fill="none" className={ink} strokeWidth="0.4" opacity="0.45" />
      <text x="16" y="22" fill="#9bd7ff" fontSize="8" fontFamily="ui-monospace, monospace">{id}</text>
      <g fill="none" stroke="#d7f1ff" strokeWidth="1.2">
        {figure(id)}
      </g>
    </svg>
  );
}

function figure(id: string) {
  if (id === "scout") return <path d="M70 80 H150 L190 80 L150 62 L150 98 Z M150 68 V92" />;
  if (id === "fighter") return <path d="M60 80 H170 L200 80 L150 48 L150 112 Z M150 58 V102" />;
  if (id === "bomber") return <path d="M64 70 H150 V90 H64 Z M150 60 H190 V100 H150 Z M80 90 V112 M120 90 V112" />;
  if (id === "frigate") return <path d="M40 74 H200 V86 H40 Z M70 74 V58 H110 V74 M70 86 V102 H130 V86 M200 74 L214 80 L200 86" />;
  if (id === "colony") return <path d="M50 72 H140 V88 H50 Z M140 64 H176 V96 H140 Z M188 80 a16 16 0 1 0 0.1 0 M188 64 V96 M172 80 H204" />;
  if (id === "mines") return <path d="M70 110 H170 M120 110 V48 M96 70 H144 M108 110 L80 78 M132 110 L160 78" />;
  if (id === "labs") return <path d="M70 110 H170 M90 110 V78 H150 V110 M120 78 V58 a22 14 0 0 1 0 0 M150 70 H184 M184 70 V96" />;
  if (id === "yards") return <path d="M60 112 H190 M80 112 V50 H170 V112 M80 50 H170 M100 50 V112 M140 50 V112 M80 78 H170" />;
  if (id === "ground") return <path d="M70 100 H170 V118 H70 Z M90 100 V70 H150 V100 M120 70 V52" />;
  if (id === "dwarf") return <circle cx="120" cy="84" r="16" />;
  if (id === "sun") return <circle cx="120" cy="84" r="28" />;
  if (id === "giant") return <circle cx="120" cy="84" r="40" />;
  if (id === "elder") return <><circle cx="120" cy="84" r="46" /><circle cx="120" cy="84" r="58" strokeDasharray="3 3" /></>;
  if (id === "scoria" || id === "cinder" || id === "ochre") return <><circle cx="120" cy="84" r="30" /><path d="M98 70 L112 96 L96 100 M128 66 L140 90" /></>;
  if (id === "nimbus" || id === "zephyr" || id === "aureate" || id === "glint") return <><circle cx="120" cy="84" r="32" /><path d="M90 78 H150 M92 90 H148 M100 66 H140" /></>;
  return <><circle cx="120" cy="84" r="34" /><path d="M96 96 C110 80 130 100 146 86" /></>;
}

export function About({ id, onClose, onOpen }: { id: string; onClose: () => void; onOpen: (id: string) => void }) {
  const plate = plateById(id);
  if (!plate) return null;
  const kin = PLATES.filter((p) => p.group === plate.group && p.id !== plate.id);
  return (
    <div className="bg-bg text-fg fixed inset-0 z-30 overflow-auto">
      <button type="button" className="absolute top-3 right-3 h-8 w-8 text-[18px]" onClick={onClose}>X</button>
      <div className="mx-auto max-w-md px-4 pt-8 pb-6">
        <PlateArt id={plate.id} />
        <p className="text-muted mt-3 text-[12px]">{plate.group}</p>
        <h1 className="mt-1 text-[28px] leading-none">{plate.name}</h1>
        <p className="mt-3 text-[15px] leading-snug">{plate.line}</p>
        <dl className="mt-4">
          {plate.specs.map(([k, v]) => (
            <div key={k} className="border-border flex justify-between border-t py-2 text-[14px]">
              <dt className="text-muted">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-4 flex gap-2 overflow-x-auto">
          {kin.map((p) => (
            <button key={p.id} type="button" className="w-24 shrink-0 text-left" onClick={() => onOpen(p.id)}>
              <PlateArt id={p.id} />
              <span className="mt-1 block text-[11px]">{p.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Wiki({ onOpen, onClose }: { onOpen: (id: string) => void; onClose: () => void }) {
  const groups = ["Ship", "Building", "Star", "Planet"] as const;
  return (
    <div className="bg-bg text-fg fixed inset-0 z-20 overflow-auto">
      <button type="button" className="absolute top-3 right-3 h-8 w-8 text-[18px]" onClick={onClose}>X</button>
      <div className="mx-auto max-w-md px-4 pt-8 pb-6">
        <h1 className="text-[28px] leading-none">Wiki</h1>
        <p className="text-muted mt-2 text-[13px]">Every hull, works, star, and world. Tap a plate.</p>
        {groups.map((group) => (
          <section key={group} className="mt-4">
            <h2 className="mb-2 text-[13px]">{group}</h2>
            <div className="grid grid-cols-2 gap-2">
              {PLATES.filter((p) => p.group === group).map((p) => (
                <button key={p.id} type="button" className="text-left" onClick={() => onOpen(p.id)}>
                  <PlateArt id={p.id} />
                  <span className="mt-1 block text-[12px]">{p.name}</span>
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

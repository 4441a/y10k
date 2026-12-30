import { useMemo, useState, type ReactNode } from "react";
import { LINES, bodyAt, books, chartedWorlds, kindCounts, shipFile, shipLabel, shipPlate, shipSheet, sight, wingKind, type Fleet, type Planet, type StatMod, type World } from "@/wsa/galaxy";
import { GAME_VERSION } from "@/wsa/version";
import { hullRows, sealSeed, worldRows, type Mark as SigilMark } from "@/wsa/sigils";
import { HULL_GROUPS } from "@/wsa/hulls";

type Mark = { kind: "world"; i: number; j: number } | { kind: "wing"; id: number };
import { catalog, type Leaf } from "@/wsa/paper";

type Order = "move" | "patrol" | "waypoint" | "stop" | "file" | "pack" | "attack";
type BuildKind = "mines" | "labs" | "yards" | "ground";

const BUILD_COST: Record<BuildKind, string> = {
  mines: "500 MIN",
  labs: "800 CRY",
  yards: "1500 MIN",
  ground: "400 MIN",
};

// Built: fit test. A menu row is 32px. Six ships and six worlds is the probe.
const FIT_SHIPS = 6;
const FIT_WORLDS = 6;

function fitOf<T>(rows: T[], cap: number, keep?: (row: T) => boolean) {
  const first = keep ? rows.filter(keep) : [];
  const rest = keep ? rows.filter((row) => !keep(row)) : rows;
  const shown = [...first, ...rest].slice(0, cap);
  return { shown, cut: Math.max(0, rows.length - shown.length) };
}

function haptic() {
  try {
    navigator.vibrate?.(8);
  } catch {
    /* unsupported */
  }
}

function Hit({
  className,
  onClick,
  onContextMenu,
  pressed,
  disabled,
  children,
  title,
}: {
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onContextMenu?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  pressed?: boolean;
  disabled?: boolean;
  children: ReactNode;
  title?: string;
}) {
  return (
    <button
      type="button"
      title={title}
      disabled={disabled}
      className={`hud-hit${pressed ? " is-on" : ""}${className ? ` ${className}` : ""}`}
      onPointerDown={haptic}
      onClick={onClick}
      onContextMenu={onContextMenu}
    >
      {children}
    </button>
  );
}

export function Hud({
  world,
  ship,
  mine,
  groups,
  mode,
  fleetId,
  planet,
  picked,
  motion,
  note,
  bad,
  yours,
  onFocusShip,
  onLook,
  onOnly,
  onChoose,
  onLookAt,
  onMenu,
  marks,
  look,
  onMode,
  onOrder,
  onGive,
  onAssignGroup,
  onBuild,
  onKeel,
  onStudy,
  onScout,
  speed,
  onSpeed,
  onSave,
  onLoad,
  aim,
  touchOpen,
  onTouch,
  onDragMode,
  onCameraMode,
  dragMode,
  cameraMode,
  children,
}: {
  world: World;
  ship: Fleet | null;
  mine: Fleet[];
  groups: (number | null)[];
  mode: "move" | "patrol" | "waypoint" | "attack" | null;
  fleetId: number | null;
  planet: Planet | null;
  picked: string;
  motion: string;
  note: string;
  bad: boolean;
  yours: Planet[];
  onFocusShip: (id: number) => void;
  onLook: (sunId: number, pj: number) => void;
  onOnly: (mark: Mark) => void;
  onChoose: (mark: Mark, add: boolean) => void;
  onLookAt: (mark: Mark) => void;
  onMenu: (mark: Mark, x: number, y: number) => void;
  marks: Mark[];
  look: Mark | null;
  onMode: (mode: "move" | "patrol" | "waypoint" | "attack" | null) => void;
  onOrder: (command: "move" | "patrol" | "waypoint" | "attack") => void;
  onGive: (command: Order, id: number) => void;
  onAssignGroup: (slot: number) => void;
  onBuild: (what: BuildKind) => void;
  onKeel: (hull: string) => void;
  onStudy: (line: string) => void;
  onScout: () => void;
  speed: 0 | 1 | 2;
  onSpeed: (speed: 0 | 1 | 2) => void;
  onSave: () => void;
  onLoad: () => void;
  aim: string;
  touchOpen: boolean;
  onTouch: () => void;
  onDragMode: () => void;
  onCameraMode: () => void;
  dragMode: "pan" | "box";
  cameraMode: "stay" | "follow";
  children?: ReactNode;
}) {
  const [dockOpen, setDockOpen] = useState(false);
  const [sideOpen, setSideOpen] = useState(false);
  const [open, setOpen] = useState<Record<string, boolean>>({ fleets: true, worlds: true, charted: true, sigils: true });
  const [nest, setNest] = useState<Record<string, boolean>>({});
  const [assetsOn, setAssetsOn] = useState(false);
  const [kind, setKind] = useState<string | null>(null);
  const [detail, setDetail] = useState<string | null>(null);
  const plates = useMemo(() => catalog(), []);
  const lookKey = look ? (look.kind === "wing" ? `w${look.id}` : `p${look.i}:${look.j}`) : "";
  const here = look?.kind === "world" ? bodyAt(look.i, look.j) : look?.kind === "wing" ? world.fleets.find((f) => f.id === look.id) ?? null : null;
  const sunId = look?.kind === "world" ? look.i : look?.kind === "wing" ? world.fleets.find((f) => f.id === look.id)?.holdI ?? -1 : -1;
  const near: { key: string; title: string; meta: string; mark: Mark }[] = [];
  if (here && sunId >= 0 && sight(world).includes(String(sunId))) {
    const seen = new Set<string>();
    const pushWorld = (i: number, j: number, name: string, tag: string) => {
      const key = `p${i}:${j}`;
      if (seen.has(key)) return;
      seen.add(key);
      const at = bodyAt(i, j);
      const d = at ? Math.hypot(at.x - here.x, at.y - here.y) : 0;
      near.push({ key, title: name.toUpperCase(), meta: `${tag} · ${d >= 1000 ? `${(d / 1000).toFixed(1)}K` : Math.round(d)}`, mark: { kind: "world", i, j } });
    };
    for (const p of yours) if (p.sunId === sunId) pushWorld(p.sunId, p.pj, p.name, "YOURS");
    for (const p of chartedWorlds(world)) if (p.i === sunId) pushWorld(p.i, p.j, p.name, p.owner ? "HELD" : "OPEN");
  }
  if (here) {
    for (const f of mine) {
      const d = Math.hypot(f.x - here.x, f.y - here.y);
      if (f.holdI !== sunId && d > 8000) continue;
      near.push({ key: `w${f.id}`, title: shipLabel(f), meta: `WING · ${d >= 1000 ? `${(d / 1000).toFixed(1)}K` : Math.round(d)}`, mark: { kind: "wing", id: f.id } });
    }
  }
  const selected = marks.map((mark) => {
    if (mark.kind === "wing") {
      const wing = world.fleets.find((f) => f.id === mark.id);
      return { key: `w${mark.id}`, title: wing ? shipLabel(wing) : "WING", meta: "WING", mark };
    }
    const at = bodyAt(mark.i, mark.j);
    return { key: `p${mark.i}:${mark.j}`, title: (at?.name ?? "WORLD").toUpperCase(), meta: "WORLD", mark };
  });
  const shipFit = fitOf(mine, FIT_SHIPS, (f) => marks.some((m) => m.kind === "wing" && m.id === f.id));
  const worldFit = fitOf(yours, FIT_WORLDS, (p) => marks.some((m) => m.kind === "world" && m.i === p.sunId && m.j === p.pj));
  const charted = chartedWorlds(world);
  const chartFit = fitOf(charted, FIT_WORLDS, (p) => marks.some((m) => m.kind === "world" && m.i === p.i && m.j === p.j));
  const selectedFit = fitOf(selected, FIT_SHIPS + FIT_WORLDS);

  const toggle = (id: string) => setOpen((prev) => ({ ...prev, [id]: !prev[id] }));
  const toggleNest = (id: string) => setNest((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="hud-root pointer-events-none absolute inset-0 flex flex-col">
      <header className="hud-bar">
        <div className="hud-orders">
          <span className="hud-group">TIME</span>
          {([0, 1, 2] as const).map((pace) => (
            <Hit key={pace} className="hud-order" pressed={speed === pace} onClick={() => onSpeed(pace)}>
              {pace === 0 ? "PAUSE" : `${pace}X`}
            </Hit>
          ))}
        </div>
        <div className="hud-orders hud-windows">
          <span className="hud-group">WINDOWS</span>
          <Hit className="hud-window" pressed={touchOpen} onClick={onTouch}>
            <b>TOUCH</b>
            <small>FINGER</small>
          </Hit>
          <Hit className="hud-window" pressed={dockOpen} onClick={() => setDockOpen((v) => !v)}>
            <b>DOCK</b>
            <small>LISTS</small>
          </Hit>
          <Hit className="hud-window" pressed={sideOpen} onClick={() => setSideOpen((v) => !v)}>
            <b>LOOK</b>
            <small>NEARBY</small>
          </Hit>
          {touchOpen ? (
            <>
              <Hit className="hud-window" onClick={onDragMode}>
                <b>{dragMode === "pan" ? "PAN" : "BOX"}</b>
                <small>{dragMode === "pan" ? "DRAG MOVES MAP" : "DRAG SELECTS"}</small>
              </Hit>
              <Hit className="hud-window" onClick={onCameraMode}>
                <b>{cameraMode === "stay" ? "STAY" : "FOLLOW"}</b>
                <small>{cameraMode === "stay" ? "VIEW RIDES LAST" : "VIEW CENTERS"}</small>
              </Hit>
            </>
          ) : null}
        </div>
      </header>
      <div className="hud-stage">
      {dockOpen ? (
        <aside className="hud-dock">
          <div className="hud-dock-head">
            <span className="hud-caps text-[10px]">COMMAND DOCK</span>
            <Hit className="hud-order min-h-[28px] min-w-[52px] border-0" onClick={() => setDockOpen(false)}>
              HIDE
            </Hit>
          </div>
          <div className="hud-scroll">
            <Section id="sigils" title="SIGILS" meta="THIS GALAXY" open={!!open.sigils} onToggle={toggle}>
              {hullRows(sealSeed(world)).map((row) => (
                <div key={row.kind} className="hud-sigil">
                  <SigilIcon mark={row.mark} />
                  <span>{row.kind.toUpperCase()}</span>
                </div>
              ))}
              {worldRows(sealSeed(world)).map((row) => (
                <div key={row.kind} className="hud-sigil">
                  <SigilIcon mark={row.mark} />
                  <span>{row.kind.toUpperCase()}</span>
                </div>
              ))}
            </Section>
            <Section id="fleets" title="FLEETS" meta={`${shipFit.shown.length} FIT · ${mine.length} WINGS`} open={!!open.fleets} onToggle={toggle}>
              {shipFit.shown.map((f) => {
                const plate = shipPlate(f);
                const sheet = shipSheet(f, world);
                return (
                <Nest
                  key={f.id}
                  id={`fleet-${f.id}`}
                  title={shipLabel(f)}
                  meta={plate.role.toUpperCase()}
                  open={!!nest[`fleet-${f.id}`]}
                  selected={marks.some((m) => m.kind === "wing" && m.id === f.id)}
                  onToggle={toggleNest}
                  onSelect={() => onFocusShip(f.id)}
                >
                  <p className="hud-detail">BASE, THEN PLANET, FITTING, FIND.</p>
                  <div className="hud-buff hud-buff-key">
                    <span />
                    <span>BASE</span>
                    <span className="hud-green">PLANET</span>
                    <span className="hud-ochre">FITTING</span>
                    <span className="hud-find">FIND</span>
                    <span>NOW</span>
                  </div>
                  {(["velocity", "cargo", "capacity", "exosystem"] as const).map((stat) => (
                    <BuffRow key={stat} label={stat.toUpperCase()} base={sheet.base} planet={sheet.planet} fitting={sheet.fitting} find={sheet.find} stat={stat} />
                  ))}
                  <Row title="ACCELERATION" meta={String(sheet.file.acceleration)} />
                  <Row title="BOOST" meta={String(sheet.file.boost)} />
                  <Row title="POSTED" meta={sheet.posted ? sheet.posted.toUpperCase() : "UNDERWAY"} />
                  {(
                    [
                      ["SCOUT", f.scout],
                      ["FIGHTER", f.fighter],
                      ["BOMBER", f.bomber],
                      ["FRIGATE", f.frigate],
                      ["COLONY", f.colony],
                    ] as const
                  ).map(([label, n]) => (
                    <Row key={label} title={label} meta={String(n)} />
                  ))}
                </Nest>
                );
              })}
              {shipFit.cut ? <p className="hud-detail">{`+${shipFit.cut} SHIPS NOT IN THIS LIST`}</p> : null}
            </Section>

            <Section id="groups" title="GROUPS" meta="1 TO 9" open={!!open.groups} onToggle={toggle}>
              {groups.map((id, n) => {
                const named = mine.find((f) => f.id === id);
                return (
                  <Row
                    key={n}
                    title={`GROUP ${n + 1}`}
                    meta={named ? named.name.toUpperCase() : "EMPTY · TAP TO BIND"}
                    pressed={ship != null && ship.id === id}
                    onClick={() => (id != null ? onFocusShip(id) : onAssignGroup(n))}
                  />
                );
              })}
            </Section>

            <Section id="worlds" title="MY WORLDS" meta={`${worldFit.shown.length} FIT · ${yours.length} HELD`} open={!!open.worlds} onToggle={toggle}>
              {worldFit.shown.map((p) => (
                <Row
                  key={p.id}
                  title={p.name.toUpperCase()}
                  meta={`${p.kind.toUpperCase()} · M${p.mines} L${p.labs} Y${p.yards} G${p.ground}`}
                  pressed={marks.some((m) => m.kind === "world" && m.i === p.sunId && m.j === p.pj)}
                  onClick={() => onLook(p.sunId, p.pj)}
                />
              ))}
              {worldFit.cut ? <p className="hud-detail">{`+${worldFit.cut} WORLDS NOT IN THIS LIST`}</p> : null}
            </Section>

            <Section id="charted" title="CHARTED" meta={`${chartFit.shown.length} FIT · ${charted.length} EXPLORED`} open={!!open.charted} onToggle={toggle}>
              <Row title="SCOUT THE DARK" meta={ship ? "NEAREST UNSEEN STAR" : "SELECT A WING"} onClick={onScout} />
              {chartFit.shown.map((p) => (
                <Row
                  key={`${p.i}-${p.j}`}
                  title={p.name.toUpperCase()}
                  meta={p.owner ? `HELD BY ${p.owner.toUpperCase()} · FORCE` : "OPEN · COLONY"}
                  pressed={marks.some((m) => m.kind === "world" && m.i === p.i && m.j === p.j)}
                  onClick={() => onLook(p.i, p.j)}
                />
              ))}
              {chartFit.cut ? <p className="hud-detail">{`+${chartFit.cut} WORLDS NOT IN THIS LIST`}</p> : null}
            </Section>

            <Section id="economy" title="ECONOMY" meta="STOCKS" open={!!open.economy} onToggle={toggle}>
              <Row title="CREDITS" meta={`${Math.floor(world.credits)}  +${Math.floor(world.rate.credits)}`} />
              <Row title="MINERALS" meta={`${Math.floor(world.minerals)}  +${Math.floor(world.rate.minerals)}`} />
              <Row title="CRYSTALS" meta={`${Math.floor(world.crystals)}  +${Math.floor(world.rate.crystals)}`} />
              <Row title="GAS" meta={`${Math.floor(world.gases)}  +${Math.floor(world.rate.gases)}`} />
              <Row title="RESEARCH" meta={String(world.research)} />
            </Section>

            <Section
              id="construction"
              title="CONSTRUCTION"
              meta={planet ? planet.name.toUpperCase() : "SELECT WORLD"}
              open={!!open.construction}
              onToggle={toggle}
            >
              {planet ? (
                (["mines", "labs", "yards", "ground"] as const).map((what) => (
                  <Row
                    key={what}
                    title={what.toUpperCase()}
                    meta={`${planet[what]} BUILT · ${BUILD_COST[what]}`}
                    onClick={() => onBuild(what)}
                  />
                ))
              ) : (
                <p className="hud-detail">SELECT A HELD WORLD TO RAISE WORKS.</p>
              )}
            </Section>

            <Section
              id="production"
              title="PRODUCTION"
              meta={planet && planet.yards > 0 ? "YARD OPEN" : "NEEDS YARD"}
              open={!!open.production}
              onToggle={toggle}
            >
              {planet && planet.yards > 0 ? (
                HULL_GROUPS.map((group) => (
                  <Nest
                    key={group.id}
                    id={`hull-${group.id}`}
                    title={group.name}
                    meta={`${group.rows.length} TYPES`}
                    open={!!nest[`hull-${group.id}`]}
                    onToggle={toggleNest}
                    onSelect={() => undefined}
                  >
                    {group.rows.map((hull) => (
                      <Row key={hull.id} title={hull.name.toUpperCase()} meta={`${hull.cost} MIN`} onClick={() => onKeel(hull.id)} />
                    ))}
                  </Nest>
                ))
              ) : (
                <p className="hud-detail">A YARD ON THE SELECTED WORLD LAYS KEELS.</p>
              )}
            </Section>

            <Section id="research" title="RESEARCH" meta={`${world.research} PTS`} open={!!open.research} onToggle={toggle}>
              {LINES.map((line) => {
                const level = world.tech[line] ?? 0;
                const cost = 300 + level * 220;
                return <Row key={line} title={line.toUpperCase()} meta={`LV ${level} · ${cost} CR`} onClick={() => onStudy(line)} />;
              })}
            </Section>

            <Section id="feed" title="SIGNED FEED" meta={String(world.log.length)} open={!!open.feed} onToggle={toggle}>
              {(world.log.length ? world.log : ["NO ORDERS YET"]).slice(0, 12).map((line, n) => (
                <Row key={`${line}-${n}`} title={line.replace(/^t\d+ /, "").toUpperCase()} />
              ))}
            </Section>

            <Section id="catalog" title="BOOKS" meta="LEDGER" open={!!open.catalog} onToggle={toggle}>
              <p className="hud-detail">
                {`NET +${Math.floor(world.rate.credits)} CR  +${Math.floor(world.rate.minerals)} MIN  +${Math.floor(world.rate.crystals)} CRY  +${Math.floor(world.rate.gases)} GAS`}
              </p>
              <p className="hud-detail">LIVE WORKS ON YOUR WORLDS. NOTHING IS SPENT PER TICK YET.</p>
              {books(world).slice(0, FIT_WORLDS).map((row) => (
                <Row key={row.key} title={`${row.where} · ${row.work}`.toUpperCase()} meta={`${row.give}  ${row.take}`} />
              ))}
              {books(world).length > FIT_WORLDS ? <p className="hud-detail">{`+${books(world).length - FIT_WORLDS} WORLDS NOT IN THIS LIST`}</p> : null}
              <p className="hud-detail">REFERENCE PLATES. NOT LIVE ORDERS.</p>
              {plates.map((node) => (
                <CatalogNode key={node.id} node={node} nest={nest} onToggle={toggleNest} onDetail={setDetail} />
              ))}
              {detail ? <p className="hud-detail">{detail}</p> : null}
            </Section>
          </div>
        </aside>
      ) : null}
        <div className="hud-map">{children}</div>
      {sideOpen ? (
      <aside className="hud-side">
        <div className="hud-dock-head">
          <span className="hud-caps text-[10px]">SELECTED</span>
          <button type="button" className="hud-head-btn" onClick={() => setSideOpen(false)}>HIDE</button>
        </div>
        <div className="hud-scroll">
          {selectedFit.shown.length ? selectedFit.shown.map((row) => (
            <Hit key={row.key} className="hud-row" pressed={row.key === lookKey} onClick={() => onLookAt(row.mark)} onContextMenu={(e) => { e.preventDefault(); onMenu(row.mark, e.clientX, e.clientY); }}>
              <span>
                <strong>{row.title}</strong>
                <em>{row.key === lookKey ? "CAMERA" : row.meta}</em>
              </span>
            </Hit>
          )) : <p className="hud-detail">CLICK A WORLD OR A WING.</p>}
          {selectedFit.cut ? <p className="hud-detail">{`+${selectedFit.cut} NOT IN THIS LIST`}</p> : null}
          <div className="hud-dock-head">
            <span className="hud-caps text-[10px]">NEIGHBORHOOD</span>
            <span className="hud-meta">{kind ? kind.toUpperCase() : "BY KIND"}</span>
          </div>
          <div className="hud-kinds">
            {Object.entries(kindCounts(mine)).filter(([, n]) => n > 0).map(([cls, n]) => (
              <Hit key={cls} className="hud-kind" pressed={kind === cls} onClick={() => setKind(kind === cls ? null : cls)}>
                {cls.slice(0, 3).toUpperCase()} {n}
              </Hit>
            ))}
          </div>
          {near.filter((row) => {
            const mark = row.mark;
            if (!kind || mark.kind !== "wing") return true;
            const wing = world.fleets.find((f) => f.id === mark.id);
            return !!wing && wingKind(wing) === kind;
          }).slice(0, FIT_WORLDS).map((row) => (
            <Hit key={row.key} className="hud-row" pressed={marks.some((m) => (m.kind === "wing" ? `w${m.id}` : `p${m.i}:${m.j}`) === row.key)} onClick={(e) => onChoose(row.mark, e.shiftKey || e.metaKey)} onContextMenu={(e) => { e.preventDefault(); onMenu(row.mark, e.clientX, e.clientY); }}>
              <span>
                <strong>{row.title}</strong>
                <em>{row.meta}</em>
              </span>
            </Hit>
          ))}
        </div>
      </aside>
      ) : null}
      </div>
      <footer className="hud-foot">
        <div className="hud-bottom">
          <div className="hud-stocks">
            <b>{`Y10K ${GAME_VERSION}`}</b>
            <span>{`TICK ${world.tick}`}</span>
            <span>{`CRD:${Math.floor(world.credits)} +${Math.floor(world.rate.credits)}`}</span>
            <span>{`MIN:${Math.floor(world.minerals)} +${Math.floor(world.rate.minerals)}`}</span>
            <span>{`CRY:${Math.floor(world.crystals)} +${Math.floor(world.rate.crystals)}`}</span>
            <span>{`GAS:${Math.floor(world.gases)} +${Math.floor(world.rate.gases)}`}</span>
          </div>
        </div>
        <div className="hud-bottom">
          <button type="button" className={assetsOn ? "is-on" : ""} onClick={() => setAssetsOn((v) => !v)}>{assetsOn ? "ASSETS ON" : "ASSETS"}</button>
          {assetsOn ? (
            <>
              {shipFit.shown.map((f) => (
                <button key={`a-${f.id}`} type="button" className={marks.some((m) => m.kind === "wing" && m.id === f.id) ? "is-on" : ""} onClick={() => onFocusShip(f.id)}>
                  <b>{shipPlate(f).code}</b>
                </button>
              ))}
              {worldFit.shown.map((p) => (
                <button key={`a-${p.id}`} type="button" className={marks.some((m) => m.kind === "world" && m.i === p.sunId && m.j === p.pj) ? "is-on" : ""} onClick={() => onLook(p.sunId, p.pj)}>
                  <b>{p.name.toUpperCase()}</b>
                </button>
              ))}
              {shipFit.cut + worldFit.cut > 0 ? <span className="hud-aim">{`+${shipFit.cut + worldFit.cut}`}</span> : null}
            </>
          ) : selectedFit.shown.map((row) => {
            const mark = row.mark;
            if (mark.kind === "wing") {
              const wing = mine.find((f) => f.id === mark.id);
              if (!wing) return null;
              return (
                <button key={`sel-${wing.id}`} type="button" className={look?.kind === "wing" && look.id === wing.id ? "is-on" : ""} onClick={(e) => (e.shiftKey ? onChoose(mark, true) : onOnly(mark))}>
                  <b>{shipPlate(wing).code}</b>
                </button>
              );
            }
            return (
              <button key={row.key} type="button" className={look?.kind === "world" && look.i === mark.i && look.j === mark.j ? "is-on" : ""} onClick={(e) => (e.shiftKey ? onChoose(mark, true) : onOnly(mark))}>
                <b>{row.title}</b>
              </button>
            );
          })}
          {selectedFit.cut ? <span className="hud-aim">{`+${selectedFit.cut}`}</span> : null}
          <span className="hud-aim">{picked}</span>
          <span className="hud-aim">{motion}</span>
          {mode ? <span className="hud-aim">{mode.toUpperCase()} ARMED</span> : null}
          {note ? <span className={`hud-aim${bad ? " is-bad" : ""}`}>{note.toUpperCase()}</span> : null}
        </div>
      </footer>
    </div>
  );
}

function plus(n: number) {
  return n > 0 ? `+${n}` : "—";
}

function BuffRow({
  label,
  stat,
  base,
  planet,
  fitting,
  find,
}: {
  label: string;
  stat: keyof StatMod;
  base: StatMod;
  planet: StatMod;
  fitting: StatMod;
  find: StatMod;
}) {
  const now = base[stat] + planet[stat] + fitting[stat] + find[stat];
  return (
    <div className="hud-buff">
      <span>{label}</span>
      <span>{base[stat]}</span>
      <span className="hud-green">{plus(planet[stat])}</span>
      <span className="hud-ochre">{plus(fitting[stat])}</span>
      <span className="hud-find">{plus(find[stat])}</span>
      <span>{now}</span>
    </div>
  );
}

function SigilIcon({ mark }: { mark: SigilMark }) {
  return (
    <svg viewBox="-1.2 -1.2 2.4 2.4" width="16" height="16" aria-hidden="true">
      {mark.pen.map((pen, i) => {
        const pts: string[] = [];
        for (let n = 0; n < pen.length; n += 2) pts.push(`${pen[n]},${pen[n + 1]}`);
        return <polyline key={i} points={pts.join(" ")} fill="none" stroke="currentColor" strokeWidth="0.14" />;
      })}
    </svg>
  );
}

function Section({
  id,
  title,
  meta,
  open,
  onToggle,
  children,
}: {
  id: string;
  title: string;
  meta: string;
  open: boolean;
  onToggle: (id: string) => void;
  children: ReactNode;
}) {
  return (
    <section>
      <Hit className="hud-title" pressed={open} onClick={() => onToggle(id)}>
        <span className="hud-caps">{title}</span>
        <span className="hud-meta">{open ? "▾" : "▸"} {meta}</span>
      </Hit>
      {open ? <div className="hud-branch">{children}</div> : null}
    </section>
  );
}

function Nest({
  id,
  title,
  meta,
  open,
  selected,
  onToggle,
  onSelect,
  children,
}: {
  id: string;
  title: string;
  meta: string;
  open: boolean;
  selected?: boolean;
  onToggle: (id: string) => void;
  onSelect: () => void;
  children: ReactNode;
}) {
  return (
    <div>
      <Hit
        className="hud-row"
        pressed={selected}
        onClick={() => {
          onSelect();
          onToggle(id);
        }}
      >
        <span>
          <strong>{title}</strong>
          <em>{meta}</em>
        </span>
        <span className="hud-meta">{open ? "▾" : "▸"}</span>
      </Hit>
      {open ? <div className="hud-branch">{children}</div> : null}
    </div>
  );
}

function Row({
  title,
  meta,
  pressed,
  onClick,
}: {
  title: string;
  meta?: string;
  pressed?: boolean;
  onClick?: () => void;
}) {
  if (!onClick) {
    return (
      <div className="hud-row">
        <span>
          <strong>{title}</strong>
          {meta ? <em>{meta}</em> : null}
        </span>
      </div>
    );
  }
  return (
    <Hit className="hud-row" pressed={pressed} onClick={onClick}>
      <span>
        <strong>{title}</strong>
        {meta ? <em>{meta}</em> : null}
      </span>
    </Hit>
  );
}

function CatalogNode({
  node,
  nest,
  onToggle,
  onDetail,
}: {
  node: Leaf;
  nest: Record<string, boolean>;
  onToggle: (id: string) => void;
  onDetail: (text: string | null) => void;
}) {
  const kids = node.children ?? [];
  const opened = !!nest[`cat-${node.id}`];
  if (kids.length) {
    return (
      <div>
        <Hit className="hud-row" pressed={opened} onClick={() => onToggle(`cat-${node.id}`)}>
          <span>
            <strong>
              {node.title.toUpperCase()}
              <span className="hud-ref">REF</span>
            </strong>
            {node.sub ? <em>{node.sub.toUpperCase()}</em> : null}
          </span>
          <span className="hud-meta">{opened ? "▾" : "▸"}</span>
        </Hit>
        {opened ? (
          <div className="hud-branch">
            {kids.map((child) => (
              <CatalogNode key={child.id} node={child} nest={nest} onToggle={onToggle} onDetail={onDetail} />
            ))}
          </div>
        ) : null}
      </div>
    );
  }
  return (
    <Hit
      className="hud-row"
      onClick={() => onDetail(node.detail ?? node.sub ?? node.title)}
    >
      <span>
        <strong>
          {node.title.toUpperCase()}
          <span className="hud-ref">REF</span>
        </strong>
        {node.sub ? <em>{node.sub.toUpperCase()}</em> : null}
      </span>
    </Hit>
  );
}

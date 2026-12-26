import { useEffect, useMemo, useState, type ReactNode } from "react";
import { LINES, shipFile, shipPlate, type Fleet, type Planet, type World } from "@/wsa/galaxy";
import { catalog, type Leaf } from "@/wsa/paper";

type Order = "move" | "patrol" | "waypoint" | "stop" | "file" | "pack";
type BuildKind = "mines" | "labs" | "yards" | "ground";
type Hull = "scout" | "fighter" | "bomber" | "frigate" | "colony";

const BUILD_COST: Record<BuildKind, string> = {
  mines: "500 MIN",
  labs: "800 CRY",
  yards: "1500 MIN",
  ground: "400 MIN",
};
const HULL_COST: Record<Hull, string> = {
  scout: "200 MIN",
  fighter: "400 MIN",
  bomber: "700 MIN",
  frigate: "1200 MIN",
  colony: "900 MIN",
};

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
  pressed,
  disabled,
  children,
  title,
}: {
  className?: string;
  onClick?: () => void;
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
  note,
  bad,
  yours,
  onFocusShip,
  onLook,
  onMode,
  onGive,
  onAssignGroup,
  onBuild,
  onKeel,
  onStudy,
  speed,
  onSpeed,
  onSave,
  onLoad,
}: {
  world: World;
  ship: Fleet | null;
  mine: Fleet[];
  groups: (number | null)[];
  mode: "move" | "patrol" | "waypoint" | null;
  fleetId: number | null;
  planet: Planet | null;
  note: string;
  bad: boolean;
  yours: Planet[];
  onFocusShip: (id: number) => void;
  onLook: (sunId: number, pj: number) => void;
  onMode: (mode: "move" | "patrol" | "waypoint" | null) => void;
  onGive: (command: Order, id: number) => void;
  onAssignGroup: (slot: number) => void;
  onBuild: (what: BuildKind) => void;
  onKeel: (hull: Hull) => void;
  onStudy: (line: string) => void;
  speed: 0 | 1 | 2;
  onSpeed: (speed: 0 | 1 | 2) => void;
  onSave: () => void;
  onLoad: () => void;
}) {
  const [dockOpen, setDockOpen] = useState(true);
  const [open, setOpen] = useState<Record<string, boolean>>({ fleets: true });
  const [nest, setNest] = useState<Record<string, boolean>>({});
  const [detail, setDetail] = useState<string | null>(null);
  const plates = useMemo(() => catalog(), []);

  useEffect(() => {
    if (window.innerWidth < 720) setDockOpen(false);
  }, []);

  const toggle = (id: string) => setOpen((prev) => ({ ...prev, [id]: !prev[id] }));
  const toggleNest = (id: string) => setNest((prev) => ({ ...prev, [id]: !prev[id] }));

  const issue = (command: Order) => {
    if (!ship) return;
    if (command === "file" || command === "pack" || command === "stop") {
      onGive(command, ship.id);
      onMode(null);
      return;
    }
    onMode(mode === command ? null : command);
  };

  return (
    <div className="hud-root pointer-events-none absolute inset-0 flex flex-col items-start">
      <header className="hud-bar">
        <div className="hud-bar-main">
          <div className="hud-brand">
            <span className="hud-caps text-[13px] leading-none">Y10K</span>
            <span className="mt-1 text-[8px] tracking-[0.2em] text-[var(--hud-mute)]">MILKY WAY</span>
          </div>
          <div className="hud-stat">
            <b>{Math.floor(world.credits)}</b>
            <span>CREDITS +{Math.floor(world.rate.credits)}</span>
          </div>
          <div className="hud-stat">
            <b>{Math.floor(world.minerals)}</b>
            <span>MINERALS +{Math.floor(world.rate.minerals)}</span>
          </div>
          <div className="hud-stat">
            <b>{Math.floor(world.crystals)}</b>
            <span>CRYSTALS +{Math.floor(world.rate.crystals)}</span>
          </div>
          <div className="hud-stat">
            <b>{Math.floor(world.gases)}</b>
            <span>GAS +{Math.floor(world.rate.gases)}</span>
          </div>
          <div className="hud-stat hud-wing">
            <b className="truncate text-[var(--hud-live)]">{ship ? shipPlate(ship).title.toUpperCase() : "NO WING"}</b>
            <span>{ship ? `${shipFile(ship).role.toUpperCase()} · YOURS` : "SELECT"}</span>
          </div>
        </div>
        <div className="hud-orders">
          {([0, 1, 2] as const).map((pace) => (
            <Hit key={pace} className="hud-order" pressed={speed === pace} onClick={() => onSpeed(pace)}>
              {pace === 0 ? "PAUSE" : `${pace}X`}
            </Hit>
          ))}
          <Hit className="hud-order" onClick={onSave}>SAVE</Hit>
          <Hit className="hud-order" onClick={onLoad}>LOAD</Hit>
          {(["move", "patrol", "waypoint", "file", "pack", "stop"] as const).map((command) => (
            <Hit
              key={command}
              className="hud-order"
              pressed={mode === command || (ship != null && (command === "file" || command === "pack") && ship.form === command)}
              disabled={!ship}
              onClick={() => issue(command)}
            >
              {command === "waypoint" ? "WAY" : command.toUpperCase()}
            </Hit>
          ))}
        </div>
        <Hit className="hud-order hud-toggle" pressed={dockOpen} onClick={() => setDockOpen((v) => !v)}>
          {dockOpen ? "HIDE" : "DOCK"}
        </Hit>
        {note ? <p className={`hud-note self-center${bad ? " is-bad" : ""}`}>{note.toUpperCase()}</p> : null}
      </header>

      {mode ? (
        <p className="hud-hint">{mode.toUpperCase()} ARMED · CLICK A WORLD · ENTER CONFIRMS</p>
      ) : null}

      {dockOpen ? (
        <aside className="hud-dock">
          <div className="hud-dock-head">
            <span className="hud-caps text-[10px]">COMMAND DOCK</span>
            <Hit className="hud-order min-h-[28px] min-w-[52px] border-0" onClick={() => setDockOpen(false)}>
              HIDE
            </Hit>
          </div>
          <div className="hud-scroll">
            <Section id="fleets" title="FLEETS" meta={`${mine.length} WINGS`} open={!!open.fleets} onToggle={toggle}>
              {mine.map((f) => {
                const plate = shipPlate(f);
                const file = shipFile(f, world.tech.Propulsion ?? 0, world.tech.Fuel ?? 0);
                return (
                <Nest
                  key={f.id}
                  id={`fleet-${f.id}`}
                  title={plate.title.toUpperCase()}
                  meta={plate.role.toUpperCase()}
                  open={!!nest[`fleet-${f.id}`] || fleetId === f.id}
                  selected={fleetId === f.id}
                  onToggle={toggleNest}
                  onSelect={() => onFocusShip(f.id)}
                >
                  {(
                    [
                      ["VELOCITY", file.velocity],
                      ["ACCELERATION", file.acceleration],
                      ["BOOST", file.boost],
                      ["CARGO", file.cargo],
                      ["EXOSYSTEM", file.exosystem],
                      ["CAPACITY", file.capacity],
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
            </Section>

            <Section id="orders" title="ORDERS" meta={mode ? mode.toUpperCase() : "READY"} open={!!open.orders} onToggle={toggle}>
              {(
                [
                  ["MOVE", "move", "CLICK A WORLD"],
                  ["PATROL", "patrol", "SHUTTLE A POST"],
                  ["WAYPOINT", "waypoint", `${ship?.queue.length ?? 0} QUEUED`],
                  ["FILE", "file", ship?.form === "file" ? "SET" : "LINE"],
                  ["PACK", "pack", ship?.form === "pack" ? "SET" : "BLOCK"],
                  ["STOP", "stop", ship?.eta ? "MOVING" : "HOLDING"],
                ] as const
              ).map(([label, command, meta]) => (
                <Row
                  key={command}
                  title={label}
                  meta={meta}
                  pressed={mode === command || (ship != null && (command === "file" || command === "pack") && ship.form === command)}
                  onClick={() => issue(command)}
                />
              ))}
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

            <Section id="worlds" title="WORLDS" meta={`${yours.length} HELD`} open={!!open.worlds} onToggle={toggle}>
              {yours.map((p) => (
                <Row
                  key={p.id}
                  title={p.name.toUpperCase()}
                  meta={`${p.kind.toUpperCase()} · M${p.mines} L${p.labs} Y${p.yards} G${p.ground}`}
                  pressed={planet?.id === p.id}
                  onClick={() => onLook(p.sunId, p.pj)}
                />
              ))}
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
                (["scout", "fighter", "bomber", "frigate", "colony"] as const).map((hull) => (
                  <Row key={hull} title={hull.toUpperCase()} meta={HULL_COST[hull]} onClick={() => onKeel(hull)} />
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

            <Section id="catalog" title="CATALOG" meta="REF" open={!!open.catalog} onToggle={toggle}>
              <p className="hud-detail">WHITEPAPER PLATES. THESE ROWS ARE REFERENCE, NOT LIVE ORDERS.</p>
              {plates.map((node) => (
                <CatalogNode key={node.id} node={node} nest={nest} onToggle={toggleNest} onDetail={setDetail} />
              ))}
              {detail ? <p className="hud-detail">{detail}</p> : null}
            </Section>
          </div>
        </aside>
      ) : (
        <Hit className="hud-tab" onClick={() => setDockOpen(true)}>
          DOCK
        </Hit>
      )}
    </div>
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

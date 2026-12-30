import { useEffect, useRef, useState } from "react";
import {
  BASE_K,
  GAL_SPAN,
  HOME,
  bodyAt,
  bodyRadius,
  build,
  chartedWorlds,
  commandFleet,
  drawGalaxy,
  drawSunMap,
  flightPath,
  glide,
  layKeel,
  lifeOf,
  makeWorld,
  markOf,
  ownerColor,
  pickBody,
  placeOf,
  scoutDark,
  shipFile,
  shipLabel,
  shipPlate,
  shipSheet,
  bodyLabel,
  sunName,
  sight,
  step,
  stepField,
  study,
  wingKind,
  zoomCap,
  type Fleet,
  type World,
} from "@/wsa/galaxy";
import { Hud } from "@/wsa/hud";
import { hullMark, sealSeed, setSeal, strokeMark, worldMark } from "@/wsa/sigils";

type Mark = { kind: "world"; i: number; j: number } | { kind: "wing"; id: number };
type TouchSet = { send: "tap" | "arm"; drag: "pan" | "box"; camera: "stay" | "follow" };

function loadTouch(): TouchSet {
  try {
    const raw = localStorage.getItem("y10k-touch");
    if (!raw) return { send: "arm", drag: "pan", camera: "stay" };
    const parsed = JSON.parse(raw) as Partial<TouchSet>;
    return {
      send: "arm",
      drag: parsed.drag === "box" ? "box" : "pan",
      camera: parsed.camera === "follow" ? "follow" : "stay",
    };
  } catch {
    return { send: "arm", drag: "pan", camera: "stay" };
  }
}
type ActMenu =
  | { x: number; y: number; kind: "world"; i: number; j: number; name: string; cls?: string }
  | { x: number; y: number; kind: "wing"; id: number; name: string }
  | { x: number; y: number; kind: "board" };

function markKey(mark: Mark) {
  return mark.kind === "wing" ? `w${mark.id}` : `p${mark.i}:${mark.j}`;
}

function wingDuty(wing: Fleet) {
  if (wing.eta <= 0 || wing.ti < 0) return "HOLDING";
  const at = bodyAt(wing.ti, wing.tj);
  return `${wing.stance.toUpperCase()} ${at?.name ?? ""}`.trim();
}

function FileRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="hud-file-row">
      <span>{label}</span>
      <b>{value}</b>
    </div>
  );
}

function SelectionFile({ world, marks, onClose }: { world: World; marks: Mark[]; onClose: () => void }) {
  if (!marks.length) return null;
  if (marks.length === 1) {
    const mark = marks[0];
    if (mark.kind === "wing") {
      const wing = world.fleets.find((f) => f.id === mark.id);
      if (!wing) return null;
      const plate = shipPlate(wing);
      const file = shipFile(wing, world.tech.Propulsion ?? 0, world.tech.Fuel ?? 0);
      const sheet = shipSheet(wing, world);
      const posted = wing.holdI >= 0 ? sunName(wing.holdI) : "—";
      return (
        <aside className="hud-file">
          <div className="hud-file-head">
            <b>{shipLabel(wing)}</b>
            <button type="button" onClick={onClose}>ESC</button>
          </div>
          <FileRow label="TYPE" value={plate.role.toUpperCase()} />
          <FileRow label="CODE" value={plate.code} />
          <FileRow label="OWNER" value={wing.owner.toUpperCase()} />
          <FileRow label="DUTY" value={wingDuty(wing)} />
          <FileRow label="POSTED" value={posted.toUpperCase()} />
          <FileRow label="FORM" value={wing.form.toUpperCase()} />
          <FileRow label="VELOCITY" value={String(file.velocity)} />
          <FileRow label="CARGO" value={String(file.cargo)} />
          <FileRow label="CAPACITY" value={String(file.capacity)} />
          <FileRow label="EXOSYSTEM" value={String(file.exosystem)} />
          <FileRow label="HULLS" value={`S${wing.scout} F${wing.fighter} B${wing.bomber} R${wing.frigate} C${wing.colony}`} />
          <FileRow label="LANE" value={wing.lane?.length ? `${wing.lane.length} STARS` : sheet.posted ? "DIRECT" : "—"} />
        </aside>
      );
    }
    const at = bodyAt(mark.i, mark.j);
    if (!at) return null;
    const row = world.planets.find((p) => p.sunId === mark.i && p.pj === mark.j && p.body === "planet");
    const life = row?.life ?? lifeOf(at.hue, at.size);
    const claim = standing(world, row?.owner ?? "", row);
    const word = claim === "yours" ? "YOURS" : claim === "hostile" ? "ADVERSARY" : claim === "neutral" ? "NEUTRAL" : claim === "used" ? "USED" : "EMPTY";
    return (
      <aside className="hud-file">
        <div className="hud-file-head">
          <b>{at.name.toUpperCase()}</b>
          <button type="button" onClick={onClose}>ESC</button>
        </div>
        <FileRow label="TYPE" value={bodyLabel(at.kind, at.hue).toUpperCase()} />
        <FileRow label="KIND" value={at.kind.toUpperCase()} />
        <FileRow label="STAR" value={sunName(mark.i).toUpperCase()} />
        <FileRow label="STANDING" value={word} />
        <FileRow label="LIFE" value={String(life)} />
        <FileRow label="HUE" value={at.hue.toUpperCase()} />
        <FileRow label="SIZE" value={String(at.size)} />
        <FileRow label="OWNER" value={(row?.owner || "NONE").toUpperCase()} />
        <FileRow label="WORKS" value={`M${row?.mines ?? 0} L${row?.labs ?? 0} Y${row?.yards ?? 0} G${row?.ground ?? 0}`} />
        <FileRow label="PEOPLE" value={String(row?.pop ?? 0)} />
      </aside>
    );
  }
  const wings = marks.filter((m) => m.kind === "wing").map((m) => world.fleets.find((f) => f.id === (m as { id: number }).id)).filter((f): f is Fleet => !!f);
  const worlds = marks.filter((m) => m.kind === "world");
  const wingGroups = new Map<string, Fleet[]>();
  for (const wing of wings) {
    const key = wingKind(wing);
    wingGroups.set(key, [...(wingGroups.get(key) ?? []), wing]);
  }
  const worldGroups = new Map<string, { name: string; kind: string }[]>();
  for (const mark of worlds) {
    if (mark.kind !== "world") continue;
    const at = bodyAt(mark.i, mark.j);
    const key = at ? bodyLabel(at.kind, at.hue) : "world";
    worldGroups.set(key, [...(worldGroups.get(key) ?? []), { name: at?.name ?? "WORLD", kind: at?.kind ?? "world" }]);
  }
  return (
    <aside className="hud-file">
      <div className="hud-file-head">
        <b>{`${marks.length} SELECTED`}</b>
        <button type="button" onClick={onClose}>ESC</button>
      </div>
      {[...wingGroups.entries()].map(([key, list]) => (
        <div key={key} className="hud-file-group">
          <span>{`${key.toUpperCase()} · ${list.length}`}</span>
          {list.slice(0, 6).map((wing) => (
            <em key={wing.id}>{shipPlate(wing).code}</em>
          ))}
          {list.length > 6 ? <em>{`+${list.length - 6}`}</em> : null}
        </div>
      ))}
      {[...worldGroups.entries()].map(([key, list]) => (
        <div key={key} className="hud-file-group">
          <span>{`${key.toUpperCase()} · ${list.length}`}</span>
          {list.slice(0, 6).map((row, n) => (
            <em key={`${row.name}-${n}`}>{row.name.toUpperCase()}</em>
          ))}
          {list.length > 6 ? <em>{`+${list.length - 6}`}</em> : null}
        </div>
      ))}
    </aside>
  );
}

function standing(world: World, owner: string, row?: { mines: number; labs: number; yards: number; ground: number } | null) {
  if (!owner) {
    if (row && row.mines + row.labs + row.yards + row.ground > 0) return "used";
    return "empty";
  }
  if (owner === world.you) return "yours";
  if (owner === world.ally) return "neutral";
  if (world.war.includes(owner) || world.rivals.some((r) => r.name === owner)) return "hostile";
  return "neutral";
}

function paintClaim(ctx: CanvasRenderingContext2D, at: { sx: number; sy: number }, radius: number, claim: string) {
  const r = Math.max(6, radius + 3);
  ctx.beginPath();
  ctx.arc(at.sx, at.sy, r, 0, Math.PI * 2);
  if (claim === "yours") {
    ctx.strokeStyle = "rgba(143,208,255,0.95)";
    ctx.lineWidth = 1.6;
    ctx.stroke();
  } else if (claim === "hostile") {
    ctx.strokeStyle = "rgba(210,74,58,0.95)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
  } else if (claim === "neutral") {
    ctx.strokeStyle = "rgba(224,193,90,0.8)";
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 3]);
    ctx.stroke();
    ctx.setLineDash([]);
  } else if (claim === "used") {
    ctx.strokeStyle = "rgba(180,180,180,0.7)";
    ctx.lineWidth = 1;
    ctx.setLineDash([1, 3]);
    ctx.stroke();
    ctx.setLineDash([]);
  } else {
    ctx.strokeStyle = "rgba(160,168,176,0.35)";
    ctx.lineWidth = 1;
    ctx.stroke();
  }
}

function worldTag(world: World, i: number, j: number) {
  const row = world.planets.find((p) => p.sunId === i && p.pj === j && p.body === "planet");
  const at = bodyAt(i, j);
  const life = row?.life ?? (at ? lifeOf(at.hue, at.size) : 0);
  const claim = standing(world, row?.owner ?? "", row);
  const word = claim === "yours" ? "YOURS" : claim === "hostile" ? "ADVERSARY" : claim === "neutral" ? "NEUTRAL" : claim === "used" ? "USED" : "EMPTY";
  return `${word} · LIFE ${life}`;
}

function travelOffers(world: World, wings: Fleet[], i: number, j: number) {
  // Built: the menu is the ships you already selected, against the thing you held.
  const row = world.planets.find((p) => p.sunId === i && p.pj === j && p.body === "planet");
  const claim = standing(world, row?.owner ?? "", row);
  const colony = wings.filter((f) => f.colony > 0);
  const guns = wings.filter((f) => f.fighter + f.bomber + f.frigate > 0);
  const scouts = wings.filter((f) => f.scout > 0 && f.fighter + f.bomber + f.frigate + f.colony < 1);
  const word = (list: Fleet[]) => (list.length === 1 ? shipLabel(list[0]) : `${list.length} SHIPS`);
  const offers: { label: string; go: string }[] = [];
  if (!wings.length) return [{ label: "TAP A SHIP FIRST", go: "" }, { label: "SELECT", go: "select-world" }];
  const open = claim === "empty" || claim === "used";
  if (colony.length && open) offers.push({ label: `COLONIZE · ${word(colony)}`, go: "colonize" });
  if (colony.length && guns.length && open) offers.push({ label: "COLONIZE AND ESCORT", go: "escort" });
  if (guns.length && claim === "hostile") offers.push({ label: `SIEGE · ${word(guns)}`, go: "siege" });
  if (scouts.length) offers.push({ label: `SCOUT · ${word(scouts)}`, go: "scout" });
  if (colony.length && claim === "hostile") offers.push({ label: "A COLONY SHIP DOES NOT SIEGE", go: "" });
  offers.push({ label: `MOVE · ${word(wings)}`, go: "move" });
  offers.push({ label: "PATROL", go: "patrol" });
  return offers;
}

function spotOf(world: World, mark: Mark) {
  if (mark.kind === "wing") {
    const wing = world.fleets.find((f) => f.id === mark.id);
    return wing ? { x: wing.x, y: wing.y } : null;
  }
  const at = bodyAt(mark.i, mark.j);
  return at ? { x: at.x, y: at.y } : null;
}

function rideSpot(world: World, mark: Mark) {
  if (mark.kind === "wing") {
    const wing = world.fleets.find((f) => f.id === mark.id);
    if (!wing) return null;
    if (wing.eta <= 0 && wing.holdI >= 0) {
      const at = bodyAt(wing.holdI, wing.holdJ);
      if (at) return at;
    }
    return { x: wing.x, y: wing.y };
  }
  return spotOf(world, mark);
}

export function View() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cam = useRef({ x: 0, y: 0, k: 90, drag: false, lx: 0, ly: 0, moved: false });
  const dayRef = useRef(0);
  const follow = useRef(true);
  const peek = useRef(false);
  const sysRef = useRef<{ i: number; j: number; body: number } | null>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinchRef = useRef<{ dist: number; k: number } | null>(null);
  const holdTimer = useRef<number | null>(null);
  const holdFired = useRef(false);
  const [world, setWorld] = useState<World>(() => makeWorld("Milky Way"));
  const home0 = world.planets.find((p) => p.owner === "You");
  const wing0 = world.fleets.find((f) => f.owner === world.you);
  const startMark: Mark = wing0 ? { kind: "wing", id: wing0.id } : home0 ? { kind: "world", i: home0.sunId, j: home0.pj } : { kind: "world", i: 0, j: 0 };
  const [sel, setSel] = useState<{ i: number; j: number } | null>(home0 ? { i: home0.sunId, j: home0.pj } : null);
  const [planetId, setPlanetId] = useState<number | null>(home0?.id ?? null);
  const [fleetId, setFleetId] = useState<number | null>(wing0?.id ?? null);
  const [marks, setMarks] = useState<Mark[]>([startMark]);
  const [look, setLook] = useState<Mark | null>(startMark);
  const marksRef = useRef<Mark[]>([startMark]);
  const lookRef = useRef<Mark | null>(startMark);
  const rideRef = useRef<{ mark: Mark | null; x: number; y: number }>({ mark: null, x: 0, y: 0 });
  const [menu, setMenu] = useState<ActMenu | null>(null);
  const [fileOn, setFileOn] = useState(true);
  const [target, setTarget] = useState<{ i: number; j: number } | null>(null);
  const clickRef = useRef<Mark | null>(null);
  const suppressMenu = useRef(false);
  const targetRef = useRef<{ i: number; j: number } | null>(null);
  const [touch, setTouch] = useState<TouchSet>(loadTouch);
  const [touchOpen, setTouchOpen] = useState(false);
  const touchRef = useRef(touch);
  touchRef.current = touch;
  const boxRef = useRef<{ x: number; y: number; u: number; v: number; live: boolean } | null>(null);
  const lastTap = useRef({ t: 0, key: "" });
  const [groups, setGroups] = useState<(number | null)[]>(() => {
    const id = world.fleets.find((f) => f.owner === world.you)?.id ?? null;
    return [id, null, null, null, null, null, null, null, null];
  });
  const [mode, setMode] = useState<"move" | "patrol" | "waypoint" | "attack" | null>(null);
  const [speed, setSpeed] = useState<0 | 1 | 2>(1);
  const worldRef = useRef(world);
  const pausedRef = useRef(false);
  const speedRef = useRef(1);
  const pick = useRef({ planetId: null as number | null, fleetId: null as number | null });
  const selRef = useRef<{ i: number; j: number } | null>(null);

  useEffect(() => {
    pick.current = { planetId, fleetId };
    selRef.current = sel;
  }, [planetId, fleetId, sel]);

  useEffect(() => {
    const home = world.planets.find((p) => p.owner === world.you);
    const at = home && home.sunId >= 0 ? bodyAt(home.sunId, home.pj) : null;
    cam.current.x = at?.x ?? HOME.x;
    cam.current.y = at?.y ?? HOME.y;
    cam.current.k = BASE_K * 8;
    if (home) {
      sysRef.current = { i: home.sunId, j: 0, body: home.pj };
      follow.current = touchRef.current.camera === "follow";
    }
  }, [world.galaxy]);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const onWheel = (e: WheelEvent) => {
      const rect = c.getBoundingClientRect();
      if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) return;
      e.preventDefault();
      const mx = e.clientX - rect.left - rect.width / 2;
      const my = e.clientY - rect.top - rect.height / 2;
      const z = cam.current.k;
      const { kMin, kMax } = zoomCap(rect.width, rect.height);
      const nz = Math.min(kMax, Math.max(kMin, z * (e.deltaY > 0 ? 1 / 1.18 : 1.18)));
      cam.current.x += mx / z - mx / nz;
      cam.current.y += my / z - my / nz;
      cam.current.k = nz;
    };
    window.addEventListener("wheel", onWheel, { passive: false, capture: true });
    return () => window.removeEventListener("wheel", onWheel, { capture: true });
  }, [world.galaxy]);

  useEffect(() => {
    let raf = 0;
    let acc = 0;
    let wall = Date.now();
    const loop = () => {
      const now = Date.now();
      const gap = Math.min(120, Math.max(0, (now - wall) / 1000));
      wall = now;
      if (speedRef.current > 0 && gap > 0) {
        const pace = speedRef.current;
        let left = gap * pace;
        let stepped = false;
        while (left > 0.0001) {
          const dt = Math.min(0.05, left);
          left -= dt;
          dayRef.current += dt * (0.25 / 3600) * 2;
          const canvas = canvasRef.current;
          if (canvas) stepField(dt * 0.22, cam.current, canvas.clientWidth, canvas.clientHeight);
          worldRef.current = glide(worldRef.current, dayRef.current, dt * 1.2);
          acc += dt;
          if (acc >= 60) {
            acc -= 60;
            worldRef.current = step(worldRef.current);
            stepped = true;
          }
        }
        if (stepped) setWorld(worldRef.current);
      }
      const mark = lookRef.current ?? rideRef.current.mark;
      if (mark) {
        const at = rideSpot(worldRef.current, mark);
        if (at && Number.isFinite(at.x) && Number.isFinite(at.y)) {
          const same = rideRef.current.mark && markKey(rideRef.current.mark) === markKey(mark);
          const dx = at.x - rideRef.current.x;
          const dy = at.y - rideRef.current.y;
          if (!peek.current && same && Math.hypot(dx, dy) < 80) {
            cam.current.x += dx;
            cam.current.y += dy;
          }
          if (!peek.current && follow.current) {
            cam.current.x += (at.x - cam.current.x) * 0.18;
            cam.current.y += (at.y - cam.current.y) * 0.18;
          }
          rideRef.current = { mark, x: at.x, y: at.y };
        }
      }
      paint();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [world.galaxy]);

  const paint = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (w < 2 || h < 2) return;
    const bw = Math.floor(w * dpr);
    const bh = Math.floor(h * dpr);
    if (canvas.width !== bw || canvas.height !== bh) {
      canvas.width = bw;
      canvas.height = bh;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = "#05070c";
    ctx.fillRect(0, 0, w, h);
    const { kMin } = zoomCap(w, h);
    if (cam.current.k < kMin) cam.current.k = kMin;
    const { x: cx, y: cy, k } = cam.current;
    const wld = worldRef.current;
    const seen = sight(wld);
    const sigil = sealSeed(wld);
    drawGalaxy(ctx, { x: cx, y: cy, k }, w, h, seen, sigil);
    const { fleetId: fid } = pick.current;
    const screen = (wx: number, wy: number) => ({ sx: (wx - cx) * k + w / 2, sy: (wy - cy) * k + h / 2 });
    const known = new Set(seen);
    for (const f of wld.fleets) {
      if (f.owner !== wld.you && !known.has(String(f.holdI)) && !known.has(String(f.ti))) continue;
      const a = screen(f.x, f.y);
      if (f.eta > 0) {
        const path = flightPath(f);
        const end = path[path.length - 1] ?? { x: f.tx, y: f.ty };
        const b = screen(end.x, end.y);
        const yours = f.owner === wld.you;
        ctx.save();
        ctx.setLineDash(yours ? [2, 3] : []);
        ctx.strokeStyle = yours ? "rgba(230,230,230,0.9)" : "#e23b32";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        for (const hop of path) {
          const p = screen(hop.x, hop.y);
          ctx.lineTo(p.sx, p.sy);
        }
        ctx.stroke();
        ctx.setLineDash([]);
        if (!yours) {
          const ang = Math.atan2(b.sy - a.sy, b.sx - a.sx);
          ctx.fillStyle = "#e23b32";
          for (const t of [0.35, 0.62]) {
            const x = a.sx + (b.sx - a.sx) * t;
            const y = a.sy + (b.sy - a.sy) * t;
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(ang);
            ctx.beginPath();
            ctx.moveTo(4, 0);
            ctx.lineTo(-3, -2);
            ctx.lineTo(-1.5, 0);
            ctx.lineTo(-3, 2);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
          }
        }
        for (const hop of path) {
          const p = screen(hop.x, hop.y);
          ctx.strokeStyle = yours ? "rgba(230,230,230,0.9)" : "#e23b32";
          ctx.strokeRect(p.sx - 3, p.sy - 3, 6, 6);
        }
        ctx.restore();
      }
      const picked = new Set(marksRef.current.filter((m) => m.kind === "wing").map((m) => m.id));
      drawWing(ctx, a.sx, a.sy, ownerColor(f.owner), f.id === fid || picked.has(f.id), markOf(f), sigil);
      if (f.owner === wld.you && picked.has(f.id)) {
        const plate = shipPlate(f);
        ctx.save();
        ctx.strokeStyle = "#8fd0ff";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(a.sx - 16, a.sy - 12, 32, 24);
        ctx.font = "12px ui-monospace, monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "bottom";
        ctx.fillStyle = "#d7e6f2";
        ctx.fillText(plate.code, a.sx, a.sy - 16);
        ctx.restore();
      }
    }
    const mark = selRef.current;
    if (mark) {
      const at = bodyAt(mark.i, mark.j);
      if (at) {
        const p = screen(at.x, at.y);
        ctx.strokeStyle = "#e6e6e6";
        ctx.lineWidth = 1;
        const s = 11;
        const c = 5;
        const corners: [number, number, number, number][] = [
          [-s, -s, 1, 1],
          [s, -s, -1, 1],
          [-s, s, 1, -1],
          [s, s, -1, -1],
        ];
        for (const [ox, oy, dx, dy] of corners) {
          ctx.beginPath();
          ctx.moveTo(p.sx + ox, p.sy + oy + dy * c);
          ctx.lineTo(p.sx + ox, p.sy + oy);
          ctx.lineTo(p.sx + ox + dx * c, p.sy + oy);
          ctx.stroke();
        }
        if (at.kind !== "star") strokeMark(ctx, p.sx, p.sy - 18, 8, worldMark(at.kind), "#e6e6e6");
      }
    }
    for (const held of wld.planets) {
      if (!held.owner || held.sunId < 0) continue;
      paintClaim(ctx, screen(held.sx, held.sy), bodyRadius(held.sunId, held.pj, k), standing(wld, held.owner, held));
    }
    for (const open of chartedWorlds(wld)) {
      const at = bodyAt(open.i, open.j);
      const row = wld.planets.find((p) => p.sunId === open.i && p.pj === open.j);
      if (!at || (open.owner && row?.owner)) continue;
      paintClaim(ctx, screen(at.x, at.y), bodyRadius(open.i, open.j, k), standing(wld, open.owner, row));
    }
    ctx.font = "11px ui-monospace, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    const labeled = new Set<string>();
    const paintName = (i: number, j: number, name: string, on: boolean) => {
      const at = bodyAt(i, j);
      if (!at) return;
      const key = `${i}:${j}`;
      if (labeled.has(key)) return;
      labeled.add(key);
      const p = screen(at.x, at.y);
      ctx.globalAlpha = on ? 0.95 : 0.38;
      ctx.fillStyle = on ? "#d7e6f2" : "#9aa3ad";
      ctx.fillText(name, p.sx, p.sy - bodyRadius(i, j, k) - 4);
    };
    for (const held of wld.planets) {
      if (held.owner !== wld.you || held.sunId < 0) continue;
      const on = !!mark && mark.i === held.sunId && mark.j === held.pj;
      paintName(held.sunId, held.pj, held.name, on);
    }
    if (mark && mark.j >= 0) {
      const at = bodyAt(mark.i, mark.j);
      if (at) paintName(mark.i, mark.j, at.name, true);
    }
    ctx.globalAlpha = 1;
    const box = boxRef.current;
    if (box?.live) {
      ctx.fillStyle = "rgba(143,208,255,0.14)";
      ctx.fillRect(box.x, box.y, box.u - box.x, box.v - box.y);
      ctx.strokeStyle = "#8fd0ff";
      ctx.lineWidth = 1;
      ctx.strokeRect(box.x, box.y, box.u - box.x, box.v - box.y);
    }
    ctx.textAlign = "start";
    ctx.textBaseline = "alphabetic";
    const mineWorlds = wld.planets.filter((p) => p.owner === wld.you && p.body === "planet" && Number.isFinite(p.sx));
    if (mineWorlds.length > 1) {
      ctx.save();
      ctx.strokeStyle = "rgba(143,208,255,0.35)";
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 7]);
      ctx.beginPath();
      mineWorlds.forEach((p, i) => {
        const s = screen(p.sx, p.sy);
        if (i === 0) ctx.moveTo(s.sx, s.sy);
        else ctx.lineTo(s.sx, s.sy);
      });
      ctx.closePath();
      ctx.stroke();
      ctx.setLineDash([]);
      const leg = (performance.now() / 9000) % mineWorlds.length;
      const i0 = Math.floor(leg);
      const hop = leg - i0;
      const a = mineWorlds[i0];
      const b = mineWorlds[(i0 + 1) % mineWorlds.length];
      const sa = screen(a.sx, a.sy);
      const sb = screen(b.sx, b.sy);
      ctx.fillStyle = "#d7e6f2";
      ctx.fillRect(sa.sx + (sb.sx - sa.sx) * hop - 1.5, sa.sy + (sb.sy - sa.sy) * hop - 1.5, 3, 3);
      ctx.restore();
    }
    drawMini(ctx, w, h, cx, cy, k, seen);
  };

  const worldPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const k = cam.current.k;
    return {
      x: (e.clientX - rect.left - rect.width / 2) / k + cam.current.x,
      y: (e.clientY - rect.top - rect.height / 2) / k + cam.current.y,
      px: e.clientX - rect.left,
      py: e.clientY - rect.top,
    };
  };

  const onDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (holdTimer.current != null) {
      window.clearTimeout(holdTimer.current);
      holdTimer.current = null;
    }
    holdFired.current = false;
    const mouse = e.pointerType === "mouse";
    if (e.button === 1 || e.button === 2) {
      pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
      cam.current.drag = e.button === 1;
      cam.current.moved = false;
      cam.current.lx = e.clientX;
      cam.current.ly = e.clientY;
      boxRef.current = null;
      e.currentTarget.setPointerCapture(e.pointerId);
      return;
    }
    if (e.button !== 0) return;
    setMenu(null);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const boxing = mouse || touchRef.current.drag === "box";
    cam.current.drag = pointers.current.size < 2 && !boxing;
    cam.current.moved = false;
    cam.current.lx = e.clientX;
    cam.current.ly = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
    if (boxing && pointers.current.size < 2) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      boxRef.current = { x, y, u: x, v: y, live: false };
    } else {
      boxRef.current = null;
    }
    if (e.pointerType === "touch" || e.pointerType === "pen") {
      const canvas = e.currentTarget;
      const clientX = e.clientX;
      const clientY = e.clientY;
      holdTimer.current = window.setTimeout(() => {
        holdTimer.current = null;
        if (pointers.current.size !== 1) return;
        holdFired.current = true;
        cam.current.moved = true;
        cam.current.drag = false;
        openAt(canvas, clientX, clientY);
      }, 480);
    }
  };
  const onMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size >= 2) {
      boxRef.current = null;
      if (holdTimer.current != null) {
        window.clearTimeout(holdTimer.current);
        holdTimer.current = null;
      }
      const pts = [...pointers.current.values()];
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      if (dist < 28) return;
      if (!pinchRef.current || pinchRef.current.dist < 28) pinchRef.current = { dist, k: cam.current.k };
      const rect = e.currentTarget.getBoundingClientRect();
      const { kMin, kMax } = zoomCap(rect.width, rect.height);
      const prev = cam.current.k;
      const ratio = Math.min(1.35, Math.max(1 / 1.35, dist / pinchRef.current.dist));
      const nz = Math.min(kMax, Math.max(kMin, pinchRef.current.k * ratio));
      pinchRef.current = { dist, k: nz };
      const mx = (pts[0].x + pts[1].x) / 2 - rect.left - rect.width / 2;
      const my = (pts[0].y + pts[1].y) / 2 - rect.top - rect.height / 2;
      cam.current.x += mx / prev - mx / nz;
      cam.current.y += my / prev - my / nz;
      cam.current.k = nz;
      cam.current.moved = true;
      follow.current = false;
      peek.current = true;
      return;
    }
    if (boxRef.current) {
      const rect = e.currentTarget.getBoundingClientRect();
      boxRef.current.u = e.clientX - rect.left;
      boxRef.current.v = e.clientY - rect.top;
      if (Math.hypot(boxRef.current.u - boxRef.current.x, boxRef.current.v - boxRef.current.y) > 16) {
        boxRef.current.live = true;
        cam.current.moved = true;
      }
      return;
    }
    if (!cam.current.drag) return;
    const dx = e.clientX - cam.current.lx;
    const dy = e.clientY - cam.current.ly;
    if (Math.hypot(dx, dy) > 14) {
      cam.current.moved = true;
      follow.current = false;
      peek.current = true;
      if (holdTimer.current != null) {
        window.clearTimeout(holdTimer.current);
        holdTimer.current = null;
      }
    }
    if (!cam.current.moved) return;
    cam.current.x -= dx / cam.current.k;
    cam.current.y -= dy / cam.current.k;
    cam.current.lx = e.clientX;
    cam.current.ly = e.clientY;
  };
  const onUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (holdTimer.current != null) {
      window.clearTimeout(holdTimer.current);
      holdTimer.current = null;
    }
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2) pinchRef.current = null;
    cam.current.drag = false;
    peek.current = false;
    if (e.button === 1 || e.button === 2) {
      const moved = cam.current.moved;
      if (e.button === 2 && moved) suppressMenu.current = true;
      if (e.button === 2 && !moved) {
        suppressMenu.current = true;
        openAt(e.currentTarget, e.clientX, e.clientY);
      }
      return;
    }
    const boxed = boxRef.current;
    boxRef.current = null;
    if (holdFired.current) {
      holdFired.current = false;
      return;
    }
    if (boxed?.live) {
      const x0 = Math.min(boxed.x, boxed.u);
      const y0 = Math.min(boxed.y, boxed.v);
      const x1 = Math.max(boxed.x, boxed.u);
      const y1 = Math.max(boxed.y, boxed.v);
      const rect = e.currentTarget.getBoundingClientRect();
      const k = cam.current.k;
      const add = e.shiftKey || e.metaKey;
      const ids = worldRef.current.fleets.filter((f) => {
        if (f.owner !== worldRef.current.you) return false;
        const sx = (f.x - cam.current.x) * k + rect.width / 2;
        const sy = (f.y - cam.current.y) * k + rect.height / 2;
        return sx >= x0 && sx <= x1 && sy >= y0 && sy <= y1;
      }).map((f) => f.id);
      const wingMarks: Mark[] = ids.map((id) => ({ kind: "wing", id }));
      const worldMarks: Mark[] = worldRef.current.planets.filter((p) => {
        if (p.owner !== worldRef.current.you || p.body !== "planet") return false;
        const sx = (p.sx - cam.current.x) * k + rect.width / 2;
        const sy = (p.sy - cam.current.y) * k + rect.height / 2;
        return sx >= x0 && sx <= x1 && sy >= y0 && sy <= y1;
      }).map((p) => ({ kind: "world" as const, i: p.sunId, j: p.pj }));
      const fresh = [...wingMarks, ...worldMarks];
      const prev = add ? marksRef.current : [];
      const seen = new Set<string>();
      const next = [...prev, ...fresh].filter((m) => {
        const key = markKey(m);
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
      if (!next.length && !add) {
        sync([], null, false);
        clickRef.current = null;
        return;
      }
      if (next.length) {
        const lookAt = next.find((m) => m.kind === "wing") ?? next[0];
        clickRef.current = lookAt;
        sync(next, lookAt, false);
      }
      return;
    }
    if (e.button !== 0 || cam.current.moved || e.detail > 2) return;
    const { x, y } = worldPos(e);
    const wld = worldRef.current;
    const k = cam.current.k;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    let bestF: Fleet | null = null;
    let bestD = 36 * 36;
    for (const f of wld.fleets) {
      if (f.owner !== wld.you) continue;
      const sx = (f.x - cam.current.x) * k + rect.width / 2;
      const sy = (f.y - cam.current.y) * k + rect.height / 2;
      const d = (sx - px) ** 2 + (sy - py) ** 2;
      if (d < bestD) {
        bestD = d;
        bestF = f;
      }
    }
    const add = e.shiftKey || e.metaKey;
    if (e.detail === 2 && bestF) {
      const kind = wingKind(bestF);
      const same = wld.fleets.filter((f) => {
        if (f.owner !== wld.you || wingKind(f) !== kind) return false;
        const sx = (f.x - cam.current.x) * k + rect.width / 2;
        const sy = (f.y - cam.current.y) * k + rect.height / 2;
        return sx >= 0 && sx <= rect.width && sy >= 0 && sy <= rect.height;
      });
      const next = same.map((f) => ({ kind: "wing" as const, id: f.id }));
      clickRef.current = { kind: "wing", id: bestF.id };
      sync(next, { kind: "wing", id: bestF.id }, false);
      return;
    }
    const hit = pickBody(x, y, 36 / Math.max(k, 0.001), sight(wld));
    const selected = marksRef.current.filter((m) => m.kind === "wing");
    if (bestF && !mode) {
      clickRef.current = { kind: "wing", id: bestF.id };
      targetRef.current = null;
      setTarget(null);
      choose({ kind: "wing", id: bestF.id }, add);
      setMode(null);
      return;
    }
    if (hit && hit.j >= 0 && mode && selected.length && !add) {
      for (const mark of selected) if (mark.kind === "wing") give(mode, mark.id, hit.i, hit.j);
      setMode(null);
      return;
    }
    if (hit && hit.j >= 0 && selected.length) {
      clickRef.current = { kind: "world", i: hit.i, j: hit.j };
      targetRef.current = { i: hit.i, j: hit.j };
      setTarget({ i: hit.i, j: hit.j });
      setSel({ i: hit.i, j: hit.j });
      selRef.current = { i: hit.i, j: hit.j };
      return;
    }
    if (bestF) {
      clickRef.current = { kind: "wing", id: bestF.id };
      choose({ kind: "wing", id: bestF.id }, add);
      setMode(null);
      return;
    }
    if (hit && hit.j >= 0) {
      clickRef.current = { kind: "world", i: hit.i, j: hit.j };
      choose({ kind: "world", i: hit.i, j: hit.j }, add);
      return;
    }
    if (!add && !mode) {
      sync([], null, false);
      clickRef.current = null;
    }
  };

  const mine = world.fleets.filter((f) => f.owner === world.you);
  const pickedMarks = marks.filter((m) => m.kind === "wing");
  const ship = pickedMarks.length ? mine.find((f) => f.id === (pickedMarks[pickedMarks.length - 1] as { id: number }).id) ?? null : null;
  const picked = (() => {
    if (pickedMarks.length === 1 && ship) return shipLabel(ship);
    if (pickedMarks.length > 1) return `${pickedMarks.length} WINGS`;
    if (look?.kind === "world") return (bodyAt(look.i, look.j)?.name ?? "WORLD").toUpperCase();
    return "NOTHING SELECTED";
  })();
  const moving = pickedMarks.some((m) => m.kind === "wing" && world.fleets.some((f) => f.id === m.id && f.eta > 0));
  const motion = pickedMarks.length === 0 ? "TAP A SHIP" : moving ? "MOVING" : "HOLD FOR ORDERS";
  const sync = (next: Mark[], lookAt: Mark | null, center = touchRef.current.camera === "follow") => {
    const anchor = lookAt ?? lookRef.current;
    marksRef.current = next;
    lookRef.current = anchor;
    setMarks(next);
    setLook(anchor);
    if (next.length) setFileOn(true);
    peek.current = false;
    follow.current = center;
    const wing = [...next].reverse().find((m) => m.kind === "wing");
    if (wing && wing.kind === "wing") setFleetId(wing.id);
    const worldMark = [...next].reverse().find((m) => m.kind === "world");
    if (worldMark && worldMark.kind === "world") {
      setSel({ i: worldMark.i, j: worldMark.j });
      selRef.current = { i: worldMark.i, j: worldMark.j };
      sysRef.current = { i: worldMark.i, j: 0, body: worldMark.j };
      const owned = worldRef.current.planets.find((p) => p.sunId === worldMark.i && p.pj === worldMark.j && p.owner === worldRef.current.you);
      setPlanetId(owned ? owned.id : null);
    }
    if (center && anchor) {
      const at = rideSpot(worldRef.current, anchor);
      if (at) {
        cam.current.x = at.x;
        cam.current.y = at.y;
        rideRef.current = { mark: anchor, x: at.x, y: at.y };
      }
    }
  };
  const choose = (mark: Mark, add: boolean) => {
    const prev = marksRef.current;
    const key = markKey(mark);
    const next = !add
      ? [mark]
      : prev.some((m) => markKey(m) === key)
        ? prev.filter((m) => markKey(m) !== key)
        : [...prev, mark];
    const kept = lookRef.current && next.some((m) => markKey(m) === markKey(lookRef.current as Mark)) ? lookRef.current : null;
    const again = lastTap.current.key === key && performance.now() - lastTap.current.t < 380;
    lastTap.current = { t: performance.now(), key };
    const lookAt = !add ? mark : kept ?? [...next].reverse().find((m) => m.kind === "world") ?? next[next.length - 1] ?? lookRef.current;
    sync(next, lookAt, again || touchRef.current.camera === "follow");
  };
  const focusShip = (id: number) => {
    targetRef.current = null;
    setTarget(null);
    const mark: Mark = { kind: "wing", id };
    sync([mark], mark, true);
  };
  const markWorld = (i: number, j: number, center = false) => {
    const worldMark: Mark = { kind: "world", i, j };
    const wings = marksRef.current.filter((m) => m.kind === "wing");
    sync(wings.length ? [...wings, worldMark] : [worldMark], worldMark, center);
  };
  const give = (command: "move" | "patrol" | "waypoint" | "stop" | "file" | "pack" | "attack", id: number, i = -1, j = -1) => {
    const result = commandFleet(worldRef.current, id, command, i, j);
    worldRef.current = result.world;
    setWorld(result.world);
    if (!result.ok) return false;
    setFleetId(id);
    if (i >= 0) {
      setSel({ i, j });
      sysRef.current = { i, j: 0, body: j };
    }
    return true;
  };
  const confirm = () => {
    if (!mode || !ship || !sel || sel.j < 0) return;
    if (give(mode, ship.id, sel.i, sel.j)) setMode(null);
  };
  const note = world.log[0]?.replace(/^t\d+ /, "") ?? "";
  const bad = /^(no |not |empty |already |bad )/.test(note);
  const yours = world.planets.filter((p) => p.owner === world.you && p.body === "planet");
  const held = yours.find((p) => p.id === planetId) ?? yours[0] ?? null;
  const only = (mark: Mark) => {
    clickRef.current = mark;
    if (mark.kind === "wing") {
      focusShip(mark.id);
      return;
    }
    sync([mark], mark, false);
  };
  const lookAtWorld = (sunId: number, pj: number) => markWorld(sunId, pj, false);
  const openAt = (canvas: HTMLCanvasElement, clientX: number, clientY: number) => {
    const rect = canvas.getBoundingClientRect();
    const px = clientX - rect.left;
    const py = clientY - rect.top;
    const k = cam.current.k;
    const x = (px - rect.width / 2) / k + cam.current.x;
    const y = (py - rect.height / 2) / k + cam.current.y;
    const wld = worldRef.current;
    let bestF: Fleet | null = null;
    let bestD = 36 * 36;
    for (const f of wld.fleets) {
      if (f.owner !== wld.you) continue;
      const sx = (f.x - cam.current.x) * k + rect.width / 2;
      const sy = (f.y - cam.current.y) * k + rect.height / 2;
      const d = (sx - px) ** 2 + (sy - py) ** 2;
      if (d < bestD) {
        bestD = d;
        bestF = f;
      }
    }
    const spot = { x: Math.min(px, rect.width - 228), y: Math.min(py, rect.height - 40) };
    if (bestF) {
      setMenu({ ...spot, kind: "wing", id: bestF.id, name: shipLabel(bestF) });
      return;
    }
    const hit = pickBody(x, y, 48 / Math.max(k, 0.001), sight(wld));
    if (hit && hit.j >= 0) {
      setMenu({ ...spot, kind: "world", i: hit.i, j: hit.j, name: hit.code });
      return;
    }
    setMenu({ ...spot, kind: "board" });
  };
  const openMark = (mark: Mark) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const at = spotOf(worldRef.current, mark);
    if (!at) return;
    const rect = canvas.getBoundingClientRect();
    const k = cam.current.k;
    const px = (at.x - cam.current.x) * k + rect.width / 2;
    const py = (at.y - cam.current.y) * k + rect.height / 2;
    const spot = { x: Math.min(Math.max(8, px), rect.width - 228), y: Math.min(Math.max(8, py), rect.height - 40) };
    if (mark.kind === "wing") {
      const wing = worldRef.current.fleets.find((f) => f.id === mark.id);
      if (!wing) return;
      setMenu({ ...spot, kind: "wing", id: wing.id, name: shipLabel(wing) });
      return;
    }
    const body = bodyAt(mark.i, mark.j);
    setMenu({ ...spot, kind: "world", i: mark.i, j: mark.j, name: body?.name ?? "WORLD" });
  };
  const openFromList = (mark: Mark, x: number, y: number) => {
    const spot = { x: Math.min(Math.max(8, x), window.innerWidth - 228), y: Math.min(Math.max(8, y), window.innerHeight - 40) };
    if (mark.kind === "wing") {
      const wing = worldRef.current.fleets.find((f) => f.id === mark.id);
      if (!wing) return;
      setMenu({ ...spot, kind: "wing", id: wing.id, name: shipLabel(wing) });
      return;
    }
    const body = bodyAt(mark.i, mark.j);
    setMenu({ ...spot, kind: "world", i: mark.i, j: mark.j, name: body?.name ?? "WORLD" });
  };
  const openMenu = (e: React.MouseEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    openAt(e.currentTarget, e.clientX, e.clientY);
  };
  const apply = (next: World) => {
    worldRef.current = next;
    setWorld(next);
  };
  const setPace = (next: 0 | 1 | 2) => {
    speedRef.current = next;
    pausedRef.current = next === 0;
    setSpeed(next);
  };
  const saveMatch = () => {
    localStorage.setItem("y10k-match", JSON.stringify(worldRef.current));
  };
  const loadMatch = () => {
    const raw = localStorage.getItem("y10k-match");
    if (!raw) return;
    try {
      const saved = JSON.parse(raw) as World;
      // Grok: old saves keep their lowercase world names. Caps them on load. From Acroxdzqtaz PR #2.
      apply({
        ...saved,
        planets: (saved.planets ?? []).map((p) => ({ ...p, name: p.body === "planet" ? p.name.toUpperCase() : p.name })),
      });
    } catch {
      /* a bad save stays on the shelf */
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (menu) {
          setMenu(null);
          return;
        }
        setMode(null);
        setFileOn((v) => !v);
        return;
      }
      if (e.key === " " || e.code === "Space") {
        const el = e.target as HTMLElement | null;
        if (el && el !== document.body && el.tagName !== "CANVAS") return;
        const mark = clickRef.current;
        if (!mark) return;
        e.preventDefault();
        openMark(mark);
        return;
      }
      if (e.key === "Enter") {
        confirm();
        return;
      }
      if (!/^[1-9]$/.test(e.key)) return;
      e.preventDefault();
      const slot = Number(e.key) - 1;
      if (e.metaKey || e.ctrlKey) {
        if (ship) setGroups((prev) => prev.map((id, n) => (n === slot ? ship.id : id)));
        return;
      }
      const id = groups[slot];
      if (id != null) focusShip(id);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const send = (ids: number[], command: "move" | "attack" | "patrol" | "stop" | "waypoint" | "file" | "pack", i = -1, j = -1) => {
    let next = worldRef.current;
    for (const id of ids) next = commandFleet(next, id, command, i, j).world;
    apply(next);
    setMenu(null);
  };
  const chosen = pickedMarks.flatMap((mark) => {
    if (mark.kind !== "wing") return [];
    const wing = world.fleets.find((f) => f.id === mark.id);
    return wing ? [wing] : [];
  });
  const runOffer = (go: string, i: number, j: number) => {
    const colony = chosen.filter((f) => f.colony > 0).map((f) => f.id);
    const guns = chosen.filter((f) => f.fighter + f.bomber + f.frigate > 0).map((f) => f.id);
    const scouts = chosen.filter((f) => f.scout > 0 && f.fighter + f.bomber + f.frigate + f.colony < 1).map((f) => f.id);
    const all = chosen.map((f) => f.id);
    if (go === "select-world") {
      markWorld(i, j);
      setMenu(null);
      return;
    }
    if (go === "colonize") send(colony, "move", i, j);
    else if (go === "escort") send([...colony, ...guns], "move", i, j);
    else if (go === "siege") send(guns, "attack", i, j);
    else if (go === "scout") send(scouts, "move", i, j);
    else if (go === "move") send(all, "move", i, j);
    else if (go === "patrol") send(all, "patrol", i, j);
  };
  const commitOrder = (command: "move" | "patrol" | "waypoint" | "attack") => {
    const wings = marksRef.current.filter((m) => m.kind === "wing");
    const at = targetRef.current;
    if (at && wings.length) {
      for (const mark of wings) if (mark.kind === "wing") give(command, mark.id, at.i, at.j);
      setMode(null);
      return;
    }
    setMode((prev) => (prev === command ? null : command));
  };

  const setTouchSet = (patch: Partial<TouchSet>) => {
    setTouch((prev) => {
      const next = { ...prev, ...patch };
      touchRef.current = next;
      if (patch.camera) follow.current = patch.camera === "follow";
      try {
        localStorage.setItem("y10k-touch", JSON.stringify(next));
      } catch {
        /* private mode */
      }
      return next;
    });
  };

  const pressed = menu?.kind === "wing" ? world.fleets.find((f) => f.id === menu.id) ?? null : null;
  const pressedAt = pressed && pressed.holdJ >= 0 ? { i: pressed.holdI, j: pressed.holdJ } : null;
  const orderIds = chosen.length ? chosen.map((f) => f.id) : menu?.kind === "wing" ? [menu.id] : [];
  const shape = (command: "file" | "pack" | "stop") => {
    if (!orderIds.length) return;
    send(orderIds, command);
  };

  return (
    <main className="hud-root bg-bg fixed inset-0">
      <Hud
        world={world}
        ship={ship}
        mine={mine}
        groups={groups}
        mode={mode}
        fleetId={fleetId}
        planet={held}
        note={note}
        bad={bad}
        picked={picked}
        motion={motion}
        yours={yours}
        onFocusShip={focusShip}
        onLook={lookAtWorld}
        onOnly={only}
        onChoose={choose}
        onLookAt={(mark) => sync(marksRef.current.some((m) => markKey(m) === markKey(mark)) ? marksRef.current : [...marksRef.current, mark], mark)}
        onMenu={openFromList}
        marks={marks}
        look={look}
        onMode={setMode}
        onOrder={commitOrder}
        onGive={(command, id) => give(command, id)}
        onAssignGroup={(slot) => {
          if (!ship) return;
          setGroups((prev) => prev.map((id, n) => (n === slot ? ship.id : id)));
        }}
        onBuild={(what) => {
          if (!held) return;
          apply(build(worldRef.current, held.id, what));
        }}
        onKeel={(hull) => {
          if (!held) return;
          apply(layKeel(worldRef.current, held.id, hull));
        }}
        onStudy={(line) => apply(study(worldRef.current, line))}
        onScout={() => {
          if (!ship) return;
          apply(scoutDark(worldRef.current, ship.id).world);
        }}
        speed={speed}
        onSpeed={setPace}
        onSave={saveMatch}
        onLoad={loadMatch}
        aim={target ? (bodyAt(target.i, target.j)?.name ?? "WORLD").toUpperCase() : ""}
        touchOpen={touchOpen}
        onTouch={() => setTouchOpen((v) => !v)}
        onDragMode={() => setTouchSet({ drag: touch.drag === "pan" ? "box" : "pan" })}
        onCameraMode={() => setTouchSet({ camera: touch.camera === "stay" ? "follow" : "stay" })}
        dragMode={touch.drag}
        cameraMode={touch.camera}
      >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full touch-none"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onContextMenu={openMenu}
      />
      {fileOn && marks.length ? <SelectionFile world={world} marks={marks} onClose={() => setFileOn(false)} /> : null}
      {menu ? (
        <div className="hud-menu" style={{ left: menu.x, top: menu.y }}>
          <div className="hud-menu-head">
            <b>{menu.kind === "world" ? menu.name.toUpperCase() : menu.kind === "wing" ? menu.name : "MATCH"}</b>
            <span>{menu.kind === "world" ? worldTag(world, menu.i, menu.j) : menu.kind === "wing" ? (chosen.some((f) => f.id === menu.id) ? "SELECTED" : "HOLD") : "ON THIS DEVICE"}</span>
          </div>
          {menu.kind === "world" ? (
            <>
              {travelOffers(world, chosen, menu.i, menu.j).map((offer) => (
                offer.go ? (
                  <button key={offer.label} type="button" onClick={() => runOffer(offer.go, menu.i, menu.j)}>{offer.label}</button>
                ) : (
                  <div key={offer.label} className="hud-menu-head"><span>{offer.label}</span></div>
                )
              ))}
              {chosen.length ? <button type="button" onClick={() => send(orderIds, "waypoint", menu.i, menu.j)}>WAY</button> : null}
            </>
          ) : null}
          {menu.kind === "wing" ? (
            <>
              {chosen.some((f) => f.id === menu.id) ? null : (
                <button type="button" onClick={() => { focusShip(menu.id); setMenu(null); }}>SELECT</button>
              )}
              {pressedAt && chosen.length && !chosen.some((f) => f.id === menu.id) ? (
                travelOffers(world, chosen, pressedAt.i, pressedAt.j)
                  .filter((offer) => offer.go === "move" || offer.go === "siege" || offer.go === "scout")
                  .map((offer) => (
                    <button key={offer.label} type="button" onClick={() => runOffer(offer.go, pressedAt.i, pressedAt.j)}>{offer.label}</button>
                  ))
              ) : null}
              <button type="button" onClick={() => { apply(scoutDark(worldRef.current, menu.id).world); setMenu(null); }}>SCOUT THE DARK</button>
            </>
          ) : null}
          {orderIds.length ? (
            <>
              <button type="button" onClick={() => shape("file")}>FILE</button>
              <button type="button" onClick={() => shape("pack")}>PACK</button>
              <button type="button" onClick={() => shape("stop")}>STOP</button>
            </>
          ) : null}
          <button type="button" onClick={() => { saveMatch(); setMenu(null); }}>SAVE</button>
          <button type="button" onClick={() => { loadMatch(); setMenu(null); }}>LOAD</button>
        </div>
      ) : null}
      </Hud>
    </main>
  );
}
function drawWing(ctx: CanvasRenderingContext2D, x: number, y: number, color: string, on: boolean, kind: string, sigil: number) {
  // Built: the wing wears this galaxy's hull sign, not a pile of arrows.
  setSeal(sigil);
  strokeMark(ctx, x, y, on ? 11 : 8, hullMark(kind), color);
  if (on) {
    ctx.strokeStyle = "#f4f1ea";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x - 16, y - 16, 32, 32);
  }
}

function drawMini(ctx: CanvasRenderingContext2D, w: number, h: number, cx: number, cy: number, k: number, seen: string[]) {
  const mw = 72;
  const mh = 48;
  const x = 8;
  const y = h - mh - 30;
  ctx.fillStyle = "rgba(8,8,6,0.45)";
  ctx.strokeStyle = "#3a181c";
  ctx.fillRect(x, y, mw, mh);
  ctx.strokeRect(x, y, mw, mh);
  drawSunMap(ctx, x, y, mw, mh, seen);
  const span = GAL_SPAN;
  const half = span / 2;
  const vx = x + ((cx - w / 2 / k + half) / span) * mw;
  const vy = y + ((cy - h / 2 / k + half) / span) * mh;
  const vw = (w / k / span) * mw;
  const vh = (h / k / span) * mh;
  ctx.strokeStyle = "#d7dbe2";
  ctx.strokeRect(vx, vy, Math.max(2, vw), Math.max(2, vh));
}

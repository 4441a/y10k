import { useEffect, useRef, useState } from "react";
import {
  BASE_K,
  GAL_SPAN,
  HOME,
  actsFor,
  bodyAt,
  bodyRadius,
  build,
  chartedWorlds,
  commandFleet,
  drawGalaxy,
  drawSunMap,
  glide,
  holeAt,
  kindCounts,
  layKeel,
  lifeOf,
  makeWorld,
  ownerColor,
  pickBody,
  placeOf,
  scoutDark,
  shipPlate,
  chartWells,
  inHorizon,
  sight,
  wellById,
  wellLook,
  wingHidden,
  step,
  stepField,
  study,
  wingKind,
  zoomCap,
  type Fleet,
  type World,
} from "@/wsa/galaxy";
import { Hud } from "@/wsa/hud";

type Mark = { kind: "world"; i: number; j: number } | { kind: "wing"; id: number };
type ActMenu =
  | { x: number; y: number; kind: "world"; i: number; j: number; name: string; cls?: string }
  | { x: number; y: number; kind: "wing"; id: number; name: string }
  | { x: number; y: number; kind: "hole"; id: number; name: string };

function markKey(mark: Mark) {
  return mark.kind === "wing" ? `w${mark.id}` : `p${mark.i}:${mark.j}`;
}

function wingDuty(wing: Fleet) {
  if (wing.eta <= 0 || wing.ti < 0) return "HOLDING";
  const at = bodyAt(wing.ti, wing.tj);
  return `${wing.stance.toUpperCase()} ${at?.name ?? ""}`.trim();
}

function orderedWings(mine: Fleet[], marks: Mark[]) {
  const picked = new Set(marks.filter((m) => m.kind === "wing").map((m) => m.id));
  return [...mine].sort((a, b) => Number(picked.has(b.id)) - Number(picked.has(a.id)));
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

function worldAct(world: World, i: number, j: number, wing: Fleet) {
  const row = world.planets.find((p) => p.sunId === i && p.pj === j && p.body === "planet");
  if (row?.owner && row.owner !== world.you && wing.fighter + wing.bomber + wing.frigate > 0) return "ATTACK";
  if ((!row || !row.owner) && wing.colony > 0) return "COLONIZE";
  return "MOVE";
}

function spotOf(world: World, mark: Mark) {
  if (mark.kind === "wing") {
    const wing = world.fleets.find((f) => f.id === mark.id);
    return wing ? { x: wing.x, y: wing.y } : null;
  }
  const at = bodyAt(mark.i, mark.j);
  return at ? { x: at.x, y: at.y } : null;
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
  const [sel, setSel] = useState<{ i: number; j: number } | null>(home0 ? { i: home0.sunId, j: home0.pj } : null);
  const [planetId, setPlanetId] = useState<number | null>(home0?.id ?? null);
  const [fleetId, setFleetId] = useState<number | null>(world.fleets.find((f) => f.owner === world.you)?.id ?? null);
  const homeMark: Mark = home0 ? { kind: "world", i: home0.sunId, j: home0.pj } : { kind: "world", i: 0, j: 0 };
  const [marks, setMarks] = useState<Mark[]>([homeMark]);
  const [look, setLook] = useState<Mark | null>(homeMark);
  const marksRef = useRef<Mark[]>([homeMark]);
  const lookRef = useRef<Mark | null>(homeMark);
  const [menu, setMenu] = useState<ActMenu | null>(null);
  const [holeHint, setHoleHint] = useState<string | null>(null);
  const [holeLook, setHoleLook] = useState<string | null>(null);
  const holeCam = useRef<{ x: number; y: number } | null>(null);
  const [groups, setGroups] = useState<(number | null)[]>(() => {
    const id = world.fleets.find((f) => f.owner === world.you)?.id ?? null;
    return [id, null, null, null, null, null, null, null, null];
  });
  const [mode, setMode] = useState<"move" | "patrol" | "waypoint" | null>(null);
  const [speed, setSpeed] = useState<0 | 1 | 2>(1);
  const worldRef = useRef(world);
  const pausedRef = useRef(false);
  const speedRef = useRef(1);
  const pick = useRef({ planetId: null as number | null, fleetId: null as number | null });
  const selRef = useRef<{ i: number; j: number } | null>(null);

  useEffect(() => {
    worldRef.current = world;
    pick.current = { planetId, fleetId };
    selRef.current = sel;
  }, [world, planetId, fleetId, sel]);

  useEffect(() => {
    const home = world.planets.find((p) => p.owner === world.you);
    const at = home && home.sunId >= 0 ? bodyAt(home.sunId, home.pj) : null;
    cam.current.x = at?.x ?? HOME.x;
    cam.current.y = at?.y ?? HOME.y;
    cam.current.k = BASE_K * 8;
    if (home) {
      sysRef.current = { i: home.sunId, j: 0, body: home.pj };
      follow.current = true;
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
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (speedRef.current > 0) {
        const pace = speedRef.current;
        dayRef.current += dt * (0.25 / 3600) * 2 * pace;
        const canvas = canvasRef.current;
        if (canvas) {
          stepField(dt * 0.22 * pace, cam.current, canvas.clientWidth, canvas.clientHeight);
        }
        const before = worldRef.current;
        worldRef.current = glide(worldRef.current, dayRef.current, dt * 1.2 * pace);
        if (worldRef.current.log !== before.log) setWorld(worldRef.current);
        acc += dt * pace;
        if (acc >= 60) {
          acc -= 60;
          setWorld(() => step(worldRef.current));
        }
      }
      if (!peek.current && holeCam.current) {
        const at = holeCam.current;
        const pull = 0.18;
        cam.current.x += (at.x - cam.current.x) * pull;
        cam.current.y += (at.y - cam.current.y) * pull;
      } else if (!peek.current && lookRef.current) {
        const at = spotOf(worldRef.current, lookRef.current);
        if (at && Number.isFinite(at.x) && Number.isFinite(at.y)) {
          const pull = 0.18;
          cam.current.x += (at.x - cam.current.x) * pull;
          cam.current.y += (at.y - cam.current.y) * pull;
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
    drawGalaxy(ctx, { x: cx, y: cy, k }, w, h, seen, chartWells(wld));
    const { fleetId: fid } = pick.current;
    const screen = (wx: number, wy: number) => ({ sx: (wx - cx) * k + w / 2, sy: (wy - cy) * k + h / 2 });
    const known = new Set(seen);
    for (const f of wld.fleets) {
      if (f.owner !== wld.you && !known.has(String(f.holdI)) && !known.has(String(f.ti))) continue;
      if (wingHidden(wld, f)) continue;
      const a = screen(f.x, f.y);
      if (f.eta > 0) {
        const b = screen(f.tx, f.ty);
        const yours = f.owner === wld.you;
        ctx.save();
        ctx.setLineDash(yours ? [2, 3] : []);
        ctx.strokeStyle = yours ? "rgba(230,230,230,0.9)" : "#e23b32";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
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
        ctx.strokeStyle = yours ? "rgba(230,230,230,0.9)" : "#e23b32";
        ctx.strokeRect(b.sx - 3, b.sy - 3, 6, 6);
        ctx.restore();
      }
      const picked = new Set(marksRef.current.filter((m) => m.kind === "wing").map((m) => m.id));
      drawWing(ctx, a.sx, a.sy, ownerColor(f.owner), f.id === fid || picked.has(f.id), f.scout + f.fighter + f.bomber + f.frigate + f.colony, f.form);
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
    if (holeHint) {
      ctx.font = "11px ui-monospace, monospace";
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillStyle = "rgba(213,221,230,0.92)";
      ctx.fillText(holeHint, 12, h - 36);
    }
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
    if (e.button !== 0) return;
    setMenu(null);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    cam.current.drag = pointers.current.size < 2;
    cam.current.moved = false;
    cam.current.lx = e.clientX;
    cam.current.ly = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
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
    const rect = e.currentTarget.getBoundingClientRect();
    const hx = (e.clientX - rect.left - rect.width / 2) / cam.current.k + cam.current.x;
    const hy = (e.clientY - rect.top - rect.height / 2) / cam.current.k + cam.current.y;
    const hover = holeAt(hx, hy, 18 / Math.max(cam.current.k, 0.001));
    setHoleHint(hover && chartWells(worldRef.current).includes(hover.id) ? wellLook(hover) : null);
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size >= 2) {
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
    if (holdFired.current) {
      holdFired.current = false;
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
    if (bestF) {
      choose({ kind: "wing", id: bestF.id }, add);
      setMode(null);
      return;
    }
    const hit = pickBody(x, y, 48 / Math.max(k, 0.001), sight(wld));
    if (hit && hit.j >= 0 && mode && pick.current.fleetId && !add) {
      give(mode, pick.current.fleetId, hit.i, hit.j);
      setMode(null);
      return;
    }
    if (hit && hit.j >= 0) choose({ kind: "world", i: hit.i, j: hit.j }, add);
    if (mode) return;
    const hole = holeAt(x, y, 18 / Math.max(k, 0.001));
    if (hole && chartWells(wld).includes(hole.id)) {
      holeCam.current = { x: hole.x, y: hole.y };
      setHoleLook(wellLook(hole));
    }
  };

  const mine = world.fleets.filter((f) => f.owner === world.you);
  const ship = mine.find((f) => f.id === fleetId) ?? mine[0] ?? null;
  const sync = (next: Mark[], lookAt: Mark | null) => {
    marksRef.current = next;
    lookRef.current = lookAt;
    holeCam.current = null;
    setMarks(next);
    setLook(lookAt);
    peek.current = false;
    follow.current = true;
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
    if (lookAt) {
      const at = spotOf(worldRef.current, lookAt);
      if (at) {
        cam.current.x = at.x;
        cam.current.y = at.y;
      }
    }
  };
  const choose = (mark: Mark, add: boolean) => {
    const prev = marksRef.current;
    const next = !add
      ? [mark]
      : prev.some((m) => markKey(m) === markKey(mark))
        ? prev.filter((m) => markKey(m) !== markKey(mark))
        : [...prev, mark];
    const kept = lookRef.current && next.some((m) => markKey(m) === markKey(lookRef.current as Mark)) ? lookRef.current : null;
    const lookAt = !add ? mark : kept ?? [...next].reverse().find((m) => m.kind === "world") ?? next[next.length - 1] ?? null;
    sync(next, lookAt);
  };
  const focusShip = (id: number) => choose({ kind: "wing", id }, false);
  const give = (command: "move" | "patrol" | "waypoint" | "stop" | "file" | "pack", id: number, i = -1, j = -1) => {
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
  const lookAtWorld = (sunId: number, pj: number) => choose({ kind: "world", i: sunId, j: pj }, false);
  const orderOne = (id: number, command: "move" | "patrol" | "waypoint" | "stop" | "file" | "pack", i = -1, j = -1, stance = "") => {
    const result = commandFleet(worldRef.current, id, command, i, j);
    const next = stance
      ? { ...result.world, fleets: result.world.fleets.map((f) => (f.id === id ? { ...f, stance } : f)) }
      : result.world;
    worldRef.current = next;
    setWorld(next);
    setMenu(null);
  };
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
      setMenu({ ...spot, kind: "wing", id: bestF.id, name: shipPlate(bestF).title });
      return;
    }
    const hit = pickBody(x, y, 48 / Math.max(k, 0.001), sight(wld));
    if (hit && hit.j >= 0) {
      setMenu({ ...spot, kind: "world", i: hit.i, j: hit.j, name: hit.code });
      return;
    }
    const hole = holeAt(x, y, 18 / Math.max(k, 0.001));
    if (hole && chartWells(wld).includes(hole.id)) {
      setMenu({ ...spot, kind: "hole", id: hole.id, name: wellLook(hole) });
      return;
    }
    setMenu(null);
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
      apply(JSON.parse(raw) as World);
    } catch {
      /* a bad save stays on the shelf */
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMode(null);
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

  return (
    <main className="hud-root bg-bg fixed inset-0">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full touch-none"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onContextMenu={openMenu}
      />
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
        yours={yours}
        onFocusShip={focusShip}
        onLook={lookAtWorld}
        onChoose={choose}
        onLookAt={(mark) => sync(marksRef.current.some((m) => markKey(m) === markKey(mark)) ? marksRef.current : [...marksRef.current, mark], mark)}
        marks={marks}
        look={look}
        holeLook={holeLook}
        onMode={(next) => {
          setMode(next);
          const wing = worldRef.current.fleets.find((f) => f.id === fleetId);
          if (next && wing && inHorizon(wing.x, wing.y)) {
            apply({ ...worldRef.current, log: [`t${worldRef.current.tick} horizon warning: this wing is inside a horizon zone`, ...worldRef.current.log].slice(0, 40) });
          }
        }}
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
      />
      {menu ? (
        <div className="hud-menu" style={{ left: menu.x, top: menu.y }}>
          <div className="hud-menu-head">
            <b>{menu.name.toUpperCase()}</b>
            <span>{menu.kind === "world" ? worldTag(world, menu.i, menu.j) : "THIS WING ONLY"}</span>
          </div>
          {menu.kind === "world" ? (
            <>
              <button type="button" onClick={() => { const mark: Mark = { kind: "world", i: menu.i, j: menu.j }; sync(marksRef.current.some((m) => markKey(m) === markKey(mark)) ? marksRef.current : [...marksRef.current, mark], mark); setMenu(null); }}>LOOK</button>
              {!menu.cls ? (
                Object.entries(kindCounts(mine)).filter(([, n]) => n > 0).map(([cls, n]) => (
                  <button key={cls} type="button" onClick={() => setMenu({ ...menu, cls })}>{`${cls.toUpperCase()} · ${n}`}</button>
                ))
              ) : (
                <>
                  <button type="button" onClick={() => setMenu({ ...menu, cls: undefined })}>KINDS</button>
                  {orderedWings(mine, marks).filter((wing) => wingKind(wing) === menu.cls).slice(0, 8).map((wing) => (
                    <div key={wing.id} className="hud-menu-ship">
                      <b>{shipPlate(wing).title.toUpperCase()}</b>
                      <span>{wingDuty(wing)}</span>
                      <div>
                        {actsFor(wing).map((act) => (
                          <button key={act} type="button" onClick={() => orderOne(wing.id, "move", menu.i, menu.j, act)}>{act.toUpperCase()}</button>
                        ))}
                        <button type="button" onClick={() => orderOne(wing.id, "patrol", menu.i, menu.j)}>PATROL</button>
                      </div>
                    </div>
                  ))}
                </>
              )}
            </>
          ) : menu.kind === "hole" ? (
            <button type="button" onClick={() => {
              const well = wellById(menu.id);
              if (well) holeCam.current = { x: well.x, y: well.y };
              setHoleLook(menu.name);
              setMenu(null);
            }}>LOOK</button>
          ) : (
            <>
              <button type="button" onClick={() => { const mark: Mark = { kind: "wing", id: menu.id }; sync(marksRef.current.some((m) => markKey(m) === markKey(mark)) ? marksRef.current : [...marksRef.current, mark], mark); setMenu(null); }}>LOOK</button>
              <button type="button" onClick={() => { choose({ kind: "wing", id: menu.id }, false); setMenu(null); }}>ONLY THIS</button>
              <button type="button" onClick={() => orderOne(menu.id, "stop")}>STOP</button>
              <button type="button" onClick={() => { apply(scoutDark(worldRef.current, menu.id).world); setMenu(null); }}>SCOUT THE DARK</button>
            </>
          )}
        </div>
      ) : null}
    </main>
  );
}
function drawWing(ctx: CanvasRenderingContext2D, x: number, y: number, color: string, on: boolean, ships: number, form: "pack" | "file") {
  const n = Math.min(16, Math.max(1, Math.round(Math.log2(ships + 1))));
  ctx.fillStyle = color;
  for (let i = 0; i < n; i += 1) {
    const ox = form === "file" ? (i - (n - 1) / 2) * 6 : ((i % 5) - 2) * 3;
    const oy = form === "file" ? 0 : (Math.floor(i / 5) - 1) * 3;
    ctx.beginPath();
    ctx.moveTo(x + ox + 2.2, y + oy);
    ctx.lineTo(x + ox - 1.5, y + oy - 1.2);
    ctx.lineTo(x + ox - 0.5, y + oy);
    ctx.lineTo(x + ox - 1.5, y + oy + 1.2);
    ctx.closePath();
    ctx.fill();
  }
  if (on) {
    ctx.strokeStyle = color;
    ctx.strokeRect(x - 9, y - 6, 18, 12);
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

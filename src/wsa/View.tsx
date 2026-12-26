import { useEffect, useRef, useState } from "react";
import {
  BASE_K,
  GAL_SPAN,
  HOME,
  bodyAt,
  bodyLabel,
  build,
  commandFleet,
  drawGalaxy,
  drawSunMap,
  glide,
  layKeel,
  makeWorld,
  ownerColor,
  pickBody,
  placeOf,
  step,
  stepField,
  study,
  zoomCap,
  type Fleet,
  type World,
} from "@/wsa/galaxy";
import { Hud } from "@/wsa/hud";

export function View() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cam = useRef({ x: 0, y: 0, k: 90, drag: false, lx: 0, ly: 0, moved: false });
  const dayRef = useRef(0);
  const follow = useRef(true);
  const sysRef = useRef<{ i: number; j: number; body: number } | null>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinchRef = useRef<{ dist: number; k: number } | null>(null);
  const [world, setWorld] = useState<World>(() => makeWorld("Milky Way"));
  const home0 = world.planets.find((p) => p.owner === "You");
  const [sel, setSel] = useState<{ i: number; j: number } | null>(home0 ? { i: home0.sunId, j: home0.pj } : null);
  const [planetId, setPlanetId] = useState<number | null>(home0?.id ?? null);
  const [fleetId, setFleetId] = useState<number | null>(world.fleets.find((f) => f.owner === world.you)?.id ?? null);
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
        worldRef.current = glide(worldRef.current, dayRef.current, dt * 1.2 * pace);
        acc += dt * pace;
        if (acc >= 60) {
          acc -= 60;
          setWorld(() => step(worldRef.current));
        }
      }
      if (follow.current && sysRef.current) {
        const at = placeOf(sysRef.current.i, sysRef.current.body);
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
    drawGalaxy(ctx, { x: cx, y: cy, k }, w, h);
    const wld = worldRef.current;
    const { fleetId: fid } = pick.current;
    const screen = (wx: number, wy: number) => ({ sx: (wx - cx) * k + w / 2, sy: (wy - cy) * k + h / 2 });
    for (const f of wld.fleets) {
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
      drawWing(ctx, a.sx, a.sy, ownerColor(f.owner), f.id === fid, f.scout + f.fighter + f.bomber + f.frigate + f.colony, f.form);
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
        const label = bodyLabel(at.kind, at.hue);
        ctx.font = "10px ui-monospace, monospace";
        ctx.fillStyle = label === "terrestrial" ? "#7dba45" : "#d7d7d7";
        ctx.fillText(label, p.sx + 12, p.sy + 18);
      }
    }
    for (const held of wld.planets) {
      if (!held.owner) continue;
      const ring = screen(held.sx, held.sy);
      ctx.strokeStyle = ownerColor(held.owner);
      ctx.lineWidth = 1;
      ctx.strokeRect(ring.sx - 5, ring.sy - 5, 10, 10);
      if (held.owner === wld.you) {
        ctx.strokeStyle = "#8fd0ff";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(ring.sx - 9, ring.sy - 9, 18, 18);
        ctx.font = "12px ui-monospace, monospace";
        ctx.fillStyle = "#8fd0ff";
        ctx.textAlign = "center";
        ctx.textBaseline = "bottom";
        ctx.fillText(held.name, ring.sx, ring.sy - 12);
        ctx.font = "9px ui-monospace, monospace";
        ctx.fillText("yours", ring.sx, ring.sy - 2);
        ctx.textAlign = "start";
        ctx.textBaseline = "alphabetic";
      }
    }
    drawMini(ctx, w, h, cx, cy, k);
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
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    cam.current.drag = pointers.current.size < 2;
    cam.current.moved = false;
    cam.current.lx = e.clientX;
    cam.current.ly = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size >= 2) {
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
      return;
    }
    if (!cam.current.drag) return;
    const dx = e.clientX - cam.current.lx;
    const dy = e.clientY - cam.current.ly;
    if (Math.hypot(dx, dy) > 14) {
      cam.current.moved = true;
      follow.current = false;
    }
    if (!cam.current.moved) return;
    cam.current.x -= dx / cam.current.k;
    cam.current.y -= dy / cam.current.k;
    cam.current.lx = e.clientX;
    cam.current.ly = e.clientY;
  };
  const onUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2) pinchRef.current = null;
    cam.current.drag = false;
    if (cam.current.moved || e.detail > 2) return;
    const dbl = e.detail === 2;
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
    if (bestF) {
      setFleetId(bestF.id);
      setMode(null);
      if (dbl) {
        follow.current = false;
        cam.current.x = bestF.x;
        cam.current.y = bestF.y;
      }
      return;
    }
    const hit = pickBody(x, y, 48 / Math.max(k, 0.001));
    if (hit && hit.j >= 0 && mode && pick.current.fleetId && !dbl) {
      give(mode, pick.current.fleetId, hit.i, hit.j);
      setMode(null);
      return;
    }
    if (hit) {
      setSel({ i: hit.i, j: hit.j });
      const owned = wld.planets.find((p) => p.sunId === hit.i && p.pj === hit.j);
      setPlanetId(owned ? owned.id : null);
      if (dbl) {
        sysRef.current = { i: hit.i, j: 0, body: hit.j };
        follow.current = true;
        const at = bodyAt(hit.i, hit.j);
        if (at) {
          cam.current.x = at.x;
          cam.current.y = at.y;
        }
      }
    }
  };

  const mine = world.fleets.filter((f) => f.owner === world.you);
  const ship = mine.find((f) => f.id === fleetId) ?? mine[0] ?? null;
  const focusShip = (id: number) => {
    const f = mine.find((row) => row.id === id);
    if (!f) return;
    setFleetId(f.id);
    follow.current = false;
    cam.current.x = f.x;
    cam.current.y = f.y;
  };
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
  const look = (sunId: number, pj: number) => {
    setSel({ i: sunId, j: pj });
    sysRef.current = { i: sunId, j: 0, body: pj };
    follow.current = true;
    const at = bodyAt(sunId, pj);
    if (at) {
      cam.current.x = at.x;
      cam.current.y = at.y;
    }
    const owned = worldRef.current.planets.find((p) => p.sunId === sunId && p.pj === pj);
    setPlanetId(owned ? owned.id : null);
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
        onLook={look}
        onMode={setMode}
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
        speed={speed}
        onSpeed={setPace}
        onSave={saveMatch}
        onLoad={loadMatch}
      />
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

function drawMini(ctx: CanvasRenderingContext2D, w: number, h: number, cx: number, cy: number, k: number) {
  const mw = 112;
  const mh = 84;
  const x = w - mw - 8;
  const y = w < 720 ? 100 : 56;
  ctx.fillStyle = "#0c1014";
  ctx.strokeStyle = "#3a181c";
  ctx.fillRect(x, y, mw, mh);
  ctx.strokeRect(x, y, mw, mh);
  drawSunMap(ctx, x, y, mw, mh);
  const span = GAL_SPAN;
  const half = span / 2;
  const vx = x + ((cx - w / 2 / k + half) / span) * mw;
  const vy = y + ((cy - h / 2 / k + half) / span) * mh;
  const vw = (w / k / span) * mw;
  const vh = (h / k / span) * mh;
  ctx.strokeStyle = "#d7dbe2";
  ctx.strokeRect(vx, vy, Math.max(2, vw), Math.max(2, vh));
}

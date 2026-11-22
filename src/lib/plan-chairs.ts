/**
 * Where a table's chairs stand, copied from kdsx-dash-v2 (staging) components/plan-art.tsx: chairSpots
 * and seatChairs, so the 3D plan seats each table the way the Dash, its 3D view and the till do. Doors
 * are left out of what a chair keeps clear of: the landing's plan has none.
 */
import type { PlanNode } from "../data/floor-plan";

type Point = { x: number; y: number };
/** Where a chair stands, in its table's frame, and which way it is turned. */
export type ChairSpot = { x: number; y: number; angle: number };

export const CHAIR_WIDTH = 44;
export const CHAIR_DEPTH = 40;
export const CHAIR_BACK = 9;
/** Between a table's edge and its chairs, and between one chair and the next along a side. */
const CHAIR_GAP = 6;
const CHAIR_PITCH = 56;
/** More than this many seats is a banquet, not a table: no more chairs are drawn. */
const MAX_CHAIRS = 24;
/** What a party sits round on chairs: the rest are seats of their own, or are sat on. */
const CHAIRED = ["table", "roundTable"];
/** How far in front of a way in, and behind it, nothing is put, so it is not stood in. */
const ENTRANCE_CLEAR = 60;
/** How much smaller a chair is taken to be when seeing what it hits, so two only touching do not. */
const CHAIR_SLACK = 4;
/** Walked on: never in a chair's way. Areas are floor, and take up nothing. */
const UNDERFOOT = ["rug", "zone", "room", "outdoor", "staffArea", "restroom", "window"];

export function chairSpots(round: boolean, w: number, d: number, count: number, free: (spot: ChairSpot) => boolean = () => true): ChairSpot[] {
  const out = CHAIR_GAP + CHAIR_DEPTH / 2;
  // A chair is drawn facing up its own frame, its back below: turned to the way from the table to it.
  const facing = (dx: number, dy: number) => (Math.atan2(-dx, dy) * 180) / Math.PI;
  if (round) {
    const at = (a: number): ChairSpot => {
      const dx = Math.cos(a);
      const dy = Math.sin(a);
      return { x: w / 2 + (w / 2 + out) * dx, y: d / 2 + (d / 2 + out) * dy, angle: facing(dx, dy) };
    };
    const ring = (turned: number) => Array.from({ length: count }, (_, i) => at(-Math.PI / 2 + turned + (i * 2 * Math.PI) / count));
    for (let k = 0; k < 6; k++) {
      const spots = ring((k * Math.PI * 2) / count / 6);
      if (spots.every(free)) return spots;
    }
    const full = Math.PI * 2;
    const radius = Math.max(w, d) / 2 + out;
    const step = 2 * Math.asin(Math.min(1, (CHAIR_WIDTH + 4) / 2 / radius));
    const samples = 72;
    const open = Array.from({ length: samples }, (_, i) => free(at((i * full) / samples)));
    const first = open.findIndex((o, i) => o && !open[(i + samples - 1) % samples]);
    if (first < 0) return [];
    const gap = (from: number, to: number) => (((to - from) % full) + full) % full;
    const picked: number[] = [];
    for (let i = 0; i < samples; i++) {
      const j = (first + i) % samples;
      const a = (j * full) / samples;
      const last = picked[picked.length - 1];
      if (open[j] && (last === undefined || gap(last, a) >= step - 1e-6) && (!picked.length || gap(a, picked[0]) >= step - 1e-6)) picked.push(a);
    }
    const chosen = picked.length <= count ? picked : Array.from({ length: count }, (_, i) => picked[Math.floor((i * picked.length) / count)]);
    return chosen.map(at);
  }
  const wide = w >= d;
  const long = Math.max(w, d);
  const short = Math.min(w, d);
  const perLong = Math.max(1, Math.floor(long / CHAIR_PITCH));
  const perEnd = short >= CHAIR_PITCH * 0.9 ? Math.max(1, Math.floor(short / CHAIR_PITCH)) : 0;
  const along = (n: number, length: number) => Array.from({ length: n }, (_, j) => ((j + 0.5) * length) / n);
  const sides = wide
    ? [
        (t: number) => ({ x: t, y: -out, dx: 0, dy: -1 }),
        (t: number) => ({ x: t, y: d + out, dx: 0, dy: 1 }),
        (t: number) => ({ x: -out, y: t, dx: -1, dy: 0 }),
        (t: number) => ({ x: w + out, y: t, dx: 1, dy: 0 }),
      ]
    : [
        (t: number) => ({ x: -out, y: t, dx: -1, dy: 0 }),
        (t: number) => ({ x: w + out, y: t, dx: 1, dy: 0 }),
        (t: number) => ({ x: t, y: -out, dx: 0, dy: -1 }),
        (t: number) => ({ x: t, y: d + out, dx: 0, dy: 1 }),
      ];
  const spotOn = (side: number, t: number): ChairSpot => {
    const at = sides[side](t);
    return { x: at.x, y: at.y, angle: facing(at.dx, at.dy) };
  };
  const lengthOf = (side: number) => (side < 2 ? long : short);
  const slots = [0, 1, 2, 3].map((side) => {
    const at = along(side < 2 ? perLong : perEnd, lengthOf(side));
    const open = at.filter((t) => free(spotOn(side, t)));
    return { at, open, whole: at.length > 0 && open.length === at.length };
  });
  const counts = [0, 0, 0, 0];
  const fewer = (a: number, b: number, can: (side: number) => boolean) => (can(a) && (!can(b) || counts[a] <= counts[b]) ? a : can(b) ? b : -1);
  for (let i = 0; i < count; i++) {
    const room = (side: number) => counts[side] < slots[side].open.length;
    const squeeze = (side: number) => slots[side].whole && counts[side] < Math.floor(lengthOf(side) / CHAIR_WIDTH);
    let side = fewer(0, 1, room);
    if (side < 0) side = fewer(2, 3, room);
    if (side < 0) side = fewer(0, 1, squeeze);
    if (side < 0) side = fewer(2, 3, squeeze);
    if (side < 0) break;
    counts[side]++;
  }
  const spots: ChairSpot[] = [];
  counts.forEach((n, side) => {
    if (!n) return;
    const { open, whole } = slots[side];
    const length = lengthOf(side);
    const at = whole ? along(n, length) : [...open].sort((a, b) => Math.abs(a - length / 2) - Math.abs(b - length / 2)).slice(0, n);
    spots.push(...at.map((t) => spotOn(side, t)));
  });
  return spots.filter(free);
}

/** Something standing on a floor, where it stands: its corner, in the level's frame. */
export type Standing = { node: PlanNode; x: number; y: number };

/** Every table's chairs, in each table's own frame, kept out of walls, what stands there and each other. */
export function seatChairs(things: Standing[]): Map<string, ChairSpot[]> {
  const blocks = things.flatMap((thing) => outlinesOf(thing).map((outline) => ({ id: thing.node.id, outline })));
  const seated = new Map<string, ChairSpot[]>();
  for (const thing of things) {
    const g = thing.node.geometry;
    const count = Math.min(thing.node.capacity ?? 0, MAX_CHAIRS);
    if (!CHAIRED.includes(thing.node.type) || (g.shape !== "rect" && g.shape !== "ellipse") || !count) continue;
    const origin = { x: thing.x, y: thing.y };
    const footprint = (spot: ChairSpot) => {
      const w = (CHAIR_WIDTH - CHAIR_SLACK) / 2;
      const d = (CHAIR_DEPTH - CHAIR_SLACK) / 2;
      return [[-w, -d], [w, -d], [w, d], [-w, d]].map(([x, y]) => {
        const p = turn({ x: spot.x + x, y: spot.y + y }, spot, spot.angle);
        return turn({ x: origin.x + p.x, y: origin.y + p.y }, origin, g.rotation ?? 0);
      });
    };
    const free = (spot: ChairSpot) => {
      const chair = footprint(spot);
      return !blocks.some((block) => block.id !== thing.node.id && overlap(chair, block.outline));
    };
    const spots = chairSpots(g.shape === "ellipse", g.width ?? 0, g.depth ?? 0, count, free);
    seated.set(thing.node.id, spots);
    blocks.push(...spots.map((spot) => ({ id: thing.node.id, outline: footprint(spot) })));
  }
  return seated;
}

/** A point turned about an origin, clockwise in degrees, as the plan turns its nodes. */
export function turn(p: Point, origin: Point, degrees: number): Point {
  if (!degrees) return p;
  const r = (degrees * Math.PI) / 180;
  const dx = p.x - origin.x;
  const dy = p.y - origin.y;
  return { x: origin.x + dx * Math.cos(r) - dy * Math.sin(r), y: origin.y + dx * Math.sin(r) + dy * Math.cos(r) };
}

function outlinesOf(thing: Standing): Point[][] {
  const g = thing.node.geometry;
  const origin = { x: thing.x, y: thing.y };
  const on = (x: number, y: number) => turn({ x: origin.x + x, y: origin.y + y }, origin, g.rotation ?? 0);
  const w = g.width ?? 0;
  const d = g.depth ?? 0;
  const box = (x0: number, y0: number, x1: number, y1: number) => [on(x0, y0), on(x1, y0), on(x1, y1), on(x0, y1)];
  if (g.shape === "line") {
    const half = (g.thickness || 10) / 2;
    const points = (g.points ?? []).map(([x, y]) => on(x, y));
    return points.slice(1).flatMap((q, i) => {
      const p = points[i];
      const length = Math.hypot(q.x - p.x, q.y - p.y);
      if (!length) return [];
      const ux = ((q.x - p.x) / length) * half;
      const uy = ((q.y - p.y) / length) * half;
      return [[
        { x: p.x - ux - uy, y: p.y - uy + ux },
        { x: q.x + ux - uy, y: q.y + uy + ux },
        { x: q.x + ux + uy, y: q.y + uy - ux },
        { x: p.x - ux + uy, y: p.y - uy - ux },
      ]];
    });
  }
  if (UNDERFOOT.includes(thing.node.type)) return [];
  if (g.shape !== "rect" && g.shape !== "ellipse") return [];
  if (thing.node.type === "entrance") return [box(0, -ENTRANCE_CLEAR, w, d + ENTRANCE_CLEAR)];
  if (g.shape === "ellipse") {
    return [Array.from({ length: 16 }, (_, i) => {
      const a = (i / 16) * Math.PI * 2;
      return on(w / 2 + (Math.cos(a) * w) / 2, d / 2 + (Math.sin(a) * d) / 2);
    })];
  }
  return [box(0, 0, w, d)];
}

/** Whether two outlines without a dent overlap, more than touching: seen apart along no side of either. */
function overlap(a: Point[], b: Point[]) {
  for (const outline of [a, b]) {
    for (let i = 0; i < outline.length; i++) {
      const p = outline[i];
      const q = outline[(i + 1) % outline.length];
      const nx = -(q.y - p.y);
      const ny = q.x - p.x;
      if (!nx && !ny) continue;
      const pa = a.map((v) => v.x * nx + v.y * ny);
      const pb = b.map((v) => v.x * nx + v.y * ny);
      if (Math.max(...pa) <= Math.min(...pb) || Math.max(...pb) <= Math.min(...pa)) return false;
    }
  }
  return true;
}

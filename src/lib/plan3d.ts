/**
 * The faces of the 3D site plan, built from the floor plan (src/data/floor-plan.ts) the way Dash's
 * plan-view-3d.tsx (staging) builds them: tables on legs with their chairs round them, round ones on a
 * pedestal, sofas and booths by their backs, stairs by their treads, plants over their pots, walls stood
 * up (glass seen through), areas laid as floors. Each object, each chair and each run of wall is a group
 * with the footprint it stands on, so the page can order whole objects rather than single faces
 * (FloorPlan3D.astro).
 *
 * Built in the browser from the small plan, so the page does not carry the faces in its HTML.
 */
import { floorPlan, type PlanNode } from "../data/floor-plan";
import { CHAIR_BACK, CHAIR_DEPTH, CHAIR_WIDTH, seatChairs, turn } from "./plan-chairs";

export type Point = { x: number; y: number };
export type Vec3 = Point & { z: number };

export type Fill =
  | "floor" | "outdoor" | "staff" | "rug" | "obj" | "seat" | "back" | "other" | "plant" | "pot" | "wall" | "wall-top"
  | "glass" | "glass-top" | "leg" | "green" | "green-back" | "chair" | "chair-back" | "tread";
/** "place": a table's name; "fixture": what stands there, drawn lighter; "area": a floor's name. */
export type LabelKind = "place" | "fixture" | "area";
/** An area's name may stand at any of `corners` (each a little way in): the page puts it at the one nearest the camera. */
export type Face = { points: Vec3[]; fill: Fill; shade: number; area: boolean; smooth?: boolean; label?: { at: Vec3; text: string; kind: LabelKind; corners?: Vec3[] } };

const ROUND_SIDES = 28;
const DEFAULT_HEIGHT = 75;
const DEFAULT_WALL_HEIGHT = 280;
const AREAS = new Set(["zone", "room", "outdoor", "staffArea", "restroom"]);
const OCCUPIABLE = new Set(["table", "roundTable", "tapchan", "booth", "sofa", "barSeat"]);
const TOPS: Partial<Record<PlanNode["type"], number>> = { table: 4, roundTable: 4, barSeat: 6 };
const LEG = 6;
const LEG_INSET = 6;
const FLAT = 1;
const STAIRS_HEIGHT = 150;
const CHAIR_SEAT = 45;
const CHAIR_SEAT_THICKNESS = 4;
const CHAIR_BACK_TOP = 85;
const CHAIR_POST = 4;
/** An area's name, a little way in from its first corner. */
const AREA_LABEL_INSET = 60;

const byID = new Map(floorPlan.map((n) => [n.id, n]));
function originOf(node: PlanNode): Point {
  let x = node.geometry.x ?? 0;
  let y = node.geometry.y ?? 0;
  let parent = node.parentID ? byID.get(node.parentID) : undefined;
  while (parent) {
    x += parent.geometry.x ?? 0;
    y += parent.geometry.y ?? 0;
    parent = parent.parentID ? byID.get(parent.parentID) : undefined;
  }
  return { x, y };
}
const rotatePoint = turn;
function ring(width: number, depth: number): Point[] {
  return Array.from({ length: ROUND_SIDES }, (_, i) => {
    const a = (i / ROUND_SIDES) * Math.PI * 2;
    return { x: width / 2 + (Math.cos(a) * width) / 2, y: depth / 2 + (Math.sin(a) * depth) / 2 };
  });
}
function prism(outline: Point[], bottom: number, top: number, fill: Fill, lid: Fill = fill): Face[] {
  const turning = outline.reduce((sum, p, i) => {
    const q = outline[(i + 1) % outline.length];
    return sum + (p.x * q.y - q.x * p.y);
  }, 0);
  const footprint = turning < 0 ? [...outline].reverse() : outline;
  const faces: Face[] = [{ points: footprint.map((p) => ({ ...p, z: top })), fill: lid, shade: 1, area: false }];
  footprint.forEach((p, i) => {
    const q = footprint[(i + 1) % footprint.length];
    faces.push({
      points: [{ ...p, z: bottom }, { ...q, z: bottom }, { ...q, z: top }, { ...p, z: top }],
      fill,
      shade: Math.abs(q.x - p.x) > Math.abs(q.y - p.y) ? 0.82 : 0.7,
      area: false,
      smooth: footprint.length > 8,
    });
  });
  return faces;
}
function furniture(node: PlanNode, footprint: Point[], at: (x: number, y: number) => Point, bottom: number, top: number, fill: Fill): Face[] | undefined {
  const thickness = TOPS[node.type];
  const g = node.geometry;
  if (!thickness || (g.shape !== "rect" && g.shape !== "ellipse") || top - thickness <= bottom) return undefined;
  const w = g.width ?? 0;
  const d = g.depth ?? 0;
  const under = top - thickness;
  const lid = prism(footprint, under, top, fill);
  if (g.shape === "ellipse" || node.type === "barSeat") {
    const r = Math.max(3, Math.min(w, d) / 10);
    const post = ring(r * 2, r * 2).map((p) => at(w / 2 - r + p.x, d / 2 - r + p.y));
    return [...lid, ...prism(post, bottom, under, "leg")];
  }
  const corners = [[LEG_INSET, LEG_INSET], [w - LEG_INSET - LEG, LEG_INSET], [w - LEG_INSET - LEG, d - LEG_INSET - LEG], [LEG_INSET, d - LEG_INSET - LEG]];
  const legs = corners.flatMap(([x, y]) => prism([at(x, y), at(x + LEG, y), at(x + LEG, y + LEG), at(x, y + LEG)], bottom, under, "leg"));
  return [...lid, ...legs];
}
/** What stands there that is not a table, stood up as what it is (Dash's fixture()). Its top first, for its label. */
function fixture(node: PlanNode, footprint: Point[], at: (x: number, y: number) => Point, top: number, taken: boolean): Face[] {
  const g = node.geometry;
  const w = g.width ?? 0;
  const d = g.depth ?? 0;
  const box = (x0: number, y0: number, x1: number, y1: number, from: number, to: number, fill: Fill) => prism([at(x0, y0), at(x1, y0), at(x1, y1), at(x0, y1)], from, to, fill);
  switch (node.type) {
    case "sofa":
    case "booth":
      // The seat, and its back along the far side, standing over it.
      return [...box(0, d * 0.3, w, d, 0, top * 0.45, taken ? "green" : "seat"), ...box(0, 0, w, d * 0.3, 0, top, taken ? "green-back" : "back")];
    case "stairs": {
      // Each tread a step higher than the last, the top one first.
      const treads = Math.max(1, Math.floor(d / 30));
      const rise = STAIRS_HEIGHT / treads;
      return Array.from({ length: treads }, (_, i) => i).flatMap((i) => box(0, (i * d) / treads, w, ((i + 1) * d) / treads, 0, rise * (treads - i), "tread"));
    }
    case "plant": {
      // The leaves, over the pot they grow from.
      const pot = top * 0.35;
      const r = Math.min(w, d) * 0.225;
      const base = ring(r * 2, r * 2).map((p) => at(w / 2 - r + p.x, d / 2 - r + p.y));
      return [...prism(ring(w, d).map((p) => at(p.x, p.y)), pot, top, "plant"), ...prism(base, 0, pot, "pot")];
    }
    case "pillar":
      return prism(footprint, 0, top, "wall");
  }
  return prism(footprint, 0, top, OCCUPIABLE.has(node.type) ? (taken ? "green" : "obj") : "other");
}
/** A chair at its spot round a table: seat, back and post, facing the table (Dash's chairs()). */
function chair(spot: { x: number; y: number; angle: number }, tableAt: (x: number, y: number) => Point, taken: boolean): Face[] {
  const at = (x: number, y: number) => {
    const p = turn({ x: spot.x + x, y: spot.y + y }, spot, spot.angle);
    return tableAt(p.x, p.y);
  };
  const box = (x0: number, y0: number, x1: number, y1: number, from: number, to: number, fill: Fill) => prism([at(x0, y0), at(x1, y0), at(x1, y1), at(x0, y1)], from, to, fill);
  const w = CHAIR_WIDTH / 2;
  const d = CHAIR_DEPTH / 2;
  return [
    ...box(-w, -d, w, d, CHAIR_SEAT - CHAIR_SEAT_THICKNESS, CHAIR_SEAT, taken ? "green" : "chair"),
    ...box(-w, d - CHAIR_BACK, w, d, CHAIR_SEAT, CHAIR_BACK_TOP, taken ? "green-back" : "chair-back"),
    ...box(-CHAIR_POST / 2, -CHAIR_POST / 2, CHAIR_POST / 2, CHAIR_POST / 2, 0, CHAIR_SEAT - CHAIR_SEAT_THICKNESS, "leg"),
  ];
}
function facesOf(node: PlanNode): Face[] {
  const g = node.geometry;
  const origin = originOf(node);
  const at = (x: number, y: number): Point => rotatePoint({ x: origin.x + x, y: origin.y + y }, origin, g.rotation ?? 0);
  if (AREAS.has(node.type)) {
    // Each kind of floor its own tone (hall, terrace, kitchen), as the POS shows them.
    const fill: Fill = node.type === "outdoor" ? "outdoor" : node.type === "staffArea" ? "staff" : "floor";
    const outline = [at(0, 0), at(g.width ?? 0, 0), at(g.width ?? 0, g.depth ?? 0), at(0, g.depth ?? 0)];
    const middle = outline.reduce((m, p) => ({ x: m.x + p.x / 4, y: m.y + p.y / 4 }), { x: 0, y: 0 });
    const corners = outline.map((corner) => {
      const away = Math.hypot(middle.x - corner.x, middle.y - corner.y) || 1;
      const k = Math.min(away / 2, AREA_LABEL_INSET) / away;
      return { x: corner.x + (middle.x - corner.x) * k, y: corner.y + (middle.y - corner.y) * k, z: 0 };
    });
    const face: Face = { points: outline.map((p) => ({ ...p, z: 0 })), fill, shade: 1, area: true };
    if (node.label) face.label = { at: corners[0], text: node.label, kind: "area", corners };
    return [face];
  }
  if (node.type === "rug" || node.type === "entrance") {
    // Walked on: laid on the floor, drawn with it.
    const outline = [at(0, 0), at(g.width ?? 0, 0), at(g.width ?? 0, g.depth ?? 0), at(0, g.depth ?? 0)];
    const face: Face = { points: outline.map((p) => ({ ...p, z: FLAT })), fill: node.type === "rug" ? "rug" : "floor", shade: 1, area: true };
    if (node.label) face.label = { at: { x: outline.reduce((s, p) => s + p.x / 4, 0), y: outline.reduce((s, p) => s + p.y / 4, 0), z: FLAT }, text: node.label, kind: "fixture" };
    return [face];
  }
  if (g.shape === "line") {
    const height = g.height || DEFAULT_WALL_HEIGHT;
    const half = (g.thickness || 10) / 2;
    const glass = g.wall === "glass";
    const points = (g.points ?? []).map(([x, y]) => at(x, y));
    return points.slice(1).flatMap((q, i) => {
      const p = points[i];
      const length = Math.hypot(q.x - p.x, q.y - p.y) || 1;
      const nx = (-(q.y - p.y) / length) * half;
      const ny = ((q.x - p.x) / length) * half;
      return prism([{ x: p.x + nx, y: p.y + ny }, { x: q.x + nx, y: q.y + ny }, { x: q.x - nx, y: q.y - ny }, { x: p.x - nx, y: p.y - ny }], 0, height, glass ? "glass" : "wall", glass ? "glass-top" : "wall-top");
    });
  }
  const taken = node.color === "green";
  const height = g.height || DEFAULT_HEIGHT;
  const footprint = g.shape === "ellipse" ? ring(g.width ?? 0, g.depth ?? 0).map((p) => at(p.x, p.y)) : [at(0, 0), at(g.width ?? 0, 0), at(g.width ?? 0, g.depth ?? 0), at(0, g.depth ?? 0)];
  const faces = furniture(node, footprint, at, 0, height, taken ? "green" : "obj") ?? fixture(node, footprint, at, height, taken);
  const middle = footprint.reduce((m, p) => ({ x: m.x + p.x / footprint.length, y: m.y + p.y / footprint.length }), { x: 0, y: 0 });
  if (node.label && node.type !== "plant") faces[0].label = { at: { ...middle, z: faces[0].points[0].z }, text: node.label, kind: OCCUPIABLE.has(node.type) ? "place" : "fixture" };
  return faces;
}

/**
 * What gets ordered as one piece, with the footprint it stands on. Dash orders single faces by their
 * average depth, which lets a long wall's middle decide for a table at its near end; here whole
 * objects are ordered by which side of a line between their footprints the camera is on.
 * A wall is one piece per run, and a chair a piece of its own.
 */
const octagon = (node: PlanNode) => {
  const g = node.geometry;
  const o = originOf(node);
  return Array.from({ length: 8 }, (_, i) => {
    const a = (i / 8) * Math.PI * 2;
    // Circumscribed, so the octagon holds the whole ellipse.
    const k = 1 / Math.cos(Math.PI / 8);
    return rotatePoint({ x: o.x + (g.width ?? 0) / 2 + (Math.cos(a) * (g.width ?? 0) * k) / 2, y: o.y + (g.depth ?? 0) / 2 + (Math.sin(a) * (g.depth ?? 0) * k) / 2 }, o, g.rotation ?? 0);
  });
};
/** Inside a wall's thickness: a window. Never seen in 3D. */
const inWall = (node: PlanNode) => node.type === "window";

export type PlanFace = Face & { group: number };
export type PlanData = { faces: PlanFace[]; groups: Point[][]; extent: { x: number; y: number; width: number; height: number } };

/** Every face of the plan, the footprint of every group, and what the plan covers. */
/** Half the thickest wall's thickness: how far every run is ordered short of its ends. */
const WALL_HALF = Math.max(5, ...floorPlan.filter((n) => n.geometry.shape === "line").map((n) => (n.geometry.thickness ?? 10) / 2));

export function buildPlan(): PlanData {
  const groups: Point[][] = [];
  const faces: PlanFace[] = [];
  const seats = seatChairs(floorPlan.map((node) => ({ node, ...originOf(node) })));
  for (const node of floorPlan) {
    if (inWall(node)) continue;
    const own = facesOf(node);
    const g = node.geometry;
    if (own[0]?.area) {
      for (const f of own) faces.push({ ...f, group: -1 });
    } else if (g.shape === "line") {
      // prism() gives five faces a run: its top first, then its four sides.
      for (let i = 0; i < own.length; i += 5) {
        // Ordered by the run short of its ends, so two runs meeting at a corner never share ground: by
        // the thickest wall's half, as a thin wall ends inside a thick one it meets.
        const [a, b, c2, d] = own[i].points;
        const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
        const t = Math.min(len / 2 - 1, WALL_HALF + 1) / len;
        const cut = (p: Point, q: Point, k: number) => ({ x: p.x + (q.x - p.x) * k, y: p.y + (q.y - p.y) * k });
        groups.push([cut(a, b, t), cut(b, a, t), cut(c2, d, t), cut(d, c2, t)]);
        for (const f of own.slice(i, i + 5)) faces.push({ ...f, group: groups.length - 1 });
      }
    } else {
      const o = originOf(node);
      const at = (x: number, y: number) => rotatePoint({ x: o.x + x, y: o.y + y }, o, g.rotation ?? 0);
      groups.push(
        g.shape === "ellipse"
          ? octagon(node)
          : [{ x: 0, y: 0 }, { x: g.width ?? 0, y: 0 }, { x: g.width ?? 0, y: g.depth ?? 0 }, { x: 0, y: g.depth ?? 0 }].map((p) => at(p.x, p.y)),
      );
      for (const f of own) faces.push({ ...f, group: groups.length - 1 });
      for (const spot of seats.get(node.id) ?? []) {
        const w = CHAIR_WIDTH / 2, d = CHAIR_DEPTH / 2;
        groups.push([[-w, -d], [w, -d], [w, d], [-w, d]].map(([x, y]) => {
          const p = turn({ x: spot.x + x, y: spot.y + y }, spot, spot.angle);
          return at(p.x, p.y);
        }));
        for (const f of chair(spot, at, node.color === "green")) faces.push({ ...f, group: groups.length - 1 });
      }
    }
  }
  const xs = faces.flatMap((f) => f.points.map((p) => p.x));
  const ys = faces.flatMap((f) => f.points.map((p) => p.y));
  const extent = { x: Math.min(...xs), y: Math.min(...ys), width: Math.max(...xs) - Math.min(...xs), height: Math.max(...ys) - Math.min(...ys) };
  return { faces, groups, extent };
}

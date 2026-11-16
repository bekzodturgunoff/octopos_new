/**
 * The faces of the 3D site plan, built from the floor plan (src/data/floor-plan.ts) the way Dash's
 * plan-view-3d.tsx builds them: tables on legs, round ones on a pedestal, walls stood up, rooms laid
 * as floors. Each object, and each run of wall, is a group with the footprint it stands on, so the
 * page can order whole objects rather than single faces (FloorPlan3D.astro).
 *
 * Built in the browser from the small plan, so the page does not carry the faces in its HTML.
 */
import { floorPlan, type PlanNode } from "../data/floor-plan";

export type Point = { x: number; y: number };
export type Vec3 = Point & { z: number };

export type Fill = "floor" | "outdoor" | "staff" | "obj" | "seat" | "other" | "plant" | "wall" | "leg" | "green";
export type Face = { points: Vec3[]; fill: Fill; shade: number; area: boolean; smooth?: boolean; label?: { at: Vec3; text: string } };

const ROUND_SIDES = 28;
const DEFAULT_HEIGHT = 75;
const DEFAULT_WALL_HEIGHT = 280;
const AREAS = new Set(["room", "outdoor", "staffArea"]);
const OCCUPIABLE = new Set(["table", "roundTable", "tapchan", "booth", "sofa", "barSeat"]);
const TOPS: Partial<Record<PlanNode["type"], number>> = { table: 4, roundTable: 4, barSeat: 6 };
const LEG = 6;
const LEG_INSET = 6;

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
function rotatePoint(p: Point, origin: Point, degrees: number): Point {
  if (!degrees) return p;
  const r = (degrees * Math.PI) / 180;
  const dx = p.x - origin.x;
  const dy = p.y - origin.y;
  return { x: origin.x + dx * Math.cos(r) - dy * Math.sin(r), y: origin.y + dx * Math.sin(r) + dy * Math.cos(r) };
}
function ring(width: number, depth: number): Point[] {
  return Array.from({ length: ROUND_SIDES }, (_, i) => {
    const a = (i / ROUND_SIDES) * Math.PI * 2;
    return { x: width / 2 + (Math.cos(a) * width) / 2, y: depth / 2 + (Math.sin(a) * depth) / 2 };
  });
}
function prism(outline: Point[], bottom: number, top: number, fill: Fill): Face[] {
  const turning = outline.reduce((sum, p, i) => {
    const q = outline[(i + 1) % outline.length];
    return sum + (p.x * q.y - q.x * p.y);
  }, 0);
  const footprint = turning < 0 ? [...outline].reverse() : outline;
  const faces: Face[] = [{ points: footprint.map((p) => ({ ...p, z: top })), fill, shade: 1, area: false }];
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
function facesOf(node: PlanNode): Face[] {
  const g = node.geometry;
  const origin = originOf(node);
  const at = (x: number, y: number): Point => rotatePoint({ x: origin.x + x, y: origin.y + y }, origin, g.rotation ?? 0);
  const area = AREAS.has(node.type);
  // Each kind of floor its own tone (hall, terrace, kitchen), as the POS shows them; busy tables lime.
  const fill: Fill = area
    ? node.type === "outdoor" ? "outdoor" : node.type === "staffArea" ? "staff" : "floor"
    : OCCUPIABLE.has(node.type)
      ? node.color === "green" ? "green" : node.type === "sofa" || node.type === "booth" ? "seat" : "obj"
      : node.type === "plant" ? "plant" : node.type === "pillar" ? "wall" : "other";
  if (area) {
    const outline = [at(0, 0), at(g.width ?? 0, 0), at(g.width ?? 0, g.depth ?? 0), at(0, g.depth ?? 0)];
    return [{ points: outline.map((p) => ({ ...p, z: 0 })), fill, shade: 1, area: true }];
  }
  if (g.shape === "line") {
    const height = g.height || DEFAULT_WALL_HEIGHT;
    const half = (g.thickness || 10) / 2;
    const points = (g.points ?? []).map(([x, y]) => at(x, y));
    return points.slice(1).flatMap((q, i) => {
      const p = points[i];
      const length = Math.hypot(q.x - p.x, q.y - p.y) || 1;
      const nx = (-(q.y - p.y) / length) * half;
      const ny = ((q.x - p.x) / length) * half;
      return prism([{ x: p.x + nx, y: p.y + ny }, { x: q.x + nx, y: q.y + ny }, { x: q.x - nx, y: q.y - ny }, { x: p.x - nx, y: p.y - ny }], 0, height, "wall");
    });
  }
  const height = g.height || DEFAULT_HEIGHT;
  const footprint = g.shape === "ellipse" ? ring(g.width ?? 0, g.depth ?? 0).map((p) => at(p.x, p.y)) : [at(0, 0), at(g.width ?? 0, 0), at(g.width ?? 0, g.depth ?? 0), at(0, g.depth ?? 0)];
  const faces = furniture(node, footprint, at, 0, height, fill) ?? prism(footprint, 0, height, fill);
  const middle = footprint.reduce((m, p) => ({ x: m.x + p.x / footprint.length, y: m.y + p.y / footprint.length }), { x: 0, y: 0 });
  if (node.label) faces[0].label = { at: { ...middle, z: height }, text: node.label };
  return faces;
}

/**
 * What gets ordered as one piece, with the footprint it stands on. Dash orders single faces by their
 * average depth, which lets a long wall's middle decide for a table at its near end; here whole
 * objects are ordered by which side of a line between their footprints the camera is on.
 * A wall is one piece per run, so each run is ordered on its own.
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
/** Inside a wall's thickness: a window, or a door set into a wall rather than across a gap. Never seen in 3D. */
const inWall = (node: PlanNode) => node.type === "window" || (node.type === "door" && node.parentID !== undefined && (node.geometry.width ?? 0) < (node.geometry.depth ?? 0));

export type PlanFace = Face & { group: number };
export type PlanData = { faces: PlanFace[]; groups: Point[][]; extent: { x: number; y: number; width: number; height: number } };

/** Every face of the plan, the footprint of every group, and what the plan covers. */
export function buildPlan(): PlanData {
  const groups: Point[][] = [];
  const faces: PlanFace[] = [];
  for (const node of floorPlan) {
    if (inWall(node)) continue;
    const own = facesOf(node);
    const g = node.geometry;
    if (AREAS.has(node.type)) {
      for (const f of own) faces.push({ ...f, group: -1 });
    } else if (g.shape === "line") {
      // prism() gives five faces a run: its top first, then its four sides.
      for (let i = 0; i < own.length; i += 5) {
        // Ordered by the run short of its ends, so two runs meeting at a corner never share ground.
        const [a, b, c2, d] = own[i].points;
        const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
        const t = Math.min(len / 2 - 1, (g.thickness ?? 10) / 2 + 1) / len;
        const cut = (p: Point, q: Point, k: number) => ({ x: p.x + (q.x - p.x) * k, y: p.y + (q.y - p.y) * k });
        groups.push([cut(a, b, t), cut(b, a, t), cut(c2, d, t), cut(d, c2, t)]);
        for (const f of own.slice(i, i + 5)) faces.push({ ...f, group: groups.length - 1 });
      }
    } else {
      const o = originOf(node);
      groups.push(
        g.shape === "ellipse"
          ? octagon(node)
          : [{ x: 0, y: 0 }, { x: g.width ?? 0, y: 0 }, { x: g.width ?? 0, y: g.depth ?? 0 }, { x: 0, y: g.depth ?? 0 }].map((p) => rotatePoint({ x: o.x + p.x, y: o.y + p.y }, o, g.rotation ?? 0)),
      );
      for (const f of own) faces.push({ ...f, group: groups.length - 1 });
    }
  }
  const xs = faces.flatMap((f) => f.points.map((p) => p.x));
  const ys = faces.flatMap((f) => f.points.map((p) => p.y));
  const extent = { x: Math.min(...xs), y: Math.min(...ys), width: Math.max(...xs) - Math.min(...xs), height: Math.max(...ys) - Math.min(...ys) };
  return { faces, groups, extent };
}

/**
 * The sample restaurant's first floor, as drawn in Dash (Joy rejasi) for the screenshots:
 * main hall, VIP room, kitchen and a terrace with tapchans. Geometry is in centimetres in the
 * parent's frame, the way the API keeps it (kdsx-api SpaceGeometry). Tables taken on the POS
 * at the time of the screenshot carry Dash's green, so the plan reads as a live floor.
 *
 * Invented data: no client's plan.
 */
export type Shape = "rect" | "ellipse" | "line";
export type NodeType =
  | "room" | "outdoor" | "staffArea"
  | "table" | "roundTable" | "tapchan" | "booth" | "sofa" | "barSeat"
  | "wall" | "door" | "window" | "counter" | "pillar" | "plant" | "entrance";

export interface PlanNode {
  id: string;
  parentID?: string;
  type: NodeType;
  label: string;
  /** Dash folder colour; only "default" and "green" are used here. */
  color: "default" | "green";
  geometry: { shape: Shape; x: number; y: number; width?: number; depth?: number; points?: [number, number][]; thickness?: number; height?: number; rotation?: number };
}

const nodes: PlanNode[] = [];
let seq = 0;
function node(type: NodeType, label: string, parentID: string | undefined, g: PlanNode["geometry"], color: PlanNode["color"] = "default") {
  const id = `n${++seq}`;
  nodes.push({ id, parentID, type, label, color, geometry: g });
  return id;
}
function walls(parent: string, segs: [[number, number], [number, number]][]) {
  for (const [a, b] of segs) node("wall", "", parent, { shape: "line", x: 0, y: 0, points: [a, b], thickness: 15, height: 280 });
}

/** On the POS when the screenshot was taken. */
const BUSY = new Set(["2", "5", "9", "12", "Tapchan 2", "VIP-2", "B2"]);
const c = (label: string): PlanNode["color"] => (BUSY.has(label) ? "green" : "default");

// Main hall
const hall = node("room", "Asosiy zal", undefined, { shape: "rect", x: 0, y: 0, width: 1400, depth: 900 });
walls(hall, [[[0, 0], [1400, 0]], [[0, 0], [0, 900]], [[1400, 0], [1400, 900]], [[0, 900], [600, 900]], [[740, 900], [1400, 900]]]);
for (const x of [200, 560, 920]) node("window", "", hall, { shape: "rect", x, y: -7, width: 200, depth: 15 });
node("door", "", hall, { shape: "rect", x: 620, y: 893, width: 100, depth: 15 });
[60, 260, 460, 660].forEach((y, i) => node("booth", String(i + 1), hall, { shape: "rect", x: 30, y, width: 150, depth: 150, height: 110 }, c(String(i + 1))));
let n = 5;
for (const y of [120, 420])
  for (const x of [300, 520, 740]) {
    node("table", String(n), hall, { shape: "rect", x, y, width: 90, depth: 90, height: 75 }, c(String(n)));
    n++;
  }
for (const x of [300, 520, 740]) {
  node("roundTable", String(n), hall, { shape: "ellipse", x, y: 700, width: 100, depth: 100, height: 75 }, c(String(n)));
  n++;
}
node("pillar", "", hall, { shape: "rect", x: 640, y: 300, width: 40, depth: 40, height: 280 });
node("counter", "Bar", hall, { shape: "rect", x: 1240, y: 150, width: 80, depth: 500, height: 110 });
[180, 280, 380, 480, 580].forEach((y, i) => node("barSeat", `B${i + 1}`, hall, { shape: "ellipse", x: 1160, y, width: 45, depth: 45, height: 75 }, c(`B${i + 1}`)));
node("plant", "", hall, { shape: "ellipse", x: 1000, y: 820, width: 50, depth: 50, height: 120 });
node("plant", "", hall, { shape: "ellipse", x: 60, y: 830, width: 50, depth: 50, height: 120 });

// VIP room
const vip = node("room", "VIP xona", undefined, { shape: "rect", x: 1400, y: 0, width: 600, depth: 500 });
walls(vip, [[[0, 0], [600, 0]], [[600, 0], [600, 500]], [[0, 500], [600, 500]]]);
node("door", "", vip, { shape: "rect", x: -7, y: 380, width: 15, depth: 90 });
node("table", "VIP-1", vip, { shape: "rect", x: 180, y: 180, width: 260, depth: 110, height: 75 }, c("VIP-1"));
node("sofa", "VIP-2", vip, { shape: "rect", x: 200, y: 30, width: 220, depth: 90, height: 80 }, c("VIP-2"));
node("plant", "", vip, { shape: "ellipse", x: 520, y: 420, width: 50, depth: 50, height: 120 });

// Kitchen
const kitchen = node("staffArea", "Oshxona", undefined, { shape: "rect", x: 1400, y: 500, width: 600, depth: 400 });
walls(kitchen, [[[600, 0], [600, 400]], [[0, 400], [600, 400]]]);
node("counter", "Tarqatish", kitchen, { shape: "rect", x: 40, y: 40, width: 300, depth: 70, height: 110 });
node("counter", "Qozon", kitchen, { shape: "rect", x: 250, y: 300, width: 300, depth: 70, height: 90 });

// Terrace
const terrace = node("outdoor", "Terassa", undefined, { shape: "rect", x: 0, y: 960, width: 1400, depth: 520 });
[60, 380, 700, 1020].forEach((x, i) => node("tapchan", `Tapchan ${i + 1}`, terrace, { shape: "rect", x, y: 60, width: 220, depth: 220, height: 45 }, c(`Tapchan ${i + 1}`)));
[140, 460, 780, 1100].forEach((x, i) => node("roundTable", `T${i + 1}`, terrace, { shape: "ellipse", x, y: 360, width: 90, depth: 90, height: 75 }, c(`T${i + 1}`)));
for (const x of [330, 650, 970]) node("plant", "", terrace, { shape: "ellipse", x, y: 150, width: 40, depth: 40, height: 120 });
node("entrance", "Kirish", terrace, { shape: "rect", x: 1260, y: 480, width: 120, depth: 30 });

export const floorPlan = nodes;

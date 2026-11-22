/**
 * The sample café's first floor as drawn in Dash on staging (Joy rejasi, Cafe Family, 1-qavat), exported
 * from the plan the API keeps: a hall with a bar, window booths and family tables behind a glass shop
 * front, the kitchen, restrooms and stairs, and a stone terrace with tapchans. Geometry is in
 * centimetres in the parent's frame (kdsx-api SpaceGeometry). Doors, the coat rack and wall screens are
 * left out: in 3D they are cut into a wall or too small to read. Places taken on the POS at the time
 * carry Dash's green, so the plan reads as a live floor.
 *
 * Invented data: no client's plan. To refresh it, export the level again from space-plans.getByLocationId.
 */
export type Shape = "rect" | "ellipse" | "line";
export type NodeType =
  | "zone" | "room" | "outdoor" | "staffArea" | "restroom"
  | "table" | "roundTable" | "tapchan" | "booth" | "sofa" | "barSeat"
  | "wall" | "window" | "entrance" | "counter" | "bar" | "cashier" | "hostStand" | "kitchenPass"
  | "pillar" | "plant" | "stairs" | "rug";

export interface PlanNode {
  id: string;
  parentID?: string;
  type: NodeType;
  label: string;
  /** An area's Dash colour, for its edge and wash. */
  tint?: string;
  /** Seats, for the chairs round a table. */
  capacity?: number;
  /** "green": taken on the POS. */
  color?: "default" | "green";
  geometry: {
    shape?: Shape; x: number; y: number; width?: number; depth?: number; points?: [number, number][];
    thickness?: number; height?: number; rotation?: number; wall?: "interior" | "exterior" | "glass"; floor?: string;
  };
}

/** On the POS when the screenshot was taken. */
const BUSY = new Set(["2", "6", "9", "13", "16", "K2", "B3", "B4", "19", "Tapchan 2", "T1"]);

const nodes: PlanNode[] = [
  {"id":"n1","type":"zone","label":"Asosiy zal","geometry":{"shape":"rect","x":0,"y":0,"width":1500,"depth":1500,"floor":"wood"},"tint":"teal"},
  {"id":"n2","type":"table","label":"1","geometry":{"shape":"rect","x":300,"y":400,"width":120,"depth":80,"height":75},"parentID":"n1","capacity":4},
  {"id":"n3","type":"table","label":"2","geometry":{"shape":"rect","x":540,"y":400,"width":120,"depth":80,"height":75},"parentID":"n1","capacity":4},
  {"id":"n4","type":"table","label":"3","geometry":{"shape":"rect","x":780,"y":400,"width":120,"depth":80,"height":75},"parentID":"n1","capacity":4},
  {"id":"n5","type":"table","label":"4","geometry":{"shape":"rect","x":1020,"y":400,"width":120,"depth":80,"height":75},"parentID":"n1","capacity":4},
  {"id":"n6","type":"table","label":"5","geometry":{"shape":"rect","x":300,"y":620,"width":120,"depth":80,"height":75},"parentID":"n1","capacity":4},
  {"id":"n7","type":"table","label":"6","geometry":{"shape":"rect","x":540,"y":620,"width":120,"depth":80,"height":75},"parentID":"n1","capacity":4},
  {"id":"n8","type":"table","label":"7","geometry":{"shape":"rect","x":780,"y":620,"width":120,"depth":80,"height":75},"parentID":"n1","capacity":4},
  {"id":"n9","type":"table","label":"8","geometry":{"shape":"rect","x":1020,"y":620,"width":120,"depth":80,"height":75},"parentID":"n1","capacity":4},
  {"id":"n10","type":"table","label":"9","geometry":{"shape":"ellipse","x":330,"y":860,"width":90,"depth":90,"height":75},"parentID":"n1","capacity":4},
  {"id":"n11","type":"table","label":"10","geometry":{"shape":"ellipse","x":630,"y":860,"width":90,"depth":90,"height":75},"parentID":"n1","capacity":4},
  {"id":"n12","type":"table","label":"11","geometry":{"shape":"ellipse","x":930,"y":860,"width":90,"depth":90,"height":75},"parentID":"n1","capacity":4},
  {"id":"n13","type":"table","label":"12","geometry":{"shape":"ellipse","x":330,"y":1070,"width":90,"depth":90,"height":75},"parentID":"n1","capacity":4},
  {"id":"n14","type":"table","label":"13","geometry":{"shape":"ellipse","x":630,"y":1070,"width":90,"depth":90,"height":75},"parentID":"n1","capacity":4},
  {"id":"n15","type":"table","label":"14","geometry":{"shape":"ellipse","x":930,"y":1070,"width":90,"depth":90,"height":75},"parentID":"n1","capacity":4},
  {"id":"n16","type":"table","label":"15","geometry":{"shape":"rect","x":130,"y":1320,"width":200,"depth":90,"height":75},"parentID":"n1","capacity":6},
  {"id":"n17","type":"table","label":"16","geometry":{"shape":"rect","x":470,"y":1320,"width":200,"depth":90,"height":75},"parentID":"n1","capacity":6},
  {"id":"n18","type":"table","label":"17","geometry":{"shape":"rect","x":810,"y":1320,"width":200,"depth":90,"height":75},"parentID":"n1","capacity":6},
  {"id":"n19","type":"table","label":"18","geometry":{"shape":"rect","x":1340,"y":330,"width":70,"depth":70,"height":75},"parentID":"n1","capacity":2},
  {"id":"n20","type":"table","label":"19","geometry":{"shape":"rect","x":1340,"y":520,"width":70,"depth":70,"height":75},"parentID":"n1","capacity":2},
  {"id":"n21","type":"table","label":"20","geometry":{"shape":"rect","x":1340,"y":820,"width":70,"depth":70,"height":75},"parentID":"n1","capacity":2},
  {"id":"n22","type":"cashier","label":"Kassa","geometry":{"shape":"rect","x":1100,"y":40,"width":200,"depth":70,"height":100},"parentID":"n1"},
  {"id":"n23","type":"wall","label":"","geometry":{"shape":"line","x":0,"y":1500,"points":[[0,0],[0,-1500],[2400,-1500],[2400,0],[1500,0]],"thickness":30,"height":280,"wall":"exterior"}},
  {"id":"n24","type":"wall","label":"","geometry":{"shape":"line","x":1500,"y":1500,"points":[[0,0],[-100,0]],"thickness":8,"height":280,"wall":"glass"}},
  {"id":"n25","type":"wall","label":"","geometry":{"shape":"line","x":1220,"y":1500,"points":[[0,0],[-1220,0]],"thickness":8,"height":280,"wall":"glass"}},
  {"id":"n26","type":"window","label":"","geometry":{"shape":"rect","x":8,"y":220,"rotation":90,"width":160,"depth":15}},
  {"id":"n27","type":"window","label":"","geometry":{"shape":"rect","x":8,"y":480,"rotation":90,"width":160,"depth":15}},
  {"id":"n28","type":"window","label":"","geometry":{"shape":"rect","x":8,"y":740,"rotation":90,"width":160,"depth":15}},
  {"id":"n29","type":"window","label":"","geometry":{"shape":"rect","x":8,"y":1000,"rotation":90,"width":160,"depth":15}},
  {"id":"n30","type":"window","label":"","geometry":{"shape":"rect","x":1670,"y":-8,"width":160,"depth":15}},
  {"id":"n31","type":"window","label":"","geometry":{"shape":"rect","x":2070,"y":-8,"width":160,"depth":15}},
  {"id":"n32","type":"entrance","label":"Kirish","geometry":{"shape":"rect","x":1250,"y":1510,"width":120,"depth":30}},
  {"id":"n33","type":"wall","label":"","geometry":{"shape":"line","x":1500,"y":0,"points":[[0,0],[0,470]],"thickness":12,"height":280,"wall":"interior"}},
  {"id":"n34","type":"wall","label":"","geometry":{"shape":"line","x":1500,"y":650,"points":[[0,0],[0,250]],"thickness":12,"height":280,"wall":"interior"}},
  {"id":"n35","type":"wall","label":"","geometry":{"shape":"line","x":1500,"y":1100,"points":[[0,0],[0,400]],"thickness":12,"height":280,"wall":"interior"}},
  {"id":"n36","type":"wall","label":"","geometry":{"shape":"line","x":1500,"y":800,"points":[[0,0],[400,0]],"thickness":12,"height":280,"wall":"interior"}},
  {"id":"n37","type":"wall","label":"","geometry":{"shape":"line","x":2000,"y":800,"points":[[0,0],[400,0]],"thickness":12,"height":280,"wall":"interior"}},
  {"id":"n38","type":"wall","label":"","geometry":{"shape":"line","x":1950,"y":800,"points":[[0,0],[0,250]],"thickness":12,"height":280,"wall":"interior"}},
  {"id":"n39","type":"wall","label":"","geometry":{"shape":"line","x":1950,"y":1150,"points":[[0,0],[0,350]],"thickness":12,"height":280,"wall":"interior"}},
  {"id":"n40","type":"staffArea","label":"Oshxona","geometry":{"shape":"rect","x":1500,"y":0,"width":900,"depth":800,"floor":"tile"}},
  {"id":"n41","type":"restroom","label":"Hojatxona","geometry":{"shape":"rect","x":1950,"y":800,"width":450,"depth":700,"floor":"tile"}},
  {"id":"n42","type":"outdoor","label":"Terassa","geometry":{"shape":"rect","x":0,"y":1500,"width":1500,"depth":620,"floor":"stone"},"tint":"volt"},
  {"id":"n43","type":"bar","label":"Bar","geometry":{"shape":"rect","x":330,"y":40,"width":660,"depth":75,"height":110},"parentID":"n1"},
  {"id":"n44","type":"barSeat","label":"B1","geometry":{"shape":"ellipse","x":370,"y":160,"width":40,"depth":40,"height":75},"parentID":"n1","capacity":1},
  {"id":"n45","type":"barSeat","label":"B2","geometry":{"shape":"ellipse","x":480,"y":160,"width":40,"depth":40,"height":75},"parentID":"n1","capacity":1},
  {"id":"n46","type":"barSeat","label":"B3","geometry":{"shape":"ellipse","x":590,"y":160,"width":40,"depth":40,"height":75},"parentID":"n1","capacity":1},
  {"id":"n47","type":"barSeat","label":"B4","geometry":{"shape":"ellipse","x":700,"y":160,"width":40,"depth":40,"height":75},"parentID":"n1","capacity":1},
  {"id":"n48","type":"barSeat","label":"B5","geometry":{"shape":"ellipse","x":810,"y":160,"width":40,"depth":40,"height":75},"parentID":"n1","capacity":1},
  {"id":"n49","type":"barSeat","label":"B6","geometry":{"shape":"ellipse","x":920,"y":160,"width":40,"depth":40,"height":75},"parentID":"n1","capacity":1},
  {"id":"n50","type":"booth","label":"K1","geometry":{"shape":"rect","x":30,"y":225,"width":120,"depth":150,"height":110},"parentID":"n1","capacity":4},
  {"id":"n51","type":"booth","label":"K2","geometry":{"shape":"rect","x":30,"y":485,"width":120,"depth":150,"height":110},"parentID":"n1","capacity":4},
  {"id":"n52","type":"booth","label":"K3","geometry":{"shape":"rect","x":30,"y":745,"width":120,"depth":150,"height":110},"parentID":"n1","capacity":4},
  {"id":"n53","type":"booth","label":"K4","geometry":{"shape":"rect","x":30,"y":1005,"width":120,"depth":150,"height":110},"parentID":"n1","capacity":4},
  {"id":"n54","type":"hostStand","label":"Administrator","geometry":{"shape":"rect","x":1120,"y":1330,"width":70,"depth":50,"height":110},"parentID":"n1"},
  {"id":"n55","type":"rug","label":"","geometry":{"shape":"rect","x":290,"y":840,"width":840,"depth":420,"height":1},"parentID":"n1"},
  {"id":"n56","type":"plant","label":"","geometry":{"shape":"ellipse","x":40,"y":40,"width":50,"depth":50,"height":120},"parentID":"n1"},
  {"id":"n57","type":"plant","label":"","geometry":{"shape":"ellipse","x":1420,"y":40,"width":50,"depth":50,"height":120},"parentID":"n1"},
  {"id":"n58","type":"plant","label":"","geometry":{"shape":"ellipse","x":40,"y":1400,"width":50,"depth":50,"height":120},"parentID":"n1"},
  {"id":"n59","type":"plant","label":"","geometry":{"shape":"ellipse","x":1100,"y":1150,"width":50,"depth":50,"height":120},"parentID":"n1"},
  {"id":"n60","type":"plant","label":"","geometry":{"shape":"ellipse","x":1420,"y":1150,"width":50,"depth":50,"height":120},"parentID":"n1"},
  {"id":"n61","type":"counter","label":"Tayyorlash","geometry":{"shape":"rect","x":300,"y":40,"width":480,"depth":70,"height":110},"parentID":"n40"},
  {"id":"n62","type":"counter","label":"Plita","geometry":{"shape":"rect","x":810,"y":180,"width":70,"depth":520,"height":110},"parentID":"n40"},
  {"id":"n63","type":"kitchenPass","label":"Tarqatish","geometry":{"shape":"rect","x":20,"y":130,"width":45,"depth":300,"height":110},"parentID":"n40"},
  {"id":"n64","type":"counter","label":"Sovutgich","geometry":{"shape":"rect","x":140,"y":690,"width":240,"depth":70,"height":110},"parentID":"n40"},
  {"id":"n65","type":"counter","label":"Orol stol","geometry":{"shape":"rect","x":300,"y":330,"width":320,"depth":120,"height":110},"parentID":"n40"},
  {"id":"n66","type":"stairs","label":"Zinapoya","geometry":{"shape":"rect","x":1640,"y":1130,"width":140,"depth":340}},
  {"id":"n67","type":"counter","label":"Qo'l yuvish","geometry":{"shape":"rect","x":360,"y":500,"width":60,"depth":160,"height":110},"parentID":"n41"},
  {"id":"n68","type":"tapchan","label":"Tapchan 1","geometry":{"shape":"rect","x":90,"y":100,"width":220,"depth":220,"height":45},"parentID":"n42","capacity":6},
  {"id":"n69","type":"tapchan","label":"Tapchan 2","geometry":{"shape":"rect","x":390,"y":100,"width":220,"depth":220,"height":45},"parentID":"n42","capacity":6},
  {"id":"n70","type":"tapchan","label":"Tapchan 3","geometry":{"shape":"rect","x":690,"y":100,"width":220,"depth":220,"height":45},"parentID":"n42","capacity":6},
  {"id":"n71","type":"roundTable","label":"T1","geometry":{"shape":"ellipse","x":1010,"y":90,"width":100,"depth":100,"height":75},"parentID":"n42","capacity":4},
  {"id":"n72","type":"roundTable","label":"T2","geometry":{"shape":"ellipse","x":1010,"y":360,"width":100,"depth":100,"height":75},"parentID":"n42","capacity":4},
  {"id":"n73","type":"plant","label":"","geometry":{"shape":"ellipse","x":60,"y":560,"width":60,"depth":60,"height":120},"parentID":"n42"},
  {"id":"n74","type":"plant","label":"","geometry":{"shape":"ellipse","x":290,"y":560,"width":60,"depth":60,"height":120},"parentID":"n42"},
  {"id":"n75","type":"plant","label":"","geometry":{"shape":"ellipse","x":520,"y":560,"width":60,"depth":60,"height":120},"parentID":"n42"},
  {"id":"n76","type":"plant","label":"","geometry":{"shape":"ellipse","x":750,"y":560,"width":60,"depth":60,"height":120},"parentID":"n42"},
  {"id":"n77","type":"plant","label":"","geometry":{"shape":"ellipse","x":980,"y":560,"width":60,"depth":60,"height":120},"parentID":"n42"},
  {"id":"n78","type":"plant","label":"","geometry":{"shape":"ellipse","x":1440,"y":560,"width":60,"depth":60,"height":120},"parentID":"n42"}
];

export const floorPlan: PlanNode[] = nodes.map((n) => (BUSY.has(n.label) && n.capacity ? { ...n, color: "green" } : n));

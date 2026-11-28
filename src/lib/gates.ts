/**
 * Logic gate symbols (the standard shapes in the Cambridge 0478 syllabus), as SVG path data, shared by
 * question figures and the Computer Science visuals. A gate sits in a w × h box with its top-left corner
 * at (x, y): inputs on the left, the output on the right, half-way down.
 */
export type GateType = "NOT" | "AND" | "OR" | "NAND" | "NOR" | "XOR";

export interface GateShape {
  /** The outline (closed). */
  body: string;
  /** Extra line drawn behind an XOR gate's body. */
  extra?: string;
  /** The small circle on NOT, NAND and NOR outputs. */
  bubble?: { cx: number; cy: number; r: number };
  /** Where input wires end (one for NOT, two for the others), and where the output wire starts. */
  inputs: [number, number][];
  output: [number, number];
}

const f = (n: number) => n.toFixed(1);

function andBody(x: number, y: number, w: number, h: number): string {
  const r = h / 2;
  return `M${f(x)} ${f(y)} H${f(x + w - r)} A${f(r)} ${f(r)} 0 0 1 ${f(x + w - r)} ${f(y + h)} H${f(x)} Z`;
}

function orBody(x: number, y: number, w: number, h: number): string {
  return (
    `M${f(x)} ${f(y)} Q${f(x + w * 0.62)} ${f(y)} ${f(x + w)} ${f(y + h / 2)} ` +
    `Q${f(x + w * 0.62)} ${f(y + h)} ${f(x)} ${f(y + h)} Q${f(x + w * 0.28)} ${f(y + h / 2)} ${f(x)} ${f(y)} Z`
  );
}

export function gateShape(type: GateType, x: number, y: number, w = 40, h = 30): GateShape {
  const r = 3.5;
  const mid = y + h / 2;
  const two: [number, number][] = [
    [x, y + h * 0.27],
    [x, y + h * 0.73],
  ];
  // Wires into an OR-shaped gate end on its curved back.
  const twoOr: [number, number][] = two.map(([, yy]) => [x + w * 0.1, yy]);
  switch (type) {
    case "NOT":
      return {
        body: `M${f(x)} ${f(y + 2)} L${f(x + w - 2 * r)} ${f(mid)} L${f(x)} ${f(y + h - 2)} Z`,
        bubble: { cx: x + w - r, cy: mid, r },
        inputs: [[x, mid]],
        output: [x + w, mid],
      };
    case "AND":
      return { body: andBody(x, y, w, h), inputs: two, output: [x + w, mid] };
    case "NAND":
      return { body: andBody(x, y, w - 2 * r, h), bubble: { cx: x + w - r, cy: mid, r }, inputs: two, output: [x + w, mid] };
    case "OR":
      return { body: orBody(x, y, w, h), inputs: twoOr, output: [x + w, mid] };
    case "NOR":
      return { body: orBody(x, y, w - 2 * r, h), bubble: { cx: x + w - r, cy: mid, r }, inputs: twoOr, output: [x + w, mid] };
    case "XOR":
      return {
        body: orBody(x + 6, y, w - 6, h),
        extra: `M${f(x)} ${f(y)} Q${f(x + (w - 6) * 0.28)} ${f(mid)} ${f(x)} ${f(y + h)}`,
        inputs: two.map(([, yy]) => [x + w * 0.08, yy]),
        output: [x + w, mid],
      };
  }
}

/** The output of a gate for given inputs (NOT uses only the first). */
export function gateOut(type: GateType, a: boolean, b = false): boolean {
  switch (type) {
    case "NOT":
      return !a;
    case "AND":
      return a && b;
    case "OR":
      return a || b;
    case "NAND":
      return !(a && b);
    case "NOR":
      return !(a || b);
    case "XOR":
      return a !== b;
  }
}

/**
 * Marking sketched graphs and force diagrams on the device, by the features a mark scheme looks for.
 */
import type { ForcesQuestion, SketchQuestion, SketchSegment } from "../content/schema";

/** Turns a freehand stroke into y values at evenly spaced x positions (averaging jitter, filling gaps). */
export function sampleStroke(stroke: [number, number][], x0: number, x1: number, bins = 60): (number | undefined)[] {
  const sums = new Array(bins).fill(0);
  const counts = new Array(bins).fill(0);
  for (const [x, y] of stroke) {
    // Points on the right-hand edge belong to the last bin.
    const i = Math.min(bins - 1, Math.floor(((x - x0) / (x1 - x0)) * bins));
    if (i >= 0 && i < bins) {
      sums[i] += y;
      counts[i]++;
    }
  }
  const ys: (number | undefined)[] = sums.map((s, i) => (counts[i] ? s / counts[i] : undefined));
  // Fill gaps between drawn bins by straight lines.
  let last = -1;
  for (let i = 0; i < bins; i++) {
    if (ys[i] === undefined) continue;
    if (last >= 0 && i - last > 1) for (let k = last + 1; k < i; k++) ys[k] = ys[last]! + ((ys[i]! - ys[last]!) * (k - last)) / (i - last);
    last = i;
  }
  return ys;
}

export interface SketchResult {
  coverageOk: boolean;
  through: boolean[];
  segments: boolean[];
  correct: boolean;
}

export function markSketch(q: SketchQuestion, stroke: [number, number][]): SketchResult {
  const x0 = q.x.min ?? 0;
  const y0 = q.y.min ?? 0;
  const H = q.y.max - y0;
  const W = q.x.max - x0;
  const bins = 60;
  const ys = sampleStroke(stroke, x0, q.x.max, bins);
  // y at x; if that bin wasn't drawn (a fast stroke, or stopping just short of the end), use the nearest
  // drawn bin up to 4 bins away.
  const at = (x: number) => {
    const i = Math.min(bins - 1, Math.max(0, Math.round(((x - x0) / W) * bins - 0.5)));
    for (let d = 0; d <= 4; d++) {
      if (ys[i - d] !== undefined) return ys[i - d];
      if (ys[i + d] !== undefined) return ys[i + d];
    }
    return undefined;
  };
  const xs = stroke.map((p) => p[0]);
  const first = Math.min(...q.segments.map((s) => s.from));
  const lastX = Math.max(...q.segments.map((s) => s.to));
  const coverageOk = stroke.length > 3 && Math.min(...xs) <= first + 0.06 * W && Math.max(...xs) >= lastX - 0.06 * W;

  const through = (q.through ?? []).map((t) => stroke.some(([x, y]) => Math.abs(x - t.x) <= t.tolX && Math.abs(y - t.y) <= t.tolY));

  const segOk = (s: SketchSegment): boolean => {
    const L = s.to - s.from;
    const yF = at(s.from + L * 0.03);
    const yT = at(s.to - L * 0.03);
    const yM = at(s.from + L / 2);
    const y1 = at(s.from + L / 3);
    const y2 = at(s.to - L / 3);
    if ([yF, yT, yM, y1, y2].some((v) => v === undefined)) return false;
    const dy = yT! - yF!;
    const chord = (yF! + yT!) / 2;
    const sFirst = y1! - yF!;
    const sLast = yT! - y2!;
    // Values inside the stretch, to check it doesn't wander far (for flat lines).
    const inside: number[] = [];
    for (let k = 1; k < 10; k++) {
      const v = at(s.from + (L * k) / 10);
      if (v !== undefined) inside.push(v);
    }
    switch (s.shape) {
      case "flat":
        return Math.abs(dy) < 0.1 * H && inside.every((v) => Math.abs(v - yF!) < 0.12 * H);
      case "rise":
        return dy > 0.08 * H && Math.abs(yM! - chord) < 0.08 * H;
      case "fall":
        return dy < -0.08 * H && Math.abs(yM! - chord) < 0.08 * H;
      case "rise-flattening":
        return dy > 0.08 * H && yM! - chord > 0.02 * H && sLast < sFirst * 0.75;
      case "rise-steepening":
        return dy > 0.08 * H && chord - yM! > 0.02 * H && sLast > sFirst * 1.33;
      case "fall-flattening":
        return dy < -0.08 * H && chord - yM! > 0.02 * H && Math.abs(sLast) < Math.abs(sFirst) * 0.75;
      case "fall-steepening":
        return dy < -0.08 * H && yM! - chord > 0.02 * H && Math.abs(sLast) > Math.abs(sFirst) * 1.33;
    }
  };
  const segments = q.segments.map(segOk);
  return { coverageOk, through, segments, correct: coverageOk && through.every(Boolean) && segments.every(Boolean) };
}

/** A force the student has drawn: its name, direction (degrees, 0 = right, 90 = up) and size (1 small … 3 large). */
export interface DrawnForce {
  name: string;
  angle: number;
  size: number;
}

export interface ForcesResult {
  /** For each expected force: present with the right direction? */
  expected: boolean[];
  /** Names drawn that shouldn't be there (or drawn twice). */
  extra: string[];
  sizes: boolean[];
  correct: boolean;
}

const same = (a: number, b: number) => ((((a - b) % 360) + 360) % 360) === 0;

export function markForces(q: ForcesQuestion, drawn: DrawnForce[]): ForcesResult {
  const expected = q.expected.map((e) => drawn.some((d) => d.name === e.name && same(d.angle, e.angle)));
  const names = drawn.map((d) => d.name);
  const extra = names.filter((n, i) => !q.expected.some((e) => e.name === n) || names.indexOf(n) !== i);
  const sizeOf = (n: string) => drawn.find((d) => d.name === n)?.size;
  const sizes = (q.sizes ?? []).map((r) => {
    const a = sizeOf(r.a);
    const b = sizeOf(r.b);
    if (a === undefined || b === undefined) return false;
    return r.relation === "equal" ? a === b : a > b;
  });
  return { expected, extra, sizes, correct: expected.every(Boolean) && extra.length === 0 && sizes.every(Boolean) };
}

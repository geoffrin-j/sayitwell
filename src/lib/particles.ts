/**
 * Particle diagrams ("draw the arrangement of particles in a liquid"), marked on the device by rules,
 * the way a Cambridge mark scheme does: separation (touching or far apart), arrangement (regular,
 * irregular, or random and spread out) and enough particles to show it.
 */
import type { ParticlesQuestion } from "../content/schema";

/** The drawing box, in SVG units, and the particle radius. */
export const BOX = { w: 300, h: 210 };
export const R = 11;
const D = 2 * R;
export const MAX_PARTICLES = 40;

export type Pt = [number, number];

const dist = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/**
 * Adds a particle where she tapped, or removes the one she tapped on. A tap that would overlap
 * another particle is moved out until the two just touch. With `snap`, particles sit on a grid of
 * touching rows, from the bottom of the box.
 */
export function tapParticle(list: Pt[], x: number, y: number, snap: boolean): Pt[] {
  if (snap) {
    const cols = Math.floor((BOX.w - D) / D);
    const rows = Math.floor((BOX.h - D) / D);
    const gx = R + clamp(Math.round((x - R) / D), 0, cols) * D;
    const gy = BOX.h - R - clamp(Math.round((BOX.h - R - y) / D), 0, rows) * D;
    const hit = list.findIndex((p) => dist(p, [gx, gy]) < R);
    if (hit >= 0) return list.filter((_, i) => i !== hit);
    if (list.length >= MAX_PARTICLES) return list;
    return [...list, [gx, gy]];
  }
  const hit = list.findIndex((p) => dist(p, [x, y]) <= R);
  if (hit >= 0) return list.filter((_, i) => i !== hit);
  if (list.length >= MAX_PARTICLES) return list;
  let p: Pt = [clamp(x, R, BOX.w - R), clamp(y, R, BOX.h - R)];
  const near = list.filter((q) => dist(q, p) < D * 0.98);
  if (near.length) {
    const q = near.reduce((a, b) => (dist(a, p) <= dist(b, p) ? a : b));
    const len = dist(q, p) || 1;
    p = [clamp(q[0] + ((p[0] - q[0]) / len) * D, R, BOX.w - R), clamp(q[1] + ((p[1] - q[1]) / len) * D, R, BOX.h - R)];
    if (list.some((o) => dist(o, p) < D * 0.98)) return list;
  }
  return [...list, p];
}

/** Each particle's distance to its nearest neighbour, in particle diameters. */
function nearest(list: Pt[]): number[] {
  return list.map((p, i) => Math.min(...list.filter((_, j) => j !== i).map((q) => dist(p, q) / D)));
}

/**
 * Regular rows: particles grouped by height into rows; a row counts if it has 3 or more particles
 * side by side, touching; neighbouring rows touch too (square or staggered packing).
 * Regular if at least 80% of the particles are in such rows, with two rows or more.
 */
export function isRegular(list: Pt[]): boolean {
  if (list.length < 6) return false;
  const sorted = [...list].sort((a, b) => a[1] - b[1]);
  const rows: Pt[][] = [];
  for (const p of sorted) {
    const row = rows.find((r) => Math.abs(r.reduce((s, q) => s + q[1], 0) / r.length - p[1]) <= 0.3 * D);
    if (row) row.push(p);
    else rows.push([p]);
  }
  const good = rows
    .map((r) => [...r].sort((a, b) => a[0] - b[0]))
    .filter((r) => r.length >= 3 && r.every((p, i) => i === 0 || (p[0] - r[i - 1][0] >= 0.85 * D && p[0] - r[i - 1][0] <= 1.2 * D)));
  if (good.length < 2) return false;
  const ys = good.map((r) => r.reduce((s, q) => s + q[1], 0) / r.length).sort((a, b) => a - b);
  const stacked = ys.every((y, i) => i === 0 || (y - ys[i - 1] >= 0.75 * D && y - ys[i - 1] <= 1.2 * D));
  const inRows = good.reduce((n, r) => n + r.length, 0);
  return stacked && inRows >= 0.8 * list.length;
}

export interface ParticlesResult {
  separation: boolean;
  arrangement: boolean;
  count: boolean;
  /** Marks out of 3. */
  got: number;
  correct: boolean;
}

export const minParticles = (q: ParticlesQuestion) => q.min ?? (q.state === "gas" ? 5 : 9);

export function markParticles(q: ParticlesQuestion, list: Pt[]): ParticlesResult {
  const n = list.length;
  const nn = n > 1 ? nearest(list) : [];
  const share = (f: (d: number) => boolean) => (n > 1 ? nn.filter(f).length / n : 0);
  let separation = false;
  let arrangement = false;
  const count = n >= minParticles(q);
  if (q.state === "solid") {
    separation = share((d) => d <= 1.15) >= 0.85;
    arrangement = isRegular(list);
  } else if (q.state === "liquid") {
    separation = share((d) => d <= 1.15) >= 0.7;
    arrangement = n >= 4 && !isRegular(list);
  } else {
    separation = n >= 2 && share((d) => d >= 1.8) >= 0.85;
    // Spread through the container: particles in at least 3 of its 4 quarters.
    const quarters = new Set(list.map(([x, y]) => `${x < BOX.w / 2 ? 0 : 1}${y < BOX.h / 2 ? 0 : 1}`));
    arrangement = n >= 4 && quarters.size >= 3 && !isRegular(list);
  }
  // The number of particles only earns its mark alongside a correct feature of the state.
  const countMark = count && (separation || arrangement);
  const got = [separation, arrangement, countMark].filter(Boolean).length;
  return { separation, arrangement, count: countMark, got, correct: got === 3 };
}

/** What each mark asks for, in mark-scheme words. */
export function particleCriteria(q: ParticlesQuestion): [string, string, string] {
  const min = minParticles(q);
  if (q.state === "solid") return ["Particles touching (no gaps)", "Regular arrangement, in rows", `At least ${min} particles`];
  if (q.state === "liquid") return ["Most particles touching", "Irregular (random) arrangement, not in rows", `At least ${min} particles`];
  return ["Particles far apart (not touching)", "Random arrangement, spread through the whole container", `At least ${min} particles`];
}

/** A correct drawing to show after marking. */
export function modelParticles(state: ParticlesQuestion["state"]): Pt[] {
  if (state === "solid") {
    const out: Pt[] = [];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) out.push([BOX.w / 2 - 2.5 * D + c * D, BOX.h - R - r * D]);
    return out;
  }
  if (state === "liquid") {
    // Touching but jumbled, filling the bottom of the box.
    return [
      [40, 199], [62, 198], [84, 199], [106, 199], [130, 198], [152, 199], [176, 199], [198, 198], [221, 199], [244, 199], [266, 198],
      [51, 179], [74, 177], [95, 180], [119, 178], [142, 178], [165, 180], [188, 177], [211, 179], [234, 177], [256, 180],
      [62, 157], [86, 158], [131, 156], [153, 158], [200, 156], [223, 158], [108, 160],
    ];
  }
  return [
    [40, 40], [130, 30], [240, 52], [80, 105], [190, 115], [270, 150], [35, 175], [140, 180], [215, 190], [150, 100],
  ];
}

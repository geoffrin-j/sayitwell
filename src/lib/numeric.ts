/**
 * Marking a typed numerical answer the way a mark scheme does: is the value right (within tolerance),
 * is the unit right, and is it given to a sensible precision?
 */
import type { NumericQuestion } from "../content/schema";

/** The number a student typed, as written (so decimals and significant figures can be counted). */
export interface ParsedNumber {
  value: number;
  /** Mantissa digits as typed, e.g. "23.50" for 23.50 or "1.2" for 1.2 × 10³. */
  digits: string;
}

const SUP: Record<string, string> = { "⁻": "-", "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9" };

/** Reads "23.5", "-0.50", "2.4e5", "2.4 × 10^5", "2.4x10⁵" and "1 500". Returns undefined if not a number. */
export function parseNumber(raw: string): ParsedNumber | undefined {
  let t = raw.trim().replace(/[−–]/g, "-").replace(/(\d)[ ,](?=\d{3}\b)/g, "$1");
  t = t.replace(/[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (m) => "^" + [...m].map((c) => SUP[c]).join(""));
  const m = t.match(/^([-+]?(?:\d+\.?\d*|\.\d+))\s*(?:(?:[x×*]\s*10\s*\^?\s*([-+]?\d+))|(?:[eE]([-+]?\d+)))?$/);
  if (!m) return undefined;
  const exp = Number(m[2] ?? m[3] ?? 0);
  const value = Number(m[1]) * 10 ** exp;
  return Number.isFinite(value) ? { value, digits: m[1].replace(/^[-+]/, "") } : undefined;
}

/** Decimal places as typed: "23.50" → 2. */
export function decimalsOf(p: ParsedNumber): number {
  const i = p.digits.indexOf(".");
  return i < 0 ? 0 : p.digits.length - i - 1;
}

/** Significant figures as typed: "0.0450" → 3, "1500" → 2 (trailing zeros without a point are not counted). */
export function sigFigsOf(p: ParsedNumber): number {
  let d = p.digits;
  const hasPoint = d.includes(".");
  d = d.replace(".", "").replace(/^0+/, "");
  if (!hasPoint) d = d.replace(/0+$/, "");
  return Math.max(d.length, 1);
}

/** Unit written in a standard way: "cm^3", "cm3" → "cm³"; "m/s^2" → "m/s²"; spaces removed. */
export function normaliseUnit(u: string): string {
  return u
    .trim()
    .replace(/\s+/g, "")
    .replace(/\^?2(?![0-9])/g, "²")
    .replace(/\^?3(?![0-9])/g, "³")
    .replace(/\^-1|⁻¹/g, "⁻¹")
    .replace(/mL$/i, "ml")
    .replace(/^ohms?$/i, "Ω");
}

export interface NumericResult {
  valueOk: boolean;
  unitOk: boolean;
  precisionOk: boolean;
  /** All three right. */
  correct: boolean;
  /** One short sentence per problem, in mark-scheme language. */
  notes: string[];
}

/** Marks `typed` (the number) and `unit` against the question. */
export function markNumeric(q: NumericQuestion, typed: string, unit: string): NumericResult | undefined {
  const p = parseNumber(typed);
  if (!p) return undefined;
  const notes: string[] = [];
  const valueOk = Math.abs(p.value - q.answer) <= q.tolerance + 1e-9;
  if (!valueOk) notes.push("The value isn't right: check the reading or the working.");
  let unitOk = true;
  if (q.unit) {
    const accepted = [q.unit, ...(q.units ?? [])].map(normaliseUnit);
    unitOk = accepted.includes(normaliseUnit(unit));
    if (!unit.trim()) notes.push("No unit: a numerical answer without its unit loses a mark.");
    else if (!unitOk) notes.push(`Wrong unit: it should be ${q.unit}.`);
  }
  let precisionOk = true;
  if (q.decimals !== undefined && decimalsOf(p) !== q.decimals) {
    precisionOk = false;
    notes.push(
      q.decimals === 0
        ? "Record this reading as a whole number of units, matching the instrument's precision."
        : `Record the reading to ${q.decimals} decimal place${q.decimals === 1 ? "" : "s"}, matching the instrument's precision.`,
    );
  }
  if (q.sigFigs) {
    const sf = sigFigsOf(p);
    if (sf < q.sigFigs[0] || sf > q.sigFigs[1]) {
      precisionOk = false;
      notes.push(
        sf > q.sigFigs[1]
          ? `Too many significant figures: give ${q.sigFigs[0] === q.sigFigs[1] ? q.sigFigs[0] : `${q.sigFigs[0]} or ${q.sigFigs[1]}`}, matching the data.`
          : `Too few significant figures: give ${q.sigFigs[0] === q.sigFigs[1] ? q.sigFigs[0] : `${q.sigFigs[0]} or ${q.sigFigs[1]}`}.`,
      );
    }
  }
  return { valueOk, unitOk, precisionOk, correct: valueOk && unitOk && precisionOk, notes };
}

/** Least-squares straight line through points: y = m x + c. */
export function bestFit(points: [number, number][]): { m: number; c: number } {
  const n = points.length;
  const sx = points.reduce((a, p) => a + p[0], 0);
  const sy = points.reduce((a, p) => a + p[1], 0);
  const sxx = points.reduce((a, p) => a + p[0] * p[0], 0);
  const sxy = points.reduce((a, p) => a + p[0] * p[1], 0);
  const m = (n * sxy - sx * sy) / (n * sxx - sx * sx);
  return { m, c: (sy - m * sx) / n };
}

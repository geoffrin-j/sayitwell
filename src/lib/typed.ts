/**
 * Marking typed answers (binary, hexadecimal, denary, short words) and tick-box tables, on the device,
 * the way a Computer Science mark scheme does: exact answers, one mark per box or per row.
 */
import type { GridQuestion, OrderQuestion, TapQuestion, TraceQuestion, TypedField, TypedQuestion } from "../content/schema";

export interface FieldResult {
  ok: boolean;
  /** Why it lost the mark, in mark-scheme words; empty when right. */
  note: string;
}

const clean = (s: string) => s.replace(/[\s_]/g, "").replace(/[−–]/g, "-");

/** Normalised form of an answer, or undefined if it isn't the right kind of thing. */
function normalise(raw: string, f: TypedField): string | undefined {
  const s = clean(raw);
  if (!s) return undefined;
  if (f.format === "binary") return /^[01]+$/.test(s) ? s : undefined;
  if (f.format === "hex") {
    const h = s.replace(/^(0x|&h|&|#)/i, "").toUpperCase();
    return /^[0-9A-F]+$/.test(h) ? h.replace(/^0+(?=.)/, "") : undefined;
  }
  if (f.format === "denary") return /^[+-]?\d+$/.test(s) ? String(Number(s)) : undefined;
  if (f.format === "config") return /^\d+([,.;:\-]\d+)*$/.test(raw.trim().replace(/\s*([,.;:\-])\s*/g, "$1").replace(/\s+/g, ",")) ? (raw.match(/\d+/g) ?? []).map(Number).join(",") : undefined;
  return raw.trim().replace(/[−–]/g, "-").replace(/\s+/g, " ").toLowerCase();
}

export function markField(f: TypedField, raw: string): FieldResult {
  const s = clean(raw);
  if (!s) return { ok: false, note: "Left blank." };
  if (f.format === "logic") return markLogic(f.answers[0], raw);
  if (f.format === "sentence") return markSentence(f.answers, raw);
  const mine = normalise(raw, f);
  if (mine === undefined) {
    if (f.format === "config") return { ok: false, note: "Write the number of electrons in each shell, separated by commas, e.g. 2,8,3." };
    const what = f.format === "binary" ? "binary uses only the digits 0 and 1" : f.format === "hex" ? "hexadecimal uses only 0–9 and A–F" : "give a whole number";
    return { ok: false, note: `That isn't a ${f.format === "denary" ? "denary number" : f.format + " number"}: ${what}.` };
  }
  const wants = f.answers.map((a) => normalise(a, f)!);
  if (f.format === "binary") {
    const value = (b: string) => parseInt(b, 2);
    const right = wants.includes(mine);
    if (f.bits && mine.length !== f.bits) {
      const sameValue = wants.some((w) => value(w) === value(mine));
      return {
        ok: false,
        note: sameValue
          ? `Right value, but write all ${f.bits} bits (with leading zeros).`
          : `Write exactly ${f.bits} bits.`,
      };
    }
    return right ? { ok: true, note: "" } : { ok: false, note: "Not the right binary number: check your working." };
  }
  return wants.includes(mine) ? { ok: true, note: "" } : { ok: false, note: "Not the right answer: check your working." };
}

/* English corrections: capitals and punctuation count; spaces and quote styles don't. */
const tidySentence = (s: string) =>
  s.trim().replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[—–]/g, "-").replace(/\s+/g, " ").replace(/\s+([,.;:!?])/g, "$1");
const wordsOnly = (s: string) => tidySentence(s).toLowerCase().replace(/[^a-z0-9' ]/g, "").replace(/\s+/g, " ").trim();

function markSentence(answers: string[], raw: string): FieldResult {
  const mine = tidySentence(raw);
  if (answers.some((a) => tidySentence(a) === mine)) return { ok: true, note: "" };
  if (answers.some((a) => wordsOnly(a) === wordsOnly(raw)))
    return { ok: false, note: "The words are right: check the capital letters and punctuation." };
  return { ok: false, note: "Not quite: compare your words with the answer." };
}

export interface TypedResult {
  fields: FieldResult[];
  got: number;
  max: number;
  correct: boolean;
}

export function markTyped(q: TypedQuestion, values: string[]): TypedResult {
  const fields = q.fields.map((f, i) => markField(f, values[i] ?? ""));
  const right = fields.filter((f) => f.ok).length;
  const max = q.marks ?? q.fields.length;
  const got = Math.round((right / q.fields.length) * max * 2) / 2;
  return { fields, got, max, correct: right === q.fields.length };
}

export interface GridResult {
  rows: boolean[];
  got: number;
  max: number;
  correct: boolean;
}

const sameSet = (a: number[], b: number[]) => a.length === b.length && a.every((x) => b.includes(x));

/** Marks per row, scaled to the question's marks and rounded down (as "4 rows right: 3 marks"). */
export function markGrid(q: GridQuestion, ticks: number[][]): GridResult {
  const rows = q.rows.map((r, i) => sameSet(r.answer, ticks[i] ?? []));
  const right = rows.filter(Boolean).length;
  const max = q.marks ?? q.rows.length;
  const got = Math.floor((right / q.rows.length) * max + 1e-9);
  return { rows, got, max, correct: right === q.rows.length };
}

/** Question kinds whose test score is the share of marks they record (not all-or-nothing). */
export const scoredByShare = (kind: string) => ["written", "particles", "typed", "grid", "trace", "tap"].includes(kind);

/* ---------------- Tap the word(s) ---------------- */

export interface TapToken {
  text: string;
  /** A word that can be tapped (punctuation and spaces can't). */
  word: boolean;
  /** One of the words to find. */
  target: boolean;
  /** "\n" starts a new paragraph. */
  br?: boolean;
}

/** Splits a tap question's text into words, punctuation and spaces; [bracketed] words are the targets. */
export function tapTokens(text: string): TapToken[] {
  const out: TapToken[] = [];
  for (const m of text.matchAll(/\[([^\]]+)\]|\n|[A-Za-z0-9À-ÿ]+(?:['’][A-Za-z]+)*|\s+|[^\sA-Za-z0-9À-ÿ[\]]/g)) {
    if (m[1] !== undefined) {
      // A bracket may hold a word with punctuation inside it ("well-known"): the whole thing is one target.
      out.push({ text: m[1], word: true, target: true });
    } else if (m[0] === "\n") out.push({ text: "", word: false, target: false, br: true });
    else out.push({ text: m[0], word: /[A-Za-z0-9À-ÿ]/.test(m[0]), target: false });
  }
  // When the answer is a punctuation mark ("tap the wrong comma"), every punctuation mark can be tapped,
  // so the answer isn't the only tappable one.
  const punctuationAnswer = out.some((t) => t.target && !/[A-Za-z0-9À-ÿ]/.test(t.text));
  if (punctuationAnswer) for (const t of out) if (!t.word && !t.br && t.text.trim()) t.word = true;
  return out;
}

export const tapMarks = (q: TapQuestion) => q.marks ?? tapTokens(q.text).filter((t) => t.target).length;

export interface TapResult {
  hits: number;
  wrong: number;
  targets: number;
  got: number;
  max: number;
  correct: boolean;
}

export function markTap(q: TapQuestion, picked: number[]): TapResult {
  const tokens = tapTokens(q.text);
  const targets = tokens.filter((t) => t.target).length;
  const hits = picked.filter((i) => tokens[i]?.target).length;
  const wrong = picked.length - hits;
  const max = tapMarks(q);
  const got = Math.max(0, Math.floor(((hits - wrong) / targets) * max + 1e-9));
  return { hits, wrong, targets, got, max, correct: hits === targets && wrong === 0 };
}

/* ---------------- Put the words in order ---------------- */

/** The words of the model answer (without its final . ? !) and that end mark. */
export function orderParts(answer: string): { words: string[]; end: string } {
  const t = answer.trim();
  const end = /[.?!]$/.test(t) ? t.slice(-1) : "";
  return { words: (end ? t.slice(0, -1) : t).trim().split(/\s+/), end };
}

/** The tiles in a fixed mixed order for this question (seeded by its id), never the answer's own order. */
export function orderTiles(q: OrderQuestion): string[] {
  const { words } = orderParts(q.answers[0]);
  let h = 2166136261;
  for (const ch of q.id) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
  const order = words.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0;
    h = Math.imul(h ^ (h >>> 13), 3266489909) >>> 0;
    const j = h % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  const tiles = order.map((i) => words[i]);
  // Still in the right order (or a matching one): move the first tile to the end.
  if (words.length > 1 && tiles.join(" ") === words.join(" ")) tiles.push(tiles.shift()!);
  return tiles;
}

// Capitals are ignored: the tiles fix the spelling, and another accepted order starts with a different word.
const flat = (s: string) => s.replace(/[’‘]/g, "'").replace(/\s+/g, " ").trim().toLowerCase();

/** Right if the built sentence matches any accepted answer. */
export function markOrder(q: OrderQuestion, built: string[]): boolean {
  const { end } = orderParts(q.answers[0]);
  const sentence = flat(built.join(" ") + end);
  return q.answers.some((a) => flat(a) === sentence);
}

/* ---------------- Logic expressions ---------------- */

type Expr = { op: "var"; name: string } | { op: "NOT"; a: Expr } | { op: string; a: Expr; b: Expr };
const GATE_WORDS: Record<string, string> = { AND: "AND", OR: "OR", NOT: "NOT", NAND: "NAND", NOR: "NOR", XOR: "XOR", EOR: "XOR" };
const SYMBOLS: Record<string, string> = { ".": "AND", "∧": "AND", "&": "AND", "+": "OR", "∨": "OR", "|": "OR", "¬": "NOT", "~": "NOT", "!": "NOT", "⊕": "XOR" };

/** Parses a logic expression (NOT before AND/NAND, then XOR, then OR/NOR); undefined if it isn't one. */
export function parseLogic(text: string): Expr | undefined {
  const tokens = text.toUpperCase().match(/[A-Z]+|[().∧&+∨|¬~!⊕]/g) ?? [];
  if (tokens.join("") !== text.toUpperCase().replace(/\s+/g, "")) return undefined;
  let i = 0;
  const peek = () => (tokens[i] ? (GATE_WORDS[tokens[i]] ?? SYMBOLS[tokens[i]] ?? tokens[i]) : undefined);
  const level = (ops: string[], next: () => Expr | undefined) => (): Expr | undefined => {
    let left = next();
    while (left && ops.includes(peek() ?? "")) {
      const op = peek()!;
      i++;
      const right = next();
      if (!right) return undefined;
      left = { op, a: left, b: right };
    }
    return left;
  };
  const atom = (): Expr | undefined => {
    const t = peek();
    if (t === "NOT") {
      i++;
      const a = atom();
      return a && { op: "NOT", a };
    }
    if (t === "(") {
      i++;
      const e = or();
      if (peek() !== ")") return undefined;
      i++;
      return e;
    }
    if (t && /^[A-Z]$/.test(t)) {
      i++;
      return { op: "var", name: t };
    }
    return undefined;
  };
  const and = level(["AND", "NAND"], atom);
  const xor = level(["XOR"], and);
  const or = level(["OR", "NOR"], xor);
  const e = or();
  return e && i === tokens.length ? e : undefined;
}

function evalLogic(e: Expr, v: Record<string, boolean>): boolean {
  if (e.op === "var") return v[(e as { name: string }).name] ?? false;
  if (e.op === "NOT") return !evalLogic((e as { a: Expr }).a, v);
  const { a, b } = e as { a: Expr; b: Expr };
  const x = evalLogic(a, v), y = evalLogic(b, v);
  return { AND: x && y, OR: x || y, NAND: !(x && y), NOR: !(x || y), XOR: x !== y }[e.op] ?? false;
}

const varsOf = (e: Expr): string[] =>
  e.op === "var" ? [(e as { name: string }).name] : e.op === "NOT" ? varsOf((e as { a: Expr }).a) : [...varsOf((e as { a: Expr }).a), ...varsOf((e as { b: Expr }).b)];

/** The output column of an expression's truth table over `vars` (in order, from all 0s to all 1s). */
export function truthColumn(e: Expr, vars: string[]): string {
  let out = "";
  for (let n = 0; n < 2 ** vars.length; n++) {
    const v: Record<string, boolean> = {};
    vars.forEach((name, k) => (v[name] = ((n >> (vars.length - 1 - k)) & 1) === 1));
    out += evalLogic(e, v) ? "1" : "0";
  }
  return out;
}

/** "X = A AND B" or just "A AND B": marked by truth table against the expected expression. */
export function markLogic(expected: string, raw: string): FieldResult {
  const want = parseLogic(expected.replace(/^\s*[A-Z]\s*=\s*/i, ""))!;
  const vars = [...new Set(varsOf(want))].sort();
  const mine = parseLogic(raw.replace(/^\s*[A-Z]\s*=\s*/i, ""));
  if (!mine) return { ok: false, note: "That isn't a logic expression: use the inputs with AND, OR, NOT, NAND, NOR, XOR and brackets." };
  const extra = [...new Set(varsOf(mine))].filter((x) => !vars.includes(x));
  if (extra.length) return { ok: false, note: `There is no input called ${extra.join(", ")} here.` };
  return truthColumn(mine, vars) === truthColumn(want, vars)
    ? { ok: true, note: "" }
    : { ok: false, note: "This expression gives a different truth table: check it row by row." };
}

/* ---------------- Trace tables, truth tables and query results ---------------- */

/** Cells are compared ignoring case, spaces and quotes; numbers by value (5 = 5.0). */
export function sameCell(a: string, b: string): boolean {
  const n = (x: string) => x.trim().replace(/^["'“”‘’]|["'“”‘’]$/g, "").replace(/\s+/g, " ").toLowerCase();
  const x = n(a), y = n(b);
  if (x === y) return true;
  return x !== "" && y !== "" && !isNaN(Number(x)) && !isNaN(Number(y)) && Number(x) === Number(y);
}

export interface TraceResult {
  /** Per cell: true right, false wrong, undefined for a given cell. */
  cells: (boolean | undefined)[][];
  /** Per column (marked by column): true right, false wrong, undefined if nothing to fill. */
  columns: (boolean | undefined)[];
  got: number;
  max: number;
  correct: boolean;
}

/** The blank cells she should fill in, column by column. */
export const blanksIn = (q: TraceQuestion, col: number) => q.rows.map((r, i) => (r[col] === null ? i : -1)).filter((i) => i >= 0);

export function traceMarks(q: TraceQuestion): number {
  if (q.marks) return q.marks;
  return q.columns.filter((_, c) => blanksIn(q, c).length > 0).length;
}

export function markTrace(q: TraceQuestion, values: string[][]): TraceResult {
  const cells = q.rows.map((r, i) => r.map((given, c) => (given === null ? sameCell(values[i]?.[c] ?? "", q.answer[i][c]) : undefined)));
  const max = traceMarks(q);
  if ((q.markBy ?? "column") === "column") {
    // A column is right when its entries, in order and ignoring blank cells, match the mark scheme's.
    const columns = q.columns.map((_, c) => {
      const rows = blanksIn(q, c);
      if (!rows.length) return undefined;
      const want = rows.map((i) => q.answer[i][c]).filter((x) => x.trim());
      const mine = rows.map((i) => values[i]?.[c] ?? "").filter((x) => x.trim());
      return want.length === mine.length && want.every((w, k) => sameCell(w, mine[k]));
    });
    const marked = columns.filter((x) => x !== undefined);
    const right = marked.filter(Boolean).length;
    const got = Math.floor((right / marked.length) * max + 1e-9);
    return { cells, columns, got, max, correct: right === marked.length };
  }
  const all = cells.flat().filter((x) => x !== undefined);
  const right = all.filter(Boolean).length;
  const per = q.perMark ?? Math.ceil(all.length / max);
  return { cells, columns: [], got: Math.min(max, Math.floor(right / per)), max, correct: right === all.length };
}

// Shared by the browser (Torque/Bond) and the answer-checking server function.

/**
 * Splits a model answer into key points: by line, then by sentence. Never splits
 * inside $maths$, after "e.g."/"i.e.", or inside a number like 9.8.
 */
export function keyPoints(answer: string): string[] {
  const out: string[] = [];
  for (const line of withoutCode(answer).split("\n")) {
    let start = 0;
    let inMath = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === "$") inMath = !inMath;
      if (inMath || !(ch === "." || ch === "?" || ch === "!")) continue;
      const next = line.slice(i + 1, i + 3);
      if (!/^ [A-Z0-9($]/.test(next)) continue;
      const before = line.slice(Math.max(0, i - 4), i + 1).toLowerCase();
      if (/(e\.g|i\.e|etc|vs|approx)\.$/.test(before)) continue;
      // "1. First step" or "(a) 3. Next": a list number, not the end of a sentence.
      if (/(^|\s|\()\d{1,2}$/.test(line.slice(start, i))) continue;
      out.push(line.slice(start, i + 1).trim());
      start = i + 2;
    }
    const rest = line.slice(start).trim();
    if (rest) out.push(rest);
  }
  // Merge very short fragments ("Yes.", "$E = -K$.") into a neighbouring point.
  const short = (p: string) => p.replace(/\$[^$]*\$/g, "x").length < 18;
  const merged: string[] = [];
  let carry = "";
  for (const p of out) {
    if (short(p) && merged.length) merged[merged.length - 1] += " " + p;
    else if (short(p)) carry = carry ? `${carry} ${p}` : p;
    else {
      merged.push(carry ? `${carry} ${p}` : p);
      carry = "";
    }
  }
  if (carry) merged.push(carry);
  return merged;
}

/** A model answer may end with an example program between ``` lines: not a key point, shown on its own. */
const FENCE = /^```[^\n]*\n([\s\S]*?)\n```\s*$/m;
export function withoutCode(answer: string): string {
  return answer.replace(FENCE, "").trim();
}
/** The example program in a model answer (without its fences), if it has one. */
export function codeOf(answer: string): string | undefined {
  return FENCE.exec(answer)?.[1];
}

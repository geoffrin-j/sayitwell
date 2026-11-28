/**
 * The hint ladder. Two AI hints (a nudge, then the first step) come from /api/hint.
 * The last rung, and the whole ladder when the AI isn't available, is built here
 * from the question itself:
 *   multiple choice: cross out wrong options until two are left
 *   written:         show how each key point of the full answer starts
 */
import type { McqQuestion, WrittenQuestion } from "../content/schema";
import { keyPoints } from "./keyPoints";

export interface Hint {
  text: string;
  /** Option indices to cross out (multiple choice). */
  strike?: number[];
  /** Shown as a list under the text. */
  list?: string[];
}

export interface HintIds {
  courseId: string;
  topicId: string;
  questionId: string;
}

const cache = new Map<string, string[] | null>();

/** The two AI hints, or null if the AI isn't available. Asked once per question per visit. */
export async function fetchAiHints(ids: HintIds): Promise<string[] | null> {
  const key = `${ids.courseId}/${ids.questionId}`;
  if (cache.has(key)) return cache.get(key)!;
  let hints: string[] | null = null;
  try {
    const res = await fetch("/api/hint", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(ids),
      signal: AbortSignal.timeout(20000),
    });
    const data = res.ok ? await res.json() : null;
    if (Array.isArray(data?.hints) && data.hints.length >= 2 && data.hints.every((h: unknown) => typeof h === "string")) {
      hints = data.hints.slice(0, 2);
    }
  } catch {
    hints = null;
  }
  // Only remember a success, so a busy moment doesn't stop later tries.
  if (hints) cache.set(key, hints);
  return hints;
}

/** Same few wrong options each time for a given question, but not always the first ones. */
function wrongOrder(q: McqQuestion): number[] {
  let h = 0;
  for (const ch of q.id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const wrong = q.options.map((o, i) => (o.correct ? -1 : i)).filter((i) => i >= 0);
  return wrong.map((i, k) => ({ i, r: (h >> k * 3) & 7 })).sort((a, b) => a.r - b.r || a.i - b.i).map((x) => x.i);
}

/** The first few words of a key point, keeping $maths$ whole. Never more than 40% of it. */
export function pointStart(p: string, words = 5): string {
  const tokens = p.match(/\$[^$]*\$|\S+/g) ?? [];
  const n = Math.min(words, Math.max(1, Math.floor(tokens.length * 0.4)));
  return `${tokens.slice(0, n).join(" ").replace(/[,;:.]$/, "")}…`;
}

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/** Rungs built from the question. `last` is the final rung; `offline` replaces the AI ones. */
export function localHints(q: McqQuestion | WrittenQuestion): { offline: Hint[]; last: Hint } {
  if (q.kind === "mcq") {
    const wrong = wrongOrder(q);
    const strikeAll = wrong.slice(0, Math.max(0, wrong.length - 1));
    const last: Hint = strikeAll.length
      ? {
          text: `I've crossed out ${plural(strikeAll.length, "option", "options")} that can't be right. It's one of the two left.`,
          strike: strikeAll,
        }
      : { text: "Read each option against the idea from the lesson and rule out the ones that break it." };
    const offline: Hint[] =
      strikeAll.length >= 2
        ? [{ text: "I've crossed out one option that can't be right. Can you rule out another?", strike: strikeAll.slice(0, 1) }, last]
        : [last];
    return { offline, last };
  }
  const points = keyPoints(q.modelAnswer);
  const last: Hint = {
    text: `A full answer makes ${plural(points.length, "point", "points")}. ${points.length === 1 ? "It starts" : "They start"} like this:`,
    list: points.map((p) => pointStart(p)),
  };
  const offline: Hint[] =
    points.length > 1
      ? [{ text: `A full answer makes ${points.length} points. The first one starts: "${pointStart(points[0])}"` }, last]
      : [last];
  return { offline, last };
}

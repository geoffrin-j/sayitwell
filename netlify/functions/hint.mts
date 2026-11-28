/**
 * Hint ladder: two hints for one of our exam questions, written by the AI.
 *
 * The browser sends only { courseId, topicId, questionId }. Hints don't depend on the
 * learner, so each question's hints are made once and saved; later requests are
 * served from storage at no cost. The saved copy is keyed by the question's text, so
 * editing a question makes new hints.
 *
 * Settings: LLM_API_KEY, LLM_PROVIDER, LLM_MODEL (see ../shared/llm.ts), and
 *   HINTS_PER_DAY optional; new AI hints per learner (IP address) per day, default 30.
 *   Saved hints don't count.
 *
 * On any problem it answers { fallback: true } and the page uses hints built from
 * the lesson instead.
 */
import type { Context, Config } from "@netlify/functions";
import { getStore } from "@netlify/blobs";
import { aiContext, findCourse } from "../../src/courses/registry";
import { failureCode, fallback, findQuestion, geminiJson, json, llmSettings, sha256, withinDailyLimit, type FoundQuestion } from "../shared/llm";

export const config: Config = { path: "/api/hint", method: "POST" };

const MAX_HINT = 300;

export default async (req: Request, context: Context) => {
  let input: { courseId?: unknown; topicId?: unknown; questionId?: unknown };
  try {
    input = await req.json();
  } catch {
    return json({ error: "Bad request" }, 400);
  }
  const { courseId, topicId, questionId } = input;
  if (typeof courseId !== "string" || typeof topicId !== "string" || typeof questionId !== "string") {
    return json({ error: "Bad request" }, 400);
  }
  const found = findQuestion(courseId, topicId, questionId);
  const course = findCourse(courseId);
  if (!found || !course) return json({ error: "Unknown question" }, 404);

  const llm = llmSettings();
  if (!llm) return fallback("not-configured");

  // Saved hints first: free for everyone after the first request.
  const key = `${courseId}/${questionId}/${await sha256(JSON.stringify(found))}`;
  const store = openStore();
  const saved = await store?.get(key).catch(() => null);
  if (saved) {
    try {
      return json({ hints: cleanHints(JSON.parse(saved), found) });
    } catch {
      // Unreadable copy: make new ones below.
    }
  }

  if (!(await withinDailyLimit(context, "hint-requests", Number(process.env.HINTS_PER_DAY) || 30))) return fallback("limit");

  try {
    const hints =
      llm.provider === "mock"
        ? ["(Test mode) Which idea from this topic does the question depend on?", "(Test mode) Start by writing down what you're given and what you need."]
        : llm.provider === "gemini"
          ? cleanHints(await geminiHints({ apiKey: llm.apiKey!, model: llm.model!, buddy: course.buddy.name, ctx: aiContext(course), found }), found)
          : undefined;
    if (!hints) return fallback("unknown-provider");
    if (llm.provider !== "mock") await store?.set(key, JSON.stringify({ hints })).catch(() => {});
    return json({ hints });
  } catch (e) {
    console.error("hint failed:", e instanceof Error ? e.message : String(e));
    return fallback(failureCode(e));
  }
};

function openStore() {
  try {
    return getStore("hints");
  } catch {
    return undefined; // Local testing without Netlify storage.
  }
}

/** Exactly two short hints, and none that gives away a multiple-choice answer. */
function cleanHints(raw: unknown, found: FoundQuestion): string[] {
  const list = (raw as { hints?: unknown })?.hints;
  if (!Array.isArray(list)) throw new Error("Malformed hints");
  const hints = list.filter((h): h is string => typeof h === "string" && h.trim().length > 0).map((h) => h.trim().slice(0, MAX_HINT));
  if (hints.length < 2) throw new Error("Malformed hints");
  if (found.kind === "mcq") {
    const norm = (s: string) => s.toLowerCase().replace(/\s+/g, " ").trim();
    const right = found.options.filter((o) => o.correct).map((o) => norm(o.text)).filter((t) => t.length >= 8);
    if (hints.some((h) => right.some((r) => norm(h).includes(r)))) throw new Error("Malformed hints: gives the answer away");
  }
  return hints.slice(0, 2);
}

async function geminiHints(o: {
  apiKey: string;
  model: string;
  buddy: string;
  ctx: ReturnType<typeof aiContext>;
  found: FoundQuestion;
}): Promise<unknown> {
  const system = [
    `You are ${o.buddy}, a friendly English tutor helping one of the ${o.ctx.who} who is stuck on a question. Never name an exam board.`,
    "You are given the question and its correct answer. Never reveal the answer.",
    "Write exactly two hints that form a ladder:",
    "1. A nudge (at most 25 words): point to the idea, law or formula the question depends on, ideally as a question to think about.",
    "2. The first step (at most 40 words): what to write down or set up first, with the formula if there is one. Don't do the calculation, give the final value, or say which option is right.",
    `Never mention option letters or numbers. Stay within ${o.ctx.syllabus}. Plain, warm English; second person.`,
    "Write maths in LaTeX between single dollar signs, e.g. $v = u + at$.",
    'Reply only with JSON: {"hints": ["...", "..."]}',
  ].join("\n");
  const f = o.found;
  const user =
    f.kind === "mcq"
      ? [
          `QUESTION:\n${f.question}`,
          `OPTIONS:\n${f.options.map((op) => `- ${op.text}${op.correct ? "   (correct)" : ""}`).join("\n")}`,
        ].join("\n\n")
      : [`QUESTION:\n${f.question}`, `CORRECT ANSWER:\n${f.modelAnswer}`].join("\n\n");
  return geminiJson({
    apiKey: o.apiKey,
    model: o.model,
    system,
    user,
    temperature: 0.4,
    schema: { type: "OBJECT", properties: { hints: { type: "ARRAY", items: { type: "STRING" } } }, required: ["hints"] },
  });
}

/**
 * "Explain it another way": the AI re-explains one part of a lesson (a chat screen or a
 * name-it card) with a different everyday example.
 *
 * The browser sends only { courseId, topicId, screen } (the screen's position in the
 * topic). The text is looked up here, from our own content. Re-explanations don't depend
 * on the learner, so each is made once and saved; the saved copy is keyed by the screen's
 * text, so editing the lesson makes a new one.
 *
 * Settings: LLM_API_KEY, LLM_PROVIDER, LLM_MODEL (see ../shared/llm.ts), and
 *   EXPLAINS_PER_DAY optional; new AI re-explanations per learner (IP address) per day,
 *   default 20. Saved ones don't count.
 */
import type { Context, Config } from "@netlify/functions";
import { getStore } from "@netlify/blobs";
import { aiContext, findCourse } from "../../src/courses/registry";
import type { Topic } from "../../src/content/schema";
import { failureCode, fallback, findTopic, geminiJson, json, llmSettings, sha256, withinDailyLimit } from "../shared/llm";

export const config: Config = { path: "/api/explain", method: "POST" };

const MAX_TEXT = 900;

/** The text of a chat or name-it screen, plus the topic's main idea for context. */
function lessonPart(topic: Topic, screen: number): { part: string; idea: string } | undefined {
  const s = topic.screens[screen];
  const nameIt = topic.screens.find((x) => x.type === "name-it");
  const idea = nameIt?.type === "name-it" ? `${nameIt.term}: ${nameIt.statement}${nameIt.formula ? ` ($${nameIt.formula}$)` : ""}` : "";
  if (s?.type === "chat") return { part: s.messages.join("\n"), idea };
  if (s?.type === "name-it") return { part: [s.intro, `${s.term}: ${s.statement}`, s.formula && `$${s.formula}$`].filter(Boolean).join("\n"), idea };
  return undefined;
}

export default async (req: Request, context: Context) => {
  let input: { courseId?: unknown; topicId?: unknown; screen?: unknown };
  try {
    input = await req.json();
  } catch {
    return json({ error: "Bad request" }, 400);
  }
  const { courseId, topicId, screen } = input;
  if (typeof courseId !== "string" || typeof topicId !== "string" || !Number.isInteger(screen)) {
    return json({ error: "Bad request" }, 400);
  }
  const topic = findTopic(courseId, topicId);
  const course = findCourse(courseId);
  const found = topic && lessonPart(topic, screen as number);
  if (!topic || !course || !found) return json({ error: "Unknown lesson part" }, 404);

  const llm = llmSettings();
  if (!llm) return fallback("not-configured");

  const key = `${courseId}/${topicId}/${screen}/${await sha256(found.part)}`;
  const store = openStore();
  const saved = await store?.get(key).catch(() => null);
  if (saved) {
    try {
      return json({ text: cleanText(JSON.parse(saved)) });
    } catch {
      // Unreadable copy: make a new one below.
    }
  }

  if (!(await withinDailyLimit(context, "explain-requests", Number(process.env.EXPLAINS_PER_DAY) || 20))) return fallback("limit");

  try {
    const text =
      llm.provider === "mock"
        ? "(Test mode) Here the idea would be explained again, with a different everyday example."
        : llm.provider === "gemini"
          ? cleanText(
              await geminiExplain({ apiKey: llm.apiKey!, model: llm.model!, buddy: course.buddy.name, ctx: aiContext(course), title: topic.title, ...found }),
            )
          : undefined;
    if (!text) return fallback("unknown-provider");
    if (llm.provider !== "mock") await store?.set(key, JSON.stringify({ text })).catch(() => {});
    return json({ text });
  } catch (e) {
    console.error("explain failed:", e instanceof Error ? e.message : String(e));
    return fallback(failureCode(e));
  }
};

function openStore() {
  try {
    return getStore("explanations");
  } catch {
    return undefined; // Local testing without Netlify storage.
  }
}

function cleanText(raw: unknown): string {
  const t = (raw as { text?: unknown })?.text;
  if (typeof t !== "string" || t.trim().length < 20) throw new Error("Malformed explanation");
  // Even number of $ signs, or the maths won't render.
  const text = t.trim().slice(0, MAX_TEXT);
  if ((text.match(/\$/g) ?? []).length % 2) throw new Error("Malformed explanation: unbalanced maths");
  return text;
}

async function geminiExplain(o: {
  apiKey: string;
  model: string;
  buddy: string;
  ctx: ReturnType<typeof aiContext>;
  title: string;
  part: string;
  idea: string;
}): Promise<unknown> {
  const system = [
    `You are ${o.buddy}, a friendly English tutor teaching ${o.ctx.who}. Never name an exam board.`,
    "A learner didn't follow one part of a lesson. Explain the same idea again, in a different way.",
    `Use a different everyday example than the lesson does, ideally from ${o.ctx.examples}.`,
    `Keep exactly the same science: don't add new formulas, laws or facts beyond the lesson and ${o.ctx.syllabus}. Accuracy matters more than cleverness.`,
    "At most 90 words, in 2 or 3 short paragraphs separated by a blank line. Second person, warm, plain English, no headings, no lists.",
    "Write any maths in LaTeX between single dollar signs, e.g. $F = ma$.",
    'Reply only with JSON: {"text": "..."}',
  ].join("\n");
  const user = [`TOPIC: ${o.title}`, o.idea && `MAIN IDEA OF THE TOPIC: ${o.idea}`, `THE PART TO EXPLAIN AGAIN:\n${o.part}`].filter(Boolean).join("\n\n");
  return geminiJson({
    apiKey: o.apiKey,
    model: o.model,
    system,
    user,
    temperature: 0.6,
    schema: { type: "OBJECT", properties: { text: { type: "STRING" } }, required: ["text"] },
  });
}

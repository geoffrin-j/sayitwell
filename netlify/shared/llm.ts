/**
 * Shared by the server functions (answer checking, hints): question lookup,
 * per-learner daily limits, and the AI provider call.
 *
 * Settings (Netlify → Site configuration → Environment variables):
 *   LLM_API_KEY    secret key for the provider (never in code or Git)
 *   LLM_PROVIDER   "gemini" | "mock"   (mock needs no key; for local testing)
 *   LLM_MODEL      provider's model name, e.g. a Gemini Flash-Lite model
 */
import type { Context } from "@netlify/functions";
import { getStore } from "@netlify/blobs";
import { chapters as englishUsage } from "../../src/courses/english-usage/catalog";
import type { Chapter, McqQuestion, Topic } from "../../src/content/schema";

const CATALOGS: Record<string, Chapter[]> = { "english-usage": englishUsage };

export type FoundQuestion =
  | { kind: "written"; question: string; modelAnswer: string }
  | { kind: "mcq"; question: string; options: McqQuestion["options"] };

export function findTopic(courseId: string, topicId: string): Topic | undefined {
  return CATALOGS[courseId]?.flatMap((c) => c.topics).find((t) => t.id === topicId);
}

/** Finds a question in our own content, so the AI is only ever used on our questions. */
export function findQuestion(courseId: string, topicId: string, questionId: string): FoundQuestion | undefined {
  const topic = findTopic(courseId, topicId);
  // Figures are described in words so the AI knows what the learner sees.
  const withFig = (q: { question: string; figure?: { alt: string } }) => (q.figure ? `${q.question}\n[Figure: ${q.figure.alt}]` : q.question);
  for (const item of topic?.practice ?? []) {
    if (item.kind === "case") {
      const part = item.parts.find((p) => p.id === questionId);
      if (part) {
        // Structured parts are read with the question's set-up, and the marks for the part.
        const q = `${withFig({ question: item.passage, figure: item.figure })}\n${withFig(part)}`;
        if (part.kind === "mcq") return { kind: "mcq", question: q, options: part.options };
        if (part.kind === "written") return { kind: "written", question: part.marks ? `${q} [${part.marks} marks]` : q, modelAnswer: part.modelAnswer };
        return undefined; // typed numbers are marked in the browser, not by the AI
      }
    } else if (item.id === questionId) {
      if (item.kind === "written") return { kind: "written", question: withFig(item), modelAnswer: item.modelAnswer };
      if (item.kind === "mcq") return { kind: "mcq", question: withFig(item), options: item.options };
      return undefined; // typed numbers and graphs are marked in the browser, not by the AI
    }
  }
  for (const s of topic?.screens ?? []) {
    if (s.type === "explain-it" && s.id === questionId) return { kind: "written", question: s.prompt, modelAnswer: s.modelAnswer };
    if (s.type === "try" && s.question.id === questionId) {
      const q = s.question;
      if (q.kind === "written") return { kind: "written", question: withFig(q), modelAnswer: q.modelAnswer };
      if (q.kind === "mcq") return { kind: "mcq", question: withFig(q), options: q.options };
    }
    if (s.type === "exam") {
      const q = s.questions.find((x) => x.id === questionId);
      if (q?.kind === "written") return { kind: "written", question: withFig(q), modelAnswer: q.modelAnswer };
      if (q?.kind === "mcq") return { kind: "mcq", question: withFig(q), options: q.options };
    }
  }
  return undefined;
}

export const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });
export const fallback = (reason: string) => json({ fallback: true, reason });

export interface LlmSettings {
  provider: string;
  apiKey?: string;
  model?: string;
}

/** The provider settings, or undefined if a real provider is missing its key or model. */
export function llmSettings(): LlmSettings | undefined {
  const provider = (process.env.LLM_PROVIDER || "gemini").toLowerCase();
  const apiKey = process.env.LLM_API_KEY;
  const model = process.env.LLM_MODEL;
  if (provider !== "mock" && (!apiKey || !model)) return undefined;
  return { provider, apiKey, model };
}

/** Turns a provider error into a short code (e.g. "provider-429"), never the key or the full reply. */
export function failureCode(e: unknown): string {
  const msg = e instanceof Error ? e.message : String(e);
  const code = msg.match(/HTTP (\d{3})/)?.[1];
  return code ? `provider-${code}` : msg.startsWith("Malformed") || msg.includes("JSON") ? "provider-bad-reply" : "provider-error";
}

/* ---------- Daily limit per learner (by hashed IP address) ---------- */

/** Counts one use for this learner today. False once today's limit is reached. */
export async function withinDailyLimit(context: Context, storeName: string, limit: number): Promise<boolean> {
  try {
    const store = getStore(storeName);
    const day = new Date().toISOString().slice(0, 10);
    const who = await sha256(`${context.ip ?? "unknown"}|${day}`);
    const key = `${day}/${who}`;
    const used = Number((await store.get(key)) ?? 0);
    if (used >= limit) return false;
    await store.set(key, String(used + 1));
    return true;
  } catch {
    // Storage unavailable (e.g. local testing without Netlify): don't block the learner.
    return true;
  }
}

export async function sha256(s: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 32);
}

/* ---------- Gemini ---------- */

/**
 * One Gemini call that must reply with JSON matching `schema`. Retries once if the
 * service is busy and there's time. Netlify stops a function after about 10 s.
 */
export async function geminiJson(o: {
  apiKey: string;
  model: string;
  system: string;
  user: string;
  schema: unknown;
  temperature?: number;
}): Promise<unknown> {
  const started = Date.now();
  const call = (ms: number) =>
    fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(o.model)}:generateContent`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": o.apiKey },
      signal: AbortSignal.timeout(ms),
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: o.system }] },
        contents: [{ role: "user", parts: [{ text: o.user }] }],
        generationConfig: {
          temperature: o.temperature ?? 0.2,
          maxOutputTokens: 1024,
          responseMimeType: "application/json",
          responseSchema: o.schema,
        },
      }),
    });
  let res = await call(8000);
  // Busy or rate-limited, and answered quickly: wait a moment and try once more.
  const left = 8500 - (Date.now() - started) - 1000;
  if ((res.status === 429 || res.status === 500 || res.status === 503) && left > 2500) {
    await new Promise((r) => setTimeout(r, 1000));
    res = await call(left);
  }
  if (!res.ok) {
    const detail = (await res.text().catch(() => "")).slice(0, 200).replace(/\s+/g, " ");
    throw new Error(`Gemini HTTP ${res.status}: ${detail}`);
  }
  const data = (await res.json()) as { candidates?: { content?: { parts?: { text?: string }[] } }[] };
  const out = data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("") ?? "";
  return JSON.parse(out);
}

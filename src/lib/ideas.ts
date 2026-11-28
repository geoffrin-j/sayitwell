/**
 * Ideas and structure (docs/ideas.md): checks a text against what its kind usually needs (content in
 * src/courses/english-usage/idea-checks.ts). Works on writing and on speech-recognition text (no punctuation needed):
 * "early" means the first 30% of the words (at least 40), "end" the last 30% (at least 30). Runs on the device.
 */
import { IDEA_KINDS, type IdeaCheck, type IdeaKind } from "../courses/english-usage/idea-checks";

export interface IdeaResult {
  id: string;
  label: string;
  ok: boolean;
  /** The question to ask, when not found. */
  missing: string;
  fix?: string;
  lesson?: string;
}

const MONTH = /\b(?:jan(?:uary)?|feb(?:ruary)?|march|april|may|june|july|aug(?:ust)?|sept?(?:ember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?|monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/gi;

/** Numbers, dates and names: digits, number words over ten, month and day names, and capitalised words that don't
 *  start a sentence (names of people and places). Counted once each. */
export function specificDetails(text: string): string[] {
  const found = new Set<string>();
  for (const m of text.matchAll(/\d(?:[\d,.:/%]*\d)?%?/g)) found.add(m[0]);
  for (const m of text.matchAll(/\b(?:twelve|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|lakh|crore|half|per cent)\b/gi)) found.add(m[0].toLowerCase());
  for (const m of text.matchAll(MONTH)) found.add(m[0].toLowerCase());
  for (const m of text.matchAll(/(?<=[a-z,;] )[A-Z][a-z]+(?: [A-Z][a-z]+)*/g)) if (!/^(?:I|I'm|I'll|I've|I'd|OK|English|Sir|Madam|Dear|Hi|Hello|Thanks|Thank|No)$/.test(m[0])) found.add(m[0].toLowerCase());
  return [...found];
}

function sliceWords(text: string, where: IdeaCheck["where"]): string {
  if (!where) return text;
  const words = text.trim().split(/\s+/);
  if (where === "early") return words.slice(0, Math.max(40, Math.ceil(words.length * 0.3))).join(" ");
  return words.slice(-Math.max(30, Math.ceil(words.length * 0.3))).join(" ");
}

/** `spoken`: a talk heard by the coach, so the paragraphs check is skipped (speech has no paragraphs). */
export function checkIdeas(text: string, kind: IdeaKind, spoken = false): IdeaResult[] {
  const clean = text.replace(/\r/g, "").replace(/[‘’]/g, "'");
  const words = clean.trim() ? clean.trim().split(/\s+/).length : 0;
  const paras = clean.split(/\n\s*\n/).filter((p) => p.trim()).length;
  const out: IdeaResult[] = [];
  for (const c of IDEA_KINDS[kind].checks) {
    let ok: boolean;
    if (c.test === "paragraphs") {
      if (spoken || words < 90) continue; // Short pieces can be one paragraph; talks have none.
      ok = paras >= 2;
    } else if (c.test === "specific") ok = specificDetails(clean).length >= 2;
    else {
      const part = sliceWords(clean, c.where);
      const re = new RegExp(c.pattern!.source, c.pattern!.flags.includes("g") ? c.pattern!.flags : c.pattern!.flags + "g");
      ok = (part.match(re) ?? []).length >= (c.min ?? 1);
    }
    out.push({ id: c.id, label: c.label, ok, missing: c.missing, fix: c.fix, lesson: c.lesson });
  }
  return out;
}

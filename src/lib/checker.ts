/**
 * The free writing checker (docs/writing.md): runs on the device, no AI, nothing sent anywhere. It never scores; it
 * points at things worth a look, explains why, suggests a fix and links to the lesson. Rules are content in
 * src/courses/english-usage/checker-rules.ts. Used by the #/check page and writing lessons (later also the speaking
 * coach, on speech-recognition text).
 */
import { ACRONYMS, habitRules, textSpeak, weakWords } from "../courses/english-usage/checker-rules";
import { liftedPhrases } from "./lifting";

export type FindingGroup = "fix" | "look" | "good";

export interface Finding {
  group: FindingGroup;
  /** Stable id: a rule id or a built-in check name. */
  id: string;
  /** The words from the text it's about, if any. */
  snippet?: string;
  why: string;
  fix?: string;
  /** Topic id of the lesson that teaches it. */
  lesson?: string;
}

export interface CheckOptions {
  /** Word target, e.g. [80, 120]. */
  target?: [number, number];
  /** Work writing: flag text-speak and shouting, look for a greeting and a close. */
  work?: boolean;
  /** A text the writer worked from: flags phrases copied word for word. */
  source?: string;
  /** Parts the task needs: a pattern to look for, and the question to ask if it's missing. */
  parts?: { label: string; pattern: RegExp; missing: string }[];
}

export interface CheckResult {
  words: number;
  sentences: number;
  paragraphs: number;
  /** Average words per sentence. */
  average: number;
  findings: Finding[];
}

const LONG_SENTENCE = 30;

/** Splits text into sentences (keeps it simple: ., ! or ? followed by a space or the end). */
/** Sentences: split at . ! ? and at line breaks (CV lines, bullets, greetings), unless the next line starts in
 * lower case (a sentence carried on to the next line). Bullet marks are dropped. */
function sentencesOf(text: string): string[] {
  const chunks: string[] = [];
  for (const raw of text.split("\n")) {
    const line = raw.trim().replace(/^[•●▪*–-]\s+/, "");
    if (!line) continue;
    if (chunks.length && /^[a-z]/.test(line) && !/[.!?:]$/.test(chunks[chunks.length - 1])) chunks[chunks.length - 1] += " " + line;
    else chunks.push(line);
  }
  return chunks
    .flatMap((c) => c.replace(/\s+/g, " ").split(/(?<=[.!?])\s+(?=["“'‘(]?[A-Za-z0-9])/))
    .map((s) => s.trim())
    .filter((s) => /[A-Za-z]/.test(s));
}

const countWords = (s: string) => (s.trim() ? s.trim().split(/\s+/).length : 0);

export function checkText(text: string, opts: CheckOptions = {}): CheckResult {
  const findings: Finding[] = [];
  const clean = text.replace(/\r/g, "");
  const words = countWords(clean);
  const sents = sentencesOf(clean);
  const paragraphs = clean.split(/\n\s*\n/).filter((p) => p.trim()).length;
  const average = sents.length ? Math.round((words / sents.length) * 10) / 10 : 0;
  if (!words) return { words, sentences: 0, paragraphs: 0, average: 0, findings };

  // 1. Habit errors from the lessons.
  for (const rule of habitRules) {
    rule.pattern.lastIndex = 0;
    for (const m of clean.matchAll(rule.pattern)) {
      findings.push({ group: "fix", id: rule.id, snippet: m[0], why: rule.why, fix: rule.fix, lesson: rule.lesson });
    }
  }

  // 2. Capitals and full stops.
  // A sentence starting with a small letter (a lone "i" there is covered by this too, so it isn't listed twice).
  const startsWithI = new Set<number>();
  for (const s of sents) {
    if (/^["“'‘(]?[a-z]/.test(s) && !/^(e\.g\.|i\.e\.|etc\.)/.test(s)) {
      const firstWords = s.split(/\s+/).slice(0, 3).join(" ");
      if (/^i\b/.test(s)) startsWithI.add(clean.indexOf(s));
      findings.push({ group: "fix", id: "capital-start", snippet: firstWords + "…", why: "A sentence starts with a capital letter.", fix: firstWords.charAt(0).toUpperCase() + firstWords.slice(1) + "…" });
    }
  }
  for (const m of clean.matchAll(/(?:^|[\s(])(i)(?=[\s,.!?']|’|$)/g)) {
    const at = (m.index ?? 0) + m[0].indexOf("i");
    if (startsWithI.has(at)) continue;
    findings.push({ group: "fix", id: "lone-i", snippet: m[1], why: "*I* (meaning yourself) is always a capital.", fix: "I" });
  }
  const last = clean.trim().slice(-1);
  // A message signed with a name on its own last line ("Sorry again,\nMeera") needs no full stop.
  const lines = clean.trim().split("\n");
  const signed = lines.length > 1 && /^[A-Z][a-z'’]+(?: (?:[A-Z][a-z'’]+|and|&)){0,4}(?:, [A-Z][a-z'’]+(?: [A-Z][a-z'’]+){0,2})?$/.test(lines[lines.length - 1].trim());
  if (words >= 4 && !/[.!?"”')\]:]/.test(last) && !opts.work && !signed) {
    findings.push({ group: "fix", id: "end-stop", snippet: clean.trim().slice(-30), why: "The last sentence has no full stop.", fix: "Add . ! or ? at the end." });
  }

  // 3. Repeated words (but not numbers said twice, as in phone numbers).
  for (const m of clean.matchAll(/\b([A-Za-z']+)\s+\1\b/gi)) {
    const w = m[1].toLowerCase();
    if (["that", "had", "is", "bye", "no"].includes(w)) continue;
    if (/^(zero|one|two|three|four|five|six|seven|eight|nine)$/.test(w)) continue;
    findings.push({ group: "fix", id: "repeated-word", snippet: m[0], why: "The same word twice in a row.", fix: m[1] });
  }

  // 4. Work writing: text-speak, shouting, !!!
  if (opts.work) {
    for (const m of clean.matchAll(textSpeak)) {
      findings.push({ group: "fix", id: "text-speak", snippet: m[0], why: "Text-speak looks careless in work writing.", fix: "Write the full word: you, please, thanks, message…", lesson: "formal-casual" });
    }
    for (const m of clean.matchAll(/\b[A-Z]{4,}\b/g)) {
      if (ACRONYMS.has(m[0])) continue;
      findings.push({ group: "look", id: "shouting", snippet: m[0], why: "Whole words in capitals read like shouting.", fix: m[0].charAt(0) + m[0].slice(1).toLowerCase(), lesson: "formal-casual" });
    }
    if (/!{2,}/.test(clean)) findings.push({ group: "look", id: "exclamations", snippet: "!!", why: "Several exclamation marks look unprofessional.", fix: "One full stop or one !", lesson: "formal-casual" });
  }

  // 5. Long sentences.
  for (const s of sents) {
    const n = countWords(s);
    if (n > LONG_SENTENCE) findings.push({ group: "look", id: "long-sentence", snippet: s.slice(0, 60) + "…", why: `This sentence has ${n} words. Readers lose track after about 25.`, fix: "Split it into two sentences." });
  }

  // 6. Weak words used more than once (once is fine).
  const lower = clean;
  for (const ww of weakWords) {
    const skipped = ww.skip ? (lower.match(ww.skip) ?? []).length : 0;
    const n = (lower.match(ww.word) ?? []).length - skipped;
    if (n >= 2) findings.push({ group: "look", id: `weak-${ww.label}`, snippet: `${ww.label} × ${n}`, why: "A vague word used several times.", fix: ww.suggestion, lesson: ww.lesson });
  }

  // 7. Length against a target.
  if (opts.target) {
    const [lo, hi] = opts.target;
    if (words < lo) findings.push({ group: "look", id: "too-short", snippet: `${words} words`, why: `The target is ${lo}–${hi} words.`, fix: "Add a detail, a reason or an example." });
    else if (words > hi) findings.push({ group: "look", id: "too-long", snippet: `${words} words`, why: `The target is ${lo}–${hi} words.`, fix: "Cut repeats and anything that doesn't serve the purpose." });
    else findings.push({ group: "good", id: "length-ok", why: `Right length: ${words} words (target ${lo}–${hi}).` });
  }

  // 8. Parts the task needs.
  for (const part of opts.parts ?? []) {
    part.pattern.lastIndex = 0;
    if (part.pattern.test(clean)) findings.push({ group: "good", id: `part-${part.label}`, why: `${part.label}: found.` });
    else findings.push({ group: "look", id: `missing-${part.label}`, why: part.missing });
  }

  // 9. Work: greeting and close.
  if (opts.work && words > 15) {
    if (/^\s*respected\b/i.test(clean))
      findings.push({ group: "look", id: "old-greeting", snippet: clean.trim().split("\n")[0], why: "*Respected Sir* sounds old-fashioned in most offices today.", fix: "Dear Mr Kumar, / Dear Sir,", lesson: "formal-casual" });
    else if (/^\s*(?:dear|hi|hello|good\s+(?:morning|afternoon|evening))\b/i.test(clean)) findings.push({ group: "good", id: "greeting", why: "Clear greeting." });
    else findings.push({ group: "look", id: "no-greeting", why: "No greeting at the start.", fix: "Dear Ms Rao, / Hi Ravi,", lesson: "emails" });
    if (/\b(?:regards|thanks|thank you|sincerely|best wishes)\b[^]*$/i.test(clean.split("\n").slice(-3).join("\n"))) findings.push({ group: "good", id: "close", why: "Clear close." });
    else findings.push({ group: "look", id: "no-close", why: "No closing line.", fix: "Kind regards, / Thanks,", lesson: "emails" });
  }

  // 10. Copying from a source.
  if (opts.source) {
    const lifted = liftedPhrases(clean, opts.source);
    for (const p of lifted) findings.push({ group: "look", id: "copied", snippet: p, why: "Copied word for word from the text.", fix: "Say it your own way." });
    if (!lifted.length) findings.push({ group: "good", id: "own-words", why: "Your wording is your own." });
  }

  // Good things worth saying.
  if (!findings.some((f) => f.group === "fix")) findings.push({ group: "good", id: "no-slips", why: "No common slips found." });
  if (sents.length >= 3 && average <= 20) findings.push({ group: "good", id: "clear-sentences", why: `Sentences are easy to follow (about ${Math.round(average)} words each).` });

  return { words, sentences: sents.length, paragraphs, average, findings };
}

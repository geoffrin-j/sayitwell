/**
 * Content checks for the whole course: run with `npx tsx scripts/check-content.ts`.
 * Looks for broken questions, duplicates, wrong counts, American spellings, banned words and leftovers.
 * Prints problems (exit code 1 if any) and a short summary.
 */
import { chapters } from "../src/courses/english-usage/catalog";
import { mixedOptions } from "../src/components/Questions";
import { isKey, words } from "../src/courses/english-usage/words";
import { LIBRARY_LENGTHS, library } from "../src/courses/english-usage/library";
import { habitRules } from "../src/courses/english-usage/checker-rules";
import { checkText } from "../src/lib/checker";
import { analyseTalk } from "../src/lib/coach";
import { DAILY_TOPICS } from "../src/courses/english-usage/today";
import { CHECKPOINTS } from "../src/courses/english-usage/checkpoints";
import { courses } from "../src/courses/registry";
import { MISSIONS } from "../src/courses/english-usage/missions";
import { HOME_SCENES, HOME_START } from "../src/courses/english-usage/home-english";
import { DRILLS } from "../src/courses/english-usage/drills";
import { ROLEPLAYS } from "../src/courses/english-usage/roleplays";
import { IDEA_TASKS } from "../src/courses/english-usage/better-ideas";
import { IDEA_KINDS, RUBRIC } from "../src/courses/english-usage/idea-checks";
import { checkIdeas } from "../src/lib/ideas";
import { COMPARE_CHECKS, LISTEN_SETS, ROUND, SHADOW_SETS } from "../src/courses/english-usage/sounds";

const problems: string[] = [];
const warn = (where: string, msg: string) => problems.push(`${where}: ${msg}`);

// American spellings (British is the house style). Whole words only. "meter" alone is allowed: an electricity or
// taxi meter is spelt that way in British English too; the unit is metre.
const AMERICAN = [
  "color", "colors", "colored", "favorite", "favorites", "organize", "organized", "organizing", "organization", "realize",
  "realized", "realizing", "recognize", "recognized", "apologize", "apologized", "analyze", "analyzed", "center", "centers",
  "behavior", "behaviors", "traveling", "traveled", "traveler", "canceled", "canceling", "labeled", "labeling", "honor",
  "neighbor", "neighbors", "humor", "gray", "mom", "math", "fulfill", "enrollment", "catalog", "practicing", "practiced",
  "license (noun)", "defense", "offense", "theater", "liter", "kilometer", "kilometers", "centimeter", "centimeters", "millimeter", "meters", "jewelry", "aluminum", "cozy", "pajamas", "summarize",
  "summarized", "emphasize", "emphasized", "criticize", "memorize", "prioritize", "minimize", "maximize", "customize",
  "finalize", "apologizing", "realise?",
].filter((w) => !w.includes(" ") && !w.endsWith("?"));
const BANNED = [/\bCBSE\b/, /\bTODO\b/, /\bFIXME\b/, /\bREVIEW:/, /lorem ipsum/i, /Make It Make Sense/, /\bTorque\b/, /\bBond\b/];

const texts: { where: string; text: string }[] = [];
const collect = (where: string, v: unknown) => {
  if (typeof v === "string") texts.push({ where, text: v });
  else if (Array.isArray(v)) v.forEach((x, i) => collect(`${where}[${i}]`, x));
  else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) collect(`${where}.${k}`, x);
};

const ids = new Map<string, string>();
const questionText = new Map<string, string>();
let lessons = 0, practice = 0, mcqs = 0;
const correctPos = [0, 0, 0, 0];

for (const ch of chapters) {
  for (const t of ch.topics) {
    lessons++;
    collect(t.id, t);
    const items = t.practice ?? [];
    practice += items.length;
    if (items.length !== 24) warn(t.id, `${items.length} practice questions (expected 24)`);

    // Every question id in the lesson and bank is unique and starts with the topic id.
    const all: { id: string; q: any; where: string }[] = [];
    for (const s of t.screens as any[]) {
      if (s.type === "try") all.push({ id: s.question.id, q: s.question, where: "lesson" });
      if (s.type === "exam") for (const q of s.questions) all.push({ id: q.id, q, where: "lesson" });
      if (s.type === "explain-it" || s.type === "highlight" || s.type === "speak" || s.type === "listen") all.push({ id: s.id, q: s, where: "lesson" });
      // Reading and listening texts: within the lengths in docs/reading-listening.md (Stages 2–4).
      const count = (t: string) => t.split(/\s+/).filter(Boolean).length;
      if (s.type === "read" && (count(s.text) < 40 || count(s.text) > 420)) warn(t.id, `reading text has ${count(s.text)} words (40–420)`);
      if (s.type === "listen" && (count(s.lines.join(" ")) < 25 || count(s.lines.join(" ")) > 320)) warn(t.id, `listening passage has ${count(s.lines.join(" "))} words (25–320)`);
      if (s.type === "highlight" && s.mode === "errors") {
        const n = (s.segments as any[]).filter((g) => g.idea).length;
        const m = /There (?:are|is) (\d+)/.exec(s.prompt);
        if (m && +m[1] !== n) warn(t.id, `highlight says ${m[1]} mistakes but has ${n}`);
        if (s.ideas.length !== n) warn(t.id, `highlight has ${n} mistakes but ${s.ideas.length} ideas`);
      }
    }
    for (const q of items) all.push({ id: q.id, q, where: "practice" });
    for (const { id, q, where } of all) {
      if (!id?.startsWith(`${t.id}.`)) warn(t.id, `id "${id}" doesn't start with the topic id`);
      if (ids.has(id)) warn(t.id, `duplicate id ${id}`);
      ids.set(id, t.id);
      checkQuestion(`${id} (${where})`, q);
      if (q.question && where === "practice") {
        const key = q.question + "|" + (q.text ?? "") + "|" + (q.say ?? "") + "|" + JSON.stringify(q.options?.map((o: any) => o.text).sort() ?? q.rows ?? q.answers ?? "");
        if (questionText.has(key)) warn(id, `same question as ${questionText.get(key)}`);
        else questionText.set(key, id);
      }
    }
  }
}

function checkQuestion(where: string, q: any) {
  if (q.kind === "mcq") {
    mcqs++;
    const right = q.options.filter((o: any) => o.correct);
    if (right.length !== 1) warn(where, `${right.length} correct options`);
    const opts = q.options.map((o: any) => o.text.trim()); // capitals can be the point (Monday / monday)
    if (new Set(opts).size !== opts.length) warn(where, "two options are the same");
    if (q.options.some((o: any) => !o.feedback?.trim())) warn(where, "an option has no feedback");
    // Where the right answer appears on screen (options are mixed per question when shown).
    const pos = mixedOptions(q).options.findIndex((o: any) => o.correct);
    if (q.options.length === 4 && pos >= 0) correctPos[pos]++;
  }
  if (q.kind === "typed") {
    for (const f of q.fields) {
      if (!f.answers?.length || f.answers.some((a: string) => !a.trim())) warn(where, "a typed box has no answer");
      if (f.format === "sentence")
        for (const a of f.answers) {
          if (!/[.?!,"”)]$/.test(a.trim())) warn(where, `sentence answer doesn't end with punctuation: "${a}"`);
          if (!/^["“(]?[A-Z0-9]/.test(a.trim())) warn(where, `sentence answer doesn't start with a capital: "${a}"`);
        }
      if (new Set(f.answers).size !== f.answers.length) warn(where, "repeated accepted answer");
    }
    // The answer shouldn't be identical to the sentence the learner is asked to correct.
    const shown = /\*([^*]+)\*\s*$/.exec(q.question ?? "")?.[1];
    if (shown && q.fields[0]?.answers.includes(shown.trim())) warn(where, `the answer is the same as the shown sentence: "${shown}"`);
  }
  if (q.kind === "order") {
    const words = (a: string) => a.trim().replace(/[.?!]$/, "").trim().toLowerCase().split(/\s+/).sort().join(" ");
    if (!q.answers?.length) warn(where, "order question has no answer");
    else {
      if (q.answers.some((a: string) => words(a) !== words(q.answers[0]))) warn(where, "an accepted order uses different words");
      if (words(q.answers[0]).split(" ").length < 3) warn(where, "order question has fewer than 3 words");
      if (!/^[A-Z0-9"“]/.test(q.answers[0].trim())) warn(where, "order answer doesn't start with a capital");
    }
  }
  if (q.kind === "tap") {
    const n = (q.text.match(/\[[^\]]+\]/g) ?? []).length;
    if (!n) warn(where, "tap question has no targets");
    if (q.marks && q.marks !== n) warn(where, `tap has ${n} targets but ${q.marks} marks`);
  }
  if (q.kind === "grid") {
    for (const r of q.rows) if (r.answer.some((a: number) => a < 0 || a >= q.columns.length)) warn(where, `row "${r.label}" points to a missing column`);
    const labels = q.rows.map((r: any) => r.label);
    if (new Set(labels).size !== labels.length) warn(where, "two rows are the same");
  }
  if (q.kind === "written" && q.marks) {
    const lines = q.modelAnswer.split("\n").filter((l: string) => l.trim()).length;
    if (lines < q.marks) warn(where, `model answer has ${lines} points for ${q.marks} marks`);
  }
}

// Unit 15 word list: each word once, from a real lesson, used in its own example and mentioned in that lesson.
const topicText = new Map(chapters.flatMap((c) => c.topics.map((t) => [t.id, JSON.stringify(t.screens).toLowerCase()] as const)));
const seenWords = new Set<string>();
for (const e of words) {
  const where = `words: ${e.word}`;
  collect(where, e);
  if (seenWords.has(e.word)) warn(where, "listed twice");
  seenWords.add(e.word);
  const text = topicText.get(e.topic);
  if (!text) warn(where, `unknown topic ${e.topic}`);
  else if (!text.includes(e.word.toLowerCase())) warn(where, `not mentioned in lesson ${e.topic}`);
  if (!e.example.toLowerCase().includes(e.word.toLowerCase())) warn(where, "example doesn't use the word");
}

// At most 5 key words per lesson (docs/stages.md); every lesson in the list has at least one.
const keyCount = new Map<string, number>();
for (const e of words) if (isKey(e)) keyCount.set(e.topic, (keyCount.get(e.topic) ?? 0) + 1);
for (const t of new Set(words.map((e) => e.topic))) {
  const n = keyCount.get(t) ?? 0;
  if (n > 5) warn(`words: ${t}`, `${n} key words (at most 5)`);
  if (n === 0) warn(`words: ${t}`, "no key words (a KEY_WORDS name may be misspelt)");
}

// Read and listen library: ids, lengths by level, questions; text joins the spelling checks.
for (const a of library) {
  collect(`library: ${a.id}`, a);
  const n = a.paragraphs.join(" ").split(/\s+/).length;
  const [lo, hi] = LIBRARY_LENGTHS[a.level];
  if (n < lo || n > hi) warn(`library: ${a.id}`, `${n} words (${a.level}: ${lo}–${hi})`);
  if (a.questions.length < 3) warn(`library: ${a.id}`, "fewer than 3 questions");
  for (const q of a.questions) {
    if (!q.id.startsWith(`lib-${a.id}.`)) warn(`library: ${a.id}`, `question id "${q.id}" doesn't start with lib-${a.id}.`);
    if (ids.has(q.id)) warn(`library: ${a.id}`, `duplicate id ${q.id}`);
    ids.set(q.id, a.id);
    checkQuestion(`${q.id} (library)`, q);
  }
}

// Writing checker rules: unique ids, real lessons, and each rule's examples (hit must trigger it; ok must not).
const ruleIds = new Set<string>();
const allTopics = new Set(chapters.flatMap((c) => c.topics.map((t) => t.id)));
for (const rule of habitRules) {
  const where = `checker: ${rule.id}`;
  if (ruleIds.has(rule.id)) warn(where, "duplicate rule id");
  ruleIds.add(rule.id);
  if (!rule.pattern.global) warn(where, "pattern needs the g flag");
  if (rule.lesson && !allTopics.has(rule.lesson)) warn(where, `unknown lesson ${rule.lesson}`);
  const hits = (t: string) => checkText(t).findings.some((f) => f.id === rule.id);
  if (!hits(rule.examples.hit)) warn(where, `doesn't flag its example: "${rule.examples.hit}"`);
  if (hits(rule.examples.ok)) warn(where, `flags its correct version: "${rule.examples.ok}"`);
  collect(where, { why: rule.why, fix: rule.fix });
}
// No rule may fire on any accepted typed answer in the lessons or practice banks (all correct English).
for (const ch of chapters)
  for (const t of ch.topics)
    for (const s of t.screens as any[]) {
      const qs: any[] = s.type === "try" ? [s.question] : s.type === "exam" ? [...s.questions] : [];
      if (s === t.screens[0]) qs.push(...((t.practice ?? []) as any[]));
      for (const q of qs)
        if (q.kind === "typed")
          for (const a of q.fields.flatMap((f: any) => f.answers))
            for (const f of checkText(a).findings.filter((f) => f.group === "fix" && ruleIds.has(f.id)))
              warn(`checker: ${f.id}`, `flags an accepted answer in ${t.id}: "${a}"`);
    }

// Speaking coach: filler counting and speed on known examples.
{
  const ids = (t: string, s: number) => analyseTalk(t, s).findings.map((f) => f.id);
  const filler = "so um this is basically my plan um you know it is basically simple and um basically we start on Monday with the first team";
  if (!ids(filler, 20).includes("fillers")) warn("coach", "doesn't flag a talk full of fillers");
  const clean = "Good morning everyone. Today I'll talk about three ways to save water at home. Do you know what a dripping tap wastes in a year? I mean to show you.";
  if (ids(clean, 15).includes("fillers")) warn("coach", "flags fillers in a clean talk (you know what / I mean to are real uses)");
  if (!ids(clean, 5).includes("too-fast")) warn("coach", "doesn't flag a talk that's too fast");
}

// Writing and speaking tasks: every model passes the checker or coach with no "fix" findings and has every part.
for (const ch of chapters)
  for (const t of ch.topics)
    for (const s of t.screens as any[]) {
      if (s.type !== "write" && s.type !== "talk") continue;
      const model = s.model.join(s.type === "write" ? "\n\n" : " ");
      const r = s.type === "write" ? checkText(model, { work: s.work, parts: s.parts, source: s.source }) : analyseTalk(model, 60, { parts: s.parts });
      for (const f of r.findings.filter((f) => f.group === "fix" || f.id.startsWith("missing-") || f.id === "copied"))
        warn(`${t.id}.${s.type}`, `model has a finding: ${f.id} ${f.snippet ?? ""}`);
      if (s.ideas) for (const x of checkIdeas(s.model.join(s.type === "write" ? "\n\n" : " "), s.ideas, s.type === "talk").filter((x) => !x.ok)) warn(`${t.id}.${s.type}`, `model misses ideas check: ${x.id}`);
    }

// Better ideas: unique ids; every version passes the checker; the strong version passes every ideas check and fits
// the target; basic < good < strong in ideas checks passed. Ideas patterns: a quick test that obvious cases work.
{
  const seen = new Set<string>();
  for (const t of IDEA_TASKS) {
    const where = `ideas: ${t.id}`;
    if (seen.has(t.id)) warn(where, "duplicate id");
    seen.add(t.id);
    if (!IDEA_KINDS[t.kind]) warn(where, `unknown kind ${t.kind}`);
    if ((t.kind === "talk") !== !!t.seconds) warn(where, "talks need seconds; writing tasks need a word target");
    const passed = (["basic", "good", "strong"] as const).map((v) => {
      const text = t[v].text.join(t.kind === "talk" ? " " : "\n\n");
      const r = t.kind === "talk" ? analyseTalk(text, 90) : checkText(text, { work: t.work });
      for (const f of r.findings.filter((f) => f.group === "fix")) warn(`${where} ${v}`, `finding: ${f.id} ${f.snippet ?? ""}`);
      if (t[v].notes.length < 2) warn(`${where} ${v}`, "at least two notes");
      collect(`${where} ${v}`, { text: t[v].text.join(" "), notes: t[v].notes.join(" ") });
      return checkIdeas(text, t.kind).filter((x) => x.ok).length;
    });
    const strong = checkIdeas(t.strong.text.join("\n\n"), t.kind);
    for (const x of strong.filter((x) => !x.ok)) warn(where, `strong version misses ${x.id}`);
    if (!(passed[0] < passed[1] && passed[1] < passed[2])) warn(where, `ideas checks passed should rise: ${passed.join(" / ")}`);
    const n = t.strong.text.join(" ").split(/\s+/).length;
    if (t.target && (n < t.target[0] || n > t.target[1])) warn(where, `strong version is ${n} words (target ${t.target.join("–")})`);
    if (t.seconds && (n / 140) * 60 > t.seconds[1]) warn(where, `strong talk is about ${Math.round((n / 140) * 60)} seconds`);
    collect(where, { title: t.title, task: t.task });
  }
  const ok = (text: string, kind: Parameters<typeof checkIdeas>[1], id: string) => checkIdeas(text, kind).find((x) => x.id === id)?.ok;
  if (!ok("I think we should stay. The main reason is cost. Another reason is time.", "opinion", "reasons")) warn("ideas", "misses two signposted reasons");
  if (ok("It has been like this since 3 May. Please call me.", "request", "reason")) warn("ideas", "counts 'since <date>' as a reason");
  if (!ok("good morning everyone today i'll talk about three habits that help at work", "talk", "map")) warn("ideas", "misses a map in speech text");
  if (!ok("Would it be possible to fix it before Thursday?", "request", "ask")) warn("ideas", "misses 'would it be possible' as a request");
  if (!ok("Would you mind sending it before Thursday?", "request", "next-step")) warn("ideas", "misses 'before <day>' as a next step");
  if (!ok("This proposal recommends a second van.", "report", "purpose")) warn("ideas", "misses 'This proposal' as a purpose");
  if (!ok("Your parcel is with me. I'm home after 6 pm.", "request", "next-step")) warn("ideas", "misses 'I'm home after…' as a next step");
  collect("ideas: rubric", RUBRIC.map((r) => `${r.label} ${r.levels.join(" ")}`).join(" / "));
  for (const k of Object.values(IDEA_KINDS)) for (const c of k.checks) collect(`ideas: ${c.id}`, { label: c.label, missing: c.missing, fix: c.fix ?? "" });
  for (const k of Object.values(IDEA_KINDS)) for (const c of k.checks) if (c.lesson && !allTopics.has(c.lesson)) warn(`ideas: ${c.id}`, `unknown lesson ${c.lesson}`);
}

// Daily topics (Today plan): every model passes the checker and the coach; ids unique; text goes through the
// spelling and wording checks below.
{
  const seenDaily = new Set<string>();
  for (const [level, list] of Object.entries(DAILY_TOPICS))
    for (const t of list) {
      const where = `today: ${level} ${t.id}`;
      if (seenDaily.has(t.id)) warn(where, "duplicate daily topic id");
      seenDaily.add(t.id);
      if (t.model.length < 3 || t.model.length > 5) warn(where, "model should be 3–5 sentences");
      for (const f of [...checkText(t.model.join(" ")).findings, ...analyseTalk(t.model.join(" "), 30).findings].filter((f) => f.group === "fix"))
        warn(where, `model has a finding: ${f.id} ${f.snippet ?? ""}`);
      collect(where, { topic: t.topic, cues: t.cues.join(" / "), model: t.model.join(" ") });
    }
}

// Checkpoints: units in order and covering the whole path once; models pass the checker and coach.
{
  let expect = 0;
  for (const c of CHECKPOINTS) {
    const where = `checkpoint ${c.n}`;
    if (c.route) {
      // Route checkpoints: no unit range; the route must exist.
      if (c.fromUnit !== undefined || c.toUnit !== undefined) warn(where, "a route checkpoint has no unit range");
      if (!chapters.some((ch) => (ch as { route?: string }).route === c.route)) warn(where, `no chapters in the ${c.route} route`);
    } else {
      if (c.fromUnit !== expect) warn(where, `starts at Unit ${c.fromUnit}, expected ${expect}`);
      expect = c.toUnit! + 1;
    }
    for (const f of analyseTalk(c.talk.model.join(" "), 60).findings.filter((f) => f.group === "fix")) warn(where, `talk model: ${f.id} ${f.snippet ?? ""}`);
    for (const f of checkText(c.write.model.join("\n\n"), { work: c.write.work }).findings.filter((f) => f.group === "fix")) warn(where, `write model: ${f.id} ${f.snippet ?? ""}`);
    collect(where, { intro: c.intro, talk: c.talk, write: c.write, canDo: c.canDo.join(" ") });
  }
  // Only the path counts here: Phase D route chapters (Casual, Formal) come after it and have their own checks.
  const pathChapters = chapters.filter((ch) => !(ch as { route?: string }).route);
  const lastUnit = Math.max(...pathChapters.map((ch) => Number(/^Unit (\d+)/.exec(ch.unit ?? "")?.[1] ?? 0)));
  const firstRoute = chapters.findIndex((ch) => (ch as { route?: string }).route);
  if (firstRoute >= 0 && chapters.slice(firstRoute).some((ch) => !(ch as { route?: string }).route))
    warn("routes", "a path chapter comes after a route chapter: routes must come after the whole path");
  for (const ch of chapters.filter((x) => (x as { route?: string }).route)) {
    const route = (ch as { route?: string }).route!;
    const word = route === "casual" ? "Casual" : route === "formal" ? "Formal" : "Work pack";
    if (!new RegExp(`^Unit \\d+ · ${word}: `).test(ch.unit ?? "")) warn(`routes: ${ch.id}`, `unit name should start "Unit N · ${word}: "`);
  }
  if (expect !== lastUnit + 1) warn("checkpoints", `end at Unit ${expect - 1}, but the path ends at Unit ${lastUnit}`);
  // The "Your path" card must list every unit.
  const onPath = new Set((courses[0] as { paths?: { units: number[] }[] }).paths?.flatMap((p) => p.units) ?? []);
  for (let u = 0; u <= lastUnit; u++) if (!onPath.has(u)) warn("path", `Unit ${u} is missing from the path card`);
}

// Quick drills: unique ids, ten prompts each, one or two models; text joins the spelling checks.
{
  const seen = new Set<string>();
  for (const d of DRILLS) {
    const where = `drill: ${d.id}`;
    if (seen.has(d.id)) warn(where, "duplicate id");
    seen.add(d.id);
    if (d.prompts.length !== 10) warn(where, `${d.prompts.length} prompts (expected 10)`);
    d.prompts.forEach((q, k) => {
      if (q.models.length < 1 || q.models.length > 2) warn(`${where} #${k + 1}`, "1–2 models");
      for (const m of q.models)
        for (const f of checkText(m).findings.filter((f) => f.group === "fix" && ruleIds.has(f.id))) warn(`${where} #${k + 1}`, `model flagged: ${f.id}`);
    });
    collect(where, { title: d.title, intro: d.intro, prompts: d.prompts.map((q) => `${q.say} ${q.models.join(" ")}`).join(" / ") });
  }
}

// Role-plays: a "start" node, every reply leads to a real node, every node reachable, non-endings have replies,
// each scene has a good ending; good and OK replies are free of habit slips (poor ones may show slips on purpose).
{
  const seen = new Set<string>();
  for (const r of ROLEPLAYS) {
    const where = `roleplay: ${r.id}`;
    if (seen.has(r.id)) warn(where, "duplicate id");
    seen.add(r.id);
    if (r.lesson && !allTopics.has(r.lesson)) warn(where, `unknown lesson ${r.lesson}`);
    const ids = new Set(r.nodes.map((n) => n.id));
    if (!ids.has("start")) warn(where, "no start node");
    const reach = new Set<string>(["start"]);
    for (let changed = true; changed; ) {
      changed = false;
      for (const n of r.nodes)
        if (reach.has(n.id))
          for (const c of n.choices ?? [])
            if (!reach.has(c.next)) {
              reach.add(c.next);
              changed = true;
            }
    }
    for (const n of r.nodes) {
      if (!reach.has(n.id)) warn(where, `node ${n.id} can't be reached`);
      if (!n.end && !(n.choices ?? []).length) warn(where, `node ${n.id} has no replies and isn't an ending`);
      for (const c of n.choices ?? []) {
        if (!ids.has(c.next)) warn(where, `reply in ${n.id} leads to missing node ${c.next}`);
        if (c.tone !== "poor")
          for (const f of checkText(c.say).findings.filter((f) => f.group === "fix" && ruleIds.has(f.id))) warn(where, `${n.id}: "${c.say}" flagged ${f.id}`);
      }
      if (n.choices?.some((c) => c.tone === "poor") && !n.choices.some((c) => c.tone === "good")) warn(where, `${n.id}: a poor reply needs a good one to practise instead`);
    }
    if (!r.nodes.some((n) => n.end?.good)) warn(where, "no good ending");
    collect(where, { setup: r.setup, lines: r.nodes.flatMap((n) => n.lines).join(" / "), replies: r.nodes.flatMap((n) => (n.choices ?? []).filter((c) => c.tone !== "poor").map((c) => c.say + " " + c.note)).join(" / ") });
  }
}

// Clear speech: unique ids; enough items for a round; pairs differ and have both meanings or neither; stress
// syllables spell the word with a valid stress; speak-along sentences have stressed words and pass the checker.
{
  const seen = new Set<string>();
  for (const st of [...LISTEN_SETS, ...SHADOW_SETS]) {
    if (seen.has(st.id)) warn(`sounds: ${st.id}`, "duplicate id");
    seen.add(st.id);
  }
  for (const st of LISTEN_SETS) {
    const where = `sounds: ${st.id}`;
    if (st.kind === "pairs") {
      if (st.pairs.length < ROUND) warn(where, `${st.pairs.length} pairs (need ${ROUND})`);
      const items = new Set<string>();
      st.pairs.forEach((q, k) => {
        if (q.a.toLowerCase() === q.b.toLowerCase()) warn(`${where} #${k + 1}`, "both items are the same");
        if (!!q.aMeans !== !!q.bMeans) warn(`${where} #${k + 1}`, "give both meanings or neither");
        for (const x of [q.a, q.b]) {
          if (items.has(x)) warn(where, `"${x}" appears twice`);
          items.add(x);
        }
      });
      collect(where, { title: st.title, intro: st.intro, tip: st.tip, pairs: st.pairs.map((q) => `${q.a} ${q.aMeans ?? ""} ${q.b} ${q.bMeans ?? ""}`).join(" / ") });
    } else {
      if (st.words.length < ROUND) warn(where, `${st.words.length} words (need ${ROUND})`);
      for (const w of st.words) {
        if (w.syllables.join("") !== w.word) warn(where, `${w.word}: syllables spell "${w.syllables.join("")}"`);
        if (w.syllables.length < 2 || w.stress < 0 || w.stress >= w.syllables.length) warn(where, `${w.word}: bad stress index`);
      }
      collect(where, { title: st.title, intro: st.intro, tip: st.tip });
    }
  }
  for (const st of SHADOW_SETS) {
    const where = `sounds: ${st.id}`;
    if (st.lines.length < 5) warn(where, "at least 5 sentences");
    st.lines.forEach((l, k) => {
      if (!/\*[^*]+\*/.test(l.text)) warn(`${where} #${k + 1}`, "no stressed words marked");
      if ((l.text.match(/\*/g) ?? []).length % 2) warn(`${where} #${k + 1}`, "unpaired *");
      const plain = l.text.replace(/\*/g, "");
      for (const f of checkText(plain).findings.filter((f) => f.group === "fix" && ruleIds.has(f.id))) warn(`${where} #${k + 1}`, `flagged ${f.id}`);
    });
    collect(where, { title: st.title, intro: st.intro, lines: st.lines.map((l) => [l.text.replace(/\*/g, ""), l.tip].filter(Boolean).join(" ")).join(" / ") });
  }
  collect("sounds: checks", COMPARE_CHECKS.join(" / "));
}

// Missions: unique ids, real lessons, three levels; text joins the spelling checks.
{
  const seen = new Set<string>();
  for (const m of MISSIONS) {
    const where = `mission: ${m.id}`;
    if (seen.has(m.id)) warn(where, "duplicate id");
    seen.add(m.id);
    if (m.lesson && !allTopics.has(m.lesson)) warn(where, `unknown lesson ${m.lesson}`);
    if (m.phrases.length < 3 || m.phrases.length > 5) warn(where, "3–5 phrases");
    collect(where, { title: m.title, task: m.task, phrases: m.phrases.join(" / "), note: m.note ?? "" });
  }
}

// English at home: unique ids, real lessons, enough phrases; every phrase and every "better" version passes the checker.
{
  const seen = new Set<string>(["start"]);
  for (const sc of HOME_SCENES) {
    const where = `at home: ${sc.id}`;
    if (seen.has(sc.id)) warn(where, "duplicate or reserved id");
    seen.add(sc.id);
    if (sc.lesson && !allTopics.has(sc.lesson)) warn(where, `unknown lesson ${sc.lesson}`);
    const lines = sc.groups.flatMap((g) => g.lines);
    if (lines.length < 8) warn(where, "at least 8 phrases");
    if (sc.slips.length < 3) warn(where, "at least 3 slips");
    for (const t of [...lines, ...sc.slips.map(([, right]) => right)])
      for (const f of checkText(t).findings.filter((f) => f.group === "fix")) warn(where, `"${t}" flagged ${f.id}`);
    collect(where, { title: sc.title, when: sc.when, lines: lines.join(" / "), better: sc.slips.map(([, r]) => r).join(" / "), challenge: sc.challenge });
  }
  for (const g of HOME_START) collect(`at home: start: ${g.heading}`, g.text);
}

// Text-wide checks.
const amRe = new RegExp(`\\b(${AMERICAN.join("|")})\\b`, "i");
for (const { where, text } of texts) {
  const m = amRe.exec(text);
  // Lessons may quote American forms on purpose (e.g. "American: color"), so only flag plain uses.
  if (m && !/american|US English|\bUS\b/i.test(text)) warn(where, `American spelling "${m[1]}": ${text.slice(0, 80)}`);
  for (const b of BANNED) if (b.test(text)) warn(where, `contains ${b}: ${text.slice(0, 80)}`);
  if (/\[(?!\[)[^\]]*\]/.test(text) && !where.includes(".text") && !/\[\d+\]|\[\d+ marks?\]/.test(text) && /\[(your|name|tbd|insert)/i.test(text))
    warn(where, `placeholder: ${text.slice(0, 80)}`);
  if (/\s{2,}\S/.test(text.replace(/\n\s*/g, "\n")) && !where.includes("modelAnswer")) warn(where, `double space: ${text.slice(0, 80)}`);
  if (/\b(\w+) \1\b/i.test(text) && !/\*[^*]*\b(\w+) \1\b[^*]*\*/i.test(text) && !/\b(zero|one|two|three|four|five|six|seven|eight|nine) \1\b/i.test(text) && !/(twenty twenty|nineteen nineteen|that that|had had|bye bye|very very|okay okay|done, done|no, no|wait, wait|so so|really really|had had)/i.test(text)) {
    const d = /\b(\w+) \1\b/i.exec(text)!;
    warn(where, `repeated word "${d[0]}": ${text.slice(0, 80)}`);
  }
}

console.log(problems.join("\n"));
console.log(`\n${lessons} lessons, ${practice} practice questions, ${mcqs} multiple-choice questions, ${ids.size} question ids.`);
console.log(`Right answer's position as shown (A, B, C, D): ${correctPos.join(", ")}`);
console.log(`${problems.length} possible problems.`);
process.exit(problems.length ? 1 : 0);

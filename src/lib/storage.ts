/**
 * All progress lives here. Components never touch localStorage directly,
 * so this file is the only thing to change when accounts are added.
 * Progress is kept per course, because topic ids can repeat across courses
 * (Physics and Chemistry both have "si-units").
 */
import { site } from "../content/site";

/** A browser-storage key for this site: "<site.storagePrefix>:<name>". The only place the prefix is applied. */
export const storeKey = (name: string) => `${site.storagePrefix}:${name}`;
const KEY = storeKey("v1");

/** Days until a missed question comes back, by review box. */
const INTERVALS = [1, 3, 7];

export interface ReviewItem {
  topicId: string;
  /** Index into INTERVALS. */
  box: number;
  /** yyyy-mm-dd */
  due: string;
}

export interface CourseProgress {
  completed: Record<string, string>;
  /** Where to resume a topic that was started but not finished. */
  inProgress: Record<string, number>;
  lastTopicId?: string;
  review: Record<string, ReviewItem>;
  explanations: Record<string, string>;
  /** Self-check stats: for each question, first and latest result (1 right, 0 wrong) and tries. */
  answers?: Record<string, { first: 0 | 1; last: 0 | 1; n: number }>;
  /** Share of key points covered (0–1) in the latest check of each written answer. */
  written?: Record<string, number>;
  /** Review questions answered right three times and retired. */
  mastered?: number;
  /** Timed unit tests taken, by test key ("unit:<first chapter id>"), oldest first. */
  tests?: Record<string, TestAttempt[]>;
}

/** One talk with the speaking coach. */
export interface TalkRecord {
  /** The talk screen's id ("<topic>.talk", "today-<date>.talk", "checkpoint-<n>.talk"). */
  id: string;
  /** When it finished (ISO time), which also tells two talks on one screen apart. */
  at: string;
  seconds: number;
  words: number;
  wpm: number;
  fillers: number;
  /** What the browser heard. */
  text: string;
}

/** One timed unit test: when, the tier, the score and the time used. */
export interface TestAttempt {
  date: string;
  tier: "core" | "extended";
  got: number;
  max: number;
  seconds: number;
}

export interface Progress {
  courses: Record<string, CourseProgress>;
  streak: { count: number; lastDay?: string };
  /** The course the student opened most recently. */
  lastCourseId?: string;
  /** The curriculum and level last browsed (a course opened, or picked on the home page),
      so Home opens there even before anything is answered. */
  lastPlace?: { curriculum: string; level?: string };
  /** Days (yyyy-mm-dd) the student answered or finished something; last 60 kept. */
  activeDays?: string[];
  /** Notes the learner closed, by id, with the day they closed it (yyyy-mm-dd). */
  dismissed?: Record<string, string>;
  /** The day progress was last downloaded as a backup. */
  lastBackup?: string;
  /** XP earned per day (yyyy-mm-dd), last 60 days kept. */
  xp?: Record<string, number>;
  /** All-time XP, including days older than those kept in `xp`. */
  xpTotal?: number;
  /** Daily XP goal (10, 30 or 50). */
  dailyGoal?: number;
  /** Badges the learner has already been told about. */
  badgesSeen?: string[];
  /** When this progress last changed (ms since 1970), for syncing between devices. */
  updatedAt?: number;
  /** Writing-task drafts by write-screen id, so nothing is lost on leaving the page (later: the portfolio). */
  drafts?: Record<string, { text: string; saved: string }>;
  /** The Today plan (components/Today.tsx): which of today's steps are done. Only today's date is kept. */
  day?: { date: string; done: string[] };
  /** Minutes of reading or listening in English outside the site, by date (logged on the Today page). */
  outside?: Record<string, number>;
  /** Reviewer mode (#/reviewer): every lesson open on this device, for the owner and teachers checking lessons. */
  reviewer?: boolean;
  /** Placement check (#/placement, components/Placement.tsx): the unit the learner starts at; units before it are open.
   *  Only ever moves forward (a retake never locks units again). */
  placement?: { unit: number; date: string; scores: number[] };
  /** The portfolio's speaking record (components/Portfolio.tsx): one entry per finished talk with the coach, newest
   *  last, at most 200. Never the audio: only what the browser's recogniser heard and the coach's numbers. */
  talks?: TalkRecord[];
  /** Real-world missions done (components/Missions.tsx), by mission id: when, how it went, and the learner's notes. */
  missions?: Record<string, { date: string; how: "well" | "ok" | "hard"; note: string }>;
  /** English at home (components/AtHome.tsx): scenes the family has tried, by scene id, with the latest date. */
  athome?: Record<string, string>;
  /** Quick-response drills (components/Drills.tsx): best number answered in time per set, and when. */
  drills?: Record<string, { best: number; total: number; date: string }>;
  /** Clear-speech listening sets (components/Sounds.tsx): best score per set, and when. */
  sounds?: Record<string, { best: number; total: number; date: string }>;
  /** Better ideas (components/Ideas.tsx): the learner's self-rating per task (0 basic, 1 good, 2 strong for each
   *  RUBRIC criterion), and when. */
  ideas?: Record<string, { date: string; ratings: number[] }>;
  /** Speak-along sets (components/Sounds.tsx): the date each set was last finished. */
  shadow?: Record<string, string>;
  /** Role-plays (components/RolePlays.tsx): the endings reached in each scene. */
  roleplays?: Record<string, string[]>;
  /** Stage checkpoints (components/Checkpoint.tsx), by number: can-do statements ticked, and when the speaking and
   *  writing parts were done. The test's results are in the course's `tests` under "checkpoint:<n>". */
  checkpoints?: Record<string, { canDo: number[]; talk?: string; write?: string }>;
  /** Preferred listening accent (a voice language like "en-GB"), chosen on listening screens. */
  accent?: string;
  /** The learner's word bank, by word key ("<topicId>/<word>", see words.ts). */
  words?: Record<string, SavedWord>;
}

/** A word in the word bank. Review uses the same 1, 3, 7-day boxes as questions; after the last box it's learnt. */
export interface SavedWord {
  /** yyyy-mm-dd */
  saved: string;
  box: number;
  /** yyyy-mm-dd; absent once learnt. */
  due?: string;
  learnt?: boolean;
}

/** XP rules: small, steady rewards that can't be farmed by repeating the same question. */
export const XP = { right: 2, reviewRight: 3, lesson: 10, test: 10, testGood: 10 } as const;

function addXp(p: Progress, n: number): Progress {
  if (n <= 0) return p;
  const t = today();
  const xp = { ...p.xp, [t]: (p.xp?.[t] ?? 0) + n };
  const keep = Object.keys(xp).sort().slice(-60);
  return { ...p, xp: Object.fromEntries(keep.map((d) => [d, xp[d]])), xpTotal: (p.xpTotal ?? 0) + n };
}

export const xpToday = (p: Progress) => p.xp?.[today()] ?? 0;
export const dailyGoal = (p: Progress) => p.dailyGoal ?? 30;

export function setDailyGoal(goal: number) {
  update((p) => ({ ...p, dailyGoal: goal }));
}

export function markBadgesSeen(ids: string[]) {
  update((p) => ({ ...p, badgesSeen: [...new Set([...(p.badgesSeen ?? []), ...ids])] }));
}

const emptyCourse = (): CourseProgress => ({
  completed: {},
  inProgress: {},
  review: {},
  explanations: {},
});

const empty = (): Progress => ({ courses: {}, streak: { count: 0 } });

const EMPTY_COURSE: CourseProgress = Object.freeze(emptyCourse()) as CourseProgress;

export function today(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

let cache: Progress | null = null;
const listeners = new Set<() => void>();

/**
 * Unit tests were saved as "unit-<number>" until the units were put in stage order (2026-11-16), which changed the
 * numbers. Since then a unit test is saved under its unit's first chapter id ("unit:basics-sentences"), which never
 * changes. This table moves old results to the right unit (old number → that unit's first chapter).
 */
const OLD_UNIT_TESTS: Record<string, string> = { "unit-0": "unit:basics-sentences", "unit-1": "unit:speaking-verbs", "unit-2": "unit:ability-permission", "unit-3": "unit:have-has", "unit-4": "unit:apostrophe-pairs", "unit-5": "unit:articles", "unit-6": "unit:present-past", "unit-7": "unit:extra-words", "unit-8": "unit:indian-questions", "unit-9": "unit:sentence-punctuation", "unit-10": "unit:sentence-errors", "unit-11": "unit:pron-sounds", "unit-12": "unit:work-writing", "unit-13": "unit:phrasal-verbs", "unit-14": "unit:numbers-money", "unit-15": "unit:say-nice", "unit-16": "unit:chunks", "unit-17": "unit:joining", "unit-18": "unit:if-sentences", "unit-19": "unit:polite-phrases", "unit-20": "unit:talk-prep", "unit-21": "unit:practical-texts", "unit-22": "unit:everyday-listening", "unit-23": "unit:writing-basics" };

export function migrateTests(p: Progress): Progress {
  let changed = false;
  const courses: Record<string, CourseProgress> = {};
  for (const [id, c] of Object.entries(p.courses ?? {})) {
    if (!c.tests || !Object.keys(c.tests).some((k) => k in OLD_UNIT_TESTS)) {
      courses[id] = c;
      continue;
    }
    changed = true;
    const tests: Record<string, TestAttempt[]> = {};
    for (const [k, list] of Object.entries(c.tests)) {
      const key = OLD_UNIT_TESTS[k] ?? k;
      tests[key] = [...(tests[key] ?? []), ...list].slice(-50);
    }
    courses[id] = { ...c, tests };
  }
  return changed ? { ...p, courses } : p;
}

export function load(): Progress {
  if (cache) return cache;
  try {
    const raw = localStorage.getItem(KEY);
    cache = raw ? migrateTests({ ...empty(), ...JSON.parse(raw) }) : empty();
  } catch {
    cache = empty();
  }
  return cache!;
}

function save(next: Progress, fromSync = false) {
  if (!fromSync) next = { ...next, updatedAt: Date.now() };
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage full or blocked (private mode): progress lasts for this session only.
  }
  listeners.forEach((fn) => fn());
}

export function subscribe(fn: () => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** A course's progress (read-only). Courses never opened read as empty. */
export function courseProgress(p: Progress, courseId: string): CourseProgress {
  return p.courses[courseId] ?? EMPTY_COURSE;
}

function update(fn: (p: Progress) => Progress) {
  save(fn(structuredClone(load())));
}

/** Changes one course's progress, creating it on first use. */
function updateCourse(courseId: string, fn: (c: CourseProgress, p: Progress) => Progress | void) {
  update((p) => {
    p.courses[courseId] = { ...emptyCourse(), ...p.courses[courseId] };
    p.lastCourseId = courseId;
    return fn(p.courses[courseId], p) ?? p;
  });
}

/** Remembers the curriculum and level being browsed (saved only when it changes). */
export function rememberPlace(curriculum: string, level?: string) {
  const cur = load().lastPlace;
  if (cur?.curriculum === curriculum && cur?.level === level) return;
  update((p) => ({ ...p, lastPlace: { curriculum, level } }));
}

/** Current streak, counting a streak as broken if yesterday was missed. */
export function currentStreak(p: Progress = load()): number {
  const { lastDay, count } = p.streak;
  if (lastDay === today() || lastDay === today(-1)) return count;
  return 0;
}

function touchStreak(p: Progress): Progress {
  const t = today();
  const days = p.activeDays ?? [];
  if (days[days.length - 1] !== t) p = { ...p, activeDays: [...days, t].slice(-60) };
  if (p.streak.lastDay === t) return p;
  const count = p.streak.lastDay === today(-1) ? p.streak.count + 1 : 1;
  return { ...p, streak: { count, lastDay: t } };
}

/** Record an answer. Wrong answers enter the review queue; right ones move it along. */
export function recordAnswer(courseId: string, questionId: string, topicId: string, correct: boolean) {
  updateCourse(courseId, (c, p) => {
    const r = correct ? 1 : 0;
    const prev = c.answers?.[questionId];
    c.answers = { ...c.answers, [questionId]: { first: prev ? prev.first : r, last: r, n: (prev?.n ?? 0) + 1 } };
    const existing = c.review[questionId];
    // XP only for a right answer that wasn't already right last time (no farming by repeating).
    const earned = correct ? (existing ? XP.reviewRight : prev?.last === 1 ? 0 : XP.right) : 0;
    // Library questions (topic ids "lib-…", see library.ts) are extra practice: they never enter Review.
    if (topicId.startsWith("lib-")) return addXp(touchStreak(p), earned);
    if (!correct) {
      c.review[questionId] = { topicId, box: 0, due: today(INTERVALS[0]) };
    } else if (existing) {
      const box = existing.box + 1;
      if (box >= INTERVALS.length) {
        delete c.review[questionId];
        c.mastered = (c.mastered ?? 0) + 1;
      }
      else c.review[questionId] = { ...existing, box, due: today(INTERVALS[box]) };
    }
    return addXp(touchStreak(p), earned);
  });
}

/** Remember how complete a written answer was (share of key points covered, 0–1). */
export function recordWritten(courseId: string, questionId: string, share: number) {
  updateCourse(courseId, (c, p) => {
    c.written = { ...c.written, [questionId]: Math.max(0, Math.min(1, share)) };
    return touchStreak(p);
  });
}

/** Save a finished unit test (kept for before / after comparisons). */
export function recordTest(courseId: string, key: string, attempt: TestAttempt) {
  updateCourse(courseId, (c, p) => {
    c.tests = { ...c.tests, [key]: [...(c.tests?.[key] ?? []), attempt].slice(-50) };
    return addXp(touchStreak(p), XP.test + (attempt.max && attempt.got / attempt.max >= 0.8 ? XP.testGood : 0));
  });
}

export function saveExplanation(courseId: string, id: string, text: string) {
  updateCourse(courseId, (c, p) => {
    c.explanations[id] = text;
    return touchStreak(p);
  });
}

export function saveTopicPosition(courseId: string, topicId: string, screenIndex: number) {
  updateCourse(courseId, (c) => {
    c.inProgress[topicId] = screenIndex;
    c.lastTopicId = topicId;
  });
}

export function completeTopic(courseId: string, topicId: string) {
  updateCourse(courseId, (c, p) => {
    const first = !c.completed[topicId];
    if (first) c.completed[topicId] = today();
    delete c.inProgress[topicId];
    c.lastTopicId = topicId;
    return addXp(touchStreak(p), first ? XP.lesson : 0);
  });
}

export function saveDraft(id: string, text: string) {
  update((p) => ({ ...p, drafts: { ...p.drafts, [id]: { text, saved: today() } } }));
}

/** Ticks one step of today's plan ("review", "lesson", "speak", "write", "read"). */
export function markToday(step: string) {
  update((p) => {
    const d = today();
    const done = p.day?.date === d ? p.day.done : [];
    return done.includes(step) ? p : { ...p, day: { date: d, done: [...done, step] } };
  });
}

/** Records an ending reached in a role-play. */
export function saveRoleEnding(id: string, ending: string) {
  update((p) => {
    const had = p.roleplays?.[id] ?? [];
    return had.includes(ending) ? p : { ...p, roleplays: { ...p.roleplays, [id]: [...had, ending] } };
  });
}

/** Records a finished listening round in Sounds; keeps the best score. */
export function saveSounds(id: string, score: number, total: number) {
  update((p) => {
    const old = p.sounds?.[id];
    if (old && old.best >= score) return { ...p, sounds: { ...p.sounds, [id]: { ...old, date: today() } } };
    return { ...p, sounds: { ...p.sounds, [id]: { best: score, total, date: today() } } };
  });
}

/** Saves a self-rating on a Better ideas task. */
export function saveIdeaRating(id: string, ratings: number[]) {
  update((p) => ({ ...p, ideas: { ...p.ideas, [id]: { date: today(), ratings } } }));
}

/** Records a finished speak-along set. */
export function saveShadow(id: string) {
  update((p) => ({ ...p, shadow: { ...p.shadow, [id]: today() } }));
}

/** Records a placement result; keeps the higher starting unit, so a retake never locks units again. */
export function savePlacement(unit: number, scores: number[]) {
  update((p) => (p.placement && p.placement.unit >= unit ? p : { ...p, placement: { unit, date: today(), scores } }));
}

/** Records a finished drill round; keeps the best score. */
export function saveDrill(id: string, score: number, total: number) {
  update((p) => {
    const old = p.drills?.[id];
    if (old && old.best >= score) return { ...p, drills: { ...p.drills, [id]: { ...old, date: today() } } };
    return { ...p, drills: { ...p.drills, [id]: { best: score, total, date: today() } } };
  });
}

/** Saves (or updates) a finished mission with how it went and the learner's notes. */
export function saveMission(id: string, how: "well" | "ok" | "hard", note: string) {
  update((p) => ({ ...p, missions: { ...p.missions, [id]: { date: p.missions?.[id]?.date ?? today(), how, note } } }));
}

/** Marks an English-at-home scene as tried today. */
export function saveHomeScene(id: string) {
  update((p) => ({ ...p, athome: { ...p.athome, [id]: today() } }));
}

/** Adds a finished talk to the portfolio (keeps the latest 200). */
export function saveTalk(t: TalkRecord) {
  update((p) => ({ ...p, talks: [...(p.talks ?? []), t].slice(-200) }));
}

/** Records a checkpoint's speaking or writing part as done today. */
export function markCheckpoint(n: number, part: "talk" | "write") {
  update((p) => {
    const c = p.checkpoints?.[n] ?? { canDo: [] };
    return { ...p, checkpoints: { ...p.checkpoints, [n]: { ...c, [part]: today() } } };
  });
}

/** Ticks or unticks one of a checkpoint's can-do statements. */
export function toggleCanDo(n: number, i: number) {
  update((p) => {
    const c = p.checkpoints?.[n] ?? { canDo: [] };
    const canDo = c.canDo.includes(i) ? c.canDo.filter((x) => x !== i) : [...c.canDo, i];
    return { ...p, checkpoints: { ...p.checkpoints, [n]: { ...c, canDo } } };
  });
}

export function setReviewer(on: boolean) {
  update((p) => ({ ...p, reviewer: on }));
}

/** Logs minutes of reading or listening done outside the site today. */
export function addOutside(minutes: number) {
  update((p) => {
    const d = today();
    return { ...p, outside: { ...p.outside, [d]: (p.outside?.[d] ?? 0) + minutes } };
  });
}

/** Outside minutes today and over the last 7 days (today included). */
export function outsideMinutes(p: Progress = load()): { today: number; week: number } {
  const days = Array.from({ length: 7 }, (_, i) => today(-i));
  return { today: p.outside?.[today()] ?? 0, week: days.reduce((n, d) => n + (p.outside?.[d] ?? 0), 0) };
}

/** Today's finished steps. */
export function todayDone(p: Progress = load()): string[] {
  return p.day?.date === today() ? p.day.done : [];
}

export function setAccent(accent: string) {
  update((p) => ({ ...p, accent }));
}

/* ---------- Word bank ---------- */

/** Saves a word; it first comes back for review tomorrow. Saving it again does nothing. */
export function saveWord(key: string) {
  if (load().words?.[key]) return;
  update((p) => ({ ...p, words: { ...p.words, [key]: { saved: today(), box: 0, due: today(INTERVALS[0]) } } }));
}

export function removeWord(key: string) {
  update((p) => {
    const words = { ...p.words };
    delete words[key];
    return { ...p, words };
  });
}

/** A word reviewed: "Got it" moves it to the next box (learnt after the last); "Again" sends it back to the start. */
export function reviewWord(key: string, gotIt: boolean) {
  update((p) => {
    const w = p.words?.[key];
    if (!w) return p;
    let next: SavedWord;
    if (!gotIt) next = { ...w, box: 0, due: today(INTERVALS[0]), learnt: false };
    else if (w.box + 1 >= INTERVALS.length) next = { saved: w.saved, box: INTERVALS.length, learnt: true };
    else next = { ...w, box: w.box + 1, due: today(INTERVALS[w.box + 1]) };
    return addXp(touchStreak({ ...p, words: { ...p.words, [key]: next } }), gotIt ? XP.right : 0);
  });
}

/** Saved words due for review today. */
export function dueWords(p: Progress = load()): string[] {
  const t = today();
  return Object.entries(p.words ?? {})
    .filter(([, w]) => !w.learnt && w.due && w.due <= t)
    .map(([k]) => k);
}

export interface DueQuestion {
  courseId: string;
  questionId: string;
}

/** Questions due today, across every course or just one. */
export function dueReviews(p: Progress = load(), courseId?: string): DueQuestion[] {
  const t = today();
  return Object.entries(p.courses)
    .filter(([id]) => !courseId || id === courseId)
    .flatMap(([id, c]) =>
      Object.entries(c.review)
        .filter(([, item]) => item.due <= t)
        .map(([questionId]) => ({ courseId: id, questionId })),
    );
}

export function exportProgress(): string {
  const p = load();
  save({ ...p, lastBackup: today() });
  return JSON.stringify({ ...p, lastBackup: today() }, null, 2);
}

/** Closes a note for now; it can come back after `days`. */
export function dismissNote(id: string) {
  const p = load();
  save({ ...p, dismissed: { ...p.dismissed, [id]: today() } });
}

/** Whether a note should show: never closed, or closed more than `days` ago. */
export function noteDue(p: Progress, id: string, days: number): boolean {
  const when = p.dismissed?.[id];
  return !when || when <= today(-days);
}

export function importProgress(json: string) {
  const parsed = JSON.parse(json);
  if (typeof parsed !== "object" || !parsed || typeof parsed.courses !== "object") {
    throw new Error("This file isn't a progress file from this site.");
  }
  save(migrateTests({ ...empty(), ...parsed }));
}

export function resetProgress() {
  save(empty());
}

/* ---------- Syncing between devices (used by src/lib/cloud.ts) ---------- */

const later = (a?: string, b?: string) => ((a ?? "") > (b ?? "") ? a : b);

/**
 * Combines progress from two devices without losing work: finished lessons, answers, tests and XP from both are kept;
 * for anything that can only have one value, the more recently changed copy wins.
 */
export function mergeProgress(a: Progress, b: Progress): Progress {
  a = migrateTests(a);
  b = migrateTests(b);
  const [newer, older] = (a.updatedAt ?? 0) >= (b.updatedAt ?? 0) ? [a, b] : [b, a];
  const courses: Record<string, CourseProgress> = {};
  for (const id of new Set([...Object.keys(a.courses ?? {}), ...Object.keys(b.courses ?? {})])) {
    const n = { ...emptyCourse(), ...newer.courses?.[id] };
    const o = { ...emptyCourse(), ...older.courses?.[id] };
    const completed = { ...o.completed };
    for (const [t, d] of Object.entries(n.completed)) completed[t] = completed[t] && completed[t] < d ? completed[t] : d;
    const answers = { ...o.answers };
    for (const [q, r] of Object.entries(n.answers ?? {})) {
      const x = answers[q];
      answers[q] = x ? { first: x.first, last: r.last, n: Math.max(x.n, r.n) } : r;
    }
    const tests: Record<string, TestAttempt[]> = { ...o.tests };
    for (const [k, list] of Object.entries(n.tests ?? {})) {
      const seen = new Set((tests[k] ?? []).map((t) => JSON.stringify(t)));
      tests[k] = [...(tests[k] ?? []), ...list.filter((t) => !seen.has(JSON.stringify(t)))].slice(-50);
    }
    const inProgress = { ...o.inProgress, ...n.inProgress };
    for (const t of Object.keys(completed)) delete inProgress[t];
    courses[id] = {
      ...o,
      ...n,
      completed,
      inProgress,
      answers,
      tests,
      review: { ...o.review, ...n.review },
      explanations: { ...o.explanations, ...n.explanations },
      written: { ...o.written, ...n.written },
      mastered: Math.max(o.mastered ?? 0, n.mastered ?? 0),
    };
  }
  const xp: Record<string, number> = { ...older.xp };
  for (const [d, v] of Object.entries(newer.xp ?? {})) xp[d] = Math.max(xp[d] ?? 0, v);
  const keep = Object.keys(xp).sort().slice(-60);
  const days = [...new Set([...(a.activeDays ?? []), ...(b.activeDays ?? [])])].sort().slice(-60);
  return {
    ...older,
    ...newer,
    courses,
    xp: Object.fromEntries(keep.map((d) => [d, xp[d]])),
    xpTotal: Math.max(a.xpTotal ?? 0, b.xpTotal ?? 0, Object.values(xp).reduce((s, v) => s + v, 0)),
    activeDays: days,
    streak: (a.streak?.lastDay ?? "") >= (b.streak?.lastDay ?? "") ? a.streak : b.streak,
    badgesSeen: [...new Set([...(a.badgesSeen ?? []), ...(b.badgesSeen ?? [])])],
    lastBackup: later(a.lastBackup, b.lastBackup),
    drafts: { ...older.drafts, ...newer.drafts },
    checkpoints: Object.fromEntries(
      [...new Set([...Object.keys(older.checkpoints ?? {}), ...Object.keys(newer.checkpoints ?? {})])].map((k) => {
        const o = older.checkpoints?.[k];
        const n = newer.checkpoints?.[k];
        return [k, { ...o, ...n, canDo: n?.canDo ?? o?.canDo ?? [], talk: n?.talk ?? o?.talk, write: n?.write ?? o?.write }];
      }),
    ),
    missions: { ...older.missions, ...newer.missions },
    athome: { ...older.athome, ...newer.athome },
    placement: (a.placement?.unit ?? -1) >= (b.placement?.unit ?? -1) ? a.placement : b.placement,
    roleplays: Object.fromEntries(
      [...new Set([...Object.keys(older.roleplays ?? {}), ...Object.keys(newer.roleplays ?? {})])].map((k) => [
        k,
        [...new Set([...(older.roleplays?.[k] ?? []), ...(newer.roleplays?.[k] ?? [])])],
      ]),
    ),
    drills: Object.fromEntries(
      [...new Set([...Object.keys(older.drills ?? {}), ...Object.keys(newer.drills ?? {})])].map((k) => {
        const a = older.drills?.[k];
        const b = newer.drills?.[k];
        return [k, !a ? b! : !b ? a : a.best > b.best ? a : b];
      }),
    ),
    sounds: Object.fromEntries(
      [...new Set([...Object.keys(older.sounds ?? {}), ...Object.keys(newer.sounds ?? {})])].map((k) => {
        const a = older.sounds?.[k];
        const b = newer.sounds?.[k];
        return [k, !a ? b! : !b ? a : a.best > b.best ? a : b];
      }),
    ),
    ideas: Object.fromEntries(
      [...new Set([...Object.keys(older.ideas ?? {}), ...Object.keys(newer.ideas ?? {})])].map((k) => {
        const a = older.ideas?.[k];
        const b = newer.ideas?.[k];
        return [k, !a ? b! : !b ? a : a.date > b.date ? a : b];
      }),
    ),
    shadow: Object.fromEntries(
      [...new Set([...Object.keys(older.shadow ?? {}), ...Object.keys(newer.shadow ?? {})])].map((k) => {
        const a = older.shadow?.[k] ?? "";
        const b = newer.shadow?.[k] ?? "";
        return [k, a > b ? a : b];
      }),
    ),
    talks: [...new Map([...(older.talks ?? []), ...(newer.talks ?? [])].map((t) => [`${t.id}@${t.at}`, t])).values()]
      .sort((x, y) => (x.at < y.at ? -1 : 1))
      .slice(-200),
    // Minutes per day: the larger figure wins, so merging two devices never double-counts.
    outside: Object.fromEntries(
      [...new Set([...Object.keys(older.outside ?? {}), ...Object.keys(newer.outside ?? {})])].map((d) => [
        d,
        Math.max(older.outside?.[d] ?? 0, newer.outside?.[d] ?? 0),
      ]),
    ),
    day:
      newer.day && older.day && newer.day.date === older.day.date
        ? { date: newer.day.date, done: [...new Set([...older.day.done, ...newer.day.done])] }
        : [newer.day, older.day].filter((x) => !!x).sort((x, y) => (x!.date < y!.date ? 1 : -1))[0],
    // Saved words from both devices; where both have a word, the more recently changed copy wins.
    words: { ...older.words, ...newer.words },
    updatedAt: Math.max(a.updatedAt ?? 0, b.updatedAt ?? 0),
  };
}

/** Replaces local progress with a merged copy from the cloud (doesn't mark it as a new local change). */
export function applySynced(p: Progress) {
  save(migrateTests({ ...empty(), ...p }), true);
}

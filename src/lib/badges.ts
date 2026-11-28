import { chaptersOf, topicsOf } from "../content";
import { unitNumbered, unitsOf } from "../components/Pages";
import { currentStreak, type Progress } from "./storage";
import { courses } from "../courses/registry";

/**
 * Badges are worked out from progress every time (never stored), so they can't get out of step with it.
 * `badgesSeen` in progress only remembers which ones the learner has been told about.
 */
export interface Badge {
  id: string;
  title: string;
  /** How to earn it, shown on locked badges too. */
  how: string;
  earned: boolean;
  /** Progress towards it, for locked badges with a count (e.g. 3 of 7 days). */
  count?: { have: number; need: number };
}

const COURSE = courses[0].id;

/** The longest run of consecutive days in the learner's active days (last 60 kept). */
function bestRun(days: string[]): number {
  let best = 0, run = 0, prev = "";
  for (const d of [...days].sort()) {
    const next = prev && new Date(new Date(prev).getTime() + 864e5).toISOString().slice(0, 10) === d;
    run = next ? run + 1 : 1;
    best = Math.max(best, run);
    prev = d;
  }
  return best;
}

export function badgesOf(p: Progress): Badge[] {
  const c = p.courses[COURSE];
  const done = new Set(Object.keys(c?.completed ?? {}));
  const all = topicsOf(COURSE);
  const lessons = all.filter((t) => done.has(t.id)).length;
  const chapters = chaptersOf(COURSE);
  const units = unitsOf(chapters);
  const unitDone = (n: number) => !!unitNumbered(chapters, n)?.chapters.every((ch) => ch.topics.every((t) => done.has(t.id)));
  const unitsDone = units.filter((u) => unitDone(u.n)).length;
  /** A unit found by the id of one of its chapters, so badges follow the catalog if units are renumbered or renamed. */
  const unitOf = (chapterId: string) => {
    const m = /^Unit (\d+) · (.+)$/.exec(chapters.find((ch) => ch.id === chapterId)?.unit ?? "");
    return m ? { n: Number(m[1]), name: `Unit ${m[1]}, ${m[2]}` } : { n: -1, name: "" };
  };
  const basics = unitOf("basics-sentences");
  const atWork = unitOf("work-writing");
  const pron = unitOf("pron-sounds");
  const clear = unitOf("clear-sounds");
  const streak = Math.max(currentStreak(p), bestRun(p.activeDays ?? []), p.streak?.count ?? 0);
  const total = p.xpTotal ?? 0;
  const tests = Object.values(c?.tests ?? {}).flat();
  const bestTest = tests.reduce((m, t) => Math.max(m, t.max ? t.got / t.max : 0), 0);
  const mastered = c?.mastered ?? 0;
  const goalDays = Object.values(p.xp ?? {}).filter((v) => v >= (p.dailyGoal ?? 30)).length;

  const count = (id: string, title: string, how: string, have: number, need: number): Badge => ({
    id, title, how, earned: have >= need, count: { have: Math.min(have, need), need },
  });
  return [
    count("first-lesson", "First step", "Finish your first lesson.", lessons, 1),
    count("lessons-10", "Getting going", "Finish 10 lessons.", lessons, 10),
    count("lessons-30", "Halfway hero", "Finish 30 lessons.", lessons, 30),
    count("lessons-all", "Course complete", `Finish all ${all.length} lessons.`, lessons, all.length),
    { id: "basics", title: "Strong basics", how: `Finish ${basics.name}.`, earned: unitDone(basics.n) },
    count("units-3", "Unit collector", "Finish 3 whole units.", unitsDone, 3),
    { id: "at-work", title: "Ready for work", how: `Finish ${atWork.name}.`, earned: unitDone(atWork.n) },
    { id: "speaker", title: "Clear speaker", how: `Finish ${pron.name}, and ${clear.name}.`, earned: unitDone(pron.n) && unitDone(clear.n) },
    count("streak-3", "On a roll", "Learn 3 days in a row.", streak, 3),
    count("streak-7", "Week strong", "Learn 7 days in a row.", streak, 7),
    count("streak-30", "Habit formed", "Learn 30 days in a row.", streak, 30),
    count("goal-5", "Goal getter", "Reach your daily goal on 5 days.", goalDays, 5),
    count("xp-500", "500 XP", "Earn 500 XP.", total, 500),
    count("xp-2000", "2,000 XP", "Earn 2,000 XP.", total, 2000),
    { id: "test-80", title: "Test ace", how: "Score 80% or more in a timed unit test.", earned: bestTest >= 0.8 },
    count("review-20", "Never forget", "Master 20 review questions (right three times).", mastered, 20),
  ];
}

/** Badges earned but not yet shown to the learner. */
export function newBadges(p: Progress): Badge[] {
  const seen = new Set(p.badgesSeen ?? []);
  return badgesOf(p).filter((b) => b.earned && !seen.has(b.id));
}

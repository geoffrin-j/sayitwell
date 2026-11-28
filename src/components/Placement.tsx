import { useState } from "react";
import type { McqQuestion, PracticeItem } from "../content/schema";
import { chaptersOf, loadTopic } from "../content";
import { CHECKPOINTS } from "../courses/english-usage/checkpoints";
import { courses } from "../courses/registry";
import { href, useProgress } from "../lib/hooks";
import { unitNumber } from "../lib/locks";
import { savePlacement } from "../lib/storage";
import { numberWord } from "../lib/format";
import { mixedOptions } from "./Questions";
import { RichText } from "./RichText";

/**
 * Placement check (#/placement; owner's decision 2026-11-18, replacing "no starting check"). One short section for
 * each path checkpoint's range except the last (now Units 0–1, 2–7, 8–12, 13–18), PER_SECTION questions each, from the
 * practice banks (multiple choice, average or difficult, not from reading or listening lessons). Pass a section with
 * PASS of PER_SECTION to go on; the first section missed sets the starting unit; passing them all starts the learner at
 * the last path checkpoint's first unit (now Unit 19).
 * The result opens every path unit before the starting unit (src/lib/locks.ts) and never locks anything again.
 * Answers don't go to Review.
 */

const courseId = courses[0].id;
const PER_SECTION = 5;
/** Roughly how long the whole check takes, for the home page and the intro. */
export const PLACEMENT_MINUTES = 10;
const PASS = 4;
const PATH_CHECKPOINTS = CHECKPOINTS.filter((c) => !c.route);
/** One section per path checkpoint except the last; passing them all starts the learner at the last one's first unit. */
const BANDS = PATH_CHECKPOINTS.slice(0, -1).map((c) => ({ from: c.fromUnit!, to: c.toUnit!, title: c.title }));
const TOP = PATH_CHECKPOINTS[PATH_CHECKPOINTS.length - 1].fromUnit!;

interface Q {
  q: McqQuestion;
  topicId: string;
}

function shuffle<T>(xs: T[]): T[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Five questions for one section: one from each of several random lessons in its units. */
async function sectionQuestions(from: number, to: number): Promise<Q[]> {
  const chapters = chaptersOf(courseId).filter((c) => !c.route && unitNumber(c) >= from && unitNumber(c) <= to);
  const topics = shuffle(chapters.flatMap((c) => c.topics));
  const out: Q[] = [];
  for (const t of topics) {
    if (out.length >= PER_SECTION) break;
    const topic = await loadTopic(courseId, t.id);
    // Reading and listening lessons' questions may refer to their texts: skip them.
    if (topic.screens.some((s) => s.type === "read" || s.type === "listen")) continue;
    const pool = (topic.practice ?? []).filter(
      (q: PracticeItem): q is Extract<PracticeItem, { kind: "mcq" }> =>
        q.kind === "mcq" && q.form !== "assertion-reason" && !q.say && (q.level === "average" || q.level === "difficult") && q.options.filter((o) => o.correct).length === 1,
    );
    if (pool.length) out.push({ q: pool[Math.floor(Math.random() * pool.length)], topicId: t.id });
  }
  return out;
}

export function PlacementPage() {
  const p = useProgress();
  const [band, setBand] = useState(0);
  const [qs, setQs] = useState<Q[] | null>(null);
  const [i, setI] = useState(0);
  const [right, setRight] = useState(0);
  const [scores, setScores] = useState<number[]>([]);
  const [phase, setPhase] = useState<"intro" | "loading" | "quiz" | "result">("intro");
  const [placed, setPlaced] = useState(0);
  const [kept, setKept] = useState(false);

  const startBand = async (b: number) => {
    setPhase("loading");
    setBand(b);
    setI(0);
    setRight(0);
    setQs(await sectionQuestions(BANDS[b].from, BANDS[b].to));
    setPhase("quiz");
  };

  const finish = (unit: number, all: number[]) => {
    const before = p.placement?.unit ?? 0;
    savePlacement(unit, all);
    setKept(before > unit);
    setPlaced(Math.max(unit, before));
    setPhase("result");
  };

  const answer = (correct: boolean) => {
    const got = right + (correct ? 1 : 0);
    if (i + 1 < (qs?.length ?? 0)) {
      setRight(got);
      setI(i + 1);
      return;
    }
    const all = [...scores, got];
    setScores(all);
    if (got >= PASS && band + 1 < BANDS.length) void startBand(band + 1);
    else finish(got >= PASS ? TOP : BANDS[band].from, all);
  };

  if (phase === "intro")
    return (
      <main className="narrow">
        <a className="back" href={href.course(courseId)}>
          Home
        </a>
        <h1 className="page-title">Placement check</h1>
        <p>
          Already know some English? This short check finds the right unit for you to start, so you don't have to work through
          lessons you already know.
        </p>
        <ul>
          <li>
            Up to {numberWord(BANDS.length)} short sections, {numberWord(PER_SECTION)} questions each: about {PLACEMENT_MINUTES}{" "}
            minutes.
          </li>
          <li>
            Each section gets a little harder. You move on when you get at least {PASS} of {PER_SECTION} right.
          </li>
          <li>Your result opens every unit before your starting unit, so you can still go back to any lesson.</li>
          <li>It never locks anything. You can take it again later, and only a better result changes your start.</li>
        </ul>
        {p.placement && (
          <p className="muted">
            Your last result: start at Unit {p.placement.unit} ({p.placement.date}).
          </p>
        )}
        <button className="btn" onClick={() => void startBand(0)}>
          Start the check
        </button>
        <p className="muted">
          It checks grammar and words. Speaking, writing and listening come in the lessons, so the check never places you
          beyond Unit {TOP}.
        </p>
      </main>
    );

  if (phase === "loading" || !qs)
    return (
      <main className="narrow">
        <p className="muted" role="status">
          Getting section {band + 1} ready…
        </p>
      </main>
    );

  if (phase === "result") {
    const chapters = chaptersOf(courseId).filter((c) => !c.route);
    const first = chapters.find((c) => unitNumber(c) === placed);
    const unitName = first?.unit?.replace(/^Unit \d+ · /, "") ?? "";
    return (
      <main className="narrow">
        <h1 className="page-title">Start at Unit {placed}</h1>
        <p>
          <strong>{unitName}</strong>
        </p>
        <p>
          {placed === 0
            ? "The basics are the right place to start. Every unit after this opens as you go."
            : `Units 0–${placed - 1} are now open: go back to any lesson whenever you want. Your path continues from Unit ${placed}.`}
        </p>
        {kept && <p>This time's result was lower, so your earlier start stays: a retake only ever moves you forward.</p>}
        <p className="muted">Sections: {scores.map((s, k) => `${k + 1}: ${s}/${PER_SECTION}`).join(" · ")}</p>
        {first?.topics[0] && (
          <a className="btn" href={href.topic(courseId, first.topics[0].id)}>
            Start: {first.topics[0].title}
          </a>
        )}{" "}
        <a className="btn btn-quiet" href={href.course(courseId)}>
          Home
        </a>
      </main>
    );
  }

  const cur = qs[i];
  if (!cur)
    return (
      <main className="narrow">
        <p>Sorry, the check couldn't load. Please try again.</p>
        <button className="btn" onClick={() => void startBand(band)}>
          Try again
        </button>
      </main>
    );
  return (
    <main className="narrow">
      <p className="eyebrow">
        Placement check · Section {band + 1} of {BANDS.length} · Question {i + 1} of {qs.length}
      </p>
      <PlacementQuestion key={`${band}-${i}`} q={cur.q} onAnswer={answer} />
    </main>
  );
}

/** One question, no feedback: picking an option moves on. */
function PlacementQuestion({ q: given, onAnswer }: { q: McqQuestion; onAnswer: (correct: boolean) => void }) {
  const q = mixedOptions(given);
  return (
    <div className="question">
      <div className="question-text">
        <RichText text={q.question} />
      </div>
      <div className="options" role="group" aria-label="Answer options">
        {q.options.map((o, k) => (
          <button key={k} className="option" onClick={() => onAnswer(!!o.correct)}>
            <RichText text={o.text} />
          </button>
        ))}
      </div>
      <button className="btn btn-quiet" onClick={() => onAnswer(false)}>
        I don't know
      </button>
    </div>
  );
}

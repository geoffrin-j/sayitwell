import { useEffect, useState } from "react";
import { testVerdict } from "../lib/format";
import { isOpenNow } from "../lib/locks";
import type { PracticeCase, PracticeItem, PracticeLevel } from "../content/schema";
import { chaptersOf, loadTopic, type ChapterMeta } from "../content";
import type { Course } from "../courses/registry";
import { CourseContext, href } from "../lib/hooks";
import { courseProgress, load } from "../lib/storage";
import { Written } from "./Questions";
import { scoredByShare } from "../lib/typed";
import { AnyQuestion } from "./AnyQuestion";
import { CarryScope } from "./Calc";
import { RichText } from "./RichText";
import { QuestionFigure } from "./QuestionFigure";
import { formLabel, formName, formOf, partLabel, type Form } from "./Practice";
import { labelClass } from "../lib/labels";

/**
 * One chapter test, laid out like a short board paper (sections in paper order).
 * Default (NCERT): 13 questions, 27 marks: 4 MCQ, 2 assertion–reason, 3 × 2 marks, 2 × 3 marks,
 * 1 case study, 1 × 5 marks. A course can set its own `paperBlueprint`.
 */
const BLUEPRINT: Form[] = ["mcq", "mcq", "mcq", "mcq", "ar", "ar", "2", "2", "2", "3", "3", "case", "5"];
const LEVELS: PracticeLevel[] = ["easy", "average", "difficult"];

interface Pick {
  q: PracticeItem;
  topicId: string;
  topicTitle: string;
  form: Form;
}

/** A difficulty level drawn with the subject's paper mix (default 15% / 70% / 15%). */
function randomLevel(weights: [number, number, number] = [0.15, 0.7, 0.15]): PracticeLevel {
  let r = Math.random();
  for (let i = 0; i < 3; i++) if ((r -= weights[i]) < 0) return LEVELS[i];
  return "average";
}

/** 0 = never tried, 1 = last tried wrong, 2 = last tried right: fresh questions come first. */
function triedRank(q: PracticeItem, answers: Record<string, { last: 0 | 1 }> | undefined): number {
  const ids = q.kind === "case" ? q.parts.map((p) => p.id) : [q.id];
  const res = ids.map((id) => answers?.[id]?.last);
  if (res.every((r) => r === undefined)) return 0;
  return res.every((r) => r === 1) ? 2 : 1;
}

/** Fills each slot of the blueprint, preferring untried questions and topics not used yet. */
function buildPaper(pool: Pick[], courseId: string, weights?: [number, number, number], blueprint: Form[] = BLUEPRINT): Pick[] {
  const answers = courseProgress(load(), courseId).answers;
  const used = new Set<string>();
  const topics = new Map<string, number>();
  const out: Pick[] = [];
  for (const form of blueprint) {
    const ofForm = pool.filter((p) => p.form === form && !used.has(p.q.id));
    if (!ofForm.length) continue;
    const level = randomLevel(weights);
    // Untried beats the chosen level, which beats spreading topics; ties are broken at random.
    const score = (p: Pick) =>
      triedRank(p.q, answers) * 10 + (p.q.level === level ? 0 : 5) + (topics.get(p.topicId) ?? 0) + Math.random();
    const best = ofForm.reduce((a, b) => (score(b) < score(a) ? b : a));
    used.add(best.q.id);
    topics.set(best.topicId, (topics.get(best.topicId) ?? 0) + 1);
    out.push(best);
  }
  return out;
}

export function PaperTest({ course, chapter }: { course: Course; chapter: ChapterMeta }) {
  const [round, setRound] = useState(0);
  const [paper, setPaper] = useState<Pick[] | "error" | undefined>();
  const [pos, setPos] = useState(0);
  const [scores, setScores] = useState<number[]>([]);
  const [answered, setAnswered] = useState(false);

  useEffect(() => {
    let live = true;
    setPaper(undefined);
    Promise.all(chapter.topics.map((t) => loadTopic(course.id, t.id))).then(
      (topics) => {
        const pool = topics.flatMap((t) => (t.practice ?? []).map((q) => ({ q, topicId: t.id, topicTitle: t.title, form: formOf(q) })));
        const units = [...new Set(chaptersOf(course.id).map((c) => c.unit))];
        const unit = units.indexOf(chapter.unit) + 1;
        const blueprint = course.byUnit?.[unit]?.paperBlueprint ?? course.paperBlueprint;
        if (live) setPaper(buildPaper(pool, course.id, course.paperLevels, blueprint as Form[] | undefined));
      },
      () => live && setPaper("error"),
    );
    return () => {
      live = false;
    };
  }, [course.id, chapter, round]);

  const back = (
    <a className="back" href={href.chapter(course.id, chapter.id)}>
      {chapter.number} {chapter.title}
    </a>
  );

  if (paper === undefined || paper === "error") {
    return (
      <main className="narrow">
        {back}
        <h1 className="page-title">Chapter test</h1>
        {paper === "error" ? (
          <p className="muted" role="alert">Couldn't download the questions. Check your connection and try again.</p>
        ) : (
          <p className="muted" role="status">Setting your paper…</p>
        )}
      </main>
    );
  }

  const total = paper.reduce((n, p) => n + p.q.marks, 0);

  const restart = () => {
    setPos(0);
    setScores([]);
    setAnswered(false);
    setRound((r) => r + 1);
  };

  if (pos >= paper.length) {
    const got = scores.reduce((a, b) => a + (b ?? 0), 0);
    const pct = total ? got / total : 0;
    // Marks by form, in paper order.
    const rows = [...new Set(paper.map((p) => p.form))].map((f) => {
      const ps = paper.map((p, i) => ({ p, i })).filter(({ p }) => p.form === f);
      return { f, label: formName(f), got: ps.reduce((a, { i }) => a + (scores[i] ?? 0), 0), max: ps.reduce((a, { p }) => a + p.q.marks, 0) };
    });
    const weak = [...new Map(paper.filter((p, i) => (scores[i] ?? 0) < p.q.marks).map((p) => [p.topicId, p.topicTitle])).entries()];
    return (
      <main className="narrow chapter-test">
        {back}
        <h1 className="page-title">Test done</h1>
        <p className="test-score">
          <strong>{fmt(got)}</strong> / {total} marks
        </p>
        <p className="muted">
          {testVerdict(pct, "for a fresh paper")}{" "}
          Written answers earn marks for the share of key points covered.
        </p>
        <table className="test-table">
          <thead>
            <tr>
              <th scope="col">Section</th>
              <th scope="col">Marks</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.f}>
                <td>{r.label}</td>
                <td>
                  {fmt(r.got)} / {r.max}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {weak.some(([id]) => isOpenNow(course.id, id)) && (
          <>
            <h2 className="test-sub">Go back over</h2>
            <ul className="test-missed">
              {weak.filter(([id]) => isOpenNow(course.id, id)).map(([id, title]) => (
                <li key={id}>
                  <a href={href.topic(course.id, id)}>{title}</a>
                </li>
              ))}
            </ul>
          </>
        )}
        <p className="muted">Questions you missed are also waiting in Review.</p>
        <div className="row">
          <button className="btn" onClick={restart}>
            New paper
          </button>
          <a className="btn-text" href={href.chapter(course.id, chapter.id)}>
            Back to the chapter
          </a>
        </div>
      </main>
    );
  }

  const it = paper[pos];
  const label = formLabel(it.form, it.q.marks);
  const setScore = (s: number) =>
    setScores((prev) => {
      const n = [...prev];
      n[pos] = s;
      return n;
    });

  return (
    <main className="narrow chapter-test">
      {back}
      <h1 className="page-title">Chapter test</h1>
      <p className="test-progress">
        Question {pos + 1} of {paper.length} · {label} · {it.topicTitle}
      </p>
      <div className="progress-track" aria-hidden="true">
        <div className="progress-fill" style={{ width: `${(pos / paper.length) * 100}%` }} />
      </div>
      <CourseContext.Provider value={course.id}>
        <div key={`${round}/${it.q.id}`} className="test-question">
          {it.q.kind === "case" ? (
            <CaseInTest q={it.q} courseId={course.id} topicId={it.topicId} label={label} onDone={(s) => (setScore(s), setAnswered(true))} />
          ) : it.q.kind !== "written" ? (
            // Multiple choice, typed numbers and graphs score full marks when right.
            <AnyQuestion
              q={it.q}
              topicId={it.topicId}
              label={label}
              onDone={(c) => {
                // Particle diagrams, typed answers and tick-box tables store their share of marks, like written answers.
                const share = scoredByShare(it.q.kind) ? (courseProgress(load(), course.id).written?.[it.q.id] ?? (c ? 1 : 0)) : c ? 1 : 0;
                setScore(Math.round(share * it.q.marks * 2) / 2);
                setAnswered(true);
              }}
            />
          ) : (
            <Written
              q={it.q}
              topicId={it.topicId}
              label={label}
              rows={it.q.marks >= 3 ? 7 : 3}
              onDone={(c) => {
                // The checker stores the share of key points covered before reporting back.
                const share = courseProgress(load(), course.id).written?.[it.q.id] ?? (c ? 1 : 0);
                setScore(Math.round(share * it.q.marks * 2) / 2);
                setAnswered(true);
              }}
            />
          )}
        </div>
      </CourseContext.Provider>
      <div className="continue-bar">
        <button
          className="btn btn-big"
          disabled={!answered}
          onClick={() => {
            setPos(pos + 1);
            setAnswered(false);
            scrollTo({ top: 0 });
          }}
        >
          {!answered ? "Answer to continue" : pos + 1 === paper.length ? "See my marks" : "Next question"}
        </button>
      </div>
    </main>
  );
}

/**
 * A case study or structured question in the test: passage, figure and all parts.
 * Multiple-choice parts score their marks (default 1) when right; written parts score their
 * marks × the share of key points covered, as for written questions.
 */
function CaseInTest({ q, courseId, topicId, label, onDone }: { q: PracticeCase; courseId: string; topicId: string; label: string; onDone: (score: number) => void }) {
  const [results, setResults] = useState<number[]>([]);
  const done = results.filter((x) => x !== undefined).length === q.parts.length;
  const partMarks = q.parts.map((p) => (p.kind === "mcq" ? 1 : (p.marks ?? 1)));
  const totalPartMarks = partMarks.reduce((a, b) => a + b, 0);
  useEffect(() => {
    if (done) onDone(Math.round((results.reduce((a, b) => a + b, 0) / totalPartMarks) * q.marks * 2) / 2);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);
  const setResult = (i: number, v: number) =>
    setResults((prev) => {
      const n = [...prev];
      n[i] = v;
      return n;
    });
  return (
    <div className="question">
      <p className={labelClass(label)}>{label}</p>
      <div className="case-passage">
        <RichText text={q.passage} />
      </div>
      {q.figure && <QuestionFigure figure={q.figure} />}
      <CarryScope>
      <div className="case-parts">
        {q.parts.map((p, i) =>
          p.kind !== "written" ? (
            <AnyQuestion
              key={p.id}
              q={p}
              topicId={topicId}
              label={partLabel(q, i)}
              onDone={(c) =>
                setResult(
                  i,
                  scoredByShare(p.kind)
                    ? (courseProgress(load(), courseId).written?.[p.id] ?? (c ? 1 : 0)) * ((p as { marks?: number }).marks ?? 1)
                    : c ? (p.kind === "numeric" ? (p.marks ?? 1) : 1) : 0,
                )
              }
            />
          ) : (
            <Written
              key={p.id}
              q={p}
              topicId={topicId}
              label={partLabel(q, i)}
              rows={(p.marks ?? 1) >= 3 ? 6 : 3}
              onDone={(c) => {
                const share = courseProgress(load(), courseId).written?.[p.id] ?? (c ? 1 : 0);
                setResult(i, share * (p.marks ?? 1));
              }}
            />
          ),
        )}
      </div>
      </CarryScope>
    </div>
  );
}

const fmt = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1));

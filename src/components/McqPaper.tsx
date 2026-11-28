import { useEffect, useMemo, useRef, useState } from "react";
import type { McqQuestion, PracticeItem } from "../content/schema";
import { loadTopic, type ChapterMeta } from "../content";
import type { Course } from "../courses/registry";
import { CourseContext } from "../lib/hooks";
import { courseProgress, load, recordAnswer } from "../lib/storage";
import { RichText } from "./RichText";
import { QuestionFigure } from "./QuestionFigure";

/**
 * A timed multiple-choice paper under exam conditions (Cambridge Paper 1/2 style):
 * no feedback while answering, a countdown, free movement between questions, then marking
 * with explanations. Answers are recorded at the end, so wrong ones go to Review.
 * Questions come from the chapters' practice banks (single MCQs only, not assertion–reason).
 */
interface Item {
  q: McqQuestion & { extended?: boolean };
  topicId: string;
  chapterId: string;
}

type Tier = "extended" | "core";

const isPaperMcq = (q: PracticeItem): q is Extract<PracticeItem, { kind: "mcq" }> =>
  q.kind === "mcq" && q.form !== "assertion-reason";

/** Untried questions first, then ones last answered wrongly, then ones answered rightly. */
function rank(id: string, answers: Record<string, { last: 0 | 1 }> | undefined): number {
  const last = answers?.[id]?.last;
  return last === undefined ? 0 : last === 0 ? 1 : 2;
}

/** Picks `count` questions, sharing them between chapters in proportion to each chapter's pool. */
function pickPaper(pool: Item[], count: number, courseId: string): Item[] {
  const answers = courseProgress(load(), courseId).answers;
  const byChapter = new Map<string, Item[]>();
  for (const it of pool) byChapter.set(it.chapterId, [...(byChapter.get(it.chapterId) ?? []), it]);
  const n = Math.min(count, pool.length);
  // Largest-remainder shares, so the quotas add up to n.
  const shares = [...byChapter.values()].map((items) => {
    const exact = (items.length / pool.length) * n;
    return { items, exact, take: Math.floor(exact) };
  });
  let left = n - shares.reduce((a, s) => a + s.take, 0);
  for (const s of [...shares].sort((a, b) => (b.exact % 1) - (a.exact % 1))) {
    if (left <= 0) break;
    s.take++;
    left--;
  }
  const out: Item[] = [];
  for (const s of shares) {
    const sorted = s.items.map((it) => ({ it, key: rank(it.q.id, answers) + Math.random() })).sort((a, b) => a.key - b.key);
    out.push(...sorted.slice(0, s.take).map((x) => x.it));
  }
  // Shuffle so chapters are mixed, as in the real paper.
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.max(0, Math.floor(s % 60))).padStart(2, "0")}`;

export function McqPaper({
  course,
  chapters,
  title,
  count,
  minutes,
  back,
}: {
  course: Course;
  chapters: ChapterMeta[];
  title: string;
  count: number;
  minutes: number;
  back: { href: string; label: string };
}) {
  const [pool, setPool] = useState<Item[] | "error" | undefined>();
  const [tier, setTier] = useState<Tier>("extended");
  const [paper, setPaper] = useState<Item[] | null>(null);
  const [answers, setAnswers] = useState<(number | undefined)[]>([]);
  const [pos, setPos] = useState(0);
  const [startedAt, setStartedAt] = useState(0);
  const [now, setNow] = useState(Date.now());
  const [finished, setFinished] = useState<{ seconds: number } | null>(null);
  const topRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let live = true;
    Promise.all(chapters.flatMap((c) => c.topics.map((t) => loadTopic(course.id, t.id).then((topic) => ({ topic, chapterId: c.id }))))).then(
      (loaded) => {
        const items: Item[] = loaded.flatMap(({ topic, chapterId }) =>
          (topic.practice ?? []).filter(isPaperMcq).map((q) => ({ q, topicId: topic.id, chapterId })),
        );
        if (live) setPool(items);
      },
      () => live && setPool("error"),
    );
    return () => {
      live = false;
    };
  }, [course.id, chapters]);

  const hasTiers = Array.isArray(pool) && pool.some((it) => it.q.extended);
  const tierPool = useMemo(() => (Array.isArray(pool) ? pool.filter((it) => tier === "extended" || !it.q.extended) : []), [pool, tier]);
  const n = Math.min(count, tierPool.length);
  const seconds = Math.round((minutes * 60 * n) / count);

  // Countdown while the paper is running.
  useEffect(() => {
    if (!paper || finished) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [paper, finished]);
  const elapsed = paper ? Math.floor((now - startedAt) / 1000) : 0;
  const remaining = seconds - elapsed;

  const finish = () => {
    if (!paper || finished) return;
    // Record every answer now (unanswered counts as wrong), so mistakes go to Review.
    paper.forEach((it, i) => recordAnswer(course.id, it.q.id, it.topicId, answers[i] !== undefined && !!it.q.options[answers[i]!].correct));
    setFinished({ seconds: Math.min(seconds, Math.floor((Date.now() - startedAt) / 1000)) });
    scrollTo({ top: 0 });
  };
  useEffect(() => {
    if (paper && !finished && remaining <= 0) finish();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remaining]);

  const start = () => {
    const p = pickPaper(tierPool, count, course.id);
    setPaper(p);
    setAnswers(new Array(p.length).fill(undefined));
    setPos(0);
    setFinished(null);
    setStartedAt(Date.now());
    setNow(Date.now());
  };

  const backLink = (
    <a className="back" href={back.href}>
      {back.label}
    </a>
  );

  if (pool === undefined || pool === "error") {
    return (
      <main className="narrow">
        {backLink}
        <h1 className="page-title">{title}</h1>
        {pool === "error" ? (
          <p className="muted" role="alert">Couldn't download the questions. Check your connection and try again.</p>
        ) : (
          <p className="muted" role="status">Loading the questions…</p>
        )}
      </main>
    );
  }

  // ---------- Start screen ----------
  if (!paper) {
    return (
      <main className="narrow mcq-paper">
        {backLink}
        <h1 className="page-title">{title}</h1>
        <p className="muted">
          {n} multiple-choice questions in {Math.round(seconds / 60)} minutes, the pace of the real paper (about {Math.round(seconds / Math.max(n, 1))} seconds
          each). No feedback until you finish: you can move between questions and change your answers. Questions you haven't tried come
          first.
        </p>
        {hasTiers && (
          <div className="seg" role="group" aria-label="Paper">
            <button aria-pressed={tier === "extended"} onClick={() => setTier("extended")}>
              Extended (Paper 2)
            </button>
            <button aria-pressed={tier === "core"} onClick={() => setTier("core")}>
              Core (Paper 1)
            </button>
          </div>
        )}
        <div className="row">
          <button className="btn btn-big" onClick={start} disabled={n === 0}>
            Start the clock
          </button>
        </div>
      </main>
    );
  }

  // ---------- Results ----------
  if (finished) {
    const right = paper.filter((it, i) => answers[i] !== undefined && it.q.options[answers[i]!].correct).length;
    const blank = answers.filter((a) => a === undefined).length;
    const pct = right / paper.length;
    const byChapter = chapters
      .map((c) => {
        const idx = paper.map((it, i) => ({ it, i })).filter(({ it }) => it.chapterId === c.id);
        return { c, total: idx.length, right: idx.filter(({ it, i }) => answers[i] !== undefined && it.q.options[answers[i]!].correct).length };
      })
      .filter((r) => r.total > 0);
    return (
      <main className="narrow mcq-paper" ref={topRef}>
        {backLink}
        <h1 className="page-title">Paper marked</h1>
        <p className="test-score">
          <strong>{right}</strong> / {paper.length}
        </p>
        <p className="muted">
          Time used {mmss(finished.seconds)} of {mmss(seconds)}
          {blank > 0 ? ` · ${blank} left blank` : ""}.{" "}
          {pct >= 0.8 ? "Exam standard." : pct >= 0.5 ? "Getting there: go through the wrong ones below." : "Worth another pass through the lessons before trying again."}{" "}
          Every question you got wrong is now in Review.
        </p>
        {byChapter.length > 1 && (
          <table className="test-table">
            <thead>
              <tr>
                <th scope="col">Chapter</th>
                <th scope="col">Right</th>
              </tr>
            </thead>
            <tbody>
              {byChapter.map((r) => (
                <tr key={r.c.id}>
                  <td>
                    {r.c.number} {r.c.title}
                  </td>
                  <td>
                    {r.right} / {r.total}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <h2 className="test-sub">Your answers</h2>
        <ol className="mcq-review">
          {paper.map((it, i) => {
            const a = answers[i];
            const ok = a !== undefined && it.q.options[a].correct;
            const correct = it.q.options.find((o) => o.correct)!;
            return (
              <li key={it.q.id} className={ok ? "is-right" : "is-wrong"}>
                <p className="mcq-review-q">
                  <RichText text={it.q.question} />
                </p>
                {it.q.figure && <QuestionFigure figure={it.q.figure} />}
                {!ok && (
                  <p>
                    <span className="mcq-review-tag">Your answer:</span>{" "}
                    {a === undefined ? "left blank" : <RichText text={it.q.options[a].text} />}
                    {a !== undefined && it.q.options[a].feedback && (
                      <>
                        {" "}
                        <span className="muted">
                          (<RichText text={it.q.options[a].feedback!} />)
                        </span>
                      </>
                    )}
                  </p>
                )}
                <p>
                  <span className="mcq-review-tag">{ok ? "Right:" : "Answer:"}</span> <RichText text={correct.text} />
                  {correct.feedback && (
                    <>
                      {" "}
                      <span className="muted">
                        <RichText text={correct.feedback} />
                      </span>
                    </>
                  )}
                </p>
              </li>
            );
          })}
        </ol>
        <div className="row">
          <button className="btn" onClick={start}>
            New paper
          </button>
          <a className="btn-text" href={back.href}>
            {back.label}
          </a>
        </div>
      </main>
    );
  }

  // ---------- Paper in progress ----------
  const it = paper[pos];
  const answered = answers.filter((a) => a !== undefined).length;
  const low = remaining <= 60;
  return (
    <main className="narrow mcq-paper">
      <div className="mcq-bar">
        <span className="test-progress">
          Question {pos + 1} of {paper.length} · {answered} answered
        </span>
        <span className={`mcq-clock${low ? " is-low" : ""}`} role="timer" aria-live={low ? "polite" : "off"}>
          {mmss(Math.max(0, remaining))}
        </span>
      </div>
      <CourseContext.Provider value={course.id}>
        <div className="question" key={it.q.id}>
          <p className="question-text">
            <RichText text={it.q.question} />
          </p>
          {it.q.figure && <QuestionFigure figure={it.q.figure} />}
          <div className="options" role="group" aria-label="Answer options">
            {it.q.options.map((o, i) => (
              <button
                key={i}
                className={`option${answers[pos] === i ? " is-picked" : ""}`}
                aria-pressed={answers[pos] === i}
                onClick={() =>
                  setAnswers((prev) => {
                    const next = [...prev];
                    next[pos] = i;
                    return next;
                  })
                }
              >
                <span className="option-letter">{String.fromCharCode(65 + i)}</span> <RichText text={o.text} />
              </button>
            ))}
          </div>
        </div>
      </CourseContext.Provider>
      <nav className="mcq-palette" aria-label="Questions">
        {paper.map((_, i) => (
          <button
            key={i}
            className={`${answers[i] !== undefined ? "is-done" : ""}${i === pos ? " is-here" : ""}`}
            aria-current={i === pos ? "step" : undefined}
            aria-label={`Question ${i + 1}${answers[i] !== undefined ? ", answered" : ""}`}
            onClick={() => setPos(i)}
          >
            {i + 1}
          </button>
        ))}
      </nav>
      <div className="continue-bar mcq-nav">
        <button className="btn btn-quiet" disabled={pos === 0} onClick={() => setPos(pos - 1)}>
          Back
        </button>
        {pos + 1 < paper.length ? (
          <button className="btn btn-big" onClick={() => setPos(pos + 1)}>
            Next
          </button>
        ) : (
          <button
            className="btn btn-big"
            onClick={() => {
              const blank = paper.length - answered;
              if (blank === 0 || confirm(`${blank} question${blank === 1 ? " is" : "s are"} unanswered. Finish anyway?`)) finish();
            }}
          >
            Finish and mark
          </button>
        )}
      </div>
    </main>
  );
}

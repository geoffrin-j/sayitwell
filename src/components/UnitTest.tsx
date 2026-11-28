import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { isOpenNow } from "../lib/locks";
import type { PracticeItem, PracticeLevel } from "../content/schema";
import { loadTopic, type ChapterMeta } from "../content";
import type { Course } from "../courses/registry";
import { CourseContext, href } from "../lib/hooks";
import { courseProgress, load, recordTest, today, type TestAttempt } from "../lib/storage";
import { ExamContext, type ExamMode, type LostMarks } from "../lib/exam";
import { scoredByShare } from "../lib/typed";
import { AnyQuestion } from "./AnyQuestion";
import { CarryScope } from "./Calc";
import { RichText } from "./RichText";
import { QuestionFigure } from "./QuestionFigure";
import { formName, formOf, partLabel, type Form } from "./Practice";
import { labelClass } from "../lib/labels";

/**
 * A timed theory paper for a whole unit (Cambridge Paper 3/4 style), under exam conditions:
 * no hints or feedback, free movement between questions, answers editable until the end. When she
 * finishes (or time runs out) every question is marked as it stands: calculations by their mark
 * schemes, other on-device kinds by their rules, written answers by the answer checker. The results
 * give the marks by chapter and by question type, where marks were lost, and every question marked.
 * Each attempt is saved, so scores can be compared over time.
 */
interface Item {
  q: PracticeItem;
  topicId: string;
  topicTitle: string;
  chapterId: string;
  form: Form;
}

type Tier = "extended" | "core";
const LEVELS: PracticeLevel[] = ["easy", "average", "difficult"];

function randomLevel(weights: [number, number, number] = [0.3, 0.4, 0.3]): PracticeLevel {
  let r = Math.random();
  for (let i = 0; i < 3; i++) if ((r -= weights[i]) < 0) return LEVELS[i];
  return "average";
}

/** 0 = never tried, 1 = last tried wrong, 2 = last tried right. */
function triedRank(q: PracticeItem, answers: Record<string, { last: 0 | 1 }> | undefined): number {
  const ids = q.kind === "case" ? q.parts.map((p) => p.id) : [q.id];
  const res = ids.map((id) => answers?.[id]?.last);
  if (res.every((r) => r === undefined)) return 0;
  return res.every((r) => r === 1) ? 2 : 1;
}

const big = (f: Form) => (f === "full" ? 2 : f === "structured" ? 1 : 0);

/** Fills each slot of the blueprint, spreading questions over the unit's chapters, untried first. */
function buildPaper(pool: Item[], blueprint: Form[], courseId: string, weights?: [number, number, number]): Item[] {
  const answers = courseProgress(load(), courseId).answers;
  const used = new Set<string>();
  const chapters = new Map<string, number>();
  const topics = new Map<string, number>();
  const out: Item[] = [];
  // Bigger questions first, so they get the widest choice of chapters; then paper order.
  const order = blueprint.map((f, i) => ({ f, i })).sort((a, b) => big(b.f) - big(a.f) || a.i - b.i);
  const slots: (Item | undefined)[] = new Array(blueprint.length);
  for (const { f, i } of order) {
    const ofForm = pool.filter((p) => p.form === f && !used.has(p.q.id));
    if (!ofForm.length) continue;
    const level = randomLevel(weights);
    const score = (p: Item) =>
      triedRank(p.q, answers) * 10 + (p.q.level === level ? 0 : 4) + (chapters.get(p.chapterId) ?? 0) * 3 + (topics.get(p.topicId) ?? 0) * 2 + Math.random();
    const best = ofForm.reduce((a, b) => (score(b) < score(a) ? b : a));
    used.add(best.q.id);
    chapters.set(best.chapterId, (chapters.get(best.chapterId) ?? 0) + 1);
    topics.set(best.topicId, (topics.get(best.topicId) ?? 0) + 1);
    slots[i] = best;
  }
  for (const s of slots) if (s) out.push(s);
  return out;
}

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.max(0, Math.floor(s % 60))).padStart(2, "0")}`;
const fmt = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1));
const NO_LOSS: LostMarks = { method: 0, unit: 0, sigFigs: 0, value: 0, blank: 0 };

/** Marks a question earns from its parts, as in the chapter test: written parts by the share recorded. */
function ExamQuestion({ it, n, courseId, onScore }: { it: Item; n: number; courseId: string; onScore: (s: number) => void }) {
  const { q } = it;
  const [parts, setParts] = useState<number[]>([]);
  const share = (id: string, c?: boolean) => courseProgress(load(), courseId).written?.[id] ?? (c ? 1 : 0);
  const label = `Question ${n} · ${q.marks} ${q.marks === 1 ? "mark" : "marks"}`;

  useEffect(() => {
    if (q.kind !== "case") return;
    if (parts.filter((x) => x !== undefined).length < q.parts.length) return;
    const max = q.parts.reduce((a, p) => a + (p.kind === "mcq" ? 1 : (p.marks ?? 1)), 0);
    onScore(Math.round((parts.reduce((a, b) => a + b, 0) / max) * q.marks * 2) / 2);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [parts]);

  if (q.kind !== "case") {
    return (
      <AnyQuestion
        q={q}
        topicId={it.topicId}
        label={label}
        rows={q.marks >= 3 ? 7 : 4}
        onDone={(c) => onScore(scoredByShare(q.kind) ? Math.round(share(q.id, c) * q.marks * 2) / 2 : c ? q.marks : 0)}
      />
    );
  }
  const setPart = (i: number, v: number) =>
    setParts((prev) => {
      const next = [...prev];
      next[i] = v;
      return next;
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
          {q.parts.map((p, i) => (
            <AnyQuestion
              key={p.id}
              q={p}
              topicId={it.topicId}
              label={partLabel(q, i)}
              rows={p.kind !== "mcq" && (p.marks ?? 1) >= 3 ? 6 : 3}
              onDone={(c) => setPart(i, scoredByShare(p.kind) ? share(p.id, c) * ((p as { marks?: number }).marks ?? 1) : c ? (p.kind === "numeric" ? (p.marks ?? 1) : 1) : 0)}
            />
          ))}
        </div>
      </CarryScope>
    </div>
  );
}

export function UnitTest({
  course,
  chapters,
  testKey,
  title,
  blueprint,
  minutesPerMark,
  paperName,
  back,
}: {
  course: Course;
  chapters: ChapterMeta[];
  testKey: string;
  title: string;
  blueprint: Form[];
  minutesPerMark: number;
  paperName?: string;
  back: { href: string; label: string };
}) {
  const [pool, setPool] = useState<Item[] | "error" | undefined>();
  const [tier, setTier] = useState<Tier>("extended");
  const [paper, setPaper] = useState<Item[] | null>(null);
  const [round, setRound] = useState(0);
  const [pos, setPos] = useState(0);
  const [startedAt, setStartedAt] = useState(0);
  const [now, setNow] = useState(Date.now());
  const [finished, setFinished] = useState<{ seconds: number } | null>(null);
  const [scores, setScores] = useState<(number | undefined)[]>([]);
  const [lost, setLost] = useState<Record<string, LostMarks>>({});
  const [saved, setSaved] = useState(false);
  const markers = useRef(new Map<string, () => void>());

  useEffect(() => {
    let live = true;
    Promise.all(chapters.flatMap((c) => c.topics.map((t) => loadTopic(course.id, t.id).then((topic) => ({ topic, chapterId: c.id }))))).then(
      (loaded) => {
        const items = loaded.flatMap(({ topic, chapterId }) =>
          (topic.practice ?? []).map((q) => ({ q, topicId: topic.id, topicTitle: topic.title, chapterId, form: formOf(q) })),
        );
        if (live) setPool(items);
      },
      () => live && setPool("error"),
    );
    return () => {
      live = false;
    };
  }, [course.id, chapters]);

  const exam: ExamMode = useMemo(
    () => ({
      register(id, mark) {
        markers.current.set(id, mark);
        return () => markers.current.delete(id);
      },
      report(id, l) {
        setLost((prev) => ({ ...prev, [id]: l }));
      },
    }),
    [],
  );

  const total = paper ? paper.reduce((a, it) => a + it.q.marks, 0) : 0;
  const seconds = Math.round(total * minutesPerMark * 60);

  useEffect(() => {
    if (!paper || finished) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [paper, finished]);
  const remaining = paper ? seconds - Math.floor((now - startedAt) / 1000) : 0;

  const finish = useCallback(() => {
    if (!paper || finished) return;
    setFinished({ seconds: Math.min(seconds, Math.floor((Date.now() - startedAt) / 1000)) });
    // Mark every question as it stands now.
    for (const mark of [...markers.current.values()]) mark();
    scrollTo({ top: 0 });
  }, [paper, finished, seconds, startedAt]);
  useEffect(() => {
    if (paper && !finished && remaining <= 0) finish();
  }, [remaining, paper, finished, finish]);

  const done = paper !== null && finished !== null && scores.length === paper.length && scores.every((s) => s !== undefined);
  const got = scores.reduce<number>((a, b) => a + (b ?? 0), 0);
  // Save the attempt once every answer is marked (written answers may take a moment to check).
  useEffect(() => {
    if (!done || saved || !paper || !finished) return;
    recordTest(course.id, testKey, { date: today(), tier, got, max: total, seconds: finished.seconds });
    setSaved(true);
  }, [done, saved, paper, finished, course.id, testKey, tier, got, total]);

  const tierPool = Array.isArray(pool) ? pool.filter((it) => tier === "extended" || !it.q.extended) : [];
  const hasTiers = Array.isArray(pool) && pool.some((it) => it.q.extended);
  // English and other papers without calculations get plainer wording.
  const calcs = blueprint.includes("calculation");

  const start = () => {
    markers.current.clear();
    const p = buildPaper(tierPool, blueprint, course.id, course.paperLevels);
    setPaper(p);
    setScores(new Array(p.length).fill(undefined));
    setLost({});
    setSaved(false);
    setPos(0);
    setFinished(null);
    setStartedAt(Date.now());
    setNow(Date.now());
    setRound((r) => r + 1);
    scrollTo({ top: 0 });
  };

  const backLink = (
    <a className="back" href={back.href}>
      {back.label}
    </a>
  );
  const history: TestAttempt[] = courseProgress(load(), course.id).tests?.[testKey] ?? [];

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

  const historyTable = history.length > 0 && (
    <>
      <h2 className="test-sub">Your unit tests</h2>
      <table className="test-table">
        <thead>
          <tr>
            <th scope="col">Date</th>
            {hasTiers && <th scope="col">Paper</th>}
            <th scope="col">Marks</th>
          </tr>
        </thead>
        <tbody>
          {[...history].reverse().map((h, i) => (
            <tr key={i}>
              <td>{h.date}</td>
              {hasTiers && <td>{h.tier === "core" ? "Core" : "Extended"}</td>}
              <td>
                {fmt(h.got)} / {h.max} ({Math.round((h.got / Math.max(1, h.max)) * 100)}%)
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );

  // ---------- Start screen ----------
  if (!paper) {
    // Expected marks: the average size of each question type in the pool.
    const approx = Math.round(
      blueprint.reduce((a, f) => {
        const ofForm = tierPool.filter((it) => it.form === f);
        return a + (ofForm.length ? ofForm.reduce((m, it) => m + it.q.marks, 0) / ofForm.length : 0);
      }, 0),
    );
    return (
      <main className="narrow mcq-paper">
        {backLink}
        <h1 className="page-title">{title}</h1>
        <p>
          {calcs ? "A theory paper on the whole unit, like " : testKey.startsWith("checkpoint:") ? "A timed test, " : "A timed test on the whole unit, "}
          {paperName ?? "Paper 4 (Extended) or Paper 3 (Core)"}: {blueprint.length} questions, about {approx} marks, timed at about{" "}
          {Math.round(minutesPerMark * 60)} seconds a mark{calcs ? " (the real paper's pace)" : ""}.
        </p>
        <ul className="unit-test-rules">
          <li>Exam conditions: no hints and no marking until you finish.</li>
          <li>Move between questions freely and change any answer until the end.</li>
          {calcs && <li>Write your working for calculations: method marks are only given for what is written.</li>}
          <li>
            When you finish, or time runs out, everything is marked:{calcs ? " calculations by the mark scheme," : " tap, tick and type-in answers on your device,"} written
            answers by {course.buddy?.name ?? "the checker"}.
          </li>
        </ul>
        {hasTiers && (
          <div className="seg" role="group" aria-label="Paper">
            <button aria-pressed={tier === "extended"} onClick={() => setTier("extended")}>
              Extended
            </button>
            <button aria-pressed={tier === "core"} onClick={() => setTier("core")}>
              Core
            </button>
          </div>
        )}
        <div className="row">
          <button className="btn btn-big" onClick={start} disabled={tierPool.length === 0}>
            Start the clock
          </button>
        </div>
        {historyTable}
      </main>
    );
  }

  // The same element (by key) in the running and results layouts, so the marked answers are kept.
  const questions = (
    <ExamContext.Provider key="questions" value={finished ? null : exam}>
      <CourseContext.Provider value={course.id}>
        {paper.map((it, i) => (
          <section
            key={`${round}/${it.q.id}`}
            className="unit-test-q"
            hidden={!finished && i !== pos}
            aria-label={`Question ${i + 1}`}
          >
            {finished && (
              <p className="unit-test-mark">
                {scores[i] === undefined ? "Being checked…" : `${fmt(scores[i]!)} / ${it.q.marks}`} · {it.topicTitle}
              </p>
            )}
            <ExamQuestion
              it={it}
              n={i + 1}
              courseId={course.id}
              onScore={(s) =>
                setScores((prev) => {
                  const next = [...prev];
                  next[i] = s;
                  return next;
                })
              }
            />
          </section>
        ))}
      </CourseContext.Provider>
    </ExamContext.Provider>
  );

  // ---------- Results ----------
  if (finished) {
    const pending = scores.filter((s) => s === undefined).length;
    const pct = total ? got / total : 0;
    const byChapter = chapters
      .map((c) => {
        const idx = paper.map((it, i) => ({ it, i })).filter(({ it }) => it.chapterId === c.id);
        return { c, got: idx.reduce((a, { i }) => a + (scores[i] ?? 0), 0), max: idx.reduce((a, { it }) => a + it.q.marks, 0) };
      })
      .filter((r) => r.max > 0);
    const byForm = [...new Set(paper.map((it) => it.form))].map((f) => {
      const idx = paper.map((it, i) => ({ it, i })).filter(({ it }) => it.form === f);
      return { f, got: idx.reduce((a, { i }) => a + (scores[i] ?? 0), 0), max: idx.reduce((a, { it }) => a + it.q.marks, 0) };
    });
    const l = Object.values(lost).reduce((a, b) => ({ method: a.method + b.method, unit: a.unit + b.unit, sigFigs: a.sigFigs + b.sigFigs, value: a.value + b.value, blank: a.blank + b.blank }), NO_LOSS);
    const calcLost = l.method + l.unit + l.sigFigs + l.value + l.blank;
    const weak = [...new Map(paper.filter((it, i) => (scores[i] ?? 0) < it.q.marks).map((it) => [it.topicId, it.topicTitle])).entries()];
    return (
      <main className="narrow mcq-paper unit-test">
        {backLink}
        <h1 className="page-title">Unit test marked</h1>
        <p className="test-score">
          <strong>{fmt(got)}</strong> / {total} marks{pending === 0 && ` (${Math.round(pct * 100)}%)`}
        </p>
        <p className="muted" role="status">
          {pending > 0
            ? `${pending} written ${pending === 1 ? "answer is" : "answers are"} still being checked below; the total will update.`
            : pct >= 0.8
              ? "Exam standard on this unit."
              : pct >= 0.5
                ? "A solid base. The breakdown below shows where the marks went."
                : "Worth another pass through the topics below before the next attempt."}{" "}
          Time used {mmss(finished.seconds)} of {mmss(seconds)}. Questions you lost marks on are in Review.
        </p>
        <h2 className="test-sub">Marks by chapter</h2>
        <table className="test-table">
          <tbody>
            {byChapter.map((r) => (
              <tr key={r.c.id}>
                <td>
                  {r.c.number} {r.c.title}
                </td>
                <td>
                  {fmt(r.got)} / {r.max}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <h2 className="test-sub">Marks by question type</h2>
        <table className="test-table">
          <tbody>
            {byForm.map((r) => (
              <tr key={r.f}>
                <td>{formName(r.f)}</td>
                <td>
                  {fmt(r.got)} / {r.max}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {calcLost > 0 && (
          <>
            <h2 className="test-sub">Calculation marks lost</h2>
            <table className="test-table">
              <tbody>
                {l.method > 0 && (
                  <tr>
                    <td>Method marks (C1) not found in the working</td>
                    <td>{l.method}</td>
                  </tr>
                )}
                {l.value > 0 && (
                  <tr>
                    <td>Wrong final values</td>
                    <td>{l.value}</td>
                  </tr>
                )}
                {l.unit > 0 && (
                  <tr>
                    <td>Missing or wrong units</td>
                    <td>{l.unit}</td>
                  </tr>
                )}
                {l.sigFigs > 0 && (
                  <tr>
                    <td>Too few significant figures</td>
                    <td>{l.sigFigs}</td>
                  </tr>
                )}
                {l.blank > 0 && (
                  <tr>
                    <td>Left blank</td>
                    <td>{l.blank}</td>
                  </tr>
                )}
              </tbody>
            </table>
            {l.unit + l.sigFigs + l.method > 0 && (
              <p className="muted">Units, significant figures and shown working are exam technique: these marks are the quickest to win back.</p>
            )}
          </>
        )}
        {weak.some(([id]) => isOpenNow(course.id, id)) && (
          <>
            <h2 className="test-sub">Go back over</h2>
            <ul className="test-missed">
              {weak.filter(([id]) => isOpenNow(course.id, id)).map(([id, t]) => (
                <li key={id}>
                  <a href={href.topic(course.id, id)}>{t}</a>
                </li>
              ))}
            </ul>
          </>
        )}
        <h2 className="test-sub">Every question, marked</h2>
        {questions}
        <div className="row">
          <button className="btn" onClick={start}>
            New paper
          </button>
          <a className="btn-text" href={back.href}>
            {back.label}
          </a>
        </div>
        {historyTable}
      </main>
    );
  }

  // ---------- Paper in progress ----------
  const low = remaining <= 300;
  return (
    <main className="narrow mcq-paper unit-test">
      <div className="mcq-bar">
        <span className="test-progress">
          Question {pos + 1} of {paper.length} · {total} marks
        </span>
        <span className={`mcq-clock${low ? " is-low" : ""}`} role="timer" aria-live={low ? "polite" : "off"}>
          {mmss(Math.max(0, remaining))}
        </span>
      </div>
      {questions}
      <nav className="mcq-palette" aria-label="Questions">
        {paper.map((_, i) => (
          <button key={i} className={i === pos ? "is-here" : ""} aria-current={i === pos ? "step" : undefined} aria-label={`Question ${i + 1}`} onClick={() => (setPos(i), scrollTo({ top: 0 }))}>
            {i + 1}
          </button>
        ))}
      </nav>
      <div className="continue-bar mcq-nav">
        <button className="btn btn-quiet" disabled={pos === 0} onClick={() => (setPos(pos - 1), scrollTo({ top: 0 }))}>
          Back
        </button>
        {pos + 1 < paper.length ? (
          <button className="btn btn-big" onClick={() => (setPos(pos + 1), scrollTo({ top: 0 }))}>
            Next
          </button>
        ) : (
          <button className="btn btn-big" onClick={() => confirm("Finish and mark the paper? You can't change answers after this.") && finish()}>
            Finish and mark
          </button>
        )}
      </div>
    </main>
  );
}

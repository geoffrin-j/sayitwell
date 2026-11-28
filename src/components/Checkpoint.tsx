import type { TalkScreen, WriteScreen } from "../content/schema";
import { chaptersOf, type ChapterMeta } from "../content";
import { CHECKPOINTS, checkpointScope, lastPathCheckpoint, type Checkpoint } from "../courses/english-usage/checkpoints";
import { courses } from "../courses/registry";
import { CourseContext, href, useProgress } from "../lib/hooks";
import { unfinished } from "../lib/locks";
import { courseProgress, markCheckpoint, toggleCanDo, type Progress } from "../lib/storage";
import { TalkTask } from "./Coach";
import { unitsOf } from "./Pages";
import type { Form } from "./Practice";
import { UnitTest } from "./UnitTest";
import { WriteTask } from "./Write";

/**
 * Stage checkpoints (docs/vision.md; content in src/courses/english-usage/checkpoints.ts). A checkpoint opens when
 * every lesson in its units is finished (or in reviewer mode). Three parts: a timed mixed test (UnitTest, saved as
 * "checkpoint:<n>"), a speaking task with the coach, a writing task with the checker; then can-do statements to tick.
 * It never blocks the path.
 */

/** The chapters a checkpoint covers. */
export function checkpointChapters(c: Checkpoint): ChapterMeta[] {
  const all = chaptersOf(courses[0].id);
  if (c.route) return all.filter((ch) => ch.route === c.route);
  return unitsOf(all)
    .filter((u) => u.n >= c.fromUnit! && u.n <= c.toUnit!)
    .flatMap((u) => u.chapters.filter((ch) => !ch.route));
}

/** Where a learner stands with a checkpoint. */
export function checkpointState(p: Progress, c: Checkpoint) {
  const cp = courseProgress(p, courses[0].id);
  const left = unfinished(checkpointChapters(c), cp).length;
  const tests = cp.tests?.[`checkpoint:${c.n}`] ?? [];
  const best = tests.reduce((m, t) => Math.max(m, t.max ? Math.round((t.got / t.max) * 100) : 0), 0);
  const mine = p.checkpoints?.[c.n];
  const parts = [tests.length > 0, !!mine?.talk, !!mine?.write];
  return { open: left === 0 || !!p.reviewer, left, best, tested: tests.length > 0, parts, done: parts.every(Boolean) };
}

/** The first checkpoint that's open but not yet done (for the home page). */
export function readyCheckpoint(p: Progress): Checkpoint | undefined {
  return CHECKPOINTS.find((c) => {
    const s = checkpointState(p, c);
    return s.open && !s.done && !p.reviewer;
  });
}

export function CheckpointPage({ n, test }: { n: number; test?: boolean }) {
  const p = useProgress();
  const c = CHECKPOINTS.find((x) => x.n === n);
  const course = courses[0];
  if (!c)
    return (
      <main className="narrow">
        <p>No such checkpoint.</p>
      </main>
    );
  const s = checkpointState(p, c);
  const back = { href: href.checkpoint(n), label: `Checkpoint ${n}` };

  if (!s.open)
    return (
      <main className="narrow">
        <a className="back" href={href.course(course.id)}>
          Home
        </a>
        <h1 className="page-title">
          Checkpoint {c.n}: {c.title}
        </h1>
        <p className="muted">
          This checkpoint opens when you finish {checkpointScope(c)}. {s.left} {s.left === 1 ? "lesson" : "lessons"} to go.
        </p>
        <a className="btn" href={href.today}>
          Today's plan
        </a>
      </main>
    );

  if (test && course.unitTest)
    return (
      <CourseContext.Provider value={course.id}>
        <UnitTest
          course={course}
          chapters={checkpointChapters(c)}
          testKey={`checkpoint:${c.n}`}
          title={`Checkpoint ${c.n}: ${c.title}`}
          blueprint={course.unitTest.blueprint as Form[]}
          minutesPerMark={course.unitTest.minutesPerMark}
          paperName={`mixing every lesson in ${checkpointScope(c)}`}
          back={back}
        />
      </CourseContext.Provider>
    );

  const talk: TalkScreen = { type: "talk", id: `checkpoint-${c.n}.talk`, ...c.talk };
  const write: WriteScreen = { type: "write", id: `checkpoint-${c.n}`, ...c.write };
  const ticked = p.checkpoints?.[c.n]?.canDo ?? [];

  return (
    <main className="narrow checkpoint-page">
      <a className="back" href={href.course(course.id)}>
        Home
      </a>
      <p className="eyebrow">Checkpoint {c.n} of {CHECKPOINTS.length}</p>
      <h1 className="page-title">{c.title}</h1>
      <p className="muted">{c.intro} Three parts; take them in any order, and as often as you like.</p>

      <section className="checkpoint-part" aria-labelledby="cp-test">
        <h2 id="cp-test" className="section-title">
          {s.parts[0] ? "✓ " : ""}1. A mixed test
        </h2>
        <p>
          Sixteen questions from every lesson in {checkpointScope(c)}, timed. {s.tested ? `Your best: ${s.best}%.` : ""}
        </p>
        <a className="btn" href={href.checkpointTest(c.n)}>
          {s.tested ? "Take it again" : "Start the test"}
        </a>
      </section>

      <section className="checkpoint-part" aria-labelledby="cp-talk">
        <h2 id="cp-talk" className="section-title">
          {s.parts[1] ? "✓ " : ""}2. Speak
        </h2>
        <TalkTask key={talk.id} screen={talk} onDone={() => markCheckpoint(c.n, "talk")} />
      </section>

      <section className="checkpoint-part" aria-labelledby="cp-write">
        <h2 id="cp-write" className="section-title">
          {s.parts[2] ? "✓ " : ""}3. Write
        </h2>
        <WriteTask key={write.id} screen={write} onDone={() => markCheckpoint(c.n, "write")} />
      </section>

      <section className="checkpoint-part write-checklist" aria-labelledby="cp-cando">
        <h2 id="cp-cando" className="section-title">
          What you can do now
        </h2>
        <p className="muted">Tick what's true for you. Be honest: anything you can't tick yet is a good thing to practise.</p>
        <ul>
          {c.canDo.map((t, i) => (
            <li key={i}>
              <label>
                <input type="checkbox" checked={ticked.includes(i)} onChange={() => toggleCanDo(c.n, i)} /> {t}
              </label>
            </li>
          ))}
        </ul>
      </section>

      {s.done && (
        <p className="today-finished" role="status">
          Checkpoint {c.n} done.{" "}
          {c.route
            ? "New lessons are added to this route over time; this checkpoint opens again for them."
            : c.n < lastPathCheckpoint()
              ? "Carry on along your path."
              : "You've finished the path. Two routes are open now: Casual and Formal."}
        </p>
      )}
      <a className="btn btn-quiet" href={href.today}>
        Back to today's plan
      </a>
    </main>
  );
}

import { useEffect, useState } from "react";
import { testVerdict } from "../lib/format";
import { isOpenNow } from "../lib/locks";
import type { ExamQuestion } from "../content/schema";
import { loadTopic, type ChapterMeta } from "../content";
import type { Course } from "../courses/registry";
import { CourseContext, href } from "../lib/hooks";
import { Mcq, Written } from "./Questions";
import { AnyQuestion } from "./AnyQuestion";
import { FORMAT_LABEL } from "./TopicPlayer";
import { PaperTest } from "./PaperTest";

/** How many questions one test draws from the chapter. */
const TEST_SIZE = 10;

interface Item {
  q: ExamQuestion;
  topicId: string;
  topicTitle: string;
}

function shuffle<T>(a: T[]): T[] {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

/** Takes questions from each topic in turn, so every topic is covered before any repeats. */
function pick(byTopic: Item[][]): Item[] {
  const pools = shuffle(byTopic.map((qs) => shuffle(qs)).filter((qs) => qs.length));
  const out: Item[] = [];
  while (out.length < TEST_SIZE && pools.some((p) => p.length)) {
    for (const p of pools) if (p.length && out.length < TEST_SIZE) out.push(p.shift()!);
  }
  return shuffle(out);
}

/** A chapter test: a short board-style paper from the practice bank when the chapter has one. */
export function ChapterTest({ course, chapter }: { course: Course; chapter: ChapterMeta }) {
  return chapter.practice > 0 ? <PaperTest course={course} chapter={chapter} /> : <TopicExamTest course={course} chapter={chapter} />;
}

/** Older test for chapters without a practice bank: exam questions mixed from every topic. */
function TopicExamTest({ course, chapter }: { course: Course; chapter: ChapterMeta }) {
  const [round, setRound] = useState(0);
  const [items, setItems] = useState<Item[] | "error" | undefined>();
  const [pos, setPos] = useState(0);
  const [results, setResults] = useState<boolean[]>([]);
  const [answered, setAnswered] = useState(false);

  useEffect(() => {
    let live = true;
    setItems(undefined);
    Promise.all(chapter.topics.map((t) => loadTopic(course.id, t.id))).then(
      (topics) => {
        const byTopic = topics.map((topic) =>
          topic.screens.flatMap((s) => (s.type === "exam" ? s.questions.map((q) => ({ q, topicId: topic.id, topicTitle: topic.title })) : [])),
        );
        if (live) setItems(pick(byTopic));
      },
      () => live && setItems("error"),
    );
    return () => {
      live = false;
    };
  }, [course.id, chapter, round]);

  const restart = () => {
    setPos(0);
    setResults([]);
    setAnswered(false);
    setRound((r) => r + 1);
  };

  const back = (
    <a className="back" href={href.chapter(course.id, chapter.id)}>
      {chapter.number} {chapter.title}
    </a>
  );

  if (items === undefined || items === "error") {
    return (
      <main className="narrow">
        {back}
        <h1 className="page-title">Chapter test</h1>
        {items === "error" ? (
          <p className="muted" role="alert">Couldn't download the questions. Check your connection and try again.</p>
        ) : (
          <p className="muted" role="status">Picking your questions…</p>
        )}
      </main>
    );
  }

  if (pos >= items.length) {
    const right = results.filter(Boolean).length;
    const pct = items.length ? right / items.length : 0;
    const missed = [...new Map(items.filter((_, i) => !results[i]).map((it) => [it.topicId, it.topicTitle])).entries()];
    return (
      <main className="narrow chapter-test">
        {back}
        <h1 className="page-title">Test done</h1>
        <p className="test-score">
          <strong>{right}</strong> of {items.length} right
        </p>
        <p className="muted">
          {testVerdict(pct, "and try a fresh mix")} Written answers count as right when {course.buddy?.name ?? "the checker"}{" "}
          finds every key point.
        </p>
        {missed.some(([id]) => isOpenNow(course.id, id)) && (
          <>
            <h2 className="test-sub">Go back over</h2>
            <ul className="test-missed">
              {missed.filter(([id]) => isOpenNow(course.id, id)).map(([id, title]) => (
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
            New test
          </button>
          <a className="btn-text" href={href.chapter(course.id, chapter.id)}>
            Back to the chapter
          </a>
        </div>
      </main>
    );
  }

  const it = items[pos];
  const done = (correct?: boolean) => {
    setResults((r) => {
      const n = [...r];
      n[pos] = !!correct;
      return n;
    });
    setAnswered(true);
  };

  return (
    <main className="narrow chapter-test">
      {back}
      <h1 className="page-title">Chapter test</h1>
      <p className="test-progress">
        Question {pos + 1} of {items.length} · {it.topicTitle}
      </p>
      <div className="progress-track" aria-hidden="true">
        <div className="progress-fill" style={{ width: `${(pos / items.length) * 100}%` }} />
      </div>
      <CourseContext.Provider value={course.id}>
        <div key={`${round}/${it.q.id}`} className="test-question">
          {it.q.kind === "mcq" ? (
            <Mcq q={it.q} topicId={it.topicId} label={FORMAT_LABEL[it.q.format]} onDone={done} />
          ) : it.q.kind === "written" ? (
            <Written q={it.q} topicId={it.topicId} label={FORMAT_LABEL[it.q.format]} onDone={done} />
          ) : (
            <AnyQuestion q={it.q} topicId={it.topicId} label={FORMAT_LABEL[it.q.format]} onDone={done} />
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
          {!answered ? "Answer to continue" : pos + 1 === items.length ? "See my score" : "Next question"}
        </button>
      </div>
    </main>
  );
}

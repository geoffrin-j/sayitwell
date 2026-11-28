import { useEffect, useMemo, useState } from "react";
import { findTopic, loadTopic, topicsOf } from "../content";
import type { PracticeItem, Question } from "../content/schema";
import { findWord, keyWordsOf, registerOf, wordKey, wordOfTheDay, words, type WordEntry } from "../courses/english-usage/words";
import { courses, findCourse } from "../courses/registry";
import { CourseContext, href, useProgress } from "../lib/hooks";
import { courseProgress, dueWords, removeWord, reviewWord, saveWord, today, type Progress } from "../lib/storage";
import { AnyQuestion } from "./AnyQuestion";
import { ListenButton } from "./Speech";
import { RichText } from "./RichText";

/* ---------- One word: meaning, example, level and register, Listen, Save ---------- */

function SaveButton({ k, saved }: { k: string; saved: boolean }) {
  return (
    <button
      type="button"
      className={`btn-text word-save${saved ? " is-saved" : ""}`}
      aria-pressed={saved}
      onClick={() => (saved ? removeWord(k) : saveWord(k))}
    >
      {saved ? "Saved" : "Save word"}
    </button>
  );
}

export function WordRow({ e, saved, extra }: { e: WordEntry; saved: boolean; extra?: string }) {
  return (
    <li className="word-row">
      <div className="word-head">
        <strong className="word-text">{e.word}</strong>
        <span className="word-tags">
          {e.level} · {registerOf(e)}
          {extra ? ` · ${extra}` : ""}
        </span>
      </div>
      <p className="word-means">{e.means}</p>
      <p className="word-example">
        <RichText text={e.example} />
      </p>
      {e.avoid && <p className="word-avoid">Not: {e.avoid}</p>}
      <div className="word-actions">
        <ListenButton text={e.example} />
        <SaveButton k={wordKey(e)} saved={saved} />
      </div>
    </li>
  );
}

/* ---------- End of a lesson: its key words ---------- */

export function KeyWords({ topicId }: { topicId: string }) {
  const p = useProgress();
  const list = keyWordsOf(topicId);
  if (!list.length) return null;
  return (
    <section className="key-words" aria-labelledby={`kw-${topicId}`}>
      <h3 id={`kw-${topicId}`}>Key words from this lesson</h3>
      <p className="muted">Save the ones you want to remember. They'll come back in a day, then 3 days, then a week.</p>
      <ul className="word-list">
        {list.map((e) => (
          <WordRow key={wordKey(e)} e={e} saved={!!p.words?.[wordKey(e)]} />
        ))}
      </ul>
      <a className="btn-text" href={href.words}>
        My words
      </a>
    </section>
  );
}

/* ---------- Home: word of the day ---------- */

/** Lessons the learner has opened: finished or started. */
const openedTopics = (p: Progress, courseId: string) => {
  const cp = courseProgress(p, courseId);
  return [...Object.keys(cp.completed), ...Object.keys(cp.inProgress)];
};

/** First lessons whose words suit a new learner. */
const STARTERS = ["everyday-chunks", "not-understand", "home-words", "shop-words"];

export function WordOfTheDay({ courseId }: { courseId: string }) {
  const p = useProgress();
  const e = wordOfTheDay(openedTopics(p, courseId), STARTERS);
  if (!e) return null;
  const k = wordKey(e);
  return (
    <section className="word-day" aria-labelledby="word-day-h">
      <p className="lp-eyebrow" id="word-day-h">
        Word of the day
      </p>
      <p className="word-day-word">{e.word}</p>
      <p className="word-means">{e.means}</p>
      <p className="word-example">{e.example}</p>
      <div className="word-actions">
        <ListenButton text={e.example} />
        <SaveButton k={k} saved={!!p.words?.[k]} />
        <a className="btn-text" href={href.words}>
          My words
        </a>
        <a className="btn-text" href={href.library()}>
          Read and listen
        </a>
      </div>
    </section>
  );
}

/* ---------- My words page ---------- */

/** "review today", "review tomorrow" or "review in 3 days". */
function reviewWhen(due?: string): string {
  if (!due || due <= today()) return "review today";
  const days = Math.round((Date.parse(due) - Date.parse(today())) / 864e5);
  return days === 1 ? "review tomorrow" : `review in ${days} days`;
}

export function MyWordsPage() {
  const p = useProgress();
  const courseId = courses[0].id;
  const [reviewing, setReviewing] = useState(false);
  const saved = Object.entries(p.words ?? {})
    .map(([k, w]) => ({ k, w, e: findWord(k) }))
    .filter((x): x is { k: string; w: NonNullable<Progress["words"]>[string]; e: WordEntry } => !!x.e)
    .sort((a, b) => (a.w.saved < b.w.saved ? 1 : -1));
  const due = dueWords(p).filter((k) => findWord(k));
  const done = courseProgress(p, courseId).completed;
  // Key words from finished lessons that aren't saved yet, newest lesson first.
  const suggestions = topicsOf(courseId)
    .filter((t) => done[t.id])
    .sort((a, b) => (done[a.id] < done[b.id] ? 1 : -1))
    .flatMap((t) => keyWordsOf(t.id))
    .filter((e) => !p.words?.[wordKey(e)])
    .slice(0, 10);

  if (reviewing) return <WordReview keys={due} onExit={() => setReviewing(false)} />;

  const learnt = saved.filter((x) => x.w.learnt).length;
  return (
    <main className="narrow words-page">
      <h1 className="page-title">My words</h1>
      <p className="muted">
        Words you save come back for review after a day, then 3 days, then a week. Get one right three times and it's
        learnt. {saved.length > 0 && `${saved.length} saved, ${learnt} learnt.`}
      </p>
      <div className="row">
        {due.length > 0 ? (
          <button className="btn" onClick={() => setReviewing(true)}>
            Review {due.length} {due.length === 1 ? "word" : "words"}
          </button>
        ) : (
          <span className="muted">No words to review today.</span>
        )}
        <a className="btn btn-quiet" href={href.mix}>
          Weekly mix
        </a>
      </div>

      {saved.length > 0 && (
        <section aria-labelledby="saved-h">
          <h2 id="saved-h" className="section-title">
            Saved
          </h2>
          <ul className="word-list">
            {saved.map(({ k, w, e }) => (
              <WordRow key={k} e={e} saved extra={w.learnt ? "learnt" : reviewWhen(w.due)} />
            ))}
          </ul>
        </section>
      )}

      {suggestions.length > 0 && (
        <section aria-labelledby="sugg-h">
          <h2 id="sugg-h" className="section-title">
            From lessons you've finished
          </h2>
          <ul className="word-list">
            {suggestions.map((e) => (
              <WordRow key={wordKey(e)} e={e} saved={false} />
            ))}
          </ul>
        </section>
      )}

      {saved.length === 0 && suggestions.length === 0 && (
        <p className="muted">Finish a lesson and its key words will appear here, ready to save.</p>
      )}
      <p className="muted words-count">{words.length} words and phrases across the course so far.</p>
    </main>
  );
}

/** Review cards: see the word, try to remember, show the meaning, then Got it or Again. */
function WordReview({ keys, onExit }: { keys: string[]; onExit: () => void }) {
  // Freeze the list when review starts, so cards don't vanish mid-review.
  const [list] = useState(keys);
  const [pos, setPos] = useState(0);
  const [shown, setShown] = useState(false);
  const e = list[pos] ? findWord(list[pos]) : undefined;

  if (!e) {
    return (
      <main className="narrow words-page">
        <h1 className="page-title">Word review done</h1>
        <p className="muted">That's every word due today. Use one of them in a sentence today, out loud or in a message.</p>
        <button className="btn" onClick={onExit}>
          Back to my words
        </button>
      </main>
    );
  }
  const answer = (got: boolean) => {
    reviewWord(list[pos], got);
    setShown(false);
    setPos(pos + 1);
  };
  return (
    <main className="narrow words-page">
      <p className="back">
        Word review: {pos + 1} of {list.length}
      </p>
      <div className="word-card">
        <p className="word-day-word">{e.word}</p>
        {!shown ? (
          <>
            <p className="muted">What does it mean? Say a sentence with it, then check.</p>
            <button className="btn" onClick={() => setShown(true)}>
              Show the meaning
            </button>
          </>
        ) : (
          <>
            <p className="word-means">{e.means}</p>
            <p className="word-example">{e.example}</p>
            {e.avoid && <p className="word-avoid">Not: {e.avoid}</p>}
            <ListenButton text={e.example} />
            <div className="row">
              <button className="btn" onClick={() => answer(true)}>
                Got it
              </button>
              <button className="btn btn-quiet" onClick={() => answer(false)}>
                Again
              </button>
            </div>
          </>
        )}
      </div>
      <button className="btn-text" onClick={onExit}>
        Stop for now
      </button>
    </main>
  );
}

/* ---------- Weekly mix: questions from lessons finished in the last two weeks ---------- */

const MIX_SIZE = 10;
const MIX_KINDS = new Set(["mcq", "tap", "typed", "grid", "order"]);

/** Week number since 1970, so the mix changes once a week. */
const weekNumber = () => Math.floor(Date.now() / (7 * 864e5));

function seededShuffle<T>(items: T[], seed: number): T[] {
  const out = [...items];
  let h = (seed * 2654435761) >>> 0;
  for (let i = out.length - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0;
    h = Math.imul(h ^ (h >>> 13), 3266489909) >>> 0;
    const j = h % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function WeeklyMixPage() {
  const courseId = courses[0].id;
  const course = findCourse(courseId)!;
  const p = useProgress();
  const recent = useMemo(() => {
    const done = courseProgress(p, courseId).completed;
    const since = today(-14);
    return Object.entries(done)
      .filter(([, d]) => d >= since)
      .map(([t]) => t)
      .filter((t) => findTopic(courseId, t));
    // Fixed when the page opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const [items, setItems] = useState<{ q: Question; topicId: string }[] | "error" | undefined>(recent.length ? undefined : []);
  const [pos, setPos] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [right, setRight] = useState(0);

  useEffect(() => {
    if (!recent.length) return;
    let live = true;
    Promise.all(recent.map((t) => loadTopic(courseId, t))).then(
      (topics) => {
        const pool = topics.flatMap((t) =>
          (t.practice ?? [])
            .filter((q: PracticeItem): q is PracticeItem & Question => q.kind !== "case" && MIX_KINDS.has(q.kind))
            .map((q) => ({ q: q as Question, topicId: t.id })),
        );
        // Spread across lessons: shuffle, then take round-robin by lesson.
        const byTopic = new Map<string, { q: Question; topicId: string }[]>();
        for (const it of seededShuffle(pool, weekNumber())) byTopic.set(it.topicId, [...(byTopic.get(it.topicId) ?? []), it]);
        const picked: { q: Question; topicId: string }[] = [];
        while (picked.length < MIX_SIZE && [...byTopic.values()].some((l) => l.length)) {
          for (const l of byTopic.values()) if (l.length && picked.length < MIX_SIZE) picked.push(l.shift()!);
        }
        if (live) setItems(picked);
      },
      () => live && setItems("error"),
    );
    return () => {
      live = false;
    };
  }, [recent]);

  if (items === undefined || items === "error") {
    return (
      <main className="narrow">
        <h1 className="page-title">Weekly mix</h1>
        <p className="muted" role={items === "error" ? "alert" : "status"}>
          {items === "error" ? "Couldn't download the questions. Check your connection and try again." : "Loading your mix…"}
        </p>
      </main>
    );
  }
  if (items.length === 0 || pos >= items.length) {
    const empty = items.length === 0;
    return (
      <main className="narrow">
        <h1 className="page-title">{empty ? "Weekly mix" : "Mix done"}</h1>
        <p className="muted">
          {empty
            ? "Your weekly mix uses questions from lessons you've finished in the last two weeks. Finish a lesson and come back."
            : `${right} of ${items.length} right. Anything you missed is waiting in Review. A new mix comes every week.`}
        </p>
        <a className="btn" href={href.home}>
          Back to home
        </a>
      </main>
    );
  }
  const it = items[pos];
  const title = findTopic(courseId, it.topicId)?.topic.title ?? "";
  return (
    <main className="narrow">
      <p className="back">
        Weekly mix: {pos + 1} of {items.length} ({title})
      </p>
      <CourseContext.Provider value={course.id}>
        <div key={it.q.id}>
          <AnyQuestion
            q={it.q}
            topicId={it.topicId}
            onDone={(c) => {
              setAnswered(true);
              if (c) setRight((r) => r + 1);
            }}
          />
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
          {answered ? "Next question" : "Answer to continue"}
        </button>
      </div>
    </main>
  );
}

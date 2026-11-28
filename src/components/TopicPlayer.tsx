import { WriteTask } from "./Write";
import { QUESTION_WORDS } from "../content/labels";
import { TalkTask } from "./Coach";
import { ListenDock, ListenPassage } from "./Listen";
import { KeyWords } from "./Words";
import { useEffect, useMemo, useRef, useState } from "react";
import type { TalkScreen, WriteScreen, ListenScreen, CheatSheetScreen, ExamFormat, HighlightScreen, McqQuestion, NotesScreen, SpeakScreen, Question, ReadScreen, SamplesScreen, Screen, Topic, WrittenQuestion } from "../content/schema";
import { findTopic, topicsOf, type ChapterMeta } from "../content";
import { completeTopic, courseProgress, load, saveTopicPosition } from "../lib/storage";
import { href, useCourseId } from "../lib/hooks";
import { findCourse } from "../courses/registry";
import { MathTex, RichText } from "./RichText";
import { ReportLink } from "./Report";
import { GoalBar } from "./Me";
import { useProgress } from "../lib/hooks";
import { today, XP } from "../lib/storage";
import { ExplainIt, Mcq, Written } from "./Questions";
import { CourseVisual } from "./CourseVisual";
import { AnyQuestion } from "./AnyQuestion";
import { CheatSheet } from "./CheatSheet";
import { AnotherWay } from "./AnotherWay";
import { Highlight, NotesView, ReadCard, Samples, TextDock } from "./Reading";
import { SpeakPractice } from "./Speech";

/**
 * A topic is shown as a growing conversation. Each screen is broken into
 * "beats" (one message, one question, one card). A beat appears, and the
 * learner taps Continue (or answers) to get the next one.
 */
type Beat =
  | { kind: "msg"; text: string; screen: number; alt?: boolean }
  | { kind: "heading"; text: string; screen: number }
  | { kind: "mcq"; q: McqQuestion; label?: string; screen: number }
  | { kind: "written"; q: WrittenQuestion; label?: string; screen: number }
  /** Other question kinds in an exam screen (English tap, correct-it and sort questions). */
  | { kind: "any"; q: Question; label?: string; screen: number }
  | { kind: "explain"; id: string; prompt: string; modelAnswer: string; screen: number }
  | { kind: "name"; term: string; statement: string; formula?: string; screen: number }
  | { kind: "visual"; visual: string; caption: string; screen: number }
  | { kind: "recap"; points: string[]; screen: number }
  | { kind: "worked-problem"; text: string; screen: number }
  | { kind: "worked-step"; text: string; n: number; screen: number }
  | { kind: "worked-answer"; text: string; screen: number }
  | { kind: "derivation"; title: string; steps: string[]; result?: string; screen: number }
  | { kind: "cheatsheet"; sheet: CheatSheetScreen; screen: number }
  | { kind: "notes"; s: NotesScreen; screen: number }
  | { kind: "speak"; s: SpeakScreen; screen: number }
  | { kind: "part"; title: string; intro?: string; screen: number }
  | { kind: "read"; s: ReadScreen; screen: number }
  | { kind: "listen"; s: ListenScreen; screen: number }
  | { kind: "write"; s: WriteScreen; screen: number }
  | { kind: "talk"; s: TalkScreen; screen: number }
  | { kind: "highlight"; s: HighlightScreen; screen: number }
  | { kind: "samples"; s: SamplesScreen; screen: number };

export const FORMAT_LABEL: Record<ExamFormat, string> = {
  "1-mark": "1 mark",
  "assertion-reason": "Assertion and reason",
  "short-answer": QUESTION_WORDS.short,
  challenge: "Challenge (JEE/NEET style)",
  mcq: "Multiple choice",
  structured: QUESTION_WORDS.structured,
  practical: QUESTION_WORDS.practical,
  tap: QUESTION_WORDS.tap,
  fix: QUESTION_WORDS.fix,
  sort: QUESTION_WORDS.sort,
  writing: "Writing",
};

function toBeats(screens: Screen[]): Beat[] {
  const beats: Beat[] = [];
  let text = "";
  // A written question whose source is "text" is checked for copying from the lesson's latest text.
  const withSource = <T extends Question>(q: T): T =>
    q.kind === "written" && q.source === "text" ? ({ ...q, source: text } as T) : q;
  screens.forEach((s, screen) => {
    const msgs = (list?: string[]) =>
      list?.forEach((text) => beats.push({ kind: "msg", text, screen }));
    switch (s.type) {
      case "notes":
        beats.push({ kind: "notes", s, screen });
        break;
      case "speak":
        beats.push({ kind: "speak", s, screen });
        break;
      case "part":
        beats.push({ kind: "part", title: s.title, intro: s.intro, screen });
        break;
      case "read":
        text = s.text;
        beats.push({ kind: "read", s, screen });
        break;
      case "listen":
        text = s.lines.join("\n");
        beats.push({ kind: "listen", s, screen });
        break;
      case "write":
        beats.push({ kind: "write", s, screen });
        break;
      case "talk":
        beats.push({ kind: "talk", s, screen });
        break;
      case "try": {
        msgs(s.messages);
        const q = withSource(s.question);
        beats.push(q.kind === "mcq" ? { kind: "mcq", q, label: s.label, screen } : q.kind === "written" ? { kind: "written", q, label: s.label, screen } : { kind: "any", q, label: s.label, screen });
        break;
      }
      case "highlight":
        beats.push({ kind: "highlight", s, screen });
        break;
      case "samples":
        beats.push({ kind: "samples", s, screen });
        break;
      case "hook":
      case "predict":
      case "trap":
        msgs(s.messages);
        beats.push({ kind: "mcq", q: s.question, screen });
        msgs(s.after);
        break;
      case "chat":
        msgs(s.messages);
        // "Explain it another way" goes under the last message of the explanation.
        if (s.messages.length) (beats[beats.length - 1] as { alt?: boolean }).alt = true;
        break;
      case "name-it":
        msgs(s.intro ? [s.intro] : []);
        beats.push({ kind: "name", term: s.term, statement: s.statement, formula: s.formula, screen });
        break;
      case "visual":
        beats.push({ kind: "visual", visual: s.visual, caption: s.caption, screen });
        break;
      case "worked":
        beats.push({ kind: "worked-problem", text: s.problem, screen });
        s.steps.forEach((text, n) => beats.push({ kind: "worked-step", text, n: n + 1, screen }));
        beats.push({ kind: "worked-answer", text: s.answer, screen });
        break;
      case "derivation":
        beats.push({ kind: "derivation", title: s.title, steps: s.steps, result: s.result, screen });
        break;
      case "explain-it":
        beats.push({ kind: "explain", id: s.id, prompt: s.prompt, modelAnswer: s.modelAnswer, screen });
        break;
      case "exam":
        beats.push({ kind: "heading", text: "Now try it the way the exam asks it.", screen });
        s.questions.forEach((q) =>
          q.kind === "mcq"
            ? beats.push({ kind: "mcq", q, label: FORMAT_LABEL[q.format], screen })
            : q.kind === "written"
              ? beats.push({ kind: "written", q: withSource(q), label: FORMAT_LABEL[q.format], screen })
              : beats.push({ kind: "any", q, label: FORMAT_LABEL[q.format], screen }),
        );
        break;
      case "recap":
        beats.push({ kind: "recap", points: s.points, screen });
        break;
      case "cheatsheet":
        beats.push({ kind: "cheatsheet", sheet: s, screen });
        break;
    }
  });
  return beats;
}

const needsAnswer = (b: Beat) => b.kind === "mcq" || b.kind === "written" || b.kind === "any" || b.kind === "explain" || b.kind === "highlight" || b.kind === "samples" || b.kind === "speak" || b.kind === "listen" || b.kind === "write" || b.kind === "talk";

export function TopicPlayer({ found }: { found: { topic: Topic; chapter: ChapterMeta } }) {
  const { topic, chapter } = found;
  const courseId = useCourseId();
  const beats = useMemo(() => toBeats(topic.screens), [topic]);

  const resumeScreen = courseProgress(load(), courseId).inProgress[topic.id] ?? 0;
  const startBeat = Math.max(0, beats.findIndex((b) => b.screen === resumeScreen));
  const [start, setStart] = useState(startBeat);
  const [current, setCurrent] = useState(startBeat);
  const [satisfied, setSatisfied] = useState<Set<number>>(new Set());
  const [finished, setFinished] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  const beat = beats[current];
  const canContinue = !needsAnswer(beat) || satisfied.has(current);
  const isLast = current === beats.length - 1;

  function next() {
    if (!canContinue) return;
    if (isLast) {
      completeTopic(courseId, topic.id);
      setFinished(true);
      return;
    }
    const n = current + 1;
    setCurrent(n);
    if (beats[n].screen !== beat.screen) saveTopicPosition(courseId, topic.id, beats[n].screen);
  }

  function restart() {
    saveTopicPosition(courseId, topic.id, 0);
    setStart(0);
    setCurrent(0);
    setSatisfied(new Set());
    setFinished(false);
  }

  useEffect(() => {
    if (current === start && !finished) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    endRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "end" });
  }, [current, finished, start]);

  useEffect(() => {
    saveTopicPosition(courseId, topic.id, beats[startBeat].screen);
    // Only on first open of this topic.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topic.id]);

  // Enter continues, unless she's typing.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement).tagName === "TEXTAREA";
      if (e.key === "Enter" && !typing && !(e.target as HTMLElement).closest("button")) next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const markDone = (i: number) => setSatisfied((s) => new Set(s).add(i));
  // Once the lesson's text has been shown and she has moved past it, keep it one tap away.
  const lastText = beats
    .slice(0, current)
    .filter((b): b is Extract<Beat, { kind: "read" | "listen" }> => b.kind === "read" || b.kind === "listen")
    .pop();
  const dock = lastText?.kind === "read" && !finished ? lastText.s : undefined;
  const listenDock = lastText?.kind === "listen" && !finished ? lastText.s : undefined;

  return (
    <main className="player">
      <header className="player-head">
        <a href={href.chapter(courseId, chapter.id)} className="back">
          {chapter.number} {chapter.title}
        </a>
        <h1>{topic.title}</h1>
        <ReportLink where={`the lesson "${topic.title}"`} detail={`Screen: ${Math.min(current + 1, beats.length)} of ${beats.length}`} />
        <div className="progress-track" aria-hidden="true">
          <div
            className="progress-fill"
            style={{ width: `${((finished ? beats.length : current) / beats.length) * 100}%` }}
          />
        </div>
      </header>

      {start > 0 && (
        <p className="resume-note">
          Picking up where you left off.{" "}
          <button className="btn-text" onClick={restart}>
            Start from the beginning
          </button>
        </p>
      )}

      {dock && <TextDock screen={dock} />}
      {listenDock && <ListenDock screen={listenDock} />}

      <div className="feed">
        {beats.slice(start, current + 1).map((b, k) => {
          const i = start + k;
          return (
            <div className="beat" key={i}>
              <BeatView beat={b} topicId={topic.id} onDone={() => markDone(i)} />
              {((b.kind === "msg" && b.alt) || b.kind === "name") && (
                <AnotherWay courseId={courseId} topicId={topic.id} screen={b.screen} current={i === current && !finished} />
              )}
            </div>
          );
        })}
      </div>

      {!finished ? (
        <div className="continue-bar">
          <button className="btn btn-big" onClick={next} disabled={!canContinue}>
            {isLast ? "Finish topic" : canContinue ? "Continue" : "Answer to continue"}
          </button>
        </div>
      ) : (
        <Finished topic={topic} onRestart={restart} />
      )}
      <div ref={endRef} />
    </main>
  );
}

function BeatView({ beat, topicId, onDone }: { beat: Beat; topicId: string; onDone: () => void }) {
  switch (beat.kind) {
    case "msg":
      return (
        <p className="msg">
          <RichText text={beat.text} />
        </p>
      );
    case "heading":
      return <h2 className="feed-heading">{beat.text}</h2>;
    case "mcq":
      return <Mcq q={beat.q} topicId={topicId} label={beat.label} hints={!!beat.label} onDone={onDone} />;
    case "written":
      return <Written q={beat.q} topicId={topicId} label={beat.label} hints onDone={onDone} />;
    case "any":
      return <AnyQuestion q={beat.q} topicId={topicId} label={beat.label} onDone={() => onDone()} />;
    case "explain":
      return <ExplainIt id={beat.id} prompt={beat.prompt} modelAnswer={beat.modelAnswer} onDone={onDone} />;
    case "name":
      return (
        <section className="name-card">
          <h2 className="name-term">{beat.term}</h2>
          <p>
            <RichText text={beat.statement} />
          </p>
          {beat.formula && <MathTex tex={beat.formula} block />}
        </section>
      );
    case "visual": {
      return (
        <figure className="visual-wrap">
          <CourseVisual name={beat.visual} />
          <figcaption>{beat.caption}</figcaption>
        </figure>
      );
    }
    case "worked-problem":
      return (
        <section className="worked worked-problem">
          <p className="worked-label">Worked example</p>
          <p>
            <RichText text={beat.text} />
          </p>
        </section>
      );
    case "worked-step":
      return (
        <p className="worked worked-step">
          <span className="worked-n" aria-label={`Step ${beat.n}`}>
            {beat.n}
          </span>
          <span>
            <RichText text={beat.text} />
          </span>
        </p>
      );
    case "worked-answer":
      return (
        <p className="worked worked-answer">
          <span className="worked-label">Answer</span> <RichText text={beat.text} />
        </p>
      );
    case "derivation":
      return (
        <details className="derivation">
          <summary>
            <span className="derivation-label">Show the derivation</span>
            <span className="derivation-title">
              <RichText text={beat.title} />
            </span>
          </summary>
          <ol>
            {beat.steps.map((st, i) => (
              <li key={i}>
                <RichText text={st} />
              </li>
            ))}
          </ol>
          {beat.result && <MathTex tex={beat.result} block />}
        </details>
      );
    case "cheatsheet":
      return <CheatSheet sheet={beat.sheet} />;
    case "notes":
      return <NotesView screen={beat.s} />;
    case "speak":
      return <SpeakPractice screen={beat.s} onDone={onDone} />;
    case "part":
      return (
        <header className="lesson-part">
          <p className="read-label">Part</p>
          <h2>{beat.title}</h2>
          {beat.intro && (
            <p>
              <RichText text={beat.intro} />
            </p>
          )}
        </header>
      );
    case "read":
      return <ReadCard screen={beat.s} />;
    case "listen":
      return <ListenPassage screen={beat.s} onDone={onDone} />;
    case "write":
      return <WriteTask screen={beat.s} onDone={onDone} />;
    case "talk":
      return <TalkTask screen={beat.s} onDone={onDone} />;
    case "highlight":
      return <Highlight screen={beat.s} onDone={onDone} />;
    case "samples":
      return <Samples screen={beat.s} onDone={onDone} />;
    case "recap":
      return (
        <section className="recap">
          <h2>Worth remembering</h2>
          <ul>
            {beat.points.map((p, i) => (
              <li key={i}>
                <RichText text={p} />
              </li>
            ))}
          </ul>
        </section>
      );
  }
}

function Finished({ topic, onRestart }: { topic: Topic; onRestart: () => void }) {
  const courseId = useCourseId();
  const all = topicsOf(courseId);
  const nextTopic = all[all.findIndex((t) => t.id === topic.id) + 1];
  const chapter = findTopic(courseId, topic.id)?.chapter;
  // Last topic of a chapter: the chapter's practice questions come next, like end-of-chapter exercises.
  const endOfChapter = !!chapter && chapter.topics[chapter.topics.length - 1]?.id === topic.id && chapter.practice > 0;
  const hasNotes = findCourse(courseId)?.hasNotes;
  return (
    <section className="finished">
      <h2>Lesson done.</h2>
      <FinishXp topicId={topic.id} />
      <p className="muted">
        Anything you missed will come back in Review in a day or so.
        {hasNotes && (
          <>
            {" "}The cheat sheet stays in <a href={href.notes(courseId, topic.id)}>Notes</a> for
            revision.
          </>
        )}
      </p>
      {endOfChapter && (
        <p className="muted">
          That was the last topic of {chapter.title}. Try its practice questions to check the whole chapter.
        </p>
      )}
      <KeyWords topicId={topic.id} />
      <div className="row">
        {endOfChapter && (
          <a className="btn btn-big" href={href.practice(courseId, chapter.id)}>
            Practice questions
          </a>
        )}
        {nextTopic ? (
          <a className={endOfChapter ? "btn-text" : "btn btn-big"} href={href.topic(courseId, nextTopic.id)}>
            Next: {nextTopic.title}
          </a>
        ) : (
          <a className="btn btn-big" href={href.course(courseId)}>
            Back to the course
          </a>
        )}
        <button className="btn-text" onClick={onRestart}>
          Go through it again
        </button>
      </div>
    </section>
  );
}

/** XP for the lesson and today's goal, under "Lesson done". */
function FinishXp({ topicId }: { topicId: string }) {
  const p = useProgress();
  const courseId = useCourseId();
  const firstTime = p.courses[courseId]?.completed[topicId] === today();
  return (
    <div className="finish-xp">
      {firstTime && <p className="finish-xp-gain">+{XP.lesson} XP for this lesson</p>}
      <GoalBar p={p} compact />
    </div>
  );
}

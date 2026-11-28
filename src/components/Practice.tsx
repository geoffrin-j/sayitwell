import { useEffect, useRef, useState } from "react";
import { QUESTION_WORDS } from "../content/labels";
import type { CategoryForm, PracticeCase, PracticeItem, PracticeLevel } from "../content/schema";
import { loadTopic, type ChapterMeta } from "../content";
import type { Course } from "../courses/registry";
import { CourseContext, useProgress } from "../lib/hooks";
import { courseProgress } from "../lib/storage";
import { AnyQuestion } from "./AnyQuestion";
import { CarryScope } from "./Calc";
import { RichText } from "./RichText";
import { QuestionFigure } from "./QuestionFigure";
import { labelClass } from "../lib/labels";

interface Item {
  q: PracticeItem;
  topicId: string;
  topicTitle: string;
}

export const LEVELS: PracticeLevel[] = ["easy", "average", "difficult"];
export const LEVEL_LABEL: Record<PracticeLevel, string> = { easy: "Easy", average: "Average", difficult: "Difficult" };
/** The course's name for a difficulty level (Cambridge courses say "Medium" for "average"). */
export function levelLabel(course: Course, l: PracticeLevel): string {
  return course.levelNames?.[LEVELS.indexOf(l)] ?? LEVEL_LABEL[l];
}

/**
 * The board paper's question forms, in paper order. NCERT: mcq, ar, "2", "3", case, "5".
 * Cambridge: mcq, definition, short, calculation, descriptive, practical, structured.
 */
export type Form = "mcq" | "ar" | "case" | "structured" | "full" | CategoryForm | `${number}`;
export function formOf(q: PracticeItem): Form {
  if (q.kind === "case") return q.form ?? "case";
  if (q.form === "assertion-reason") return "ar";
  if (q.form) return q.form;
  if (q.marks === 1) return "mcq";
  return `${q.marks}`;
}
const marksLabel = (m: number) => `${m} ${m === 1 ? "mark" : "marks"}`;
const CATEGORY_LABEL: Record<string, string> = {
  definition: "Definition",
  short: QUESTION_WORDS.short,
  calculation: "Calculation",
  descriptive: "Descriptive",
  practical: QUESTION_WORDS.practical,
  diagram: "Graphs & diagrams",
  table: "Tables & tick boxes",
  trace: "Trace & truth tables",
  code: "Writing algorithms",
  tap: QUESTION_WORDS.tap,
  fix: QUESTION_WORDS.fix,
  writing: QUESTION_WORDS.writing,
  structured: QUESTION_WORDS.structured,
  full: "Full exam question",
};
export function formLabel(f: Form, marks: number): string {
  if (f === "mcq") return "1 mark · MCQ";
  if (f === "ar") return "1 mark · Assertion–reason";
  if (f === "case") return `${marksLabel(marks)} · Case study`;
  if (CATEGORY_LABEL[f]) return `${marksLabel(marks)} · ${CATEGORY_LABEL[f]}`;
  return marksLabel(marks);
}
const FILTER_LABEL: Record<string, string> = {
  mcq: "MCQ",
  ar: "Assertion–reason",
  case: "Case study",
  definition: "Definition",
  short: QUESTION_WORDS.short,
  calculation: "Calculation",
  descriptive: "Descriptive",
  practical: "Practical",
  diagram: "Graphs & diagrams",
  table: "Tables",
  trace: "Trace tables",
  code: "Algorithms",
  tap: QUESTION_WORDS.tap,
  fix: QUESTION_WORDS.fix,
  writing: "Writing",
  structured: "Structured",
  full: "Full exam questions",
};
const FORM_ORDER: Record<string, number> = {
  mcq: 0,
  ar: 0.5,
  definition: 1,
  short: 1.5,
  calculation: 2,
  descriptive: 3,
  practical: 3.5,
  diagram: 3.7,
  table: 3.8,
  trace: 3.85,
  code: 3.9,
  tap: 0.2,
  fix: 0.4,
  writing: 5,
  case: 4,
  structured: 6,
  full: 7,
};
const formOrder = (f: Form) => FORM_ORDER[f] ?? Number(f);
/** A section name for a form, e.g. "MCQ", "Calculation" or "2 marks" (used in test results). */
export const formName = (f: Form) => FILTER_LABEL[f] ?? marksLabel(Number(f));
/** Letters for the parts of a structured question: (a), (b), … */
export const partLabel = (q: PracticeCase, i: number) => q.labels?.[i] ?? (q.form ? `(${String.fromCharCode(97 + i)})` : `Part ${i + 1}`);

/**
 * The chapter's practice bank, shown at the end of the chapter page like a textbook's exercises:
 * board-paper forms at three difficulty levels. `focus` scrolls to it (from #/…/practice links).
 */
export function PracticeSection({ course, chapter, focus }: { course: Course; chapter: ChapterMeta; focus?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const [items, setItems] = useState<Item[] | "error" | undefined>();
  const [form, setForm] = useState<Form | "all">("all");
  const [level, setLevel] = useState<PracticeLevel | "all">("all");
  const [coreOnly, setCoreOnly] = useState(false);
  const cp = courseProgress(useProgress(), course.id);

  useEffect(() => {
    let live = true;
    Promise.all(chapter.topics.map((t) => loadTopic(course.id, t.id))).then(
      (topics) => {
        const all = topics.flatMap((t) => (t.practice ?? []).map((q) => ({ q, topicId: t.id, topicTitle: t.title })));
        all.sort((a, b) => formOrder(formOf(a.q)) - formOrder(formOf(b.q)) || LEVELS.indexOf(a.q.level) - LEVELS.indexOf(b.q.level));
        if (live) setItems(all);
      },
      () => live && setItems("error"),
    );
    return () => {
      live = false;
    };
  }, [course.id, chapter]);

  useEffect(() => {
    if (focus && items !== undefined) ref.current?.scrollIntoView({ block: "start" });
  }, [focus, items === undefined]);

  const heading = (
    <>
      <p className="chip">End of chapter</p>
      <h2 id="practice-h" className="section-title">
        Practice questions
      </h2>
    </>
  );

  if (items === undefined || items === "error") {
    return (
      <section className="chapter-practice" id="practice" ref={ref} aria-labelledby="practice-h">
        {heading}
        {items === "error" ? (
          <p className="muted" role="alert">Couldn't download the questions. Check your connection and try again.</p>
        ) : (
          <p className="muted" role="status">Loading the questions…</p>
        )}
      </section>
    );
  }

  const forms = [...new Set(items.map((it) => formOf(it.q)))].sort((a, b) => formOrder(a) - formOrder(b));
  const hasTiers = items.some((it) => it.q.extended);
  const shown = items.filter(
    (it) => (form === "all" || formOf(it.q) === form) && (level === "all" || it.q.level === level) && !(coreOnly && it.q.extended),
  );
  const resultOf = (q: PracticeItem): 0 | 1 | undefined => {
    if (q.kind !== "case") return cp.answers?.[q.id]?.last;
    const r = q.parts.map((p) => cp.answers?.[p.id]?.last);
    return r.some((x) => x === undefined) ? undefined : r.every((x) => x === 1) ? 1 : 0;
  };
  const done = items.filter((it) => resultOf(it.q) !== undefined).length;

  return (
    <section className="chapter-practice" id="practice" ref={ref} aria-labelledby="practice-h">
      {heading}
      <p className="muted">
        {items.length} questions, from easy to difficult. {done} of {items.length} tried.
        Wrong answers, or right ones after a hint, come back in Review.
      </p>
      <div className="practice-filters">
        <div className="seg" role="group" aria-label="Question form">
          <button aria-pressed={form === "all"} onClick={() => setForm("all")}>
            All
          </button>
          {forms.map((f) => (
            <button key={f} aria-pressed={form === f} onClick={() => setForm(f)}>
              {FILTER_LABEL[f] ?? marksLabel(Number(f))}
            </button>
          ))}
        </div>
        <div className="seg" role="group" aria-label="Difficulty">
          <button aria-pressed={level === "all"} onClick={() => setLevel("all")}>
            Any level
          </button>
          {LEVELS.map((l) => (
            <button key={l} aria-pressed={level === l} onClick={() => setLevel(l)}>
              {levelLabel(course, l)}
            </button>
          ))}
        </div>
        {hasTiers && (
          <div className="seg" role="group" aria-label="Syllabus tier">
            <button aria-pressed={!coreOnly} onClick={() => setCoreOnly(false)}>
              Core + Extended
            </button>
            <button aria-pressed={coreOnly} onClick={() => setCoreOnly(true)}>
              Core only
            </button>
          </div>
        )}
      </div>
      <CourseContext.Provider value={course.id}>
        <ol className="practice-list">
          {shown.map((it) => (
            <PracticeRow key={it.q.id} item={it} course={course} result={resultOf(it.q)} />
          ))}
        </ol>
      </CourseContext.Provider>
      {shown.length === 0 && <p className="muted">No questions match. Try another filter.</p>}
    </section>
  );
}

function PracticeRow({ item, course, result }: { item: Item; course: Course; result?: 0 | 1 }) {
  const [open, setOpen] = useState(false);
  const [round, setRound] = useState(0);
  const [answered, setAnswered] = useState(0);
  const { q } = item;
  const label = `${formLabel(formOf(q), q.marks)} · ${levelLabel(course, q.level)}${q.extended ? " · Extended" : ""}`;
  const needed = q.kind === "case" ? q.parts.length : 1;
  const onDone = () => setAnswered((n) => n + 1);
  return (
    <li className={`practice-item${open ? " is-open" : ""}`}>
      {!open ? (
        <button className="practice-head" onClick={() => setOpen(true)} aria-expanded="false">
          <span className="practice-meta">
            {label} · {item.topicTitle}
          </span>
          <span className="practice-preview">
            <RichText text={q.kind === "case" ? q.passage : q.question} />
          </span>
          <span className={`practice-status${result === 1 ? " is-right" : result === 0 ? " is-wrong" : ""}`}>
            {result === 1 ? "Got it" : result === 0 ? "Try again" : "Not tried"}
          </span>
        </button>
      ) : (
        <div className="practice-body">
          <p className="practice-meta">{item.topicTitle}</p>
          <div key={round}>
            {q.kind === "case" ? (
              <div className="question">
                <p className={labelClass(label)}>{label}</p>
                <div className="case-passage">
                  <RichText text={q.passage} />
                </div>
                {q.figure && <QuestionFigure figure={q.figure} />}
                <CarryScope>
                <div className="case-parts">
                  {q.parts.map((p, i) =>
                    <AnyQuestion
                      key={p.id}
                      q={p}
                      topicId={item.topicId}
                      label={partLabel(q, i)}
                      hints={p.kind === "written"}
                      rows={p.kind !== "mcq" && (p.marks ?? 1) >= 3 ? 6 : 3}
                      onDone={onDone}
                    />
                  )}
                </div>
                </CarryScope>
              </div>
            ) : (
              <AnyQuestion
                q={q}
                topicId={item.topicId}
                label={label}
                hints={q.kind === "mcq" || q.kind === "written"}
                rows={q.marks >= 3 ? 7 : 3}
                onDone={onDone}
              />
            )}
          </div>
          <div className="row">
            {answered >= needed && (
              <button
                className="btn-text"
                onClick={() => {
                  setAnswered(0);
                  setRound((r) => r + 1);
                }}
              >
                Try it again
              </button>
            )}
            <button className="btn-text" onClick={() => setOpen(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </li>
  );
}

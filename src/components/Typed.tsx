import { useId, useState } from "react";
import type { GridQuestion, OrderQuestion, TapQuestion, TraceQuestion, TypedQuestion } from "../content/schema";
import { useCourseId } from "../lib/hooks";
import { recordAnswer, recordWritten } from "../lib/storage";
import { markGrid, markOrder, markTap, markTrace, markTyped, orderParts, orderTiles, tapMarks, tapTokens, traceMarks, type GridResult, type TapResult, type TraceResult, type TypedResult } from "../lib/typed";
import { useExam } from "../lib/exam";
import { RichText } from "./RichText";
import { QuestionFigure } from "./QuestionFigure";
import { labelClass, showsMarks } from "../lib/labels";

interface Props<Q> {
  q: Q;
  topicId: string;
  label?: string;
  onDone: (correct?: boolean) => void;
}

function Context({ text }: { text?: string }) {
  if (!text) return null;
  return (
    <details className="case-context">
      <summary>Read the question's set-up</summary>
      <p>
        <RichText text={text} />
      </p>
    </details>
  );
}

/* ---------------- Typed answers (binary, hex, denary, words) ---------------- */

const HINT: Record<string, string> = { binary: "0s and 1s", hex: "0–9, A–F", denary: "a whole number", text: "", sentence: "", config: "e.g. 2,8,1", logic: "e.g. (A AND B) OR NOT C" };

export function Typed({ q, topicId, label, onDone }: Props<TypedQuestion>) {
  const courseId = useCourseId();
  const id = useId();
  const [values, setValues] = useState<string[]>(q.fields.map(() => ""));
  const [result, setResult] = useState<TypedResult | "gave-up" | null>(null);
  const done = result !== null;

  const finish = (r: TypedResult | "gave-up") => {
    setResult(r);
    const share = r === "gave-up" ? 0 : r.got / r.max;
    // Tests read the share of marks, as for written answers.
    recordWritten(courseId, q.id, share);
    recordAnswer(courseId, q.id, topicId, r !== "gave-up" && r.correct);
    onDone(r !== "gave-up" && r.correct);
  };
  const check = () => finish(markTyped(q, values));
  const exam = useExam(q.id, () => (values.some((v) => v.trim()) ? check() : finish("gave-up")), done);

  return (
    <div className="question typed-q">
      {label && <p className={labelClass(label)}>{label}</p>}
      <Context text={q.context} />
      <p className="question-text">
        <RichText text={q.question} />
        {q.marks !== undefined && !showsMarks(q.question, q.marks) && <span className="question-marks"> [{q.marks}]</span>}
      </p>
      {q.figure && <QuestionFigure figure={q.figure} />}
      <div className="typed-fields">
        {q.fields.map((f, i) => {
          const r = result && result !== "gave-up" ? result.fields[i] : undefined;
          return (
            <div key={i} className={`typed-field${r ? (r.ok ? " is-ok" : " is-bad") : ""}`}>
              <label htmlFor={`${id}-${i}`}>
                {f.label ?? "Answer"}
                {HINT[f.format] && <span className="typed-hint"> ({f.bits ? `${f.bits} bits` : HINT[f.format]})</span>}
              </label>
              <input
                id={`${id}-${i}`}
                className={`typed-input is-${f.format}`}
                autoCorrect="off"
                inputMode={f.format === "binary" ? "numeric" : f.format === "denary" ? "decimal" : "text"}
                autoComplete="off"
                autoCapitalize={f.format === "hex" ? "characters" : "off"}
                spellCheck={false}
                value={values[i]}
                disabled={done}
                onChange={(e) => setValues((v) => v.map((x, k) => (k === i ? e.target.value : x)))}
                onKeyDown={(e) => e.key === "Enter" && !done && !exam && check()}
              />
              {r && !r.ok && <p className="typed-note">{r.note}</p>}
              {done && (result === "gave-up" || (r && !r.ok)) && (
                <p className="typed-answer">
                  Answer: <strong>{f.answers[0]}</strong>
                </p>
              )}
            </div>
          );
        })}
      </div>
      {!done && !exam && (
        <div className="row">
          <button className="btn" disabled={values.every((v) => !v.trim())} onClick={check}>
            Check
          </button>
          <button className="btn-text" onClick={() => finish("gave-up")}>
            I don't know, show me
          </button>
        </div>
      )}
      {done && (
        <div className="numeric-result" role="status">
          {result !== "gave-up" && (
            <p className={`numeric-verdict ${result.correct ? "is-ok" : "is-bad"}`}>
              {result.got} / {result.max} {result.max === 1 ? "mark" : "marks"}
            </p>
          )}
          <p className="numeric-model">
            <RichText text={q.explanation} />
          </p>
        </div>
      )}
    </div>
  );
}

/* ---------------- Tick-box tables ---------------- */

export function Grid({ q, topicId, label, onDone }: Props<GridQuestion>) {
  const courseId = useCourseId();
  const name = useId();
  const [ticks, setTicks] = useState<number[][]>(q.rows.map(() => []));
  const [result, setResult] = useState<GridResult | "gave-up" | null>(null);
  const done = result !== null;

  const finish = (r: GridResult | "gave-up") => {
    setResult(r);
    recordWritten(courseId, q.id, r === "gave-up" ? 0 : r.got / r.max);
    recordAnswer(courseId, q.id, topicId, r !== "gave-up" && r.correct);
    onDone(r !== "gave-up" && r.correct);
  };
  const check = () => finish(markGrid(q, ticks));
  const exam = useExam(q.id, () => (ticks.some((t) => t.length) ? check() : finish("gave-up")), done);

  const toggle = (row: number, col: number) =>
    setTicks((t) =>
      t.map((cur, i) => (i !== row ? cur : q.multi ? (cur.includes(col) ? cur.filter((c) => c !== col) : [...cur, col]) : [col])),
    );
  const marks = q.marks ?? q.rows.length;

  return (
    <div className="question grid-q">
      {label && <p className={labelClass(label)}>{label}</p>}
      <Context text={q.context} />
      <p className="question-text">
        <RichText text={q.question} />
        {!showsMarks(q.question, marks) && <span className="question-marks"> [{marks}]</span>}
      </p>
      {q.figure && <QuestionFigure figure={q.figure} />}
      <div className="grid-wrap">
        <table className="grid-table">
          <thead>
            <tr>
              <th scope="col">
                <span className="sr-only">Statement</span>
              </th>
              {q.columns.map((c) => (
                <th key={c} scope="col">
                  <RichText text={c} />
                </th>
              ))}
              {done && result !== "gave-up" && (
                <th scope="col">
                  <span className="sr-only">Mark</span>
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {q.rows.map((r, i) => (
              <tr key={i} className={done ? (result !== "gave-up" && result.rows[i] ? "is-ok" : "is-bad") : undefined}>
                <th scope="row">
                  <RichText text={r.label} />
                </th>
                {q.columns.map((c, k) => {
                  const mine = ticks[i].includes(k);
                  const right = r.answer.includes(k);
                  return (
                    <td key={k} className={done && right ? "is-answer" : undefined}>
                      <input
                        type={q.multi ? "checkbox" : "radio"}
                        name={`${name}-${i}`}
                        aria-label={`${r.label.replace(/[*$]/g, "")}: ${c}`}
                        checked={mine}
                        disabled={done}
                        onChange={() => toggle(i, k)}
                      />
                      {done && right && <span className="grid-tick" aria-hidden="true">✓</span>}
                    </td>
                  );
                })}
                {done && result !== "gave-up" && <td className="grid-mark">{result.rows[i] ? "✓" : "✗"}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {q.multi && !done && <p className="plot-step">Tick every box that applies in each row.</p>}
      {!done && !exam && (
        <div className="row">
          <button className="btn" disabled={ticks.every((t) => !t.length)} onClick={check}>
            Check
          </button>
          <button className="btn-text" onClick={() => finish("gave-up")}>
            I don't know, show me
          </button>
        </div>
      )}
      {done && (
        <div className="numeric-result" role="status">
          {result !== "gave-up" && (
            <p className={`numeric-verdict ${result.correct ? "is-ok" : "is-bad"}`}>
              {result.got} / {result.max} {result.max === 1 ? "mark" : "marks"}
              {result.max !== q.rows.length && ` (${result.rows.filter(Boolean).length} of ${q.rows.length} rows right)`}
            </p>
          )}
          <p className="numeric-model">
            <RichText text={q.explanation} />
          </p>
        </div>
      )}
    </div>
  );
}

/* ---------------- Trace tables, truth tables, query results ---------------- */

export function Trace({ q, topicId, label, onDone }: Props<TraceQuestion>) {
  const courseId = useCourseId();
  const [values, setValues] = useState<string[][]>(q.rows.map((r) => r.map(() => "")));
  const [result, setResult] = useState<TraceResult | "gave-up" | null>(null);
  const done = result !== null;
  const filled = values.some((r) => r.some((v) => v.trim()));

  const finish = (r: TraceResult | "gave-up") => {
    setResult(r);
    recordWritten(courseId, q.id, r === "gave-up" ? 0 : r.got / r.max);
    recordAnswer(courseId, q.id, topicId, r !== "gave-up" && r.correct);
    onDone(r !== "gave-up" && r.correct);
  };
  const check = () => finish(markTrace(q, values));
  const exam = useExam(q.id, () => (filled ? check() : finish("gave-up")), done);
  const marks = traceMarks(q);
  const set = (i: number, c: number, v: string) => setValues((t) => t.map((r, k) => (k !== i ? r : r.map((x, j) => (j === c ? v : x)))));
  const res = result && result !== "gave-up" ? result : null;

  return (
    <div className="question trace-q">
      {label && <p className={labelClass(label)}>{label}</p>}
      <Context text={q.context} />
      <p className="question-text">
        <RichText text={q.question} />
        {!showsMarks(q.question, marks) && <span className="question-marks"> [{marks}]</span>}
      </p>
      {q.figure && <QuestionFigure figure={q.figure} />}
      <div className="grid-wrap">
        <table className="trace-table">
          <thead>
            <tr>
              {q.columns.map((c, k) => (
                <th key={k} scope="col" className={res && res.columns[k] !== undefined ? (res.columns[k] ? "is-ok" : "is-bad") : undefined}>
                  <RichText text={c} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {q.rows.map((r, i) => (
              <tr key={i}>
                {r.map((given, c) =>
                  given !== null ? (
                    <td key={c} className="is-given">
                      {given}
                    </td>
                  ) : (
                    <td key={c} className={res ? (res.cells[i][c] ? "is-ok" : "is-bad") : undefined}>
                      <input
                        className="trace-input"
                        aria-label={`${q.columns[c].replace(/[*$`]/g, "")}, row ${i + 1}`}
                        autoComplete="off"
                        autoCapitalize="off"
                        autoCorrect="off"
                        spellCheck={false}
                        value={values[i][c]}
                        disabled={done}
                        onChange={(e) => set(i, c, e.target.value)}
                      />
                      {done && (result === "gave-up" || !res?.cells[i][c]) && q.answer[i][c] !== "" && <span className="trace-answer">{q.answer[i][c]}</span>}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!done && (
        <p className="plot-step">
          {(q.markBy ?? "column") === "column"
            ? "Write a value only when it changes; leave the other cells blank."
            : "Fill in every empty cell."}
        </p>
      )}
      {!done && !exam && (
        <div className="row">
          <button className="btn" disabled={!filled} onClick={check}>
            Check
          </button>
          <button className="btn-text" onClick={() => finish("gave-up")}>
            I don't know, show me
          </button>
        </div>
      )}
      {done && (
        <div className="numeric-result" role="status">
          {res && (
            <p className={`numeric-verdict ${res.correct ? "is-ok" : "is-bad"}`}>
              {res.got} / {res.max} {res.max === 1 ? "mark" : "marks"}
              {(q.markBy ?? "column") === "column"
                ? ` (${res.columns.filter(Boolean).length} of ${res.columns.filter((x) => x !== undefined).length} columns right)`
                : ` (${res.cells.flat().filter(Boolean).length} of ${res.cells.flat().filter((x) => x !== undefined).length} cells right)`}
            </p>
          )}
          <p className="numeric-model">
            <RichText text={q.explanation} />
          </p>
        </div>
      )}
    </div>
  );
}

/* ---------------- Tap the word(s) (English) ---------------- */

export function Tap({ q, topicId, label, onDone }: Props<TapQuestion>) {
  const courseId = useCourseId();
  const tokens = tapTokens(q.text);
  const [picked, setPicked] = useState<number[]>([]);
  const [result, setResult] = useState<TapResult | "gave-up" | null>(null);
  const done = result !== null;

  const finish = (r: TapResult | "gave-up") => {
    setResult(r);
    recordWritten(courseId, q.id, r === "gave-up" ? 0 : r.got / r.max);
    recordAnswer(courseId, q.id, topicId, r !== "gave-up" && r.correct);
    onDone(r !== "gave-up" && r.correct);
  };
  const check = () => finish(markTap(q, picked));
  const exam = useExam(q.id, () => (picked.length ? check() : finish("gave-up")), done);
  const toggle = (i: number) => setPicked((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]));
  const marks = tapMarks(q);

  // Paragraphs, each a run of tokens.
  const paras: number[][] = [[]];
  tokens.forEach((t, i) => (t.br ? paras.push([]) : paras[paras.length - 1].push(i)));

  return (
    <div className="question tap-q">
      {label && <p className={labelClass(label)}>{label}</p>}
      <Context text={q.context} />
      <p className="question-text">
        <RichText text={q.question} />
        {!showsMarks(q.question, marks) && <span className="question-marks"> [{marks}]</span>}
      </p>
      <div className="tap-text">
        {paras.map((ids, k) => (
          <p key={k}>
            {ids.map((i) => {
              const t = tokens[i];
              if (!t.word) return <span key={i}>{t.text}</span>;
              const mine = picked.includes(i);
              const cls = done
                ? t.target
                  ? mine
                    ? " is-found"
                    : " is-missed"
                  : mine
                    ? " is-wrong"
                    : ""
                : mine
                  ? " is-picked"
                  : "";
              return (
                <button
                  key={i}
                  type="button"
                  className={`tap-word${/[A-Za-z0-9À-ÿ]/.test(t.text) ? "" : " is-punct"}${cls}`}
                  aria-pressed={mine}
                  aria-label={/[A-Za-z0-9À-ÿ]/.test(t.text) ? undefined : `punctuation mark ${t.text}`}
                  disabled={done}
                  onClick={() => toggle(i)}
                >
                  {t.text}
                </button>
              );
            })}
          </p>
        ))}
      </div>
      {!done && !exam && (
        <div className="row">
          <button className="btn" disabled={!picked.length} onClick={check}>
            Check
          </button>
          <button className="btn-text" onClick={() => finish("gave-up")}>
            I don't know, show me
          </button>
        </div>
      )}
      {done && (
        <div className="numeric-result" role="status">
          {result !== "gave-up" && (
            <p className={`numeric-verdict ${result.correct ? "is-ok" : "is-bad"}`}>
              {result.got} / {result.max} {result.max === 1 ? "mark" : "marks"}
              {!result.correct &&
                ` (found ${result.hits} of ${result.targets}${result.wrong ? `, ${result.wrong} wrong ${result.wrong === 1 ? "tap" : "taps"}` : ""})`}
            </p>
          )}
          <p className="tap-key">
            <span className="tap-word is-found">found</span> <span className="tap-word is-missed">missed</span>{" "}
            <span className="tap-word is-wrong">not an answer</span>
          </p>
          <p className="numeric-model">
            <RichText text={q.explanation} />
          </p>
        </div>
      )}
    </div>
  );
}

/* ---------------- Put the words in order (English) ---------------- */

export function Order({ q, topicId, label, onDone }: Props<OrderQuestion>) {
  const courseId = useCourseId();
  const tiles = orderTiles(q);
  const { end } = orderParts(q.answers[0]);
  /** Tile indexes in the order the learner placed them. */
  const [placed, setPlaced] = useState<number[]>([]);
  const [result, setResult] = useState<boolean | "gave-up" | null>(null);
  const done = result !== null;
  const marks = q.marks ?? 1;

  const finish = (r: boolean | "gave-up") => {
    setResult(r);
    recordAnswer(courseId, q.id, topicId, r === true);
    onDone(r === true);
  };
  const full = placed.length === tiles.length;
  const check = () => finish(markOrder(q, placed.map((i) => tiles[i])));
  const exam = useExam(q.id, () => (full ? check() : finish("gave-up")), done);

  return (
    <div className="question order-q">
      {label && <p className={labelClass(label)}>{label}</p>}
      <Context text={q.context} />
      <p className="question-text">
        <RichText text={q.question} />
        {!showsMarks(q.question, marks) && <span className="question-marks"> [{marks}]</span>}
      </p>
      <div className={`order-line${done ? (result === true ? " is-right" : " is-wrong") : ""}`} aria-live="polite">
        {placed.length === 0 && !done && <span className="order-placeholder">Tap the words below in order.</span>}
        {placed.map((i, k) => (
          <button
            key={i}
            type="button"
            className="order-tile is-placed"
            disabled={done}
            aria-label={`${tiles[i]}, word ${k + 1}. Tap to take it back.`}
            onClick={() => setPlaced((p) => p.filter((x) => x !== i))}
          >
            {tiles[i]}
          </button>
        ))}
        {placed.length > 0 && end && <span className="order-end">{end}</span>}
      </div>
      {!done && (
        <div className="order-bank" aria-label="Words to use">
          {tiles.map((w, i) => (
            <button
              key={i}
              type="button"
              className="order-tile"
              disabled={placed.includes(i)}
              aria-hidden={placed.includes(i) || undefined}
              onClick={() => setPlaced((p) => [...p, i])}
            >
              {w}
            </button>
          ))}
        </div>
      )}
      {!done && !exam && (
        <div className="row">
          <button className="btn" disabled={!full} onClick={check}>
            Check
          </button>
          {placed.length > 0 && (
            <button className="btn-text" onClick={() => setPlaced([])}>
              Start again
            </button>
          )}
          <button className="btn-text" onClick={() => finish("gave-up")}>
            I don't know, show me
          </button>
        </div>
      )}
      {done && (
        <div className="numeric-result" role="status">
          <p className={`numeric-verdict ${result === true ? "is-ok" : "is-bad"}`}>
            {result === true ? `${marks} / ${marks} ${marks === 1 ? "mark" : "marks"}` : result === "gave-up" ? "Here's the answer" : "Not quite"}
          </p>
          {result !== true && (
            <p className="order-model">
              <strong>{q.answers[0]}</strong>
            </p>
          )}
          <p className="numeric-model">
            <RichText text={q.explanation} />
          </p>
        </div>
      )}
    </div>
  );
}

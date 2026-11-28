import { createContext, useContext, useId, useState, type ReactNode } from "react";
import type { CalcAnswer, CalcScheme, WrittenQuestion } from "../content/schema";
import { useCourseId } from "../lib/hooks";
import { recordAnswer, recordWritten } from "../lib/storage";
import { firstValue, markCalc, type CalcInput, type CalcResult } from "../lib/calc";
import { keyPoints } from "../lib/keyPoints";
import { RichText } from "./RichText";
import { QuestionFigure } from "./QuestionFigure";
import { HintLadder } from "./Questions";
import { useExam, useExamReport } from "../lib/exam";
import { labelClass } from "../lib/labels";

/**
 * Her answers to the earlier parts of the structured question on screen, by part id, so later
 * parts can carry an error forward. Provided by the components that show a whole question.
 */
export const CarryContext = createContext<Record<string, number> | null>(null);

/** Wraps a whole structured question so its parts can carry errors forward. */
export function CarryScope({ children }: { children: ReactNode }) {
  const [store] = useState<Record<string, number>>(() => ({}));
  return <CarryContext.Provider value={store}>{children}</CarryContext.Provider>;
}

const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
/** 1224.49 → "1220"; 4.6e6 → "4.6 × 10⁶"; 0.0005 → "5.0 × 10⁻⁴". */
export function showValue(v: number): string {
  const a = Math.abs(v);
  if (a !== 0 && (a >= 1e6 || a < 1e-3)) {
    const e = Math.floor(Math.log10(a));
    const m = Number((v / 10 ** e).toPrecision(3));
    const exp = String(e).replace("-", "⁻").replace(/\d/g, (d) => SUP[Number(d)]);
    return `${m} × 10${exp}`;
  }
  let t = String(Number(v.toPrecision(3)));
  // At least 2 significant figures, as an answer should be written: 3.0, not 3.
  if (t.replace(/^[-0.]+/, "").replace(".", "").length < 2 && a < 10) t = v.toPrecision(2);
  return Math.abs(Number(t)) >= 10000 ? Number(t).toLocaleString("en-GB").replace(/,/g, " ") : t;
}

function answerText(a: CalcAnswer): string {
  if ("choices" in a) return `${a.label}${a.label.endsWith("?") ? "" : ":"} ${a.choices[a.correct]}`;
  return `${a.label} = ${showValue(a.value)}${a.unit ? (a.unit === "%" || a.unit === "°" ? a.unit : ` ${a.unit}`) : ""}`;
}

/** The mark-scheme lines in order: each answer's method marks (C1), then its answer mark (A1 / B1). */
function schemeLines(s: CalcScheme, r: CalcResult) {
  const lines: { code: string; text: string; ok: boolean; notes: string[] }[] = [];
  s.answers.forEach((a, i) => {
    (s.method ?? []).forEach((m, j) => {
      if ((m.for ?? 0) === i) lines.push({ code: "C1", text: m.text, ok: r.steps[j], notes: [] });
    });
    lines.push({ code: "choices" in a ? "B1" : "A1", text: answerText(a), ok: r.answers[i].ok, notes: r.answers[i].notes });
  });
  return lines;
}

export function Calc({
  q,
  scheme,
  topicId,
  label,
  hints,
  rows = 3,
  onDone,
}: {
  q: WrittenQuestion;
  scheme: CalcScheme;
  topicId: string;
  label?: string;
  hints?: boolean;
  rows?: number;
  onDone: (correct?: boolean) => void;
}) {
  const courseId = useCourseId();
  const id = useId();
  const carry = useContext(CarryContext);
  const [work, setWork] = useState("");
  const [inputs, setInputs] = useState<CalcInput[]>(() => scheme.answers.map(() => ({})));
  const [result, setResult] = useState<CalcResult | "gave-up" | null>(null);
  const [helped, setHelped] = useState(false);
  const done = result !== null;
  const set = (i: number, patch: Partial<CalcInput>) => setInputs((prev) => prev.map((x, k) => (k === i ? { ...x, ...patch } : x)));
  const anything = inputs.some((x) => x.value?.trim() || x.choice !== undefined);

  const report = useExamReport();
  const exam = useExam(q.id, () => (anything || work.trim() ? mark() : giveUp()), done);

  function giveUp() {
    setResult("gave-up");
    recordWritten(courseId, q.id, 0);
    recordAnswer(courseId, q.id, topicId, false);
    report?.(q.id, { method: 0, unit: 0, sigFigs: 0, value: 0, blank: q.marks ?? scheme.answers.length + (scheme.method?.length ?? 0) });
    onDone(false);
  }

  function mark() {
    const caseId = q.id.replace(/-\d+$/, "");
    const carried: Record<string, number> = {};
    if (carry) for (let n = 1; n <= 9; n++) if (carry[`${caseId}-${n}`] !== undefined) carried[`p${n}`] = carry[`${caseId}-${n}`];
    const r = markCalc(scheme, work, inputs, carried);
    const v = firstValue(scheme, r);
    if (carry && v !== undefined) carry[q.id] = v;
    setResult(r);
    if (report) {
      // Why each answer mark was lost, in exam-technique terms.
      const lost = { method: r.steps.filter((x) => !x).length, unit: 0, sigFigs: 0, value: 0, blank: 0 };
      r.answers.forEach((a) => {
        if (a.ok) return;
        const n = a.notes.join(" ");
        if (/unit/i.test(n) && a.valueOk) lost.unit++;
        else if (/significant/i.test(n)) lost.sigFigs++;
        else if (/No answer|No choice/.test(n)) lost.blank++;
        else lost.value++;
      });
      report(q.id, lost);
    }
    recordWritten(courseId, q.id, r.got / r.max);
    recordAnswer(courseId, q.id, topicId, r.got === r.max && !helped);
    onDone(r.got === r.max);
  }

  return (
    <div className="question calc-q">
      {label && <p className={labelClass(label)}>{label}</p>}
      {q.context && (
        <details className="case-context">
          <summary>Read the question's set-up</summary>
          <p>
            <RichText text={q.context} />
          </p>
        </details>
      )}
      <p className="question-text">
        <RichText text={q.question} />
        <span className="question-marks"> [{q.marks ?? scheme.answers.length + (scheme.method?.length ?? 0)}]</span>
      </p>
      {q.figure && <QuestionFigure figure={q.figure} />}
      {hints && !exam && <HintLadder q={q} ids={{ courseId, topicId, questionId: q.id }} locked={done} onHint={() => setHelped(true)} />}
      <label className="calc-label" htmlFor={`${id}-w`}>
        Working
      </label>
      <textarea
        id={`${id}-w`}
        className="answer-box"
        rows={rows}
        placeholder="Equation, numbers in, steps…"
        value={work}
        onChange={(e) => setWork(e.target.value)}
        disabled={done}
      />
      <div className="calc-answers">
        {scheme.answers.map((a, i) =>
          "choices" in a ? (
            <fieldset key={i} className="calc-choice">
              <legend>{a.label}</legend>
              <div className="seg">
                {a.choices.map((c, k) => (
                  <button key={k} type="button" className={inputs[i].choice === k ? "is-on" : ""} aria-pressed={inputs[i].choice === k} disabled={done} onClick={() => set(i, { choice: k })}>
                    {c}
                  </button>
                ))}
              </div>
            </fieldset>
          ) : (
            <div key={i} className="calc-answer">
              <label htmlFor={`${id}-a${i}`}>{a.label}</label>
              <div className="calc-boxes">
                <input
                  id={`${id}-a${i}`}
                  inputMode="decimal"
                  autoComplete="off"
                  aria-label={`${a.label}: value`}
                  value={inputs[i].value ?? ""}
                  disabled={done}
                  onChange={(e) => set(i, { value: e.target.value })}
                />
                {a.unitGiven ? (
                  <span className="calc-unit-fixed">{a.unit}</span>
                ) : (
                  <input
                    className="calc-unit"
                    autoComplete="off"
                    autoCapitalize="off"
                    spellCheck={false}
                    placeholder="unit"
                    aria-label={`${a.label}: unit`}
                    value={inputs[i].unit ?? ""}
                    disabled={done}
                    onChange={(e) => set(i, { unit: e.target.value })}
                  />
                )}
              </div>
            </div>
          ),
        )}
      </div>
      {!done && !exam && (
        <div className="row">
          <button className="btn" disabled={!anything} onClick={mark}>
            Mark my answer
          </button>
          <button className="btn-text" onClick={giveUp}>
            I don't know, show me
          </button>
        </div>
      )}
      {done && (
        <div className="numeric-result calc-result" role="status">
          {result !== "gave-up" && (
            <>
              <p className={`numeric-verdict ${result.got === result.max ? "is-ok" : "is-bad"}`}>
                {result.got} / {result.max} {result.max === 1 ? "mark" : "marks"}
              </p>
              <ul className="calc-lines">
                {schemeLines(scheme, result).map((l, i) => (
                  <li key={i} className={l.ok ? "is-ok" : "is-bad"}>
                    <span className="calc-tick" aria-hidden="true">
                      {l.ok ? "✓" : "✗"}
                    </span>
                    <span className="calc-code">{l.code}</span>
                    <span>
                      <RichText text={l.text} />
                      {l.notes.map((n) => (
                        <span key={n} className="calc-note">
                          {n}
                        </span>
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
              {!work.trim() && result.got < result.max && <p className="muted">Show your working: method marks can only be given for what is written down.</p>}
            </>
          )}
          <p className="buddy-label">Model answer</p>
          <ul className="calc-model">
            {keyPoints(q.modelAnswer).map((pt, i) => (
              <li key={i}>
                <RichText text={pt} />
              </li>
            ))}
          </ul>
          {result !== "gave-up" && (
            <p className="muted calc-key">
              {scheme.method?.length ? "C1: method mark, found in your working. " : ""}A1: answer mark, for the right value with its unit and at least 2 significant figures.
              {scheme.answers.some((a) => "choices" in a) ? " B1: a mark for the decision." : ""}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

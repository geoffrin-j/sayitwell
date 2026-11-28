import {
  useId,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import type { NumericQuestion, PlotQuestion } from "../content/schema";
import { useCourseId } from "../lib/hooks";
import { recordAnswer } from "../lib/storage";
import {
  bestFit,
  markNumeric,
  normaliseUnit,
  parseNumber,
  type NumericResult,
} from "../lib/numeric";
import { RichText } from "./RichText";
import { QuestionFigure } from "./QuestionFigure";
import { toViewBox } from "./Diagrams";
import { useExam } from "../lib/exam";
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

/** One line of the mark-scheme style result. */
function Tick({ ok, label }: { ok: boolean; label: string }) {
  return (
    <li className={ok ? "is-ok" : "is-bad"}>
      <span aria-hidden="true">{ok ? "✓" : "✗"}</span> {label}
    </li>
  );
}

/* ---------------- Typed number + unit ---------------- */

export function Numeric({ q, topicId, label, onDone }: Props<NumericQuestion>) {
  const courseId = useCourseId();
  const id = useId();
  const [value, setValue] = useState("");
  const [unit, setUnit] = useState("");
  const [result, setResult] = useState<NumericResult | "gave-up" | null>(null);
  const [error, setError] = useState("");
  const done = result !== null;

  const giveUp = () => {
    setResult("gave-up");
    recordAnswer(courseId, q.id, topicId, false);
    onDone(false);
  };
  const exam = useExam(q.id, () => (markNumeric(q, value, unit) ? check() : giveUp()), done);

  function check() {
    const r = markNumeric(q, value, unit);
    if (!r) {
      setError("Type a number, such as 23.5 or 2.4 × 10^5.");
      return;
    }
    setError("");
    setResult(r);
    recordAnswer(courseId, q.id, topicId, r.correct);
    onDone(r.correct);
  }

  return (
    <div className="question numeric-q">
      {label && <p className={labelClass(label)}>{label}</p>}
      <Context text={q.context} />
      <p className="question-text">
        <RichText text={q.question} />
        {q.marks !== undefined && !showsMarks(q.question, q.marks) && <span className="question-marks"> [{q.marks}]</span>}
      </p>
      {q.figure && <QuestionFigure figure={q.figure} />}
      <div className="numeric-inputs">
        <label htmlFor={`${id}-v`}>Answer</label>
        <input
          id={`${id}-v`}
          inputMode="decimal"
          autoComplete="off"
          value={value}
          disabled={done}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && !done && check()}
        />
        {q.unit !== undefined && (
          <>
            <label htmlFor={`${id}-u`}>Unit</label>
            <input
              id={`${id}-u`}
              className="numeric-unit"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              value={unit}
              disabled={done}
              onChange={(e) => setUnit(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !done && check()}
            />
          </>
        )}
      </div>
      {error && (
        <p className="muted" role="alert">
          {error}
        </p>
      )}
      {!done && !exam && (
        <div className="row">
          <button className="btn" disabled={!value.trim()} onClick={check}>
            Check
          </button>
          {!exam && (
            <button className="btn-text" onClick={giveUp}>
              I don't know, show me
            </button>
          )}
        </div>
      )}
      {done && (
        <div className="numeric-result" role="status">
          {result !== "gave-up" && (
            <>
              <p
                className={`numeric-verdict ${result.correct ? "is-ok" : "is-bad"}`}
              >
                {result.correct ? "Full marks." : "Not quite."}
              </p>
              <ul className="numeric-ticks">
                <Tick ok={result.valueOk} label="Value" />
                {q.unit !== undefined && (
                  <Tick ok={result.unitOk} label="Unit" />
                )}
                {(q.decimals !== undefined || q.sigFigs) && (
                  <Tick
                    ok={result.precisionOk}
                    label={
                      q.decimals !== undefined
                        ? "Precision of the reading"
                        : "Significant figures"
                    }
                  />
                )}
              </ul>
              {result.notes.length > 0 && (
                <ul className="numeric-notes">
                  {result.notes.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              )}
            </>
          )}
          <p className="numeric-model">
            <strong>Answer:</strong> <RichText text={q.explanation} />
          </p>
        </div>
      )}
    </div>
  );
}

/* ---------------- Plot a graph ---------------- */

const VW = 340;
const VH = 300;
const ML = 46;
const MB = 40;
const MT = 12;
const MR = 14;

type Stage = "scale" | "points" | "line" | "gradient" | "checked";

export function Plot({ q, topicId, label, onDone }: Props<PlotQuestion>) {
  const courseId = useCourseId();
  const id = useId();
  const svgRef = useRef<SVGSVGElement>(null);
  const minor = q.minor ?? 5;
  // With scale choices, the student picks the value of one large square on each axis first.
  const sc = q.scaleChoices;
  const [stepX, setStepX] = useState<number | undefined>();
  const [stepY, setStepY] = useState<number | undefined>();
  const ax = sc
    ? {
        ...q.x,
        step: stepX ?? sc.x[0],
        max: (q.x.min ?? 0) + (stepX ?? sc.x[0]) * sc.squares[0],
      }
    : q.x;
  const ay = sc
    ? {
        ...q.y,
        step: stepY ?? sc.y[0],
        max: (q.y.min ?? 0) + (stepY ?? sc.y[0]) * sc.squares[1],
      }
    : q.y;
  const x0 = ax.min ?? 0;
  const y0 = ay.min ?? 0;
  const sx = (x: number) => ML + ((x - x0) / (ax.max - x0)) * (VW - ML - MR);
  const sy = (y: number) =>
    VH - MB - ((y - y0) / (ay.max - y0)) * (VH - MB - MT);
  const ix = (px: number) => x0 + ((px - ML) / (VW - ML - MR)) * (ax.max - x0);
  const iy = (py: number) =>
    y0 + ((VH - MB - py) / (VH - MB - MT)) * (ay.max - y0);
  const smallX = ax.step / minor;
  const smallY = ay.step / minor;
  const snap = (v: number, small: number) =>
    Math.round(v / (small / 2)) * (small / 2);

  const [stage, setStage] = useState<Stage>(sc ? "scale" : "points");
  const [pts, setPts] = useState<[number, number][]>([]);
  const xs = q.points.map((p) => p[0]);
  const [ends, setEnds] = useState<[[number, number], [number, number]]>([
    [x0 + (ax.max - x0) * 0.1, y0 + (ay.max - y0) * 0.6],
    [x0 + (ax.max - x0) * 0.9, y0 + (ay.max - y0) * 0.6],
  ]);
  const [drag, setDrag] = useState<0 | 1 | null>(null);
  const [grad, setGrad] = useState("");
  const [gradUnit, setGradUnit] = useState("");
  const [msg, setMsg] = useState("");

  const fit = useMemo(() => bestFit(q.points), [q.points]);

  function toData(e: ReactPointerEvent<SVGSVGElement>): [number, number] {
    const [px, py] = toViewBox(svgRef.current!, e.clientX, e.clientY);
    return [ix(px), iy(py)];
  }

  function onDown(e: ReactPointerEvent<SVGSVGElement>) {
    const [dx, dy] = toData(e);
    if (stage === "points") {
      // Taps just outside the grid (within half a small square) count as on its edge.
      if (
        dx < x0 - smallX / 2 ||
        dx > ax.max + smallX / 2 ||
        dy < y0 - smallY / 2 ||
        dy > ay.max + smallY / 2
      )
        return;
      const cx = Math.min(ax.max, Math.max(x0, snap(dx, smallX)));
      const cy = Math.min(ay.max, Math.max(y0, snap(dy, smallY)));
      // Tapping near an existing point removes it.
      const near = pts.findIndex(
        (p) => Math.hypot(sx(p[0]) - sx(dx), sy(p[1]) - sy(dy)) < 10,
      );
      if (near >= 0) setPts(pts.filter((_, i) => i !== near));
      else setPts([...pts, [cx, cy]]);
    } else if (stage === "line") {
      const d = ends.map((p) =>
        Math.hypot(sx(p[0]) - sx(dx), sy(p[1]) - sy(dy)),
      );
      const i = d[0] <= d[1] ? 0 : 1;
      if (d[i] < 40) {
        setDrag(i as 0 | 1);
        svgRef.current!.setPointerCapture(e.pointerId);
      }
    }
  }
  function onMove(e: ReactPointerEvent<SVGSVGElement>) {
    if (stage !== "line" || drag === null) return;
    const [dx, dy] = toData(e);
    const clamp = (v: number, lo: number, hi: number) =>
      Math.min(hi, Math.max(lo, v));
    const next = [...ends] as typeof ends;
    next[drag] = [clamp(dx, x0, ax.max), clamp(dy, y0, ay.max)];
    setEnds(next);
  }

  // ----- marking -----
  const tolX = smallX / 2 + 1e-9;
  const tolY = smallY / 2 + 1e-9;
  const pointOk = (p: [number, number]) =>
    pts.some(
      (s) => Math.abs(s[0] - p[0]) <= tolX && Math.abs(s[1] - p[1]) <= tolY,
    );
  const extra = pts.filter(
    (s) =>
      !q.points.some(
        (p) => Math.abs(s[0] - p[0]) <= tolX && Math.abs(s[1] - p[1]) <= tolY,
      ),
  );
  const lineM = (ends[1][1] - ends[0][1]) / (ends[1][0] - ends[0][0] || 1e-9);
  const lineAt = (x: number) => ends[0][1] + lineM * (x - ends[0][0]);
  const xA = Math.min(...xs);
  const xB = Math.max(...xs);
  const lineOk =
    Math.abs(lineAt(xA) - (fit.m * xA + fit.c)) <= smallY * 1.5 &&
    Math.abs(lineAt(xB) - (fit.m * xB + fit.c)) <= smallY * 1.5;
  const g = parseNumber(grad)?.value;
  const gradOk =
    g !== undefined &&
    (Math.abs(g - fit.m) <= Math.abs(fit.m) * 0.05 ||
      Math.abs(g - lineM) <= Math.abs(lineM) * 0.03);
  const unitOk =
    !q.gradientUnit ||
    normaliseUnit(gradUnit) === normaliseUnit(q.gradientUnit);
  const pointsOk = q.points.every(pointOk) && extra.length === 0;
  // Syllabus rule: the scales should let the points use more than half the grid in each direction.
  const dataX = Math.max(...q.points.map((p) => p[0]));
  const dataY = Math.max(...q.points.map((p) => p[1]));
  const scaleOk =
    !sc ||
    (dataX <= ax.max &&
      dataY <= ay.max &&
      dataX - x0 > (ax.max - x0) / 2 &&
      dataY - y0 > (ay.max - y0) / 2);
  const allOk = pointsOk && lineOk && gradOk && unitOk && scaleOk;

  function finish() {
    if (g === undefined) {
      setMsg("Type the gradient as a number.");
      return;
    }
    setMsg("");
    setStage("checked");
    recordAnswer(courseId, q.id, topicId, allOk);
    onDone(allOk);
  }

  /** Shows the correct graph without marking an attempt as right (it goes to Review). */
  function giveUp() {
    setMsg("");
    setStage("checked");
    recordAnswer(courseId, q.id, topicId, false);
    onDone(false);
  }

  const checked = stage === "checked";
  // Under exam conditions: mark whatever is on the grid when the test ends.
  const exam = useExam(
    q.id,
    () => {
      if (stage === "scale" || pts.length === 0) giveUp();
      else {
        setMsg("");
        setStage("checked");
        recordAnswer(courseId, q.id, topicId, allOk);
        onDone(allOk);
      }
    },
    checked,
  );
  const majorX: number[] = [];
  for (let v = x0; v <= ax.max + 1e-9; v += ax.step) majorX.push(+v.toFixed(6));
  const majorY: number[] = [];
  for (let v = y0; v <= ay.max + 1e-9; v += ay.step) majorY.push(+v.toFixed(6));
  const minorX: number[] = [];
  for (let v = x0; v <= ax.max + 1e-9; v += smallX) minorX.push(v);
  const minorY: number[] = [];
  for (let v = y0; v <= ay.max + 1e-9; v += smallY) minorY.push(v);

  return (
    <div className="question plot-q">
      {label && <p className={labelClass(label)}>{label}</p>}
      <Context text={q.context} />
      <p className="question-text">
        <RichText text={q.question} />
      </p>
      <table className="plot-table">
        <thead>
          <tr>
            <th scope="col">{ax.label}</th>
            <th scope="col">{ay.label}</th>
          </tr>
        </thead>
        <tbody>
          {(q.table ?? q.points.map(([x, y]) => [String(x), String(y)])).map(
            ([x, y], i) => (
              <tr key={i}>
                <td>{x}</td>
                <td>{y}</td>
              </tr>
            ),
          )}
        </tbody>
      </table>
      {stage === "scale" && sc && (
        <div className="plot-scales">
          <p className="plot-step">
            Step 1: choose the scales. The grid has {sc.squares[0]} large
            squares across and {sc.squares[1]} up. Choose what one large square
            is worth on each axis.
          </p>
          <div
            className="seg"
            role="group"
            aria-label={`One large square on the ${q.x.label} axis`}
          >
            <span className="seg-label">{q.x.label}:</span>
            {sc.x.map((v) => (
              <button
                key={v}
                aria-pressed={stepX === v}
                onClick={() => setStepX(v)}
              >
                {v}
              </button>
            ))}
          </div>
          <div
            className="seg"
            role="group"
            aria-label={`One large square on the ${q.y.label} axis`}
          >
            <span className="seg-label">{q.y.label}:</span>
            {sc.y.map((v) => (
              <button
                key={v}
                aria-pressed={stepY === v}
                onClick={() => setStepY(v)}
              >
                {v}
              </button>
            ))}
          </div>
          <div className="row">
            <button
              className="btn"
              disabled={stepX === undefined || stepY === undefined}
              onClick={() => setStage("points")}
            >
              Next: plot the points
            </button>
            {!exam && (
              <button className="btn-text" onClick={giveUp}>
                I don't know, show me
              </button>
            )}
          </div>
        </div>
      )}
      <p className="plot-step" aria-live="polite">
        {stage === "points" &&
          `${sc ? "Step 2" : "Step 1"}: tap the grid to plot each point (tap a point again to remove it). ${pts.length} of ${q.points.length} plotted.`}
        {stage === "line" &&
          "Next: drag the two round handles to draw the line of best fit."}
        {stage === "gradient" &&
          "Last step: work out the gradient of your line, using a large triangle."}
        {checked &&
          (allOk
            ? "Full marks for this graph."
            : "Compare your graph with the correct one (dashed line, rings).")}
      </p>
      {stage !== "scale" && (
        <svg
          ref={svgRef}
          viewBox={`0 0 ${VW} ${VH}`}
          className={`plot-svg${stage === "points" ? " is-plotting" : ""}`}
          role="img"
          aria-label={`Graph grid of ${ay.label} against ${ax.label}. ${pts.length} points plotted.`}
          onPointerDown={checked ? undefined : onDown}
          onPointerMove={onMove}
          onPointerUp={() => setDrag(null)}
          onPointerCancel={() => setDrag(null)}
        >
          {minorX.map((v, i) => (
            <line
              key={`mx${i}`}
              x1={sx(v)}
              y1={sy(y0)}
              x2={sx(v)}
              y2={sy(ay.max)}
              className="plot-minor"
            />
          ))}
          {minorY.map((v, i) => (
            <line
              key={`my${i}`}
              x1={sx(x0)}
              y1={sy(v)}
              x2={sx(ax.max)}
              y2={sy(v)}
              className="plot-minor"
            />
          ))}
          {majorX.map((v) => (
            <g key={`X${v}`}>
              <line
                x1={sx(v)}
                y1={sy(y0)}
                x2={sx(v)}
                y2={sy(ay.max)}
                className="plot-major"
              />
              <text
                x={sx(v)}
                y={sy(y0) + 14}
                textAnchor="middle"
                className="plot-tick"
              >
                {v}
              </text>
            </g>
          ))}
          {majorY.map((v) => (
            <g key={`Y${v}`}>
              <line
                x1={sx(x0)}
                y1={sy(v)}
                x2={sx(ax.max)}
                y2={sy(v)}
                className="plot-major"
              />
              <text
                x={sx(x0) - 5}
                y={sy(v) + 4}
                textAnchor="end"
                className="plot-tick"
              >
                {v}
              </text>
            </g>
          ))}
          <text
            x={(sx(x0) + sx(ax.max)) / 2}
            y={VH - 6}
            textAnchor="middle"
            className="plot-axis-label"
          >
            {ax.label}
          </text>
          <text
            x={12}
            y={(sy(y0) + sy(ay.max)) / 2}
            textAnchor="middle"
            className="plot-axis-label"
            transform={`rotate(-90 12 ${(sy(y0) + sy(ay.max)) / 2})`}
          >
            {ay.label}
          </text>
          {checked && (
            <>
              <line
                x1={sx(x0)}
                y1={sy(fit.m * x0 + fit.c)}
                x2={sx(ax.max)}
                y2={sy(fit.m * ax.max + fit.c)}
                className="plot-fit"
              />
              {q.points.map(([x, y], i) => (
                <circle
                  key={`t${i}`}
                  cx={sx(x)}
                  cy={sy(y)}
                  r={7}
                  className="plot-target"
                />
              ))}
            </>
          )}
          {stage !== "points" && (
            <line
              x1={sx(ends[0][0])}
              y1={sy(ends[0][1])}
              x2={sx(ends[1][0])}
              y2={sy(ends[1][1])}
              className="plot-line"
            />
          )}
          {pts.map(([x, y], i) => {
            const bad = checked && extra.includes(pts[i]);
            return (
              <g
                key={`p${i}`}
                className={bad ? "plot-cross is-bad" : "plot-cross"}
              >
                <line
                  x1={sx(x) - 5}
                  y1={sy(y) - 5}
                  x2={sx(x) + 5}
                  y2={sy(y) + 5}
                />
                <line
                  x1={sx(x) - 5}
                  y1={sy(y) + 5}
                  x2={sx(x) + 5}
                  y2={sy(y) - 5}
                />
              </g>
            );
          })}
          {stage === "line" &&
            ends.map(([x, y], i) => (
              <circle
                key={`h${i}`}
                cx={sx(x)}
                cy={sy(y)}
                r={11}
                className="plot-handle"
              />
            ))}
        </svg>
      )}
      {stage === "points" && (
        <div className="row">
          <button
            className="btn"
            disabled={pts.length === 0}
            onClick={() => {
              setEnds([
                [x0 + (ax.max - x0) * 0.1, y0 + (ay.max - y0) * 0.6],
                [x0 + (ax.max - x0) * 0.9, y0 + (ay.max - y0) * 0.6],
              ]);
              setStage("line");
            }}
          >
            Next: draw the line
          </button>
          {pts.length > 0 && (
            <button
              className="btn-text"
              onClick={() => setPts(pts.slice(0, -1))}
            >
              Undo last point
            </button>
          )}
          {!exam && (
            <button className="btn-text" onClick={giveUp}>
              I don't know, show me
            </button>
          )}
        </div>
      )}
      {stage === "line" && (
        <div className="row">
          <button className="btn" onClick={() => setStage("gradient")}>
            Next: the gradient
          </button>
          <button className="btn-text" onClick={() => setStage("points")}>
            Back to the points
          </button>
        </div>
      )}
      {(stage === "gradient" || checked) && (
        <div className="numeric-inputs">
          <label htmlFor={`${id}-g`}>Gradient</label>
          <input
            id={`${id}-g`}
            inputMode="decimal"
            autoComplete="off"
            value={grad}
            disabled={checked}
            onChange={(e) => setGrad(e.target.value)}
          />
          {q.gradientUnit && (
            <>
              <label htmlFor={`${id}-gu`}>Unit</label>
              <input
                id={`${id}-gu`}
                className="numeric-unit"
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                value={gradUnit}
                disabled={checked}
                onChange={(e) => setGradUnit(e.target.value)}
              />
            </>
          )}
        </div>
      )}
      {msg && (
        <p className="muted" role="alert">
          {msg}
        </p>
      )}
      {stage === "gradient" && (
        <div className="row">
          {!exam && (
            <button className="btn" disabled={!grad.trim()} onClick={finish}>
              Check my graph
            </button>
          )}
          <button className="btn-text" onClick={() => setStage("line")}>
            Back to the line
          </button>
        </div>
      )}
      {checked && (
        <div className="numeric-result" role="status">
          <ul className="numeric-ticks">
            {sc && (
              <Tick
                ok={scaleOk}
                label="Scales: the points use more than half the grid each way"
              />
            )}
            <Tick
              ok={pointsOk}
              label={`Points plotted (${q.points.filter(pointOk).length} of ${q.points.length} within half a small square${extra.length ? `; ${extra.length} extra` : ""})`}
            />
            <Tick ok={lineOk} label="Line of best fit" />
            <Tick
              ok={gradOk}
              label={`Gradient (best fit ≈ ${+fit.m.toPrecision(3)})`}
            />
            {q.gradientUnit && (
              <Tick
                ok={unitOk}
                label={`Unit of the gradient (${q.gradientUnit})`}
              />
            )}
          </ul>
          <p className="numeric-model">
            <strong>The gradient is {q.gradientMeaning}.</strong>{" "}
            <RichText text={q.explanation} />
          </p>
        </div>
      )}
    </div>
  );
}

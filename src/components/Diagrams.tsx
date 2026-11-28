import { useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import type { ForcesQuestion, ParticlesQuestion, SketchQuestion } from "../content/schema";
import { useCourseId } from "../lib/hooks";
import { recordAnswer, recordWritten } from "../lib/storage";
import { BOX, R, MAX_PARTICLES, markParticles, modelParticles, particleCriteria, tapParticle, type ParticlesResult, type Pt } from "../lib/particles";
import { markForces, markSketch, type DrawnForce, type ForcesResult, type SketchResult } from "../lib/diagrams";
import { RichText } from "./RichText";
import { useExam } from "../lib/exam";
import { QuestionFigure } from "./QuestionFigure";
import { labelClass } from "../lib/labels";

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

function Tick({ ok, label }: { ok: boolean; label: string }) {
  return (
    <li className={ok ? "is-ok" : "is-bad"}>
      <span aria-hidden="true">{ok ? "✓" : "✗"}</span> {label}
    </li>
  );
}

/** Screen point → SVG viewBox units, using the SVG's own transform (exact even with borders or letterboxing). */
export function toViewBox(svg: SVGSVGElement, clientX: number, clientY: number): [number, number] {
  const m = svg.getScreenCTM();
  if (!m) return [0, 0];
  const pt = new DOMPoint(clientX, clientY).matrixTransform(m.inverse());
  return [pt.x, pt.y];
}

/* ---------------- Sketch a graph ---------------- */

const VW = 340;
const VH = 260;
const ML = 40;
const MB = 36;
const MT = 14;
const MR = 14;

/** Smooth path through points (Catmull–Rom as Bézier). */
function smooth(p: [number, number][]): string {
  if (p.length < 3) return p.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");
  let d = `M${p[0][0]} ${p[0][1]}`;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] ?? p[i];
    const b = p[i];
    const c = p[i + 1];
    const e = p[i + 2] ?? c;
    d += ` C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c[0]} ${c[1]}`;
  }
  return d;
}

export function Sketch({ q, topicId, label, onDone }: Props<SketchQuestion>) {
  const courseId = useCourseId();
  const svgRef = useRef<SVGSVGElement>(null);
  const x0 = q.x.min ?? 0;
  const y0 = q.y.min ?? 0;
  const sx = (x: number) => ML + ((x - x0) / (q.x.max - x0)) * (VW - ML - MR);
  const sy = (y: number) => VH - MB - ((y - y0) / (q.y.max - y0)) * (VH - MB - MT);
  const ix = (px: number) => x0 + ((px - ML) / (VW - ML - MR)) * (q.x.max - x0);
  const iy = (py: number) => y0 + ((VH - MB - py) / (VH - MB - MT)) * (q.y.max - y0);
  const [stroke, setStroke] = useState<[number, number][]>([]);
  const [drawing, setDrawing] = useState(false);
  const [result, setResult] = useState<SketchResult | "gave-up" | null>(null);
  const done = result !== null;

  function toData(e: ReactPointerEvent<SVGSVGElement>): [number, number] {
    const [px, py] = toViewBox(svgRef.current!, e.clientX, e.clientY);
    return [ix(px), iy(py)];
  }

  const giveUp = () => {
    setResult("gave-up");
    recordAnswer(courseId, q.id, topicId, false);
    onDone(false);
  };
  const exam = useExam(q.id, () => (stroke.length >= 4 ? check() : giveUp()), done);

  function check() {
    const r = markSketch(q, stroke);
    setResult(r);
    recordAnswer(courseId, q.id, topicId, r.correct);
    onDone(r.correct);
  }

  return (
    <div className="question sketch-q">
      {label && <p className={labelClass(label)}>{label}</p>}
      <Context text={q.context} />
      <p className="question-text">
        <RichText text={q.question} />
      </p>
      <p className="plot-step">
        {!done ? "Draw your sketch in one stroke, from left to right. Clear it to start again." : "The dashed line is a correct sketch."}
      </p>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${VW} ${VH}`}
        className="plot-svg is-plotting"
        role="img"
        aria-label={`Axes for a sketch: ${q.y.label} against ${q.x.label}.`}
        onPointerDown={
          done
            ? undefined
            : (e) => {
                svgRef.current!.setPointerCapture(e.pointerId);
                setDrawing(true);
                setStroke([toData(e)]);
              }
        }
        onPointerMove={(e) => drawing && setStroke((s) => [...s, toData(e)])}
        onPointerUp={() => setDrawing(false)}
        onPointerCancel={() => setDrawing(false)}
      >
        <line x1={sx(x0)} y1={sy(y0)} x2={sx(q.x.max)} y2={sy(y0)} className="plot-axis" />
        <line x1={sx(x0)} y1={sy(y0)} x2={sx(x0)} y2={sy(q.y.max)} className="plot-axis" />
        {q.x.ticks?.map((t) => (
          <text key={`x${t}`} x={sx(t)} y={sy(y0) + 14} textAnchor="middle" className="plot-tick">
            {t}
          </text>
        ))}
        {q.y.ticks?.map((t) => (
          <text key={`y${t}`} x={sx(x0) - 5} y={sy(t) + 4} textAnchor="end" className="plot-tick">
            {t}
          </text>
        ))}
        <text x={(sx(x0) + sx(q.x.max)) / 2} y={VH - 6} textAnchor="middle" className="plot-axis-label">
          {q.x.label}
        </text>
        <text x={12} y={(sy(y0) + sy(q.y.max)) / 2} textAnchor="middle" className="plot-axis-label" transform={`rotate(-90 12 ${(sy(y0) + sy(q.y.max)) / 2})`}>
          {q.y.label}
        </text>
        {done &&
          (q.modelSmooth ? (
            <path d={smooth(q.model.map(([x, y]) => [sx(x), sy(y)]))} className="plot-fit" fill="none" />
          ) : (
            <polyline points={q.model.map(([x, y]) => `${sx(x)},${sy(y)}`).join(" ")} className="plot-fit" fill="none" />
          ))}
        {stroke.length > 1 && (
          <polyline points={stroke.map(([x, y]) => `${sx(x)},${sy(y)}`).join(" ")} className="sketch-stroke" fill="none" />
        )}
      </svg>
      {!done && (
        <div className="row">
          {!exam && (
            <button className="btn" disabled={stroke.length < 4} onClick={check}>
              Check my sketch
            </button>
          )}
          {stroke.length > 0 && (
            <button className="btn-text" onClick={() => setStroke([])}>
              Clear
            </button>
          )}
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
            <ul className="numeric-ticks">
              <Tick ok={result.coverageOk} label="Covers the whole range shown" />
              {(q.through ?? []).map((t, i) => (
                <Tick key={t.label} ok={result.through[i]} label={t.label} />
              ))}
              {q.segments.map((s, i) => (
                <Tick key={i} ok={result.segments[i]} label={s.label} />
              ))}
            </ul>
          )}
          <p className="numeric-model">
            <RichText text={q.explanation} />
          </p>
        </div>
      )}
    </div>
  );
}

/* ---------------- Draw the forces ---------------- */

const DIRS: { angle: number; label: string; arrow: string }[] = [
  { angle: 90, label: "Up", arrow: "↑" },
  { angle: 270, label: "Down", arrow: "↓" },
  { angle: 180, label: "Left", arrow: "←" },
  { angle: 0, label: "Right", arrow: "→" },
  { angle: 135, label: "Up-left", arrow: "↖" },
  { angle: 45, label: "Up-right", arrow: "↗" },
  { angle: 225, label: "Down-left", arrow: "↙" },
  { angle: 315, label: "Down-right", arrow: "↘" },
];
const SIZES = ["Small", "Medium", "Large"];

export function Forces({ q, topicId, label, onDone }: Props<ForcesQuestion>) {
  const courseId = useCourseId();
  const [forces, setForces] = useState<DrawnForce[]>([]);
  const [name, setName] = useState(q.names[0]);
  const [angle, setAngle] = useState(270);
  const [size, setSize] = useState(2);
  const [result, setResult] = useState<ForcesResult | "gave-up" | null>(null);
  const done = result !== null;

  const [ox, oy] = q.origin;
  const len = (s: number) => 18 + s * 14;
  const arrowItems = (list: DrawnForce[], accent: boolean) =>
    list.map((f) => {
      const r = (f.angle * Math.PI) / 180;
      const x2 = ox + Math.cos(r) * len(f.size);
      const y2 = oy - Math.sin(r) * len(f.size);
      return { line: [ox, oy, x2, y2] as [number, number, number, number], arrow: true, accent, name: f.name, x2, y2 };
    });
  const mine = arrowItems(forces, true);
  const figure = {
    alt: q.alt,
    panels: [
      {
        ...q.scene,
        items: [
          ...q.scene.items,
          ...mine.map((a) => ({ line: a.line, arrow: true, accent: true })),
          ...mine.map((a) => ({ text: a.name, at: [a.x2 + (a.x2 >= ox ? 4 : -4), a.y2 + (a.y2 > oy ? 12 : -4)] as [number, number], anchor: (a.x2 >= ox ? "start" : "end") as "start" | "end" })),
        ],
      },
    ],
  };

  const giveUp = () => {
    setResult("gave-up");
    recordAnswer(courseId, q.id, topicId, false);
    onDone(false);
  };
  const exam = useExam(q.id, () => (forces.length ? check() : giveUp()), done);

  function check() {
    const r = markForces(q, forces);
    setResult(r);
    recordAnswer(courseId, q.id, topicId, r.correct);
    onDone(r.correct);
  }

  return (
    <div className="question forces-q">
      {label && <p className={labelClass(label)}>{label}</p>}
      <Context text={q.context} />
      <p className="question-text">
        <RichText text={q.question} />
      </p>
      <QuestionFigure figure={figure} />
      {!done && (
        <div className="forces-builder">
          <div className="seg" role="group" aria-label="Force">
            {q.names.map((n) => (
              <button key={n} aria-pressed={name === n} onClick={() => setName(n)}>
                {n}
              </button>
            ))}
          </div>
          <div className="seg forces-dirs" role="group" aria-label="Direction">
            {DIRS.map((d) => (
              <button key={d.angle} aria-pressed={angle === d.angle} aria-label={d.label} onClick={() => setAngle(d.angle)}>
                {d.arrow}
              </button>
            ))}
          </div>
          <div className="seg" role="group" aria-label="Size">
            {SIZES.map((s, i) => (
              <button key={s} aria-pressed={size === i + 1} onClick={() => setSize(i + 1)}>
                {s}
              </button>
            ))}
          </div>
          <div className="row">
            <button className="btn btn-quiet" onClick={() => setForces([...forces.filter((f) => f.name !== name), { name, angle, size }])}>
              Add {name}
            </button>
          </div>
          {forces.length > 0 && (
            <ul className="forces-list">
              {forces.map((f) => (
                <li key={f.name}>
                  {f.name}: {DIRS.find((d) => d.angle === f.angle)?.label.toLowerCase()}, {SIZES[f.size - 1].toLowerCase()}{" "}
                  <button className="btn-text" onClick={() => setForces(forces.filter((g) => g !== f))}>
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
          <div className="row">
            {!exam && (
              <button className="btn" disabled={forces.length === 0} onClick={check}>
                Check my diagram
              </button>
            )}
            {!exam && (
              <button className="btn-text" onClick={giveUp}>
                I don't know, show me
              </button>
            )}
          </div>
        </div>
      )}
      {done && (
        <div className="numeric-result" role="status">
          {result !== "gave-up" && (
            <ul className="numeric-ticks">
              {q.expected.map((e, i) => (
                <Tick
                  key={e.name}
                  ok={result.expected[i]}
                  label={`${e.name}, ${DIRS.find((d) => d.angle === ((e.angle % 360) + 360) % 360)?.label.toLowerCase()}`}
                />
              ))}
              {(q.sizes ?? []).map((r, i) => (
                <Tick key={i} ok={result.sizes[i]} label={r.relation === "equal" ? `${r.a} equal to ${r.b}` : `${r.a} larger than ${r.b}`} />
              ))}
              {result.extra.length > 0 && <Tick ok={false} label={`Not acting here (or drawn twice): ${result.extra.join(", ")}`} />}
            </ul>
          )}
          <p className="numeric-model">
            <RichText text={q.explanation} />
          </p>
        </div>
      )}
    </div>
  );
}

/* ---------------- Draw the particles ---------------- */

const STATE_NAME = { solid: "solid", liquid: "liquid", gas: "gas" } as const;

export function Particles({ q, topicId, label, onDone }: Props<ParticlesQuestion>) {
  const courseId = useCourseId();
  const svgRef = useRef<SVGSVGElement>(null);
  const [list, setList] = useState<Pt[]>([]);
  const [snap, setSnap] = useState(false);
  const [result, setResult] = useState<ParticlesResult | "gave-up" | null>(null);
  const done = result !== null;

  const giveUp = () => {
    setResult("gave-up");
    recordWritten(courseId, q.id, 0);
    recordAnswer(courseId, q.id, topicId, false);
    onDone(false);
  };
  const exam = useExam(q.id, () => (list.length ? check() : giveUp()), done);

  function check() {
    const r = markParticles(q, list);
    setResult(r);
    // Tests read the share of marks, as for written answers.
    recordWritten(courseId, q.id, r.got / 3);
    recordAnswer(courseId, q.id, topicId, r.correct);
    onDone(r.correct);
  }

  const criteria = particleCriteria(q);
  const model = done ? modelParticles(q.state) : [];
  const pad = 6;
  return (
    <div className="question particles-q">
      {label && <p className={labelClass(label)}>{label}</p>}
      <Context text={q.context} />
      <p className="question-text">
        <RichText text={q.question} />
      </p>
      {!done && (
        <p className="plot-step">
          Tap to place a particle; tap a particle to remove it. Turn on “Snap to rows” to line particles up.
        </p>
      )}
      <div className={done ? "particles-pair" : undefined}>
        <figure className="particles-fig">
          <svg
            ref={svgRef}
            viewBox={`${-pad} ${-pad} ${BOX.w + 2 * pad} ${BOX.h + 2 * pad}`}
            className={`plot-svg particles-svg${done ? "" : " is-plotting"}`}
            role="img"
            aria-label={`A box for drawing the particles of a ${STATE_NAME[q.state]}. ${list.length} particle${list.length === 1 ? "" : "s"} drawn.`}
            onPointerDown={
              done
                ? undefined
                : (e) => {
                    const [x, y] = toViewBox(svgRef.current!, e.clientX, e.clientY);
                    setList((l) => tapParticle(l, x, y, snap));
                  }
            }
          >
            <rect x={0} y={0} width={BOX.w} height={BOX.h} className="particles-box" />
            {list.map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={R - 0.5} className="particles-dot" />
            ))}
          </svg>
          {done && <figcaption>Your drawing</figcaption>}
        </figure>
        {done && (
          <figure className="particles-fig">
            <svg viewBox={`${-pad} ${-pad} ${BOX.w + 2 * pad} ${BOX.h + 2 * pad}`} className="plot-svg particles-svg" role="img" aria-label={`A correct drawing of the particles of a ${STATE_NAME[q.state]}.`}>
              <rect x={0} y={0} width={BOX.w} height={BOX.h} className="particles-box" />
              {model.map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r={R - 0.5} className="particles-dot is-model" />
              ))}
            </svg>
            <figcaption>A correct drawing</figcaption>
          </figure>
        )}
      </div>
      {!done && (
        <div className="row">
          <label className="particles-snap">
            <input type="checkbox" checked={snap} onChange={(e) => setSnap(e.target.checked)} /> Snap to rows
          </label>
          <span className="particles-count" aria-live="polite">
            {list.length} / {MAX_PARTICLES}
          </span>
        </div>
      )}
      {!done && (
        <div className="row">
          {!exam && (
            <button className="btn" disabled={list.length === 0} onClick={check}>
              Check my drawing
            </button>
          )}
          {list.length > 0 && (
            <button className="btn-text" onClick={() => setList((l) => l.slice(0, -1))}>
              Undo
            </button>
          )}
          {list.length > 0 && (
            <button className="btn-text" onClick={() => setList([])}>
              Clear
            </button>
          )}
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
              <p className={`numeric-verdict ${result.correct ? "is-ok" : "is-bad"}`}>{result.got} / 3 marks</p>
              <ul className="numeric-ticks">
                <Tick ok={result.separation} label={criteria[0]} />
                <Tick ok={result.arrangement} label={criteria[1]} />
                <Tick ok={result.count} label={criteria[2]} />
              </ul>
            </>
          )}
          <p className="numeric-model">
            <RichText text={q.explanation} />
          </p>
        </div>
      )}
    </div>
  );
}

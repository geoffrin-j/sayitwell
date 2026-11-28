import { gateShape } from "../lib/gates";
import type { Figure, FigureGraph, FigureScene, SceneItem } from "../content/schema";

/** A figure for a question: a graph or a diagram, or several labelled panels to choose from. */
export function QuestionFigure({ figure }: { figure: Figure }) {
  const many = figure.panels.length > 1;
  return (
    <figure className={`qfig${many ? " qfig-many" : ""}`} role="img" aria-label={figure.alt}>
      {figure.panels.map((p, i) => (
        <div className="qfig-panel" key={i} aria-hidden="true">
          {many && <span className="qfig-tag">({String.fromCharCode(97 + i)})</span>}
          {p.type === "graph" ? <Graph g={p} small={many} /> : <Scene s={p} />}
        </div>
      ))}
    </figure>
  );
}

const W = 260;
const H = 180;

function Graph({ g, small }: { g: FigureGraph; small: boolean }) {
  // Room for tick labels on the left and the axis label below.
  const L = small ? 18 : 40;
  const B = small ? 18 : 34;
  const T = 14;
  const R = 16;
  const x0 = g.x.min ?? 0;
  const y0 = g.y.min ?? 0;
  const sx = (x: number) => L + ((x - x0) / (g.x.max - x0)) * (W - L - R);
  const sy = (y: number) => H - B - ((y - y0) / (g.y.max - y0)) * (H - B - T);
  const axisY = sy(Math.max(y0, Math.min(0, g.y.max))); // x-axis at y = 0 when it is in range
  const axisX = sx(Math.max(x0, Math.min(0, g.x.max)));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="qfig-svg">
      <defs>
        <marker id="qfig-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" className="qfig-ink-fill" />
        </marker>
      </defs>
      {/* axes */}
      <line x1={axisX} y1={H - B + 4} x2={axisX} y2={T - 6} className="qfig-axis" markerEnd="url(#qfig-ah)" />
      <line x1={L - 4} y1={axisY} x2={W - R + 10} y2={axisY} className="qfig-axis" markerEnd="url(#qfig-ah)" />
      {!small &&
        g.x.ticks?.map((t) => (
          <g key={`x${t}`}>
            <line x1={sx(t)} y1={axisY} x2={sx(t)} y2={axisY + 4} className="qfig-axis" />
            <text x={sx(t)} y={axisY + 15} className="qfig-tick" textAnchor="middle">
              {t}
            </text>
          </g>
        ))}
      {!small &&
        g.y.ticks?.map((t) => (
          <g key={`y${t}`}>
            <line x1={axisX - 4} y1={sy(t)} x2={axisX} y2={sy(t)} className="qfig-axis" />
            <text x={axisX - 7} y={sy(t) + 4} className="qfig-tick" textAnchor="end">
              {t}
            </text>
          </g>
        ))}
      <text x={W - R + 6} y={axisY + (small ? 14 : 28)} className="qfig-label" textAnchor="end">
        {g.x.label}
      </text>
      <text x={axisX + 8} y={T - 2} className="qfig-label">
        {g.y.label}
      </text>
      {g.guides?.map(([x, y], i) => (
        <path key={i} d={`M${sx(x)} ${axisY} L${sx(x)} ${sy(y)} L${axisX} ${sy(y)}`} className="qfig-guide" />
      ))}
      {g.lines.map((l, i) => (
        <path
          key={i}
          d={l.smooth ? smoothPath(l.points.map(([x, y]) => [sx(x), sy(y)])) : straightPath(l.points.map(([x, y]) => [sx(x), sy(y)]))}
          className={`qfig-line${l.accent ? " is-accent" : ""}${l.dashed ? " is-dashed" : ""}`}
        />
      ))}
      {g.labels?.map((lb, i) => (
        <g key={i}>
          {lb.dot && <circle cx={sx(lb.at[0])} cy={sy(lb.at[1])} r={3} className="qfig-ink-fill" />}
          <text
            x={sx(lb.at[0]) + (lb.anchor === "end" ? -6 : lb.anchor === "middle" ? 0 : 6)}
            y={sy(lb.at[1]) - 6}
            textAnchor={lb.anchor ?? "start"}
            className="qfig-label"
          >
            {lb.text}
          </text>
        </g>
      ))}
    </svg>
  );
}

function Scene({ s }: { s: FigureScene }) {
  return (
    <svg viewBox={`0 0 ${s.w} ${s.h}`} className="qfig-svg">
      <defs>
        <marker id="qfig-ah2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" className="qfig-ink-fill" />
        </marker>
        <pattern id="qfig-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="6" className="qfig-hatch" />
        </pattern>
      </defs>
      {s.items.map((it, i) => (
        <SceneShape key={i} it={it} />
      ))}
    </svg>
  );
}

function SceneShape({ it }: { it: SceneItem }) {
  if ("line" in it) {
    const [x1, y1, x2, y2] = it.line;
    return (
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        className={`qfig-line${it.accent ? " is-accent" : ""}${it.dashed ? " is-dashed" : ""}${it.thin ? " is-thin" : ""}`}
        markerEnd={it.arrow ? "url(#qfig-ah2)" : undefined}
      />
    );
  }
  if ("poly" in it) {
    const d = straightPath(it.poly) + (it.closed ? " Z" : "");
    const fill = it.fill === "hatch" ? "url(#qfig-hatch)" : undefined;
    return (
      <path
        d={d}
        style={fill ? { fill } : undefined}
        className={`qfig-line${it.fill === "soft" ? " is-soft" : ""}${it.accent ? " is-accent" : ""}${it.dashed ? " is-dashed" : ""}`}
      />
    );
  }
  if ("circle" in it) {
    const [cx, cy, r] = it.circle;
    return <circle cx={cx} cy={cy} r={r} className={`qfig-line${it.fill === "soft" ? " is-soft" : it.fill === "solid" ? " is-solid" : ""}`} />;
  }
  if ("spring" in it) return <path d={springPath(it.spring)} className="qfig-line is-thin" />;
  if ("gate" in it) {
    const g = gateShape(it.gate, it.at[0], it.at[1], it.w, it.h);
    return (
      <g>
        {g.extra && <path d={g.extra} className="qfig-line" />}
        <path d={g.body} className="qfig-line is-gate" />
        {g.bubble && <circle cx={g.bubble.cx} cy={g.bubble.cy} r={g.bubble.r} className="qfig-line is-gate" />}
      </g>
    );
  }
  if ("box" in it) return <FlowBox it={it} />;
  return (
    <text x={it.at[0]} y={it.at[1]} textAnchor={it.anchor ?? "start"} className={`qfig-label${it.small ? " is-small" : ""}${it.mono ? " is-mono" : ""}`}>
      {it.text}
    </text>
  );
}

/** A flowchart symbol: terminator (rounded ends), process (rectangle), input/output (parallelogram),
 * decision (diamond) or subroutine (rectangle with double sides), with centred text. */
function FlowBox({ it }: { it: Extract<SceneItem, { box: string }> }) {
  const [cx, cy] = it.at;
  const { w, h } = it;
  const l = cx - w / 2, t = cy - h / 2;
  const k = 7;
  const shape =
    it.box === "terminator" ? (
      <rect x={l} y={t} width={w} height={h} rx={h / 2} className="qfig-line is-box" />
    ) : it.box === "io" ? (
      <path d={straightPath([[l + k, t], [l + w + k, t], [l + w - k, t + h], [l - k, t + h]]) + " Z"} className="qfig-line is-box" />
    ) : it.box === "decision" ? (
      <path d={straightPath([[cx, t], [l + w, cy], [cx, t + h], [l, cy]]) + " Z"} className="qfig-line is-box" />
    ) : (
      <g>
        <rect x={l} y={t} width={w} height={h} className="qfig-line is-box" />
        {it.box === "subroutine" && <path d={`M${l + 6} ${t} V${t + h} M${l + w - 6} ${t} V${t + h}`} className="qfig-line is-thin" />}
      </g>
    );
  const lines = (it.text ?? "").split("\n");
  return (
    <g>
      {shape}
      <text x={cx} y={cy - ((lines.length - 1) * 11) / 2 + 3.5} textAnchor="middle" className="qfig-label is-small is-mono">
        {lines.map((ln, i) => (
          <tspan key={i} x={cx} dy={i ? 11 : 0}>
            {ln}
          </tspan>
        ))}
      </text>
    </g>
  );
}

function straightPath(pts: [number, number][]): string {
  return pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
}

/** A smooth curve through the points (Catmull–Rom turned into Bézier segments). */
function smoothPath(p: [number, number][]): string {
  if (p.length < 3) return straightPath(p);
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] ?? p[i];
    const b = p[i];
    const c = p[i + 1];
    const e = p[i + 2] ?? c;
    const c1 = [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6];
    const c2 = [c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`;
  }
  return d;
}

/** A zigzag spring between two points. */
function springPath([x1, y1, x2, y2]: [number, number, number, number]): string {
  const n = 10;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const pts: [number, number][] = [[x1, y1]];
  for (let i = 1; i < n; i++) {
    const t = i / n;
    const side = i % 2 ? 5 : -5;
    pts.push([x1 + dx * t + nx * side, y1 + dy * t + ny * side]);
  }
  pts.push([x2, y2]);
  return straightPath(pts);
}

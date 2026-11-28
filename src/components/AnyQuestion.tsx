import type { Question } from "../content/schema";
import { Mcq, Written } from "./Questions";
import { Numeric, Plot } from "./Practical";
import { Forces, Particles, Sketch } from "./Diagrams";
import { Grid, Order, Tap, Trace, Typed } from "./Typed";

/** Renders any question kind: multiple choice, written, typed number, graph plotting, sketch, force diagram or particle diagram. */
export function AnyQuestion({
  q,
  topicId,
  label,
  hints,
  rows,
  onDone,
}: {
  q: Question;
  topicId: string;
  label?: string;
  hints?: boolean;
  rows?: number;
  onDone: (correct?: boolean) => void;
}) {
  switch (q.kind) {
    case "mcq":
      return <Mcq q={q} topicId={topicId} label={label} hints={hints} onDone={onDone} />;
    case "written":
      return <Written q={q} topicId={topicId} label={label} hints={hints} rows={rows} onDone={onDone} />;
    case "numeric":
      return <Numeric q={q} topicId={topicId} label={label} onDone={onDone} />;
    case "plot":
      return <Plot q={q} topicId={topicId} label={label} onDone={onDone} />;
    case "sketch":
      return <Sketch q={q} topicId={topicId} label={label} onDone={onDone} />;
    case "forces":
      return <Forces q={q} topicId={topicId} label={label} onDone={onDone} />;
    case "particles":
      return <Particles q={q} topicId={topicId} label={label} onDone={onDone} />;
    case "typed":
      return <Typed q={q} topicId={topicId} label={label} onDone={onDone} />;
    case "grid":
      return <Grid q={q} topicId={topicId} label={label} onDone={onDone} />;
    case "trace":
      return <Trace q={q} topicId={topicId} label={label} onDone={onDone} />;
    case "tap":
      return <Tap q={q} topicId={topicId} label={label} onDone={onDone} />;
    case "order":
      return <Order q={q} topicId={topicId} label={label} onDone={onDone} />;
  }
}

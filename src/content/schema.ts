import type { IdeaKind } from "../courses/english-usage/idea-checks";
/**
 * Content schema for every topic.
 *
 * Text fields support two light formats:
 *   **bold**        -> bold text
 *   $F = ma$        -> inline maths (KaTeX)
 *
 * Every question has an `id` that must be unique across the whole site,
 * because progress and the review queue are stored by question id.
 * Convention: "<topicId>.<short-name>", e.g. "inertia.bus-brake".
 */

export interface Option {
  text: string;
  correct?: boolean;
  /** Shown when this option is picked. Use it to address the specific wrong idea. */
  feedback?: string;
}

/* ---------- Figures in questions (drawn as SVG from data) ---------- */

/** A graph with axes; points are in data units, y upwards. */
export interface FigureGraph {
  type: "graph";
  x: { label: string; max: number; min?: number; ticks?: number[] };
  y: { label: string; max: number; min?: number; ticks?: number[] };
  /** Lines through points; `smooth` draws a curve through them. */
  lines: { points: [number, number][]; smooth?: boolean; dashed?: boolean; accent?: boolean }[];
  /** Text (plain, no $ maths) at data positions, optionally with a dot. */
  labels?: { at: [number, number]; text: string; dot?: boolean; anchor?: "start" | "middle" | "end" }[];
  /** Dashed guides from a point down to the x-axis and across to the y-axis. */
  guides?: [number, number][];
}

/** A diagram in its own units (x right, y down), e.g. 0–200 by 0–120. */
export interface FigureScene {
  type: "scene";
  w: number;
  h: number;
  items: SceneItem[];
}

export type SceneItem =
  | { line: [number, number, number, number]; arrow?: boolean; dashed?: boolean; accent?: boolean; thin?: boolean }
  | { poly: [number, number][]; closed?: boolean; fill?: "soft" | "hatch"; dashed?: boolean; accent?: boolean }
  | { circle: [number, number, number]; fill?: "soft" | "solid" }
  | { spring: [number, number, number, number] }
  | { text: string; at: [number, number]; anchor?: "start" | "middle" | "end"; small?: boolean; mono?: boolean }
  /** A logic gate symbol in a 40 × 30 box (or w × h) with its top-left at `at`; inputs left, output right. */
  | { gate: "NOT" | "AND" | "OR" | "NAND" | "NOR" | "XOR"; at: [number, number]; w?: number; h?: number }
  /** A flowchart shape centred at `at`, with its text (lines split by "\n"). */
  | { box: "terminator" | "process" | "io" | "decision" | "subroutine"; at: [number, number]; w: number; h: number; text?: string };

export interface Figure {
  /** What the figure shows, in words: read by screen readers and given to the answer checker. */
  alt: string;
  /** One panel, or several labelled (a), (b), (c)… for "which graph is correct?" questions. */
  panels: (FigureGraph | FigureScene)[];
}

export interface McqQuestion {
  kind: "mcq";
  id: string;
  question: string;
  options: Option[];
  figure?: Figure;
  /** Set by the app (not in content) for a case-study part shown on its own, e.g. in Review. */
  context?: string;
  /** Text read aloud by a Listen button (pronunciation questions): the browser's own speech. */
  say?: string;
}

export interface WrittenQuestion {
  kind: "written";
  id: string;
  question: string;
  modelAnswer: string;
  figure?: Figure;
  /** Marks for a part of a structured question (shown as [n]). */
  marks?: number;
  /** Set by the app (not in content) for a structured-question part shown on its own, e.g. in Review. */
  context?: string;
  /** For a calculation: a mark scheme, so it is marked on the device (working + final answers). */
  calc?: CalcScheme;
  /** The answer is pseudocode or program code: a code-style answer box (the model answer may end with an example program in ``` lines). */
  code?: boolean;
  /** A word limit (e.g. the 120-word summary): the answer box shows a live word count. */
  wordLimit?: number;
  /**
   * The text the answer must not copy from: after checking, phrases lifted from it are shown. In a lesson,
   * "text" means the lesson's most recent read screen.
   */
  source?: string;
  /** After checking, offer a redraft beside the first attempt and the model answer. */
  redraft?: boolean;
}

/**
 * The mark scheme for a written calculation (Cambridge style), marked on the device by
 * `src/lib/calc.ts`. Each answer is worth 1 mark (A1, or B1 for a choice) and each method step 1 mark
 * (C1); together they add up to the question's marks.
 */
export interface CalcScheme {
  answers: CalcAnswer[];
  method?: CalcStep[];
}

export type CalcAnswer =
  | {
      /** What is asked for, e.g. "Acceleration". */
      label: string;
      /** The exact value (not rounded), in `unit`. */
      value: number;
      /** The unit of `value`; any equivalent unit is accepted (1.6 km for 1600 m). Omit for a pure number. */
      unit?: string;
      /** The question fixes the unit ("in mm"), so it is shown beside the box instead of typed. */
      unitGiven?: boolean;
      /** Extra accepted difference (same unit), beyond rounding to her significant figures and 1%. */
      tol?: number;
      /** The sign matters (a velocity in a stated direction). Otherwise sizes are compared. */
      signed?: boolean;
      /**
       * Error carried forward: the value worked out from her own earlier answers, as an expression in
       * p1, p2 … (her first answer to part 1, 2 … of this question) and a1, a2 … (her earlier answers in
       * this part), e.g. "p2 / 20".
       */
      ecf?: string;
    }
  | {
      label: string;
      /** A decision (B1), e.g. ["It floats", "It sinks"]. */
      choices: string[];
      correct: number;
      /** The choice that follows from her own values, e.g. "a1 < 1030 ? 0 : 1". */
      ecf?: string;
    };

/** A method mark (C1): found in her working by any of these. */
export interface CalcStep {
  /** What earns it, shown in the breakdown, e.g. "Uses a = Δv ÷ Δt". */
  text: string;
  /** An equation, in any form, from `EQUATIONS` in `src/lib/calc.ts`. */
  eq?: string;
  /** A correct substitution such as "47.5/25" (numbers by value; a product either way round). */
  sub?: string | string[];
  /** A correct intermediate value, e.g. 15 for Δv = 15 m/s. */
  value?: number;
  /** An intermediate value worked from her earlier answers (error carried forward), e.g. "p1 * 9.8". */
  ecf?: string;
  /** Which answer (0-based) this step leads to; a right answer earns its steps. Default 0. */
  for?: number;
}

/**
 * A typed numerical answer, marked on the spot like a mark scheme: the value (within `tolerance`),
 * the unit, and the precision (decimal places for an instrument reading, or significant figures for a
 * calculated result). Used for practical-paper readings and calculations.
 */
export interface NumericQuestion {
  kind: "numeric";
  id: string;
  question: string;
  figure?: Figure;
  answer: number;
  /** Largest accepted difference from `answer` (same units). */
  tolerance: number;
  /** The expected unit as written in answers, e.g. "cm³"; omit for a pure number. */
  unit?: string;
  /** Other accepted spellings of the unit, e.g. ["ml"]. */
  units?: string[];
  /** Exact number of decimal places expected (for readings, e.g. 1 for "23.5 cm"). */
  decimals?: number;
  /** Accepted range of significant figures for a calculated result, e.g. [2, 3]. */
  sigFigs?: [number, number];
  /** The worked answer, shown after an attempt. */
  explanation: string;
  /** Marks for a part of a structured question. */
  marks?: number;
  context?: string;
}

/**
 * Plot a graph from a table (practical paper): place the points, draw the best-fit line, then
 * find the gradient. Axes and scales are given. Marked on the spot: points within half a small
 * square, the line close to the best fit, the gradient within 5% (with its unit).
 */
export interface PlotQuestion {
  kind: "plot";
  id: string;
  question: string;
  /** Data to plot: x and y values. */
  points: [number, number][];
  /** The table as recorded, keeping trailing zeros (e.g. "0.020"); defaults to the numbers. */
  table?: [string, string][];
  x: { label: string; max: number; step: number; min?: number };
  y: { label: string; max: number; step: number; min?: number };
  /** Small squares per major step on each axis (default 5). */
  minor?: number;
  /**
   * If set, the student first chooses the value of one large square on each axis from these options
   * (the grid has `squares` large squares per axis), as on the practical paper.
   */
  scaleChoices?: { x: number[]; y: number[]; squares: [number, number] };
  /** Unit of the gradient, e.g. "N/cm"; omit when the gradient has no unit (a ratio). */
  gradientUnit?: string;
  /** What the gradient means, shown in feedback, e.g. "the spring constant". */
  gradientMeaning: string;
  explanation: string;
  context?: string;
}

/** One stretch of a sketched graph, between two x values, and the shape it should have. */
export interface SketchSegment {
  from: number;
  to: number;
  shape: "rise" | "fall" | "flat" | "rise-flattening" | "rise-steepening" | "fall-flattening" | "fall-steepening";
  /** How the feedback describes this stretch, e.g. "speed increasing, more and more slowly". */
  label: string;
}

/**
 * Sketch a graph on given axes (theory papers' "sketch" questions). Drawn freehand, marked on the
 * spot by its key features: where it starts, and the shape of each stretch.
 */
export interface SketchQuestion {
  kind: "sketch";
  id: string;
  question: string;
  x: { label: string; max: number; min?: number; ticks?: number[] };
  y: { label: string; max: number; min?: number; ticks?: number[] };
  segments: SketchSegment[];
  /** Points the sketch must pass near, e.g. the origin. Tolerances are in data units. */
  through?: { x: number; y: number; tolX: number; tolY: number; label: string }[];
  /** A correct sketch, shown after the attempt: straight lines through these points, or a smooth curve. */
  model: [number, number][];
  modelSmooth?: boolean;
  explanation: string;
  context?: string;
}

/**
 * Draw the forces on an object (a free-body diagram): for each force, a name, a direction and a size.
 * Directions are one of eight (0 = right, 90 = up, 180 = left, 270 = down, and the diagonals).
 */
export interface ForcesQuestion {
  kind: "forces";
  id: string;
  question: string;
  /** The object, drawn as a scene; arrows start from `origin` (scene units). */
  scene: FigureScene;
  origin: [number, number];
  /** Force names to choose from (some may be wrong), e.g. "weight", "air resistance". */
  names: string[];
  expected: { name: string; angle: number }[];
  /** Size relations to check, e.g. { larger: "weight", smaller: "air resistance" } or equal. */
  sizes?: { a: string; b: string; relation: "larger" | "equal" }[];
  explanation: string;
  alt: string;
  context?: string;
}

/**
 * Draw the particles of a solid, liquid or gas in a box (theory papers' "complete the diagram to show
 * the arrangement of particles"). Tap to place or remove particles; marked on the spot for separation,
 * arrangement and number of particles (`src/lib/particles.ts`).
 */
export interface ParticlesQuestion {
  kind: "particles";
  id: string;
  question: string;
  state: "solid" | "liquid" | "gas";
  /** Fewest particles a full answer needs (default 9 for a solid or liquid, 5 for a gas). */
  min?: number;
  explanation: string;
  context?: string;
}

/** One typed answer box: a binary, hexadecimal or denary number, or a short word. */
export interface TypedField {
  /** Shown beside the box, e.g. "Binary" or "(i) 45". */
  label?: string;
  /** Accepted answers, compared after normalising (spaces removed; hex in capitals). */
  answers: string[];
  /**
   * "config": an electronic configuration such as 2,8,3 (any separators: commas, dots or spaces).
   * "logic": a logic expression such as (A AND B) OR NOT C, marked by its truth table, so any
   * equivalent expression is accepted.
   * "text": a word, compared ignoring capitals. "sentence" (English): a corrected word or sentence, where
   * capitals and punctuation count (curly and straight quotes are treated alike).
   */
  format: "binary" | "hex" | "denary" | "text" | "config" | "logic" | "sentence";
  /** Binary answers must have exactly this many bits (leading zeros included). */
  bits?: number;
}

/**
 * Typed answers marked exactly (Computer Science conversions, register contents, check digits):
 * one mark per box. Tests score the share of boxes right.
 */
export interface TypedQuestion {
  kind: "typed";
  id: string;
  question: string;
  fields: TypedField[];
  explanation: string;
  figure?: Figure;
  /** Marks for a part of a structured question (one per box by default). */
  marks?: number;
  context?: string;
}

/**
 * A tick-box table ("Tick one box in each row"): rows of statements, columns of choices.
 * Each row's answer is one column index, or several when `multi` (tick all that apply).
 * Marked by rows; marks default to one per row, else scaled (e.g. 5 rows for 4 marks).
 */
export interface GridQuestion {
  kind: "grid";
  id: string;
  question: string;
  columns: string[];
  rows: { label: string; answer: number[] }[];
  multi?: boolean;
  explanation: string;
  figure?: Figure;
  marks?: number;
  context?: string;
}

/**
 * A table to complete: a trace table (dry run of an algorithm), a truth table, or the output of an SQL
 * query. `rows` is the table as printed: a string is a given cell, null a cell she fills in. `answer`
 * is the completed table ("" for a cell that should stay blank).
 * Marked like a mark scheme: by column (each column's entries, in order, ignoring blank cells: the usual
 * trace-table scheme), or by cells (`perMark` correct cells earn one mark: the usual truth-table scheme).
 */
export interface TraceQuestion {
  kind: "trace";
  id: string;
  question: string;
  columns: string[];
  rows: (string | null)[][];
  answer: string[][];
  markBy?: "column" | "cells";
  /** Cells per mark when marked by cells (default: spread evenly over the marks). */
  perMark?: number;
  explanation: string;
  figure?: Figure;
  marks?: number;
  context?: string;
}

/**
 * "Tap the word(s)" (English): find the adverb, the word that shows fear, the mistake. `text` is the
 * sentence or passage with each word to find in [square brackets]; every word can be tapped. Marked on
 * the device: one mark per word found, minus one for each wrong tap (so tapping everything doesn't pay),
 * scaled to `marks` (default: one per word to find).
 */
export interface TapQuestion {
  kind: "tap";
  id: string;
  question: string;
  text: string;
  explanation: string;
  figure?: Figure;
  marks?: number;
  context?: string;
}

/**
 * Put the words in order (English): the words of `answers[0]` are shown as shuffled tiles; the learner taps them into
 * a sentence. The final . ? or ! is shown fixed at the end. Any answer in `answers` counts (same words, other orders).
 */
export interface OrderQuestion {
  kind: "order";
  id: string;
  question: string;
  answers: string[];
  explanation: string;
  marks?: number;
  context?: string;
}

export type Question = McqQuestion | WrittenQuestion | NumericQuestion | PlotQuestion | SketchQuestion | ForcesQuestion | ParticlesQuestion | TypedQuestion | GridQuestion | TraceQuestion | TapQuestion | OrderQuestion;

/** Real-life puzzle that opens the topic. */
export interface HookScreen {
  type: "hook";
  messages: string[];
  question: McqQuestion;
  /** Tutor messages shown after she answers. */
  after?: string[];
}

/** She commits to an answer before the idea is explained. */
export interface PredictScreen {
  type: "predict";
  messages?: string[];
  question: McqQuestion;
  after?: string[];
}

/**
 * A full text to read (English: a Paper 1 Text A or B). Once shown, it stays one tap away for the rest of the
 * lesson. Paragraphs are separated by blank lines.
 */
export interface ReadScreen {
  type: "read";
  /** e.g. "Text B". */
  label: string;
  title: string;
  /** What to do, e.g. "Read it once for the gist: about three minutes." */
  intro?: string;
  text: string;
  /** The exam task on this text, shown under it. */
  task?: string;
}

/**
 * A lesson's notes as one readable page (English "notes, then a workshop" lessons). Each section's text is
 * paragraphs and "- " bullet lines; a tone makes it a worked example, a tip or a mistakes box.
 */
export interface NotesScreen {
  type: "notes";
  sections: {
    heading: string;
    text: string;
    tone?: "example" | "tip" | "mistake";
    /** Word ladders drawn after the text: steps from mild to strong (Say it better, Unit 15). */
    ladders?: { name: string; steps: string[]; /** End labels, default "mild → strong". */ key?: string }[];
  }[];
}

/** Listen-and-repeat practice: each line can be heard (and, where the browser can, said and checked). Not marked. */
export interface SpeakScreen {
  type: "speak";
  id: string;
  prompt: string;
  lines: string[];
}

/** A divider that starts a new part of the lesson, e.g. "Workshop". */
export interface PartScreen {
  type: "part";
  title: string;
  intro?: string;
}

/** A question of any kind tried in the middle of the lesson (tap, type, sort…), with optional lead-in messages. */
export interface TryScreen {
  type: "try";
  messages?: string[];
  label?: string;
  question: Question;
}

/** One stretch of a text in a highlight task. */
export interface HighlightSegment {
  text: string;
  /** Starts a new paragraph. */
  para?: boolean;
  /** Which relevant idea (1, 2, …) it gives; "support" segments only back up an idea already stated. */
  idea?: number;
  kind: "idea" | "support" | "other";
  /** Why it is or isn't relevant: shown when she picks it, or misses an idea. */
  note: string;
}

/** Tap every part of a full text that answers the question; marked by idea, on the device. */
export interface HighlightScreen {
  type: "highlight";
  id: string;
  prompt: string;
  segments: HighlightSegment[];
  /** Short names of the ideas, in order ("saves money"…), shown in the results. */
  ideas: string[];
  /** "errors": a proofreading task: the ideas are mistakes to find, and every found mistake shows its correction. */
  mode?: "ideas" | "errors";
}

/** Example answers to judge like an examiner, then compare with the examiner's verdicts. */
export interface SamplesScreen {
  type: "samples";
  id: string;
  prompt: string;
  /** Rating choices, weakest first, e.g. ["Weak", "Middle", "Strong"]. */
  scale: string[];
  samples: { name: string; text: string; level: number; verdict: string }[];
}

/** Tutor talks, one short message at a time. */
export interface ChatScreen {
  type: "chat";
  messages: string[];
}

/** The formal name, law or formula, introduced after the idea lands. */
export interface NameItScreen {
  type: "name-it";
  intro?: string;
  term: string;
  statement: string;
  /** KaTeX source, without $ signs. */
  formula?: string;
}

/** A question where the intuitive answer is wrong. */
export interface TrapScreen {
  type: "trap";
  messages?: string[];
  question: McqQuestion;
  after?: string[];
}

/** An animation or interactive diagram, looked up by name in components/visuals. */
export interface VisualScreen {
  type: "visual";
  visual: string;
  caption: string;
}

/** A solved numerical. The problem appears, then one step per Continue. */
export interface WorkedScreen {
  type: "worked";
  problem: string;
  steps: string[];
  /** The final answer, highlighted. */
  answer: string;
}

/**
 * A derivation the exam may ask for. Shown collapsed ("Show the derivation"),
 * so students who only need the result can skip it.
 */
export interface DerivationScreen {
  type: "derivation";
  /** What is being derived, e.g. "Period of a simple pendulum". */
  title: string;
  steps: string[];
  /** KaTeX source (no $ signs) of the final result. */
  result?: string;
}

/** She explains in her own words, then compares with a model answer. */
export interface ExplainItScreen {
  type: "explain-it";
  id: string;
  prompt: string;
  modelAnswer: string;
}

/** NCERT: 1-mark, assertion–reason, short-answer, challenge. Cambridge: mcq, structured, practical. */
export type ExamFormat = "1-mark" | "assertion-reason" | "short-answer" | "challenge" | "mcq" | "structured" | "practical" | "tap" | "fix" | "sort" | "writing";

/** Lesson exam screens: multiple-choice and written questions, plus English's tap, correct-it and sort questions. */
export type ExamQuestion = (McqQuestion | WrittenQuestion | TapQuestion | TypedQuestion | GridQuestion | OrderQuestion) & { format: ExamFormat };

/** Board-exam-style questions. */
export interface ExamScreen {
  type: "exam";
  questions: ExamQuestion[];
}

/** Two or three lines worth remembering. */
export interface RecapScreen {
  type: "recap";
  points: string[];
}

/**
 * The last screen of every topic: revision notes written for the exam.
 * Also shown on the Notes page, so it must make sense on its own.
 */
export interface CheatSheetScreen {
  type: "cheatsheet";
  /** Definitions worded the way a board answer expects. */
  definitions?: { term: string; meaning: string }[];
  /** KaTeX source (no $ signs) plus what it means or when to use it. */
  /** KaTeX source (no $ signs), what it means, and optionally its SI unit and dimensions. */
  formulas?: { tex: string; note: string; units?: string }[];
  /** Short facts worth remembering. */
  points: string[];
  /** Typical wrong ideas, phrased as "Don't…". */
  mistakes?: string[];
  /** What examiners look for. */
  examTips?: string[];
}

/**
 * A listening passage (Say It Well listening lessons): read aloud by the browser's voices, words hidden until
 * the learner asks. Lines written "Name: text" are a conversation; each speaker gets their own voice.
 */
export interface ListenScreen {
  type: "listen";
  id: string;
  title: string;
  intro?: string;
  lines: string[];
  /** Speaking speed (default 0.95; 0.85 for early stages). */
  rate?: number;
}

/**
 * A writing task (Say It Well writing lessons, docs/writing.md): a plan frame, a text box with a word target,
 * the free writing checker, a self-check list, then a redraft against the model. Drafts are kept with progress.
 */
export interface WriteScreen {
  type: "write";
  id: string;
  task: string;
  /** Word target, e.g. [80, 120]. */
  target?: [number, number];
  /** Work writing: the checker looks at tone, greeting and close. */
  work?: boolean;
  /** Text being summarised: the checker points out phrases copied from it. */
  source?: string;
  /** Plan slots shown before writing: a label and a hint each. */
  frame?: { label: string; hint: string }[];
  /** Parts the checker looks for: a pattern and the question to ask if it's missing. */
  parts?: { label: string; pattern: RegExp; missing: string }[];
  /** Kind of piece for the ideas and structure checks (docs/ideas.md). */
  ideas?: IdeaKind;
  /** Self-check questions the learner ticks. */
  checklist: string[];
  /** A model answer, paragraph by paragraph. */
  model: string[];
}

/**
 * A speaking task with the free speaking coach (docs/giving-a-talk.md): the learner talks aloud; the browser's speech
 * recognition writes down what it hears; the coach shows time, speed, fillers and checker findings; the learner can
 * record and play back their voice (nothing is uploaded), listen to a model and tick a self-check list.
 */
export interface TalkScreen {
  type: "talk";
  id: string;
  task: string;
  /** Target length in seconds, e.g. [45, 90]. */
  seconds?: [number, number];
  /** Lines read aloud before she speaks (a question from the audience, someone in a discussion): "Name: text". */
  ask?: string[];
  /** A cue card: a label and a few key words for each part. */
  cues?: { label: string; hint: string }[];
  /** Parts the coach listens for: a pattern and the question to ask if it's missing. */
  parts?: { label: string; pattern: RegExp; missing: string }[];
  /** Kind of talk for the ideas and structure checks (docs/ideas.md). */
  ideas?: IdeaKind;
  checklist: string[];
  /** A model talk, read aloud by the browser and shown line by line. */
  model: string[];
}

export type Screen =
  | TalkScreen
  | WriteScreen
  | ListenScreen
  | SpeakScreen
  | NotesScreen
  | PartScreen
  | ReadScreen
  | TryScreen
  | HighlightScreen
  | SamplesScreen
  | HookScreen
  | PredictScreen
  | ChatScreen
  | NameItScreen
  | TrapScreen
  | VisualScreen
  | WorkedScreen
  | DerivationScreen
  | ExplainItScreen
  | ExamScreen
  | RecapScreen
  | CheatSheetScreen;

/** Difficulty levels used by board-paper designs (easy 15%, average 70%, difficult 15%). */
export type PracticeLevel = "easy" | "average" | "difficult";

/**
 * A question for the chapter's practice bank, in the board paper's forms (1, 2, 3 or 5 marks).
 * Stored with the topic it tests, so Review, answer checking and hints work as for any question.
 * Rule: per chapter, 2 questions for every marks × level combination of the subject's paper.
 */
export type PracticeQuestion = Question & {
  marks: number;
  level: PracticeLevel;
  /**
   * "assertion-reason" for 1-mark A–R questions (use `ar()` for the options).
   * Cambridge question categories: definition, short answer, calculation, descriptive, practical.
   */
  form?: "assertion-reason" | CategoryForm;
  /** Cambridge: Supplement (Extended-tier) content, not tested on Core papers. */
  extended?: boolean;
};

/** Question categories used for Cambridge practice banks (MCQ and structured are their own forms). */
/** English adds "tap" (find words in a text), "fix" (type the correction) and "writing" (extended writing). */
export type CategoryForm = "definition" | "short" | "calculation" | "descriptive" | "practical" | "diagram" | "table" | "trace" | "code" | "tap" | "fix" | "writing";

/**
 * A case-study question: a passage (and figure) with several parts.
 * NCERT case studies have 4 multiple-choice parts (1 mark each). Cambridge structured questions
 * (`form: "structured"`) have written parts, each with its own `marks`, like a theory-paper question.
 * IGCSE English "full" questions are a whole exam question: a long text with all its sub-questions.
 */
export interface PracticeCase {
  kind: "case";
  id: string;
  marks: number;
  level: PracticeLevel;
  passage: string;
  figure?: Figure;
  /** Part ids are "<case id>-1", "<case id>-2", … */
  parts: (McqQuestion | WrittenQuestion | NumericQuestion | TypedQuestion | GridQuestion | TraceQuestion | TapQuestion)[];
  form?: "structured" | "full";
  /** Part labels as the paper prints them, e.g. "(b)(i)"; default (a), (b), … */
  labels?: string[];
  extended?: boolean;
}

export type PracticeItem = PracticeQuestion | PracticeCase;

export interface Topic {
  id: string;
  title: string;
  /** One line shown in topic lists. */
  summary: string;
  minutes: number;
  screens: Screen[];
  /** Practice-bank questions for this topic (shown on the chapter's Practice page, not in the lesson). */
  practice?: PracticeItem[];
}

export interface Chapter {
  id: string;
  /** Chapter number: NCERT chapter (rationalised syllabus), or a syllabus section such as "1.2". */
  number: number | string;
  /** Syllabus unit the chapter belongs to, e.g. "1 Motion, forces and energy" (shown as a heading). */
  unit?: string;
  title: string;
  /** Phase D route (docs/vision.md): route chapters open after the one path, and each route's chapters lock only
   *  behind the path and earlier chapters of the same route, never behind the other route. */
  route?: "casual" | "formal" | "pack";
  topics: Topic[];
  /** Titles of topics not written yet, shown as "Coming soon". */
  upcoming?: string[];
}

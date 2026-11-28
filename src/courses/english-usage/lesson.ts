import type { HighlightSegment, NotesScreen, ReadScreen, Screen, TalkScreen, Topic, WriteScreen } from "./schema";

/**
 * Builds a General English lesson in the usual shape (docs/english.md): notes, the summary box, then a workshop
 * (two choose questions, a find-the-mistakes message, two sentences to fix), Teach it, and a quick check.
 * Use it as `export const x: Topic = { id: "…", ...usageLesson("…", {…}) }` so the manifest still finds the id.
 * Question ids are made from the topic id: "<id>.w-<name>" in the workshop, "<id>.exam-…" in the quick check.
 */
type Opt = [text: string, feedback: string];
interface Spec {
  title: string;
  summary: string;
  notes: NotesScreen["sections"];
  sheet: { definitions: { term: string; meaning: string }[]; points: string[]; mistakes: string[]; tip: string };
  /** `say`: a Listen button reads this aloud (pronunciation questions). */
  choose: { name: string; question: string; right: Opt; wrong: Opt[]; say?: string }[];
  /** Listen-and-repeat lines (pronunciation lessons). */
  speak?: { prompt: string; lines: string[] };
  message?: { prompt: string; segments: HighlightSegment[]; ideas: string[] };
  /** Put the words in order: `answers[0]` is the model; others are accepted orders of the same words. */
  orders?: { name: string; question: string; answers: string[]; why: string }[];
  fixes?: { name: string; question: string; answers: string[]; why: string }[];
  /** Reading lessons: the text, shown at the start of the workshop and then docked one tap away. */
  read?: Omit<ReadScreen, "type">;
  /** Listening lessons: the passage, read aloud at the start of the workshop ("Name: text" lines for conversations). */
  listen?: { title: string; intro?: string; lines: string[]; rate?: number };
  /** Writing lessons: the task, after the choose questions (docs/writing.md). */
  write?: Omit<WriteScreen, "type" | "id">;
  /** Speaking tasks with the speaking coach, after the write task (docs/giving-a-talk.md). */
  talk?: Omit<TalkScreen, "type" | "id">;
  /** Workshop intro, if not the default. */
  workshop?: string;
  teach: { prompt: string; model: string };
  exam: {
    sort: { question: string; columns: string[]; rows: [string, number][]; why: string };
    tap: { question: string; text: string; why: string };
    /** format "text" marks a single word (no capital or full stop needed); default "sentence". */
    fix: { question: string; answers: string[]; why: string; format?: "text" | "sentence" };
  };
}

export function usageLesson(id: string, s: Spec): Omit<Topic, "id"> {
  const screens: Screen[] = [
    { type: "notes", sections: s.notes },
    { type: "cheatsheet", definitions: s.sheet.definitions, points: s.sheet.points, mistakes: s.sheet.mistakes, examTips: [s.sheet.tip] },
    {
      type: "part",
      title: "Workshop",
      intro: s.workshop ?? "Choose, find the mistakes in a real message, then fix sentences yourself.",
    },
    ...(s.read ? [{ type: "read", ...s.read } as Screen] : []),
    ...(s.listen ? [{ type: "listen", id: `${id}.listen`, ...s.listen } as Screen] : []),
    ...s.choose.map(
      (c): Screen => ({
        type: "try",
        label: "Choose",
        question: {
          kind: "mcq",
          id: `${id}.w-${c.name}`,
          question: c.question,
          options: [{ text: c.right[0], correct: true, feedback: c.right[1] }, ...c.wrong.map(([text, feedback]) => ({ text, feedback }))],
          ...(c.say ? { say: c.say } : {}),
        },
      }),
    ),
    ...(s.speak ? [{ type: "speak", id: `${id}.speak`, prompt: s.speak.prompt, lines: s.speak.lines } as Screen] : []),
    ...(s.write ? [{ type: "write", id: `${id}.write`, ...s.write } as Screen] : []),
    ...(s.talk ? [{ type: "talk", id: `${id}.talk`, ...s.talk } as Screen] : []),
    ...(s.orders ?? []).map(
      (o): Screen => ({
        type: "try",
        label: "Put in order",
        question: { kind: "order", id: `${id}.w-${o.name}`, question: o.question, answers: o.answers, explanation: o.why },
      }),
    ),
    ...(s.message
      ? [{ type: "highlight", id: `${id}.highlight`, mode: "errors", prompt: s.message.prompt, segments: s.message.segments, ideas: s.message.ideas } as Screen]
      : []),
    ...(s.fixes ?? []).map(
      (f): Screen => ({
        type: "try",
        label: "Fix it",
        question: { kind: "typed", id: `${id}.w-${f.name}`, question: f.question, fields: [{ answers: f.answers, format: "sentence" }], explanation: f.why },
      }),
    ),
    { type: "explain-it", id: `${id}.teach`, prompt: s.teach.prompt, modelAnswer: s.teach.model },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: `${id}.exam-sort`,
          question: s.exam.sort.question,
          columns: s.exam.sort.columns,
          rows: s.exam.sort.rows.map(([label, col]) => ({ label, answer: [col] })),
          explanation: s.exam.sort.why,
        },
        { format: "tap", kind: "tap", id: `${id}.exam-tap`, question: s.exam.tap.question, text: s.exam.tap.text, explanation: s.exam.tap.why },
        {
          format: "fix",
          kind: "typed",
          id: `${id}.exam-fix`,
          question: s.exam.fix.question,
          fields: [{ answers: s.exam.fix.answers, format: s.exam.fix.format ?? "sentence" }],
          explanation: s.exam.fix.why,
        },
      ],
    },
  ];
  return { title: s.title, summary: s.summary, minutes: 12, screens };
}

/** A sentence in a find-the-mistakes message: `idea` numbers a mistake (with its correction as the note). */
export const ok = (text: string, note: string, para = false): HighlightSegment => ({ text, note, kind: "other", ...(para ? { para } : {}) });
export const err = (idea: number, text: string, note: string, para = false): HighlightSegment => ({ text, note, idea, kind: "idea", ...(para ? { para } : {}) });

import { site } from "../content/site";
/**
 * Every course on the site, live or coming soon. A live course has a folder
 * next to this file (catalog.ts, chapters/, visuals.tsx, schema.ts).
 *
 * Courses belong to a curriculum (NCERT, later Cambridge) and a level within it
 * (Class 11, IGCSE, AS Level…). A curriculum appears on the site only once it has
 * at least one course, so a new one can be prepared here before launch.
 */
export type Subject = "physics" | "chemistry" | "computer-science" | "english" | "biology" | "mathematics";

export interface Level {
  /** URL id, e.g. "11" or "igcse". */
  id: string;
  /** Shown before the subject, e.g. "Class 11" → "Class 11 Physics". */
  label: string;
}

export interface Curriculum {
  id: "ncert" | "cambridge" | "english";
  /** Short name, e.g. "NCERT". */
  name: string;
  /** What the site offers for this curriculum, e.g. "Class 11 and 12 Physics and Chemistry". */
  offering: string;
  /** Home page eyebrow, e.g. "NCERT · Class 11 & 12". */
  tagline: string;
  /** "class" or "level", for "Choose your class". */
  levelNoun: string;
  levels: Level[];
  /** Heading over a course's chapter list. */
  chapterOrder: string;
  /** Who the AI is talking to, e.g. "students aged 15–17 in India". */
  audience: string;
  /** The syllabus the AI must stay within, e.g. "NCERT syllabus". */
  syllabus: string;
  /** Where everyday examples should come from. */
  examples: string;
  /** Trademark or "not endorsed" line shown in the footer while the curriculum has courses. */
  notice?: string;
  /** False for a section that isn't a school syllabus (Say It Well), so the site doesn't call it one. */
  followsSyllabus?: boolean;
}

export const curricula: Curriculum[] = [
  {
    // Say It Well: practical English for daily life and work, for anyone in India, from learners schooled in a
    // local language to professionals. Not a school syllabus; explanations stay in English (no local-language versions).
    id: "english",
    name: site.name,
    offering: "Practical English for everyday life and work",
    tagline: site.name,
    levelNoun: "course",
    levels: [{ id: "all", label: "" }],
    chapterOrder: "Course order",
    audience: "learners in India, from those schooled in a local language to working professionals, who want to use English correctly and confidently in daily life and at work",
    syllabus: "everyday and professional English usage",
    examples: "everyday life and work in India (offices, trains, phones, shops, family, cricket)",
    followsSyllabus: false,
  },
];

export interface Course {
  /** Folder name and URL id, e.g. "physics-11". */
  id: string;
  curriculum: Curriculum["id"];
  /** A level id from the curriculum, e.g. "11". */
  level: string;
  subject: Subject;
  title: string;
  /** Where the course starts and ends, for the course card. */
  span: string;
  status: "live" | "soon";
  /** Topics end with a cheat sheet, so the course has a Notes page. */
  hasNotes: boolean;
  /** The subject's answer checker, who reviews written answers. */
  buddy: Buddy;
  /** Who the AI is talking to, when it differs from the curriculum's audience (e.g. a foundation course). */
  audience?: string;
  /** Difficulty mix of the subject's paper design (easy, average, difficult), used by chapter tests. */
  paperLevels?: [number, number, number];
  /** Names shown for the three difficulty levels; default "Easy", "Average", "Difficult". */
  levelNames?: [string, string, string];
  /**
   * Question forms of one chapter test, in paper order (see `Form` in components/Practice.tsx).
   * Default: the NCERT 27-mark paper (4 MCQ, 2 assertion–reason, 3 × 2, 2 × 3, case study, 5).
   */
  paperBlueprint?: string[];
  /**
   * Timed multiple-choice papers (Cambridge Paper 1/2): a full paper per unit (`questions` in
   * `minutes`) and a shorter timed quiz per chapter (`chapterQuestions`, same time per question).
   */
  mcqPaper?: { questions: number; minutes: number; chapterQuestions: number };
  /**
   * Timed theory paper per unit (Cambridge Paper 3/4): question forms in paper order, timed at
   * `minutesPerMark` (the real paper's pace).
   */
  unitTest?: UnitTestConfig;
  /**
   * Units whose papers differ from the course's defaults (keyed by unit number), e.g. IGCSE Computer
   * Science Unit 2 is Paper 2 (algorithms, trace tables, logic) while Unit 1 is Paper 1.
   */
  byUnit?: Record<number, { paperBlueprint?: string[]; unitTest?: UnitTestConfig }>;
  /** Suggested routes through the units ("Where to start" on the course page), by unit number. */
  paths?: { title: string; who: string; units: number[] }[];
}

export interface UnitTestConfig {
  blueprint: string[];
  minutesPerMark: number;
  /** Which real paper it is like, e.g. "Paper 1 (Computer Systems)". Default: Paper 4 (Extended) or Paper 3 (Core). */
  paper?: string;
  /** The course page's link text, e.g. "Timed Question 1 · Text A and its questions, about 45 minutes". */
  link?: string;
}

export interface Buddy {
  name: string;
  /** Button that starts the check, e.g. "Let's Torque". */
  cta: string;
  /** One line under the button. */
  tagline: string;
}

const quill: Buddy = {
  name: "Quill",
  cta: "Let's Quill",
  tagline: "Quill reads your answer and tells you what's missing",
};

export const courses: Course[] = [
  {
    id: "english-usage",
    curriculum: "english",
    level: "all",
    subject: "english",
    title: site.name,
    span: "Grammar, usage and everyday communication",
    status: "live",
    hasNotes: true,
    buddy: quill,
    levelNames: ["Easy", "Medium", "Difficult"],
    paperLevels: [0.3, 0.4, 0.3],
    // A short chapter test: device-marked questions, then one short explanation.
    paperBlueprint: ["mcq", "mcq", "tap", "tap", "table", "fix", "fix", "short"],
    // A timed unit test mixing every lesson in the unit, so learners must spot which rule applies.
    unitTest: {
      blueprint: ["mcq", "mcq", "mcq", "mcq", "tap", "tap", "tap", "tap", "table", "table", "fix", "fix", "fix", "fix", "short", "short"],
      minutesPerMark: 1,
      paper: "mixing every lesson in the unit",
      link: "Timed unit test · every lesson mixed, about 25 minutes",
    },
    paths: [
      // One path for everyone (owner's choice, 2026-11-16): the units are already in stage order, so the path is
      // every unit in turn. Lessons open one after another (src/lib/locks.ts).
      { title: "Your path", who: "One path from first sentences to everyday conversations, work English, writing, giving a talk and learning on your own. Each lesson opens when you finish the one before. Know some English already? The placement check starts you at the right unit.", units: Array.from({ length: 27 }, (_, i) => i) },
    ],
  },
];

export function findCourse(id: string): Course | undefined {
  return courses.find((c) => c.id === id);
}

export function curriculumOf(c: Course): Curriculum {
  return curricula.find((x) => x.id === c.curriculum)!;
}

export function levelOf(c: Course): Level {
  const cur = curriculumOf(c);
  return cur.levels.find((l) => l.id === c.level) ?? { id: c.level, label: c.level };
}

/** E.g. "Class 11 Physics". */
export function courseName(c: Course): string {
  return `${levelOf(c).label} ${c.title}`.trim();
}

/** Curricula that have at least one course, in order. */
export function activeCurricula(): Curriculum[] {
  return curricula.filter((cur) => courses.some((c) => c.curriculum === cur.id));
}

/** E.g. "Class 11 and 12 Physics and Chemistry", for site-wide text. */
export function siteOffering(): string {
  const list = activeCurricula().map((c) => c.offering);
  return list.length > 1 ? `${list.slice(0, -1).join(", ")}, and ${list[list.length - 1]}` : list[0] ?? "";
}

/** E.g. "the NCERT syllabus", or "the NCERT and Cambridge syllabuses". */
export function syllabusNames(): string {
  const names = activeCurricula()
    .filter((c) => c.followsSyllabus !== false)
    .map((c) => c.name);
  return names.length === 1 ? `the ${names[0]} syllabus` : `the ${names.join(" and ")} syllabuses`;
}

/** A curriculum's levels that have at least one course. */
export function activeLevels(cur: Curriculum): Level[] {
  return cur.levels.filter((l) => courses.some((c) => c.curriculum === cur.id && c.level === l.id));
}

/** For the AI: who it's talking to and what it must stay within. */
export function aiContext(c: Course): { who: string; syllabus: string; examples: string } {
  const cur = curriculumOf(c);
  return {
    who: `${courseName(c)} ${c.audience ?? cur.audience}`,
    syllabus: `the ${levelOf(c).label} ${c.title} ${cur.syllabus}`,
    examples: cur.examples,
  };
}

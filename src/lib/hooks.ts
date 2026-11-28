import { createContext, useContext, useEffect, useState, useSyncExternalStore } from "react";
import { load, subscribe, type Progress } from "./storage";
import type { InfoPage } from "../components/SitePages";

const INFO_PAGES = ["about", "contact", "terms", "privacy", "refunds"];

export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, load);
}

/** The course a lesson, question or visual belongs to. */
export const CourseContext = createContext<string>("");
export const useCourseId = () => useContext(CourseContext);

export type Route =
  /** Home, showing one curriculum's courses at one level (defaults chosen by Home). */
  | { name: "home"; curriculum?: string; level?: string }
  | { name: "course"; course: string }
  | { name: "chapter"; course: string; id: string }
  | { name: "test"; course: string; id: string }
  | { name: "practice"; course: string; id: string }
  /** Timed MCQ paper: `scope` is a chapter id, or "unit-<n>" for a whole syllabus unit. */
  | { name: "mcq"; course: string; scope: string }
  | { name: "unit-test"; course: string; unit: number }
  | { name: "topic"; course: string; id: string }
  | { name: "notes"; course: string; id?: string }
  | { name: "stats"; course: string }
  | { name: "review" }
  /** The word bank and word review. */
  | { name: "words" }
  /** A weekly mix of questions from recently finished lessons. */
  | { name: "mix" }
  /** The Read and listen library: the list, or one article. */
  | { name: "library"; id?: string }
  /** The free writing checker. */
  | { name: "check" }
  /** The Today plan: a daily routine on the path. */
  | { name: "today" }
  /** Free outside sources for more reading and listening. */
  | { name: "more" }
  /** Optional support payments (components/Support.tsx). */
  | { name: "support" }
  /** Reviewer mode switch (not linked anywhere; for the owner and teachers). */
  | { name: "reviewer" }
  /** The portfolio: My work. */
  | { name: "portfolio" }
  /** Real-world missions: the list, or one mission. */
  | { name: "missions"; id?: string }
  /** English at home: the list, the guide ("start") or one scene. */
  | { name: "athome"; id?: string }
  /** Quick-response drills: the list, or one set. */
  | { name: "drills"; id?: string }
  /** Branching role-plays: the list, or one scene. */
  | { name: "roleplays"; id?: string }
  /** Clear speech: listening pairs, word stress and speak-along sets. */
  | { name: "sounds"; id?: string }
  /** Better ideas: the list, or one task. */
  | { name: "ideas"; id?: string }
  /** A stage checkpoint, or its timed test. */
  | { name: "checkpoint"; n: number; test?: boolean }
  /** The placement check. */
  | { name: "placement" }
  | { name: "settings" }
  /** The learner's page: daily goal, XP, badges, account. */
  | { name: "me" }
  | { name: "leaderboard" }
  | { name: "signin" }
  | { name: "info"; page: InfoPage };

function parse(hash: string): Route {
  const [, a, b, c, d, e] = hash.replace(/^#/, "").split("/");
  if (a === "c" && b) {
    if (c === "chapter" && d && e === "test") return { name: "test", course: b, id: d };
    if (c === "chapter" && d && e === "practice") return { name: "practice", course: b, id: d };
    if (c === "mcq" && d) return { name: "mcq", course: b, scope: d };
    if (c === "unit-test" && d && /^\d+$/.test(d)) return { name: "unit-test", course: b, unit: Number(d) };
    if (c === "chapter" && d) return { name: "chapter", course: b, id: d };
    if (c === "topic" && d) return { name: "topic", course: b, id: d };
    if (c === "notes") return { name: "notes", course: b, id: d || undefined };
    if (c === "how-am-i-doing") return { name: "stats", course: b };
    return { name: "course", course: b };
  }
  if (a === "review") return { name: "review" };
  if (a === "words") return { name: "words" };
  if (a === "mix") return { name: "mix" };
  if (a === "library") return { name: "library", id: b || undefined };
  if (a === "check") return { name: "check" };
  if (a === "today") return { name: "today" };
  if (a === "more") return { name: "more" };
  if (a === "support") return { name: "support" };
  if (a === "reviewer") return { name: "reviewer" };
  if (a === "portfolio") return { name: "portfolio" };
  if (a === "missions") return { name: "missions", id: b || undefined };
  if (a === "at-home") return { name: "athome", id: b || undefined };
  if (a === "drills") return { name: "drills", id: b || undefined };
  if (a === "roleplays") return { name: "roleplays", id: b || undefined };
  if (a === "sounds") return { name: "sounds", id: b || undefined };
  if (a === "ideas") return { name: "ideas", id: b || undefined };
  if (a === "checkpoint" && /^\d+$/.test(b ?? "")) return { name: "checkpoint", n: Number(b), test: c === "test" };
  if (a === "placement") return { name: "placement" };
  if (a === "settings") return { name: "settings" };
  if (a === "me") return { name: "me" };
  if (a === "leaderboard") return { name: "leaderboard" };
  if (a === "signin") return { name: "signin" };
  if (INFO_PAGES.includes(a)) return { name: "info", page: a as InfoPage };
  // NCERT keeps its original links (#/class/11); other curricula use #/l/<curriculum>/<level>.
  if (a === "class" && b) return { name: "home", curriculum: "ncert", level: b };
  if (a === "l" && b) return { name: "home", curriculum: b, level: c || undefined };
  return { name: "home" };
}

export function useRoute(): Route {
  const [route, setRoute] = useState(() => parse(location.hash));
  useEffect(() => {
    const onChange = () => {
      const next = parse(location.hash);
      // Switching class on the home page keeps the scroll position.
      setRoute((prev) => {
        if (!(prev.name === "home" && next.name === "home")) window.scrollTo(0, 0);
        return next;
      });
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return route;
}

export const href = {
  home: "#/",
  level: (curriculum: string, level?: string) =>
    curriculum === "ncert" && level ? `#/class/${level}` : `#/l/${curriculum}${level ? `/${level}` : ""}`,
  course: (course: string) => `#/c/${course}`,
  chapter: (course: string, id: string) => `#/c/${course}/chapter/${id}`,
  test: (course: string, id: string) => `#/c/${course}/chapter/${id}/test`,
  practice: (course: string, id: string) => `#/c/${course}/chapter/${id}/practice`,
  mcq: (course: string, scope: string) => `#/c/${course}/mcq/${scope}`,
  unitTest: (course: string, unit: number) => `#/c/${course}/unit-test/${unit}`,
  topic: (course: string, id: string) => `#/c/${course}/topic/${id}`,
  notes: (course: string, id?: string) => (id ? `#/c/${course}/notes/${id}` : `#/c/${course}/notes`),
  stats: (course: string) => `#/c/${course}/how-am-i-doing`,
  review: "#/review",
  words: "#/words",
  mix: "#/mix",
  library: (id?: string) => (id ? `#/library/${id}` : "#/library"),
  check: "#/check",
  today: "#/today",
  more: "#/more",
  support: "#/support",
  portfolio: "#/portfolio",
  missions: (id?: string) => (id ? `#/missions/${id}` : "#/missions"),
  athome: (id?: string) => (id ? `#/at-home/${id}` : "#/at-home"),
  drills: (id?: string) => (id ? `#/drills/${id}` : "#/drills"),
  roleplays: (id?: string) => (id ? `#/roleplays/${id}` : "#/roleplays"),
  sounds: (id?: string) => (id ? `#/sounds/${id}` : "#/sounds"),
  ideas: (id?: string) => (id ? `#/ideas/${id}` : "#/ideas"),
  checkpoint: (n: number) => `#/checkpoint/${n}`,
  checkpointTest: (n: number) => `#/checkpoint/${n}/test`,
  placement: "#/placement",
  settings: "#/settings",
  me: "#/me",
  leaderboard: "#/leaderboard",
  signin: "#/signin",
  info: (page: InfoPage) => `#/${page}`,
};

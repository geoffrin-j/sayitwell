/**
 * What the app imports. Chapter and topic lists come from a small generated
 * manifest; a topic's full screens are downloaded only when it is opened.
 * Each topic is its own content-hashed file, so the browser caches it after
 * the first download (see the headers in netlify.toml).
 */
import { useEffect, useState } from "react";
import manifest from "./manifest.generated.json";
import type { PracticeItem, Question, Topic } from "./schema";

export interface TopicMeta {
  id: string;
  title: string;
  summary: string;
  minutes: number;
  file: string;
}

export interface ChapterMeta {
  id: string;
  number: number | string;
  unit?: string;
  /** Phase D route chapter (see Chapter.route). */
  route?: "casual" | "formal" | "pack";
  title: string;
  topics: TopicMeta[];
  upcoming: string[];
  /** Number of practice-bank questions in the chapter. */
  practice: number;
}

const byCourse = (manifest as { courses: Record<string, { chapters: ChapterMeta[] }> }).courses;

/** Chapters of a live course, in NCERT order. Empty for a course not written yet. */
export function chaptersOf(courseId: string): ChapterMeta[] {
  return byCourse[courseId]?.chapters ?? [];
}

export function topicsOf(courseId: string): TopicMeta[] {
  return chaptersOf(courseId).flatMap((c) => c.topics);
}

export function findTopic(
  courseId: string,
  id: string,
): { topic: TopicMeta; chapter: ChapterMeta } | undefined {
  for (const chapter of chaptersOf(courseId)) {
    const topic = chapter.topics.find((t) => t.id === id);
    if (topic) return { topic, chapter };
  }
  return undefined;
}

/** The chapter this one waits for: the one just before it in course order, skipping route chapters. A route chapter
 *  waits for the last earlier chapter on the path or in its own route, so the Casual and Formal routes both open
 *  after the path and never lock each other. */
export function chapterBefore(chapter: ChapterMeta): ChapterMeta | undefined {
  for (const c of Object.values(byCourse)) {
    const i = c.chapters.findIndex((x) => x.id === chapter.id);
    if (i < 0) continue;
    for (let j = i - 1; j >= 0; j--) {
      const prev = c.chapters[j];
      if (!prev.route) return prev;
      // Work packs are independent of each other: only the same pack's earlier chapters count.
      if (chapter.route === "pack" ? prev.route === "pack" && prev.unit === chapter.unit : prev.route === chapter.route) return prev;
    }
    return undefined;
  }
  return undefined;
}

export function findChapter(courseId: string, id: string): ChapterMeta | undefined {
  return chaptersOf(courseId).find((c) => c.id === id);
}

// One lazy loader per topic file. Vite turns each into a separate chunk.
const loaders = import.meta.glob<Record<string, unknown>>([
  "../courses/*/chapters/**/*.ts",
  "!**/shared.ts",
]);
const loaded = new Map<string, Promise<Topic>>();

/** Downloads a topic once per page load; the browser cache covers later visits. */
export function loadTopic(courseId: string, id: string): Promise<Topic> {
  const key = `${courseId}/${id}`;
  const cached = loaded.get(key);
  if (cached) return cached;
  const meta = findTopic(courseId, id)?.topic;
  const load = meta && loaders[`../courses/${courseId}/chapters/${meta.file}`];
  const p: Promise<Topic> = load
    ? load().then((mod) => {
        const topic = Object.values(mod).find(
          (v): v is Topic => typeof v === "object" && v !== null && (v as Topic).id === id,
        );
        if (!topic) throw new Error(`Topic ${id} missing from ${meta.file}`);
        return topic;
      })
    : Promise.reject(new Error(`Unknown topic ${key}`));
  // Forget a failed download (e.g. offline) so it can be retried.
  p.catch(() => loaded.delete(key));
  loaded.set(key, p);
  return p;
}

export type Loaded<T> = { status: "loading" } | { status: "ready"; value: T } | { status: "error" };

/** Runs a download, and retries it when the connection comes back. */
export function useDownload<T>(key: string | undefined, get: () => Promise<T>): Loaded<T> {
  const [state, setState] = useState<Loaded<T>>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (!key) return;
    let live = true;
    setState({ status: "loading" });
    get().then(
      (value) => live && setState({ status: "ready", value }),
      () => live && setState({ status: "error" }),
    );
    const retry = () => setAttempt((a) => a + 1);
    window.addEventListener("online", retry);
    return () => {
      live = false;
      window.removeEventListener("online", retry);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, attempt]);
  return state;
}

/** React hook: the topic's full content, once downloaded. */
export function useTopic(courseId: string, id: string): Loaded<Topic> {
  return useDownload(`${courseId}/${id}`, () => loadTopic(courseId, id));
}

/** Question ids are "<topicId>.<name>", so the topic is the part before the first dot. */
export function topicIdOf(questionId: string): string {
  return questionId.split(".")[0];
}

/** Every review question in a topic. */
export function questionsOf(topic: Topic): Question[] {
  return [
    ...topic.screens.flatMap((s): Question[] => ("question" in s ? [s.question] : s.type === "exam" ? s.questions : [])),
    ...(topic.practice ?? []).flatMap(practiceQuestions),
  ];
}

/** A practice item's answerable questions: case-study parts carry their passage as context. */
export function practiceQuestions(item: PracticeItem): Question[] {
  if (item.kind !== "case") return [item];
  return item.parts.map((p): Question => ({ ...p, context: item.passage, figure: p.figure ?? item.figure }));
}

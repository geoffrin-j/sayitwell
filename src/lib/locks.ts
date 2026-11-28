import { chapterBefore, findTopic, type ChapterMeta, type TopicMeta } from "../content";
import { courseProgress, load, type CourseProgress } from "./storage";

/**
 * One path for everyone (owner's choice, 2026-11-16): the course is in stage order, and lessons open one at a time.
 * Within a chapter, each lesson opens when the one before it is finished; a chapter's first lesson opens when every
 * lesson in the chapter before it (in course order) is finished. Only the very first lesson is open at the start.
 * A lesson the learner has already started or finished stays open, so older progress (from before locks, from
 * before the reorder, or imported) never loses access.
 * Returns the lesson that must be finished first, or undefined when this one is open.
 */
export function lockedBehind(chapter: ChapterMeta, topicId: string, cp: Pick<CourseProgress, "completed" | "inProgress">): TopicMeta | undefined {
  const i = chapter.topics.findIndex((t) => t.id === topicId);
  if (i < 0 || load().reviewer) return undefined;
  if (cp.completed[topicId] || cp.inProgress[topicId] !== undefined) return undefined;
  // Placement check: path units before the starting unit are open, and the starting unit opens straight away.
  const start = placedUnit();
  if (start > 0 && !chapter.route && unitNumber(chapter) < start) return undefined;
  if (i > 0) {
    const prev = chapter.topics[i - 1];
    return cp.completed[prev.id] ? undefined : prev;
  }
  const before = chapterBefore(chapter);
  if (before && start > 0 && !before.route && unitNumber(before) < start) return undefined;
  return before?.topics.find((t) => !cp.completed[t.id]);
}

/** The unit number in a chapter's unit name ("Unit 12 · …"), or -1. */
export function unitNumber(chapter: ChapterMeta): number {
  const m = /^Unit (\d+)\b/.exec(chapter.unit ?? "");
  return m ? Number(m[1]) : -1;
}

/** Where the placement check started this learner (0 = the beginning). */
export function placedUnit(): number {
  return load().placement?.unit ?? 0;
}

/** Path lessons from the learner's starting unit on: what "next on your path" means after a placement check. */
export function pathFromStart(chapters: ChapterMeta[]): TopicMeta[] {
  const start = placedUnit();
  return chapters.filter((c) => !c.route && unitNumber(c) >= start).flatMap((c) => c.topics);
}

type Seen = Pick<CourseProgress, "completed" | "inProgress">;

/** Started or finished: the learner has opened this lesson. */
export function opened(topicId: string, cp: Seen): boolean {
  return !!cp.completed[topicId] || cp.inProgress[topicId] !== undefined;
}

/** Lessons in these chapters still to finish (in order). A chapter's test, practice questions and its unit's test
 *  open only when this is empty. */
export function unfinished(chapters: ChapterMeta[], cp: Seen): TopicMeta[] {
  return chapters.flatMap((c) => c.topics).filter((t) => !cp.completed[t.id]);
}

/** Whether this lesson can be opened right now (reads saved progress). Used to link only open lessons from results. */
export function isOpenNow(courseId: string, topicId: string): boolean {
  const found = findTopic(courseId, topicId);
  return !!found && !lockedBehind(found.chapter, topicId, courseProgress(load(), courseId));
}

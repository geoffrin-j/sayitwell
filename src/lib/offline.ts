import { useEffect, useState } from "react";
import { loadTopic, type TopicMeta } from "../content";

/**
 * Offline support (owner, 2026-11-18). public/sw.js saves the site's own files as they're used, so the site opens
 * without internet after the first visit, and lessons already opened keep working. This file registers it (live site
 * only: `npm run dev` never uses it, so it can't serve stale files while editing) and fetches the next few lessons
 * ahead of time, so the next lesson is ready on the bus or when the data runs out.
 */

/** How many unfinished lessons ahead are fetched in advance. */
export const LESSONS_AHEAD = 3;

export function registerOffline(): void {
  if (!import.meta.env.PROD || !("serviceWorker" in navigator)) return;
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  });
}

/** Fetches the next lessons in the background (the service worker keeps them). Skipped offline, when the phone asks
 *  to save data, and before the service worker is running (nothing would keep them). */
export function useLessonsAhead(courseId: string, next: TopicMeta[]): void {
  const ids = next
    .slice(0, LESSONS_AHEAD)
    .map((t) => t.id)
    .join(" ");
  useEffect(() => {
    if (!ids || !navigator.onLine || !navigator.serviceWorker?.controller) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return;
    const timer = window.setTimeout(() => {
      for (const id of ids.split(" ")) loadTopic(courseId, id).catch(() => {});
    }, 2000);
    return () => {
      window.clearTimeout(timer);
    };
  }, [courseId, ids]);
}

/** Whether the browser thinks it's online (updates when the connection drops or returns). */
export function useOnline(): boolean {
  const [online, setOnline] = useState(() => navigator.onLine);
  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
    };
  }, []);
  return online;
}

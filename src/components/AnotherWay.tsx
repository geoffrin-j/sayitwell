import { useEffect, useRef, useState } from "react";
import { findCourse } from "../courses/registry";
import { RichText } from "./RichText";

const cache = new Map<string, string>();

async function fetchAnotherWay(courseId: string, topicId: string, screen: number): Promise<string | null> {
  const key = `${courseId}/${topicId}/${screen}`;
  if (cache.has(key)) return cache.get(key)!;
  try {
    const res = await fetch("/api/explain", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ courseId, topicId, screen }),
      signal: AbortSignal.timeout(20000),
    });
    const data = res.ok ? await res.json() : null;
    if (typeof data?.text !== "string") return null;
    cache.set(key, data.text);
    return data.text;
  } catch {
    return null;
  }
}

/**
 * "Explain it another way" under a part of the lesson. The link shows only on the newest
 * message, so the lesson stays quiet; an explanation, once asked for, stays in place.
 */
export function AnotherWay({ courseId, topicId, screen, current }: { courseId: string; topicId: string; screen: number; current: boolean }) {
  const buddy = findCourse(courseId)?.buddy.name ?? "Your guide";
  const [state, setState] = useState<"idle" | "loading" | "shown" | "failed">("idle");
  const [text, setText] = useState("");
  const box = useRef<HTMLDivElement>(null);

  // Bring the new explanation into view above the Continue bar.
  useEffect(() => {
    if (state !== "shown" && state !== "failed") return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    box.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "end" });
  }, [state]);

  async function ask() {
    setState("loading");
    const t = await fetchAnotherWay(courseId, topicId, screen);
    if (t) {
      setText(t);
      setState("shown");
    } else setState("failed");
  }

  if (state === "idle") {
    return current ? (
      <button className="btn-text another-btn" onClick={ask}>
        Explain it another way
      </button>
    ) : null;
  }
  if (state === "loading") {
    return (
      <p className="another-loading muted" role="status" aria-busy="true">
        {buddy} is thinking of another way…
      </p>
    );
  }
  if (state === "failed") {
    return (
      <div className="another" role="status" ref={box}>
        <p>
          <strong>{buddy}:</strong> I can't come up with a new version right now. Read it once more slowly, and the next
          question will show you whether it's landed.
        </p>
        {current && (
          <button className="btn-text" onClick={ask}>
            Try again
          </button>
        )}
      </div>
    );
  }
  return (
    <div className="another" role="status" ref={box}>
      <p className="hint-label">Another way to see it</p>
      {text.split(/\n\s*\n/).map((para, i) => (
        <p key={i}>
          {i === 0 && <strong>{buddy}: </strong>}
          <RichText text={para.trim()} />
        </p>
      ))}
      <p className="buddy-ai-note">Written by AI. If it seems to disagree with the lesson, trust the lesson.</p>
    </div>
  );
}

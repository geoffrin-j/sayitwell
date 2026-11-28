import { useEffect, useRef, useState } from "react";
import { QUESTION_WORDS } from "../content/labels";
import type { WriteScreen } from "../content/schema";
import { checkText, type CheckResult } from "../lib/checker";
import { useProgress } from "../lib/hooks";
import { saveDraft } from "../lib/storage";
import { CheckResults } from "./CheckPage";
import { IdeaReport } from "./Ideas";
import { Redraft } from "./Reading";
import { RichText } from "./RichText";

/**
 * A writing task (docs/writing.md): plan in a frame, write with a live word count, run the free checker, tick the
 * self-check list, then redraft against the model. The draft is saved with progress as she types (never sent
 * anywhere except her own account, if she has one). `onDone` fires once she has checked her draft.
 */
export function WriteTask({ screen, onDone }: { screen: WriteScreen; onDone: () => void }) {
  const p = useProgress();
  const [text, setText] = useState(() => p.drafts?.[screen.id]?.text ?? "");
  const [result, setResult] = useState<CheckResult | null>(null);
  const [ticked, setTicked] = useState<boolean[]>(screen.checklist.map(() => false));
  const [redraft, setRedraft] = useState(false);
  const timer = useRef<number>();

  // Save the draft a moment after she stops typing.
  useEffect(() => {
    window.clearTimeout(timer.current);
    if (!text.trim()) return;
    timer.current = window.setTimeout(() => saveDraft(screen.id, text), 800);
    return () => window.clearTimeout(timer.current);
  }, [text, screen.id]);

  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const [lo, hi] = screen.target ?? [0, 0];
  const check = () => {
    setResult(checkText(text, { target: screen.target, work: screen.work, parts: screen.parts, source: screen.source }));
    onDone();
  };

  return (
    <section className="write-task" aria-label={QUESTION_WORDS.writing}>
      <p className="read-label">Your turn to write</p>
      <p className="question-text">
        <RichText text={screen.task} />
      </p>

      {screen.frame && (
        <details className="write-frame" open={!text.trim()}>
          <summary>Plan it first (a few words for each part)</summary>
          <ol>
            {screen.frame.map((f) => (
              <li key={f.label}>
                <strong>{f.label}:</strong> <RichText text={f.hint} />
              </li>
            ))}
          </ol>
        </details>
      )}

      <textarea
        className="answer-box"
        rows={9}
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          if (result) setResult(checkText(e.target.value, { target: screen.target, work: screen.work, parts: screen.parts, source: screen.source }));
        }}
        aria-label="Your writing"
        disabled={redraft}
      />
      {screen.target && (
        <p className={`word-count${words > hi ? " is-over" : ""}`} aria-live="polite">
          {words} words (aim for {lo}–{hi}){p.drafts?.[screen.id] ? " · draft saved" : ""}
        </p>
      )}

      {!result ? (
        <button className="btn" disabled={words < 5} onClick={check}>
          Check my writing
        </button>
      ) : (
        <>
          <CheckResults result={result} />
          {screen.ideas && <IdeaReport text={text} kind={screen.ideas} />}
          <div className="write-checklist">
            <p className="read-label">Check it yourself</p>
            <ul>
              {screen.checklist.map((c, i) => (
                <li key={i}>
                  <label>
                    <input type="checkbox" checked={ticked[i]} onChange={() => setTicked((t) => t.map((v, k) => (k === i ? !v : v)))} />{" "}
                    <RichText text={c} />
                  </label>
                </li>
              ))}
            </ul>
          </div>
          {!redraft ? (
            <button className="btn btn-quiet" onClick={() => setRedraft(true)}>
              Compare with a model and redraft
            </button>
          ) : (
            <Redraft first={text} model={screen.model} wordLimit={hi || undefined} />
          )}
        </>
      )}
    </section>
  );
}

import { useEffect, useMemo, useState, type KeyboardEvent } from "react";
import type { McqQuestion, WrittenQuestion } from "../content/schema";
import { recordAnswer, recordWritten, saveExplanation } from "../lib/storage";
import { RichText } from "./RichText";
import { Calc } from "./Calc";
import { QuestionFigure } from "./QuestionFigure";
import { codeOf, keyPoints } from "../lib/keyPoints";
import { looksLikeAnswer, quickCovered } from "../lib/quickCheck";
import { useCourseId } from "../lib/hooks";
import { useExam } from "../lib/exam";
import { findCourse, type Buddy } from "../courses/registry";
import { fetchAiHints, localHints, type Hint } from "../lib/hints";
import { labelClass, showsMarks } from "../lib/labels";
import { LiftNote, Redraft } from "./Reading";
import { ListenButton } from "./Speech";

interface Props<Q> {
  q: Q;
  topicId: string;
  label?: string;
  /** Show the hint ladder (exam questions in a topic; not in chapter tests). */
  hints?: boolean;
  /** Height of the answer box (written questions); longer answers need more room. */
  rows?: number;
  /** Called once answered; `correct` says whether it counted as right. */
  onDone: (correct?: boolean) => void;
}

/**
 * Options in a fixed but mixed order for each question (seeded by its id), so the right answer isn't always first
 * in hand-written questions, and the order stays the same every time the question is seen.
 */
export function mixedOptions(q: McqQuestion): McqQuestion {
  let h = 2166136261;
  for (const ch of q.id) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
  const order = q.options.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0;
    h = Math.imul(h ^ (h >>> 13), 3266489909) >>> 0;
    const j = h % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return { ...q, options: order.map((i) => q.options[i]) };
}

export function Mcq({ q: given, topicId, label, hints, onDone }: Props<McqQuestion>) {
  const q = useMemo(() => mixedOptions(given), [given]);
  const courseId = useCourseId();
  const [picked, setPicked] = useState<number | null>(null);
  const [struck, setStruck] = useState<Set<number>>(new Set());
  const [helped, setHelped] = useState(false);
  const answered = picked !== null;
  const option = answered && picked >= 0 ? q.options[picked] : null;
  // Under exam conditions a tap only selects (and can be changed); marking happens at the end.
  const [choice, setChoice] = useState<number | null>(null);
  const exam = useExam(
    q.id,
    () => {
      if (choice !== null) pick(choice, true);
      else {
        setPicked(-1);
        recordAnswer(courseId, q.id, topicId, false);
        onDone(false);
      }
    },
    answered,
  );

  function pick(i: number, force = false) {
    if (!force && (answered || struck.has(i))) return;
    if (exam && !force) {
      setChoice(i);
      return;
    }
    setPicked(i);
    // Right with a hint still comes back in Review, to be done unaided.
    recordAnswer(courseId, q.id, topicId, !!q.options[i].correct && !helped);
    onDone(!!q.options[i].correct);
  }

  return (
    <div className="question">
      {label && <p className={labelClass(label)}>{label}</p>}
      {q.context && (
        <details className="case-context">
          <summary>Read the case study</summary>
          <p>
            <RichText text={q.context} />
          </p>
        </details>
      )}
      <p className="question-text">
        <RichText text={q.question} />
      </p>
      {q.say && <ListenButton text={q.say} />}
      {q.figure && <QuestionFigure figure={q.figure} />}
      {hints && (
        <HintLadder
          q={q}
          ids={{ courseId, topicId, questionId: q.id }}
          locked={answered}
          onHint={(h) => {
            setHelped(true);
            if (h.strike) setStruck((s) => new Set([...s, ...h.strike!]));
          }}
        />
      )}
      <div className="options" role="group" aria-label="Answer options">
        {q.options.map((o, i) => {
          const state = !answered
            ? struck.has(i)
              ? "is-struck"
              : exam && choice === i
                ? "is-picked"
                : ""
            : o.correct
              ? "is-correct"
              : i === picked
                ? "is-wrong"
                : "is-dim";
          return (
            <button
              key={i}
              className={`option ${state}`}
              onClick={() => pick(i)}
              disabled={answered || struck.has(i)}
              aria-pressed={exam ? i === choice : i === picked}
              aria-label={struck.has(i) && !answered ? "Crossed out by a hint" : undefined}
            >
              <RichText text={o.text} />
            </button>
          );
        })}
      </div>
      {picked === -1 && (
        <p className="feedback bad" role="status">
          <strong>Left blank.</strong> The right answer is highlighted.
        </p>
      )}
      {option && (
        <p className={`feedback ${option.correct ? "good" : "bad"}`} role="status">
          <strong>{option.correct ? (helped ? "Correct, with a hint. " : "Correct. ") : "Not quite. "}</strong>
          {option.feedback && <RichText text={option.feedback} />}
          {option.correct && helped && " It'll come back in Review so you can do it without one."}
        </p>
      )}
    </div>
  );
}

/** A written answer: calculations with a mark scheme are marked on the device (`Calc`), the rest by the checker. */
export function Written(props: Props<WrittenQuestion>) {
  return props.q.calc ? <Calc {...props} scheme={props.q.calc} /> : <WrittenText {...props} />;
}

function WrittenText({ q, topicId, label, hints, rows = 3, onDone }: Props<WrittenQuestion>) {
  const courseId = useCourseId();
  const buddy = useBuddy();
  const [text, setText] = useState("");
  const [stage, setStage] = useState<"writing" | "checking" | "gave-up">("writing");
  const [helped, setHelped] = useState(false);
  const [checked, setChecked] = useState(false);

  const giveUp = () => {
    setStage("gave-up");
    recordWritten(courseId, q.id, 0);
    finish(false);
  };
  // Under exam conditions the answer is checked when the test ends (a blank or non-answer scores 0).
  const exam = useExam(q.id, () => (looksLikeAnswer(text) ? setStage("checking") : giveUp()), stage !== "writing");

  function finish(gotIt: boolean) {
    // Full marks with a hint still comes back in Review, to be done unaided.
    recordAnswer(courseId, q.id, topicId, gotIt && !helped);
    setChecked(true);
    onDone(gotIt);
  }

  return (
    <div className="question">
      {label && <p className={labelClass(label)}>{label}</p>}
      {q.context && (
        <details className="case-context">
          <summary>Read the question's set-up</summary>
          <p>
            <RichText text={q.context} />
          </p>
        </details>
      )}
      <p className="question-text">
        <RichText text={q.question} />
        {q.marks !== undefined && !showsMarks(q.question, q.marks) && <span className="question-marks"> [{q.marks}]</span>}
      </p>
      {q.figure && <QuestionFigure figure={q.figure} />}
      {hints && (
        <HintLadder q={q} ids={{ courseId, topicId, questionId: q.id }} locked={stage !== "writing"} onHint={() => setHelped(true)} />
      )}
      <textarea
        className={`answer-box${q.code ? " is-code" : ""}`}
        rows={q.code ? Math.max(rows, 8) : rows}
        placeholder={q.code ? "Write your pseudocode…" : "Write your answer…"}
        value={text}
        spellCheck={q.code ? false : undefined}
        autoCapitalize={q.code ? "off" : undefined}
        autoCorrect={q.code ? "off" : undefined}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={q.code ? indentOnTab : undefined}
        disabled={stage !== "writing"}
        aria-label="Your answer"
      />
      {q.wordLimit && <WordCount text={text} limit={q.wordLimit} />}
      {exam ? null : stage === "writing" ? (
        <>
          <BuddyButton buddy={buddy} disabled={!text.trim()} onClick={() => setStage("checking")} />
          <button className="btn-text" onClick={giveUp}>
            I don't know, show me {buddy.name}'s answer
          </button>
        </>
      ) : stage === "gave-up" ? (
        <div className="buddy-card">
          <p className="buddy-label">{buddy.name}'s answer</p>
          <ul className="buddy-points plain">
            {keyPoints(q.modelAnswer).map((pt, i) => (
              <li key={i}>
                <RichText text={pt} />
              </li>
            ))}
          </ul>
          <p className="muted">No problem. This one will come back in your review in a day.</p>
        </div>
      ) : (
        <BuddyCheck buddy={buddy} answer={q.modelAnswer} ids={{ courseId, topicId, questionId: q.id }} studentAnswer={text} onDone={(all) => finish(all)} onRetry={() => setStage("writing")} />
      )}
      {stage !== "writing" && q.source && text.trim() && <LiftNote answer={text} source={q.source} />}
      {checked && stage === "checking" && q.redraft && text.trim() && (
        <Redraft first={text} model={keyPoints(q.modelAnswer)} source={q.source} wordLimit={q.wordLimit} />
      )}
      {stage !== "writing" && codeOf(q.modelAnswer) && (
        <div className="example-code">
          <p className="buddy-label">One possible answer</p>
          <RichText text={"```\n" + codeOf(q.modelAnswer) + "\n```"} />
        </div>
      )}
    </div>
  );
}

/** Tab in a code answer box indents by four spaces (as Cambridge pseudocode does) instead of leaving the box. */
function indentOnTab(e: KeyboardEvent<HTMLTextAreaElement>) {
  if (e.key !== "Tab" || e.shiftKey) return;
  e.preventDefault();
  const el = e.currentTarget;
  const { selectionStart: a, selectionEnd: b } = el;
  el.setRangeText("    ", a, b, "end");
  el.dispatchEvent(new Event("input", { bubbles: true }));
}

export function ExplainIt({
  id,
  prompt,
  modelAnswer,
  onDone,
}: {
  id: string;
  prompt: string;
  modelAnswer: string;
  onDone: () => void;
}) {
  const courseId = useCourseId();
  const buddy = useBuddy();
  const [text, setText] = useState("");
  const [checking, setChecking] = useState(false);

  return (
    <div className="question explain">
      <p className="question-label">In your own words</p>
      <p className="question-text">
        <RichText text={prompt} />
      </p>
      <textarea
        className="answer-box"
        rows={4}
        placeholder="Type it like you'd say it…"
        value={text}
        onChange={(e) => setText(e.target.value)}
        disabled={checking}
        aria-label="Your explanation"
      />
      {!checking ? (
        <BuddyButton
          buddy={buddy}
          disabled={text.trim().length < 15}
          onClick={() => {
            saveExplanation(courseId, id, text);
            setChecking(true);
          }}
        />
      ) : (
        <BuddyCheck
          buddy={buddy}
          answer={modelAnswer}
          ids={{ courseId, topicId: id.split(".")[0], questionId: id }}
          studentAnswer={text}
          onDone={() => onDone()}
          onRetry={() => setChecking(false)}
        />
      )}
    </div>
  );
}

/* ---------- Hint ladder ---------- */

/**
 * "Need a hint?": up to three hints, each more direct. The first two come from the AI
 * (a nudge, then the first step); the last is built from the question. If the AI isn't
 * available, the hints built from the question are used throughout.
 */
export function HintLadder({
  q,
  ids,
  locked,
  onHint,
}: {
  q: McqQuestion | WrittenQuestion;
  ids: CheckIds;
  locked: boolean;
  onHint: (h: Hint) => void;
}) {
  const buddy = useBuddy();
  const [ladder, setLadder] = useState<Hint[] | null>(null);
  const [shown, setShown] = useState(0);
  const [loading, setLoading] = useState(false);
  const [offline, setOffline] = useState(false);

  async function more() {
    if (loading) return;
    let rungs = ladder;
    if (!rungs) {
      setLoading(true);
      const local = localHints(q);
      const ai = await fetchAiHints(ids);
      rungs = ai ? [...ai.map((text) => ({ text })), local.last] : local.offline;
      setOffline(!ai);
      setLadder(rungs);
      setLoading(false);
    }
    const next = rungs[shown];
    if (!next) return;
    setShown(shown + 1);
    onHint(next);
  }

  const total = ladder?.length ?? 3;
  if (locked && shown === 0) return null;
  return (
    <div className="hints">
      {ladder?.slice(0, shown).map((h, i) => (
        <div className="hint" key={i} role="status">
          <p className="hint-label">
            Hint {i + 1} of {total}
          </p>
          <p>
            <strong>{buddy.name}:</strong> <RichText text={h.text} />
          </p>
          {h.list && (
            <ul className="hint-list">
              {h.list.map((x, k) => (
                <li key={k}>
                  <RichText text={x} />
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
      {offline && shown > 0 && <p className="buddy-ai-note">The AI hints aren't available right now, so these come from the lesson.</p>}
      {!locked && shown < total && (
        <button className="btn-text hint-btn" onClick={more} disabled={loading} aria-busy={loading}>
          {loading ? `${buddy.name} is thinking…` : shown === 0 ? "Need a hint?" : "Another hint"}
        </button>
      )}
    </div>
  );
}

/* ---------- The subject's answer checker (Torque, Bond, …) ---------- */

const FALLBACK_BUDDY: Buddy = {
  name: "Your guide",
  cta: "Check my answer",
  tagline: "See the key points and what you missed",
};

export function useBuddy(): Buddy {
  return findCourse(useCourseId())?.buddy ?? FALLBACK_BUDDY;
}

function BuddyButton({ buddy, disabled, onClick }: { buddy: Buddy; disabled: boolean; onClick: () => void }) {
  return (
    <div className="buddy-cta">
      <button className="btn" onClick={onClick} disabled={disabled}>
        {buddy.cta}
      </button>
      <p className="buddy-tagline">
        {buddy.tagline.startsWith(buddy.name) ? (
          <>
            <strong>{buddy.name}</strong>
            {buddy.tagline.slice(buddy.name.length)}
          </>
        ) : (
          buddy.tagline
        )}
      </p>
      <p className="buddy-privacy">Your answer is sent to an AI service to be checked. Don't include personal details.</p>
    </div>
  );
}

interface CheckIds {
  courseId: string;
  topicId: string;
  questionId: string;
}

type AiResult = { points: string[]; covered: number[]; message: string };
/** Why the AI check didn't answer: today's limit was used up, or anything else. */
type Unavailable = "limit" | "busy";

/** Asks the server to check the answer. */
async function askChecker(ids: CheckIds, answer: string): Promise<AiResult | Unavailable> {
  try {
    const res = await fetch("/api/check-answer", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...ids, answer }),
      signal: AbortSignal.timeout(25000),
    });
    if (!res.ok) return "busy";
    const data = await res.json();
    if (data?.fallback) return data.reason === "limit" ? "limit" : "busy";
    if (!Array.isArray(data?.points) || !Array.isArray(data?.covered) || typeof data?.message !== "string") return "busy";
    return data as AiResult;
  } catch {
    return "busy";
  }
}

/**
 * The buddy reads the answer (AI, when available) and marks which key points it covers.
 * If the AI check isn't available, the student ticks the points themselves.
 */
function BuddyCheck({
  buddy,
  answer,
  ids,
  studentAnswer,
  onDone,
  onRetry,
}: {
  buddy: Buddy;
  answer: string;
  ids: CheckIds;
  studentAnswer: string;
  onDone: (allCovered: boolean) => void;
  onRetry: () => void;
}) {
  const real = looksLikeAnswer(studentAnswer);
  const [mode, setMode] = useState<"loading" | "ai" | "quick">("loading");
  const [ai, setAi] = useState<AiResult | null>(null);
  const [why, setWhy] = useState<Unavailable>("busy");
  useEffect(() => {
    if (!real) return; // No AI call for keyboard-mashing.
    let live = true;
    askChecker(ids, studentAnswer).then((r) => {
      if (!live) return;
      if (typeof r !== "string") {
        setAi(r);
        setMode("ai");
        recordWritten(ids.courseId, ids.questionId, r.covered.length / Math.max(1, r.points.length));
        onDone(r.covered.length === r.points.length);
      } else {
        setWhy(r);
        setMode("quick");
      }
    });
    return () => {
      live = false;
    };
    // Check once, when the card appears.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!real) {
    return (
      <div className="buddy-card">
        <p className="buddy-label">{buddy.name} read your answer</p>
        <p className="feedback bad" role="status">
          <strong>{buddy.name}:</strong> That doesn't look like an answer yet. Have a go in a sentence or two, even a rough one, and I'll check it.
          If you're stuck, "I don't know" is a fine answer too.
        </p>
        <button className="btn" onClick={onRetry}>
          Edit my answer
        </button>
      </div>
    );
  }
  if (mode === "loading") {
    return (
      <div className="buddy-card" aria-busy="true">
        <p className="buddy-label">{buddy.name} checks your answer</p>
        <p className="buddy-intro" role="status">
          {buddy.name} is reading your answer…
        </p>
      </div>
    );
  }
  if (mode === "ai" && ai) {
    const all = ai.covered.length === ai.points.length;
    return (
      <div className="buddy-card">
        <p className="buddy-label">{buddy.name} checked your answer</p>
        <ul className="buddy-points">
          {ai.points.map((pt, i) => {
            const got = ai.covered.includes(i);
            return (
              <li key={i} className={got ? "is-got" : "is-missed"}>
                <div className="buddy-point">
                  <span className="buddy-mark" aria-label={got ? "Covered" : "Missing"}>
                    {got ? "✓" : "✕"}
                  </span>
                  <span>
                    <RichText text={pt} />
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
        <p className={`feedback ${all ? "good" : "bad"}`} role="status">
          <strong>{buddy.name}:</strong> {ai.message}
        </p>
        <p className="buddy-ai-note">Checked by AI. It can make mistakes, so read the points yourself too.</p>
      </div>
    );
  }
  return (
    <QuickCheck
      buddy={buddy}
      answer={answer}
      studentAnswer={studentAnswer}
      why={why}
      onDone={(all, share) => {
        recordWritten(ids.courseId, ids.questionId, share);
        onDone(all);
      }}
    />
  );
}

/**
 * When the AI can't answer: the buddy matches words in the answer to the key points and
 * pre-ticks the likely ones. The student corrects the ticks, then the buddy sums up.
 */
function QuickCheck({
  buddy,
  answer,
  studentAnswer,
  why,
  onDone,
}: {
  buddy: Buddy;
  answer: string;
  studentAnswer: string;
  why: Unavailable;
  onDone: (allCovered: boolean, share: number) => void;
}) {
  const points = keyPoints(answer);
  const [guess] = useState(() => quickCovered(points, studentAnswer));
  const [ticked, setTicked] = useState<boolean[]>(() => points.map((_, i) => guess.includes(i)));
  const [done, setDone] = useState(false);
  const missed = points.filter((_, i) => !ticked[i]);
  const got = points.length - missed.length;

  return (
    <div className="buddy-card">
      <p className="buddy-label">{buddy.name}'s quick check</p>
      {!done && (
        <>
          <p className="feedback" role="status">
            <strong>{buddy.name}:</strong>{" "}
            {guess.length === points.length
              ? "Looks like you've covered every point. Check the ticks and press Done."
              : guess.length === 0
                ? `I couldn't spot any of these ${points.length === 1 ? "point" : `${points.length} points`} in your answer. Tick any you did cover in your own words.`
                : `I spotted ${guess.length} of the ${points.length} points in your answer. Tick any others you covered in your own words.`}
          </p>
          <p className="buddy-ai-note">
            {why === "limit"
              ? "You've used today's AI checks on this device, so this is a quick word-match check."
              : "The AI check isn't available right now, so this is a quick word-match check."}{" "}
            It can miss points you put in your own words.
          </p>
        </>
      )}
      <ul className="buddy-points">
        {points.map((pt, i) => (
          <li key={i} className={done ? (ticked[i] ? "is-got" : "is-missed") : ""}>
            <label>
              <input
                type="checkbox"
                checked={ticked[i]}
                disabled={done}
                onChange={(e) => setTicked((t) => t.map((v, k) => (k === i ? e.target.checked : v)))}
              />
              <span>
                <RichText text={pt} />
              </span>
            </label>
          </li>
        ))}
      </ul>
      {!done ? (
        <button
          className="btn"
          onClick={() => {
            setDone(true);
            onDone(missed.length === 0, got / Math.max(1, points.length));
          }}
        >
          Done
        </button>
      ) : (
        <p className={`feedback ${missed.length === 0 ? "good" : "bad"}`} role="status">
          <strong>{buddy.name}:</strong>{" "}
          {missed.length === 0
            ? "You covered everything. That's a full-marks answer."
            : got === 0
              ? `Nothing ticked yet, and that's fine. Read the ${points.length === 1 ? "point" : "points"} above once more; this will come back in Review.`
              : `You got ${got} of ${points.length}. Next time, also mention the ${missed.length === 1 ? "point" : `${missed.length} points`} marked above.`}
        </p>
      )}
    </div>
  );
}

/** A live word count under an answer with a word limit, e.g. "87 / 120 words". */
function WordCount({ text, limit }: { text: string; limit: number }) {
  const n = text.trim() ? text.trim().split(/\s+/).length : 0;
  return (
    <p className={`word-count${n > limit ? " is-over" : ""}`} aria-live="polite">
      {n} / {limit} words{n > limit ? ": over the limit" : ""}
    </p>
  );
}

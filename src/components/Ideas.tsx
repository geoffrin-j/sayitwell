import { useState } from "react";
import { findTopic } from "../content";
import { IDEA_TASKS, type IdeaTask, type IdeaVersion } from "../courses/english-usage/better-ideas";
import { IDEA_KINDS, RUBRIC, RUBRIC_LEVELS, type IdeaKind } from "../courses/english-usage/idea-checks";
import { MISSION_LEVELS } from "../courses/english-usage/missions";
import { courses } from "../courses/registry";
import type { TalkScreen, WriteScreen } from "../content/schema";
import { href, useProgress } from "../lib/hooks";
import { checkIdeas } from "../lib/ideas";
import { isOpenNow } from "../lib/locks";
import { saveIdeaRating } from "../lib/storage";
import { TalkTask } from "./Coach";
import { RichText } from "./RichText";
import { todayPlan } from "./Today";
import { WriteTask } from "./Write";

/**
 * Feedback on ideas (docs/ideas.md). `IdeaReport` shows the ideas and structure checks for a text (writing screens,
 * talk screens, the #/check page). The Better ideas page (#/ideas, content in better-ideas.ts) shows one task answered
 * at three levels, then the learner's own attempt and a self-rating against RUBRIC (`Progress.ideas`).
 */

const courseId = courses[0].id;

export function IdeaReport({ text, kind, spoken }: { text: string; kind: IdeaKind; spoken?: boolean }) {
  const results = checkIdeas(text, kind, spoken);
  const found = results.filter((r) => r.ok).length;
  return (
    <section className="idea-report" aria-live="polite">
      <h2 className="check-group-title">
        Ideas and structure <span className="check-count">{found} of {results.length}</span>
      </h2>
      <p className="muted">
        What {IDEA_KINDS[kind].label.toLowerCase()} usually needs: {IDEA_KINDS[kind].hint}.
      </p>
      <ul>
        {results.map((r) => {
          const lesson = r.lesson ? findTopic(courseId, r.lesson)?.topic : undefined;
          return (
            <li key={r.id} className={`idea-item ${r.ok ? "is-ok" : "is-missing"}`}>
              <span className="idea-mark" aria-hidden="true">
                {r.ok ? "✓" : "?"}
              </span>
              <span>
                {r.ok ? (
                  <strong>{r.label}</strong>
                ) : (
                  <>
                    <RichText text={r.missing} />
                    {r.fix && (
                      <span className="check-fix">
                        {" "}
                        Try: <RichText text={r.fix} />
                      </span>
                    )}
                    {lesson && isOpenNow(courseId, lesson.id) && (
                      <>
                        {" "}
                        <a className="check-lesson" href={href.topic(courseId, lesson.id)}>
                          Lesson: {lesson.title}
                        </a>
                      </>
                    )}
                  </>
                )}
              </span>
            </li>
          );
        })}
      </ul>
      <p className="muted check-limits">
        These checks look for the signs of each part (words like “because” and “however”, a number or a name). They
        can't tell whether your ideas are good or true: compare with a model and judge for yourself.
      </p>
    </section>
  );
}

export function BetterIdeasPage({ id }: { id?: string }) {
  const t = id ? IDEA_TASKS.find((x) => x.id === id) : undefined;
  return t ? <IdeaTaskPage key={t.id} t={t} /> : <IdeaList />;
}

function IdeaList() {
  const p = useProgress();
  const level = todayPlan(p, courseId).level;
  return (
    <main className="narrow missions-page">
      <a className="back" href={href.today}>
        Today's plan
      </a>
      <h1 className="page-title">Better ideas</h1>
      <p className="muted">
        Good English isn't only correct English. Each task here is answered three times (basic, good and strong) so you
        can see what makes ideas clear and convincing. Then you try it, check the structure, and rate your own work.
      </p>
      {MISSION_LEVELS.map((lv) => (
        <section key={lv} aria-labelledby={`id-${lv}`}>
          <h2 id={`id-${lv}`} className="section-title">
            {lv} {lv === level && <span className="lib-note">Your level</span>}
          </h2>
          <ul className="lib-list">
            {IDEA_TASKS.filter((t) => t.level === lv).map((t) => (
              <li key={t.id}>
                <a className="lib-card" href={href.ideas(t.id)}>
                  <span className="lib-title">
                    {p.ideas?.[t.id] ? "✓ " : ""}
                    {t.title}
                  </span>
                  <span className="lib-meta">
                    {t.kind === "talk" ? "Speaking" : "Writing"} · {IDEA_KINDS[t.kind].label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}

const LEVEL_NAMES = ["Basic", "Good", "Strong"] as const;
const CHECKLIST = ["I read it aloud once (or listened back).", "I cut anything that doesn't help my point.", "I compared it with the strong version."];

function Version({ t, v, n }: { t: IdeaTask; v: IdeaVersion; n: number }) {
  const r = checkIdeas(v.text.join("\n\n"), t.kind);
  return (
    <article className={`idea-version is-${LEVEL_NAMES[n].toLowerCase()}`} aria-label={`${LEVEL_NAMES[n]} answer`}>
      <p className="read-label">
        {LEVEL_NAMES[n]} · ideas and structure: {r.filter((x) => x.ok).length} of {r.length}
      </p>
      <div className="idea-text">
        {v.text.map((para, k) => (
          <p key={k}>{para}</p>
        ))}
      </div>
      <p className="idea-notes-title">{n === 0 ? "What's weak" : n === 1 ? "What's better" : "What makes it strong"}</p>
      <ul className="idea-notes">
        {v.notes.map((note) => (
          <li key={note}>
            <RichText text={note} />
          </li>
        ))}
      </ul>
    </article>
  );
}

function IdeaTaskPage({ t }: { t: IdeaTask }) {
  const p = useProgress();
  const saved = p.ideas?.[t.id];
  const [shown, setShown] = useState(1);
  const [ratings, setRatings] = useState<(number | undefined)[]>(() => saved?.ratings ?? RUBRIC.map(() => undefined));
  const [savedNow, setSavedNow] = useState(false);
  const i = IDEA_TASKS.indexOf(t);
  const next = IDEA_TASKS[i + 1];

  const sid = `ideas-${t.id}`;
  const write: WriteScreen = { type: "write", id: sid, task: t.task, target: t.target, work: t.work, ideas: t.kind, checklist: CHECKLIST, model: t.strong.text };
  const talk: TalkScreen = { type: "talk", id: sid, task: t.task, seconds: t.seconds, ideas: t.kind, checklist: CHECKLIST, model: t.strong.text };
  const complete = ratings.every((r) => r !== undefined);
  const lowest = complete ? RUBRIC[ratings.indexOf(Math.min(...(ratings as number[])))] : undefined;

  return (
    <main className="narrow missions-page">
      <a className="back" href={href.ideas()}>
        Better ideas
      </a>
      <p className="eyebrow">
        Better ideas · {t.level} · {t.kind === "talk" ? "speaking" : "writing"}
      </p>
      <h1 className="page-title">{t.title}</h1>
      <p className="question-text">{t.task}</p>

      <section aria-labelledby="iv-h">
        <h2 id="iv-h" className="section-title">
          Three answers to the same task
        </h2>
        <p className="muted">All three are correct English. What changes is the ideas and how they're built.</p>
        <Version t={t} v={t.basic} n={0} />
        {shown >= 2 && <Version t={t} v={t.good} n={1} />}
        {shown >= 3 && <Version t={t} v={t.strong} n={2} />}
        {shown < 3 && (
          <button type="button" className="btn btn-quiet" onClick={() => setShown(shown + 1)}>
            Show a better answer
          </button>
        )}
      </section>

      {shown >= 3 && (
        <>
          <section aria-labelledby="iy-h">
            <h2 id="iy-h" className="section-title">
              Your turn
            </h2>
            <p className="muted">Use your own ideas and details, not the model's.</p>
            {t.kind === "talk" ? <TalkTask key={sid} screen={talk} onDone={() => {}} /> : <WriteTask key={sid} screen={write} onDone={() => {}} />}
          </section>

          <section aria-labelledby="ir-h" className="idea-rubric">
            <h2 id="ir-h" className="section-title">
              Rate your own work
            </h2>
            <p className="muted">Be honest: compare your work with the three answers above.</p>
            {RUBRIC.map((c, k) => (
              <fieldset key={c.label} className="rubric-row">
                <legend>{c.label}</legend>
                {c.levels.map((desc, lv) => (
                  <label key={lv} className={ratings[k] === lv ? "is-picked" : ""}>
                    <input
                      type="radio"
                      name={`rubric-${k}`}
                      checked={ratings[k] === lv}
                      onChange={() => {
                        setSavedNow(false);
                        setRatings((r) => r.map((x, j) => (j === k ? lv : x)));
                      }}
                    />{" "}
                    <strong>{RUBRIC_LEVELS[lv]}:</strong> {desc}
                  </label>
                ))}
              </fieldset>
            ))}
            <button
              type="button"
              className="btn"
              disabled={!complete}
              onClick={() => {
                saveIdeaRating(t.id, ratings as number[]);
                setSavedNow(true);
              }}
            >
              Save my rating
            </button>
            {(savedNow || saved) && lowest && (
              <p className="say-result is-good" role="status">
                {savedNow ? "Saved. " : ""}Next time, work on <strong>{lowest.label.toLowerCase()}</strong>: aim for “{lowest.levels[Math.min(2, (ratings[RUBRIC.indexOf(lowest)] ?? 0) + 1)]}”
              </p>
            )}
          </section>
        </>
      )}

      {next && (
        <p>
          <a className="btn-text" href={href.ideas(next.id)}>
            Next task: {next.title}
          </a>
        </p>
      )}
    </main>
  );
}

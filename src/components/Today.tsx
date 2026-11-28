import { useState, type ReactNode } from "react";
import type { TalkScreen, WriteScreen } from "../content/schema";
import { chaptersOf } from "../content";
import { library, type LibraryLevel } from "../courses/english-usage/library";
import { dailyLevel, dailyTopic, type DailyLevel } from "../courses/english-usage/today";
import { href, useProgress } from "../lib/hooks";
import { addOutside, courseProgress, dueReviews, dueWords, markToday, outsideMinutes, today, todayDone, type Progress } from "../lib/storage";
import { TalkTask } from "./Coach";
import { unitsOf } from "./Pages";
import { placedUnit, unitNumber } from "../lib/locks";
import { WriteTask } from "./Write";
import { readyCheckpoint } from "./Checkpoint";
import { MISSIONS } from "../courses/english-usage/missions";
import { sceneOfTheWeek } from "../courses/english-usage/home-english";

/**
 * The Today plan (docs/vision.md, next steps 1): a daily routine on the one path. Five steps: review what's due, the
 * next lesson, speak for a minute on today's topic (speaking coach), write three sentences on it (checker), and read
 * or listen. Steps tick themselves when the learner does them; only today's ticks are kept (`Progress.day`).
 */

type StepId = "review" | "lesson" | "speak" | "write" | "read";

const READ_LEVEL: Record<DailyLevel, LibraryLevel> = { Starting: "Easy", Building: "Medium", Professional: "Longer" };

/** Everything the plan needs for today, worked out from progress. */
export function todayPlan(p: Progress, courseId: string) {
  const d = today();
  const cp = courseProgress(p, courseId);
  const chapters = chaptersOf(courseId);
  // After a placement check, the next lesson comes from the placed unit on (routes follow the path as usual).
  const start = placedUnit();
  const topics = chapters.filter((c) => c.route || unitNumber(c) >= start).flatMap((c) => c.topics);
  const next = topics.find((t) => !cp.completed[t.id]);
  const units = unitsOf(chapters);
  const unit = next ? (units.find((u) => u.chapters.some((c) => c.topics.some((t) => t.id === next.id)))?.n ?? 0) : 25;
  const level = dailyLevel(unit);
  const topic = dailyTopic(level, d);
  const articles = library.filter((a) => a.level === READ_LEVEL[level] && !a.series);
  const article = articles.length ? articles[Math.floor(Date.parse(d) / 864e5) % articles.length] : undefined;
  const due = dueReviews(p).length + dueWords(p).length;
  const ticks = todayDone(p);
  const lessonToday = Object.values(cp.completed).some((v) => v === d);
  const done: Record<StepId, boolean> = {
    review: due === 0 || ticks.includes("review"),
    lesson: lessonToday || !next,
    speak: ticks.includes("speak"),
    write: ticks.includes("write"),
    read: ticks.includes("read") || outsideMinutes(p).today >= 10,
  };
  const count = Object.values(done).filter(Boolean).length;
  return { d, next, level, topic, article, due, done, count };
}

/** The card on the home page: today's progress and a link to the plan. */
export function TodayCard({ courseId }: { courseId: string }) {
  const p = useProgress();
  const plan = todayPlan(p, courseId);
  return (
    <section className="today-card" aria-labelledby="today-card-h">
      <div>
        <p className="lp-eyebrow" id="today-card-h">
          Today
        </p>
        <p className="today-card-line">
          {plan.count === 5 ? "Today's plan is done. Well done, and see you tomorrow." : `${plan.count} of 5 steps done: review, a lesson, speak, write, read.`}
        </p>
        <div className="path-bar" aria-hidden="true">
          <span style={{ width: `${plan.count * 20}%` }} />
        </div>
      </div>
      <a className="btn" href={href.today}>
        {plan.count === 0 ? "Start today's plan" : plan.count === 5 ? "See today's plan" : "Continue today's plan"}
      </a>
    </section>
  );
}

function Step({ n, title, done, open, children }: { n: number; title: string; done: boolean; open: boolean; children: ReactNode }) {
  return (
    <details className={`today-step${done ? " is-done" : ""}`} open={open}>
      <summary>
        <span className="today-n" aria-hidden="true">
          {done ? "✓" : n}
        </span>
        <span className="today-title">{title}</span>
        <span className="today-state">{done ? "Done" : "To do"}</span>
      </summary>
      <div className="today-body">{children}</div>
    </details>
  );
}

export function TodayPage({ courseId }: { courseId: string }) {
  const p = useProgress();
  const plan = todayPlan(p, courseId);
  const order: StepId[] = ["review", "lesson", "speak", "write", "read"];
  // Open the first step still to do when the page loads; after that the learner opens and closes steps freely.
  const [first] = useState(() => order.find((s) => !plan.done[s]));
  const { topic } = plan;
  const outside = outsideMinutes(p);
  const ready = readyCheckpoint(p);
  const notDone = MISSIONS.filter((m) => !p.missions?.[m.id]);
  const mission = notDone.find((m) => m.level === plan.level) ?? notDone[0];

  const talk: TalkScreen = {
    type: "talk",
    id: `today-${plan.d}.talk`,
    task: `**Today's topic:** ${topic.topic} Speak for about a minute. Use the cue card, then compare with the model.`,
    seconds: [40, 90],
    cues: topic.cues.map((c, i) => ({ label: i === 0 ? "Start" : i === topic.cues.length - 1 ? "Finish" : "Then", hint: `*${c}*` })),
    checklist: ["I spoke for about a minute.", "I kept going without stopping for long.", "I used pauses instead of um.", "I listened to the model and noticed one useful phrase."],
    model: topic.model,
  };
  const write: WriteScreen = {
    type: "write",
    id: `today-${plan.d}`,
    task: `**Write three sentences** on today's topic: ${topic.topic} You can use what you said aloud.`,
    target: [20, 80],
    checklist: ["I wrote three full sentences.", "Each sentence starts with a capital and ends with a full stop.", "I used one word or phrase I learnt recently."],
    model: topic.model,
  };

  return (
    <main className="narrow today-page">
      <a className="back" href={href.course(courseId)}>
        Home
      </a>
      <h1 className="page-title">Today's plan</h1>
      <p className="muted">
        Five short steps, about 20 minutes. Do a little every day: that's what makes English stick. {plan.count} of 5 done.
      </p>
      <div className="path-bar" aria-hidden="true">
        <span style={{ width: `${plan.count * 20}%` }} />
      </div>

      <Step n={1} title="Review" done={plan.done.review} open={first === "review"}>
        {plan.due === 0 ? (
          <p>Nothing to review today.</p>
        ) : (
          <>
            <p>
              {plan.due} {plan.due === 1 ? "thing is" : "things are"} due for review: questions you missed and words you saved. Reviewing them at the right time
              is how they stay in your memory.
            </p>
            <a className="btn" href={href.review}>
              Review now
            </a>
          </>
        )}
      </Step>

      <Step n={2} title="Next lesson on your path" done={plan.done.lesson} open={first === "lesson"}>
        {ready && (
          <p>
            <strong>Checkpoint {ready.n} is ready.</strong> See what you can do now:{" "}
            <a href={href.checkpoint(ready.n)}>
              Checkpoint {ready.n}: {ready.title}
            </a>
          </p>
        )}
        {plan.next ? (
          <>
            <p>{plan.done.lesson ? "You finished a lesson today. You can do another if you like:" : "One lesson a day keeps you moving up the path."}</p>
            <a className="btn" href={href.topic(courseId, plan.next.id)}>
              {plan.next.title}
            </a>
          </>
        ) : (
          <p>You've finished every lesson. Keep going with the other steps every day.</p>
        )}
      </Step>

      <Step n={3} title="Speak for a minute" done={plan.done.speak} open={first === "speak"}>
        <TalkTask key={talk.id} screen={talk} onDone={() => markToday("speak")} />
      </Step>

      <Step n={4} title="Write three sentences" done={plan.done.write} open={first === "write"}>
        <WriteTask key={write.id} screen={write} onDone={() => markToday("write")} />
      </Step>

      <Step n={5} title="Read or listen" done={plan.done.read} open={first === "read"}>
        {plan.article && (
          <>
            <p>Today's article, with a Listen button and a few questions:</p>
            <a className="btn" href={href.library(plan.article.id)} onClick={() => markToday("read")}>
              {plan.article.title}
            </a>
          </>
        )}
        <p className="today-or">
          Or read or listen to anything in English, anywhere: a news story, a book, a podcast, a video. Log your minutes
          here; every minute of real English counts. (<a href={href.more}>Ideas for where to find it</a>)
        </p>
        <div className="today-log">
          {[10, 20, 30].map((m) => (
            <button key={m} type="button" className="btn btn-quiet" onClick={() => addOutside(m)}>
              + {m} min
            </button>
          ))}
        </div>
        <p className="muted" aria-live="polite">
          Outside the site: {outside.today} min today · {outside.week} min in the last 7 days
        </p>
      </Step>

      {plan.count === 5 && (
        <p className="today-finished" role="status">
          Today's plan is done. Well done. Come back tomorrow for a new topic.
        </p>
      )}
      {mission && (
        <section className="today-mission" aria-labelledby="today-mission-h">
          <h2 id="today-mission-h" className="section-title">
            This week's mission
          </h2>
          <p>
            <strong>{mission.title}.</strong> {mission.task}
          </p>
          <a className="btn btn-quiet" href={href.missions(mission.id)}>
            Prepare and do it
          </a>
        </section>
      )}
      <section className="today-mission" aria-labelledby="today-home-h">
        <h2 id="today-home-h" className="section-title">
          English at home this week
        </h2>
        <p>
          <strong>{sceneOfTheWeek().title}.</strong> Phrases for your family to listen to and try together.
        </p>
        <a className="btn btn-quiet" href={href.athome(sceneOfTheWeek().id)}>
          Open this week's scene
        </a>
      </section>
      <p>
        <a href={href.portfolio}>My work</a>: everything you've written and said, and how your speaking has changed.{" "}
        <a href={href.missions()}>All missions</a>. <a href={href.drills()}>Quick drills</a>: answer questions out loud, fast.{" "}
        <a href={href.roleplays()}>Role-plays</a>: conversations where you choose what to say.{" "}
        <a href={href.sounds()}>Clear speech</a>: word stress, sounds and speaking along.{" "}
        <a href={href.ideas()}>Better ideas</a>: see what makes writing and talks convincing.{" "}
        <a href={href.athome()}>English at home</a>: phrases for a family's day, from getting up to bedtime.
      </p>
    </main>
  );
}

import { useState } from "react";
import { shortDate } from "../lib/format";
import { findTopic } from "../content";
import { IDEA_TASKS } from "../courses/english-usage/better-ideas";
import { CHECKPOINTS } from "../courses/english-usage/checkpoints";
import { MISSIONS } from "../courses/english-usage/missions";
import { courses } from "../courses/registry";
import { href, useProgress } from "../lib/hooks";
import type { TalkRecord } from "../lib/storage";

/**
 * The portfolio, "My work" (#/portfolio; docs/vision.md next steps 5): everything the learner has written (drafts from
 * the Today plan, lesson writing tasks and checkpoints) and every talk with the speaking coach (numbers and the words
 * the browser heard, never audio), with progress over time at the top. Read-only: nothing here changes progress.
 */

const courseId = courses[0].id;

/** "16 Nov 2026" from "2026-11-16". */
const nice = (d: string) => shortDate(d);

const wordCount = (t: string) => (t.trim() ? t.trim().split(/\s+/).length : 0);

/** What a writing or talk screen id belongs to, for a reader. */
function sourceOf(id: string): { kind: "today" | "lesson" | "checkpoint"; label: string } {
  const base = id.replace(/\.(write|talk)$/, "");
  let m = /^today-(\d{4}-\d{2}-\d{2})$/.exec(base);
  if (m) return { kind: "today", label: "Today's plan" };
  m = /^ideas-(.+)$/.exec(base);
  if (m) return { kind: "lesson", label: `Better ideas: ${IDEA_TASKS.find((t) => t.id === m![1])?.title ?? "a task"}` };
  m = /^checkpoint-(\d+)$/.exec(base);
  if (m) {
    const c = CHECKPOINTS.find((x) => x.n === Number(m![1]));
    return { kind: "checkpoint", label: `Checkpoint ${m[1]}${c ? `: ${c.title}` : ""}` };
  }
  return { kind: "lesson", label: findTopic(courseId, base)?.topic.title ?? "A lesson" };
}

const perMin = (t: TalkRecord) => (t.seconds ? (t.fillers / t.seconds) * 60 : 0);

type Tab = "writing" | "speaking" | "missions";

export function PortfolioPage() {
  const p = useProgress();
  const [tab, setTab] = useState<Tab>("writing");

  const writing = Object.entries(p.drafts ?? {})
    .map(([id, d]) => ({ id, ...d, words: wordCount(d.text), source: sourceOf(id) }))
    .filter((w) => w.words > 0)
    .sort((a, b) => (a.saved < b.saved ? 1 : a.saved > b.saved ? -1 : a.id < b.id ? 1 : -1));
  const talks = [...(p.talks ?? [])].reverse();
  const missions = Object.entries(p.missions ?? {})
    .map(([id, r]) => ({ id, ...r, m: MISSIONS.find((x) => x.id === id) }))
    .filter((x) => x.m)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
  const totalWords = writing.reduce((n, w) => n + w.words, 0);
  const totalSpoken = (p.talks ?? []).reduce((n, t) => n + t.seconds, 0);
  const outside = Object.values(p.outside ?? {}).reduce((n, m) => n + m, 0);

  // Progress over time: first talks vs latest talks (up to three of each, talks of 20 words or more).
  const real = (p.talks ?? []).filter((t) => t.words >= 20 && t.wpm > 0);
  const avg = (list: TalkRecord[], f: (t: TalkRecord) => number) => (list.length ? Math.round(list.reduce((n, t) => n + f(t), 0) / list.length) : 0);
  const first = real.slice(0, 3);
  const latest = real.length >= 6 ? real.slice(-3) : [];

  return (
    <main className="narrow portfolio-page">
      <a className="back" href={href.course(courseId)}>
        Home
      </a>
      <h1 className="page-title">My work</h1>
      <p className="muted">
        Everything you've written and said with the speaking coach, newest first. Look back now and then: it's the best
        way to see how far you've come. Recordings of your voice are never kept; only the words the browser heard.
      </p>

      <section className="portfolio-stats" aria-label="Your totals">
        <Stat n={totalWords} label={`words written, in ${writing.length} ${writing.length === 1 ? "piece" : "pieces"}`} />
        <Stat n={(p.talks ?? []).length} label={(p.talks ?? []).length === 1 ? "talk" : "talks"} />
        <Stat n={Math.round(totalSpoken / 60)} label="minutes speaking" />
        <Stat n={outside} label="minutes of English outside the site" />
      </section>

      {latest.length > 0 ? (
        <section className="portfolio-trend" aria-labelledby="trend-h">
          <h2 id="trend-h" className="section-title">
            Your speaking, then and now
          </h2>
          <p>
            Your first talks: about <strong>{avg(first, (t) => t.wpm)} words a minute</strong>, {avg(first, perMin)} fillers a minute.
            <br />
            Your latest talks: about <strong>{avg(latest, (t) => t.wpm)} words a minute</strong>, {avg(latest, perMin)} fillers a minute.
          </p>
          <p className="muted">Comfortable speed for listeners is about 110–160 words a minute; fewer fillers sounds more confident.</p>
        </section>
      ) : (
        <p className="muted portfolio-trend">After six talks with the speaking coach, you'll see how your speed and fillers have changed here.</p>
      )}

      <div className="portfolio-tabs" role="tablist" aria-label="Your work">
        {(["writing", "speaking", "missions"] as Tab[]).map((t) => (
          <button key={t} type="button" role="tab" aria-selected={tab === t} className={`btn ${tab === t ? "" : "btn-quiet"}`} onClick={() => setTab(t)}>
            {t === "writing" ? `Writing (${writing.length})` : t === "speaking" ? `Speaking (${talks.length})` : `Missions (${missions.length})`}
          </button>
        ))}
      </div>

      {tab === "writing" &&
        (writing.length ? (
          <ol className="portfolio-list">
            {writing.map((w) => (
              <li key={w.id} className="portfolio-item">
                <p className="portfolio-meta">
                  <strong>{w.source.label}</strong> · {nice(w.saved)} · {w.words} words
                </p>
                <p className="portfolio-text">{w.text}</p>
              </li>
            ))}
          </ol>
        ) : (
          <p className="muted">
            Nothing yet. Your writing appears here when you write in <a href={href.today}>Today's plan</a> or a writing
            lesson.
          </p>
        ))}

      {tab === "missions" &&
        (missions.length ? (
          <ol className="portfolio-list">
            {missions.map((x) => (
              <li key={x.id} className="portfolio-item">
                <p className="portfolio-meta">
                  <strong>{x.m!.title}</strong> · {nice(x.date)} · {x.how === "well" ? "went well" : x.how === "ok" ? "was OK" : "was hard"}
                </p>
                {x.note && <p className="portfolio-text">{x.note}</p>}
              </li>
            ))}
          </ol>
        ) : (
          <p className="muted">
            Nothing yet. <a href={href.missions()}>Missions</a> are small real-life tasks in English; your notes appear here.
          </p>
        ))}

      {tab === "speaking" &&
        (talks.length ? (
          <ol className="portfolio-list">
            {talks.map((t) => (
              <li key={`${t.id}@${t.at}`} className="portfolio-item">
                <p className="portfolio-meta">
                  <strong>{sourceOf(t.id).label}</strong> · {nice(t.at)} · {Math.floor(t.seconds / 60)}:{String(t.seconds % 60).padStart(2, "0")} ·{" "}
                  {t.wpm ? `${t.wpm} words a minute` : `${t.words} words`} · {t.fillers} {t.fillers === 1 ? "filler" : "fillers"}
                </p>
                <p className="portfolio-text">“{t.text}”</p>
              </li>
            ))}
          </ol>
        ) : (
          <p className="muted">
            Nothing yet. Your talks appear here when you speak with the coach in <a href={href.today}>Today's plan</a> or
            a speaking lesson (speech checking needs Chrome or Edge).
          </p>
        ))}
    </main>
  );
}

function Stat({ n, label }: { n: number; label: string }) {
  return (
    <div className="portfolio-stat">
      <span className="portfolio-n">{n.toLocaleString("en-IN")}</span>
      <span className="portfolio-label">{label}</span>
    </div>
  );
}

import { useState } from "react";
import { findTopic } from "../content";
import { MISSION_LEVELS, MISSIONS, type Mission } from "../courses/english-usage/missions";
import { courses } from "../courses/registry";
import { href, useProgress } from "../lib/hooks";
import { isOpenNow } from "../lib/locks";
import { saveMission } from "../lib/storage";
import { ListenButton } from "./Speech";
import { shortDate } from "../lib/format";
import { todayPlan } from "./Today";

/**
 * Real-world missions (#/missions, #/missions/<id>; content in src/courses/english-usage/missions.ts): small tasks
 * done off the site, with phrases to prepare and a short note afterwards. Never locked; the learner's level (from the
 * path) is marked "Your level". Done missions also appear in My work.
 */

const courseId = courses[0].id;
const HOW: { v: "well" | "ok" | "hard"; label: string }[] = [
  { v: "well", label: "It went well" },
  { v: "ok", label: "It was OK" },
  { v: "hard", label: "It was hard" },
];

export function MissionsPage({ id }: { id?: string }) {
  const m = id ? MISSIONS.find((x) => x.id === id) : undefined;
  return m ? <MissionPage m={m} /> : <MissionList />;
}

function MissionList() {
  const p = useProgress();
  const level = todayPlan(p, courseId).level;
  const done = MISSIONS.filter((m) => p.missions?.[m.id]).length;
  return (
    <main className="narrow missions-page">
      <a className="back" href={href.today}>
        Today's plan
      </a>
      <h1 className="page-title">Missions</h1>
      <p className="muted">
        Small real-life tasks to do away from the screen: English with real people. Prepare the phrases, do the mission,
        then come back and note how it went. Try one a week. {done > 0 && `${done} of ${MISSIONS.length} done.`}
      </p>
      <p className="muted">
        Stay safe: do missions with people you know, in shops and offices, or with official helplines, and never share
        personal details you don't need to. Under 18? Check with a parent first.
      </p>
      {MISSION_LEVELS.map((lv) => (
        <section key={lv} aria-labelledby={`ms-${lv}`}>
          <h2 id={`ms-${lv}`} className="section-title">
            {lv} {lv === level && <span className="lib-note">Your level</span>}
          </h2>
          <ul className="lib-list">
            {MISSIONS.filter((m) => m.level === lv).map((m) => (
              <li key={m.id}>
                <a className="lib-card" href={href.missions(m.id)}>
                  <span className="lib-title">
                    {p.missions?.[m.id] ? "✓ " : ""}
                    {m.title}
                  </span>
                  <span className="lib-meta">{m.task}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}

function MissionPage({ m }: { m: Mission }) {
  const p = useProgress();
  const saved = p.missions?.[m.id];
  const [how, setHow] = useState<"well" | "ok" | "hard" | undefined>(saved?.how);
  const [note, setNote] = useState(saved?.note ?? "");
  const [editing, setEditing] = useState(!saved);
  const lesson = m.lesson ? findTopic(courseId, m.lesson) : undefined;
  const i = MISSIONS.indexOf(m);
  const next = MISSIONS[i + 1];

  return (
    <main className="narrow missions-page">
      <a className="back" href={href.missions()}>
        Missions
      </a>
      <p className="eyebrow">Mission · {m.level}</p>
      <h1 className="page-title">{m.title}</h1>
      <p className="question-text">{m.task}</p>
      {m.note && <p className="muted">{m.note}</p>}

      <section aria-labelledby="ms-prep">
        <h2 id="ms-prep" className="section-title">
          Prepare
        </h2>
        <p className="muted">Listen to each phrase and say it aloud a few times before you go.</p>
        <ul className="mission-phrases">
          {m.phrases.map((ph) => (
            <li key={ph}>
              <span>{ph}</span> <ListenButton text={ph} />
            </li>
          ))}
        </ul>
        {lesson && (
          <p>
            Learn more in{" "}
            {isOpenNow(courseId, lesson.topic.id) ? (
              <a href={href.topic(courseId, lesson.topic.id)}>{lesson.topic.title}</a>
            ) : (
              <>
                <strong>{lesson.topic.title}</strong> (you'll meet it later on your path)
              </>
            )}
            .
          </p>
        )}
      </section>

      <section aria-labelledby="ms-after" className="write-checklist">
        <h2 id="ms-after" className="section-title">
          After the mission
        </h2>
        {!editing && saved ? (
          <>
            <p>
              <strong>{HOW.find((h) => h.v === saved.how)?.label}</strong> ·{" "}
              {shortDate(saved.date)}
            </p>
            {saved.note && <p className="portfolio-text">{saved.note}</p>}
            <button type="button" className="btn btn-quiet" onClick={() => setEditing(true)}>
              Edit my notes
            </button>
          </>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!how) return;
              saveMission(m.id, how, note.trim());
              setEditing(false);
            }}
          >
            <fieldset className="mission-how">
              <legend>How did it go?</legend>
              {HOW.map((h) => (
                <label key={h.v}>
                  <input type="radio" name="how" value={h.v} checked={how === h.v} onChange={() => setHow(h.v)} /> {h.label}
                </label>
              ))}
            </fieldset>
            <label className="mission-note" htmlFor="ms-note">
              A few lines, in English if you can: what happened? Which phrase worked? What would you say next time?
            </label>
            <textarea id="ms-note" className="answer-box" rows={5} value={note} onChange={(e) => setNote(e.target.value)} />
            <button className="btn" type="submit" disabled={!how}>
              I did it: save
            </button>
          </form>
        )}
      </section>

      {next && (
        <p>
          <a className="btn-text" href={href.missions(next.id)}>
            Next mission: {next.title}
          </a>
        </p>
      )}
    </main>
  );
}

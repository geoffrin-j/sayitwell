import { findTopic } from "../content";
import { HOME_SCENES, HOME_START, sceneOfTheWeek, type HomeScene } from "../courses/english-usage/home-english";
import { courses } from "../courses/registry";
import { href, useProgress } from "../lib/hooks";
import { isOpenNow } from "../lib/locks";
import { saveHomeScene } from "../lib/storage";
import { RichText } from "./RichText";
import { shortDate } from "../lib/format";
import { ListenButton } from "./Speech";

/**
 * English at home (#/at-home, #/at-home/start, #/at-home/<scene>; content in src/courses/english-usage/home-english.ts):
 * for families who decide to use English at home. Never locked, because family members are at different levels.
 * "We tried this" ticks are kept in Progress.athome (saveHomeScene). The Today plan suggests the scene of the week.
 */

const courseId = courses[0].id;
const fmt = (d: string) => shortDate(d, { year: false });

export function AtHomePage({ id }: { id?: string }) {
  if (id === "start") return <StartGuide />;
  const scene = id ? HOME_SCENES.find((s) => s.id === id) : undefined;
  return scene ? <ScenePage s={scene} /> : <SceneList />;
}

function SceneList() {
  const p = useProgress();
  const tried = HOME_SCENES.filter((s) => p.athome?.[s.id]).length;
  const week = sceneOfTheWeek();
  return (
    <main className="narrow missions-page">
      <a className="back" href={href.today}>
        Today's plan
      </a>
      <h1 className="page-title">English at home</h1>
      <p className="muted">
        For families who want to use English at home: the phrases for a normal day, from getting up to bedtime. Listen
        together, say them aloud, and try one scene a week. {tried > 0 && `${tried} of ${HOME_SCENES.length} tried.`}
      </p>
      <p>
        <a className="btn" href={href.athome("start")}>
          How to start English at home
        </a>
      </p>
      <p className="muted">
        This week's scene: <a href={href.athome(week.id)}>{week.title}</a>.
      </p>
      <ul className="lib-list">
        {HOME_SCENES.map((s) => (
          <li key={s.id}>
            <a className="lib-card" href={href.athome(s.id)}>
              <span className="lib-title">
                {p.athome?.[s.id] ? "✓ " : ""}
                {s.title}
              </span>
              <span className="lib-meta">{s.when}</span>
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}

function StartGuide() {
  return (
    <main className="narrow missions-page">
      <a className="back" href={href.athome()}>
        English at home
      </a>
      <h1 className="page-title">How to start English at home</h1>
      {HOME_START.map((g) => (
        <section key={g.heading}>
          <h2 className="section-title">{g.heading}</h2>
          <p>
            <RichText text={g.text} />
          </p>
        </section>
      ))}
      <p>
        <a className="btn" href={href.athome(HOME_SCENES[0].id)}>
          First scene: {HOME_SCENES[0].title}
        </a>
      </p>
    </main>
  );
}

function ScenePage({ s }: { s: HomeScene }) {
  const p = useProgress();
  const tried = p.athome?.[s.id];
  const lesson = s.lesson ? findTopic(courseId, s.lesson) : undefined;
  const i = HOME_SCENES.indexOf(s);
  const next = HOME_SCENES[i + 1];
  return (
    <main className="narrow missions-page">
      <a className="back" href={href.athome()}>
        English at home
      </a>
      <p className="eyebrow">
        Scene {i + 1} of {HOME_SCENES.length}
      </p>
      <h1 className="page-title">{s.title}</h1>
      <p className="muted">{s.when}</p>

      {s.groups.map((g) => (
        <section key={g.heading}>
          <h2 className="section-title">{g.heading}</h2>
          <ul className="mission-phrases">
            {g.lines.map((line) => (
              <li key={line}>
                <span>{line}</span> <ListenButton text={line} />
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section>
        <h2 className="section-title">Say it better</h2>
        <ul>
          {s.slips.map(([wrong, right]) => (
            <li key={wrong}>
              ✗ <em>{wrong}</em> → ✓ <strong>{right}</strong>
            </li>
          ))}
        </ul>
      </section>

      <section className="write-checklist">
        <h2 className="section-title">Try it today</h2>
        <p>
          <RichText text={s.challenge} />
        </p>
        {tried ? (
          <p>
            ✓ You tried this on {fmt(tried)}.{" "}
            <button type="button" className="btn btn-quiet" onClick={() => saveHomeScene(s.id)}>
              We tried it again today
            </button>
          </p>
        ) : (
          <button type="button" className="btn" onClick={() => saveHomeScene(s.id)}>
            We tried this
          </button>
        )}
      </section>

      {lesson && (
        <p className="muted">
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

      {next && (
        <p>
          <a className="btn-text" href={href.athome(next.id)}>
            Next scene: {next.title}
          </a>
        </p>
      )}
    </main>
  );
}

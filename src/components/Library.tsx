import { courses } from "../courses/registry";
import { findArticle, library, type LibraryArticle, type LibraryLevel } from "../courses/english-usage/library";
import { CourseContext, href, useProgress } from "../lib/hooks";
import { courseProgress, type Progress } from "../lib/storage";
import { AnyQuestion } from "./AnyQuestion";
import { ListenPassage } from "./Listen";
import { RichText } from "./RichText";

/**
 * The Read and listen library (docs/reading-listening.md): short original articles at three lengths, each with a
 * Listen button (the browser's voices, accent choice) and a few questions. Never locked; answers count for XP and the
 * streak but never enter Review (topic ids "lib-…").
 */

const LEVELS: { level: LibraryLevel; note: string }[] = [
  { level: "Easy", note: "About a minute to read" },
  { level: "Medium", note: "About two minutes" },
  { level: "Longer", note: "About three minutes" },
];

const wordsIn = (a: LibraryArticle) => a.paragraphs.join(" ").split(/\s+/).length;
/** Reading time for a learner: about 100 words a minute, rounded up. */
const minutes = (a: LibraryArticle) => Math.max(1, Math.ceil(wordsIn(a) / 100));

/** Answered every question (right or wrong) at least once. */
const isDone = (p: Progress, a: LibraryArticle) => {
  const answers = courseProgress(p, courses[0].id).answers ?? {};
  return a.questions.every((q) => answers[q.id]);
};

export function LibraryPage({ id }: { id?: string }) {
  const article = id ? findArticle(id) : undefined;
  return article ? <ArticlePage a={article} /> : <LibraryList />;
}

function LibraryList() {
  const p = useProgress();
  const done = library.filter((a) => isDone(p, a)).length;
  return (
    <main className="narrow library-page">
      <h1 className="page-title">Read and listen</h1>
      <p className="muted">
        Short articles and stories to read, listen to in different accents, and check with a few questions. Read one a
        day. No locks: pick any. {done > 0 && `${done} of ${library.length} done.`}
      </p>
      <p className="lib-more">
        <a href={href.more}>Where to find more to read and listen to</a>
      </p>
      {series().map((s) => (
        <section key={s.id} aria-labelledby={`lib-s-${s.id}`}>
          <h2 id={`lib-s-${s.id}`} className="section-title">
            {s.title} <span className="lib-note">A story in {s.parts.length} parts</span>
          </h2>
          <ol className="lib-list">
            {s.parts.map((a) => (
              <li key={a.id}>
                <a className="lib-card" href={href.library(a.id)}>
                  <span className="lib-title">{a.title.replace(/^.*?, part \d+: /, `Part ${a.series!.part}: `)}</span>
                  <span className="lib-meta">
                    {a.level} · {minutes(a)} min{isDone(p, a) ? " · done" : ""}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </section>
      ))}
      {LEVELS.map(({ level, note }) => {
        const list = library.filter((a) => a.level === level && !a.series);
        if (!list.length) return null;
        return (
          <section key={level} aria-labelledby={`lib-${level}`}>
            <h2 id={`lib-${level}`} className="section-title">
              {level} <span className="lib-note">{note}</span>
            </h2>
            <ul className="lib-list">
              {list.map((a) => (
                <li key={a.id}>
                  <a className="lib-card" href={href.library(a.id)}>
                    <span className="lib-title">{a.title}</span>
                    <span className="lib-meta">
                      {a.topic} · {minutes(a)} min{isDone(p, a) ? " · done" : ""}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </main>
  );
}

/** Serial stories, each with its parts in order. */
function series(): { id: string; title: string; parts: LibraryArticle[] }[] {
  const out: { id: string; title: string; parts: LibraryArticle[] }[] = [];
  for (const a of library) {
    if (!a.series) continue;
    const s = out.find((x) => x.id === a.series!.id) ?? (out.push({ id: a.series.id, title: a.series.title, parts: [] }), out[out.length - 1]);
    s.parts.push(a);
  }
  out.forEach((s) => s.parts.sort((x, y) => x.series!.part - y.series!.part));
  return out;
}

function ArticlePage({ a }: { a: LibraryArticle }) {
  const parts = a.series ? series().find((s) => s.id === a.series!.id)!.parts : undefined;
  const standalone = library.filter((x) => !x.series);
  const next = parts
    ? parts.find((x) => x.series!.part === a.series!.part + 1)
    : standalone[(standalone.indexOf(a) + 1) % standalone.length];
  return (
    <main className="narrow library-page">
      <a className="back" href={href.library()}>
        Read and listen
      </a>
      <h1 className="page-title">{a.title}</h1>
      <p className="lib-meta">
        {parts ? `Part ${a.series!.part} of ${parts.length} · ` : ""}
        {a.level} · {a.topic} · {minutes(a)} min
      </p>
      <ListenPassage
        screen={{ type: "listen", id: `lib-${a.id}.listen`, title: a.title, lines: a.paragraphs, rate: a.level === "Easy" ? 0.88 : 0.95 }}
        compact
        playLabel="Listen"
        wordsToggle={false}
      />
      <article className="read-text lib-text">
        {a.paragraphs.map((t, k) => (
          <p key={k}>
            <RichText text={t} />
          </p>
        ))}
      </article>
      <section aria-labelledby="lib-q" className="lib-questions">
        <h2 id="lib-q" className="section-title">
          Check your understanding
        </h2>
        <CourseContext.Provider value={courses[0].id}>
          {a.questions.map((q) => (
            <div key={q.id} className="lib-q">
              <AnyQuestion q={q} topicId={`lib-${a.id}`} onDone={() => {}} />
            </div>
          ))}
        </CourseContext.Provider>
      </section>
      <div className="row lib-next">
        {next ? (
          <a className="btn" href={href.library(next.id)}>
            {parts ? `Next part: ${next.title.replace(/^.*?, part \d+: /, "")}` : `Next: ${next.title}`}
          </a>
        ) : (
          <p className="path-done">The end of the story.</p>
        )}
        <a className="btn-text" href={href.library()}>
          All articles
        </a>
      </div>
    </main>
  );
}

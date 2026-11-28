import { useEffect, useRef, useState, type ReactNode } from "react";
import { PLACEMENT_MINUTES } from "./Placement";
import { site } from "../content/site";
import {
  chaptersOf,
  findTopic,
  loadTopic,
  questionsOf,
  topicIdOf,
  topicsOf,
  useTopic,
  type ChapterMeta,
  type TopicMeta,
} from "../content";
import type { CheatSheetScreen, Question } from "../content/schema";
import { activeCurricula, activeLevels, courseName, courses, curriculumOf, findCourse, type Course } from "../courses/registry";
import { CourseContext, href, useCourseId, useProgress } from "../lib/hooks";
import {
  courseProgress,
  currentStreak,
  dueReviews,
  dueWords,
  exportProgress,
  importProgress,
  rememberPlace,
  resetProgress,
  type Progress,
} from "../lib/storage";
import { lockedBehind, opened, pathFromStart, placedUnit, unfinished } from "../lib/locks";
import { useLessonsAhead } from "../lib/offline";
import { checkpointState, readyCheckpoint } from "./Checkpoint";
import { checkpointAfter, routeCheckpoint } from "../courses/english-usage/checkpoints";
import { CheatSheet } from "./CheatSheet";
import { AnyQuestion } from "./AnyQuestion";
import { PracticeSection } from "./Practice";
import { ReportLink } from "./Report";

/* ---------- Home: pick a curriculum (once there's more than one), a level, then a subject ---------- */

export function Home({ curriculum, level }: { curriculum?: string; level?: string }) {
  const p = useProgress();
  const curList = activeCurricula();
  // Default to where the student was last browsing, else the course they used last, else the first.
  const lastCourse = p.lastCourseId ? findCourse(p.lastCourseId) : undefined;
  const last = p.lastPlace ?? (lastCourse && { curriculum: lastCourse.curriculum, level: lastCourse.level });
  const cur = curList.find((c) => c.id === curriculum) ?? (last && curList.find((c) => c.id === last.curriculum)) ?? curList[0];
  const levels = activeLevels(cur);
  const lvl =
    levels.find((l) => l.id === level) ??
    (last?.curriculum === cur.id ? levels.find((l) => l.id === last.level) : undefined) ??
    // Otherwise the first level with a live course (Cambridge opens on IGCSE until Foundation English is live).
    levels.find((l) => courses.some((c) => c.curriculum === cur.id && c.level === l.id && c.status === "live")) ??
    levels[0];
  // Picking a curriculum or level here is remembered for the next visit.
  useEffect(() => {
    if (curriculum) rememberPlace(cur.id, lvl.id);
  }, [curriculum, cur.id, lvl.id]);
  const streak = currentStreak(p);
  const done = Object.values(p.courses).reduce((n, c) => n + Object.keys(c.completed).length, 0);
  const due = dueReviews(p).length;
  const resume = resumeOf(p);

  return (
    <main className="home">
      <section className="hero">
        <p className="eyebrow">{curList.map((c) => (curList.length === 1 ? c.tagline : c.name)).join(" · ")}</p>
        <h1 className="hero-title">{site.tagline}</h1>
        <p className="hero-sub">
          Short lessons, one question at a time. You guess first, then find out why.
        </p>
      </section>

      {resume && (
        <a className={`resume-card subject-${resume.course.subject}`} href={href.topic(resume.course.id, resume.topic.id)}>
          <span className="resume-label">Pick up where you left off · {courseName(resume.course)}</span>
          <span className="resume-title">{resume.topic.title}</span>
          <span className="btn">Continue</span>
        </a>
      )}

      <section className="course-picker" aria-labelledby="picker-h">
        {curList.length > 1 && (
          <nav className="seg seg-curriculum" aria-label="Curriculum">
            {curList.map((c) => (
              <a key={c.id} href={href.level(c.id)} aria-current={c.id === cur.id ? "page" : undefined}>
                {c.name}
              </a>
            ))}
          </nav>
        )}
        <div className="picker-head">
          <h2 id="picker-h" className="section-title">
            {levels.length > 1 ? `Choose your ${cur.levelNoun}` : "Choose a course"}
          </h2>
          {levels.length > 1 && (
            <nav className="seg" aria-label={cur.levelNoun === "class" ? "Class" : "Level"}>
              {levels.map((l) => (
                <a key={l.id} href={href.level(cur.id, l.id)} aria-current={l.id === lvl.id ? "page" : undefined}>
                  {l.label}
                </a>
              ))}
            </nav>
          )}
        </div>
        <div className="course-cards">
          {courses
            .filter((c) => c.curriculum === cur.id && c.level === lvl.id)
            .map((c) => (
              <CourseCard key={c.id} course={c} p={p} />
            ))}
        </div>
      </section>

      {(done > 0 || due > 0) && (
        <div className="stats">
          <Stat num={streak} label="Day streak" />
          <Stat num={done} label={done === 1 ? "Lesson done" : "Lessons done"} />
          <Stat num={due} label="To review" href={due > 0 ? href.review : undefined} />
        </div>
      )}
    </main>
  );
}

/** The topic the student was last in the middle of: the most recent course first, then any other. */
function resumeOf(p: Progress): { course: Course; topic: TopicMeta } | undefined {
  const ids = Object.keys(p.courses).sort((a, b) => Number(b === p.lastCourseId) - Number(a === p.lastCourseId));
  for (const id of ids) {
    const course = findCourse(id);
    const cp = courseProgress(p, id);
    if (!course || !cp.lastTopicId || cp.inProgress[cp.lastTopicId] === undefined) continue;
    const found = findTopic(id, cp.lastTopicId);
    if (found) return { course, topic: found.topic };
  }
  return undefined;
}

function CourseCard({ course, p }: { course: Course; p: Progress }) {
  const cls = `course-card subject-${course.subject}`;
  if (course.status === "soon") {
    return (
      <div className={`${cls} is-soon`}>
        <h3 className="course-card-title">
          <i className="subject-dot" aria-hidden="true" />
          {course.title}
        </h3>
        <p className="course-card-meta">{course.span}</p>
        <span className="chip">Coming soon</span>
      </div>
    );
  }
  const chapters = chaptersOf(course.id).filter((c) => c.topics.length > 0);
  const topics = topicsOf(course.id);
  const done = topics.filter((t) => courseProgress(p, course.id).completed[t.id]).length;
  const started = done > 0 || Object.keys(courseProgress(p, course.id).inProgress).length > 0;
  // A course whose plan is published before its lessons: link to the plan.
  if (topics.length === 0) {
    return (
      <a className={cls} href={href.course(course.id)}>
        <h3 className="course-card-title">
          <i className="subject-dot" aria-hidden="true" />
          {course.title}
        </h3>
        <p className="course-card-meta">
          {chaptersOf(course.id).length} chapters planned
          <br />
          {course.span}
        </p>
        <span className="chip">Lessons coming soon</span>
        <div className="course-card-foot">
          <span className="course-card-done">See what it will cover</span>
          <span className="btn">See the plan</span>
        </div>
      </a>
    );
  }
  return (
    <a className={cls} href={href.course(course.id)}>
      <h3 className="course-card-title">
        <i className="subject-dot" aria-hidden="true" />
        {course.title}
      </h3>
      <p className="course-card-meta">
        {chapters.length} chapters · {topics.length} topics
        <br />
        {course.span}
      </p>
      <span className="chip">Free while in early access</span>
      {started && (
        <div className="progress" aria-hidden="true">
          <i style={{ width: `${(100 * done) / Math.max(1, topics.length)}%` }} />
        </div>
      )}
      <div className="course-card-foot">
        <span className="course-card-done">
          {started ? `${done} of ${topics.length} done` : "About 12 minutes a topic"}
        </span>
        <span className="btn">{started ? "Continue" : "Start"}</span>
      </div>
    </a>
  );
}

function Stat({ num, label, href: to }: { num: number; label: string; href?: string }) {
  const inner = (
    <>
      <span className="stat-label">{label}</span>
      <span className="stat-num">{num}</span>
    </>
  );
  return to ? (
    <a className="stat" href={to}>
      {inner}
    </a>
  ) : (
    <div className="stat">{inner}</div>
  );
}

/* ---------- One course ---------- */

/** The course page. `intro` replaces the plain hero (the landing page passes its own), `outro` closes the page. */
export function CoursePage({ course, intro, outro }: { course: Course; intro?: ReactNode; outro?: ReactNode }) {
  const p = useProgress();
  const cp = courseProgress(p, course.id);
  const chapters = chaptersOf(course.id);
  const all = topicsOf(course.id);
  const done = all.filter((t) => cp.completed[t.id]).length;
  const due = dueReviews(p, course.id).length;

  const resumeId = cp.lastTopicId && cp.inProgress[cp.lastTopicId] !== undefined ? cp.lastTopicId : undefined;
  const resume = resumeId ? findTopic(course.id, resumeId) : undefined;
  const fresh = all.find((t) => !cp.completed[t.id]);

  return (
    <main className={`home${intro ? " landing" : ""}`}>
      {intro}
      {!intro && courses.length > 1 && (
        <a className="back" href={href.level(course.curriculum, course.level)}>
          All courses
        </a>
      )}
      {!intro && <section className="hero">
        <span className="pill">Free · no sign-up</span>
        {resume ? (
          <>
            <p className="hero-kicker">Pick up where you left off</p>
            <h1 className="hero-title">{resume.topic.title}</h1>
            <a className="btn btn-big" href={href.topic(course.id, resume.topic.id)}>
              Continue
            </a>
          </>
        ) : fresh ? (
          <>
            <h1 className="hero-title">
              English that works <span className="grad-text">in real life</span>.
            </h1>
            <p className="hero-sub">
              Short, free lessons on the English you use every day, from building sentences to emails, calls and
              interviews. About 12 minutes each, with practice that remembers what you got wrong.
            </p>
            <a className="btn btn-big" href={href.topic(course.id, fresh.id)}>
              Start: {fresh.title}
            </a>
          </>
        ) : all.length === 0 ? (
          <>
            <h1 className="hero-title">
              {course.title}: <span className="grad-text">the course plan</span>
            </h1>
            <p className="hero-sub">Lessons are being written. Here is everything the course will cover, unit by unit.</p>
          </>
        ) : (
          <>
            <h1 className="hero-title">You've finished everything so far.</h1>
            <p className="hero-sub">New topics are on the way. Review keeps what you've learnt fresh.</p>
          </>
        )}
      </section>}

      {all.length > 0 && (!intro || done > 0 || due > 0) && (
      <>
      <div className="stats">
        <Stat num={done} label={done === 1 ? "Lesson done" : "Lessons done"} />
        <Stat num={all.length - done} label="To go" />
        <Stat num={due} label="To review" href={due > 0 ? href.review : undefined} />
      </div>
      <a className="btn btn-quiet how-link" href={href.stats(course.id)}>
        How am I doing?
      </a>
      </>
      )}

      {course.paths && all.length > 0 && <LearningPaths course={course} chapters={chapters} completed={cp.completed} />}

      <section aria-labelledby="chapters-h">
        <div className="section-head">
          <p className="eyebrow">{curriculumOf(course).chapterOrder}</p>
          <h2 id="chapters-h" className="section-title">
            All lessons
          </h2>
          {course.hasNotes && all.length > 0 && (
            <a className="btn btn-quiet notes-link" href={href.notes(course.id)}>
              All notes
            </a>
          )}
        </div>
        {/* Syllabus units (Cambridge) head their chapters; NCERT chapters have no unit. */}
        {groupByUnit(chapters).map(({ unit, chapters: cs }) => {
          const topics = cs.flatMap((c) => c.topics);
          const doneHere = topics.filter((t) => cp.completed[t.id]).length;
          const body = (
            <>
              {unit && course.unitTest && cs.some((c) => c.practice > 0) && (() => {
                const n = unitsOf(chapters).find((u) => u.name === unit)!.n;
                const cfg = course.byUnit?.[n]?.unitTest ?? course.unitTest;
                if (unfinished(cs, cp).length > 0)
                  return (
                    <span className="btn btn-quiet unit-paper is-locked" aria-disabled="true" title="Finish every lesson in this unit to open its test.">
                      <LockIcon /> Unit test: opens when this unit's lessons are done
                    </span>
                  );
                return (
                  <a className="btn btn-quiet unit-paper" href={href.unitTest(course.id, n)}>
                    {cfg.link ?? "Timed unit test"}
                  </a>
                );
              })()}
              {(() => {
                const n = unit ? unitsOf(chapters).find((u) => u.name === unit)?.n : undefined;
                // Path checkpoints sit under their last unit; a route's checkpoint sits under the route's last unit.
                const route = cs[0]?.route;
                const lastOfRoute = route ? Math.max(...unitsOf(chapters).filter((u) => u.chapters.some((c) => c.route === route)).map((u) => u.n)) : undefined;
                const cpt = n === undefined || !course.paths ? undefined : route ? (n === lastOfRoute ? routeCheckpoint(route) : undefined) : checkpointAfter(n);
                if (!cpt) return null;
                const st = checkpointState(p, cpt);
                return (
                  <a className={`btn btn-quiet unit-paper${st.open ? "" : " is-locked"}`} href={href.checkpoint(cpt.n)}>
                    {st.done ? "✓ " : ""}Checkpoint {cpt.n}: {cpt.title}
                    {st.open ? "" : cpt.route ? " (opens when this route's lessons are done)" : " (opens when these units are done)"}
                  </a>
                );
              })()}
              <ol className="chapter-list">
                {cs.map((c) => (
                  <ChapterRow
                    key={c.id}
                    c={c}
                    completed={c.topics.filter((t) => cp.completed[t.id]).length}
                    locked={!!c.topics[0] && !!lockedBehind(c, c.topics[0].id, cp)}
                  />
                ))}
              </ol>
            </>
          );
          // On the home page each unit is folded: name and progress; the unit with the next lesson starts open.
          if (intro && unit)
            return (
              <details key={unit} className="unit-fold" open={!!fresh && topics.some((t) => t.id === fresh.id)}>
                <summary>
                  <span className="unit-fold-name">{unit}</span>
                  <span className="unit-fold-count">
                    {doneHere} / {topics.length} lessons
                  </span>
                </summary>
                {body}
              </details>
            );
          return (
            <div key={unit ?? "all"}>
              {unit && <h3 className="unit-heading">{unit}</h3>}
              {body}
            </div>
          );
        })}
      </section>
      {outro}
    </main>
  );
}

/** Routes through the units. With one route (the single study path), a compact card: where you are, progress and
 *  the next lesson. With several, a card per route listing its units. */
function LearningPaths({ course, chapters, completed }: { course: Course; chapters: ChapterMeta[]; completed: Record<string, unknown> }) {
  const p = useProgress();
  const units = unitsOf(chapters);
  // The next lessons (path, then the routes), fetched ahead so they open offline.
  useLessonsAhead(
    course.id,
    [...pathFromStart(chapters), ...chapters.filter((c) => c.route && c.route !== "pack").flatMap((c) => c.topics)].filter(
      (t) => !completed[t.id],
    ),
  );
  if (course.paths!.length === 1) {
    const path = course.paths![0];
    const ready = readyCheckpoint(p);
    // The path is every chapter without a route; the Casual and Formal routes open after it (docs/vision.md, Phase D).
    const topics = chapters.filter((c) => !c.route).flatMap((c) => c.topics);
    const done = topics.filter((t) => completed[t.id]).length;
    // After a placement check, "next" starts from the placed unit (earlier units stay open to go back to).
    const next = pathFromStart(chapters).find((t) => !completed[t.id]);
    const start = placedUnit();
    const routes = ROUTES.map((r) => {
      const ts = chapters.filter((c) => c.route === r.id).flatMap((c) => c.topics);
      return { ...r, total: ts.length, done: ts.filter((t) => completed[t.id]).length, next: ts.find((t) => !completed[t.id]) };
    }).filter((r) => r.total > 0);
    const unit = next ? units.find((u) => u.chapters.some((c) => c.topics.some((t) => t.id === next.id))) : undefined;
    const pct = topics.length ? Math.round((done / topics.length) * 100) : 0;
    return (
      <section className="paths" id="paths" aria-labelledby="paths-h">
        <div className="section-head">
          <h2 id="paths-h" className="section-title">
            {path.title}
          </h2>
        </div>
        <article className="path-card path-one">
          <p className="path-who">{path.who}</p>
          {unit && (
            <p className="path-where">
              <strong>Now: Unit {unit.n}</strong>, {unit.name.replace(/^Unit \d+ · /, "")}
            </p>
          )}
          <div className="path-bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label="Course progress">
            <span style={{ width: `${pct}%` }} />
          </div>
          <p className="path-count muted">
            {done} of {topics.length} lessons done · {units.filter((u) => u.chapters.some((c) => !c.route)).length} units
          </p>
          {start > 0 ? (
            <p className="path-count muted">
              Started at Unit {start} after the placement check. Units before it are open whenever you want them.
            </p>
          ) : (
            done < 15 && (
              <p className="path-count muted">
                Know some English already? <a href={href.placement}>Take the placement check</a> (about {PLACEMENT_MINUTES} minutes) to start at the right unit.
                {" "}Learning as a family? Try <a href={href.athome()}>English at home</a>.
              </p>
            )
          )}
          {ready && (
            <a className="btn path-go" href={href.checkpoint(ready.n)}>
              Checkpoint {ready.n} is ready: {ready.title}
            </a>
          )}
          {next ? (
            <a className={`btn path-go${ready ? " btn-quiet" : ""}`} href={href.topic(course.id, next.id)}>
              {done ? "Continue" : "Start"}: {next.title}
            </a>
          ) : routes.length === 0 || routes.every((r) => !r.next) ? (
            <p className="path-done">Course complete</p>
          ) : (
            <p className="path-done">Path complete. Two routes are open now: take them in either order.</p>
          )}
        </article>
        {routes.length > 0 && (
          <div className="route-grid">
            {routes.map((r) => (
              <article key={r.id} className="path-card route-card">
                <h3 className="path-title">{r.title}</h3>
                <p className="path-who">{r.who}</p>
                {/* The count only means something once the route is open (or already started). */}
                {(!next || r.done > 0) && (
                  <p className="path-count muted">
                    {r.done} of {r.total} lessons done
                  </p>
                )}
                {next ? (
                  <p className="route-wait muted">Opens when you finish Unit {lastPathUnit(units, chapters)}.</p>
                ) : r.next ? (
                  <a className="btn path-go" href={href.topic(course.id, r.next.id)}>
                    {r.done ? "Continue" : "Start"}: {r.next.title}
                  </a>
                ) : (
                  <p className="path-done">Route complete</p>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    );
  }
  return (
    <section className="paths" id="paths" aria-labelledby="paths-h">
      <div className="section-head">
        <h2 id="paths-h" className="section-title">
          Where to start
        </h2>
      </div>
      <div className="path-grid">
        {course.paths!.map((path) => {
          const us = path.units.map((n) => units.find((u) => u.n === n)).filter((u) => u !== undefined);
          const topics = us.flatMap((u) => u.chapters.flatMap((c) => c.topics));
          const next = topics.find((t) => !completed[t.id]);
          const started = topics.some((t) => completed[t.id]);
          return (
            <article key={path.title} className="path-card">
              <h3 className="path-title">{path.title}</h3>
              <p className="path-who">{path.who}</p>
              <ol className="path-units">
                {us.map((u) => {
                  const done = u.chapters.every((c) => c.topics.every((t) => completed[t.id]));
                  return (
                    <li key={u.n}>
                      <a className={`path-unit${done ? " is-done" : ""}`} href={href.chapter(course.id, u.chapters[0].id)}>
                        <span className="path-unit-n">{u.n}</span> {u.name.replace(/^Unit \d+ · /, "")}
                      </a>
                    </li>
                  );
                })}
              </ol>
              {next ? (
                <a className="btn btn-quiet path-go" href={href.topic(course.id, next.id)}>
                  {started ? "Continue" : "Start"}: {next.title}
                </a>
              ) : (
                <p className="path-done">Route complete</p>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

/** The two Phase D routes (docs/vision.md): both open after the path, in either order. */
const ROUTES: { id: "casual" | "formal" | "pack"; title: string; who: string }[] = [
  { id: "casual", title: "Casual route", who: "English with friends, neighbours and family: keeping a conversation going, telling stories, jokes, saying sorry, comforting someone, and chats, posts and staying safe online." },
  { id: "formal", title: "Formal route", who: "English for running your life and for work beyond the basics: banks, offices, official letters, renting, doctors, the police, meetings, negotiating and feedback." },
  { id: "pack", title: "Work packs (optional)", who: "Extra English for one job at a time: nursing and care, hotels and hospitality, shops and retail, office and IT, and teaching. Take only the packs you need; they don't count towards the route checkpoints." },
];

/** Number of the last unit on the path (before the routes). */
function lastPathUnit(units: { n: number; chapters: ChapterMeta[] }[], chapters: ChapterMeta[]): number {
  const path = new Set(chapters.filter((c) => !c.route).map((c) => c.id));
  return Math.max(...units.filter((u) => u.chapters.some((c) => path.has(c.id))).map((u) => u.n));
}

/** The course's syllabus units, in order. `n` is the unit's number in URLs (unit-1…): taken from a name like
 *  "Unit 0 · Start here", otherwise its position, so a unit added in front doesn't renumber saved tests. */
export function unitsOf(chapters: ChapterMeta[]): { name: string; n: number; chapters: ChapterMeta[] }[] {
  return groupByUnit(chapters)
    .flatMap((g) => (g.unit ? [{ name: g.unit, chapters: g.chapters }] : []))
    .map((u, i) => ({ ...u, n: Number(/^Unit (\d+)\b/.exec(u.name)?.[1] ?? i + 1) }));
}

/** The unit with this URL number. */
export function unitNumbered(chapters: ChapterMeta[], n: number) {
  return unitsOf(chapters).find((u) => u.n === n);
}

/** Consecutive chapters with the same unit, in order. */
function groupByUnit(chapters: ChapterMeta[]): { unit?: string; chapters: ChapterMeta[] }[] {
  const out: { unit?: string; chapters: ChapterMeta[] }[] = [];
  for (const c of chapters) {
    const last = out[out.length - 1];
    if (last && last.unit === c.unit) last.chapters.push(c);
    else out.push({ unit: c.unit, chapters: [c] });
  }
  return out;
}

function ChapterRow({ c, completed, locked }: { c: ChapterMeta; completed: number; locked?: boolean }) {
  const courseId = useCourseId();
  const total = c.topics.length + (c.upcoming?.length ?? 0);
  const ready = c.topics.length > 0;
  const inner = (
    <>
      <span className="chapter-num">{c.number}</span>
      <span className="chapter-title">{c.title}</span>
      <span className="chapter-meta">
        {ready && locked ? (
          <>
            <LockIcon /> Opens after the chapter before
          </>
        ) : ready ? `${completed} of ${total} done` : c.upcoming?.length ? `Coming soon · ${c.upcoming.length} ${c.upcoming.length === 1 ? "lesson" : "lessons"} planned` : "Coming soon"}
      </span>
    </>
  );
  return (
    <li>
      {ready && locked ? (
        <div className="chapter-row is-locked" aria-disabled="true">
          {inner}
        </div>
      ) : ready ? (
        <a className="chapter-row" href={href.chapter(courseId, c.id)}>
          {inner}
        </a>
      ) : c.upcoming?.length ? (
        // Not written yet: open it to see the planned lessons.
        <details className="chapter-plan">
          <summary className="chapter-row is-locked">{inner}</summary>
          <ul className="chapter-plan-list">
            {c.upcoming.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </details>
      ) : (
        <div className="chapter-row is-locked">{inner}</div>
      )}
    </li>
  );
}

export function ChapterPage({ course, chapter, focusPractice }: { course: Course; chapter: ChapterMeta; focusPractice?: boolean }) {
  const cp = courseProgress(useProgress(), course.id);
  // The chapter test and practice questions open once every lesson in the chapter is finished.
  const left = unfinished([chapter], cp).length;
  const leftText = `Finish ${left === 1 ? "the last lesson" : `the ${left} lessons left`} in this chapter to open it.`;
  return (
    <main className="chapter-page">
      <a className="back" href={href.course(course.id)}>
        {courseName(course)}
      </a>
      <h1 className="page-title">
        <span className="chapter-num">{chapter.number}</span> {chapter.title}
      </h1>
      {chapter.topics.length > 0 && (
        <div className="chapter-actions">
          {course.hasNotes && (
            <a className="btn btn-quiet notes-link" href={href.notes(course.id, chapter.id)}>
              Chapter notes
            </a>
          )}
          {left > 0 ? (
            <span className="btn btn-quiet notes-link is-locked" aria-disabled="true" title={leftText}>
              <LockIcon /> Chapter test
            </span>
          ) : (
            <a className="btn btn-quiet notes-link" href={href.test(course.id, chapter.id)}>
              Chapter test
            </a>
          )}
          {course.mcqPaper && chapter.practice > 0 && left === 0 && (
            <a className="btn btn-quiet notes-link" href={href.mcq(course.id, chapter.id)}>
              Timed MCQ
            </a>
          )}
        </div>
      )}
      <ol className="topic-list">
        {chapter.topics.map((t) => {
          const before = lockedBehind(chapter, t.id, cp);
          if (before)
            return (
              <li key={t.id}>
                <div className="topic-row is-locked" aria-disabled="true">
                  <span className="topic-title">{t.title}</span>
                  <span className="topic-summary">Finish “{before.title}” to open this lesson.</span>
                  <span className="topic-status">
                    <LockIcon /> Locked
                  </span>
                </div>
              </li>
            );
          const status = cp.completed[t.id]
            ? "Done"
            : cp.inProgress[t.id] !== undefined
              ? "In progress"
              : `${t.minutes} min`;
          return (
            <li key={t.id}>
              <a className="topic-row" href={href.topic(course.id, t.id)}>
                <span className="topic-title">{t.title}</span>
                <span className="topic-summary">{t.summary}</span>
                <span className={`topic-status ${cp.completed[t.id] ? "is-done" : ""}`}>{status}</span>
              </a>
            </li>
          );
        })}
        {chapter.upcoming?.map((title) => (
          <li key={title}>
            <div className="topic-row is-locked">
              <span className="topic-title">{title}</span>
              <span className="topic-status">Coming soon</span>
            </div>
          </li>
        ))}
      </ol>
      {chapter.practice > 0 &&
        (left > 0 ? (
          <section className="chapter-practice" aria-labelledby="practice-h">
            <p className="chip">End of chapter</p>
            <h2 id="practice-h" className="section-title">
              Practice questions and chapter test
            </h2>
            <p className="muted">
              <LockIcon /> {leftText.replace(" it.", " them.")} They check the whole chapter, so they come after its lessons.
            </p>
          </section>
        ) : (
          <PracticeSection course={course} chapter={chapter} focus={focusPractice} />
        ))}
      <p className="report-row">
        <ReportLink where={`${chapter.number} ${chapter.title}`} label="Spotted a mistake in this chapter? Report it" />
      </p>
    </main>
  );
}


/** On the Review page: saved words due today live on the My words page. */
function WordsDue() {
  const n = dueWords(useProgress()).length;
  if (!n) return null;
  return (
    <a className="words-due" href={href.words}>
      <strong>
        {n} saved {n === 1 ? "word" : "words"} to review
      </strong>
      <span>Go to My words</span>
    </a>
  );
}

export const LockIcon = () => (
  <svg className="lock-icon" viewBox="0 0 16 16" width="11" height="11" aria-hidden="true">
    <rect x="3" y="7" width="10" height="7" rx="1.5" fill="currentColor" />
    <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" fill="none" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);

/* ---------- Review, across every course ---------- */

interface ReviewItem {
  question: Question;
  course: Course;
  topicId: string;
  topicTitle: string;
}

export function ReviewPage() {
  const p = useProgress();
  // Freeze the list when the page opens, so answered questions don't vanish mid-review.
  const [due] = useState(() =>
    dueReviews(p).filter((d) => findCourse(d.courseId) && findTopic(d.courseId, topicIdOf(d.questionId))),
  );
  const [items, setItems] = useState<ReviewItem[] | "error" | undefined>(due.length ? undefined : []);
  const [pos, setPos] = useState(0);
  const [answered, setAnswered] = useState(false);

  // Download (or read from cache) only the topics that have questions due.
  useEffect(() => {
    if (due.length === 0) return;
    let live = true;
    const keys = [...new Set(due.map((d) => `${d.courseId}/${topicIdOf(d.questionId)}`))];
    Promise.all(
      keys.map((k) => {
        const [courseId, topicId] = k.split("/");
        return loadTopic(courseId, topicId).then((topic) => ({ courseId, topic }));
      }),
    ).then(
      (loaded) => {
        const byId = new Map<string, ReviewItem>();
        for (const { courseId, topic } of loaded) {
          const course = findCourse(courseId)!;
          for (const q of questionsOf(topic)) {
            byId.set(`${courseId}/${q.id}`, { question: q, course, topicId: topic.id, topicTitle: topic.title });
          }
        }
        if (live) setItems(due.flatMap((d) => byId.get(`${d.courseId}/${d.questionId}`) ?? []));
      },
      () => live && setItems("error"),
    );
    return () => {
      live = false;
    };
  }, [due]);

  if (items === undefined || items === "error") {
    return (
      <main className="narrow">
        <h1 className="page-title">Review</h1>
        <WordsDue />
        {items === "error" ? (
          <p className="muted" role="alert">
            Couldn't download today's questions. Check your connection and try again.
          </p>
        ) : (
          <p className="muted" role="status">
            Loading today's questions…
          </p>
        )}
      </main>
    );
  }

  if (items.length === 0 || pos >= items.length) {
    const empty = items.length === 0;
    return (
      <main className="narrow">
        <h1 className="page-title">{empty ? "Nothing to review today" : "Review done"}</h1>
        <WordsDue />
        <p className="muted">
          {empty
            ? "Questions you miss come back here after 1 day, then 3, then 7. Get one right three times and it's gone for good."
            : "That's everything due today."}
        </p>
        <a className="btn" href={href.home}>
          Back to home
        </a>
      </main>
    );
  }

  const { question, course, topicId, topicTitle } = items[pos];

  return (
    <main className={`narrow subject-${course.subject}`}>
      {pos === 0 && <WordsDue />}
      <p className="back">
        Review: {pos + 1} of {items.length} ({courseName(course)}, {topicTitle})
      </p>
      <CourseContext.Provider value={course.id}>
        <div key={`${course.id}/${question.id}`}>
          <AnyQuestion q={question} topicId={topicId} onDone={() => setAnswered(true)} />
        </div>
      </CourseContext.Provider>
      <div className="continue-bar">
        <button
          className="btn btn-big"
          disabled={!answered}
          onClick={() => {
            setPos(pos + 1);
            setAnswered(false);
          }}
        >
          {answered ? "Next question" : "Answer to continue"}
        </button>
      </div>
    </main>
  );
}

/* ---------- Progress ---------- */

/** Saves all progress as a file the learner can keep or load on another device. */
export function downloadProgress() {
  const blob = new Blob([exportProgress()], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `${site.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-progress-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
}

export function SettingsPage() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState("");
  const [confirming, setConfirming] = useState(false);

  function download() {
    downloadProgress();
    setMessage("Progress file downloaded.");
  }

  async function upload(file: File) {
    try {
      importProgress(await file.text());
      setMessage("Progress loaded.");
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "That file couldn't be read.");
    }
  }

  return (
    <main className="narrow settings">
      <h1 className="page-title">Your progress</h1>

      <section>
        <h2>Move to another device</h2>
        <p className="muted">
          Progress for every course is saved in this browser only. Download it here, then load
          it on your other phone or laptop.
        </p>
        <div className="row">
          <button className="btn" onClick={download}>
            Download progress
          </button>
          <button className="btn btn-quiet" onClick={() => fileRef.current?.click()}>
            Load progress file
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])}
          />
        </div>
        {message && (
          <p className="muted" role="status">
            {message}
          </p>
        )}
      </section>

      <section>
        <h2>Start over</h2>
        <p className="muted">Clears your streak, finished topics and review questions in every course.</p>
        {confirming ? (
          <div className="row">
            <button
              className="btn btn-danger"
              onClick={() => {
                resetProgress();
                setConfirming(false);
                setMessage("Progress cleared.");
              }}
            >
              Yes, clear everything
            </button>
            <button className="btn btn-quiet" onClick={() => setConfirming(false)}>
              Keep my progress
            </button>
          </div>
        ) : (
          <button className="btn btn-danger" onClick={() => setConfirming(true)}>
            Clear all progress
          </button>
        )}
      </section>
    </main>
  );
}

/* ---------- Notes (courses whose topics end in a cheat sheet) ---------- */

export function NotesPage({ course, focus }: { course: Course; focus?: string }) {
  const chapters = chaptersOf(course.id);
  const focusTopic = focus ? findTopic(course.id, focus) : undefined;
  const focusChapter = focusTopic?.chapter ?? chapters.find((c) => c.id === focus);
  const cp = courseProgress(useProgress(), course.id);
  // Notes only for lessons the learner has opened, so locked lessons stay unseen.
  const shown = (focusChapter ? [focusChapter] : chapters)
    .map((c) => ({ ...c, topics: c.topics.filter((t) => opened(t.id, cp)) }))
    .filter((c) => c.topics.length > 0);

  return (
    <main className="notes-page">
      <a className="back" href={focusChapter ? href.notes(course.id) : href.course(course.id)}>
        {focusChapter ? "All notes" : courseName(course)}
      </a>
      <h1 className="page-title">{focusChapter ? `${focusChapter.title} notes` : `${course.title} notes`}</h1>
      <p className="muted notes-intro">
        The summary sheet from the end of each lesson you've opened. Open one to revise.
      </p>
      {shown.map((c) => (
        <section key={c.id} className="notes-chapter" aria-labelledby={`notes-${c.id}`}>
          <h2 id={`notes-${c.id}`} className="notes-chapter-title">
            <span className="chapter-num">{c.number}</span> {c.title}
          </h2>
          {c.topics.map((t) => (
            <NotesTopic key={t.id} t={t} initiallyOpen={focusTopic?.topic.id === t.id} />
          ))}
        </section>
      ))}
      {shown.length === 0 && <p className="muted">Notes appear here for each lesson you open.</p>}
    </main>
  );
}

/** One topic on the Notes page. Its cheat sheet downloads only when opened. */
function NotesTopic({ t, initiallyOpen }: { t: TopicMeta; initiallyOpen: boolean }) {
  const courseId = useCourseId();
  const [open, setOpen] = useState(initiallyOpen);
  return (
    <details className="notes-topic" open={initiallyOpen} onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary>
        <span className="notes-topic-title">{t.title}</span>
        <span className="notes-topic-meta">{t.summary}</span>
      </summary>
      {open && <NotesSheet id={t.id} />}
      <a className="btn-text" href={href.topic(courseId, t.id)}>
        Go through the topic
      </a>
    </details>
  );
}

function NotesSheet({ id }: { id: string }) {
  const state = useTopic(useCourseId(), id);
  if (state.status === "loading") return <p className="muted" role="status">Loading…</p>;
  if (state.status === "error") {
    return (
      <p className="muted" role="alert">
        Couldn't download these notes. Check your connection.
      </p>
    );
  }
  const sheet = state.value.screens.find((s): s is CheatSheetScreen => s.type === "cheatsheet");
  return sheet ? <CheatSheet sheet={sheet} /> : null;
}

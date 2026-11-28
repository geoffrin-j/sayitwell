import { chaptersOf, topicIdOf, topicsOf } from "../content";
import { courseName, type Course } from "../courses/registry";
import { href, useProgress } from "../lib/hooks";
import { courseProgress, currentStreak, dueReviews, today } from "../lib/storage";

/** Minimum answers in a chapter before we call it strong or weak. */
const MIN_ANSWERS = 5;

const pct = (x: number) => `${Math.round(x * 100)}%`;

/** "How am I doing?": a self-check of progress, accuracy, written answers and review. */
export function StatsPage({ course }: { course: Course }) {
  const p = useProgress();
  const cp = courseProgress(p, course.id);
  const chapters = chaptersOf(course.id).filter((c) => c.topics.length > 0);
  const allTopics = topicsOf(course.id);
  const chapterOf = new Map<string, string>();
  for (const c of chapters) for (const t of c.topics) chapterOf.set(t.id, c.id);

  const answers = Object.entries(cp.answers ?? {});
  const written = Object.entries(cp.written ?? {});
  const done = allTopics.filter((t) => cp.completed[t.id]).length;
  const firstRight = answers.filter(([, a]) => a.first === 1).length;
  const writtenAvg = written.length ? written.reduce((s, [, v]) => s + v, 0) / written.length : 0;
  const due = dueReviews(p, course.id).length;
  const inReview = Object.keys(cp.review).length;
  const mastered = cp.mastered ?? 0;

  const rows = chapters.map((c) => {
    const inCh = answers.filter(([q]) => chapterOf.get(topicIdOf(q)) === c.id);
    const right = inCh.filter(([, a]) => a.first === 1).length;
    const topicsDone = c.topics.filter((t) => cp.completed[t.id]).length;
    return { c, topicsDone, n: inCh.length, acc: inCh.length ? right / inCh.length : null };
  });
  const rated = rows.filter((r) => r.acc !== null && r.n >= MIN_ANSWERS) as (typeof rows[number] & { acc: number })[];
  const strongest = rated.length ? rated.reduce((a, b) => (b.acc > a.acc ? b : a)) : undefined;
  const weakest = rated.length > 1 ? rated.reduce((a, b) => (b.acc < a.acc ? b : a)) : undefined;

  // Last 14 days of activity (any course on this device).
  const active = new Set(p.activeDays ?? []);
  const days = Array.from({ length: 14 }, (_, i) => today(i - 13));
  const activeCount = days.filter((d) => active.has(d)).length;

  const summary: string[] = [];
  if (strongest && strongest.acc >= 0.6) summary.push(`Strongest so far: **${strongest.c.title}**, ${pct(strongest.acc)} right first time.`);
  if (weakest && (weakest !== strongest || weakest.acc < 0.6) && weakest.acc < 0.75) {
    summary.push(`Needs work: **${weakest.c.title}**, ${pct(weakest.acc)} right first time. Its Review questions are the quickest fix.`);
  }
  if (written.length >= 3) {
    summary.push(
      writtenAvg >= 0.75
        ? `Your written answers cover ${pct(writtenAvg)} of the key points. That's board-exam standard.`
        : `Your written answers cover ${pct(writtenAvg)} of the key points. Before writing, list the points you'll make.`,
    );
  }
  summary.push(
    due > 0
      ? `${due} Review ${due === 1 ? "question is" : "questions are"} due today. Clearing them is the best use of 5 minutes.`
      : inReview > 0
        ? `Nothing due in Review today. ${inReview} ${inReview === 1 ? "question comes" : "questions come"} back over the next few days.`
        : "Review is clear. Nice.",
  );

  return (
    <main className="narrow stats-page">
      <a className="back" href={href.course(course.id)}>
        {courseName(course)}
      </a>
      <h1 className="page-title">How am I doing?</h1>

      {answers.length === 0 && done === 0 ? (
        <p className="muted">
          Nothing to show yet. Finish a topic or two and this page fills in: progress, how often
          you're right first time, and how complete your written answers are.
        </p>
      ) : (
        <>
          <ul className="how-summary">
            {summary.map((s, i) => (
              <li key={i} dangerouslySetInnerHTML={{ __html: s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>") }} />
            ))}
          </ul>

          <div className="how-tiles">
            <Tile num={`${done}/${allTopics.length}`} label="Topics done" />
            <Tile num={answers.length ? pct(firstRight / answers.length) : "–"} label="Right first time" sub={`${answers.length} questions`} />
            <Tile num={written.length ? pct(writtenAvg) : "–"} label="Key points in written answers" sub={`${written.length} answers`} />
            <Tile num={String(mastered)} label="Mastered in Review" sub={`${inReview} still in Review`} />
          </div>

          <section className="how-block" aria-labelledby="how-days">
            <h2 id="how-days">Last 14 days</h2>
            <div className="how-days" aria-label={`Active on ${activeCount} of the last 14 days`}>
              {days.map((d) => (
                <span key={d} className={`how-day${active.has(d) ? " is-on" : ""}`} title={d} />
              ))}
            </div>
            <p className="muted">
              Active on {activeCount} of 14 days · streak {currentStreak(p)}{" "}
              {currentStreak(p) === 1 ? "day" : "days"}
            </p>
          </section>

          <section className="how-block" aria-labelledby="how-ch">
            <h2 id="how-ch">By chapter</h2>
            <ul className="how-chapters">
              {rows.map(({ c, topicsDone, n, acc }) => (
                <li key={c.id}>
                  <a href={href.chapter(course.id, c.id)} className="how-ch">
                    <span className="how-ch-title">
                      <span className="chapter-num">{c.number}</span> {c.title}
                    </span>
                    <span className="progress" aria-hidden="true">
                      <i style={{ width: `${(100 * topicsDone) / c.topics.length}%` }} />
                    </span>
                    <span className="how-ch-meta">
                      {topicsDone}/{c.topics.length} topics
                      {acc !== null && (
                        <span className={`how-acc ${n >= MIN_ANSWERS ? (acc >= 0.75 ? "good" : acc < 0.5 ? "bad" : "") : ""}`}>
                          {pct(acc)} right first time
                        </span>
                      )}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
          <p className="muted how-note">
            Based on this device only. "Right first time" counts each question's first attempt;
            written answers use {course.buddy?.name ?? "the checker"}'s latest check.
          </p>
        </>
      )}
    </main>
  );
}

function Tile({ num, label, sub }: { num: string; label: string; sub?: string }) {
  return (
    <div className="how-tile">
      <span className="how-num">{num}</span>
      <span className="how-label">{label}</span>
      {sub && <span className="how-sub">{sub}</span>}
    </div>
  );
}

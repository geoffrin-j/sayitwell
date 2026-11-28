import type { ReactNode } from "react";
import { findTopic, topicsOf } from "../content";
import type { Course } from "../courses/registry";
import { href, useProgress } from "../lib/hooks";
import { courseProgress, currentStreak, today } from "../lib/storage";
import { greeting, numberWord } from "../lib/format";
import { CoursePage, downloadProgress } from "./Pages";
import { GoalBar } from "./Me";
import { WordOfTheDay } from "./Words";
import { TodayCard } from "./Today";
import { cloudEnabled, useCloud } from "../lib/cloud";
import { site } from "../content/site";
import { dismissNote, noteDue } from "../lib/storage";

/**
 * The home page: a welcoming landing (hero, about, what you'll learn, how a lesson works) above the course's
 * single study path ("Your path") and the full lesson list, closed by a call to start.
 * Every claim here is true of the course; no invented numbers or testimonials.
 */
export function Landing({ course }: { course: Course }) {
  const p = useProgress();
  const cp = courseProgress(p, course.id);
  const all = topicsOf(course.id);
  const resumeId = cp.lastTopicId && cp.inProgress[cp.lastTopicId] !== undefined ? cp.lastTopicId : undefined;
  const resume = resumeId ? findTopic(course.id, resumeId) : undefined;
  const next = all.find((t) => !cp.completed[t.id]) ?? all[0];
  const started = all.some((t) => cp.completed[t.id]);
  const streak = currentStreak(p);
  const practisedToday = p.streak.lastDay === today();
  const days = numberWord(streak);
  const go = resume ? resume.topic : next;
  const goLabel = resume || started ? "Continue learning" : "Start learning";
  const toPaths = () => document.getElementById("paths")?.scrollIntoView({ behavior: "smooth", block: "start" });

  // Progress lives only in this browser: once someone has started, remind them (monthly) to keep a backup.
  const recentBackup = !!p.lastBackup && p.lastBackup >= new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10);
  const cloud = useCloud();
  // With accounts: invite guests to sign up (every 3 days if closed). Without: suggest a backup file (monthly).
  const showSave = cloudEnabled && started && cloud.status === "out" && noteDue(p, "save", 3);
  const showBackup = !cloudEnabled && started && !recentBackup && noteDue(p, "backup", 30);

  const intro = (
    <>
      {cloud.status === "setup" && (
        <aside className="backup-note" role="note">
          <p>
            <strong>One more step:</strong> you're signed in, but your account isn't finished. Choose a nickname so your
            progress is saved.
          </p>
          <div className="backup-actions">
            <a className="lp-btn lp-btn-dark lp-btn-small" href={href.signin}>
              Choose a nickname
            </a>
          </div>
        </aside>
      )}
      {showSave && (
        <aside className="backup-note" role="note">
          <p>
            <strong>Save your progress.</strong> Right now it's only in this browser, so clearing it or changing phones
            would lose it. Create a free account to keep your lessons, streak, XP and badges safe on any device.
          </p>
          <div className="backup-actions">
            <a className="lp-btn lp-btn-dark lp-btn-small" href={href.signin}>
              Create a free account
            </a>
            <button type="button" className="btn-text" onClick={() => dismissNote("save")}>
              Not now
            </button>
          </div>
        </aside>
      )}
      {showBackup && (
        <aside className="backup-note" role="note">
          <p>
            <strong>Your progress is saved only in this browser.</strong> Clearing your browser data or changing phones
            will lose it. Download a backup now and then, or <a href={href.me}>sign in</a> to keep it on every device.
          </p>
          <div className="backup-actions">
            <button
              type="button"
              className="lp-btn lp-btn-dark lp-btn-small"
              onClick={() => {
                downloadProgress();
                dismissNote("backup");
              }}
            >
              Download a backup
            </button>
            <button type="button" className="btn-text" onClick={() => dismissNote("backup")}>
              Not now
            </button>
          </div>
        </aside>
      )}
      {started && (
        <section className="today-strip" aria-label="Today">
          <GoalBar p={p} compact />
          <a className="today-link" href={href.me}>
            Streak, badges and leaderboard <Arrow />
          </a>
        </section>
      )}
      <section className="lp-hero">
        <div className="lp-hero-text">
          <span className="lp-tag">Learn · Practise · Speak</span>
          <h1 className="lp-title">
            Say it well, with <span className="lp-script">confidence</span>
          </h1>
          <p className="lp-sub">
            Short, free lessons on the English you use every day, from building sentences to emails, calls and interviews.
            Study smarter, speak better.
          </p>
          <div className="lp-actions">
            <a className="lp-btn lp-btn-dark" href={href.topic(course.id, go.id)}>
              {goLabel} <Arrow />
            </a>
            <button type="button" className="lp-btn lp-btn-light" onClick={toPaths}>
              <span className="lp-dot" aria-hidden="true" /> Your path
            </button>
          </div>
          {cloudEnabled && cloud.status === "out" && (
            <p className="lp-account">
              Free account: save your progress, streak and badges on any device.{" "}
              <a href={href.signin}>
                <strong>Sign up</strong>
              </a>{" "}
              or <a href={href.signin}>sign in</a>.
            </p>
          )}
          {cloud.status === "in" && cloud.profile && (
            <p className="lp-account lp-hello">
              {greeting()}, <strong>{cloud.profile.nickname}</strong>.{" "}
              {streak > 1
                ? `${days.charAt(0).toUpperCase() + days.slice(1)} days in a row. ${practisedToday ? "Nice work!" : "Keep it going today."}`
                : practisedToday
                  ? "You've practised today. Nice work."
                  : started
                    ? "Good to see you back."
                    : "Ready for your first lesson?"}
            </p>
          )}
          {go && (resume || started) && (
            <p className="lp-next">
              Next up: <strong>{go.title}</strong>
            </p>
          )}
          <ul className="lp-facts" aria-label="At a glance">
            <li>Free</li>
            <li>No sign-up needed</li>
            <li>{all.length} lessons</li>
          </ul>
        </div>
        <HeroArt />
      </section>

      {started && <TodayCard courseId={course.id} />}
      <WordOfTheDay courseId={course.id} />
      <a className="check-strip" href={href.check}>
        <strong>Writing something important?</strong> <span>Check it first with the free writing checker.</span> <Arrow />
      </a>

      <section className="lp-about" aria-labelledby="lp-about-h">
        <div className="lp-about-card">
          <BooksArt />
          <div className="lp-about-text">
            <p className="lp-eyebrow">About this course</p>
            <h2 id="lp-about-h" className="lp-h2">
              Hi! This is <span className="lp-accent">{site.name}</span>
            </h2>
            <p>
              A free course for anyone who wants to use English correctly and confidently, from learners who studied in a
              local-language school to working professionals. Short notes, real messages to fix, and practice that
              remembers what you got wrong.
            </p>
            <a className="lp-btn lp-btn-dark lp-btn-small" href={href.info("about")}>
              Learn more <Arrow />
            </a>
          </div>
        </div>
        <ul className="lp-features">
          <Feature icon={<IconGift />} tone="blue" title="Free for everyone" text="No sign-up, no fees" />
          <Feature icon={<IconClock />} tone="peach" title={`${all.length} short lessons`} text="About 12 minutes each" />
          <Feature icon={<IconMic />} tone="yellow" title="Listen and speak" text="Pronunciation in your browser" />
        </ul>
      </section>

      <section className="lp-section lp-learn" aria-labelledby="lp-learn-h">
        <p className="lp-eyebrow lp-center">The course</p>
        <h2 id="lp-learn-h" className="lp-h2 lp-center">
          What you'll learn
        </h2>
        <div className="lp-cards">
          <LearnCard tone="blue" icon={<IconChat />} title="Everyday grammar" text="Build sentences and fix the mistakes everyone makes." />
          <LearnCard tone="peach" icon={<IconCase />} title="English at work" text="Emails, calls, meetings and interviews." />
          <LearnCard tone="blue" icon={<IconHeadphones />} title="Pronunciation" text="Hear and say tricky sounds and stress." />
          <LearnCard tone="peach" icon={<IconDoc />} title="Writing clearly" text="Punctuation and correct sentences." />
          <LearnCard tone="blue" icon={<IconSpark />} title="Say it better" text="Precise words instead of nice, good and bad." />
        </div>
      </section>

      <section className="lp-section lp-how" aria-labelledby="lp-how-h">
        <p className="lp-eyebrow lp-center">Every lesson</p>
        <h2 id="lp-how-h" className="lp-h2 lp-center">
          How a lesson works
        </h2>
        <ol className="lp-steps">
          <Step n={1} title="Read short notes" text="The rule, examples and the common mistakes, in plain English." />
          <Step n={2} title="Try it in a workshop" text="Choose, find the mistakes in a real message, and fix sentences yourself." />
          <Step n={3} title="Practise and review" text="Quick checks and tests; anything you miss comes back a few days later." />
        </ol>
      </section>
    </>
  );

  const outro = (
    <section className="lp-cta" aria-labelledby="lp-cta-h">
      <p className="lp-cta-script" aria-hidden="true">
        Start your English journey today!
      </p>
      <div className="lp-cta-text">
        <h2 id="lp-cta-h">Ready to improve your English?</h2>
        <p>Every lesson is free. Start with the basics, or take the placement check and start at the right unit; then move up one step at a time.</p>
      </div>
      <a className="lp-btn lp-btn-yellow" href={href.topic(course.id, go.id)}>
        {goLabel} <Arrow />
      </a>
    </section>
  );

  return <CoursePage course={course} intro={intro} outro={outro} />;
}

function Feature({ icon, tone, title, text }: { icon: ReactNode; tone: string; title: string; text: string }) {
  return (
    <li className="lp-feature">
      <span className={`lp-icon lp-${tone}`} aria-hidden="true">
        {icon}
      </span>
      <span>
        <strong>{title}</strong>
        <span className="lp-muted">{text}</span>
      </span>
    </li>
  );
}

function LearnCard({ tone, icon, title, text }: { tone: string; icon: ReactNode; title: string; text: string }) {
  return (
    <div className={`lp-card lp-card-${tone}`}>
      <span className={`lp-icon lp-${tone === "blue" ? "blue-strong" : "yellow"}`} aria-hidden="true">
        {icon}
      </span>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

function Step({ n, title, text }: { n: number; title: string; text: string }) {
  return (
    <li className="lp-step">
      <span className="lp-step-n" aria-hidden="true">
        {n}
      </span>
      <div>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </li>
  );
}

const Arrow = () => (
  <svg className="lp-arrow" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ---------- Line icons (24 × 24, drawn with currentColor) ---------- */
const I = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);
const IconChat = () => (
  <I>
    <path d="M4 5h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" />
    <path d="M19 9h1a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1v2l-3-2h-3" />
  </I>
);
const IconCase = () => (
  <I>
    <rect x="3" y="7" width="18" height="13" rx="2" />
    <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 12h18" />
  </I>
);
const IconHeadphones = () => (
  <I>
    <path d="M4 15v-3a8 8 0 0 1 16 0v3" />
    <rect x="3" y="14" width="4" height="6" rx="1.5" />
    <rect x="17" y="14" width="4" height="6" rx="1.5" />
  </I>
);
const IconDoc = () => (
  <I>
    <path d="M7 3h7l5 5v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
    <path d="M14 3v5h5M9 13h7M9 17h5" />
  </I>
);
const IconSpark = () => (
  <I>
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" />
  </I>
);
const IconGift = () => (
  <I>
    <rect x="3" y="8" width="18" height="4" rx="1" />
    <path d="M5 12v8h14v-8M12 8v12M12 8c-2-3-6-3-6-1s3 1 6 1c3 0 6 1 6-1s-4-2-6 1" />
  </I>
);
const IconClock = () => (
  <I>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </I>
);
const IconMic = () => (
  <I>
    <rect x="9" y="3" width="6" height="11" rx="3" />
    <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
  </I>
);

/* ---------- Illustrations ---------- */

/** Hero: real phrases from the lessons as chat bubbles, on a soft blob, with a handwritten note. */
function HeroArt() {
  return (
    <div className="lp-art" aria-hidden="true">
      <svg viewBox="0 0 420 400" className="lp-art-svg">
        <path className="lp-blob" d="M214 22c72-6 150 30 176 98 26 66 6 150-46 196-52 46-140 66-210 40C64 330 18 262 22 188 26 112 72 62 124 40c28-12 58-16 90-18z" />
        <path className="lp-blob-2" d="M40 300c-20-30-18-70 8-88 22-15 52-2 62 22 12 28-6 64-30 76-14 6-30 2-40-10z" />
        <g className="lp-sparks">
          <path d="M352 40l10-18M372 58l18-8M340 30l-2-20" />
        </g>
        <text x="60" y="58" className="lp-note">
          Speak clearly!
        </text>
        <path className="lp-note-arrow" d="M120 70c18 20 28 34 30 58m-10-8 10 10 8-12" />

        <g transform="translate(110 120)">
          <rect className="lp-bubble-light" width="250" height="62" rx="20" />
          <path className="lp-bubble-light" d="M22 58l-8 22 26-18z" />
          <text x="20" y="28" className="lp-bubble-label">
            Could you send the report
          </text>
          <text x="20" y="48" className="lp-bubble-label">
            by Friday, please?
          </text>
        </g>
        <g transform="translate(150 212)">
          <rect className="lp-bubble-dark" width="230" height="62" rx="20" />
          <path className="lp-bubble-dark" d="M206 58l12 22-30-18z" />
          <text x="20" y="28" className="lp-bubble-label-dark">
            Sure! I'll send it by
          </text>
          <text x="20" y="48" className="lp-bubble-label-dark">
            Thursday evening.
          </text>
        </g>
        <g transform="translate(96 300)">
          <rect className="lp-bubble-yellow" width="170" height="46" rx="18" />
          <circle cx="26" cy="23" r="12" className="lp-play" />
          <path d="M22 17v12l10-6z" className="lp-play-icon" />
          <path className="lp-wave" d="M50 23h4m4-8v16m6-12v8m6-14v20m6-14v8m6-4v0m6-10v20m6-14v8m6-4h4" />
        </g>
      </svg>
    </div>
  );
}

/** About card: a stack of notebooks with a pencil and an "Aa". */
function BooksArt() {
  return (
    <div className="lp-books" aria-hidden="true">
      <svg viewBox="0 0 220 170">
        <rect className="lp-books-bg" width="220" height="170" rx="18" />
        <rect x="34" y="104" width="130" height="24" rx="4" className="lp-book-a" />
        <rect x="44" y="82" width="120" height="22" rx="4" className="lp-book-b" />
        <rect x="38" y="60" width="126" height="22" rx="4" className="lp-book-a" />
        <path d="M50 70h70M56 92h60M48 116h80" className="lp-book-line" />
        <text x="62" y="76" className="lp-book-text">
          English
        </text>
        <g transform="translate(170 52) rotate(18)">
          <rect width="10" height="70" rx="2" className="lp-pencil" />
          <path d="M0 70h10l-5 12z" className="lp-pencil-tip" />
        </g>
        <text x="150" y="44" className="lp-aa">
          Aa
        </text>
        <path d="M30 40l8-12M20 50l12-4M44 34l2-14" className="lp-books-spark" />
      </svg>
    </div>
  );
}

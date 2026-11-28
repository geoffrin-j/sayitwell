import { chaptersOf, findChapter, findTopic, useTopic, type ChapterMeta } from "./content";
import { McqPaper } from "./components/McqPaper";
import { UnitTest } from "./components/UnitTest";
import type { Form } from "./components/Practice";
import { unitNumbered } from "./components/Pages";
import { ChapterTest } from "./components/ChapterTest";
import { courses, findCourse, type Course } from "./courses/registry";
import { CourseContext, href, useProgress, useRoute, type Route } from "./lib/hooks";
import { courseProgress, currentStreak, dueReviews, dueWords, rememberPlace } from "./lib/storage";
import { MyWordsPage, WeeklyMixPage } from "./components/Words";
import { LibraryPage } from "./components/Library";
import { CheckPage } from "./components/CheckPage";
import { TodayPage } from "./components/Today";
import { MorePage } from "./components/MorePage";
import { ReviewerPage } from "./components/ReviewerPage";
import { CheckpointPage } from "./components/Checkpoint";
import { SupportPage } from "./components/Support";
import { AtHomePage } from "./components/AtHome";
import { PlacementPage } from "./components/Placement";
import { PortfolioPage } from "./components/Portfolio";
import { MissionsPage } from "./components/Missions";
import { DrillsPage } from "./components/Drills";
import { SoundsPage } from "./components/Sounds";
import { BetterIdeasPage } from "./components/Ideas";
import { RolePlaysPage } from "./components/RolePlays";
import { lockedBehind, unfinished } from "./lib/locks";
import { useEffect, type ReactNode } from "react";
import { useOnline } from "./lib/offline";
import { countPage, startAnalytics } from "./lib/analytics";
import { TopicPlayer } from "./components/TopicPlayer";
import { ChapterPage, Home, NotesPage, ReviewPage, SettingsPage } from "./components/Pages";
import { StatsPage } from "./components/StatsPage";
import { Landing } from "./components/Landing";
import { BadgeToast, LeaderboardPage, MePage, SignInPage } from "./components/Me";
import { cloudEnabled, useCloud } from "./lib/cloud";
import { WordmarkIcon } from "./components/SitePages";
import { ThemeToggle } from "./components/ThemeToggle";
import { Footer, InfoPageView, WordmarkText } from "./components/SitePages";

export default function App() {
  const route = useRoute();
  const cloud = useCloud();
  const p = useProgress();
  const due = dueReviews(p).length + dueWords(p).length;
  const streak = currentStreak(p);

  const course = "course" in route ? findCourse(route.course) : undefined;
  const live = course?.status === "live" ? course : undefined;

  // Visit counts (only if a GoatCounter code is set in site.ts): one per page, including hash routes.
  const hash = location.hash;
  useEffect(() => {
    startAnalytics();
    countPage();
  }, [hash]);

  // Opening a course makes Home open on its curriculum and level next time.
  useEffect(() => {
    if (live) rememberPlace(live.curriculum, live.level);
  }, [live]);

  let page;
  if ("course" in route) {
    page = live ? (
      <CourseContext.Provider value={live.id}>{coursePage(route, live)}</CourseContext.Provider>
    ) : (
      <NotFound />
    );
  } else if (route.name === "review") {
    page = <ReviewPage key={location.hash} />;
  } else if (route.name === "words") {
    page = <MyWordsPage />;
  } else if (route.name === "check") {
    page = <CheckPage />;
  } else if (route.name === "roleplays") {
    page = <RolePlaysPage key={route.id ?? "list"} id={route.id} />;
  } else if (route.name === "ideas") {
    page = <BetterIdeasPage key={route.id ?? "list"} id={route.id} />;
  } else if (route.name === "sounds") {
    page = <SoundsPage key={route.id ?? "list"} id={route.id} />;
  } else if (route.name === "drills") {
    page = <DrillsPage key={route.id ?? "list"} id={route.id} />;
  } else if (route.name === "athome") {
    page = <AtHomePage key={route.id ?? "list"} id={route.id} />;
  } else if (route.name === "missions") {
    page = <MissionsPage key={route.id ?? "list"} id={route.id} />;
  } else if (route.name === "portfolio") {
    page = <PortfolioPage />;
  } else if (route.name === "checkpoint") {
    page = <CheckpointPage key={location.hash} n={route.n} test={route.test} />;
  } else if (route.name === "placement") {
    page = <PlacementPage key={location.hash} />;
  } else if (route.name === "reviewer") {
    page = <ReviewerPage />;
  } else if (route.name === "support") {
    page = <SupportPage />;
  } else if (route.name === "more") {
    page = <MorePage />;
  } else if (route.name === "today") {
    page = <TodayPage courseId={courses[0].id} />;
  } else if (route.name === "library") {
    page = <LibraryPage key={route.id ?? "list"} id={route.id} />;
  } else if (route.name === "mix") {
    page = <WeeklyMixPage key={location.hash} />;
  } else if (route.name === "settings") {
    page = <SettingsPage />;
  } else if (route.name === "me") {
    page = <MePage />;
  } else if (route.name === "leaderboard") {
    page = <LeaderboardPage />;
  } else if (route.name === "signin") {
    page = <SignInPage />;
  } else if (route.name === "info") {
    page = <InfoPageView page={route.page} />;
  } else {
    // This site has one course, so the home page is that course.
    const only = courses.length === 1 ? courses[0] : undefined;
    page = only ? (
      <CourseContext.Provider value={only.id}>
        <Landing course={only} />
      </CourseContext.Provider>
    ) : (
      <Home />
    );
  }

  return (
    <div className={`shell subject-${(live ?? courses[0]).subject}${route.name === "home" || route.name === "course" ? " is-wide" : ""}`}>
      <nav className="topbar" aria-label="Main">
        <a className="wordmark" href={href.home}>
          <WordmarkIcon />
          <WordmarkText />
        </a>
        <div className="topbar-links">
          {streak > 0 && (
            <span className="streak" title={`${streak}-day streak`}>
              {streak} {streak === 1 ? "day" : "days"}
            </span>
          )}
          <a href={href.review} className={route.name === "review" || route.name === "words" ? "is-current" : ""}>
            Review{due > 0 && <span className="badge">{due}</span>}
          </a>
          {cloudEnabled && cloud.status === "in" && cloud.profile ? (
            <a href={href.me} className={`me-chip${route.name === "me" || route.name === "leaderboard" ? " is-current" : ""}`} title="Your goal, badges and account">
              <span className="me-initial" aria-hidden="true">
                {cloud.profile.nickname.charAt(0).toUpperCase()}
              </span>
              <span className="me-name">{cloud.profile.nickname}</span>
            </a>
          ) : cloudEnabled && cloud.status === "setup" ? (
            <a href={href.signin} className="signin-pill">
              Finish sign-up
            </a>
          ) : cloudEnabled && cloud.status !== "checking" ? (
            <a href={href.signin} className={`signin-pill${route.name === "signin" ? " is-current" : ""}`}>
              Sign in
            </a>
          ) : (
            <a href={href.me} className={route.name === "me" || route.name === "settings" || route.name === "leaderboard" ? "is-current" : ""}>
              You
            </a>
          )}
          <ThemeToggle />
        </div>
      </nav>
      <OfflineNote />
      {page}
      <BadgeToast />
      {route.name !== "topic" && <Footer />}
    </div>
  );
}

/** Shown while the connection is down: what still works. */
function OfflineNote() {
  const online = useOnline();
  if (online) return null;
  return (
    <p className="offline-note" role="status">
      You're offline. Lessons you've opened on this device still work, and your progress is saved here.
    </p>
  );
}

function coursePage(route: Extract<Route, { course: string }>, course: Course) {
  switch (route.name) {
    case "topic":
      return findTopic(course.id, route.id) ? (
        <TopicRoute key={route.id} course={course} id={route.id} />
      ) : (
        <NotFound />
      );
    case "chapter": {
      const chapter = findChapter(course.id, route.id);
      return chapter ? <ChapterPage course={course} chapter={chapter} /> : <NotFound />;
    }
    case "test": {
      const chapter = findChapter(course.id, route.id);
      if (!chapter || chapter.topics.length === 0) return <NotFound />;
      return (
        <Gate course={course} chapters={[chapter]} what="The chapter test" back={{ href: href.chapter(course.id, chapter.id), label: chapter.title }}>
          <ChapterTest key={route.id} course={course} chapter={chapter} />
        </Gate>
      );
    }
    case "practice": {
      const chapter = findChapter(course.id, route.id);
      return chapter ? <ChapterPage key={`${route.id}/practice`} course={course} chapter={chapter} focusPractice /> : <NotFound />;
    }
    case "unit-test": {
      const cfg = course.byUnit?.[route.unit]?.unitTest ?? course.unitTest;
      const unit = unitNumbered(chaptersOf(course.id), route.unit);
      if (!cfg || !unit) return <NotFound />;
      return (
        <Gate course={course} chapters={unit.chapters} what="The unit test" back={{ href: href.course(course.id), label: "Chapters" }}>
        <UnitTest
          key={route.unit}
          course={course}
          chapters={unit.chapters}
          testKey={`unit:${unit.chapters[0].id}`}
          title={`${unit.name}: unit test`}
          blueprint={cfg.blueprint as Form[]}
          minutesPerMark={cfg.minutesPerMark}
          paperName={cfg.paper}
          back={{ href: href.course(course.id), label: "Chapters" }}
        />
        </Gate>
      );
    }
    case "mcq": {
      const cfg = course.mcqPaper;
      if (!cfg) return <NotFound />;
      if (route.scope.startsWith("unit-")) {
        const unit = unitNumbered(chaptersOf(course.id), Number(route.scope.slice(5)));
        if (!unit) return <NotFound />;
        return (
          <McqPaper
            key={route.scope}
            course={course}
            chapters={unit.chapters}
            title={`${unit.name}: multiple-choice paper`}
            count={cfg.questions}
            minutes={cfg.minutes}
            back={{ href: href.course(course.id), label: "Chapters" }}
          />
        );
      }
      const chapter = findChapter(course.id, route.scope);
      if (!chapter || chapter.practice === 0) return <NotFound />;
      return (
        <McqPaper
          key={route.scope}
          course={course}
          chapters={[chapter]}
          title={`${chapter.number} ${chapter.title}: timed MCQ`}
          count={cfg.chapterQuestions}
          minutes={(cfg.minutes * cfg.chapterQuestions) / cfg.questions}
          back={{ href: href.chapter(course.id, chapter.id), label: `${chapter.number}. ${chapter.title}` }}
        />
      );
    }
    case "stats":
      return <StatsPage course={course} />;
    case "notes":
      return course.hasNotes ? <NotesPage key={route.id ?? "all"} course={course} focus={route.id} /> : <NotFound />;
    default:
      return <Landing course={course} />;
  }
}

/** Shows `children` (a test) only once every lesson in `chapters` is finished; otherwise says what's left. */
function Gate({ course, chapters, what, back, children }: { course: Course; chapters: ChapterMeta[]; what: string; back: { href: string; label: string }; children: ReactNode }) {
  const left = unfinished(chapters, courseProgress(useProgress(), course.id));
  if (left.length === 0) return <>{children}</>;
  return (
    <main className="narrow">
      <a className="back" href={back.href}>
        {back.label}
      </a>
      <h1 className="page-title">Not open yet</h1>
      <p className="muted">
        {what} checks everything in its lessons, so it opens when they're all finished.{" "}
        {left.length === 1 ? "One lesson is left" : `${left.length} lessons are left`}.
      </p>
      <a className="btn" href={href.topic(course.id, left[0].id)}>
        Next: {left[0].title}
      </a>
    </main>
  );
}

/** Downloads the topic (or reads it from cache), then plays it. */
function TopicRoute({ course, id }: { course: Course; id: string }) {
  const found = findTopic(course.id, id)!;
  const before = lockedBehind(found.chapter, id, courseProgress(useProgress(), course.id));
  const state = useTopic(course.id, id);
  if (before) {
    return (
      <main className="narrow">
        <a className="back" href={href.chapter(course.id, found.chapter.id)}>
          {found.chapter.title}
        </a>
        <h1 className="page-title">{found.topic.title}</h1>
        {found.chapter.topics.some((t) => t.id === before.id) ? (
          <p className="muted">
            This lesson opens when you finish the one before it, <strong>{before.title}</strong>. Lessons in a chapter
            build on each other, so take them in order.
          </p>
        ) : (
          <p className="muted">
            This chapter opens when you finish the chapter before it. Everyone goes through the course in the same order,
            from the basics up, so each part builds on the last. Next for you: <strong>{before.title}</strong>.
          </p>
        )}
        <a className="btn" href={href.topic(course.id, before.id)}>
          Go to {before.title}
        </a>
      </main>
    );
  }
  if (state.status === "ready") {
    return <TopicPlayer found={{ topic: state.value, chapter: found.chapter }} />;
  }
  return (
    <main className="narrow">
      <h1 className="page-title">{found.topic.title}</h1>
      {state.status === "loading" ? (
        <p className="muted" role="status">
          Loading the topic…
        </p>
      ) : (
        <>
          <p className="muted" role="alert">
            {navigator.onLine
              ? "Couldn't download this lesson. Check your connection; it will retry when you're back online."
              : "This lesson isn't saved on this device yet, so it needs the internet the first time. It will open when you're back online."}
          </p>
          <button className="btn" onClick={() => location.reload()}>
            Try again
          </button>
        </>
      )}
    </main>
  );
}

function NotFound() {
  return (
    <main className="narrow">
      <h1 className="page-title">This page doesn't exist</h1>
      <p className="muted">The link may be old, or the course hasn't been written yet.</p>
      <a className="btn" href={href.home}>
        Back to home
      </a>
    </main>
  );
}

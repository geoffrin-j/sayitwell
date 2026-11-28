import { courses } from "../courses/registry";
import { href, useProgress } from "../lib/hooks";
import { setReviewer } from "../lib/storage";

/**
 * Reviewer mode (#/reviewer, docs/review-and-pilot.md). The path is strictly locked for learners; teachers and the
 * owner need to open any lesson to check it. This page isn't linked from anywhere. It only affects this device (and
 * the account, if signed in).
 */
export function ReviewerPage() {
  const p = useProgress();
  const on = !!p.reviewer;
  return (
    <main className="narrow">
      <h1 className="page-title">Reviewer mode</h1>
      <p className="muted">
        For teachers and reviewers checking lessons. Learners follow one path, and each lesson opens when the one before
        it is finished. Reviewer mode opens every lesson on this device so you can check any of them. Turn it off when
        you're done.
      </p>
      <p>
        Reviewer mode is <strong>{on ? "on" : "off"}</strong>.
      </p>
      <div className="row">
        <button type="button" className="btn" onClick={() => setReviewer(!on)}>
          {on ? "Turn off reviewer mode" : "Open all lessons on this device"}
        </button>
        <a className="btn-text" href={href.course(courses[0].id)}>
          Home
        </a>
      </div>
    </main>
  );
}

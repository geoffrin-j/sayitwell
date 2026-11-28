import { useEffect, useState, type FormEvent } from "react";
import { badgesOf, newBadges } from "../lib/badges";
import {
  cloudEnabled,
  deleteAccount,
  saveProfile,
  signInWithEmail,
  signInWithGoogle,
  signOut,
  syncNow,
  useCloud,
  weeklyLeaderboard,
  type LeaderRow,
  type Profile,
} from "../lib/cloud";
import { href, useProgress } from "../lib/hooks";
import { site } from "../content/site";
import { GoogleButton } from "./GoogleButton";
import { currentStreak, dailyGoal, markBadgesSeen, setDailyGoal, today, xpToday, XP, type Progress } from "../lib/storage";

/* ---------- Small pieces used on several pages ---------- */

/** Today's XP against the daily goal, as a bar. */
export function GoalBar({ p, compact = false }: { p: Progress; compact?: boolean }) {
  const got = xpToday(p);
  const goal = dailyGoal(p);
  const pct = Math.min(100, Math.round((100 * got) / goal));
  return (
    <div className={`goal${compact ? " is-compact" : ""}${got >= goal ? " is-met" : ""}`}>
      <div className="goal-text">
        <strong>{got >= goal ? "Daily goal reached" : "Today's goal"}</strong>
        <span>
          {got} / {goal} XP
        </span>
      </div>
      <div className="goal-track" role="progressbar" aria-valuemin={0} aria-valuemax={goal} aria-valuenow={Math.min(got, goal)} aria-label="Today's XP">
        <div className="goal-fill" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

/** A small note when a badge is earned (shown once per badge). */
export function BadgeToast() {
  const p = useProgress();
  const fresh = newBadges(p);
  const key = fresh.map((b) => b.id).join(",");
  // Closes by itself after a few seconds; the badge stays on the You page.
  useEffect(() => {
    if (!key) return;
    const t = setTimeout(() => markBadgesSeen(key.split(",")), 7000);
    return () => clearTimeout(t);
  }, [key]);
  if (!fresh.length) return null;
  const first = fresh[0];
  return (
    <div className="badge-toast" role="status">
      <BadgeIcon earned />
      <div>
        <strong>Badge earned: {first.title}</strong>
        <span>{fresh.length > 1 ? `and ${fresh.length - 1} more` : first.how}</span>
      </div>
      <a href={href.me} onClick={() => markBadgesSeen(fresh.map((b) => b.id))}>
        See badges
      </a>
      <button type="button" aria-label="Close" onClick={() => markBadgesSeen(fresh.map((b) => b.id))}>
        ×
      </button>
    </div>
  );
}

function BadgeIcon({ earned }: { earned: boolean }) {
  return (
    <svg className={`badge-icon${earned ? " is-earned" : ""}`} viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="17" r="12" />
      <path d="M13 26l-3 11 10-5 10 5-3-11" />
      <path className="badge-star" d="M20 10l2.2 4.5 4.8.7-3.5 3.4.8 4.8-4.3-2.3-4.3 2.3.8-4.8-3.5-3.4 4.8-.7z" />
    </svg>
  );
}

/* ---------- The "You" page ---------- */

export function MePage() {
  const p = useProgress();
  const cloudState = useCloud();
  const streak = currentStreak(p);
  const badges = badgesOf(p);
  const earned = badges.filter((b) => b.earned).length;
  const week = Array.from({ length: 7 }, (_, i) => today(i - 6));
  const most = Math.max(dailyGoal(p), ...week.map((d) => p.xp?.[d] ?? 0));

  return (
    <main className="narrow me">
      <h1 className="page-title">You</h1>
      <p className="row">
        <a className="btn btn-quiet" href={href.portfolio}>
          My work
        </a>
        <a className="btn btn-quiet" href={href.today}>
          Today's plan
        </a>
      </p>

      <section className="me-card">
        <GoalBar p={p} />
        <dl className="me-stats">
          <div>
            <dt>Streak</dt>
            <dd>
              {streak} {streak === 1 ? "day" : "days"}
            </dd>
          </div>
          <div>
            <dt>Total XP</dt>
            <dd>{(p.xpTotal ?? 0).toLocaleString("en-IN")}</dd>
          </div>
          <div>
            <dt>Badges</dt>
            <dd>
              {earned} / {badges.length}
            </dd>
          </div>
        </dl>
        <div className="me-week" aria-label="XP in the last 7 days">
          {week.map((d) => {
            const v = p.xp?.[d] ?? 0;
            return (
              <div key={d} className="me-day" title={`${d}: ${v} XP`}>
                <div className="me-bar" style={{ height: `${Math.max(4, (100 * v) / most)}%` }} />
                <span>{new Date(d + "T00:00").toLocaleDateString("en-GB", { weekday: "narrow" })}</span>
              </div>
            );
          })}
        </div>
        <fieldset className="me-goal-pick">
          <legend>Daily goal</legend>
          {[
            [10, "Light", "about 1 lesson"],
            [30, "Regular", "2–3 lessons"],
            [50, "Serious", "4 or more"],
          ].map(([g, label, hint]) => (
            <label key={g} className={dailyGoal(p) === g ? "is-on" : ""}>
              <input type="radio" name="goal" checked={dailyGoal(p) === g} onChange={() => setDailyGoal(g as number)} />
              <strong>{label}</strong> {g} XP <span className="muted">· {hint}</span>
            </label>
          ))}
        </fieldset>
        <p className="muted me-xp-rules">
          XP: {XP.lesson} for each lesson finished, {XP.right} for each new right answer, {XP.reviewRight} for each review
          answered right, {XP.test} for a unit test (+{XP.testGood} for 80% or more).
        </p>
      </section>

      <section>
        <h2>Badges</h2>
        <ul className="badge-grid">
          {badges.map((b) => (
            <li key={b.id} className={b.earned ? "is-earned" : ""}>
              <BadgeIcon earned={b.earned} />
              <strong>{b.title}</strong>
              <span>{b.how}</span>
              {!b.earned && b.count && b.count.need > 1 && (
                <span className="badge-count">
                  {b.count.have} / {b.count.need}
                </span>
              )}
            </li>
          ))}
        </ul>
      </section>

      {cloudEnabled && <AccountSection />}

      {!(cloudEnabled && cloudState.status === "in") && (
        <section>
          <h2>Without an account</h2>
          <p className="muted">
            Your progress is saved only in this browser. {cloudEnabled ? "Create a free account above to keep it safe, or " : ""}
            download a copy on the <a href={href.settings}>Backup page</a>.
          </p>
        </section>
      )}
    </main>
  );
}

/* ---------- Sign in / create an account ---------- */

export function SignInPage() {
  const cloud = useCloud();
  return (
    <main className="narrow signin-page">
      <h1 className="page-title">
        {cloud.status === "in" ? "You're signed in" : cloud.status === "setup" ? "Finish creating your account" : "Sign in or create a free account"}
      </h1>
      {cloud.status === "out" && (
        <ul className="signin-why">
          <li>Your progress, streak, XP and badges are saved to your account.</li>
          <li>Pick up where you left off on any phone or computer.</li>
          <li>Join the weekly leaderboard (18 and over).</li>
        </ul>
      )}
      {cloud.status === "in" && cloud.profile && (
        <p>
          Welcome, <strong>{cloud.profile.nickname}</strong>. Your progress is saved to your account.{" "}
          <a href={href.home}>Continue learning</a> · <a href={href.me}>Your goal and badges</a>
        </p>
      )}
      {cloudEnabled && cloud.status !== "in" && <AccountSection bare />}
    </main>
  );
}

/* ---------- Account: sign in, profile, sync ---------- */

function AccountSection({ bare = false }: { bare?: boolean }) {
  const cloud = useCloud();
  return (
    <section className="account">
      {!bare && <h2>Account</h2>}
      {cloud.error && <p className="account-error" role="alert">{cloud.error}</p>}
      {cloud.status === "checking" && <p className="muted">Checking your sign-in…</p>}
      {cloud.status === "out" && <SignIn intro={!bare} />}
      {cloud.status === "setup" && <ProfileForm email={cloud.email} suggested={cloud.givenName} />}
      {cloud.status === "in" && cloud.profile && <SignedIn profile={cloud.profile} email={cloud.email} lastSync={cloud.lastSync} syncing={cloud.syncing} />}
    </section>
  );
}

/** Running as an iPhone/iPad home-screen app (Safari's own flag), where sign-in can't return to the app. */
const iphoneApp = typeof navigator !== "undefined" && (navigator as Navigator & { standalone?: boolean }).standalone === true;

function SignIn({ intro = true }: { intro?: boolean }) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  async function send(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setErr(null);
    const problem = await signInWithEmail(email.trim());
    setBusy(false);
    if (problem) setErr(problem);
    else setSent(true);
  }
  return (
    <div className="signin">
      {intro && (
        <p>
          <strong>Optional.</strong> Sign in to keep your progress on every device and join the weekly leaderboard. You
          can keep learning without an account.
        </p>
      )}
      {iphoneApp && (
        <p className="signin-sent" role="note">
          On iPhone, signing in from the home-screen app finishes in Safari, and Safari and the app keep separate
          progress. If you want an account, open <strong>{site.url.replace(/^https?:\/\//, "")}</strong> in Safari and
          sign in there. To take what you've done here with you, use "Download progress" on the{" "}
          <a href={href.settings}>Your progress</a> page, then "Load progress file" in Safari.
        </p>
      )}
      {site.googleClientId ? <GoogleButton fallback={<RedirectGoogle />} /> : <RedirectGoogle />}
      <p className="signin-or">or</p>
      {sent ? (
        <p className="signin-sent" role="status">
          Check your email for a sign-in link from us, and open it <strong>in this same browser</strong>. It may take a
          minute; look in Spam too.
        </p>
      ) : (
        <form onSubmit={send} className="signin-email">
          <label htmlFor="signin-email">Email me a sign-in link</label>
          <div className="signin-row">
            <input id="signin-email" type="email" required autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            <button className="btn btn-quiet" disabled={busy}>
              {busy ? "Sending…" : "Send link"}
            </button>
          </div>
          {err && <p className="account-error">{err}</p>}
        </form>
      )}
      <p className="muted small">
        By signing in you agree to the <a href={href.info("terms")}>Terms</a> and <a href={href.info("privacy")}>Privacy policy</a>.
      </p>
    </div>
  );
}

function ProfileForm({ email, profile, suggested, onDone }: { email?: string; profile?: Profile; suggested?: string; onDone?: () => void }) {
  const [nickname, setNickname] = useState(profile?.nickname ?? (suggested ?? "").replace(/[^A-Za-z0-9 _.-]/g, "").slice(0, 20));
  const [adult, setAdult] = useState<boolean | null>(profile ? profile.is_adult : null);
  const [parentName, setParentName] = useState(profile?.parent_name ?? "");
  const [parentEmail, setParentEmail] = useState(profile?.parent_email ?? "");
  const [consent, setConsent] = useState(profile?.parent_consent ?? false);
  const [board, setBoard] = useState(profile?.on_leaderboard ?? true);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (adult === null) return setErr("Please say whether you are 18 or older.");
    if (!adult && (!consent || !parentName.trim() || !parentEmail.trim()))
      return setErr("Under 18: a parent or guardian must agree, and we need their name and email.");
    setBusy(true);
    setErr(null);
    const problem = await saveProfile({
      nickname: nickname.trim(),
      is_adult: adult,
      parent_consent: !adult && consent,
      parent_name: adult ? null : parentName.trim(),
      parent_email: adult ? null : parentEmail.trim(),
      on_leaderboard: adult && board,
    });
    setBusy(false);
    if (problem) setErr(problem);
    else onDone?.();
  }

  return (
    <form className="profile-form" onSubmit={submit}>
      {!profile && (
        <p>
          <strong>Signed in{email ? ` as ${email}` : ""}.</strong> One more step: choose a nickname to finish creating your
          account.
        </p>
      )}
      <label>
        Nickname <span className="muted">(shown on the leaderboard; not your real name)</span>
        <input required minLength={3} maxLength={20} pattern="[A-Za-z0-9 _.\-]{3,20}" value={nickname} onChange={(e) => setNickname(e.target.value)} placeholder="e.g. SwiftLearner" />
      </label>
      {!profile && (
        <fieldset>
          <legend>Are you 18 or older?</legend>
          <label className="inline">
            <input type="radio" name="adult" checked={adult === true} onChange={() => setAdult(true)} /> Yes
          </label>
          <label className="inline">
            <input type="radio" name="adult" checked={adult === false} onChange={() => setAdult(false)} /> No, I'm under 18
          </label>
        </fieldset>
      )}
      {adult === false && !profile && (
        <div className="parent-box">
          <p>
            You need a parent's or guardian's agreement to create an account. Learners under 18 never appear on the public
            leaderboard. Please ask them to read the <a href={href.info("privacy")}>Privacy policy</a> with you.
          </p>
          <label>
            Parent or guardian's name
            <input required value={parentName} onChange={(e) => setParentName(e.target.value)} autoComplete="off" />
          </label>
          <label>
            Parent or guardian's email
            <input required type="email" value={parentEmail} onChange={(e) => setParentEmail(e.target.value)} autoComplete="off" />
          </label>
          <label className="inline">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} /> My parent or guardian has read the
            Privacy policy and agrees to me creating this account.
          </label>
        </div>
      )}
      {adult === true && (
        <label className="inline">
          <input type="checkbox" checked={board} onChange={(e) => setBoard(e.target.checked)} /> Show my nickname and weekly XP on the leaderboard
        </label>
      )}
      {err && <p className="account-error" role="alert">{err}</p>}
      <button className="btn" disabled={busy}>
        {busy ? "Saving…" : profile ? "Save" : "Create my account"}
      </button>
    </form>
  );
}

function SignedIn({ profile, email, lastSync, syncing }: { profile: Profile; email?: string; lastSync?: number; syncing?: boolean }) {
  const [editing, setEditing] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const ago = lastSync ? Math.round((Date.now() - lastSync) / 60000) : null;
  if (editing) return <ProfileForm profile={profile} email={email} onDone={() => setEditing(false)} />;
  return (
    <div className="signed-in">
      <p>
        Signed in as <strong>{profile.nickname}</strong>
        {email && <span className="muted"> ({email})</span>}.
        <br />
        <span className="muted">
          {syncing ? "Syncing…" : ago === null ? "Not synced yet." : ago < 1 ? "Progress synced just now." : `Progress synced ${ago} min ago.`}{" "}
          {!profile.is_adult && "Learners under 18 aren't shown on the public leaderboard."}
          {profile.is_adult && !profile.on_leaderboard && "You're hidden from the leaderboard."}
        </span>
      </p>
      <div className="row">
        <a className="btn" href={href.leaderboard}>
          Leaderboard
        </a>
        <button type="button" className="btn btn-quiet" onClick={() => void syncNow()} disabled={syncing}>
          Sync now
        </button>
        <button type="button" className="btn btn-quiet" onClick={() => setEditing(true)}>
          Edit profile
        </button>
        <button
          type="button"
          className="btn-text"
          onClick={() => {
            if (confirm("Sign out? Your progress is saved in your account and will be removed from this device.")) void signOut();
          }}
        >
          Sign out
        </button>
      </div>
      {!confirming ? (
        <button type="button" className="btn-text danger-link" onClick={() => setConfirming(true)}>
          Delete my account
        </button>
      ) : (
        <div className="confirm-delete" role="alert">
          <p>
            This deletes your login, nickname, synced progress and leaderboard XP for good. Progress saved in this browser
            stays.
          </p>
          <div className="row">
            <button
              type="button"
              className="btn btn-danger"
              onClick={async () => {
                const problem = await deleteAccount();
                if (problem) setErr(problem);
              }}
            >
              Yes, delete everything
            </button>
            <button type="button" className="btn-text" onClick={() => setConfirming(false)}>
              Cancel
            </button>
          </div>
          {err && <p className="account-error">{err}</p>}
        </div>
      )}
    </div>
  );
}

/** The older Google sign-in (a redirect through Supabase's address): used without site.googleClientId, or if
 *  Google's own button can't load. */
function RedirectGoogle() {
  return (
    <button type="button" className="btn signin-google" onClick={() => void signInWithGoogle()}>
      <GoogleMark /> Continue with Google
    </button>
  );
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true">
      <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62z" />
      <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.8.54-1.84.86-3.04.86-2.34 0-4.32-1.58-5.03-3.7H.96v2.33A9 9 0 0 0 9 18z" />
      <path fill="#FBBC05" d="M3.97 10.72A5.4 5.4 0 0 1 3.68 9c0-.6.1-1.18.29-1.72V4.95H.96A9 9 0 0 0 0 9c0 1.45.35 2.83.96 4.05l3.01-2.33z" />
      <path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58A9 9 0 0 0 .96 4.95l3.01 2.33C4.68 5.16 6.66 3.58 9 3.58z" />
    </svg>
  );
}

/* ---------- Weekly leaderboard ---------- */

export function LeaderboardPage() {
  const cloud = useCloud();
  const [rows, setRows] = useState<LeaderRow[] | null>(null);
  const [err, setErr] = useState<string | undefined>();
  useEffect(() => {
    if (!cloudEnabled) return;
    void weeklyLeaderboard().then((r) => {
      setRows(r.rows);
      setErr(r.error);
    });
  }, [cloud.lastSync]);

  return (
    <main className="narrow leaderboard">
      <h1 className="page-title">This week's leaderboard</h1>
      <p className="muted">
        Weekly XP from lessons, right answers and tests. A new week starts every Monday (India time). Only learners aged 18
        or over who chose to appear are shown, by nickname.
      </p>
      {cloud.status !== "in" && (
        <p className="leader-cta">
          <a className="btn" href={href.me}>
            Sign in to join
          </a>
        </p>
      )}
      {err && <p className="account-error">{err}</p>}
      {rows === null && !err && <p className="muted">Loading…</p>}
      {rows && rows.length === 0 && <p>No one has earned XP this week yet. Finish a lesson and be first!</p>}
      {rows && rows.length > 0 && (
        <ol className="leader-list">
          {rows.map((r) => (
            <li key={r.nickname} className={r.is_me ? "is-me" : ""}>
              <span className="leader-rank">{r.rank}</span>
              <span className="leader-name">
                {r.nickname}
                {r.is_me && <span className="muted"> (you)</span>}
              </span>
              <span className="leader-xp">{r.xp.toLocaleString("en-IN")} XP</span>
            </li>
          ))}
        </ol>
      )}
    </main>
  );
}

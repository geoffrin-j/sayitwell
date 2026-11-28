import { Fragment, type ReactNode } from "react";
import { courses } from "../courses/registry";
import { site } from "../content/site";
import { LOGO } from "../content/logo.mjs";
import { href } from "../lib/hooks";

export type InfoPage = "about" | "contact" | "terms" | "privacy" | "refunds";

export const infoPages: { id: InfoPage; title: string }[] = [
  { id: "about", title: "About" },
  { id: "contact", title: "Contact us" },
  { id: "terms", title: "Terms of use" },
  { id: "privacy", title: "Privacy policy" },
  { id: "refunds", title: "Refund policy" },
];

/** Shows text, highlighting any [placeholder] still waiting to be filled in. */
function T({ children }: { children: string }) {
  return (
    <>
      {children.split(/(\[[^\]]+\])/g).map((part, i) =>
        part.startsWith("[") ? (
          <mark key={i} className="placeholder">
            {part}
          </mark>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

/** The speech-bubble mark next to the name (same as the favicon). */
export function WordmarkIcon() {
  return (
    <svg className="wordmark-icon" viewBox={LOGO.viewBox} aria-hidden="true">
      <path d={LOGO.bubble} className="wordmark-bubble" />
      {LOGO.dotsX.map((x) => (
        <circle key={x} cx={x} cy={LOGO.dotY} r={LOGO.dotR} className="wordmark-dot" />
      ))}
    </svg>
  );
}

/** The site name as a logo, in sentence case ("Say it well"; worked out from site.name, so the name is still written
 *  once): bold heading type, the last word in the accent colour with the hand-drawn underline from logo.mjs. */
export function WordmarkText() {
  const name = site.name.charAt(0) + site.name.slice(1).toLowerCase();
  const i = name.lastIndexOf(" ");
  const first = i > 0 ? name.slice(0, i) : "";
  const last = i > 0 ? name.slice(i + 1) : name;
  return (
    <span className="wm-text">
      {first && (
        <>
          <span className="wm-part">{first}</span>{" "}
        </>
      )}
      <span className="wm-part wm-accent">
        {last}
        <svg className="wm-underline" viewBox={LOGO.underlineViewBox} aria-hidden="true">
          <path d={LOGO.underline} strokeWidth={LOGO.underlineWidth} />
        </svg>
      </span>
    </span>
  );
}

export function Footer() {
  const course = courses[0];
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="footer-cols">
        <div className="footer-brand">
          <a className="wordmark" href={href.home}>
            <WordmarkIcon />
            <WordmarkText />
          </a>
          <p className="muted">{site.tagline}</p>
        </div>
        <nav aria-label="Learn">
          <p className="footer-head">Learn</p>
          <ul>
            <li>
              <a href={href.home}>All lessons</a>
            </li>
            <li>
              <a href={href.notes(course.id)}>All notes</a>
            </li>
            <li>
              <a href={href.review}>Review</a>
            </li>
            <li>
              <a href={href.today}>Today's plan</a>
            </li>
            <li>
              <a href={href.portfolio}>My work</a>
            </li>
            <li>
              <a href={href.words}>My words</a>
            </li>
            <li>
              <a href={href.library()}>Read and listen</a>
            </li>
            <li>
              <a href={href.athome()}>English at home</a>
            </li>
            <li>
              <a href={href.check}>Writing checker</a>
            </li>
            <li>
              <a href={href.me}>You: goal, badges, account</a>
            </li>
            <li>
              <a href={href.leaderboard}>Leaderboard</a>
            </li>
          </ul>
        </nav>
        <nav aria-label="Help and policies">
          <p className="footer-head">Help</p>
          <ul>
            {infoPages.map((p) => (
              <li key={p.id}>
                <a href={href.info(p.id)}>{p.title}</a>
              </li>
            ))}
            <li>
              <SupportLink />
            </li>
          </ul>
        </nav>
      </div>
      <p className="footer-fine">
        © {year} <T>{site.owner}</T>. Free to use. Not affiliated with any exam board, publisher or employer.
      </p>
    </footer>
  );
}

export function InfoPageView({ page }: { page: InfoPage }) {
  const title = infoPages.find((p) => p.id === page)?.title ?? "About";
  return (
    <main className="narrow info-page">
      <h1 className="page-title">{title}</h1>
      {(page === "terms" || page === "privacy" || page === "refunds") && (
        <p className="muted">
          Last updated: <T>{site.policiesUpdated}</T>
        </p>
      )}
      {page === "about" && <About />}
      {page === "contact" && <Contact />}
      {page === "terms" && <Terms />}
      {page === "privacy" && <Privacy />}
      {page === "refunds" && <Refunds />}
    </main>
  );
}

/** The contact email as a tap-to-write link (plain highlighted text while it's still a placeholder). */
function Email() {
  return site.email.startsWith("[") ? <T>{site.email}</T> : <a href={`mailto:${site.email}`}>{site.email}</a>;
}

/** Link to the Support page. */
function SupportLink({ children = "Support this site" }: { children?: ReactNode }) {
  return <a href={href.support}>{children}</a>;
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function About() {
  return (
    <>
      <p>
        {site.name} is a free course in practical English: the grammar, words, pronunciation and habits that matter in
        daily life and at work. It's for anyone in India who wants to use English correctly and confidently, from
        learners who studied in a local-language school to working professionals.
      </p>
      <Section title="How it works">
        <ul>
          <li>Each lesson is short: clear notes, then a workshop where you choose, find mistakes in a real message and fix sentences.</li>
          <li>Every chapter has practice questions and a quick test; every unit has a timed test.</li>
          <li>Questions you get wrong come back in Review a few days later, so they stick.</li>
          <li>Pronunciation lessons let you listen and practise speaking in your browser.</li>
        </ul>
      </Section>
      <Section title="Free, with no sign-up needed">
        <p>
          Everything is free and works without an account: your progress is saved in your own browser. If you like, create
          an optional account on the <a href={href.me}>You</a> page to keep your progress on every device and join the
          weekly leaderboard.
        </p>
      </Section>
      <Section title="Optional support">
        <p>
          Every lesson stays free, for everyone. If the site has helped you and you'd like to help keep it running, you can
          make a small optional payment on the <SupportLink>Support page</SupportLink>. It doesn't unlock anything, and
          nobody has to pay. Payments are handled by Razorpay.
        </p>
      </Section>
    </>
  );
}

function Contact() {
  return (
    <>
      <p>
        Questions, ideas, or a lesson you'd like to see? Write to us and we'll reply within <T>{site.responseTime}</T>.
      </p>
      <dl className="contact-list">
        <div>
          <dt>Email</dt>
          <dd>
            <Email />
          </dd>
        </div>
        <div>
          <dt>Run by</dt>
          <dd>
            <T>{site.owner}</T>
          </dd>
        </div>
      </dl>
      <p className="muted">Found a mistake in a lesson? Tell us the lesson name, and we'll fix it.</p>
    </>
  );
}

/** The refund policy (Razorpay's website check looks for it). Values from site.ts. */
function Refunds() {
  return (
    <>
      <p>
        Every lesson on {site.name} is free. The only payments are optional support payments, made through Razorpay on our{" "}
        <a href={href.support}>Support page</a>. They don't buy or unlock anything.
      </p>
      <Section title="If something went wrong">
        <p>
          If you paid by mistake, paid the wrong amount, or were charged twice, write to <Email /> within{" "}
          {site.supportRefundDays} days of the payment, with the Razorpay payment ID. We'll refund it in full to the
          original payment method (card, UPI or bank account). Once we've sent it, it reaches you in {site.supportRefundTime}.
        </p>
      </Section>
      <Section title="Otherwise">
        <p>
          Because a support payment is a voluntary gift towards running the site, and nothing is delivered in return, we
          don't otherwise refund it. Nothing is cancelled or taken away if you don't pay, or ask for a refund.
        </p>
      </Section>
      <Section title="Who you're paying">
        <p>
          Payments go to <T>{site.owner}</T>, which runs {site.name}. It isn't a donation to a charity, so we can't give a
          tax-exemption (80G) receipt.
        </p>
      </Section>
    </>
  );
}

function Terms() {
  return (
    <>
      <p>
        These terms apply to everyone who uses {site.name} ("the site"), run by <T>{site.owner}</T> ("we", "us"). By
        using the site you agree to them. If you are under 18, please read them with a parent or guardian.
      </p>
      <Section title="What we provide">
        <p>
          Free online lessons, practice questions and notes on everyday and workplace English. We are not affiliated
          with any exam board, publisher or employer.
        </p>
      </Section>
      <Section title="Accounts">
        <p>
          Accounts are optional. Keep your sign-in private. Choose a nickname that isn't offensive and doesn't pretend to
          be someone else; we may change or remove nicknames that break this. Under 18, you need a parent's or
          guardian's agreement to create an account. You can delete your account at any time on the You page.
        </p>
      </Section>
      <Section title="Using the site">
        <ul>
          <li>Use the lessons for your own learning, or to help others learn, such as in a class.</li>
          <li>Don't copy the lessons in bulk, republish them as your own, or sell them.</li>
          <li>Don't try to interfere with the site or overload it.</li>
        </ul>
      </Section>
      <Section title="Content">
        <p>
          We work hard to keep lessons accurate and clear, but we can't promise they're free of errors, and we don't
          guarantee any exam, interview or job result.
        </p>
      </Section>
      <Section title="Optional support payments">
        <p>
          You can choose to make a support payment on our <SupportLink>Support page</SupportLink>, through Razorpay. It is
          voluntary, it doesn't buy or unlock
          anything, and every lesson stays free whether you pay or not. It is a payment to <T>{site.owner}</T>, not a
          donation to a charity, so we can't give a tax-exemption (80G) receipt. If you paid by mistake or paid the
          wrong amount, write to <Email /> within {site.supportRefundDays} days with the payment ID, and we'll refund it to
          the original payment method; it reaches you in {site.supportRefundTime}.
        </p>
      </Section>
      <Section title="Ownership">
        <p>The lessons, questions and design are owned by <T>{site.owner}</T>.</p>
      </Section>
      <Section title="Changes">
        <p>We may update these terms or the lessons. We'll show the date of the latest change at the top of this page.</p>
      </Section>
      <Section title="Law">
        <p>
          These terms are governed by the laws of India. Disputes are subject to the courts at <T>{site.jurisdiction}</T>.
        </p>
      </Section>
      <Section title="Contact">
        <p>
          <Email /> · <a href={href.info("contact")}>Contact page</a>
        </p>
      </Section>
    </>
  );
}

function Privacy() {
  return (
    <>
      <p>This policy explains what information {site.name} collects and how it's used. We collect as little as we can.</p>
      <Section title="Without an account">
        <p>
          You can use everything without an account. Your progress (finished lessons, review questions, XP, streak,
          badges, your written answers and writing tasks, and the text of what the speaking coach heard, with your
          speaking numbers) is then saved only in your own browser, on your device, and is not sent to us.
          You can download it or clear it on the <a href={href.settings}>Backup and data</a> page.
        </p>
      </Section>
      <Section title="Using the site offline">
        <p>
          So that {site.name} works without internet, your browser keeps a copy of the site's own files: the pages, and
          the lessons you've opened or are about to reach. These are the same for everyone and contain nothing about you.
          Clearing this site's data in your browser settings removes them, along with progress saved in the browser.
        </p>
      </Section>
      <Section title="If you create an account">
        <p>Accounts are optional. If you create one, we store:</p>
        <ul>
          <li>your email address, and your Google name and picture if you sign in with Google (only to sign you in);</li>
          <li>the nickname you choose, and whether you are 18 or older;</li>
          <li>
            your learning progress and daily XP, so they follow you to other devices. This includes your writing and the
            text of what the speaking coach heard (never a recording of your voice);
          </li>
          <li>
            if you are under 18: your parent's or guardian's name and email, and the date they agreed to the account.
          </li>
        </ul>
        <p>
          We use this only to run your account. Accounts are stored by Supabase (our database provider). We never sell
          it or use it for advertising, and we don't email you except to sign you in or answer you.
        </p>
      </Section>
      <Section title="Signing in with Google">
        <p>
          You can create an account with "Continue with Google". This section explains exactly what Google user data{" "}
          {site.name} receives and what we do with it.
        </p>
        <h3>What Google data we access</h3>
        <p>We ask Google only for the basic sign-in permissions (openid, email and profile), which give us:</p>
        <ul>
          <li>your name and profile picture;</li>
          <li>your email address;</li>
          <li>your Google account ID (a number that tells us it's you).</li>
        </ul>
        <p>
          We don't ask for, and can't see, your Gmail, contacts, Drive, calendar, photos, location or anything else in
          your Google account.
        </p>
        <h3>How we use it</h3>
        <ul>
          <li>to create your {site.name} account and sign you in;</li>
          <li>to suggest a nickname (your first name, which you can change before saving);</li>
          <li>your email address, only to answer you if you write to us.</li>
        </ul>
        <p>
          We don't use Google user data for advertising, we don't sell it, and we don't use it to train or improve AI
          models.
        </p>
        <h3>How we store and protect it</h3>
        <p>
          It's stored with your account by Supabase, our database provider. Everything is sent over an encrypted
          connection (HTTPS), and database rules make sure each account can read and change only its own data. Only{" "}
          <T>{site.owner}</T> can manage the database.
        </p>
        <h3>Who we share it with</h3>
        <p>
          Nobody, except Supabase, which stores it for us. Your name and email are never shown to other learners; the
          leaderboard shows only the nickname you choose.
        </p>
        <h3>How long we keep it, and deleting it</h3>
        <p>
          We keep it while you have an account. "Delete my account" on the <a href={href.me}>You</a> page deletes your
          account and all its data straight away, and you can also ask us to delete it by writing to <Email />. You can
          remove {site.name}'s access to your Google account at any time in your Google Account settings (Security → Your
          connections to third-party apps and services).
        </p>
        <h3>Google's policy</h3>
        <p>
          {site.name}'s use and transfer of information received from Google APIs adheres to the{" "}
          <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer">
            Google API Services User Data Policy
          </a>
          , including the Limited Use requirements.
        </p>
      </Section>
      <Section title="The weekly leaderboard">
        <p>
          Adults (18 or over) can choose to show their nickname and weekly XP on the leaderboard, and can switch this off
          at any time. Learners under 18 are never shown on it. Nothing else about you appears there.
        </p>
      </Section>
      <Section title="Learners under 18">
        <p>
          Anyone under 18 needs a parent's or guardian's agreement before creating an account, and we record their name
          and email. A parent or guardian can ask us at any time to see or delete the child's account by writing to{" "}
          <Email />. Under-18s can always use the site without an account.
        </p>
      </Section>
      <Section title="Deleting your account">
        <p>
          On the <a href={href.me}>You</a> page, "Delete my account" removes your login, nickname, synced progress and
          XP straight away. Progress saved in your browser stays until you clear it.
        </p>
      </Section>
      <Section title="Speaking practice">
        <p>
          When you tap "Say it" in a lesson, or "Start talking" with the speaking coach, your browser's own speech
          recognition turns what you say into text. Depending on your browser, your speech may be processed by its maker
          (for example Google in Chrome) under their terms. If you choose "Record my voice to play back", or record yourself in
          "Clear speech", the recording stays in the page on your device and is gone when you leave it. We never receive or store your voice. The words the
          browser heard, and numbers like your speed, are kept with your progress for your portfolio ("My work").
        </p>
      </Section>
      <Section title="Answer checking (Quill)">
        <p>
          When you tap "{courses[0].buddy.cta}", your written answer, together with the question, is sent to{" "}
          {site.aiProvider} to be checked. We don't send names, emails or any account details, and we don't store the
          answers. The AI provider may keep requests for a limited time under its own terms, and on free plans may use
          them to improve its services. Please don't type personal details into answers.
        </p>
        <p>
          To keep the service fair, each device can make a limited number of checks per day. We count them using a
          one-way scrambled (hashed) form of the device's internet address and the date, which can't be turned back into
          the address.
        </p>
      </Section>
      {site.goatcounter && (
        <Section title="Visit counts">
          <p>
            We count visits with GoatCounter, a privacy-friendly service that uses no cookies and doesn't track you
            across sites. It records which pages are opened, the browser and screen size, the country, and where the
            visit came from, but nothing that identifies you. We use these totals only to see which lessons are useful.
          </p>
        </Section>
      )}
      <Section title="Support payments">
        <p>
          If you make an optional support payment, Razorpay's checkout handles it under Razorpay's own terms and privacy
          policy. We never see your card, UPI or bank details. Razorpay shares with us only what we need to keep a record
          and answer questions: the amount, the payment ID, and the name, email address or phone number you gave it.
        </p>
      </Section>
      <Section title="Other services">
        <p>
          The site is hosted by a web hosting provider, and its fonts load from Google Fonts. Like any website, these
          services receive basic technical information such as your IP address and browser type when pages load.
        </p>
      </Section>
      <Section title="What we don't do">
        <ul>
          <li>We don't sell your information.</li>
          <li>We don't show third-party advertising.</li>
          <li>We don't use your answers to build a profile of you.</li>
        </ul>
      </Section>
      <Section title="Your choices">
        <p>
          You can ask us any question about your information by writing to <Email />.
        </p>
      </Section>
    </>
  );
}

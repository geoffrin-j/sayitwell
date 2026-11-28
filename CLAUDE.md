# Notes for Claude Code

**Say It Well** (named on 2026-11-18, before launch; the working name was Real-World English): a free website of practical English for daily life and work, for anyone in India, from learners
schooled in a local language to working professionals. Free; accounts and support payments are optional. Split out of `../make-it-make-sense`
(the school site, NCERT and Cambridge) on 2026-11-11 so it can be hosted on its own Netlify account; the two codebases are
now separate, and new Say It Well content goes here. Read `docs/course.md` first: what's built, how lessons and
practice banks are made, and what's next.

**Aim (owner, 2026-11-15):** a learner who can barely read and write English and speaks Malayalam ends up able to
communicate, write, present, narrate and interview like an international journalist. Rules may change if that gets
better results. Big picture: `docs/vision.md`; stage map and build order: `docs/stages.md` (stages are never shown
to learners).

Never copy textbook, past-paper or other outside wording. British spelling. Explanations stay in English.
Never use the word "CBSE".

## How it works
- React + TypeScript + Vite; hash routing (`#/c/english-usage/topic/<id>`), so it works on any static host.
- One course, `english-usage`, listed in `src/courses/registry.ts`; the home page is that course (App.tsx shows
  `CoursePage` when there's only one course). Lessons are data in `src/courses/english-usage/chapters/`; the UI never
  contains lesson text. `scripts/manifest.mjs` (run by `npm run build`) writes the chapter list; each lesson file is
  loaded on demand. Question ids must start with `<topicId>.`.
- Progress lives in the browser (`src/lib/storage.ts`, key `siw:v1`: every browser key is `storeKey(name)`, prefix
  `site.storagePrefix`; never change it after launch) and, for signed-in learners, in their account; every answer goes through `recordAnswer`;
  wrong answers enter Review (1, 3, 7 days). Components must not use localStorage directly. Progress files from Make It
  Make Sense import here (same format, same course id).
- Question kinds used: mcq (with optional `say`), tap, typed (sentence / text), grid (sort tables), written (short
  answers), order (put the words in order: tiles from `answers[0]`, capitals ignored when marking; `Order` in
  Typed.tsx, `markOrder` in lib/typed.ts).
- Reading and listening lessons (docs/reading-listening.md): `usageLesson` takes `read` (a text shown at the start of
  the workshop, then docked one tap away) or `listen` (a `listen` screen: components/Listen.tsx reads the lines with
  the browser's voices, "Name: text" lines get a voice per speaker (names are one or two capitalised words, so "Please note: …" stays
  plain); Play, Slower, accent choice saved as
  `Progress.accent`, Show the words; the lesson waits until it has played once or the words are shown; with no
  English voice it shows the words). Voice helpers in Speech.tsx (`voicesFor`, `useAccents`, `speakLines`).
  `npm run check` limits reading texts to 40–420 words and listening passages to 25–320.
- Read and listen library (`#/library`, components/Library.tsx, data in `src/courses/english-usage/library.ts`):
  original short articles (Easy 50–130 words, Medium 100–200, Longer 190–340), a Listen player (no Show the words:
  the text is on the page), 3–4 questions each. Never locked. Question ids `lib-<article>.qN`; `recordAnswer` keeps
  "lib-" answers out of Review (they still earn XP and count for the streak). Add a few articles each release.
  Serial stories: articles with `series` (made with `P(series, part, …)`), listed first as "A story in N parts", with
  "Next part" links; the Today plan's article of the day skips them. "Where to find more" (`#/more`,
  components/MorePage.tsx) lists free outside sources: only add a link after checking it loads and the part we point
  to is free; recheck each release. Outside reading/listening minutes: `Progress.outside` (`addOutside`,
  `outsideMinutes`), logged in the Today plan.
- Free writing checker (docs/writing.md): engine `src/lib/checker.ts` (`checkText(text, { target, work, source,
  parts })` → findings grouped fix / look / good, each with why, fix and lesson); rules are content in
  `src/courses/english-usage/checker-rules.ts` (65 habit rules, weak words, text-speak). `npm run check` tests every
  rule's hit / ok examples and that no rule flags any accepted typed answer in lessons or practice banks (2,520).
  Page `#/check` (components/CheckPage.tsx; linked from the footer and the home page). Nothing is saved or sent.
  Writing tasks in lessons: `usageLesson`'s `write` option makes a `write` screen (components/Write.tsx: task, plan
  frame, word target and live count, the checker with the task's `parts` and optional `source`, a self-check list,
  then `Redraft` against the model); drafts autosave to `Progress.drafts` (`saveDraft`). Unit 23 uses it. Keep every
  model answer free of checker findings (`npm run check` enforces it).
- Free speaking coach (Unit 20, docs/giving-a-talk.md): `usageLesson`'s `talk` option makes a `talk` screen
  (components/Coach.tsx; analysis in src/lib/coach.ts, `analyseTalk`): task, cue card, optional `ask` lines read
  aloud first ("Name: text", for audience questions and group discussions), timer, the browser's speech recognition,
  optional recording to play back (kept only in the page, never uploaded or saved), then time, words a minute,
  fillers, habit slips and the task's `parts`, a model read aloud and a self-check list. Works without recognition
  (timer, recording, model). Every talk model must pass the coach with all parts found.
- Chapter test: `PaperTest.tsx` with the course's `paperBlueprint`; unit test: `UnitTest.tsx` (exam mode via
  `useExam`; any new question kind must support it). Other kinds in the code (numeric, plot, particles…) came from the
  school site and are unused.
- AI features (Netlify Functions in `netlify/functions`, shared code in `netlify/shared/llm.ts`): Quill checks written
  answers, the hint ladder, and "Explain it another way". Key and model come from env vars `LLM_API_KEY`, `LLM_PROVIDER`,
  `LLM_MODEL`; never put a key in code, Git or a `VITE_` variable. Without them, everything falls back (manual checklist,
  built-in hints). Daily limits per device keep costs down.
- Launch features: link-preview tags in index.html (`%SITE_URL%` filled from Netlify's `URL` by vite.config.ts), phone
  icons and preview image drawn by `scripts/make-images.mjs`, "Report a mistake" mailto links (`components/Report.tsx`)
  on lessons and chapter pages, GoatCounter visit counts (`src/lib/analytics.ts`, on only when `site.goatcounter` is
  set), and a monthly backup reminder on the home page once a lesson is done. Options in multiple-choice questions are
  shown in a fixed mixed order per question (`mixedOptions`). No maths: KaTeX was removed and "$" is plain text.
- Run `npm run check` after any content change (scripts/check-content.ts).
- XP, daily goal, badges (all work without an account): XP rules in `XP` (src/lib/storage.ts), badges worked out
  from progress in src/lib/badges.ts, pages in components/Me.tsx (You page `#/me`, leaderboard `#/leaderboard`,
  `BadgeToast` at the top of the screen, `GoalBar`).
- Optional accounts with Supabase (src/lib/cloud.ts; setup steps docs/supabase-setup.md; tables supabase/schema.sql):
  Google or emailed link (PKCE, so `?code=` never touches the # routes), profile with nickname, age and parent consent
  for under-18s (never on the leaderboard), progress merged between devices (`mergeProgress`), daily XP to `xp_days`,
  weekly leaderboard via the `weekly_leaderboard()` function, "Delete my account" via `delete_my_account()`.
  The Supabase library loads only when someone signs in. Only the publishable key is in the code; never the secret key.
  Signed in, the account is the real copy: changes are saved to it within 1.5 s and when the page is hidden; the browser
  copy is only a working cache, and signing out clears it. Guests keep progress in the browser and are invited to
  create an account (`#/signin`; "Sign in" button in the top bar). Home-page units are folded (`<details>`).
- One path for everyone (owner's choice, 2026-11-16): every learner goes through all stages in order. Optional
  placement check (owner, 2026-11-18; `#/placement`, components/Placement.tsx): up to four sections of 5 practice-bank
  MCQs for the ranges of checkpoints 1–4; pass with 4/5 to go on; the first section missed sets the start unit (0, 2, 8
  or 13; all passed = 19). `Progress.placement` (`savePlacement`, only moves forward) opens every path unit before it
  (`placedUnit` in `lockedBehind`); the path card's next lesson and the Today plan start there (`pathFromStart`).
  Answers don't go to Review. Offered on the home page while fewer than 15 lessons are done. The catalog is in stage order (path Units 0–26, then route units; renumbered 2026-11-16, mapping in
  docs/course.md) and the home page shows one "Your path" card (`paths` has one entry; `LearningPaths` in Pages.tsx).
  New units go where their stage puts them in the order, never at the end by default.
- Phase D routes (2026-11-17, docs/vision.md): after the path come route units, "Unit N · Casual: …" and "Unit N ·
  Formal: …" (Units 27–37 and 39–41 so far), with `route` on each chapter.
  Work packs (Unit 38 nursing and care, Unit 42 hotels and hospitality, Unit 43 shops and retail, Unit 44 office and IT, Unit 45 teaching) are "Unit N · Work pack: …" with `route: "pack"`: optional, after the
  path, each pack locked only within itself, never part of a checkpoint. Both routes open when the path is finished, in either
  order; route chapters lock only behind the path and their own route (`chapterBefore`). The path card counts path
  lessons only, with a card per route beneath it. Path checkpoints (1–5) use `fromUnit`/`toUnit`; route checkpoints
  (6 Casual, 7 Formal) use `route` and cover every chapter in that route, so they grow with it (`checkpointScope`,
  shown under the route's last unit). Sensitive areas (health, law,
  money) teach the communication, never advice.
- Lesson locks (2026-11-12, extended 2026-11-16): each lesson opens when the one before it is finished, and a
  chapter's first lesson opens when every lesson in the chapter before it (course order) is finished
  (`lockedBehind`, `chapterBefore`). Only the very first lesson is open at the start. Started or finished lessons
  always stay open. Enforced
  on the chapter page and on the lesson route (`TopicRoute` in App.tsx), so direct links can't skip ahead. A chapter's
  test and practice questions, and a unit's test, open only when all their lessons are finished (`unfinished`; route
  guard `Gate` in App.tsx). The Notes page lists only lessons the learner has opened; "Go back over" links after tests
  list only open lessons (`isOpenNow`). The
  "What you'll learn" cards are descriptions only (no links). Unit tests are saved under "unit:<first chapter id>"
  (old "unit-<n>" results are moved by `migrateTests` in storage.ts on load, import, sync and merge).
  Privacy wording for speech: this site never receives the voice, but the browser's speech recognition may (Chrome
  sends audio to Google); never claim "nothing leaves your device" for speech checking.
- Today plan (2026-11-16): `#/today` (components/Today.tsx) and a card on the home page once the learner has started.
  Five steps: review (done when nothing is due), the next lesson (done when a lesson was finished today), speak for a
  minute (`TalkTask`), write three sentences (`WriteTask`, drafts saved as `today-<date>`), read or listen (today's
  library article, or 10 minutes elsewhere). Ticks are kept for today only (`Progress.day`, `markToday`). Daily topics
  are content in `src/courses/english-usage/today.ts` (Starting: Units 0–7, Building: 8–18, Professional: 19–26,
  10 each, rotating by date); `npm run check` runs every model through the checker and the coach.
- Stage checkpoints (2026-11-16): content in `src/courses/english-usage/checkpoints.ts` (five, covering Units 0–1,
  2–7, 8–12, 13–18, 19–26; titles never mention stages), page components/Checkpoint.tsx (`#/checkpoint/<n>`, test at
  `#/checkpoint/<n>/test` via `UnitTest`, saved as "checkpoint:<n>"; speaking and writing parts and can-do ticks in
  `Progress.checkpoints`). Opens when its units' lessons are finished; never blocks the path. Shown on the path card,
  under its last unit and in the Today plan. If units change, update the checkpoint ranges (npm run check verifies
  they cover the path).
- Portfolio, "My work" (`#/portfolio`, components/Portfolio.tsx): writing from `Progress.drafts` (ids name the source:
  "today-<date>", "<topic>.write", "checkpoint-<n>") and talks from `Progress.talks` (`saveTalk` in Coach.tsx when a
  talk is analysed: numbers and the words heard, never audio; latest 200; merged by id and time). The privacy page says
  this text is kept with progress (and in the account if signed in).
- Missions (`#/missions`, components/Missions.tsx; content src/courses/english-usage/missions.ts): real-world tasks
  off the site, three levels like the daily topics, never locked; notes in `Progress.missions` (`saveMission`). Only
  safe, everyday situations (people the learner knows, shops, offices, official helplines). The Today plan suggests
  the first not-done mission at the learner's level; My work has a Missions tab. `npm run check` checks ids and lessons.
- English at home (2026-11-18): `#/at-home` (components/AtHome.tsx; content src/courses/english-usage/home-english.ts):
  12 scenes of a family's day (phrases with Listen buttons, "Say it better" slips, a challenge, a lesson link) and a
  "How to start" guide (`#/at-home/start`; English time, not English only: keep the home language). Never locked
  (family members are at different levels). "We tried this" dates in `Progress.athome` (`saveHomeScene`, merged).
  Linked from the home page (while under 15 lessons done), the footer and the Today plan (scene of the week,
  `sceneOfTheWeek`). `npm run check` runs every phrase and every "better" version through the checker.
- Quick drills (`#/drills`, components/Drills.tsx; content src/courses/english-usage/drills.ts): the browser asks a
  question, the learner answers aloud within `DRILL_SECONDS` (6/5/4 by level); recognition measures time to the first
  words; without it, a countdown and self-rating. Best scores in `Progress.drills`. If the device has no English
  voice, the question shows on screen and the countdown starts anyway.
- Role-plays (`#/roleplays`, components/RolePlays.tsx; content src/courses/english-usage/roleplays.ts): scenes as
  nodes ("start", replies with tone good / ok / poor, a note and `next`; endings with `end`). The other person speaks
  with browser voices; after a poor reply the learner practises the best reply aloud instead (never the mistake), but
  the scene follows their choice. Endings reached in `Progress.roleplays`. `npm run check` checks every scene's graph
  (start node, links, reachability, a good ending, good/OK replies free of habit slips).
- Clear speech (`#/sounds`, components/Sounds.tsx; content src/courses/english-usage/sounds.ts): listening sets
  (word stress: tap the strong syllable; pairs: pick which of two the browser said, in a different voice each time,
  British/American/Australian only so pairs stay distinct) with best scores in `Progress.sounds`; speak-along sets
  (listen, speak along, record, then "Model, then me", self-check list) with finished dates in `Progress.shadow`.
  Recordings stay in the page. Never judge pronunciation with speech recognition. Goal is clear speech, not a
  British accent. `npm run check` checks pairs, syllables and stress marks, and runs sentences through the checker.
- Feedback on ideas (2026-11-17, docs/ideas.md): ideas and structure checks (`checkIdeas` in src/lib/ideas.ts;
  kinds and patterns in src/courses/english-usage/idea-checks.ts; `IdeaReport` in components/Ideas.tsx) on write and
  talk screens with `ideas: "opinion" | "story" | "request" | "report" | "talk"`, and on `#/check` ("What is it?").
  Better ideas page `#/ideas` (content better-ideas.ts): basic / good / strong answers, the learner's own attempt,
  self-rating against `RUBRIC` (`Progress.ideas`). Every model with `ideas` must pass every check; Better ideas
  versions must rise in checks passed (npm run check). All versions are correct English: only the ideas differ.
- In effects, always use a block body (`useEffect(() => { … })`): newer Chrome returns a Promise from
  `scrollIntoView`, and an arrow that returns it crashes React.
- Reviewer mode (`#/reviewer`, components/ReviewerPage.tsx, `Progress.reviewer`): opens every lesson on that device
  for the owner and teachers; not linked anywhere. Pilot and teacher review: docs/review-and-pilot.md; tester guide:
  docs/pilot-tester-guide.html.
- Word features (2026-11-16, all free, in the browser): `src/courses/english-usage/words.ts` lists every taught word
  (level, register, meaning, example, wrong use; at most 5 key words per lesson via `KEY_WORDS`, checked by
  `npm run check`). Saved words live in `Progress.words` (storage.ts: `saveWord`, `reviewWord`, `dueWords`; merged by
  `mergeProgress`, so they sync and back up). components/Words.tsx: key words at the end of each lesson (`KeyWords` in
  TopicPlayer's Finished), word of the day on the home page, My words page `#/words` (word review on the 1, 3, 7-day
  boxes), weekly mix `#/mix` (10 practice questions from lessons finished in the last 14 days). The Review badge
  counts due words too; the Review page links to them.
- Optional support (owner, 2026-11-18): a Razorpay **Payment Button** on the Support page (`#/support`,
  components/Support.tsx; Razorpay's script `payment-button.js`). The button id ("pl_…") is read at runtime from
  Supabase (`site_settings` → `support_button_id`, `siteSetting` in src/lib/settings.ts; table in supabase/schema.sql;
  steps in docs/supabase-setup.md), so payments switch on without a redeploy; `site.supportButtonId` is only a
  fallback. No id = the page says payments open soon. The footer link, About's "Optional support", the support
  sections in Terms and Privacy, and the Refund policy page (`#/refunds`, which Razorpay's website check looks for) are
  always shown: refunds for mistakes within
  `supportRefundDays`, reaching the payer in `supportRefundTime`. No keys or payment code in the site; not a donation,
  no 80G. Every lesson stays free; never paywall the path.
- Offline and app (2026-11-18): `public/sw.js` (service worker; registered on the live site only by
  `registerOffline` in src/lib/offline.ts) keeps the page network-first (saved copy offline or after 5 s), built
  files under /assets cache-first (the oldest trimmed after 900), Google Fonts cache-first; never touches non-GET,
  /.netlify/, Supabase, Razorpay or counts. `useLessonsAhead` (on the path card) fetches the next 3 unfinished
  lessons so they open offline; `OfflineNote` in App.tsx shows while offline. Renaming a cache in sw.js clears the
  old one. Icons: "any" icons plus separate maskable ones (`icon-maskable-*.png`, bubble at 0.6) from
  scripts/make-images.mjs. Launch steps and open gaps: docs/launch-plan.md.
- Plain HTML info pages (2026-11-18): /about, /contact, /terms, /privacy, /refunds (`<id>.html` in dist) are rendered
  at build time from the same SitePages components by `src/static-pages.tsx` (the `staticPages` plugin in
  vite.config.ts), inside index.html's head without the app script; links to app pages become "/#/…". The plugin also
  writes sitemap.xml and robots.txt from `site.url` (there's no robots.txt in public/). Sign-in shows an iPhone note
  only in a home-screen app (`navigator.standalone`).
- Google sign-in (2026-11-19): with `site.googleClientId` set, the sign-in page shows Google's own button
  (components/GoogleButton.tsx, Google Identity Services, popup + hashed nonce) and `signInWithGoogleToken` in
  cloud.ts passes the ID token to Supabase (`signInWithIdToken`), so Google names sayitwell.in, not the Supabase
  address. Empty Client ID, or Google's script blocked: the older redirect button (`RedirectGoogle`). Google Cloud needs
  the site's origins (and http://localhost + http://localhost:5173 for testing) under Authorised JavaScript origins.
- Address: `site.url` (https://sayitwell.in, bought 2026-11-18); contact `site.email` hello@sayitwell.in.
- The site's name is written once, `site.name` (with `shortName`, `description`) in `src/content/site.ts`: the logo
  (`WordmarkText`, last word in the accent colour), the home page, the course registry, index.html (`%SITE_NAME%` etc.,
  filled by vite.config.ts), the app manifest (generated at build by vite.config.ts; there's no file in public/) and
  the preview image (scripts/make-images.mjs reads site.ts) all use it. Never hard-code the name elsewhere.
- The logo (owner's choice, 2026-11-18): a solid green speech bubble with three dots (talking; the 16 px tab icon uses two bigger dots, `small`), then "Say it *well*" in bold heading type
  (sentence case, worked out from `site.name` in `WordmarkText`), "well" in italic green with a hand-drawn underline. It
  is drawn once, in `src/content/logo.mjs` (`LOGO`, `logoMarkup`, `underlineSvg`, `iconSvg`; styles `.wordmark-bubble`,
  `.wm-accent`, `.wm-underline` in styles-site.css use theme colours): the header and footer
  (`WordmarkIcon`, `WordmarkText`), the tab icon (`icon.svg`, generated by vite.config.ts; there's no copy in public/) and the PNG icons
  and preview image (scripts/make-images.mjs) all use it.
- One source for shared values (2026-11-18): the theme colour is `site.themeColor`; level boundaries (Today, missions,
  drills) and the placement check's sections and top start come from the path checkpoints (checkpoints.ts); badges
  find their units by chapter id (badges.ts), so renumbering or renaming units never breaks them; the AI helper's name
  is `course.buddy.name`; dates use `shortDate`, test results `testVerdict` and small numbers `numberWord`
  (src/lib/format.ts); question-type names are `QUESTION_WORDS` (src/content/labels.ts).
- Site name, contact details and policy values: `src/content/site.ts` (placeholders in [brackets] are highlighted on
  the pages). Pages: About, Contact, Terms, Privacy in `src/components/SitePages.tsx`.

## Design
- Base layout and tokens: `src/styles-site.css` (loaded after `styles-paper.css` and `styles.css`): light mode's accent is navy, dark
  mode's is yellow with navy text on buttons. The home page is `components/Landing.tsx` (hero with a drawn chat-bubble
  illustration, about strip, "What you'll learn" cards, "How a lesson works", then `CoursePage` with `intro`/`outro`);
  it uses a wider column (`.shell.is-wide`, 72rem), other pages keep 46rem. Never add invented numbers ("1,000+
  students"), stock photos of people or made-up testimonials; add real learner quotes only when the owner provides them.
- Final design (owner's choice, 2026-11-11): "Calm clinic" in `src/styles-clinic.css`: off-white and deep green
  (light) / pale green on near-black (dark), Cormorant Garamond headings, squarer buttons (6px) and cards (12px), the
  last "What you'll learn" card filled green, numbered steps joined by a line. It overrides the base tokens in
  `styles-site.css` through `data-design="clinic"` (set in `applyDesign`, src/lib/theme.ts).
- Light mode is the default on every device, even one set to dark (owner's choice, 2026-11-11); the moon button
  switches to dark and the choice is remembered (`getTheme` in src/lib/theme.ts).
  Colours only from CSS variables, every colour with a dark value. Mobile-first (test at 340px), respect
  `prefers-reduced-motion`, keep visible keyboard focus.
- Audience is teens and adults: plain, respectful, practical. No mascots or emoji. Indian everyday and workplace examples.

## Deploy
Netlify, from this folder (Git or `netlify deploy --prod`); `netlify.toml` sets the build. Don't drag `dist` into
Netlify: the AI functions would be missing.

# Say It Well: the course

Practical English for daily life and work, for anyone in India, from learners schooled in a local language to working
professionals. Free for everyone, no accounts. Explanations stay in English (the owner doesn't want local-language
versions). British spelling. Course id `english-usage` (kept from the Make It Make Sense site, where it started as
"General English", so progress files move across).

## What's built (2026-11-11)

The path, Units 0–26 (in stage order since 2026-11-16: see the renumbering table below), plus the first two Phase D
route units (27–28, docs/vision.md): 130 chapters, 324 lessons, 7,776 practice questions (24 per lesson), a test per chapter, and a timed test per unit (16 questions mixing every lesson in the unit,
about 25 minutes). The unit list below keeps the older numbers; the renumbering table maps them.

- **Gap check 2** (2026-11-17, docs/stages.md): 15 lessons in 8 new chapters, placed by stage: 0.3 Now, how often
  and question words; 0.5 More about you (Ravi's phone, likes and wants, spelling aloud); 1.5 Describing and comparing;
  4.3 Some and any; 9.2 What was happening; 14.2 Short replies; 21.5 Guesses, regrets and emphasis; 23.4 Careful
  claims (with a writing task). Later chapters in Units 0, 4, 9 and 14 moved up one number. Practice: `batch40.py`,
  `batch41.py`.

- **Gap check 3** (2026-11-17, docs/stages.md: vocabulary and situations): 12 lessons in 6 new chapters: 1.6
  Everyday life (weather, feelings, jobs); 1.7 Eating out, tickets and phones (ordering, tickets and bookings, phones
  and apps, everyday phone calls); 5.4 One verb, many jobs: get; 17.4 Say it another way (paraphrasing); 20.2 More
  phrasal verbs (Tone and workplace words became 20.3); 24.5 Words for news and ideas. Practice: `batch42.py`; key
  words in `words.ts`.

- **Gap check 4** (2026-11-17, docs/stages.md: the four skills): 8.4 First writing (short messages, a note to a
  neighbour, a paragraph about yourself, your day, describing a place or person, describing a photo); 10.3 Writing to friends and family (an informal email, writing what
  happened, your opinion in a paragraph); 11.4 Reading between the lines (inference and tone). Practice: `batch43.py`.
  Coach talks added to introduce yourself, simple tenses, making plans, telling what happened, speaking for a minute,
  small talk, interviews, and calls and meetings; writing tasks to work emails and polite requests; listening
  dialogues to everyday chunks, shops and directions.

- **Phase D routes** (added 2026-11-17; plan in docs/vision.md, "English for every role in life"). Route chapters
  have `route: "casual" | "formal"` in catalog.ts and come after the whole path. Both routes open when Unit 26 is
  finished, in either order; each route's chapters lock only behind the path and earlier chapters of the same route
  (`chapterBefore` in src/content/index.ts). The path card counts only path lessons and shows a card per route under
  it (`ROUTES` in Pages.tsx). Unit names must start "Unit N · Casual: " or "Unit N · Formal: " (npm run check).
  - **Unit 27, Casual: conversation skills:** 27.1 Keeping a conversation going (follow-up questions; showing you're
    listening, with a listening dialogue; changing the subject and getting away) and 27.2 Stories, jokes and hard
    moments (telling a story aloud, with a coach talk; jokes, teasing and taking a joke; saying sorry and making up,
    with a writing task; comforting someone, with a listening dialogue). Practice: `batch38.py`. Builds on small
    talk, saying no and disagreeing politely; doesn't repeat them.
  - **Unit 28, Formal: running a life:** 28.1 Banks, offices and services (the bank, with a helpline call to listen
    to; government offices, with a follow-up letter; service calls, with a coach call; official letters and notices,
    with a sample notice to read) and 28.2 Home, health and safety (renting, with a repair request; doctors and
    hospitals, with a coach talk; the police and insurance, with a written complaint). Practice: `batch39.py`.
    Communication only: never medical, legal or money advice.
  - **Unit 29, Casual: messages and social media:** 29.1 Chats and voice notes (group chats, with a residents'-group
    message to write; voice notes, with a coach task; tone online, rewriting an angry reply) and 29.2 Posts, slang and
    staying safe (posts and comments; slang and short forms; what's safe to share, with a kind reply to a false
    forward). Practice: `batch44.py`. Emoji are described in words (site rule: no emoji).
  - **Route checkpoints** (2026-11-17): checkpoint 6, Casual English, and 7, English for running your life, in
    checkpoints.ts with `route` instead of a unit range; each covers every chapter in its route (and reopens when new
    route lessons are added). Key words for Units 27–29 are in `words.ts`.
  - **Unit 30, Formal: work beyond the basics:** 30.1 Meetings and calls (chairing, with a coach task; video calls
    with clients abroad, with a call to listen to; minutes and follow-up emails, with a writing task) and 30.2
    Persuading, negotiating and feedback (pitching an idea, with a coach task; negotiating, with a supplier
    conversation; feedback and appraisals, with a self-appraisal to write; working across cultures). Practice:
    `batch45.py`. Checkpoint 7 renamed "Formal English" and now includes it.
  - **Unit 31, Casual: family and friends** (31.1: helping children with English, with reading-time lines to say
    aloud; wishes and congratulations, with a wedding message to write; condolences, with a message to a neighbour;
    a toast at a family function, with a coach task) and **Unit 32, Formal: school and community** (32.1:
    parent–teacher meetings, with a coach task; writing to a school, with a concern email; 32.2: speaking up at a
    residents' meeting, with a coach task; notices and appeals, with an appeal to write). Practice: `batch46.py`.
    Checkpoints 6 and 7 now include them.
  - **Unit 33, Formal: bridging and explaining** (Phase D step 6, mediation): 33.1 Explaining English to your family
    (a doctor's instructions, with a clinic dialogue and a coach task; an official letter, with a sample to explain in
    a note; helping a relative fill in a form) and 33.2 Speaking for others (speaking for a relative, with a coach
    task; explaining your world to visitors, with a coach task). No Malayalam: the skill is practised in simple
    English, and the notes say the same skill works at home in your own language. Practice: `batch47.py`.
  - **Unit 34, Formal: moving and travelling** (Phase D step 7): 34.1 Travelling (airports, with announcements to
    listen to; immigration and visa interviews, with a coach task where the officer speaks first; emergencies abroad,
    with an emergency call to the coach) and 34.2 Living abroad (settling in: bank, phone, doctor, with a bank
    conversation; renting abroad, with an advert to read and an email to a letting agent; the first weeks at work,
    with an email to HR about a payslip). Invented airline codes and agencies; communication only, never visa, legal or
    medical advice. Practice: `batch48.py`.
  - **Unit 35, Formal: leading people** (Phase D step 8): 35.1 Leading a team (delegating, with a coach task;
    thanking and encouraging, with a team email; hard conversations, with a coach task where the team member speaks
    first) and 35.2 Hiring, conflict and proposals (interviewing candidates, conflict between team members, both with
    coach tasks; a one-page written proposal). The report ideas check now accepts "This proposal / memo" as a purpose.
    Practice: `batch49.py`.
  - **Unit 36, Formal: public voice** (Phase D step 9, the journalism skills): 36.1 Reporting (interviewing someone,
    with a coach task; a short news report from notes; checking facts, with a correction to write) and 36.2 Opinion and
    presenting (a letter to the editor, a balanced review, presenting to a camera or microphone with a coach task).
    The checker now accepts a "Name, Place" sign-off. Practice: `batch50.py`.
  - **Unit 37, Casual: fast natural speech** (Phase D step 10): 37.1 Hearing fast speech (linked and squashed
    sounds, dropped words, vague language, each with a dialogue) and 37.2 Real conversations (following a group, many
    Englishes: words, spelling, dates, lakh). Practice: `batch51.py`.
  - **Unit 38, Work pack: nursing and care** (Phase D step 11, the first work pack; communication only): 38.1 On the
    ward (talking with patients, ward words, SBAR handover) and 38.2 Notes and difficult moments (nursing notes,
    worried relatives and refusals). Practice: `batch51.py`. Work packs use `route: "pack"`: optional, open after the
    path, independent of each other and of the checkpoints; unit names start "Unit N · Work pack: ". The home page
    shows a third card, "Work packs (optional)".
  - **Unit 42, Work pack: hotels and hospitality** (2026-11-18; communication only): 42.1 At the desk and the table
    (check-in and check-out with a listening, serving tables with a talk, bookings by phone and email with a
    confirmation email) and 42.2 Problems and requests (guest complaints, the duty manager and online reviews, with a
    talk; requests, local tips and food needs, with a reply to a guest's email). Food needs: always ask exactly and
    check with the kitchen, never guess. Practice: `batch53.py`.
  - **Unit 43, Work pack: shops and retail** (2026-11-18; communication only; follow the shop's own policy): 43.1 On
    the shop floor (helping shoppers with a shoe-shop listening, the till with a talk on a payment that hasn't gone
    through, returns and exchanges with a reply about a faulty item) and 43.2 Selling and the shop team (selling
    honestly: comparing, one optional extra, warranties, EMI totals, with a talk; stock, shifts and safety, with a
    message about a short delivery). Practice: `batch54.py`.
  - **Unit 44, Work pack: office and IT** (2026-11-18): 44.1 Tech at work (reporting IT problems and the helpdesk,
    with a call to listen to and the never-share-your-password rule; explaining tech to non-technical people, with a
    talk; bug reports, with a written report) and 44.2 Office routines (invites, reminders and out-of-office
    replies, with a reminder email; stand-ups and estimates with an assumption, with a talk). Practice: `batch55.py`.
  - **Unit 45, Work pack: teaching** (2026-11-18): 45.1 In the classroom (instructions, concept checks and calm
    behaviour language, with a lesson start to listen to; explaining a topic with open questions and wait time, with a
    talk; feedback and report comments without labels, with a written comment) and 45.2 Parents and the school
    (raising a concern with a parent, with a talk; circulars and staff emails, with a trip circular). Practice:
    `batch56.py`. Drivers and trades skipped for now (owner, 2026-11-18: little English needed for that work in India;
    a small "technical jobs abroad" pack is the option if wanted later). Dates with weekdays in new lessons match 2026.
  - **Gap check 5** (2026-11-18): Unit 39 Formal: studying and finding work (oral exams, statements of purpose,
    emailing a professor; networking, recruiter calls, after the interview), Unit 40 Formal: everyday work (customer
    service, training others, status updates), Unit 41 Casual: hosting and later life (guest and host, invitations,
    giving advice, life stories); path: good or well (1.5), the future in more detail (21.6). Practice: `batch52.py`.
  - Phase D build order complete (2026-11-17). Next: more work packs (hospitality and retail, office and IT, drivers
    and trades, teaching, care work).
    Each route gets its own checkpoint once it has enough chapters.

- **Unit 26, Learning on your own** (added 2026-11-17, the last unit on the path): 26.1 Tools for learning alone
  (using a learner's dictionary, keeping a word notebook, reading and listening at the right level) and 26.2 Practice
  and habits for life (free speaking practice, safely; goals, habits and seeing progress). Practice: `batch37.py`.
  Short "On your own" tips also sit in six earlier lessons (simple tenses, everyday chunks, main idea, word stress,
  gist and detail, emails). Checkpoint 5 now covers Units 19–26.

- **Unit 0, Start here: the basics:** word order, am/is/are and was/were, plurals, the three everyday tenses, questions and
  negatives with do/does/did; 0.3 About you (added 2026-11-15): I/me/my/mine and he/she, introducing yourself
  (I'm from…, I live in…, I work at…). Practice: `batch16.py`.
- **Unit 1, Confusing verbs:** say/tell/ask, speak/talk, do/make, bring/take, borrow/lend, learn/teach, rise/raise, lie/lay.
- **Unit 2, Modal verbs:** can/could/may/might, be able to, will/shall/would, must/have to, should/ought to.
- **Unit 3, Agreement:** have/has, is/are/was/were, each/every, group nouns, there is/are.
- **Unit 4, Sound-alikes and apostrophes:** its/it's, their/there/they're, to/too/two and than/then, affect/effect and
  accept/except, lose/loose and advice/advise.
- **Unit 5, Small words:** a/an, a/the, no article, in/on/at for time and place, for/since, much/many, less/fewer,
  few/little.
- **Unit 6, Tenses in use:** present simple or continuous, past simple or present perfect, will or going to, used to.
- **Unit 7, Common mistakes:** doubled words, extra prepositions, phrase mistakes (Indian-English forms presented
  respectfully as a variety).
- **Unit 8, Habits from Indian languages:** question tags, question order, emphasis words (itself, only, also), words with
  different meanings (doubt, cousin brother, hotel, expired).
- **Unit 9, Punctuation:** comma splices, commas and capitals, possessive apostrophes, colons, semicolons and question marks.
- **Unit 10, Correct sentences:** fragments, double negatives, who/which/that, misplaced openings and parallel lists.
- **Unit 11, Pronunciation:** v and w, th, vowel pairs, -ed endings, word stress.
- **Unit 12, English at work:** emails, polite requests, calls and meetings, interviews, small talk.
- **Unit 13, Vocabulary and tone:** phrasal verbs at work and in daily life; formal, neutral and casual tone; workplace
  words and short forms (agenda, minutes, FYI, ETA, OOO) and Indian office words to swap (intimate, out of station).
- **Unit 14, Numbers aloud:** lakh/crore and million, phone numbers, decimals, years; prices, per cent, fractions;
  dates (writing them unambiguously, ordinals, on/in); times (past/to, am/pm, at/in/by, time zones).
- **Unit 15, Say it better** (complete 2026-11-15; plan and features still to build in `docs/say-it-better.md`): 15.1 Better than "nice": food and drink,
  places, trips and weather, describing people; 15.2 Better than "good" and "bad": praising work, problems and
  complaints (the complaint ladder), interesting/boring/easy/hard and -ed/-ing. 15.3 How strong is it?: feelings ladders,
  ordinary vs strong words (very tired, absolutely exhausted), size, amount and change. 15.4 Saying, thinking and doing:
  reporting verbs and their patterns (suggested going, explained it to me, mentioned it), opinions and a certainty
  ladder, precise everyday verbs (earn, reach, commute; appreciate, cope with, running late). 15.5 Words worth knowing:
  situations and attitudes (convenient, hectic, inevitable, reluctant…), collocations, replies and vague words.
- **Unit 16, Everyday words and phrases** (2026-11-15; Stages 0–2, in "New to English" after Unit 0): 16.1 everyday
  chunks, when you don't understand; 16.2 at home, family and people; 16.3 shopping, directions, doctor and pharmacy;
  16.4 making plans. Five key phrases per lesson (in `words.ts`, with a register tag). Workshops and banks use the new
  put-the-words-in-order question (`kind: "order"`, `orders` in `usageLesson`, `ORDER()` in bank.py, two of each
  lesson's six fix questions). Practice: `batch17.py`, `batch18.py` (`with_orders` helper).
- **Unit 17, Longer sentences and stories** (2026-11-15; the Stage 1–3 bridge, in "New to English" after Unit 6):
  17.1 joining with and/but/so/because/or, time words (no will after when/until/as soon as); 17.2 telling a story in
  order (past simple, irregular verbs, in the end), reasons and examples (so that, that's why, for example);
  17.3 talking around a missing word, speaking for a minute with P, R, E, P. Practice: `batch19.py`.
- **8.3 Translation traps** (2026-11-15): phrases translated word by word (crack a joke, make a call, switch on, Why
  don't you…?, Hi, how can I help?; this morning, last night, tonight, the week before last, I'll be back in a minute),
  framed as habits shared across Indian languages. **15.6 Word families and opposites**: decide/decision/decisive,
  endings that show the job; un-, dis-, in-/im-/il-/ir-, mis-, -less. Practice: `batch20.py`.
- **Unit 18, Linking and structure** (2026-11-16; Stages 4–5, in "English for work" after Unit 15): 18.1 if (real,
  imagined, past; unless; I wish I had); 18.2 the passive (be + past participle, no passive for happen/graduate,
  Please note that); 18.3 linking an argument (although/despite/however/whereas; due to/since/therefore/as a
  result/led to); 18.4 reported speech, verb + -ing or to. Practice: `batch21.py`.
- **Unit 19, Phrases and idioms** (2026-11-16; in "English for work" after Unit 18): 19.1 saying no politely,
  disagreeing politely; 19.2 everyday, work and judgement idioms (5 each, every one with a plain alternative, keep
  the exact words, never stacked, casual only); 19.3 proverbs and when not to use them. Practice: `batch22.py`.
- **11.3 Clear speech habits, 11.4 Rhythm and tune** (2026-11-16): no extra vowels (school, book), no added y / w
  (every, only), double letters as one sound (little, coffee; accept = k + s), sound swaps (z, f, sh / s, light t
  and d); weak forms and the schwa, sentence stress and tune (fall, rise, lists, chunks). Framed as habits shared
  across Indian languages. Listen questions only test correct words (the browser voice can't model a mistake).
  Practice: `batch23.py`. Duplicate check now includes the Listen text (`say`).
- **Units 21–22, reading and listening** (started 2026-11-16, design in `docs/reading-listening.md`): 21.1 Notices and
  signs (a `read` text: a residents' association notice), 22.1 Announcements (a `listen` passage: a station
  announcement, four accents). Unit 21 complete (2026-11-16): 21.1 notices, bills, forms, timetables; 21.2 skimming,
  scanning, main idea; 21.3 fact or opinion, misleading forwards, loaded words (all texts invented, no real
  organisations). Unit 22 complete (2026-11-16): 22.1 announcements, phone messages, conversations (two voices);
  22.2 gist and detail, instructions, how sure / how polite; 22.3 a short talk, an interview, accents. Practice:
  `batch24.py`–`batch26.py`.
- **Unit 23, Writing for real life** (2026-11-16, design in `docs/writing.md`): 23.1 a clear paragraph, linking
  paragraphs, proofreading; 23.2 leave requests, a complaint email, a short bio, a CV, a cover letter; 23.3 summaries
  and action points, a short report, a balanced argument. Each lesson has a model (`read`) and a `write` screen
  (components/Write.tsx): task, plan frame, word target with live count, draft saved to `Progress.drafts`, the free
  checker (with the task's `parts` and, for summaries, `source` to spot copying), a self-check list, then `Redraft`
  against the model. Every model answer passes the checker with no findings. In the "English for work" route after
  Unit 12. Practice: `batch27.py`–`batch29.py`.
- **Unit 20, Giving a talk** (2026-11-16, plan in `docs/giving-a-talk.md`): 20.1 shaping a talk, writing for speaking,
  slides and cue cards; 20.2 opening, signposting, talking about slides; 20.3 charts and numbers, explaining how and
  why, comparing with examples and sources; 20.4 closing, answering questions, when things go wrong; 20.5 pace and
  pauses, confidence and rehearsal; 20.6 welcome address and vote of thanks, Build your seminar (final task: write
  the script, then rehearse it); 20.7 group discussions (getting a turn, agreeing and disagreeing, bringing others in
  and summing up). Each lesson ends with a `talk` screen, the free speaking coach (components/Coach.tsx, analysis in
  src/lib/coach.ts): task, cue card, optional `ask` lines read aloud first (an audience question, the other people
  in a group discussion), a timer, the browser's speech recognition (Chrome, Edge), optional recording to play back
  (stays in the page, never uploaded or saved), then time, words a minute (comfortable 110–160), fillers, habit
  slips and the task's `parts`, a model read aloud, and a self-check list. Without speech recognition it still
  times, records and shows the model. `npm run check` tests the coach on known examples and runs every write and
  talk model through the checker or coach (no fix findings, every part present). Practice: `batch30.py`–`batch35.py`.
- **15.7 Precise work pairings** (2026-11-16): meet / miss / extend a deadline, on track, take the minutes, get
  approval; raise / address / resolve an issue, mitigate a risk, reach a decision, draw a conclusion. Each lesson ends
  with a short work email in the `write` screen, with `parts` that look for the pairings. Practice: `batch36.py`.
- **Read and listen library** (`#/library`, 2026-11-16): 9 original articles (3 Easy, 3 Medium, 3 Longer), each with
  Listen and 4 questions; footer link and a link from the word of the day. Add a few with each release.
- **Writing checker** (`#/check`, 2026-11-16): free, on the device; 65 habit rules from the lessons plus capitals,
  repeats, long sentences, weak words, text-speak and greeting / close for work writing; each finding links its
  lesson. Details in CLAUDE.md and `docs/writing.md`. Notes list words by level (Everyday,
  Upgrade, Advanced) as bullets, not tables (three-column tables overflow at 340px); every lesson has a "Does this
  sound natural?" section and a listen-and-repeat `speak` screen. Practice: `batch11.py`–`batch15.py`.
  Notes sections can carry `ladders` ({ name, steps, key? } from mild to strong; `key` relabels the ends, e.g. "less → more sure"), drawn by `Ladder` in Reading.tsx as
  bars that grow longer and darker.
  Every word taught goes into `src/courses/english-usage/words.ts` (level, meaning, example, lesson, common wrong use),
  checked by `npm run check`; it will feed word of the day and the word bank.

## Word features (2026-11-16)

Key words at the end of each lesson (Listen, Save), word of the day on the home page, My words (`#/words`) with word
review on the 1, 3, 7-day boxes, and a weekly mix (`#/mix`). All free and in the browser; saved words are part of
progress, so they sync with accounts and go into backup files. Details in CLAUDE.md.

## How a lesson works

`usageLesson()` in `src/courses/english-usage/lesson.ts` builds every lesson: notes (sections with tone `example`, `tip`
or `mistake`; "- " bullets, "1. " lists, "|" table rows), the cheat sheet, then a workshop: two or more "choose" MCQs
(optional `say`), an optional `speak` screen, a find-the-mistakes message (`highlight`, `mode: "errors"`, built with
`ok()` / `err()`), sentences to fix (typed, capitals and punctuation count), Teach it (explain-it), and a quick check
(sort table, tap the word, fix a sentence; `format: "text"` for one-word answers).
Write a lesson as `export const x: Topic = { id: "…", ...usageLesson("…", {…}) }`: the id must come first so the
manifest script finds it. Add it to `catalog.ts`.

Pronunciation uses the browser's own speech (`components/Speech.tsx`): an MCQ can carry `say` (a Listen button reads it,
en-GB voice preferred, without showing it), and a `speak` screen lists lines to Listen, hear Slowly and "Say it" (speech
recognition, en-IN, shows the words it heard; never marked). Without speech recognition (e.g. Firefox), a note suggests
Chrome or Edge and the learner continues with "I've practised these". A speaking line can be "written || spoken"
(e.g. "It costs ₹450. || It costs four hundred and fifty rupees."): the written form is shown with "Say: …" under it,
Listen reads the spoken form, and digits the recogniser writes count when they match the written number. Listen
questions (`say`) are always written out in words so the browser voice reads numbers naturally.

**One path (owner's choice, 2026-11-16).** No starting check and no separate routes: everyone starts with the basics
and goes through every stage in order. The home page shows one "Your path" card (where you are, progress, Continue).
Lessons and chapters open one after another (src/lib/locks.ts). The units were put in stage order and renumbered on
2026-11-16 (chapter ids unchanged, so progress is kept; references in lessons were updated by script):

**English at home (owner, 2026-11-18).** A never-locked section, `#/at-home`, for families who decide to use
English at home: 12 scenes (getting up and out, mealtimes, cooking, chores, after school and homework, screens,
bedtime, someone isn't well, guests and relatives, festivals, disagreements and making up, plans, shopping and money),
each with phrases to listen to and say, slips with better versions, a challenge and a lesson link, plus a "How to
start" guide. Adds no lessons to the path.

**Placement check (owner, 2026-11-18).** Optional, at `#/placement`: up to four sections of five multiple-choice
questions from the practice banks (average or difficult, not from reading or listening lessons), one section per range
of checkpoints 1–4 (Units 0–1, 2–7, 8–12, 13–18). Pass a section with 4 of 5 to go on; the first section missed sets
the starting unit; passing all four starts at Unit 19 (the check tests grammar and words only, so it never places
higher). Units before the start open; a retake only moves the start forward. The path is still one path in one
order; routes and packs are unaffected.

| New unit | Name | Old |
|---|---|---|
| 0 | Start here: the basics | 0 |
| 1 | Everyday words and phrases | 16 |
| 2 | Numbers aloud | 14 |
| 3 | Agreement | 3 |
| 4 | Small words | 5 |
| 5 | Confusing verbs | 1 |
| 6 | Modal verbs | 2 |
| 7 | Pronunciation: sounds and stress | 11.1–11.2 |
| 8 | Longer sentences and stories | 17 |
| 9 | Tenses in use | 6 |
| 10 | Sound-alikes and apostrophes | 4 |
| 11 | Reading for real life | 21 |
| 12 | Listening | 22 |
| 13 | Common mistakes | 7 |
| 14 | Habits from Indian languages | 8 |
| 15 | Correct sentences | 10 |
| 16 | Punctuation | 9 |
| 17 | Say it better: everyday upgrades | 15.1, 15.2, 15.6 |
| 18 | Clear speech | 11.3–11.4 |
| 19 | English at work | 12 |
| 20 | Vocabulary and tone | 13 |
| 21 | Linking and structure | 18 |
| 22 | Phrases and idioms | 19 |
| 23 | Writing for real life | 23 |
| 24 | Say it better: precise words | 15.3–15.5, 15.7 |
| 25 | Giving a talk | 20 |

Older notes in this file and in other docs use the old numbers. Unit tests are saved under "unit:<first chapter id>";
old "unit-<n>" results are moved to the right unit by `migrateTests` (storage.ts).

## Practice banks

24 questions per lesson, built by Python scripts in `scripts/practice/english-usage/` (`batch1–9.py`; a chapter's bank is
built by the latest batch that adds to it). `pair()` in batch3 makes one lesson's 24: 6 MCQs (2 per level; a 5th tuple item
is the Listen text), 6 taps, 3 sort tables, 6 fixes (an answer can be a list of accepted versions), 3 short answers.
Bank sizes per chapter are in `PER` in `scripts/practice/bank.py` (two-lesson chapters mcq 4, tap 4, table 2, fix 4,
short 2; three-lesson chapters 6, 6, 3, 6, 3). After a build, run `npx tsx scripts/practice/kp.ts` (key-point check),
`npm run check` (content checks: answers, duplicates, counts, British spelling, banned words) and `npm run build`.
Multiple-choice options are shown in a fixed mixed order per question (`mixedOptions` in Questions.tsx), so the
right answer can be written first in lesson files.

## Checking with real people

Teacher review of six sample lessons and a one-week pilot with 2–3 Malayalam-medium learners, before Unit 20:
`docs/review-and-pilot.md`.

## Next additions

**Aim and big picture (2026-11-15):** `docs/vision.md`: from a bare-minimum Malayalam-medium learner to
journalist-level English; four phases, five tracks, Phase D (English for every role in life: Casual and Formal routes), the feedback engine, and decisions.

The build order now lives in `docs/stages.md` (stage map, all gaps, Units 16–20, reading/listening and writing tracks, use of the First Language
material; agreed 2026-11-15). Stages are used
behind the scenes only, never shown to learners.

1. Real-life writing tasks: CV, cover letter, leave application, complaint, self-introduction. AI feedback costs money,
   so ask the owner first.
2. **Unit 15 · Say it better** (owner's idea, planned 2026-11-13): precise words instead of nice, good, bad, very,
   big, said, I think; ladders, "Does this sound natural?", collocations, word of the day, personal word bank, level
   labels. 15 lessons. Full plan: `docs/say-it-better.md`.
3. **Unit 20 · Giving a talk** (planned 2026-11-13; renumbered on 2026-11-15): seminars and presentations for weak speakers, plus 11.3 clear
   speech habits (Malayalam and other Indian-language habits); its grammar lessons moved to Unit 18 (see
   docs/stages.md). Full plan: `docs/giving-a-talk.md`.
4. Tiered weekly leagues (promotion/relegation) once there are a few hundred active learners.

Done 2026-11-11: XP, daily goal, badges, optional Supabase accounts with sync and a weekly leaderboard (anyone may
sign up; under-18s need parent consent and never appear on the leaderboard); vocabulary and tone (Unit 13), numbers aloud (Unit 14), launch features (link previews, phone icons,
"Report a mistake", GoatCounter visit counts once `site.goatcounter` is set, backup reminder).
Not wanted for now: explanations in local languages. (A placement check was added on 2026-11-18: see below.)

# Design: the reading and listening track

Status: designed 2026-11-16. Built 2026-11-16: steps 1–4 (read option, listen screen, voices, checks) and step 5's
two samples: 21.1 Notices and signs, 22.1 Announcements (`batch24.py`). Units 21 and 22 complete 2026-11-16 (19 lessons, `batch24.py`–`batch26.py`). Library built 2026-11-16 with 9
articles (lengths: Easy 50–130, Medium 100–200, Longer 190–340 words). The track is complete; keep adding articles. Item 9 in docs/stages.md. Free, in the browser, no other people (owner's
decisions in docs/vision.md).

## Aim

Today's lessons teach English through short sentences. Real life gives people whole texts: a bill, a notice, a
WhatsApp forward, a station announcement, a phone message, a short talk. This track gives learners practice taking in
whole texts, by eye and by ear, and checking what they understood. It covers Stages 2–4 (Phases A–C) and prepares for
the journalism school (Phase D), where reading critically and listening closely are the job.

## Two units

**Unit 21 · Reading for real life** (about 10 lessons)
- 21.1 Practical texts: (1) notices and signs; (2) bills and receipts (due date, amount, units, late fee);
  (3) forms (which box asks what: date of birth, occupation, nominee); (4) timetables and schedules.
- 21.2 Reading skills: (5) skimming for the gist; (6) scanning for one detail; (7) the main idea and supporting
  points in a short article.
- 21.3 Thinking about what you read: (8) fact or opinion; (9) spotting misleading forwards (urgency, no source, too
  good to be true, fake cures; checks: source, date, other reports); (10) persuasion and loaded words.

**Unit 22 · Listening** (about 9 lessons)
- 22.1 Everyday listening: (1) announcements (stations, airports: platforms, times, delays); (2) phone messages and
  voicemail (names, numbers, what to do); (3) short conversations (shop, doctor, office).
- 22.2 Listening for meaning: (4) gist and detail; (5) following instructions and directions; (6) how sure or polite
  the speaker is, from the words they choose.
- 22.3 Longer listening: (7) a short talk (about 2 minutes); (8) an interview; (9) the same message in different
  accents.

Later: a **Read and listen library** (`#/library`): short original articles for each stage, each with Listen (accent
choice) and 3–5 questions. Not locked; part of daily practice; a few added with each weekly release.

## How a lesson works

Same shape as other lessons (notes → text → questions → Teach it → quick check), with the text at the centre:

- **Reading lessons:** short notes on the skill (e.g. how to scan); then the **text** (the existing `read` screen:
  shown in full, then docked one tap away while answering); then questions on it.
- **Listening lessons:** short notes on the skill; then a new **listen** screen: the passage is read by the browser
  voice, the words hidden; the learner can play it again, slow it down, and choose an accent; after the questions,
  **Show the words** reveals the transcript to read along and listen once more.
- **Questions** use the existing kinds: multiple choice (gist, detail, fact or opinion), tap the word in the text
  (scanning: tap the due date), put in order (the steps in an instruction), typed (a name, a number, a time) and sort
  tables (fact / opinion, true / false / not given).
- **Practice banks** as usual (24 per lesson), with short texts of their own so the bank isn't only about the
  lesson's text.

## Lengths and speeds by stage

| Stage | Reading length | Listening length | Voice speed |
|---|---|---|---|
| 2 | 60–120 words | 20–40 seconds | slower (0.85) |
| 3 | 150–250 words | 40–90 seconds | normal (0.95) |
| 4 | 300–400 words | 1–2 minutes | normal, more accents |

The content check will flag texts outside their lesson's range.

## Rules for the texts

- **All original**, written for the site, with Indian settings (a Kochi metro notice, an electricity bill, a college
  form, a Chennai station announcement). Never copied from real notices, news or forwards.
- **No real organisations, logos or brands**: invented names (City Power Ltd, Green Valley College). Sample bills and
  forms are labelled *Sample*.
- **Misleading forwards** are invented and harmless to show (a fake prize, a fake job offer, a fake "bank KYC" link,
  an exaggerated health claim), always followed by how to check, never a real hoax reproduced.
- Plain, natural English at the stage's level; British spelling.

## Listening: what the browser can and can't do

- **Accents:** devices offer different voices. The listen screen asks for British (en-GB), American (en-US), Indian
  (en-IN) and Australian (en-AU) voices, shows only those the device has, and remembers the learner's choice. Most
  Android phones (Chrome) have all four; iPhones have several.
- **Conversations:** lines are written as `Name: text`; each speaker gets a different voice (or, with only one voice,
  a different pitch), so two people sound like two people.
- **Limits, said honestly in the notes:** browser voices are clear but flat, carry little emotion, and can't model
  mistakes. Fine for Phases A–B. For real voices at Stages 4–5, lessons end with links to good free listening (public
  service radio, learning podcasts): links only, never embedded or copied.
- Without speech (rare), the transcript shows straight away and the lesson becomes a reading lesson.

## What to build, in order

1. `usageLesson` gets a `read` option (a text before the workshop; the dock follows automatically).
2. A `listen` screen type and `ListenPassage` component: play / stop, slower, accent picker, speaker voices, Show the
   words; exam mode unaffected (it's a screen, not a question).
3. Voice helpers in Speech.tsx: voices by accent, remembered choice (per-viewer convenience).
4. Content checks: text length by stage, every listen passage has questions after it.
5. Two sample lessons (one reading, one listening), tested on a phone; then the rest of Units 21–22.
6. The Read and listen library.

## Size

About 19 lessons (456 practice questions), two small UI pieces, and the library seeded with about 10 articles.
Roughly two to three weekly releases.

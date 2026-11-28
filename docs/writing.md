# Design: the writing track and the free writing checker

Status: designed 2026-11-16. Built 2026-11-16: all five steps (checker with 65 rules, all tested; `#/check` page;
the `write` screen; Unit 23's 11 lessons with 264 practice questions; Unit 23 in the "English for work" route).
The checker treats each new line as a sentence end unless the next line starts in lower case (so CV lines and
bullets aren't one long sentence). Item 10 in docs/stages.md. Free, in the browser, no other people
(docs/vision.md).

## Aim

Learners so far write sentences. Real life asks for whole pieces: a leave application, a complaint, a CV, a summary
of a meeting, a short report, an argument. This track teaches those pieces and, more importantly, gives **feedback on
the learner's own writing for free**: a writing checker that runs on the device, with no AI and nothing uploaded. It
covers Stages 2–5 and leads into Phase D, English for every role in life (formal letters, proposals, writing for the public).

## Unit 23 · Writing for real life (about 11 lessons)

- **23.1 Building blocks:** (1) a clear paragraph (topic sentence, support, a closing line); (2) linking paragraphs
  (signposts from Units 17–18 in writing); (3) proofreading your own writing (a checklist, reading aloud, the checker).
- **23.2 Everyday writing tasks:** (4) leave applications and requests to a manager; (5) a complaint email (what's
  wrong, what you want, by when; links 15.2 and 12.1); (6) a short written self-introduction and bio; (7) a CV
  (sections, action verbs, what to leave out); (8) a cover letter.
- **23.3 Writing to inform and persuade:** (9) summarising a long message or meeting (minutes, action points);
  (10) a short report (purpose, findings, recommendation); (11) a balanced argument (for, against, your view).

All model texts are original, with invented people and companies. Never copy textbook, exam or template wording.

## How a writing lesson works

1. **Notes:** what the piece is for, its parts, the phrases that do each job (short, as usual).
2. **A model:** the existing `read` screen, with the parts labelled (*Greeting*, *Purpose*, *Request*, *Close*).
3. **A frame:** the parts as slots to plan in (a few words each), so weak writers aren't facing a blank page.
4. **Write:** a new `write` screen: the task, a word target (e.g. 80–120 words), a text box with a live word count.
5. **Check:** the free writing checker (below) runs on the draft; then a **self-check list** for the task (*Did you
   give the dates? Did you say what you want?*), ticked by the learner.
6. **Compare and redraft:** the existing `Redraft` screen: first attempt, redraft, model side by side.
7. **Practice bank** as usual (24 short questions on the skill: fix, put in order, tap, sort, short answers).

Optional AI marking (Quill) still works where the owner has set a key, but nothing depends on it.

## The free writing checker

Code in `src/lib/checker.ts`; rules as data in `src/courses/english-usage/checker-rules.ts` (content, not UI). It runs
on the device in milliseconds. It never gives a score: it points at things worth looking at, explains why, and links
to the lesson that teaches the fix.

| Check | What it finds | Example |
|---|---|---|
| Length | words, sentences, paragraphs, against the task's target | *142 words (target 80–120)* |
| Long sentences | sentences over about 30 words | *This sentence has 41 words: split it?* |
| Capitals and stops | a sentence starting in lower case, a missing full stop, a lone *i* | *i will come* → *I will come* |
| Repeats | the same word twice in a row; a word used 4+ times | *very very*; *nice* × 5 |
| Weak words | nice, good, bad, very, things, stuff, a lot | upgrades from `words.ts` (Unit 15) |
| Habit errors | known slips from the lessons, each with the fix and its lesson | *Myself Anu* · *discuss about* · *cope up with* · *revert back* · *can't able to* · *since two days* · *explain me* · *today morning* · *according to me* · *despite of* · *Although … but* · *so therefore* · *would of* … |
| Tone for work | text-speak (u, pls, thx), ALL CAPS words, !!! | *pls send asap!!!* |
| Task parts | prompts from the task's self-check (dates present? a request present?) | *No date found: did you give the leave dates?* |
| Copying | phrases lifted from the model or source (existing `liftedPhrases`) | for summaries and own-words tasks |

**Feedback layout:** three groups: **Fix these** (habit errors, capitals, text-speak), **Worth a look** (long
sentences, repeats, weak words, length), **Done well** (e.g. *clear greeting*, *right length*, *no habit errors
found*). Each item shows the words from the draft, why, a suggestion, and a link to the lesson.

**Honest limits, shown on screen:** the checker catches common slips; it doesn't understand meaning, so it can't say
whether the argument is good or the facts are right. That's what the self-check list and the model are for.

**Reliability:** every rule carries an example that must trigger it and a corrected version that must not.
`npm run check` runs them all, so a new rule can't silently break or flag correct English.

## A writing checker page for everyday use

`#/check`: paste or type anything (an email you're about to send, a message, a CV line) and get the same feedback.
Nothing is saved or sent. Linked from the home page and the footer. This is useful on day one, even before the
lessons, and gives learners a reason to come back daily.

## Later uses of the same checker

- **The speaking coach** (Unit 20): the browser's speech recognition turns speech into text; the checker runs on it,
  plus speaking speed and filler words.
- **Phase D** (English for every role in life): extra rules and ideas-check kinds for casual messages, formal letters, proposals and public writing (attribution, loaded words from 21.3).

## What to build, in order

1. `checker.ts` and `checker-rules.ts`, with each rule's examples checked by `npm run check`.
2. The `#/check` page.
3. The `write` screen type (task, word target, live count) feeding the checker, the self-check list and `Redraft`.
4. Lessons 23.1, then 23.2, then 23.3, with practice banks.
5. Add Unit 23 to the "English for work" route.

## Size

About 11 lessons (264 practice questions), one checker with roughly 60–80 rules to start, two new screens and the
`#/check` page. Roughly two weekly releases.

**Signed messages (2026-11-17).** The end-stop rule ("the last sentence has no full stop") skips a casual message that
ends with a name on its own line ("Sorry again,\nMeera"), as it already did for work writing.

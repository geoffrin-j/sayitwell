# Feedback on ideas

Built 2026-11-17 (docs/vision.md, next step 8). The writing checker and the speaking coach catch language slips;
this adds free feedback on **ideas and structure**: is there a clear point, reasons, an example, the other side, an
ending? All in the browser, no AI, nothing sent.

## Three parts

1. **Ideas and structure checks** (`src/lib/ideas.ts`, content in `src/courses/english-usage/idea-checks.ts`). Five
   kinds of piece: opinion or argument, story, request or complaint, report or summary, talk. Each kind lists what it
   usually needs, found by simple word patterns (*because*, *however*, *For example*, *On balance*), position ("early"
   is the first 30% of the words, "end" the last 30%), specific details (numbers, dates, names) and paragraphs (in
   pieces of 90+ words). Patterns work on speech-recognition text too (no commas or capitals needed). Shown as
   `IdeaReport` (components/Ideas.tsx): ticks for what's there, a question, phrases to try and a lesson link for
   what's missing. Honest limit on screen: it finds the signs of each part; it can't judge whether ideas are good
   or true.
2. **Better ideas page** (`#/ideas`; content `src/courses/english-usage/better-ideas.ts`): 9 tasks, three per level
   (opinion, story, request at Starting and Building; report, talk, opinion piece at Professional). Each shows a
   basic, a good and a strong answer one at a time, with notes on what's weak, better and strong. All three are
   correct English: only the ideas change. Then the learner writes (or, for the talk, speaks with the coach), gets the
   checker and the ideas checks, compares with the strong version, and rates their own work.
3. **Self-rating rubric** (`RUBRIC` in idea-checks.ts): main point, reasons, details, the reader, order and ending;
   each with basic, good and strong descriptions. Saved in `Progress.ideas`; the page suggests the weakest
   criterion to work on next.

## Where the checks appear

- Writing checker page (`#/check`): "What is it?" choice.
- Lesson write and talk screens with `ideas` set: Unit 23 balanced argument (opinion), short report (report), leave
  requests, complaint email, cover letter (request), 24.4 raising a problem (request), 25 your seminar (talk, both
  the script and the rehearsal).
- Better ideas tasks. Drafts are saved as `ideas-<task id>` and appear in My work.

## Checks (`npm run check`)

- Every lesson model with `ideas` passes every ideas check.
- Better ideas: every version passes the checker (no "fix" findings); the strong version passes every ideas check and
  fits the target; checks passed rise from basic to good to strong.
- Quick pattern tests (two signposted reasons; "since 3 May" is not a reason; a map of the talk in speech text).

## Later

- More tasks each release, especially news-style pieces as a bridge to Phase D.
- Ideas kinds for Phase D: news story (lead, who/what/when/where, attribution, quotes), interview write-up.

**Talks skip the paragraphs check (2026-11-17).** Speech has no paragraphs, so `checkIdeas(text, kind, spoken)` skips
it for talks heard by the coach (`IdeaReport spoken` in Coach.tsx) and for talk models in `npm run check`.

# Say It Well

(Named Say It Well on 18 November 2026, before launch; the working name was Real-World English. The site's name lives
only in `src/content/site.ts`.)

Free, practical English for everyday life and work: grammar, punctuation, pronunciation, emails, calls and interviews.
74 short lessons in 15 units, 1,776 practice questions, a test per chapter and a timed test per unit. No sign-up:
progress is saved in the learner's browser.

React + TypeScript + Vite, with a few Netlify Functions for the optional AI features (answer checking, hints,
"Explain it another way").

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # outputs to dist/
```

## Deploy on Netlify (any account)

1. Put this folder in its own Git repository and connect it in Netlify (**Add new site → Import an existing project**),
   or run `npx netlify-cli deploy --prod` from this folder after `npx netlify-cli login`.
   `netlify.toml` already sets the build command (`npm run build`) and the publish folder (`dist`).
2. Optional, for the AI features: in **Site configuration → Environment variables**, add `LLM_PROVIDER` = `gemini`,
   `LLM_MODEL` (e.g. a Gemini Flash-Lite model) and `LLM_API_KEY` (secret). Without them the site still works: answers
   fall back to a tick-the-points checklist and built-in hints.
3. Before launch, fill in the remaining [bracketed] placeholders in `src/content/site.ts` (reply time, policy date).
4. Optional visit counts: create a free site at goatcounter.com and put its code in `site.goatcounter`.

The live site is https://sayitwell.in (the address is `site.url` in `src/content/site.ts`). Link previews need the full address at build time: Netlify
supplies it on Git/CLI deploys; for a drag-and-drop upload, build with
`npm run build` (it falls back to `site.url`) and upload the `dist` folder.
Redraw the icons and preview image with `node scripts/make-images.mjs`; check content with `npm run check`.

Don't drag `dist` into Netlify: that uploads only the static files, so the AI functions would be missing.

## Project layout

```
src/
  courses/registry.ts                 The course and its settings (tests, learning paths)
  courses/english-usage/
    catalog.ts                        Units and chapters: add new lessons here
    lesson.ts                         usageLesson(): builds a lesson from notes + workshop data
    chapters/<chapter>/<lesson>.ts    One file per lesson, with its practice bank
  components/                         Pages, lesson player, questions, tests, speech
  content/site.ts                     Site name, contact details, policy values
  lib/                                Progress storage, marking, routing
netlify/functions/                    AI answer checking, hints, re-explanations
scripts/manifest.mjs                  Builds the chapter list (run by npm run build)
scripts/practice/                     Practice-bank builders (Python)
docs/course.md                        What's built and how to add more
```

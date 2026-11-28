# Checking the course with real people

Rewritten 2026-11-16 for the current site: one path for everyone (Units 0–26, strict locks), the Today plan, the
speaking coach and the library. Two checks: a teacher reviews a sample of lessons, and 3–5 learners use the site for
a month. Both are free; both use the live site, so run them after a weekly release.

Testers get a one-page guide in simple English: `docs/pilot-tester-guide.html` (also published as a private page the
owner can share by link). This file is for the owner.

---

## 1. Teacher review (about 2 hours)

**Who:** an English teacher or trainer, ideally one who teaches adults or Malayalam-medium learners.

**Open all lessons first.** The path is locked, so on the teacher's device go to `#/reviewer` (type it after the
site address) and tap "Open all lessons on this device". It affects only that device. Learners never see this page.

| Unit | Lesson | Why this one |
|---|---|---|
| 0 | Word order: I eat rice | The first lesson every learner meets |
| 14 | Cousin brother, tension, hotel: words with a different meaning | Indian English handled respectfully? |
| 7 | Sounds: v and w | Pronunciation advice and the Listen buttons |
| 19 | Job interviews: tell me about yourself | Workplace phrases sound natural? |
| 23 | A complaint email that gets results | The write screen and the checker |
| 25 | Answering questions | The speaking coach with a question read aloud |

**Ask them to note, for each lesson:**
1. Anything wrong: grammar, spelling (British), meaning, or an answer marked wrong that should be right.
2. Anything that sounds unnatural or old-fashioned.
3. Anything too hard to understand for a learner with weak English.
4. Anything that could offend or talk down to Indian English speakers.

**How they report:** the "Report a mistake" link on each lesson (it opens an email with the lesson name filled in),
or one message with notes per lesson. Paste the notes to Claude to fix in the next release.

---

## 2. Learner pilot (four weeks)

**Who:** 3–5 people from the target group: adults or older teens who studied in a Malayalam-medium (or other
local-language) school and find English hard. A mix helps: someone very new to English, someone who reads well but
is shy to speak, someone working who needs English at work. Family, neighbours, a local library's reading circle or
college students are all fine. No payment, no forms.

**Before you start**
- Send each tester the site link and the tester guide.
- Ask them to use **Chrome** on their phone (speaking practice needs it) and to **create a free account** if accounts
  are switched on, so their progress isn't lost. If not, show them where the backup is.
- Agree on a way to send notes: a WhatsApp message to you once a week is enough.

**Week 1, day 1: sit with them (30 minutes).** They open the site on their own phone and start the first lesson. Watch;
don't help unless they're stuck for more than a minute. Note where they hesitate.

What to watch on day 1:
- Do they read the notes, or skip them? Do they understand the English in them?
- Can they type answers on a phone keyboard?
- Do the Listen buttons play? Does "Say it" hear them? Does the speaking coach show what it heard?
- Do they find "Today's plan" and the next lesson by themselves?

**Weeks 1–4: on their own.** The Today plan every day (about 20 minutes), or at least five days a week. Nothing else
is needed from them; the path decides what comes next.

**End of week 1 (10-minute chat).**
1. Did you open the site every day? If not, what stopped you?
2. Was anything confusing: a button, a page, a word in the explanations?
3. Did the speaking practice work on your phone?

**End of week 4 (15-minute chat).** Ask in Malayalam if easier; note answers in English.
1. Which lesson or step helped you most? Which was too hard, too easy or boring?
2. Were there English words in the explanations you didn't understand? Which?
3. Did you use any new word or phrase outside the site? When?
4. How do you feel about speaking English now, compared with four weeks ago? (1 = much worse, 5 = much better)
5. What did you want to practise that the site didn't have?
6. Would you keep using it? Would you tell a friend about it?

**What to write down for each tester** (a few lines each, then paste to Claude):
- How far they got on the path (the home page shows "x of 179 lessons done") and their streak.
- Where they stopped or slowed down (which lesson or step), and why, in their words.
- Anything that didn't work on their phone (model and browser if possible).
- Their answers to the questions above.

**What the answers decide**
- Lessons where people stop or slow down → simplify, split or reorder them.
- Words they didn't understand in explanations → simpler notes and more examples.
- Whether the speaking coach works on real phones → fixes, or clearer advice on which browser to use.
- What they wanted that wasn't there → the next items on the plan (docs/vision.md).

Paste the notes to Claude; it will turn them into fixes for the next release and update the plan.

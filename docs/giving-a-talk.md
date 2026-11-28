# Plan: Unit 20 · Giving a talk (and the lessons it needs elsewhere)

Renumbered 2026-11-15 (see docs/stages.md for the build order): Unit 16 Everyday words and phrases, Unit 17
Longer sentences and stories, Unit 18 Linking and structure (the grammar additions below), Unit 19 Phrases and
idioms. "Talking around a missing word" moves to 17.3. A group-discussion chapter joins this unit.

Status: planned 2026-11-13. Built 2026-11-16 as Unit 20 (7 chapters, 19 lessons): 20.1–20.6 follow the plan below
(16.x headings here = 20.x), with "Build your seminar" as lesson 20.6.2 (script with the writing checker, then a
timed, recorded rehearsal with the speaking coach), plus 20.7 Group discussions (3 lessons). The Unit 11 and grammar
additions below were built earlier as 11.3–11.4 and Unit 18. The speaking coach is the `talk` screen
(components/Coach.tsx, src/lib/coach.ts); "role-plays" are `ask` lines read aloud by browser voices before the
learner answers.

Aim: a learner from a Malayalam-medium (or any local-language) school, with very weak spoken English, can prepare and
give a 3–5 minute seminar or presentation, answer questions, and recover when stuck.

Approach: a weak speaker can't build a talk from grammar rules, so each lesson teaches **ready-made phrases learnt by
heart** with slots to fill ("I'm going to talk about ___"), practised aloud with the existing speak screen (Listen,
Slowly, Say it). Explanations stay in English (course rule), short and with many examples.

Existing lessons this builds on (link, don't repeat): Unit 0 basics, Unit 6 tenses, 11.1–11.2 pronunciation (v/w, th,
vowel pairs, -ed endings, word stress), 12.2 calls and meetings (opinions, agreeing, interrupting), 12.2 interviews
("tell me about yourself"), Unit 14 numbers aloud, Unit 15 Say it better (docs/say-it-better.md).

Size: Unit 20 has 6 chapters, 15 lessons and a final task; Unit 11 gets 6 new lessons; grammar gets 6 new lessons.
27 lessons in all, about 650 practice questions.

---

## Unit 20 · Giving a talk

### 16.1 Before the talk
1. **Shaping a talk.** One main message; the shape opening → 3 points → summary; choosing what to leave out; a
   3-minute talk is about 350–400 words; turning a topic ("Plastic waste in Kerala") into a title and three points.
2. **Writing for speaking.** Short sentences (one idea each); contractions (it's, we'll); "you" and "we"; questions to
   the audience; turning a written paragraph (from a book or website) into spoken sentences in your own words, instead
   of reading or memorising someone else's text; avoiding long Latin-heavy words you can't say easily.
3. **Slides and cue cards.** Slide titles as short statements; bullets as short parallel phrases (link 10.2); one idea
   per slide; numbers and units on slides; naming sources ("Source: Kerala State Pollution Control Board, 2024");
   cue cards with key words, not full sentences; marking pauses and stressed words on the card.

### 16.2 Opening and moving through the talk
4. **Opening.** Greeting (Good morning, everyone / Respected teachers and dear friends, for formal Indian settings);
   name and topic; why it matters; outline (I'll cover three things…); timing and questions (I'll take questions at the
   end). Hooks: a question, a surprising fact, a short story. Avoid: "Myself Anu" (→ I'm Anu, link 12.2 interviews),
   "I am going to explain about" (→ explain / talk about), long apologies for your English.
5. **Signposting.** First / To begin with; Next / Moving on to; Turning to; As I mentioned earlier; Let me give an
   example; That brings me to; Let's go back to; In short / To sum up. Contrast and addition: however, on the other
   hand, also, in addition, as well as.
6. **Talking about slides.** As you can see…; This slide shows…; Let's look at…; On the left / right; at the top /
   bottom; Here we have…; I'd like to draw your attention to…; Don't read the slide aloud; say what it means.

### 16.3 What the talk says
7. **Describing charts and numbers.** Chart types (bar chart, pie chart, line graph, table); rise / fall verbs and
   adverbs (rose sharply, fell slightly, remained stable; link 15 lesson 9); prepositions (from 20% to 35%, by 15
   percentage points, at its peak, in 2023); approximations (about, nearly, just over, roughly a third); per cent vs
   percentage vs percentage points; saying numbers aloud (link Unit 14).
8. **Explaining how and why.** Process language with the passive (The waste is collected, then sorted…); sequence
   words (first, then, after that, finally, once…); cause and effect (because, because of, due to, as a result, so,
   this leads to, this means that).
9. **Comparing, examples and sources.** Comparatives and superlatives (higher than, the most common, twice as much
   as); whereas, while, similar to, unlike; for example, for instance, such as; According to…, X found that…,
   Research shows…, A 2024 report says…; saying where a fact comes from without copying the source's sentences.

### 16.4 Ending and questions
10. **Closing.** Signal the end (To wrap up…); summarise the three points; the one thing to remember; thank the
    audience (Thank you for listening, not "That's all" or "Thank you for your patience"); invite questions.
11. **Answering questions.** Asking for a repeat (Sorry, could you say that again?); checking (So you're asking
    whether…?); buying time (That's a good question. Let me think…); answering short, then an example; saying you don't
    know politely (I'm not sure, but I'll find out / I don't have that figure with me); checking the answer worked
    (Does that answer your question?); asking good questions when you're in the audience.
12. **When things go wrong.** Lost your place (Let me just check my notes); forgotten a word (describe it: It's the
    thing that…, link 15.4); a mistake (Sorry, I mean…; let me put it another way); technical failure (While that
    loads…); running out of time (I'll skip ahead to the main point); nerves (pause, breathe, slow down).

### 16.5 Voice and delivery
13. **Pace, pauses and stress.** Speaking in chunks with a pause between ideas; stressing the key word in each chunk;
    slowing down for numbers and names; volume for a room; reading a marked-up script aloud (/ for a pause, CAPITALS for
    stress); speaking speed check (about 120–150 words a minute) from speech recognition.
14. **Confidence and body language.** Eye contact (look at three areas of the room); posture and hands; not reading
    from the slide; a rehearsal plan (alone → recorded → for one friend → timed); short language for nerves before the
    talk.

### 16.6 Talks on Indian formal occasions
15. **Welcome address, introducing a speaker, vote of thanks.** Common in colleges, offices and functions. Opening
    phrases (On behalf of…, it is my privilege to welcome…); introducing a chief guest briefly (name, role, one
    achievement); handing over to a teammate in a group seminar (I'll now hand over to Rahul, who will talk about…);
    vote of thanks (thanking in order: guest, head, organisers, audience) without long lists of "respected" and
    "esteemed"; keeping it under two minutes.

### Final task: Build your seminar (no marks)
- A worked model talk (about 3 minutes) with signposts, chart language and the closing highlighted; Listen to it whole
  or line by line.
- A template that builds the learner's own script: topic, three points, a chart sentence, an example, the closing.
- Rehearsal: the script line by line with Say it (shows what the recogniser heard; never marked), a timer, the speed
  check, and record-and-compare (shared with Unit 15's "Speak it").
- Cue-card view of the script for the real talk, printable.
- Later, with the owner's go-ahead (costs money): Quill AI feedback on the script (clarity, signposts, sentence
  length).

---

## Unit 11 additions: speaking habits from Malayalam and other Indian languages

New chapter 11.3 "Clear speech habits". Explained in English as habits shared by many speakers (Malayalam examples
among others), never as faults of one group.

1. **Extra vowels.** An added vowel after final consonants (book-u, bus-u) and inside or before consonant groups
   (school, street, spring, sport, desk); listen-and-repeat with minimal contrasts.
2. **Added y and w sounds.** A y-sound before front vowels (yevery, yegg, yend for every, egg, end) and a w-sound before
   back vowels (wonly, wopen for only, open).
3. **Doubled letters and long consonants.** English double letters are said as one short sound (little, apple,
   coffee, letter, account), unlike long consonants in Malayalam.
4. **Sound swaps.** z said as j or s (zero, zoo, busy, easy); f and p (fan / pan, coffee); sh and s (sheet / seat);
   hard (retroflex) t and d softened towards the English tongue position.
5. **Weak forms and the schwa.** Unstressed a, the, to, of, and, for, can said with the short schwa (a cup of tea =
   ə CUP ə TEA); why this helps listeners follow fast speech too.
6. **Sentence stress and intonation.** Stressing the important word (I SAID Monday / I said MONday); falling tone to end
   a point; rising tone for yes-no questions; list intonation (rising, rising, falling); avoiding the rising end on
   every sentence, which sounds unsure. (Word-level stress stays in 11.2.)

## Grammar additions

New chapters (in Units 6 and 10, or a new grammar chapter; decide when building):
1. **The passive.** Present and past (is made, was built), when to use it (process, results, unknown doer), by + doer
   only when it matters; common slip: "The meeting was happened" (happen has no passive).
2. **Comparatives and superlatives.** -er / more, -est / most; irregulars (better, worse, further); "more better" and
   "most best"; as … as; twice as … as; the + superlative + in / of.
3. **Contrast linkers.** but, although, though, however, whereas, despite / in spite of + noun or -ing; "Although …,
   but …" (one linker only, a common Indian-English pattern); punctuation of however (link 9.1).
4. **If sentences.** Real (If we act now, we will…) and imagined (If we had more time, we would…); "If it will rain"
   (→ If it rains).
5. **Reporting what others said.** Reported statements and the tense shift (She said that she was…); said vs told
   (link 1.1); reporting verbs with patterns (link Unit 15 lesson 10); reporting research (The study found that…).
6. **Verb + -ing or to.** enjoy / avoid / suggest / finish + -ing; want / decide / plan / hope + to; stop / remember /
   try with both and a change of meaning; "I am looking forward to meet you" (→ meeting).

---

## Route and decisions

- Route: a new "Prepare for a seminar" card (Units 0 → 6 → 11 → 14 → 15 → 16), or fold it into "English for work"
  to keep three starting points. Owner to decide.
- Open decisions for the owner:
  1. Malayalam help: course rule is no local-language explanations; option of short Malayalam glosses for key terms
     only, or stay English-only.
  2. Record-and-compare in the browser (free, nothing uploaded): yes / no.
  3. Quill AI feedback on scripts and sentence upgrades: costs money per use, needs the owner's go-ahead.
- Build order: superseded by docs/stages.md (2026-11-15). Originally: Unit 15 → 11.3 → grammar → this unit → final
  task and route.

---

**Owner's decisions, 2026-11-15 (replace the open decisions above):** no Malayalam; no spending (no paid AI feedback,
no paid recordings); no other people. Build Unit 20 with free in-browser tools: the speaking coach (browser speech
recognition, speed and filler checks), record-and-compare, scripted role-plays and the writing checker
(docs/vision.md).

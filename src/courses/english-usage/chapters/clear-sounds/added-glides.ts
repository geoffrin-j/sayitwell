import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well pronunciation: no added y- or w- sounds before vowels (every, not yevery; only, not wonly).

export const addedGlides: Topic = {
  id: "added-glides",
  ...usageLesson("added-glides", {
    title: "No added y or w: every, not yevery; only, not wonly",
    summary: "Starting vowel words cleanly: no y-sound before e and i (every, egg, end, eight, not yevery, yegg) and no w-sound before o (only, open, old, not wonly, wopen), a habit shared by speakers of several south Indian languages; why it matters (east and yeast, ear and year are different words); and how to start with an open mouth and the vowel straight away, with listen-and-repeat practice.",
    workshop: "Listen and choose the word you hear, then practise the vowel starts.",
    notes: [
      {
        heading: "The habit",
        text: "In some Indian languages, words that start with a vowel get a small **y** or **w** in front. In English this changes how the word sounds, and sometimes the word itself:\n- *every* → *yevery*; *egg* → *yegg*; *end* → *yend*\n- *only* → *wonly*; *open* → *wopen*; *old* → *wold*\n- **east** and **yeast**, **ear** and **year**, are different words.",
      },
      {
        heading: "Start with the vowel",
        text: "Open your mouth into the vowel shape **before** any sound comes out, then start the voice:\n- For **e** words (every, egg, end): mouth half open, lips relaxed; no *y* glide.\n- For **o** words (only, open, old): lips round **as** you start, not before; no *w*.\nA tiny catch in the throat before the vowel is fine: that's how many English speakers start a vowel.",
      },
      {
        heading: "Pairs that change meaning",
        text: "- **east / yeast** · **ear / year**\n- **oh / woe** · **ooze / woos**\nWords like *one* (*wun*) and *year* really do start with w and y: that's their spelling and sound, not a habit.",
      },
      {
        heading: "Where it shows most",
        tone: "tip",
        text: "Short, common words at the start of a sentence: **Every** day… · **Only** one… · **Eight** people… · **Open** the door. Slow down on these until the clean start feels natural.",
      },
      { heading: "Common mistakes", tone: "mistake", text: "- *yevery*, *yegg*, *yend* → **every**, **egg**, **end**\n- *yeight* → **eight**\n- *wonly*, *wopen*, *wold* → **only**, **open**, **old**\n- *year* for **ear** (*my year hurts*) → **my ear hurts**" },
    ],
    sheet: {
      definitions: [
        { term: "e words", meaning: "every, egg, end, eight: no y in front." },
        { term: "o words", meaning: "only, open, old: no w in front." },
        { term: "Real pairs", meaning: "east / yeast, ear / year." },
      ],
      points: ["Mouth in the vowel shape first, then voice.", "Slow down on Every, Only, Eight, Open.", "one and year really do start with w and y."],
      mistakes: ["yevery", "yeight", "wonly", "wopen"],
      tip: "Say ear and year one after the other until they sound clearly different.",
    },
    choose: [
      { name: "ear", question: "Listen. Which word do you hear?", say: "ear", right: ["ear", "Yes: no y at the start."], wrong: [["year", "*year* starts with a y sound."], ["here", "That starts with h."], ["near", "That starts with n."]] },
      { name: "east", question: "Listen. Which word do you hear?", say: "east", right: ["east", "Yes: a clean vowel start."], wrong: [["yeast", "*yeast* starts with y."], ["beast", "That starts with b."], ["feast", "That starts with f."]] },
      { name: "only", question: "Which is the right way to start *only*?", right: ["with the o sound straight away", "Yes."], wrong: [["with a w: wonly", "No *w* before *o*."], ["with a y: yonly", "No glide."], ["with an h: honly", "No *h*."]] },
    ],
    speak: {
      prompt: "Listen, then say each line. Open into the vowel first, then start your voice.",
      lines: ["every, egg, end, eight", "only, open, old", "ear, year; east, yeast", "Every evening, I eat eggs.", "Only open the old envelope."],
    },
    teach: {
      prompt: "Teach it: how do you avoid adding y or w before a vowel?",
      model: "Some Indian languages add a y before e sounds and a w before o sounds, so every becomes yevery and only becomes wonly. In English that changes the sound, and sometimes the word: ear and year, east and yeast are different. Put your mouth into the vowel shape first, then start your voice, with no glide. Slow down on common starters like every, only, eight and open. Words like one and year really do start with w and y.",
    },
    exam: {
      sort: { question: "Starts with a vowel sound, or with y / w?", columns: ["vowel sound", "y or w sound"], rows: [["every", 0], ["year", 1], ["only", 0], ["one", 1]], why: "*one* = wun; *year* starts with y." },
      tap: { question: "Tap the word that starts with a real y sound.", text: "My [year] in Pune was the best of my life.", why: "*year* starts with y; *ear* doesn't." },
      fix: { question: "This learner writes the way they speak. Type the correct word: *wonly*", answers: ["only"], why: "*only*: no *w*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "added-glides.p-year",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Listen. Which word do you hear?",
      "options": [
        {
          "text": "year",
          "correct": true,
          "feedback": "Yes: a y sound."
        },
        {
          "text": "here",
          "feedback": "That starts with h."
        },
        {
          "text": "ear",
          "feedback": "*ear* has no y."
        },
        {
          "text": "near",
          "feedback": "That starts with n."
        }
      ],
      "say": "year"
    },
    {
      "id": "added-glides.p-ear2",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Listen. Which word do you hear?",
      "options": [
        {
          "text": "air",
          "feedback": "A different vowel."
        },
        {
          "text": "year",
          "feedback": "*year* starts with y."
        },
        {
          "text": "hear",
          "feedback": "That starts with h."
        },
        {
          "text": "ear",
          "correct": true,
          "feedback": "Yes: no y."
        }
      ],
      "say": "ear"
    },
    {
      "id": "added-glides.p-yeast",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Listen. Which word do you hear?",
      "options": [
        {
          "text": "yeast",
          "correct": true,
          "feedback": "Yes: y."
        },
        {
          "text": "least",
          "feedback": "That starts with l."
        },
        {
          "text": "east",
          "feedback": "*east* has no y."
        },
        {
          "text": "feast",
          "feedback": "That starts with f."
        }
      ],
      "say": "yeast"
    },
    {
      "id": "added-glides.p-open",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is the right way to start *open*?",
      "options": [
        {
          "text": "with a w: wopen",
          "feedback": "No *w*."
        },
        {
          "text": "with the o sound straight away",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "with an h: hopen",
          "feedback": "No *h*."
        },
        {
          "text": "with a y: yopen",
          "feedback": "No *y*."
        }
      ]
    },
    {
      "id": "added-glides.p-one",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which word really does start with a w sound?",
      "options": [
        {
          "text": "open",
          "feedback": "No w."
        },
        {
          "text": "one",
          "correct": true,
          "feedback": "Yes: *one* = wun."
        },
        {
          "text": "only",
          "feedback": "No w."
        },
        {
          "text": "old",
          "feedback": "No w."
        }
      ]
    },
    {
      "id": "added-glides.p-every",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is the right way to say *every*?",
      "options": [
        {
          "text": "starting with a y: yevery",
          "feedback": "No *y*."
        },
        {
          "text": "starting with a w: wevery",
          "feedback": "No *w*."
        },
        {
          "text": "starting with the e sound",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "starting with an h: hevery",
          "feedback": "No *h*."
        }
      ]
    },
    {
      "id": "added-glides.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word a learner might start with a y.",
      "text": "I wake up at [eight].",
      "explanation": "Not *yeight*.",
      "form": "tap"
    },
    {
      "id": "added-glides.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word a learner might start with a w.",
      "text": "Please [open] the window.",
      "explanation": "Not *wopen*.",
      "form": "tap"
    },
    {
      "id": "added-glides.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that really starts with a y sound.",
      "text": "Next [year] I'll go to Europe.",
      "explanation": "*year*: a real y.",
      "form": "tap"
    },
    {
      "id": "added-glides.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that really starts with a w sound.",
      "text": "I have [one] brother.",
      "explanation": "*one* = wun.",
      "form": "tap"
    },
    {
      "id": "added-glides.p-tap-d1",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two words a learner might start with a y.",
      "text": "[Every] [evening] I walk.",
      "explanation": "No *y*.",
      "form": "tap"
    },
    {
      "id": "added-glides.p-tap-d2",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two words a learner might start with a w.",
      "text": "The [old] shop is [only] open on Sunday.",
      "explanation": "No *w*.",
      "form": "tap"
    },
    {
      "id": "added-glides.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Vowel start or y / w start?",
      "columns": [
        "vowel",
        "y or w"
      ],
      "rows": [
        {
          "label": "egg",
          "answer": [
            0
          ]
        },
        {
          "label": "yes",
          "answer": [
            1
          ]
        },
        {
          "label": "old",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "egg, old start with vowels.",
      "form": "table"
    },
    {
      "id": "added-glides.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Vowel start or y / w start?",
      "columns": [
        "vowel",
        "y or w"
      ],
      "rows": [
        {
          "label": "ear",
          "answer": [
            0
          ]
        },
        {
          "label": "year",
          "answer": [
            1
          ]
        },
        {
          "label": "east",
          "answer": [
            0
          ]
        },
        {
          "label": "one",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "year, one start with y / w.",
      "form": "table"
    },
    {
      "id": "added-glides.p-sort-d",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Same word or different words?",
      "columns": [
        "different words",
        "same word"
      ],
      "rows": [
        {
          "label": "ear / year",
          "answer": [
            0
          ]
        },
        {
          "label": "east / yeast",
          "answer": [
            0
          ]
        },
        {
          "label": "open / wopen (a habit)",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "ear/year and east/yeast are different words.",
      "form": "table"
    },
    {
      "id": "added-glides.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "This learner writes the way they speak. Type the correct word: *yevery*",
      "fields": [
        {
          "answers": [
            "every"
          ],
          "format": "text"
        }
      ],
      "explanation": "*every*.",
      "form": "fix"
    },
    {
      "id": "added-glides.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "This learner writes the way they speak. Type the correct word: *wonly*",
      "fields": [
        {
          "answers": [
            "only"
          ],
          "format": "text"
        }
      ],
      "explanation": "*only*.",
      "form": "fix"
    },
    {
      "id": "added-glides.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "This learner writes the way they speak. Type the correct word: *yeight*",
      "fields": [
        {
          "answers": [
            "eight"
          ],
          "format": "text"
        }
      ],
      "explanation": "*eight*.",
      "form": "fix"
    },
    {
      "id": "added-glides.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "This learner writes the way they speak. Type the correct word: *wopen*",
      "fields": [
        {
          "answers": [
            "open"
          ],
          "format": "text"
        }
      ],
      "explanation": "*open*.",
      "form": "fix"
    },
    {
      "id": "added-glides.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "This learner writes the way they speak. Type the correct word: *yend*",
      "fields": [
        {
          "answers": [
            "end"
          ],
          "format": "text"
        }
      ],
      "explanation": "*end*.",
      "form": "fix"
    },
    {
      "id": "added-glides.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "This learner writes the way they speak. Type the correct word: *wold*",
      "fields": [
        {
          "answers": [
            "old"
          ],
          "format": "text"
        }
      ],
      "explanation": "*old*.",
      "form": "fix"
    },
    {
      "id": "added-glides.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What do some learners add before *every* and *only*? [2]",
      "modelAnswer": "A y sound before e words: yevery.\nA w sound before o words: wonly.",
      "form": "short"
    },
    {
      "id": "added-glides.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why does adding a y sometimes change the word? [2]",
      "modelAnswer": "Some words differ only by a y at the start.\nFor example, ear and year, or east and yeast.",
      "form": "short"
    },
    {
      "id": "added-glides.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "How do you start a vowel word cleanly? [3]",
      "modelAnswer": "Put your mouth into the vowel shape first.\nThen start your voice, with no y or w glide.\nSlow down on common words like every, only and eight.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

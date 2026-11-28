import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 17 (Say it better: everyday upgrades). Precise praise for work and ideas instead of "good job".

export const praiseWords: Topic = {
  id: "praise-words",
  ...usageLesson("praise-words", {
    title: "Praising work and ideas: better than “good job”",
    summary: "Praise that says what was good: clear, helpful, thorough, detailed, well-organised, well-researched, creative, impressive, excellent and (rarely) outstanding; phrases like That's a great point and You've explained it really clearly; praising the work, not just the person; and fixing slips like very good job, very much impressive and thanks for your hardwork.",
    notes: [
      {
        heading: "Why “good job” isn't enough",
        text: "*Good job!* is kind, but it doesn't say **what** was good. Precise praise helps people repeat it, and makes your praise believable:\n- *Good job on the report.* → **The report was really clear: the summary on page one saved me a lot of time.**\n- *Nice presentation.* → **Your presentation was well-organised, and the examples were excellent.**",
      },
      {
        heading: "Words for good work",
        text: "**Everyday** (safe anywhere):\n- **clear**: easy to understand\n- **helpful**: useful to the reader\n- **neat**: tidy and well laid out\n- **great** / **well done**: warm, general praise\n**Upgrade** (adds detail):\n- **thorough**: checks every part, misses nothing\n- **detailed**: has all the facts\n- **well-organised**: in a sensible order\n- **well-researched**: based on careful reading or checking\n- **creative**: with new, original ideas\n- **solid**: strong and reliable, without fuss\n- **impressive** / **excellent**: very good\n**Advanced** (for formal feedback and writing):\n- **outstanding**: the very best; keep it for rare work\n- **meticulous**: extremely careful\n- **insightful**: shows deep understanding\n- **persuasive**: convinces people",
      },
      {
        heading: "Praise phrases to learn",
        tone: "example",
        text: "- That's a great point.\n- You've explained it really clearly.\n- I like how you handled the client's question.\n- This is really well put together.\n- Thanks for all your hard work on this.\n- Well done on finishing early.",
      },
      {
        heading: "Praise the work, and keep big words special",
        tone: "tip",
        text: "- Name the thing: **the charts**, **the summary**, **your answer to the client**.\n- **Outstanding** for everything stops meaning anything. Most good work is **clear**, **thorough** or **excellent**.\n- Praise in writing can be short: **Thanks, this is really clear.** is better than three lines of *very very good*.",
      },
      {
        heading: "Does this sound natural?",
        tone: "example",
        text: "- *Your report is excellent; the charts make it easy to follow.* Natural.\n- *Your presentation was thorough and well-organised.* Natural.\n- *Your email was magnificent.* A bit much: say **clear** or **helpful**.\n- *The spreadsheet was breathtaking.* Odd: breathtaking is for views.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Very good job* → **Great job.** / **Well done.**\n- *Your work is very much impressive* → **Your work is really impressive.**\n- *Thanks for your hardwork* → **Thanks for all your hard work.** (two words, and no *a*: *a hard work* ✗)\n- *Good job for finishing early* → **Well done on finishing early.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "thorough", meaning: "Checks every part; misses nothing." },
        { term: "well-organised", meaning: "In a sensible order." },
        { term: "impressive / excellent", meaning: "Very good." },
        { term: "outstanding", meaning: "The very best: keep it for rare work." },
      ],
      points: ["Say what was good: the summary, the charts.", "Most good work is clear, thorough or excellent.", "Well done on…, thanks for all your hard work."],
      mistakes: ["very good job", "very much impressive", "a hardwork"],
      tip: "Word + thing: The summary was really clear.",
    },
    choose: [
      { name: "report", question: "A colleague's report has every figure checked and nothing missing. Best word?", right: ["thorough", "Yes: checks every part."], wrong: [["creative", "That's about new ideas."], ["breathtaking", "That's for views."], ["punctual", "That's about time."]] },
      { name: "specific", question: "Which praise is most useful to the person who did the work?", right: ["The summary was really clear; I understood it in a minute.", "Yes: it names what was good and why."], wrong: [["Good job.", "Kind, but says nothing about what was good."], ["Very very good.", "Says nothing specific."], ["Outstanding, outstanding!", "Big words without a reason."]] },
      { name: "hard", question: "Which is correct?", right: ["Thanks for all your hard work.", "Yes: *hard work* is two words and has no *a*."], wrong: [["Thanks for your hardwork.", "Two words: *hard work*."], ["Thanks for doing a hard work.", "*Hard work* has no *a*."], ["Thanks for your hard works.", "*Work* here has no plural."]] },
    ],
    speak: {
      prompt: "Listen, then say each line warmly, as if you mean it. Lean on the praise word: **great**, **clearly**, **thorough**.",
      lines: ["That's a great point.", "You've explained it really clearly.", "The report was thorough and well-organised.", "Thanks for all your hard work.", "Well done on finishing early."],
    },
    message: {
      prompt: "A manager's message to the team. Tap every sentence with a **mistake** or **vague praise**. There are 4.",
      segments: [
        ok("Hi team,", "Correct.", true),
        err(1, "Very good job on the launch.", "**Great job on the launch.** / **Well done on the launch.**"),
        ok("The checklist was thorough, and nothing was missed.", "Correct: specific praise."),
        err(2, "Priya's slides were very much impressive.", "**Priya's slides were really impressive.**"),
        err(3, "Arjun, thanks for your hardwork on the weekend.", "**Thanks for all your hard work at the weekend.**"),
        err(4, "Everything else was nice.", "Vague: name what was good: **The client demo was clear and well-organised.**"),
        ok("Let's keep this up next quarter.", "Correct.", true),
      ],
      ideas: ["Very good job → Great job / Well done", "very much impressive → really impressive", "your hardwork → all your hard work", "Everything else was nice → name what was good"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *Your presentation was very much impressive.*", answers: ["Your presentation was really impressive.", "Your presentation was very impressive.", "Your presentation was impressive.", "Your presentation was so impressive."], why: "*really* / *very*, without *much*." },
      { name: "fix2", question: "Correct the sentence and type it: *Thank you for your hardwork.*", answers: ["Thank you for your hard work.", "Thank you for all your hard work."], why: "*Hard work*: two words." },
    ],
    teach: {
      prompt: "Teach it: how do you praise someone's work better than “good job”?",
      model: "Say what was good, not just that it was good. Name the thing, like the summary or the charts, and use a precise word: clear, helpful, thorough, detailed, well-organised, creative or excellent. Keep outstanding for rare work, or it stops meaning anything. Useful phrases are That's a great point, You've explained it really clearly, and Thanks for all your hard work. Avoid very good job (say great job or well done) and very much impressive (say really impressive).",
    },
    exam: {
      sort: { question: "Which word fits?", columns: ["thorough", "creative", "well-organised"], rows: [["checked every figure", 0], ["full of new ideas", 1], ["in a sensible order", 2], ["missed nothing", 0]], why: "Thorough = nothing missed; creative = new ideas; well-organised = good order." },
      tap: { question: "Tap the word that should change.", text: "Your answer to the client was very [much] impressive.", why: "*really impressive* / *very impressive*." },
      fix: { question: "Correct the sentence and type it: *Very good job on the event.*", answers: ["Great job on the event.", "Well done on the event.", "Good job on the event.", "Excellent job on the event."], why: "*Great job* / *Well done*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "praise-words.p-clear",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Your colleague's instructions were easy to understand. Best word?",
      "options": [
        {
          "text": "tedious",
          "feedback": "That means long and boring."
        },
        {
          "text": "faulty",
          "feedback": "That's for machines."
        },
        {
          "text": "clear",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "overpriced",
          "feedback": "That's about cost."
        }
      ]
    },
    {
      "id": "praise-words.p-idea",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Your teammate suggested a new, original way to run the event. Her idea was:",
      "options": [
        {
          "text": "punctual",
          "feedback": "That's about time."
        },
        {
          "text": "thorough",
          "feedback": "That's about checking every part."
        },
        {
          "text": "creative",
          "correct": true,
          "feedback": "Yes: new and original."
        },
        {
          "text": "reserved",
          "feedback": "That's about a quiet person."
        }
      ]
    },
    {
      "id": "praise-words.p-order",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The slides moved from problem to cause to solution, in a sensible order. They were:",
      "options": [
        {
          "text": "well-organised",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "well-done",
          "feedback": "Not used about order."
        },
        {
          "text": "well-off",
          "feedback": "That means rich."
        },
        {
          "text": "well-kept",
          "feedback": "That's for places."
        }
      ]
    },
    {
      "id": "praise-words.p-useful",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which praise is most useful to the person?",
      "options": [
        {
          "text": "The charts made the trend easy to see.",
          "correct": true,
          "feedback": "Yes: it names what worked."
        },
        {
          "text": "Nice, nice.",
          "feedback": "Says nothing specific."
        },
        {
          "text": "Very very good.",
          "feedback": "Says nothing specific."
        },
        {
          "text": "Outstanding work as always!",
          "feedback": "Big word, no reason."
        }
      ]
    },
    {
      "id": "praise-words.p-natural",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Does this sound natural? *Your email was magnificent.*",
      "options": [
        {
          "text": "Natural, but only from a manager.",
          "feedback": "It's a bit much from anyone."
        },
        {
          "text": "A bit much: *Your email was really clear* is more natural.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Natural: magnificent is the usual word for emails.",
          "feedback": "It's too grand for an email."
        },
        {
          "text": "Odd: emails can't be praised.",
          "feedback": "They can: clear, helpful."
        }
      ]
    },
    {
      "id": "praise-words.p-rare",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "When is *outstanding* the right word?",
      "options": [
        {
          "text": "Only for sports.",
          "feedback": "It's used for work too."
        },
        {
          "text": "For every piece of work, to be kind.",
          "feedback": "Then it stops meaning anything."
        },
        {
          "text": "For truly exceptional work, used rarely.",
          "correct": true,
          "feedback": "Yes: keep it special."
        },
        {
          "text": "For work that is late.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "praise-words.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the extra word.",
      "text": "Your slides were very [much] impressive.",
      "explanation": "*really impressive*.",
      "form": "tap"
    },
    {
      "id": "praise-words.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that should be two words.",
      "text": "Thanks for all your [hardwork].",
      "explanation": "*hard work*.",
      "form": "tap"
    },
    {
      "id": "praise-words.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that doesn't fit.",
      "text": "The budget sheet was [breathtaking].",
      "explanation": "Breathtaking is for views: *clear*, *thorough*.",
      "form": "tap"
    },
    {
      "id": "praise-words.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the extra word.",
      "text": "Thanks for doing [a] hard work on the launch.",
      "explanation": "*hard work* has no *a*.",
      "form": "tap"
    },
    {
      "id": "praise-words.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "Well done [for] finishing the audit early.",
      "explanation": "*Well done on finishing…*",
      "form": "tap"
    },
    {
      "id": "praise-words.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that doesn't fit: the report missed several figures.",
      "text": "The report was [thorough], but some numbers were missing.",
      "explanation": "Missing numbers isn't thorough: *clear*, *well-written*.",
      "form": "tap"
    },
    {
      "id": "praise-words.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Specific or vague praise?",
      "columns": [
        "specific",
        "vague"
      ],
      "rows": [
        {
          "label": "The summary was really clear.",
          "answer": [
            0
          ]
        },
        {
          "label": "Good job.",
          "answer": [
            1
          ]
        },
        {
          "label": "Your charts made it easy to follow.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Specific praise names what was good.",
      "form": "table"
    },
    {
      "id": "praise-words.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which word fits?",
      "columns": [
        "thorough",
        "creative",
        "punctual"
      ],
      "rows": [
        {
          "label": "checked every detail",
          "answer": [
            0
          ]
        },
        {
          "label": "full of new ideas",
          "answer": [
            1
          ]
        },
        {
          "label": "always on time",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Matching meanings.",
      "form": "table"
    },
    {
      "id": "praise-words.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Correct or wrong?",
      "columns": [
        "Correct",
        "Wrong"
      ],
      "rows": [
        {
          "label": "Great job on the launch.",
          "answer": [
            0
          ]
        },
        {
          "label": "Very good job on the launch.",
          "answer": [
            1
          ]
        },
        {
          "label": "Thanks for all your hard work.",
          "answer": [
            0
          ]
        },
        {
          "label": "Thanks for your hardwork.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Great job; hard work.",
      "form": "table"
    },
    {
      "id": "praise-words.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *Very good job on the report.*",
      "fields": [
        {
          "answers": [
            "Great job on the report.",
            "Well done on the report.",
            "Good job on the report.",
            "Excellent job on the report."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Great job* / *Well done*.",
      "form": "fix"
    },
    {
      "id": "praise-words.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *Thanks for your hardwork.*",
      "fields": [
        {
          "answers": [
            "Thanks for your hard work.",
            "Thanks for all your hard work."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*hard work*.",
      "form": "fix"
    },
    {
      "id": "praise-words.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *The design is very much creative.*",
      "fields": [
        {
          "answers": [
            "The design is really creative.",
            "The design is very creative.",
            "The design is creative.",
            "The design is so creative."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No *much*.",
      "form": "fix"
    },
    {
      "id": "praise-words.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *Good job for finishing early.*",
      "fields": [
        {
          "answers": [
            "Well done on finishing early.",
            "Good job on finishing early.",
            "Great job on finishing early.",
            "Thanks for finishing early."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*on finishing*.",
      "form": "fix"
    },
    {
      "id": "praise-words.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Use one word for *checks every part and misses nothing* and type the sentence: *Her checking is careful about every part and misses nothing.*",
      "fields": [
        {
          "answers": [
            "Her checking is thorough.",
            "Her checking is very thorough.",
            "Her checking is really thorough."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Thorough*.",
      "form": "fix"
    },
    {
      "id": "praise-words.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make the praise specific and type it: *Nice presentation.* (the examples were excellent)",
      "fields": [
        {
          "answers": [
            "The examples in your presentation were excellent.",
            "Your presentation's examples were excellent.",
            "Your presentation had excellent examples.",
            "Your examples were excellent."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Name what was good.",
      "form": "fix"
    },
    {
      "id": "praise-words.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two precise praise words for a report, with what each means. [2]",
      "modelAnswer": "Clear means easy to understand.\nThorough means it checks every part (or well-organised, detailed).",
      "form": "short"
    },
    {
      "id": "praise-words.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is *The summary was really clear* better praise than *Good job*? [2]",
      "modelAnswer": "It names what was good: the summary.\nSo the person knows what to repeat, and the praise sounds sincere.",
      "form": "short"
    },
    {
      "id": "praise-words.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why should you keep *outstanding* for rare work? Give a more everyday alternative. [3]",
      "modelAnswer": "If you use outstanding for everything, it stops meaning anything.\nPeople stop believing your praise.\nFor most good work, say clear, thorough or excellent.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

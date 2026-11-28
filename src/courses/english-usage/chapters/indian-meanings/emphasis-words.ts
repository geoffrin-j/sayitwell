import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, notes then a workshop (docs/english.md). Itself / only / also / even used for emphasis
// (from Hindi "hi", "bhi" and similar words in other Indian languages).

export const emphasisWords: Topic = {
  id: "emphasis-words",
  ...usageLesson("emphasis-words", {
    title: "Today itself, like that only: emphasis words",
    summary: "Replacing emphasis habits carried over from Indian languages (today itself, now only, like that only, me also, even I don't know) with the forms international English uses (today, right now, that's just how it is, me too, I don't know either).",
    notes: [
      {
        heading: "Where these come from",
        text: "Hindi *hi* and *bhi*, and similar words in other Indian languages, add emphasis or mean *also*. Translated word for word, they become *itself*, *only*, *also* and *even* in places where English doesn't use them. People in India understand them, but international listeners may be confused.",
      },
      {
        heading: "The common ones",
        text: "- *I'll send it today itself.* → **I'll send it today.** / **I'll send it today, without fail.**\n- *Do it now only.* → **Do it right now.**\n- *He is like that only.* → **That's just how he is.**\n- *I was there only.* (meaning *right there*) → **I was right there.**\n- *Me also.* → **Me too.** (*also* doesn't stand alone)\n- *Even I don't know.* (meaning *I don't know either*) → **I don't know either.**\n- *I also don't know.* → **I don't know either.**",
      },
      {
        heading: "When they are correct",
        text: "- **itself** for the thing itself: *The house itself is old, but the kitchen is new.* ✓\n- **only** meaning *no more than*: *It costs only 50 rupees.* ✓\n- **even** for surprise: *Even the teacher laughed.* ✓ (the teacher, of all people)",
      },
      {
        heading: "Translate the meaning, not the words",
        tone: "example",
        text: "*\"We'll finish it by tonight itself.\"* → meaning: definitely by tonight → **We'll finish it by tonight, without fail.**\n*\"She is in the office only.\"* → meaning: she's right here → **She's right here in the office.**",
      },
      { heading: "Common mistakes", tone: "mistake", text: "- *today itself* → **today**\n- *now only* → **right now**\n- *like that only* → **just like that**\n- *Me also* → **Me too**\n- *Even I don't know* (= either) → **I don't know either**" },
    ],
    sheet: {
      definitions: [
        { term: "itself", meaning: "Only for the thing itself: the house itself is old. Not for emphasis on time." },
        { term: "either", meaning: "Agreeing with a negative: I don't know either." },
      ],
      points: ["today itself → today; now only → right now.", "Me also → Me too.", "even = surprise: Even the teacher laughed."],
      mistakes: ["today itself", "now only", "like that only", "me also", "even I don't know (= either)"],
      tip: "Translate the meaning, not the word.",
    },
    choose: [
      { name: "too", question: "\"I'm hungry.\" \"___.\"", right: ["Me too", "Yes."], wrong: [["Me also", "*also* doesn't stand alone."], ["Myself also", "Not standard."], ["Even me", "Not used like this."]] },
      { name: "either", question: "\"I don't know where the file is.\" \"I don't know ___.\"", right: ["either", "Yes. Agreeing with a negative."], wrong: [["also", "With a negative: *either*."], ["too", "With a negative: *either*."], ["only", "Wrong meaning."]] },
    ],
    message: {
      prompt: "A message to a manager. Tap every sentence with an **emphasis-word** mistake. There are 4.",
      segments: [
        err(1, "I will send the report today itself.", "Mistake: **I'll send the report today** (add *without fail* for emphasis).", true),
        ok("The report itself is short, but the data took time.", "Correct: *itself* = the report, not the data."),
        err(2, "Ravi also doesn't know the final figures.", "Mistake: **Ravi doesn't know the final figures either.**"),
        err(3, "I asked him to check now only.", "Mistake: **right now**."),
        err(4, "The printer is like that only, it jams every day.", "Mistake: **That's just what the printer is like** / **The printer always does that**.", true),
        ok("It cost only 200 rupees to fix last time.", "Correct: *only* = no more than."),
      ],
      ideas: ["today itself → today", "also doesn't know → doesn't know either", "now only → right now", "like that only → always does that"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *I will call you tomorrow itself.*", answers: ["I will call you tomorrow.", "I'll call you tomorrow.", "I will call you tomorrow without fail.", "I'll call you tomorrow without fail."], why: "No *itself* for time." },
      { name: "fix2", question: "Correct the reply and type it: *\"I can't come.\" \"Me also can't.\"*", answers: ["\"I can't come.\" \"I can't either.\"", "\"I can't come.\" \"Me neither.\"", "\"I can't come.\" \"Neither can I.\""], why: "With a negative: *either* / *neither*." },
    ],
    teach: {
      prompt: "Teach it: what's wrong with 'today itself' and 'me also', and what do we say instead?",
      model: "They translate Indian-language emphasis words like hi and bhi word for word. In international English, today itself is just today, or today without fail; now only is right now; like that only is that's just how it is; me also is me too; and to agree with a negative we say I don't know either. Itself, only and even are still correct in their normal meanings, such as the house itself or only 50 rupees.",
    },
    exam: {
      sort: { question: "Standard or not?", columns: ["Standard", "Not standard"], rows: [["I'll do it right now.", 0], ["Do it now only.", 1], ["Me too.", 0], ["Me also.", 1]], why: "Translate the meaning, not the word." },
      tap: { question: "Tap the extra word.", text: "Please submit it by Friday [itself].", why: "*by Friday*." },
      fix: { question: "Correct the sentence and type it: *Even I don't like coffee.* (meaning: I don't like it either)", answers: ["I don't like coffee either."], why: "*either*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "emphasis-words.p-too",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "\"I love this song.\" \"___!\"",
      "options": [
        {
          "text": "Even me",
          "feedback": "Not used like this."
        },
        {
          "text": "Me too",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Myself also",
          "feedback": "Not standard."
        },
        {
          "text": "Me also",
          "feedback": "*also* doesn't stand alone."
        }
      ]
    },
    {
      "id": "emphasis-words.p-today",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is standard?",
      "options": [
        {
          "text": "I'll finish it today only.",
          "feedback": "Not standard."
        },
        {
          "text": "Today itself I'll finish.",
          "feedback": "Not standard."
        },
        {
          "text": "I'll finish it today.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I'll finish it today itself.",
          "feedback": "No *itself* for time."
        }
      ]
    },
    {
      "id": "emphasis-words.p-either",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "\"I can't swim.\" \"I can't ___.\"",
      "options": [
        {
          "text": "also",
          "feedback": "With a negative: *either*."
        },
        {
          "text": "either",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "even",
          "feedback": "Wrong."
        },
        {
          "text": "too",
          "feedback": "With a negative: *either*."
        }
      ]
    },
    {
      "id": "emphasis-words.p-now",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is standard?",
      "options": [
        {
          "text": "Please do it right now.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Please do it now only.",
          "feedback": "Not standard."
        },
        {
          "text": "Please now only do it.",
          "feedback": "Not standard."
        },
        {
          "text": "Please do it now itself.",
          "feedback": "Not standard."
        }
      ]
    },
    {
      "id": "emphasis-words.p-itself",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which use of *itself* is correct?",
      "options": [
        {
          "text": "The phone itself is cheap, but the case is expensive.",
          "correct": true,
          "feedback": "Yes. The thing itself."
        },
        {
          "text": "I'll call you tonight itself.",
          "feedback": "Not for time."
        },
        {
          "text": "Do it here itself.",
          "feedback": "Not standard."
        },
        {
          "text": "He came yesterday itself.",
          "feedback": "Not for time."
        }
      ]
    },
    {
      "id": "emphasis-words.p-like",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is standard?",
      "options": [
        {
          "text": "He is like that itself.",
          "feedback": "Not standard."
        },
        {
          "text": "Only he is like that.",
          "feedback": "Changes the meaning."
        },
        {
          "text": "That's just how he is.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "He is like that only.",
          "feedback": "Not standard internationally."
        }
      ]
    },
    {
      "id": "emphasis-words.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the extra word.",
      "text": "I'll send it today [itself].",
      "explanation": "*today*.",
      "form": "tap"
    },
    {
      "id": "emphasis-words.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "\"I'm tired.\" \"Me [also].\"",
      "explanation": "*Me too*.",
      "form": "tap"
    },
    {
      "id": "emphasis-words.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the extra word.",
      "text": "Call me now [only].",
      "explanation": "*right now*.",
      "form": "tap"
    },
    {
      "id": "emphasis-words.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "I don't know [also].",
      "explanation": "*either*.",
      "form": "tap"
    },
    {
      "id": "emphasis-words.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the extra word.",
      "text": "She was there [only], at the station.",
      "explanation": "*She was right there*.",
      "form": "tap"
    },
    {
      "id": "emphasis-words.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the extra word.",
      "text": "We'll decide by Monday [itself].",
      "explanation": "*by Monday*.",
      "form": "tap"
    },
    {
      "id": "emphasis-words.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Standard or not?",
      "columns": [
        "Standard",
        "Not standard"
      ],
      "rows": [
        {
          "label": "Me too.",
          "answer": [
            0
          ]
        },
        {
          "label": "Me also.",
          "answer": [
            1
          ]
        },
        {
          "label": "today itself",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Translate the meaning.",
      "form": "table"
    },
    {
      "id": "emphasis-words.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "too or either?",
      "columns": [
        "too",
        "either"
      ],
      "rows": [
        {
          "label": "I like it ___.",
          "answer": [
            0
          ]
        },
        {
          "label": "I don't like it ___.",
          "answer": [
            1
          ]
        },
        {
          "label": "She can't come ___.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Negative: either.",
      "form": "table"
    },
    {
      "id": "emphasis-words.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Correct use or not?",
      "columns": [
        "Correct",
        "Not standard"
      ],
      "rows": [
        {
          "label": "It costs only 50 rupees.",
          "answer": [
            0
          ]
        },
        {
          "label": "He is like that only.",
          "answer": [
            1
          ]
        },
        {
          "label": "Even the boss laughed.",
          "answer": [
            0
          ]
        },
        {
          "label": "Even I don't know (= either).",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "only = no more than; even = surprise.",
      "form": "table"
    },
    {
      "id": "emphasis-words.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the reply and type it: *\"I'm hungry.\" \"Me also.\"*",
      "fields": [
        {
          "answers": [
            "\"I'm hungry.\" \"Me too.\""
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Me too*.",
      "form": "fix"
    },
    {
      "id": "emphasis-words.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *I'll pay today itself.*",
      "fields": [
        {
          "answers": [
            "I'll pay today."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No *itself*.",
      "form": "fix"
    },
    {
      "id": "emphasis-words.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *I also don't know.*",
      "fields": [
        {
          "answers": [
            "I don't know either."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*either*.",
      "form": "fix"
    },
    {
      "id": "emphasis-words.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *Come here now only.*",
      "fields": [
        {
          "answers": [
            "Come here right now.",
            "Come here now."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*right now*.",
      "form": "fix"
    },
    {
      "id": "emphasis-words.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *Even I can't come.* (meaning: I can't come either)",
      "fields": [
        {
          "answers": [
            "I can't come either."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*either*.",
      "form": "fix"
    },
    {
      "id": "emphasis-words.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *The train is like that only, always late.*",
      "fields": [
        {
          "answers": [
            "The train is always late.",
            "The train is always late, that's just how it is."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Say it directly.",
      "form": "fix"
    },
    {
      "id": "emphasis-words.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why is *Me also* not standard? What do we say? [2]",
      "modelAnswer": "Also doesn't stand alone as a short reply in English.\nWe say Me too.",
      "form": "short"
    },
    {
      "id": "emphasis-words.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "When is *itself* used correctly? Give an example. [2]",
      "modelAnswer": "Itself refers to the thing itself, not to a time.\nFor example: The house itself is old, but the kitchen is new.",
      "form": "short"
    },
    {
      "id": "emphasis-words.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain where *today itself* and *like that only* come from, and give standard versions. [3]",
      "modelAnswer": "They translate Indian-language emphasis words like hi word for word.\nToday itself is simply today, or today without fail.\nLike that only becomes that's just how it is.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

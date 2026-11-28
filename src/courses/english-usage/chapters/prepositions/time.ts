import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// General English, notes then a workshop (docs/english.md). In / on / at for time.

export const inOnAtTime: Topic = {
  id: "in-on-at-time",
  ...usageLesson("in-on-at-time", {
    title: "In, on or at? (time)",
    summary: "Choosing in, on or at for time, from the biggest to the smallest: in for months, years, seasons and long periods; on for days and dates; at for clock times and short points; plus the exceptions (at night, at the weekend) and when no preposition is used (next week, last Monday).",
    notes: [
      {
        heading: "From big to small",
        text: "- **in**: long periods. **in** July, **in** 2026, **in** winter, **in** the 1990s, **in** the morning / afternoon / evening ✓\n- **on**: days and dates. **on** Monday, **on** 5 May, **on** my birthday, **on** Friday morning ✓\n- **at**: exact times and short points. **at** 6 o'clock, **at** noon, **at** lunchtime, **at** sunset ✓",
      },
      {
        heading: "Exceptions to learn",
        text: "- **at night** (but *in the night* for a particular night)\n- **at the weekend** (British English; *on the weekend* is American)\n- **at Christmas / Eid / Diwali** (the holiday period), but **on** Christmas Day / **on** Eid (the day)\n- **in time** (early enough) vs **on time** (punctual)",
      },
      {
        heading: "No preposition",
        text: "Before **this, next, last, every, today, tomorrow, yesterday**:\n- I'll see you **next week**. ✓ (✗ *on next week*)\n- We met **last Monday**. ✓ (✗ *on last Monday*)\n- I train **every day**. ✓",
      },
      {
        heading: "Big, medium, small",
        tone: "example",
        text: "*The exam is ___ June, ___ Tuesday 14th, ___ 9 a.m.* → month **in**, date **on**, time **at**.\n*I'll call you ___ next Friday.* → **no preposition**: *next Friday*.",
      },
      { heading: "Common mistakes", tone: "mistake", text: "- *in Monday* → **on Monday**\n- *on 2025* → **in 2025**\n- *in 7 o'clock* → **at 7 o'clock**\n- *in the night* (in general) → **at night**\n- *on next week* → **next week**" },
    ],
    sheet: {
      definitions: [
        { term: "in", meaning: "Months, years, seasons, centuries; in the morning/afternoon/evening." },
        { term: "on", meaning: "Days and dates: on Monday, on 5 May, on my birthday." },
        { term: "at", meaning: "Clock times and points: at 6 o'clock, at noon, at night, at the weekend." },
      ],
      points: ["No preposition before next, last, this, every.", "in time = early enough; on time = punctual."],
      mistakes: ["in Monday", "on 2025", "in 7 o'clock", "on next week"],
      tip: "Big (in) → medium (on) → small (at).",
    },
    choose: [
      { name: "date", question: "My birthday is ___ 12 March.", right: ["on", "Yes. Dates: *on*."], wrong: [["in", "*in* is for the month alone."], ["at", "*at* is for clock times."], ["(no preposition)", "Dates need *on*."]] },
      { name: "next", question: "We're moving house ___ next month.", right: ["(no preposition)", "Yes. Nothing before *next*."], wrong: [["in", "No preposition before *next*."], ["on", "No preposition before *next*."], ["at", "No preposition before *next*."]] },
    ],
    message: {
      prompt: "Here's a message about a plan. Tap every sentence with a **time preposition** mistake. There are 4.",
      segments: [
        err(1, "The concert is in Saturday.", "Mistake: days: **on Saturday**.", true),
        ok("It starts at seven in the evening.", "Correct: *at seven*, *in the evening*."),
        err(2, "Doors open on 6.30.", "Mistake: clock times: **at 6.30**."),
        ok("The band last played here in 2019.", "Correct: years: *in*."),
        err(3, "I hate travelling home in the night, so let's share a taxi.", "Mistake: in general, **at night**.", true),
        err(4, "Can we meet on next Friday to buy the tickets?", "Mistake: no preposition before *next*: **next Friday**."),
      ],
      ideas: ["in Saturday → on", "on 6.30 → at", "in the night → at night", "on next Friday → next Friday"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *I was born on 2011.*", answers: ["I was born in 2011."], why: "Years: *in*." },
      { name: "fix2", question: "Correct the sentence and type it: *The train leaves in 8 o'clock.*", answers: ["The train leaves at 8 o'clock."], why: "Clock times: *at*." },
    ],
    teach: {
      prompt: "Teach it: how do you choose in, on or at for time?",
      model: "Go from big to small: in for long periods like months, years and seasons, and for in the morning or evening; on for days and dates; at for clock times and short points like noon. Learn the exceptions at night and at the weekend. Use no preposition before next, last, this, every, today and tomorrow, as in 'next week'.",
    },
    exam: {
      sort: { question: "in, on or at?", columns: ["in", "on", "at"], rows: [["___ the summer", 0], ["___ midnight", 2], ["___ Wednesday", 1], ["___ the 21st century", 0]], why: "Long period: in; day: on; point: at." },
      tap: { question: "Tap the wrong word.", text: "We usually go out [on] the weekend.", why: "British English: *at the weekend*." },
      fix: { question: "Correct the sentence and type it: *I'll see you in Monday morning.*", answers: ["I'll see you on Monday morning."], why: "A day (even with *morning*): *on*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "in-on-at-time.p-day",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The party is ___ Saturday.",
      "options": [
        {
          "text": "(no preposition)",
          "feedback": "Days need *on*."
        },
        {
          "text": "in",
          "feedback": "*in* is for months, years."
        },
        {
          "text": "at",
          "feedback": "*at* is for clock times."
        },
        {
          "text": "on",
          "correct": true,
          "feedback": "Yes. Days: *on*."
        }
      ]
    },
    {
      "id": "in-on-at-time.p-year",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "She was born ___ 2012.",
      "options": [
        {
          "text": "on",
          "feedback": "*on* is for days."
        },
        {
          "text": "(no preposition)",
          "feedback": "Years need *in*."
        },
        {
          "text": "in",
          "correct": true,
          "feedback": "Yes. Years: *in*."
        },
        {
          "text": "at",
          "feedback": "*at* is for clock times."
        }
      ]
    },
    {
      "id": "in-on-at-time.p-clock",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The film starts ___ 8 p.m.",
      "options": [
        {
          "text": "at",
          "correct": true,
          "feedback": "Yes. Clock times."
        },
        {
          "text": "in",
          "feedback": "*in* is for longer periods."
        },
        {
          "text": "on",
          "feedback": "*on* is for days."
        },
        {
          "text": "(no preposition)",
          "feedback": "Needs *at*."
        }
      ]
    },
    {
      "id": "in-on-at-time.p-night",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "I can't sleep ___ night.",
      "options": [
        {
          "text": "at",
          "correct": true,
          "feedback": "Yes. *at night*."
        },
        {
          "text": "in",
          "feedback": "*in the night* only for a particular night."
        },
        {
          "text": "by",
          "feedback": "Wrong."
        },
        {
          "text": "on",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "in-on-at-time.p-last",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "I saw him ___ last week.",
      "options": [
        {
          "text": "in",
          "feedback": "No preposition before *last*."
        },
        {
          "text": "at",
          "feedback": "No preposition before *last*."
        },
        {
          "text": "(no preposition)",
          "correct": true,
          "feedback": "Yes. Nothing before *last*."
        },
        {
          "text": "on",
          "feedback": "No preposition before *last*."
        }
      ]
    },
    {
      "id": "in-on-at-time.p-mixed",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "We met at Monday morning on ten.",
          "feedback": "Both wrong."
        },
        {
          "text": "We met on Monday morning at ten.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "We met on Monday morning in ten.",
          "feedback": "Clock time: *at*."
        },
        {
          "text": "We met in Monday morning at ten.",
          "feedback": "A day: *on*."
        }
      ]
    },
    {
      "id": "in-on-at-time.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "School starts [in] 8.30.",
      "explanation": "*at 8.30*.",
      "form": "tap"
    },
    {
      "id": "in-on-at-time.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "My birthday is [in] Friday.",
      "explanation": "*on Friday*.",
      "form": "tap"
    },
    {
      "id": "in-on-at-time.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "We go skiing [on] winter.",
      "explanation": "*in winter*.",
      "form": "tap"
    },
    {
      "id": "in-on-at-time.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the extra word.",
      "text": "I'll call you [on] next Monday.",
      "explanation": "*next Monday*.",
      "form": "tap"
    },
    {
      "id": "in-on-at-time.p-tap-d1",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two wrong words.",
      "text": "The shop opens [in] 9 [at] the morning.",
      "explanation": "*at 9*; *in the morning*.",
      "form": "tap"
    },
    {
      "id": "in-on-at-time.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "We visit our grandparents [on] the weekend. (British)",
      "explanation": "*at the weekend*.",
      "form": "tap"
    },
    {
      "id": "in-on-at-time.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "in, on or at?",
      "columns": [
        "in",
        "on",
        "at"
      ],
      "rows": [
        {
          "label": "___ May",
          "answer": [
            0
          ]
        },
        {
          "label": "___ Tuesday",
          "answer": [
            1
          ]
        },
        {
          "label": "___ noon",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Month: in; day: on; point: at.",
      "form": "table"
    },
    {
      "id": "in-on-at-time.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "in, on or at?",
      "columns": [
        "in",
        "on",
        "at"
      ],
      "rows": [
        {
          "label": "___ the 1990s",
          "answer": [
            0
          ]
        },
        {
          "label": "___ New Year's Day",
          "answer": [
            1
          ]
        },
        {
          "label": "___ sunrise",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Long: in; a day: on; point: at.",
      "form": "table"
    },
    {
      "id": "in-on-at-time.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Correct or not?",
      "columns": [
        "Correct",
        "Wrong"
      ],
      "rows": [
        {
          "label": "I'll see you tomorrow.",
          "answer": [
            0
          ]
        },
        {
          "label": "She arrived on 3 o'clock.",
          "answer": [
            1
          ]
        },
        {
          "label": "We met in the evening.",
          "answer": [
            0
          ]
        },
        {
          "label": "He called at last night.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "*at 3 o'clock*; *last night*.",
      "form": "table"
    },
    {
      "id": "in-on-at-time.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *I wake up in 7 o'clock.*",
      "fields": [
        {
          "answers": [
            "I wake up at 7 o'clock."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*at*.",
      "form": "fix"
    },
    {
      "id": "in-on-at-time.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *We have maths in Monday.*",
      "fields": [
        {
          "answers": [
            "We have maths on Monday."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*on Monday*.",
      "form": "fix"
    },
    {
      "id": "in-on-at-time.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *It snows a lot on January.*",
      "fields": [
        {
          "answers": [
            "It snows a lot in January."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*in January*.",
      "form": "fix"
    },
    {
      "id": "in-on-at-time.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *I'll finish it on next week.*",
      "fields": [
        {
          "answers": [
            "I'll finish it next week."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*next week*.",
      "form": "fix"
    },
    {
      "id": "in-on-at-time.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *The exam is in 14 June on 9 a.m.*",
      "fields": [
        {
          "answers": [
            "The exam is on 14 June at 9 a.m."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*on* the date; *at* the time.",
      "form": "fix"
    },
    {
      "id": "in-on-at-time.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *I study best in the night, especially on winter.*",
      "fields": [
        {
          "answers": [
            "I study best at night, especially in winter."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*at night*; *in winter*.",
      "form": "fix"
    },
    {
      "id": "in-on-at-time.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "When do we use *in*, *on* and *at* for time? Give an example of two of them. [2]",
      "modelAnswer": "In is for long periods like months and years, e.g. in July.\nOn is for days and dates, e.g. on Monday; at is for clock times, e.g. at 6.",
      "form": "short"
    },
    {
      "id": "in-on-at-time.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is *on next week* wrong? Give the correct form. [2]",
      "modelAnswer": "No preposition is used before next, last, this or every.\nThe correct form is next week.",
      "form": "short"
    },
    {
      "id": "in-on-at-time.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain the difference between *in time* and *on time*, with an example of each. [3]",
      "modelAnswer": "On time means punctual, at the planned time.\nIn time means early enough, before it is too late.\nFor example: The train left on time; we arrived in time to catch it.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

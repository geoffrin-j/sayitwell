import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 14 (Habits from Indian languages). Translated time phrases and everyday requests.

export const timeTraps: Topic = {
  id: "time-traps",
  ...usageLesson("time-traps", {
    title: "Translation traps: today morning, yesterday night",
    summary: "Time phrases and small requests translated word by word, with the English phrase: this morning (not today morning), last night (not yesterday night), the week before last (not last to last week), the Monday after next (not next to next Monday), I'll be back in a minute (not I'll go and come) and Could you move up a bit? (not Kindly adjust); presented as habits shared across Indian languages.",
    notes: [
      {
        heading: "Times of today, yesterday and tomorrow",
        text: "English uses **this**, **last** and **tomorrow** in fixed ways:\n- *today morning* → **this morning**; *today evening* → **this evening**; *today night* → **tonight**\n- *yesterday night* → **last night** (but **yesterday morning / afternoon / evening** are fine)\n- **tomorrow morning**, **tomorrow night** are fine",
      },
      {
        heading: "Two weeks ago, two weeks ahead",
        text: "- *last to last week* → **the week before last**\n- *next to next Monday* → **the Monday after next**\n- *day before yesterday* → **the day before yesterday** (needs *the*)\n- *day after tomorrow* → **the day after tomorrow**",
      },
      {
        heading: "Small everyday requests",
        text: "- *I'll go and come.* → **I'll be back in a minute.** / **I'm just popping out.**\n- *Kindly adjust.* (on a crowded seat) → **Could you move up a bit, please?** / **Could you make some room?**\n- *Give me side.* (to pass) → **Excuse me, could I get past?**",
      },
      {
        heading: "Does this sound natural?",
        tone: "example",
        text: "- *I met her this morning.* Natural.\n- *We watched a film last night.* Natural.\n- *Today morning I went to the bank.* Odd: **This morning I went to the bank.**\n- *Kindly adjust, I need to sit.* Odd: **Could you move up a bit, please?**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *I called you today morning.* → **I called you this morning.**\n- *Yesterday night it rained a lot.* → **Last night it rained a lot.**\n- *I went there last to last week.* → **I went there the week before last.**\n- *Wait, I'll go and come.* → **Wait, I'll be back in a minute.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "this morning / this evening / tonight", meaning: "Not today morning / today night." },
        { term: "last night", meaning: "Not yesterday night." },
        { term: "the week before last", meaning: "Not last to last week." },
        { term: "I'll be back in a minute.", meaning: "Not I'll go and come." },
      ],
      points: ["this morning, last night, tonight.", "the day before yesterday (with the).", "Could you move up a bit, please?"],
      mistakes: ["today morning", "yesterday night", "last to last week", "I'll go and come", "Kindly adjust"],
      tip: "Say what you did this morning and last night, in English.",
    },
    choose: [
      { name: "morning", question: "Which is natural?", right: ["I went to the gym this morning.", "Yes."], wrong: [["I went to the gym today morning.", "*this morning*."], ["I went to the gym morning today.", "Not natural."], ["I went to the gym in today's morning.", "Not natural."]] },
      { name: "night", question: "Which is natural?", right: ["I couldn't sleep last night.", "Yes."], wrong: [["I couldn't sleep yesterday night.", "*last night*."], ["I couldn't sleep previous night.", "Not natural here."], ["I couldn't sleep night yesterday.", "Not natural."]] },
      { name: "back", question: "You're stepping out of the room for a minute. Best?", right: ["I'll be back in a minute.", "Yes."], wrong: [["I'll go and come.", "Translated: *I'll be back in a minute*."], ["I'm going, coming.", "Not natural."], ["I'll come after going.", "Not natural."]] },
    ],
    speak: {
      prompt: "Listen, then say each line.",
      lines: ["I called you this morning.", "It rained a lot last night.", "I went there the week before last.", "I'll be back in a minute.", "Could you move up a bit, please?"],
    },
    orders: [
      { name: "ord1", question: "Put the words in order.", answers: ["I met him the week before last."], why: "*the week before last*." },
      { name: "ord2", question: "Put the words in order.", answers: ["We're going out to dinner tonight."], why: "*tonight*, not *today night*." },
    ],
    message: {
      prompt: "A message to a friend. Tap every sentence with a **translated phrase**. There are 4.",
      segments: [
        err(1, "Today morning I saw Joseph at the market.", "**This morning I saw Joseph…**", true),
        ok("He's back from Dubai.", "Correct."),
        err(2, "He arrived yesterday night with his family.", "**He arrived last night…**"),
        err(3, "He said you met him last to last week in Kochi.", "**…the week before last…**"),
        err(4, "We're all having dinner at his place today night. Come!", "**…at his place tonight.**"),
      ],
      ideas: ["Today morning → This morning", "yesterday night → last night", "last to last week → the week before last", "today night → tonight"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *I saw her today morning.*", answers: ["I saw her this morning."], why: "*this morning*." },
      { name: "fix2", question: "Correct the sentence and type it: *Yesterday night the power went off.*", answers: ["Last night the power went off.", "The power went off last night."], why: "*last night*." },
    ],
    teach: {
      prompt: "Teach it: which time phrases do people often translate, and what should you say?",
      model: "Say this morning, this evening and tonight, not today morning or today night. Say last night, not yesterday night, although yesterday morning and yesterday evening are fine. Say the week before last, not last to last week, and the Monday after next, not next to next Monday. Put the before day before yesterday. For small requests, say I'll be back in a minute instead of I'll go and come, and Could you move up a bit, please? instead of Kindly adjust.",
    },
    exam: {
      sort: { question: "Natural or translated?", columns: ["natural", "translated"], rows: [["this morning", 0], ["today morning", 1], ["last night", 0], ["yesterday night", 1]], why: "this morning; last night." },
      tap: { question: "Tap the translated word.", text: "Let's meet [today] night at seven.", why: "*tonight*." },
      fix: { question: "Correct the sentence and type it: *I'll go and come.*", answers: ["I'll be back in a minute.", "I'll be back soon.", "I'll be right back.", "I'm just popping out.", "I'll be back in a few minutes."], why: "*I'll be back in a minute.*" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "time-traps.p-morning",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is natural?",
      "options": [
        {
          "text": "I had breakfast late this morning.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I had breakfast late today morning.",
          "feedback": "*this morning*."
        },
        {
          "text": "I had breakfast late in today morning.",
          "feedback": "Not natural."
        },
        {
          "text": "I had breakfast late morning today.",
          "feedback": "Not natural."
        }
      ]
    },
    {
      "id": "time-traps.p-night",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is natural?",
      "options": [
        {
          "text": "We had a power cut yesterday night.",
          "feedback": "*last night*."
        },
        {
          "text": "We had a power cut night yesterday.",
          "feedback": "Not natural."
        },
        {
          "text": "We had a power cut last night.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "We had a power cut in yesterday's night.",
          "feedback": "Not natural."
        }
      ]
    },
    {
      "id": "time-traps.p-tonight",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is natural?",
      "options": [
        {
          "text": "Let's watch the match this night.",
          "feedback": "*tonight*."
        },
        {
          "text": "Let's watch the match night today.",
          "feedback": "Not natural."
        },
        {
          "text": "Let's watch the match tonight.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Let's watch the match today night.",
          "feedback": "*tonight*."
        }
      ]
    },
    {
      "id": "time-traps.p-before",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is natural?",
      "options": [
        {
          "text": "I visited her before last to week.",
          "feedback": "Not natural."
        },
        {
          "text": "I visited her two last weeks.",
          "feedback": "Not natural."
        },
        {
          "text": "I visited her last to last week.",
          "feedback": "*the week before last*."
        },
        {
          "text": "I visited her the week before last.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "time-traps.p-back",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Stepping out of a meeting for a moment. Best?",
      "options": [
        {
          "text": "Excuse me, I'll come after going.",
          "feedback": "Not natural."
        },
        {
          "text": "Excuse me, going and coming.",
          "feedback": "Not natural."
        },
        {
          "text": "Excuse me, I'll be back in a minute.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Excuse me, I'll go and come.",
          "feedback": "Translated."
        }
      ]
    },
    {
      "id": "time-traps.p-room",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A crowded bus seat. Most natural request?",
      "options": [
        {
          "text": "Adjust, adjust.",
          "feedback": "Not natural."
        },
        {
          "text": "Kindly adjust.",
          "feedback": "Translated."
        },
        {
          "text": "Could you move up a bit, please?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Give me adjust.",
          "feedback": "Not natural."
        }
      ]
    },
    {
      "id": "time-traps.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the translated word.",
      "text": "I saw your message [today] morning.",
      "explanation": "*this morning*.",
      "form": "tap"
    },
    {
      "id": "time-traps.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the translated word.",
      "text": "[Yesterday] night the dog barked for hours.",
      "explanation": "*Last night*.",
      "form": "tap"
    },
    {
      "id": "time-traps.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the translated word.",
      "text": "We're going out [today] night.",
      "explanation": "*tonight*.",
      "form": "tap"
    },
    {
      "id": "time-traps.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the translated words.",
      "text": "Wait here, I'll [go and come].",
      "explanation": "*be back in a minute*.",
      "form": "tap"
    },
    {
      "id": "time-traps.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the translated words.",
      "text": "I met him [last to last] week.",
      "explanation": "*the week before last*.",
      "form": "tap"
    },
    {
      "id": "time-traps.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the translated word.",
      "text": "Excuse me, [kindly] adjust a little.",
      "explanation": "*Could you move up a bit, please?*",
      "form": "tap"
    },
    {
      "id": "time-traps.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Natural or translated?",
      "columns": [
        "natural",
        "translated"
      ],
      "rows": [
        {
          "label": "this morning",
          "answer": [
            0
          ]
        },
        {
          "label": "today morning",
          "answer": [
            1
          ]
        },
        {
          "label": "tonight",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "this morning, tonight.",
      "form": "table"
    },
    {
      "id": "time-traps.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Natural or translated?",
      "columns": [
        "natural",
        "translated"
      ],
      "rows": [
        {
          "label": "last night",
          "answer": [
            0
          ]
        },
        {
          "label": "yesterday night",
          "answer": [
            1
          ]
        },
        {
          "label": "yesterday evening",
          "answer": [
            0
          ]
        },
        {
          "label": "today night",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "yesterday evening is fine; yesterday night isn't.",
      "form": "table"
    },
    {
      "id": "time-traps.p-sort-d",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Which phrase fits?",
      "columns": [
        "the week before last",
        "the Monday after next",
        "the day before yesterday"
      ],
      "rows": [
        {
          "label": "two weeks ago",
          "answer": [
            0
          ]
        },
        {
          "label": "Monday in two weeks",
          "answer": [
            1
          ]
        },
        {
          "label": "two days ago",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Natural time phrases.",
      "form": "table"
    },
    {
      "id": "time-traps.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *I'll call you today evening.*",
      "fields": [
        {
          "answers": [
            "I'll call you this evening.",
            "I will call you this evening."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*this evening*.",
      "form": "fix"
    },
    {
      "id": "time-traps.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I'll see you tonight."
      ],
      "explanation": "*tonight*, not *today night*.",
      "form": "fix"
    },
    {
      "id": "time-traps.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *It rained heavily yesterday night.*",
      "fields": [
        {
          "answers": [
            "It rained heavily last night."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*last night*.",
      "form": "fix"
    },
    {
      "id": "time-traps.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *Day before yesterday I met Ravi.*",
      "fields": [
        {
          "answers": [
            "The day before yesterday I met Ravi.",
            "The day before yesterday, I met Ravi.",
            "I met Ravi the day before yesterday."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Needs *the*.",
      "form": "fix"
    },
    {
      "id": "time-traps.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "We moved here the week before last."
      ],
      "explanation": "*the week before last*.",
      "form": "fix"
    },
    {
      "id": "time-traps.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it natural and type it: *Kindly adjust.* (on a crowded bench)",
      "fields": [
        {
          "answers": [
            "Could you move up a bit, please?",
            "Could you move up a bit?",
            "Could you make some room, please?",
            "Could you make some room?",
            "Could you shift a little, please?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Could you move up a bit, please?*",
      "form": "fix"
    },
    {
      "id": "time-traps.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What do you say instead of *today morning* and *today night*? [2]",
      "modelAnswer": "Instead of today morning, say this morning.\nInstead of today night, say tonight.",
      "form": "short"
    },
    {
      "id": "time-traps.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is *yesterday night* odd, when *yesterday evening* is fine? [2]",
      "modelAnswer": "English uses last night for the night before today.\nYesterday morning, afternoon and evening are fine; only yesterday night changes.",
      "form": "short"
    },
    {
      "id": "time-traps.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Correct three: *last to last week*, *I'll go and come*, *Kindly adjust*. [3]",
      "modelAnswer": "Last to last week becomes the week before last.\nI'll go and come becomes I'll be back in a minute.\nKindly adjust becomes Could you move up a bit, please?",
      "form": "short"
    },
  ],
  // practice-bank:end
};

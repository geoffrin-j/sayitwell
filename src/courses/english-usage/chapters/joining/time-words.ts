import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 8 (Longer sentences and stories). Time words: when, while, as soon as, until, before, after.

export const timeWords: Topic = {
  id: "time-words",
  ...usageLesson("time-words", {
    title: "Time words: when, while, as soon as, until",
    summary: "Joining two actions in time: when, while (two things at once), as soon as (straight after), until (up to that moment), before and after; the big rule for the future (When I reach, I'll call you, not When I will reach); while with -ing (While I was cooking, the phone rang); and slips like wait till I am coming, as soon as I will get and after I reached home, I am calling.",
    notes: [
      {
        heading: "Six time words",
        text: "1. **when**: at that time — **When** I got home, it was dark.\n2. **while**: two things at the same time — **While** I was cooking, the phone rang.\n3. **as soon as**: straight after — I'll call you **as soon as** I reach.\n4. **until** (or **till**): up to that moment — Wait **until** I come.\n5. **before**: earlier — Wash your hands **before** you eat.\n6. **after**: later — **After** we ate, we watched a film.",
      },
      {
        heading: "The big rule: no will after time words",
        tone: "tip",
        text: "When you talk about the future, **don't** put *will* after when, as soon as, until, before or after. Use the present tense there, and *will* in the other part:\n- *When I will reach, I will call you.* ✗ → **When I reach, I'll call you.** ✓\n- *I'll wait until you will come.* ✗ → **I'll wait until you come.** ✓\n- *As soon as I will get the results…* ✗ → **As soon as I get the results, I'll tell you.** ✓",
      },
      {
        heading: "While and when in a story",
        text: "**while** + a longer action, **when** + a short one that interrupts it:\n- **While** I was waiting for the bus, it started to rain.\n- I was waiting for the bus **when** it started to rain.",
      },
      {
        heading: "The time word can go first or second",
        text: "- **Before** you leave, switch off the lights. (comma after the first part)\n- Switch off the lights **before** you leave. (no comma)",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *When I will reach Chennai, I will message you.* → **When I reach Chennai, I'll message you.**\n- *Wait till I am coming.* → **Wait until I come.** / **Wait till I get there.**\n- *As soon as I will finish, I'll call.* → **As soon as I finish, I'll call.**\n- *After I reached home, I am calling you.* → **After I reached home, I called you.** (keep the story in one tense)",
      },
    ],
    sheet: {
      definitions: [
        { term: "while", meaning: "Two things at the same time." },
        { term: "as soon as", meaning: "Straight after." },
        { term: "until / till", meaning: "Up to that moment." },
        { term: "No will after time words", meaning: "When I reach, I'll call you." },
      ],
      points: ["when, while, as soon as, until, before, after.", "Future: present tense after the time word.", "Comma when the time part comes first."],
      mistakes: ["When I will reach", "until you will come", "Wait till I am coming", "mixing tenses in a story"],
      tip: "Say tomorrow's plan with as soon as: As soon as I wake up, I'll…",
    },
    choose: [
      { name: "will", question: "Which is correct?", right: ["When I reach the office, I'll call you.", "Yes: no *will* after *when*."], wrong: [["When I will reach the office, I'll call you.", "No *will* after *when*."], ["When I reached the office, I'll call you.", "Mixed times."], ["When will I reach the office, I'll call you.", "Not a question here."]] },
      { name: "while", question: "*I was cooking. The power went off.* Best join?", right: ["While I was cooking, the power went off.", "Yes: a longer action interrupted."], wrong: [["As soon as I was cooking, the power went off.", "*as soon as* = straight after."], ["Until I was cooking, the power went off.", "*until* = up to that moment."], ["While I cooked the power was going off and.", "Not correct."]] },
      { name: "until", question: "Your friend is late. What do you say?", right: ["I'll wait until you come.", "Yes."], wrong: [["I'll wait until you will come.", "No *will* after *until*."], ["I'll wait till you are coming.", "*until you come*."], ["I'll wait as soon as you come.", "Wrong time word."]] },
    ],
    speak: {
      prompt: "Listen, then say each line. Notice: no will after when, until and as soon as.",
      lines: ["When I reach, I'll call you.", "I'll wait until you come.", "While I was cooking, the phone rang.", "As soon as I get the results, I'll tell you.", "Wash your hands before you eat."],
    },
    orders: [
      { name: "ord1", question: "Put the words in order.", answers: ["I'll call you when I reach.", "When I reach I'll call you."], why: "No *will* after *when*." },
      { name: "ord2", question: "Put the words in order.", answers: ["Wait here until I come back."], why: "*until I come* (present tense)." },
    ],
    message: {
      prompt: "A message to a friend before a trip. Tap every sentence with a **mistake**. There are 4.",
      segments: [
        ok("Hi Deepa!", "Correct.", true),
        err(1, "When I will reach the airport, I will message you.", "**When I reach the airport, I'll message you.**"),
        err(2, "Please wait at the gate till I am coming.", "**Please wait at the gate until I come.**"),
        ok("Before we go to the hotel, let's have lunch.", "Correct."),
        err(3, "As soon as we will check in, we can go to the beach.", "**As soon as we check in, …**"),
        err(4, "Last time, after I reached Goa, I am losing my bag!", "**…after I reached Goa, I lost my bag!**"),
      ],
      ideas: ["When I will reach → When I reach", "till I am coming → until I come", "as soon as we will check in → as soon as we check in", "I am losing → I lost"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *When I will get home, I will cook.*", answers: ["When I get home, I will cook.", "When I get home, I'll cook.", "I'll cook when I get home.", "I will cook when I get home."], why: "No *will* after *when*." },
      { name: "fix2", question: "Correct the sentence and type it: *Wait till I am coming.*", answers: ["Wait until I come.", "Wait till I come.", "Wait until I get there.", "Wait till I get there.", "Wait until I arrive.", "Wait till I arrive."], why: "*until I come*." },
    ],
    teach: {
      prompt: "Teach it: how do you use time words like when, until and as soon as?",
      model: "Time words join two actions: when (at that time), while (two things at once), as soon as (straight after), until (up to that moment), before and after. The big rule: when you talk about the future, don't put will after the time word. Use the present there and will in the other part: When I reach, I'll call you; I'll wait until you come. Use while with a longer action and when with a short one that interrupts it: While I was cooking, the phone rang.",
    },
    exam: {
      sort: { question: "Correct or wrong?", columns: ["Correct", "Wrong"], rows: [["When I reach, I'll call.", 0], ["When I will reach, I'll call.", 1], ["I'll wait until you come.", 0], ["I'll wait until you will come.", 1]], why: "No will after time words." },
      tap: { question: "Tap the extra word.", text: "As soon as I [will] finish work, I'll come.", why: "*As soon as I finish…*" },
      fix: { question: "Correct the sentence and type it: *Before you will leave, lock the door.*", answers: ["Before you leave, lock the door.", "Lock the door before you leave."], why: "No *will* after *before*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "time-words.p-when",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I'll message you when I get home.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I'll message you when I will get home.",
          "feedback": "No *will* after *when*."
        },
        {
          "text": "I'll message you when I am getting home.",
          "feedback": "*when I get home*."
        },
        {
          "text": "I'll message you when I got home.",
          "feedback": "Mixed times."
        }
      ]
    },
    {
      "id": "time-words.p-until",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Please wait until the bus stops.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Please wait until the bus is stopping.",
          "feedback": "*until the bus stops*."
        },
        {
          "text": "Please wait as soon as the bus stops.",
          "feedback": "Wrong time word."
        },
        {
          "text": "Please wait until the bus will stop.",
          "feedback": "No *will* after *until*."
        }
      ]
    },
    {
      "id": "time-words.p-soon",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*as soon as* means:",
      "options": [
        {
          "text": "up to that moment",
          "feedback": "That's *until*."
        },
        {
          "text": "straight after",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a long time before",
          "feedback": "No."
        },
        {
          "text": "at the same time",
          "feedback": "That's *while*."
        }
      ]
    },
    {
      "id": "time-words.p-while",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*___ I was walking home, I met an old friend.*",
      "options": [
        {
          "text": "Until",
          "feedback": "Up to that moment."
        },
        {
          "text": "Before",
          "feedback": "Earlier."
        },
        {
          "text": "While",
          "correct": true,
          "feedback": "Yes: during a longer action."
        },
        {
          "text": "As soon as",
          "feedback": "Straight after."
        }
      ]
    },
    {
      "id": "time-words.p-before",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Switch off the fan before you leave.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Switch off the fan before you will leave.",
          "feedback": "No *will* after *before*."
        },
        {
          "text": "Switch off the fan before leaving you.",
          "feedback": "Wrong order."
        },
        {
          "text": "Switch off the fan before you are leaving.",
          "feedback": "*before you leave*."
        }
      ]
    },
    {
      "id": "time-words.p-tense",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which story sentence is correct?",
      "options": [
        {
          "text": "After I reached the office, I called my manager.",
          "correct": true,
          "feedback": "Yes: both past."
        },
        {
          "text": "After I reach the office, I called my manager.",
          "feedback": "Mixed times."
        },
        {
          "text": "After I reached the office, I am calling my manager.",
          "feedback": "Keep the story in the past."
        },
        {
          "text": "After I will reach the office, I called my manager.",
          "feedback": "Mixed times."
        }
      ]
    },
    {
      "id": "time-words.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the extra word.",
      "text": "When I [will] reach, I'll call you.",
      "explanation": "*When I reach…*",
      "form": "tap"
    },
    {
      "id": "time-words.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the extra word.",
      "text": "I'll wait until you [will] come.",
      "explanation": "*until you come*.",
      "form": "tap"
    },
    {
      "id": "time-words.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the words to change.",
      "text": "Wait till I [am coming].",
      "explanation": "*until I come*.",
      "form": "tap"
    },
    {
      "id": "time-words.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong time word.",
      "text": "[Until] I was cooking, the phone rang.",
      "explanation": "*While*.",
      "form": "tap"
    },
    {
      "id": "time-words.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the verb in the wrong tense.",
      "text": "After we had lunch, we [go] to the beach.",
      "explanation": "*went*.",
      "form": "tap"
    },
    {
      "id": "time-words.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the extra word.",
      "text": "As soon as the results [will] come out, I'll tell you.",
      "explanation": "*As soon as the results come out…*",
      "form": "tap"
    },
    {
      "id": "time-words.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which time word?",
      "columns": [
        "while",
        "until",
        "before"
      ],
      "rows": [
        {
          "label": "at the same time",
          "answer": [
            0
          ]
        },
        {
          "label": "up to that moment",
          "answer": [
            1
          ]
        },
        {
          "label": "earlier",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Time words.",
      "form": "table"
    },
    {
      "id": "time-words.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Correct or wrong?",
      "columns": [
        "Correct",
        "Wrong"
      ],
      "rows": [
        {
          "label": "When I get home, I'll eat.",
          "answer": [
            0
          ]
        },
        {
          "label": "When I will get home, I'll eat.",
          "answer": [
            1
          ]
        },
        {
          "label": "I'll wait until you finish.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "No will after time words.",
      "form": "table"
    },
    {
      "id": "time-words.p-sort-d",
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
          "label": "While I was sleeping, it rained.",
          "answer": [
            0
          ]
        },
        {
          "label": "Until I was sleeping, it rained.",
          "answer": [
            1
          ]
        },
        {
          "label": "As soon as I land, I'll call.",
          "answer": [
            0
          ]
        },
        {
          "label": "As soon as I will land, I'll call.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "while = at the same time; no will.",
      "form": "table"
    },
    {
      "id": "time-words.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *When I will finish, I will call you.*",
      "fields": [
        {
          "answers": [
            "When I finish, I will call you.",
            "When I finish, I'll call you.",
            "I'll call you when I finish.",
            "I will call you when I finish."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No *will* after *when*.",
      "form": "fix"
    },
    {
      "id": "time-words.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Wait until the light turns green."
      ],
      "explanation": "*until* + present.",
      "form": "fix"
    },
    {
      "id": "time-words.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *I'll wait until you will come.*",
      "fields": [
        {
          "answers": [
            "I'll wait until you come.",
            "I will wait until you come.",
            "I'll wait till you come."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*until you come*.",
      "form": "fix"
    },
    {
      "id": "time-words.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Join with *while* and type it: *I was driving. My phone rang.*",
      "fields": [
        {
          "answers": [
            "While I was driving, my phone rang.",
            "My phone rang while I was driving."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*while* + the longer action.",
      "form": "fix"
    },
    {
      "id": "time-words.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "As soon as I land, I'll message you."
      ],
      "explanation": "No *will* after *as soon as*.",
      "form": "fix"
    },
    {
      "id": "time-words.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *After I reached home, I am having dinner.*",
      "fields": [
        {
          "answers": [
            "After I reached home, I had dinner.",
            "After I got home, I had dinner.",
            "I had dinner after I reached home."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Keep the story in the past.",
      "form": "fix"
    },
    {
      "id": "time-words.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What do *while* and *until* mean? Give an example of one. [2]",
      "modelAnswer": "While means at the same time; until means up to that moment.\nFor example: Wait here until I come back.",
      "form": "short"
    },
    {
      "id": "time-words.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is *When I will reach, I'll call you* wrong? Correct it. [2]",
      "modelAnswer": "After time words like when, until and as soon as, use the present for the future, not will.\nWhen I reach, I'll call you.",
      "form": "short"
    },
    {
      "id": "time-words.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Write three sentences about tomorrow using *when*, *as soon as* and *before*. [3]",
      "modelAnswer": "When I wake up, I'll make tea.\nAs soon as I reach the office, I'll check my email.\nBefore I leave work, I'll call my mother.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

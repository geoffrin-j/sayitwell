import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, notes then a workshop (docs/english.md). Colons, semicolons (and question marks).

export const colonsSemicolons: Topic = {
  id: "colons-semicolons",
  ...usageLesson("colons-semicolons", {
    title: "Colons, semicolons and question marks",
    summary: "Using a colon to introduce a list or explanation after a complete sentence, a semicolon to join two closely linked sentences, and question marks only for direct questions (not after I want to know where…).",
    notes: [
      {
        heading: "Colon: here's what I mean",
        text: "A **colon** comes after a **complete sentence** and introduces a list, an example or an explanation:\n- Bring three things**:** your ID, a pen and a photo. ✓\n- I have one rule**:** no phones at dinner. ✓\n- ✗ *Bring: your ID, a pen and a photo.* (*Bring* isn't a complete sentence; no colon needed)",
      },
      {
        heading: "Semicolon: two linked sentences",
        text: "A **semicolon** joins two complete sentences that are closely linked, instead of a full stop:\n- The office is closed**;** everyone is working from home. ✓\n- I called twice**;** however, nobody answered. ✓\nThe second part starts with a small letter (unless it's a name or *I*).",
      },
      {
        heading: "Question marks",
        text: "- **Direct questions** end with **?**: *Where is the meeting?* ✓\n- **Indirect questions** are statements and end with a **full stop**: *I want to know where the meeting is.* ✓ (✗ *…where the meeting is?*)\n- Polite requests are often written with **?**: *Could you send the file?* ✓",
      },
      {
        heading: "Choose the mark",
        tone: "example",
        text: "*We have two options ___ train or bus.* → a complete sentence introducing a list → **colon**.\n*The train is faster ___ the bus is cheaper.* → two linked sentences → **semicolon** (or *, but*).\n*Can you tell me the price ___* → a request → **?**",
      },
      { heading: "Common mistakes", tone: "mistake", text: "- *We need: milk and eggs.* → **We need milk and eggs.**\n- *It's late, I'm tired.* → **It's late; I'm tired.**\n- *I wonder what time it is?* → **I wonder what time it is.**" },
    ],
    sheet: {
      definitions: [
        { term: "Colon", meaning: "After a complete sentence, to introduce a list, example or explanation." },
        { term: "Semicolon", meaning: "Joins two closely linked complete sentences." },
      ],
      points: ["Indirect questions end with a full stop.", "No colon straight after a verb: *We need milk*."],
      mistakes: ["We need: milk", "I wonder what time it is?"],
      tip: "Colon = here it comes. Semicolon = a soft full stop.",
    },
    choose: [
      { name: "colon", question: "Which is correct?", right: ["The kit includes three items: a cable, a charger and a case.", "Yes. Complete sentence, then the list."], wrong: [["The kit includes: a cable, a charger and a case.", "No colon straight after the verb."], ["The kit includes three items; a cable, a charger and a case.", "A list needs a colon."], ["The kit: includes three items, a cable, a charger and a case.", "Wrong place."]] },
      { name: "question", question: "Which is correct?", right: ["Please let me know when you are free.", "Yes. An indirect question ends with a full stop."], wrong: [["Please let me know when you are free?", "Not a direct question."], ["Please let me know when are you free?", "Word order and mark."], ["Please let me know: when you are free.", "No colon."]] },
    ],
    message: {
      prompt: "An email. Tap every sentence with a **colon, semicolon or question mark** mistake. There are 4.",
      segments: [
        err(1, "For the workshop, please bring: a laptop, a notebook and your ID.", "Mistake: no colon after *bring*: **please bring a laptop, a notebook and your ID** (or *bring three things: …*).", true),
        ok("The venue has changed; we will meet in Room 4.", "Correct: two linked sentences."),
        err(2, "I wanted to ask which session you prefer?", "Mistake: indirect question: **…which session you prefer.**"),
        err(3, "Lunch is provided, tea is not.", "Comma splice: **Lunch is provided; tea is not.**", true),
        err(4, "There are two sessions; morning and afternoon.", "Mistake: introducing a list: **two sessions: morning and afternoon**."),
        ok("Could you confirm by Friday?", "Correct: a polite request with *?*."),
      ],
      ideas: ["bring: a laptop → no colon", "which session you prefer? → full stop", "provided, tea → semicolon", "two sessions; morning → colon"],
    },
    fixes: [
      { name: "fix1", question: "Join with a semicolon and type it: *The road is closed. We will take the bridge.*", answers: ["The road is closed; we will take the bridge."], why: "Two linked sentences." },
      { name: "fix2", question: "Correct the punctuation and type it: *I don't know where she lives?*", answers: ["I don't know where she lives."], why: "Indirect question: full stop." },
    ],
    teach: {
      prompt: "Teach it: when do you use a colon, a semicolon and a question mark?",
      model: "Use a colon after a complete sentence to introduce a list, an example or an explanation, as in 'bring three things: your ID, a pen and a photo', but not straight after a verb. Use a semicolon to join two closely linked complete sentences. Use a question mark for direct questions and polite requests, but an indirect question like 'I wonder where she is' is a statement and ends with a full stop.",
    },
    exam: {
      sort: { question: "Which mark fits the gap?", columns: ["colon", "semicolon", "full stop", "question mark"], rows: [["I have one wish ___ peace.", 0], ["She left early ___ she felt ill.", 1], ["I asked where the lift was ___", 2], ["Where is the lift ___", 3]], why: "List/explanation: colon. Linked sentences: semicolon. Indirect: full stop. Direct: ?" },
      tap: { question: "Tap the wrong punctuation mark.", text: "Our team has three members[;] Asha, Vikram and Leela.", why: "Introducing a list: a colon." },
      fix: { question: "Correct the punctuation and type it: *We need: bread, milk and eggs.*", answers: ["We need bread, milk and eggs."], why: "No colon straight after the verb." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "colons-semicolons.p-colon",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Bring: a pen and your ID.",
          "feedback": "No colon after a verb."
        },
        {
          "text": "Bring two things; a pen and your ID.",
          "feedback": "A list needs a colon."
        },
        {
          "text": "Bring two things: a pen and your ID.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Bring two things, a pen: and your ID.",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "colons-semicolons.p-semi",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "The shop was shut, we went home.",
          "feedback": "Comma splice."
        },
        {
          "text": "The shop was shut; we went home.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The shop; was shut we went home.",
          "feedback": "Wrong."
        },
        {
          "text": "The shop was shut: we went home; ",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "colons-semicolons.p-indirect",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I wonder where is she?",
          "feedback": "Order and mark."
        },
        {
          "text": "I wonder where she is.",
          "correct": true,
          "feedback": "Yes. Indirect: full stop."
        },
        {
          "text": "I wonder: where she is.",
          "feedback": "No colon."
        },
        {
          "text": "I wonder where she is?",
          "feedback": "Not a direct question."
        }
      ]
    },
    {
      "id": "colons-semicolons.p-direct",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Where the meeting room is?",
          "feedback": "Order."
        },
        {
          "text": "Where is: the meeting room?",
          "feedback": "No colon."
        },
        {
          "text": "Where is the meeting room?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Where is the meeting room.",
          "feedback": "Direct question: *?*"
        }
      ]
    },
    {
      "id": "colons-semicolons.p-need",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "We need: bread, milk and eggs.",
          "feedback": "No colon after *need*."
        },
        {
          "text": "We: need bread, milk and eggs.",
          "feedback": "Wrong."
        },
        {
          "text": "We need bread, milk and eggs.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "We need; bread, milk and eggs.",
          "feedback": "No semicolon."
        }
      ]
    },
    {
      "id": "colons-semicolons.p-explain",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which uses a colon correctly?",
      "options": [
        {
          "text": "I: have one rule, no phones at dinner.",
          "feedback": "Wrong."
        },
        {
          "text": "I have one rule; no phones at dinner.",
          "feedback": "Explanation: colon."
        },
        {
          "text": "I have: one rule no phones at dinner.",
          "feedback": "Wrong place."
        },
        {
          "text": "I have one rule: no phones at dinner.",
          "correct": true,
          "feedback": "Yes. Colon introduces the explanation."
        }
      ]
    },
    {
      "id": "colons-semicolons.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong mark.",
      "text": "Please bring[:] a pen and paper.",
      "explanation": "No colon after *bring*.",
      "form": "tap"
    },
    {
      "id": "colons-semicolons.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong mark.",
      "text": "I asked where the toilet was[?]",
      "explanation": "Indirect: full stop.",
      "form": "tap"
    },
    {
      "id": "colons-semicolons.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the mark that should be a colon.",
      "text": "There are three steps[;] plan, write, check.",
      "explanation": "A list: colon.",
      "form": "tap"
    },
    {
      "id": "colons-semicolons.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the comma that should be a semicolon.",
      "text": "The train was late[,] we took a taxi.",
      "explanation": "Semicolon (or full stop).",
      "form": "tap"
    },
    {
      "id": "colons-semicolons.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong mark.",
      "text": "Can you tell me what time it is[.] (asking someone)",
      "explanation": "A request: *?*",
      "form": "tap"
    },
    {
      "id": "colons-semicolons.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong mark.",
      "text": "We visited[:] Delhi, Agra and Jaipur.",
      "explanation": "No colon after *visited*.",
      "form": "tap"
    },
    {
      "id": "colons-semicolons.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Colon or semicolon?",
      "columns": [
        "colon",
        "semicolon"
      ],
      "rows": [
        {
          "label": "You need three things ___ water, food and a map.",
          "answer": [
            0
          ]
        },
        {
          "label": "It rained ___ we stayed in.",
          "answer": [
            1
          ]
        },
        {
          "label": "I know the answer ___ ask Priya.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "List/explanation: colon. Linked sentences: semicolon.",
      "form": "table"
    },
    {
      "id": "colons-semicolons.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Question mark or full stop?",
      "columns": [
        "?",
        "."
      ],
      "rows": [
        {
          "label": "Where are you",
          "answer": [
            0
          ]
        },
        {
          "label": "I don't know where you are",
          "answer": [
            1
          ]
        },
        {
          "label": "Could you call me",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Indirect questions: full stop.",
      "form": "table"
    },
    {
      "id": "colons-semicolons.p-sort-d",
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
          "label": "I have a plan: we start at six.",
          "answer": [
            0
          ]
        },
        {
          "label": "We need: chairs and tables.",
          "answer": [
            1
          ]
        },
        {
          "label": "It's late; let's go.",
          "answer": [
            0
          ]
        },
        {
          "label": "I wonder why he left?",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Colon after a complete sentence; indirect: full stop.",
      "form": "table"
    },
    {
      "id": "colons-semicolons.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Remove the colon and type it: *Please send: the report and the slides.*",
      "fields": [
        {
          "answers": [
            "Please send the report and the slides."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No colon after *send*.",
      "form": "fix"
    },
    {
      "id": "colons-semicolons.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the mark and type it: *I don't know what his name is?*",
      "fields": [
        {
          "answers": [
            "I don't know what his name is."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Indirect: full stop.",
      "form": "fix"
    },
    {
      "id": "colons-semicolons.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Join with a semicolon and type it: *It's raining. Take an umbrella.*",
      "fields": [
        {
          "answers": [
            "It's raining; take an umbrella."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Semicolon.",
      "form": "fix"
    },
    {
      "id": "colons-semicolons.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Use a colon and type it: *The kit has three parts, a base, a pole and a light.*",
      "fields": [
        {
          "answers": [
            "The kit has three parts: a base, a pole and a light."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Colon before the list.",
      "form": "fix"
    },
    {
      "id": "colons-semicolons.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the punctuation and type it: *We visited three cities; Delhi, Agra and Jaipur.*",
      "fields": [
        {
          "answers": [
            "We visited three cities: Delhi, Agra and Jaipur."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "A list: colon.",
      "form": "fix"
    },
    {
      "id": "colons-semicolons.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the punctuation and type it: *I worked hard, however I failed.*",
      "fields": [
        {
          "answers": [
            "I worked hard; however, I failed."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*; however,*",
      "form": "fix"
    },
    {
      "id": "colons-semicolons.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "When do you use a colon? Give an example. [2]",
      "modelAnswer": "After a complete sentence to introduce a list or explanation.\nFor example: Bring two things: a pen and your ID.",
      "form": "short"
    },
    {
      "id": "colons-semicolons.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "When do you use a semicolon? Give an example. [2]",
      "modelAnswer": "To join two closely linked complete sentences.\nFor example: The office is closed; we're working from home.",
      "form": "short"
    },
    {
      "id": "colons-semicolons.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why does *I'd like to know where the station is* end with a full stop? [3]",
      "modelAnswer": "It is an indirect question inside a statement.\nThe main sentence is I'd like to know, which is not a question.\nOnly direct questions end with a question mark.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// General English, notes then a workshop (docs/english.md). Lie / lay (and lie = say something untrue).

export const lieLay: Topic = {
  id: "lie-lay",
  ...usageLesson("lie-lay", {
    title: "Lie or lay?",
    summary: "Choosing between lie (to be flat, with no object: lie down) and lay (to put something down, with an object: lay the table), their tricky past forms (lie, lay, lain; lay, laid, laid), and lie meaning to say something untrue (lied).",
    notes: [
      {
        heading: "By itself, or putting something down?",
        text: "- **lie**: to be in a flat position, **by yourself**. No object. I'm going to **lie** down. The book is **lying** on the table. ✓\n- **lay**: to **put something** down flat. An object follows. **Lay** the baby on the bed. Hens **lay** eggs. **Lay** the table. ✓",
      },
      {
        heading: "The tricky forms",
        text: "- **lie** (be flat): lie, lying · yesterday **lay** · have **lain**\n- **lay** (put down): lay, laying · yesterday **laid** · have **laid**\n- **lie** (say something untrue): lie, lying · yesterday **lied** · have **lied**\nThe trap: the past of **lie** is **lay**. *Yesterday I **lay** on the beach.* ✓",
      },
      {
        heading: "Find the object",
        tone: "example",
        text: "*She ___ her coat on the chair.* (past) → object *her coat* → **laid**.\n*She ___ on the sofa all afternoon.* (past) → no object → **lay**.\n*He ___ about his age.* (past, untrue) → **lied**.",
      },
      { heading: "Memory trick", tone: "tip", text: "- **lay** = **place**: both have an **a**, and you place *something*.\n- People and things **lie** down by themselves; you **lay** something down." },
      { heading: "Common mistakes", tone: "mistake", text: "- *I'm going to lay down* → **lie** down\n- *She laid in bed all morning* → **lay** in bed\n- *Lie the cups on the tray* → **Lay** the cups\n- *Yesterday I lied on the beach* (resting) → **lay**" },
    ],
    sheet: {
      definitions: [
        { term: "lie (lay, lain)", meaning: "Be flat, no object: lie down; yesterday I lay down." },
        { term: "lay (laid, laid)", meaning: "Put something down, with an object: lay the table; she laid the book down." },
        { term: "lie (lied, lied)", meaning: "Say something untrue: he lied." },
      ],
      points: ["Object after the verb? lay.", "Resting yesterday? lay (past of lie).", "Saying something untrue? lied."],
      mistakes: ["lay down (now)", "laid in bed (resting)", "lie the cups", "lied on the beach (resting)"],
      tip: "lay = place: you lay *something*.",
    },
    choose: [
      { name: "lie", question: "I feel dizzy. I need to ___ down.", right: ["lie", "Yes. No object: *lie down*."], wrong: [["lay", "*lay* needs an object."], ["laid", "Wrong form."], ["lied", "That means said something untrue."]] },
      { name: "laid", question: "Last night she ___ her clothes out for the morning.", right: ["laid", "Yes. Past of *lay* with an object."], wrong: [["lay", "*lay* here would be the past of *lie* (no object)."], ["lied", "Means said something untrue."], ["lain", "Needs *had*, and no object."]] },
    ],
    message: {
      prompt: "Here's a message. Tap every sentence with a **lie / lay** mistake. There are 4.",
      segments: [
        err(1, "I had a headache yesterday, so I laid on the sofa all afternoon.", "Mistake: resting, no object, past of *lie*: **lay** on the sofa.", true),
        ok("My brother laid a blanket over me.", "Correct: *laid a blanket* (an object)."),
        err(2, "Then he said, \"Just lay still and rest.\"", "Mistake: no object, so **lie** still."),
        err(3, "Later Mum asked me to lie the table for dinner.", "Mistake: putting things down, so **lay** the table.", true),
        ok("I lied and said I was too tired, but she knew I wasn't.", "Correct: *lied* = said something untrue."),
        err(4, "Today my books are still laying on the floor where I left them.", "Mistake: no object, so **lying** on the floor."),
      ],
      ideas: ["laid on the sofa → lay", "lay still → lie still", "lie the table → lay", "books laying → lying"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *Our hens lie an egg every day.*", answers: ["Our hens lay an egg every day."], why: "An object (*an egg*): *lay*." },
      { name: "fix2", question: "Correct the sentence and type it: *He lied on the grass and looked at the clouds.*", answers: ["He lay on the grass and looked at the clouds."], why: "Resting, past of *lie*: *lay*." },
    ],
    teach: {
      prompt: "Teach it: how do you choose between lie and lay?",
      model: "Lie means to be in a flat position by yourself, with no object, as in 'lie down'; its past is lay and then lain. Lay means to put something down, so it needs an object, as in 'lay the table'; its past is laid. Lie meaning to say something untrue has the past lied. The trap is that yesterday I lay down uses lay as the past of lie.",
    },
    exam: {
      sort: { question: "Which form fits?", columns: ["lie / lying", "lay (past of lie)", "lay / laid (put down)"], rows: [["The cat is ___ in the sun.", 0], ["Yesterday I ___ awake for hours.", 1], ["She ___ the baby in its cot.", 2], ["Don't ___ on the wet grass.", 0]], why: "Object: lay/laid. No object now: lie; yesterday: lay." },
      tap: { question: "Tap the wrong word.", text: "Why don't you [lay] down for a while?", why: "No object: *lie down*." },
      fix: { question: "Correct the sentence and type it: *She laid in bed until noon.*", answers: ["She lay in bed until noon."], why: "Resting, past of *lie*: *lay*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "lie-lay.p-down",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "I'm tired. I'm going to ___ down.",
      "options": [
        {
          "text": "lay",
          "feedback": "Needs an object."
        },
        {
          "text": "laid",
          "feedback": "Wrong form."
        },
        {
          "text": "lie",
          "correct": true,
          "feedback": "Yes. No object."
        },
        {
          "text": "lied",
          "feedback": "Means said something untrue."
        }
      ]
    },
    {
      "id": "lie-lay.p-table",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Could you ___ the table for dinner?",
      "options": [
        {
          "text": "lay",
          "correct": true,
          "feedback": "Yes. An object: *the table*."
        },
        {
          "text": "lain",
          "feedback": "Wrong."
        },
        {
          "text": "lied",
          "feedback": "Wrong."
        },
        {
          "text": "lie",
          "feedback": "No object with *lie*."
        }
      ]
    },
    {
      "id": "lie-lay.p-past-lie",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Yesterday I ___ in bed until ten.",
      "options": [
        {
          "text": "laid",
          "feedback": "Past of *lay* (needs an object)."
        },
        {
          "text": "lied",
          "feedback": "Means said something untrue."
        },
        {
          "text": "lay",
          "correct": true,
          "feedback": "Yes. Past of *lie*."
        },
        {
          "text": "lain",
          "feedback": "Needs *had*."
        }
      ]
    },
    {
      "id": "lie-lay.p-eggs",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The hen ___ two eggs this morning.",
      "options": [
        {
          "text": "lied",
          "feedback": "Wrong."
        },
        {
          "text": "laid",
          "correct": true,
          "feedback": "Yes. Past of *lay*, with an object."
        },
        {
          "text": "lain",
          "feedback": "Wrong."
        },
        {
          "text": "lay",
          "feedback": "Past of *lie* (no object)."
        }
      ]
    },
    {
      "id": "lie-lay.p-untrue",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "He ___ about where he had been.",
      "options": [
        {
          "text": "lay",
          "feedback": "Past of *lie* (be flat)."
        },
        {
          "text": "lain",
          "feedback": "Wrong."
        },
        {
          "text": "laid",
          "feedback": "Past of *lay*."
        },
        {
          "text": "lied",
          "correct": true,
          "feedback": "Yes. Said something untrue."
        }
      ]
    },
    {
      "id": "lie-lay.p-lying",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Your shoes have laid in the hall.",
          "feedback": "No object: *lain*."
        },
        {
          "text": "Your shoes are lying in the hall.",
          "correct": true,
          "feedback": "Yes. No object."
        },
        {
          "text": "Your shoes are laying in the hall.",
          "feedback": "*lying*."
        },
        {
          "text": "Your shoes are lieing in the hall.",
          "feedback": "Spelt *lying*."
        }
      ]
    },
    {
      "id": "lie-lay.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "I need to [lay] down for a bit.",
      "explanation": "*lie* down.",
      "form": "tap"
    },
    {
      "id": "lie-lay.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "Please [lie] the plates on the table.",
      "explanation": "*lay*.",
      "form": "tap"
    },
    {
      "id": "lie-lay.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "Last night I [laid] awake for hours.",
      "explanation": "*lay* awake.",
      "form": "tap"
    },
    {
      "id": "lie-lay.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "Our chickens [lay] six eggs yesterday.",
      "explanation": "Past of *lay*: *laid*.",
      "form": "tap"
    },
    {
      "id": "lie-lay.p-tap-d1",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two wrong words.",
      "text": "She [laid] on the beach while I [lied] out the towels.",
      "explanation": "*lay* on the beach; *laid* out the towels.",
      "form": "tap"
    },
    {
      "id": "lie-lay.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "The papers were [laying] all over the floor.",
      "explanation": "*lying*.",
      "form": "tap"
    },
    {
      "id": "lie-lay.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "lie or lay (today)?",
      "columns": [
        "lie",
        "lay"
      ],
      "rows": [
        {
          "label": "___ the baby in the cot",
          "answer": [
            1
          ]
        },
        {
          "label": "___ in the sun",
          "answer": [
            0
          ]
        },
        {
          "label": "___ a carpet",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Object: lay.",
      "form": "table"
    },
    {
      "id": "lie-lay.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which past form?",
      "columns": [
        "lay",
        "laid",
        "lied"
      ],
      "rows": [
        {
          "label": "I ___ on the sofa all day.",
          "answer": [
            0
          ]
        },
        {
          "label": "She ___ her bag on the chair.",
          "answer": [
            1
          ]
        },
        {
          "label": "He ___ to his teacher.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "lie→lay; lay→laid; lie (untrue)→lied.",
      "form": "table"
    },
    {
      "id": "lie-lay.p-sort-d",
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
          "label": "The dog lay by the fire.",
          "answer": [
            0
          ]
        },
        {
          "label": "I laid down after lunch.",
          "answer": [
            1
          ]
        },
        {
          "label": "She laid the book on the desk.",
          "answer": [
            0
          ]
        },
        {
          "label": "Lie the cups on the tray.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Object: lay/laid.",
      "form": "table"
    },
    {
      "id": "lie-lay.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *Lay down and rest.*",
      "fields": [
        {
          "answers": [
            "Lie down and rest."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Lie*.",
      "form": "fix"
    },
    {
      "id": "lie-lay.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *Lie your coat on the bed.*",
      "fields": [
        {
          "answers": [
            "Lay your coat on the bed."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Lay*.",
      "form": "fix"
    },
    {
      "id": "lie-lay.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *Yesterday I laid on the grass.*",
      "fields": [
        {
          "answers": [
            "Yesterday I lay on the grass."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*lay*.",
      "form": "fix"
    },
    {
      "id": "lie-lay.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *The keys are laying on the table.*",
      "fields": [
        {
          "answers": [
            "The keys are lying on the table."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*lying*.",
      "form": "fix"
    },
    {
      "id": "lie-lay.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *He laid in the hammock while she lay the table.*",
      "fields": [
        {
          "answers": [
            "He lay in the hammock while she laid the table."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*lay*; *laid*.",
      "form": "fix"
    },
    {
      "id": "lie-lay.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *She lay about her age.*",
      "fields": [
        {
          "answers": [
            "She lied about her age."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Untrue: *lied*.",
      "form": "fix"
    },
    {
      "id": "lie-lay.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain the difference between *lie* and *lay*. [2]",
      "modelAnswer": "Lie means to be in a flat position by yourself, with no object.\nLay means to put something down, so it has an object.",
      "form": "short"
    },
    {
      "id": "lie-lay.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give the past forms of *lie* (be flat), *lay* and *lie* (say something untrue). [2]",
      "modelAnswer": "Lie becomes lay, and lay becomes laid.\nLie meaning say something untrue becomes lied.",
      "form": "short"
    },
    {
      "id": "lie-lay.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why is *Yesterday I lay in bed* correct, and how is it different from *Yesterday I laid the book down*? [3]",
      "modelAnswer": "Lay is the past of lie, meaning to be flat, with no object.\nLaid is the past of lay, meaning to put something down.\nIn the second sentence the book is the object, so laid is used.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

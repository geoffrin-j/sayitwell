import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// General English, notes then a workshop (docs/english.md). Borrow / lend.

export const borrowLend: Topic = {
  id: "borrow-lend",
  ...usageLesson("borrow-lend", {
    title: "Borrow or lend?",
    summary: "Choosing between borrow (to take something for a while from someone) and lend (to give something for a while to someone), with the patterns borrow from and lend to, and the past form lent.",
    notes: [
      {
        heading: "Which way does it go?",
        text: "- **borrow**: you **take** something for a while **from** someone. Can I **borrow** your pen? I **borrowed** a book **from** the library. ✓\n- **lend**: you **give** something for a while **to** someone. Can you **lend** me your pen? She **lent** her bike **to** her brother. ✓\nThe thing goes the same way; the verb depends on who's doing it.",
      },
      {
        heading: "Patterns and forms",
        text: "- **borrow** something **from** someone · borrow / borrowed / borrowed\n- **lend** someone something, or **lend** something **to** someone · lend / **lent** / **lent**\n- ✗ *lended*. ✗ *Can you borrow me…?*",
      },
      {
        heading: "Same event, two ways",
        tone: "example",
        text: "Ana gives Ben her calculator for the test.\n- **Ben borrowed** the calculator **from** Ana.\n- **Ana lent** the calculator **to** Ben. / **Ana lent Ben** the calculator.\nTo ask: *Can I **borrow** your calculator?* or *Can you **lend** me your calculator?*",
      },
      { heading: "Memory trick", tone: "tip", text: "- **Borrow** brings it to **me**: **B**orrow = **B**ring.\n- **Lend** sends it away: **L**end = **L**eave my hands." },
      { heading: "Common mistakes", tone: "mistake", text: "- *Can you borrow me some money?* → **lend** me\n- *I lent a book from the library* → **borrowed**\n- *She lended me her phone* → **lent**\n- *Can I lend your charger?* → **borrow**" },
    ],
    sheet: {
      definitions: [
        { term: "borrow", meaning: "Take for a while from someone: borrow it from her." },
        { term: "lend", meaning: "Give for a while to someone: lend me it / lend it to me. Past: lent." },
      ],
      points: ["Can I borrow…? = Can you lend me…?", "borrow from; lend to.", "lend → lent (never *lended*)."],
      mistakes: ["borrow me", "lent from the library", "lended", "Can I lend your charger?"],
      tip: "Taking it? borrow. Giving it? lend.",
    },
    choose: [
      { name: "lend", question: "Could you ___ me your notes?", right: ["lend", "Yes. You give them to me."], wrong: [["borrow", "*borrow me* is wrong."], ["lent", "Wrong form after *could you*."], ["borrowed", "Wrong form and verb."]] },
      { name: "borrow", question: "Can I ___ your umbrella?", right: ["borrow", "Yes. I take it for a while."], wrong: [["lend", "*I lend your umbrella* means I give it: wrong."], ["lent", "Wrong form."], ["loan", "Not used like this in British English."]] },
    ],
    message: {
      prompt: "Here's a message. Tap every sentence with a **borrow / lend** mistake. There are 4.",
      segments: [
        err(1, "Hi Sam, could you borrow me your tennis racket on Saturday?", "Mistake: you give it to me, so **lend** me.", true),
        ok("Mine broke, and I don't want to buy a new one yet.", "Correct."),
        err(2, "Last week Priya lended me hers, but she needs it back now.", "Mistake: the past of lend is **lent**."),
        ok("I'll give it back on Sunday, I promise.", "Correct."),
        err(3, "By the way, did you lend that book from the library?", "Mistake: taking from the library, so **borrow**.", true),
        err(4, "If you've finished, can I lend it after you?", "Mistake: I'd take it, so **borrow** it."),
      ],
      ideas: ["borrow me → lend me", "lended → lent", "lend from the library → borrow", "can I lend it → borrow"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *My uncle borrowed me his car.*", answers: ["My uncle lent me his car."], why: "He gave it to me: *lent*." },
      { name: "fix2", question: "Correct the sentence and type it: *Can I lend your phone charger?*", answers: ["Can I borrow your phone charger?"], why: "I'd take it: *borrow*." },
    ],
    teach: {
      prompt: "Teach it: how do you choose between borrow and lend?",
      model: "Borrow means to take something for a while from someone, as in 'Can I borrow your pen?' or 'I borrowed a book from the library'. Lend means to give something for a while to someone, as in 'Can you lend me your pen?'. The past of lend is lent, never lended. Ask whether you are taking it, which is borrow, or giving it, which is lend.",
    },
    exam: {
      sort: { question: "borrow or lend?", columns: ["borrow", "lend"], rows: [["Can you ___ me a pencil?", 1], ["I ___ books from the library.", 0], ["She'll ___ her notes to me.", 1], ["May I ___ your ruler?", 0]], why: "Taking: borrow. Giving: lend." },
      tap: { question: "Tap the wrong word.", text: "Could you [borrow] me some money until Friday?", why: "Giving to me: *lend*." },
      fix: { question: "Correct the sentence and type it: *She lended her bike to me.*", answers: ["She lent her bike to me.", "She lent me her bike."], why: "Past of lend: *lent*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "borrow-lend.p-can-i",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Can I ___ your eraser?",
      "options": [
        {
          "text": "borrowed",
          "feedback": "Wrong form."
        },
        {
          "text": "borrow",
          "correct": true,
          "feedback": "Yes. I take it for a while."
        },
        {
          "text": "lent",
          "feedback": "Wrong form."
        },
        {
          "text": "lend",
          "feedback": "*I lend your eraser* means I give it."
        }
      ]
    },
    {
      "id": "borrow-lend.p-can-you",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Can you ___ me your eraser?",
      "options": [
        {
          "text": "lend",
          "correct": true,
          "feedback": "Yes. You give it to me."
        },
        {
          "text": "borrow",
          "feedback": "*borrow me* is wrong."
        },
        {
          "text": "lent",
          "feedback": "Wrong form."
        },
        {
          "text": "loan",
          "feedback": "Not used like this in British English."
        }
      ]
    },
    {
      "id": "borrow-lend.p-past",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "She ___ me her bike last week.",
      "options": [
        {
          "text": "lent",
          "correct": true,
          "feedback": "Yes. Past of *lend*."
        },
        {
          "text": "lend",
          "feedback": "Needs the past."
        },
        {
          "text": "borrowed",
          "feedback": "*borrowed me* is wrong."
        },
        {
          "text": "lended",
          "feedback": "Not a word."
        }
      ]
    },
    {
      "id": "borrow-lend.p-library",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "I ___ three books from the library.",
      "options": [
        {
          "text": "lent",
          "feedback": "The library lends; you borrow."
        },
        {
          "text": "lend",
          "feedback": "Wrong verb and tense."
        },
        {
          "text": "lended",
          "feedback": "Not a word."
        },
        {
          "text": "borrowed",
          "correct": true,
          "feedback": "Yes. Taken from the library."
        }
      ]
    },
    {
      "id": "borrow-lend.p-from",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "He borrowed his brother some money.",
          "feedback": "*borrow from*."
        },
        {
          "text": "He lent some money from his brother.",
          "feedback": "*borrow from*."
        },
        {
          "text": "He lended some money to his brother.",
          "feedback": "*lent*."
        },
        {
          "text": "He borrowed some money from his brother.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "borrow-lend.p-to",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "She borrowed her notes to me.",
          "feedback": "*lent to*."
        },
        {
          "text": "She lended me her notes.",
          "feedback": "*lent*."
        },
        {
          "text": "She lent her notes from me.",
          "feedback": "*lent to*."
        },
        {
          "text": "She lent her notes to me.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "borrow-lend.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "Could you [borrow] me a pen?",
      "explanation": "*lend* me.",
      "form": "tap"
    },
    {
      "id": "borrow-lend.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "Can I [lend] your phone for a minute?",
      "explanation": "*borrow*.",
      "form": "tap"
    },
    {
      "id": "borrow-lend.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "My friend [lended] me his jacket.",
      "explanation": "*lent*.",
      "form": "tap"
    },
    {
      "id": "borrow-lend.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "I [lent] this book from the library.",
      "explanation": "*borrowed*.",
      "form": "tap"
    },
    {
      "id": "borrow-lend.p-tap-d1",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two wrong words.",
      "text": "I [lent] a calculator from Ana because she [borrowed] it to me.",
      "explanation": "*borrowed*; *lent*.",
      "form": "tap"
    },
    {
      "id": "borrow-lend.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "Banks [borrow] money to people who want to buy houses.",
      "explanation": "*lend*.",
      "form": "tap"
    },
    {
      "id": "borrow-lend.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "borrow or lend?",
      "columns": [
        "borrow",
        "lend"
      ],
      "rows": [
        {
          "label": "Can I ___ your bike?",
          "answer": [
            0
          ]
        },
        {
          "label": "Can you ___ me your bike?",
          "answer": [
            1
          ]
        },
        {
          "label": "___ a book from the library",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Taking: borrow; giving: lend.",
      "form": "table"
    },
    {
      "id": "borrow-lend.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which past form?",
      "columns": [
        "borrowed",
        "lent"
      ],
      "rows": [
        {
          "label": "She ___ me her umbrella.",
          "answer": [
            1
          ]
        },
        {
          "label": "I ___ his umbrella.",
          "answer": [
            0
          ]
        },
        {
          "label": "They ___ money from the bank.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "lend → lent.",
      "form": "table"
    },
    {
      "id": "borrow-lend.p-sort-d",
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
          "label": "I'll lend you my notes.",
          "answer": [
            0
          ]
        },
        {
          "label": "Can you borrow me some money?",
          "answer": [
            1
          ]
        },
        {
          "label": "She lended me a pen.",
          "answer": [
            1
          ]
        },
        {
          "label": "I borrowed a ladder from my neighbour.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "borrow from; lend → lent.",
      "form": "table"
    },
    {
      "id": "borrow-lend.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *Can you borrow me your ruler?*",
      "fields": [
        {
          "answers": [
            "Can you lend me your ruler?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*lend*.",
      "form": "fix"
    },
    {
      "id": "borrow-lend.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *Can I lend your ruler?*",
      "fields": [
        {
          "answers": [
            "Can I borrow your ruler?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*borrow*.",
      "form": "fix"
    },
    {
      "id": "borrow-lend.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *He lended me his book.*",
      "fields": [
        {
          "answers": [
            "He lent me his book."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*lent*.",
      "form": "fix"
    },
    {
      "id": "borrow-lend.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *I lent a film from my friend.*",
      "fields": [
        {
          "answers": [
            "I borrowed a film from my friend."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*borrowed from*.",
      "form": "fix"
    },
    {
      "id": "borrow-lend.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *She borrowed me her car and I lended her my bike.*",
      "fields": [
        {
          "answers": [
            "She lent me her car and I lent her my bike."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*lent*; *lent*.",
      "form": "fix"
    },
    {
      "id": "borrow-lend.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *The bank borrowed us the money.*",
      "fields": [
        {
          "answers": [
            "The bank lent us the money."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*lent*.",
      "form": "fix"
    },
    {
      "id": "borrow-lend.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain the difference between *borrow* and *lend*. [2]",
      "modelAnswer": "Borrow means to take something for a while from someone.\nLend means to give something for a while to someone.",
      "form": "short"
    },
    {
      "id": "borrow-lend.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Rewrite *Can I borrow your pen?* using *lend*, and explain why the meaning is the same. [2]",
      "modelAnswer": "Can you lend me your pen?\nThe pen moves the same way; only the person doing the action changes.",
      "form": "short"
    },
    {
      "id": "borrow-lend.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Describe one event (a friend gives you a book for a week) in two sentences, one with *borrow* and one with *lend*, and name the past form of *lend*. [3]",
      "modelAnswer": "I borrowed a book from my friend for a week.\nMy friend lent me a book for a week.\nThe past form of lend is lent, not lended.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

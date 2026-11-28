import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// General English, notes then a workshop (docs/english.md). Be able to (vs can / could).

export const beAbleTo: Topic = {
  id: "be-able-to",
  ...usageLesson("be-able-to", {
    title: "Be able to",
    summary: "Using be able to where can and could won't work (after will, might, have and to), and choosing between could and was able to / managed to for one successful action in the past.",
    notes: [
      {
        heading: "When can won't work",
        text: "*Can* has only two forms (*can*, *could*), and it can't follow another modal or *to*. Use **be able to** instead:\n- Future: I**'ll be able to** drive next year. ✓ (✗ *will can*)\n- After another modal: She **might be able to** help. ✓ (✗ *might can*)\n- Present perfect: I **haven't been able to** sleep. ✓ (✗ *haven't could*)\n- After *to*: I hope **to be able to** come. ✓ (✗ *to can*)\n- As *-ing*: **Being able to** swim is useful. ✓",
      },
      {
        heading: "Past: could or was able to?",
        text: "- **could**: a **general** ability in the past. When I was ten, I **could** run fast. ✓\n- **was able to / managed to**: **one successful** action on a particular occasion. The door was stuck, but I **was able to** open it. ✓ (✗ *I could open it* for that one time)\n- **couldn't** works for both: I **couldn't** open it. ✓",
      },
      {
        heading: "Which one?",
        tone: "example",
        text: "*The exam was hard, but I ___ finish it.* → one occasion, success → **was able to** / **managed to**.\n*My grandmother ___ speak five languages when she was young.* → general ability → **could**.\n*Next week I ___ visit you.* → future → **will be able to**.",
      },
      { heading: "Memory trick", tone: "tip", text: "- Need *can* in a tense it doesn't have? Use **be able to**.\n- One success on one day? **was able to** or **managed to**, not *could*." },
      { heading: "Common mistakes", tone: "mistake", text: "- *I will can* → **I will be able to**\n- *She might can* → **might be able to**\n- *I haven't could* → **haven't been able to**\n- *Yesterday I could win the race* (one success) → **was able to win**" },
    ],
    sheet: {
      definitions: [
        { term: "be able to", meaning: "Ability in forms can doesn't have: will be able to, might be able to, have been able to, to be able to." },
        { term: "was able to / managed to", meaning: "One successful action on a particular occasion in the past." },
      ],
      points: ["General past ability: could.", "One past success: was able to / managed to.", "Negative: couldn't works for both."],
      mistakes: ["will can", "might can", "haven't could", "could (for one success)"],
      tip: "No modal after a modal: *will be able to*, never *will can*.",
    },
    choose: [
      { name: "future", question: "After this course, you ___ build your own website.", right: ["will be able to", "Yes. Future ability."], wrong: [["will can", "Two modals can't go together."], ["can to", "No *to* after *can*."], ["could will", "Wrong order and form."]] },
      { name: "occasion", question: "The road was blocked, but we ___ find another way.", right: ["were able to", "Yes. One success on one occasion."], wrong: [["could", "*could* is for general ability."], ["can", "Wrong tense."], ["will be able to", "Wrong time."]] },
    ],
    message: {
      prompt: "Here's a message. Tap every sentence with a **can / could / be able to** mistake. There are 4.",
      segments: [
        ok("When I was younger, I could climb trees easily.", "Correct: general past ability.", true),
        err(1, "Last week I hurt my knee, and I haven't could walk properly since.", "Mistake: present perfect, so **haven't been able to** walk."),
        err(2, "The doctor says I will can play football again in a month.", "Mistake: future, so **will be able to** play."),
        err(3, "Yesterday my knee was very sore, but I could finish my exam.", "Mistake: one success on one occasion, so **was able to** (or **managed to**) finish.", true),
        ok("I couldn't stand up for long, though.", "Correct: *couldn't* works for one occasion too."),
        err(4, "I hope to can come to your party next week.", "Mistake: after *to*, **to be able to** come."),
      ],
      ideas: ["haven't could walk → haven't been able to", "will can play → will be able to", "could finish (one success) → was able to", "to can come → to be able to"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *She might can lend us her car.*", answers: ["She might be able to lend us her car."], why: "After *might*: *be able to*." },
      { name: "fix2", question: "Correct the sentence and type it: *The fire spread quickly, but everyone could escape.*", answers: ["The fire spread quickly, but everyone was able to escape.", "The fire spread quickly, but everyone managed to escape."], why: "One success: *was able to* / *managed to*." },
    ],
    teach: {
      prompt: "Teach it: when do you use be able to instead of can or could?",
      model: "Can only has the forms can and could, and it can't follow another modal or to, so for other forms use be able to: will be able to, might be able to, have been able to, to be able to. In the past, use could for a general ability, but was able to or managed to for one successful action on a particular occasion. Couldn't works for both.",
    },
    exam: {
      sort: { question: "Which form fits?", columns: ["could", "was / were able to", "will be able to"], rows: [["As a child, she ___ draw beautifully.", 0], ["Tomorrow you ___ see the results.", 2], ["It was dark, but we ___ find the tent.", 1], ["My dad ___ juggle when he was young.", 0]], why: "General past: could. One success: was able to. Future: will be able to." },
      tap: { question: "Tap the wrong word.", text: "I haven't [could] call you this week.", why: "*haven't been able to*." },
      fix: { question: "Correct the sentence and type it: *You will can see the sea from your room.*", answers: ["You will be able to see the sea from your room."], why: "*will be able to*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "be-able-to.p-future",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Next year I ___ drive.",
      "options": [
        {
          "text": "will be able to",
          "correct": true,
          "feedback": "Yes. Future ability."
        },
        {
          "text": "could will",
          "feedback": "Wrong."
        },
        {
          "text": "will can",
          "feedback": "Two modals can't go together."
        },
        {
          "text": "can to",
          "feedback": "No *to* after *can*."
        }
      ]
    },
    {
      "id": "be-able-to.p-general",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "When she was young, my aunt ___ dance beautifully.",
      "options": [
        {
          "text": "is able to",
          "feedback": "Wrong tense: this is the past."
        },
        {
          "text": "can",
          "feedback": "Wrong tense."
        },
        {
          "text": "could",
          "correct": true,
          "feedback": "Yes. General past ability."
        },
        {
          "text": "will be able to",
          "feedback": "Wrong time."
        }
      ]
    },
    {
      "id": "be-able-to.p-perfect",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "I ___ sleep well recently.",
      "options": [
        {
          "text": "can't been",
          "feedback": "Not a form."
        },
        {
          "text": "haven't been able to",
          "correct": true,
          "feedback": "Yes. Present perfect."
        },
        {
          "text": "haven't could",
          "feedback": "*could* has no perfect form."
        },
        {
          "text": "couldn't have",
          "feedback": "Changes the meaning."
        }
      ]
    },
    {
      "id": "be-able-to.p-one-time",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The lock was stiff, but in the end I ___ open it.",
      "options": [
        {
          "text": "could",
          "feedback": "Not for one particular success."
        },
        {
          "text": "can",
          "feedback": "Wrong tense."
        },
        {
          "text": "was able to",
          "correct": true,
          "feedback": "Yes. One success on one occasion."
        },
        {
          "text": "will be able to",
          "feedback": "Wrong time."
        }
      ]
    },
    {
      "id": "be-able-to.p-modal",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "You might be able to get a ticket at the door.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "You can might get a ticket.",
          "feedback": "Two modals."
        },
        {
          "text": "You might can get a ticket at the door.",
          "feedback": "No modal after a modal."
        },
        {
          "text": "You might able to get a ticket.",
          "feedback": "Missing *be*."
        }
      ]
    },
    {
      "id": "be-able-to.p-managed",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which sentence is correct?",
      "options": [
        {
          "text": "Despite the storm, the pilot can land safely.",
          "feedback": "Wrong tense."
        },
        {
          "text": "Despite the storm, the pilot will can land safely.",
          "feedback": "Two modals."
        },
        {
          "text": "Despite the storm, the pilot managed to land safely.",
          "correct": true,
          "feedback": "Yes. One success."
        },
        {
          "text": "Despite the storm, the pilot could land safely.",
          "feedback": "For one success: *managed to* / *was able to*."
        }
      ]
    },
    {
      "id": "be-able-to.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "Soon you will [can] read on your own.",
      "explanation": "*will be able to*.",
      "form": "tap"
    },
    {
      "id": "be-able-to.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "I hope to [can] help you.",
      "explanation": "*to be able to*.",
      "form": "tap"
    },
    {
      "id": "be-able-to.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "She hasn't [could] find a job yet.",
      "explanation": "*hasn't been able to*.",
      "form": "tap"
    },
    {
      "id": "be-able-to.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "They might [can] come tomorrow.",
      "explanation": "*might be able to*.",
      "form": "tap"
    },
    {
      "id": "be-able-to.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "The road was icy, but we [could] reach the village before dark.",
      "explanation": "One success: *were able to*.",
      "form": "tap"
    },
    {
      "id": "be-able-to.p-tap-d2",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two wrong words.",
      "text": "I haven't [could] call, but I will [can] visit soon.",
      "explanation": "*been able to*; *be able to*.",
      "form": "tap"
    },
    {
      "id": "be-able-to.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "can or be able to?",
      "columns": [
        "can",
        "be able to"
      ],
      "rows": [
        {
          "label": "I ___ swim. (now)",
          "answer": [
            0
          ]
        },
        {
          "label": "I will ___ swim.",
          "answer": [
            1
          ]
        },
        {
          "label": "I'd like to ___ swim.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "After *will* and *to*: be able to.",
      "form": "table"
    },
    {
      "id": "be-able-to.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "could or was able to?",
      "columns": [
        "could",
        "was able to"
      ],
      "rows": [
        {
          "label": "As a child, he ___ sing well.",
          "answer": [
            0
          ]
        },
        {
          "label": "The test was hard, but he ___ pass it.",
          "answer": [
            1
          ]
        },
        {
          "label": "She ___ read at four.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "General: could. One success: was able to.",
      "form": "table"
    },
    {
      "id": "be-able-to.p-sort-d",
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
          "label": "Being able to cook is useful.",
          "answer": [
            0
          ]
        },
        {
          "label": "I must can finish this.",
          "answer": [
            1
          ]
        },
        {
          "label": "We couldn't open the door.",
          "answer": [
            0
          ]
        },
        {
          "label": "He has could drive for years.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "No modal after a modal; *has been able to*.",
      "form": "table"
    },
    {
      "id": "be-able-to.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *I will can come later.*",
      "fields": [
        {
          "answers": [
            "I will be able to come later."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*will be able to*.",
      "form": "fix"
    },
    {
      "id": "be-able-to.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *We hope to can win.*",
      "fields": [
        {
          "answers": [
            "We hope to be able to win."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*to be able to*.",
      "form": "fix"
    },
    {
      "id": "be-able-to.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *I haven't could finish it.*",
      "fields": [
        {
          "answers": [
            "I haven't been able to finish it."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*haven't been able to*.",
      "form": "fix"
    },
    {
      "id": "be-able-to.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *She might can help.*",
      "fields": [
        {
          "answers": [
            "She might be able to help."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*might be able to*.",
      "form": "fix"
    },
    {
      "id": "be-able-to.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *The climbers could reach the top yesterday despite the wind.*",
      "fields": [
        {
          "answers": [
            "The climbers were able to reach the top yesterday despite the wind."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "One success: *were able to*.",
      "form": "fix"
    },
    {
      "id": "be-able-to.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *He must can speak French for this job.*",
      "fields": [
        {
          "answers": [
            "He must be able to speak French for this job."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*must be able to*.",
      "form": "fix"
    },
    {
      "id": "be-able-to.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why do we say *I will be able to swim* and not *I will can swim*? [2]",
      "modelAnswer": "Two modal verbs like will and can cannot go together.\nBe able to gives can a future form: will be able to.",
      "form": "short"
    },
    {
      "id": "be-able-to.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two forms of *be able to* that *can* doesn't have, with examples. [2]",
      "modelAnswer": "The present perfect, e.g. I haven't been able to sleep.\nAfter to, e.g. I hope to be able to come.",
      "form": "short"
    },
    {
      "id": "be-able-to.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain the difference between *I could swim* and *I was able to swim to the shore*. [3]",
      "modelAnswer": "Could describes a general ability in the past.\nWas able to describes one successful action on a particular occasion.\nSo for a single success, could is not used; was able to or managed to is.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

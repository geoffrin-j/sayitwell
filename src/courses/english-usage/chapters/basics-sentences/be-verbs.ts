import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 0 (Start here: the basics). The verb "be": am / is / are, was / were.

export const beVerbs: Topic = {
  id: "be-verbs",
  ...usageLesson("be-verbs", {
    title: "am, is, are: I am ready",
    summary: "Using the verb be: I am, he/she/it is, we/you/they are, and was/were for the past; never leaving it out (She is happy, not She happy), and short forms (I'm, she's, they're).",
    notes: [
      {
        heading: "The three forms",
        text: "|Who|Present|Past\n|I|**am**|**was**\n|he, she, it, Ravi, my phone|**is**|**was**\n|we, you, they, my friends|**are**|**were**",
      },
      {
        heading: "Don't leave it out",
        tone: "tip",
        text: "In many Indian languages you can say *She happy* or *He in office*. English needs **am / is / are** to join the person to the description or place:\n- *She happy.* ✗ → **She is happy.** ✓\n- *He in office.* ✗ → **He is in the office.** ✓\n- *I ready.* ✗ → **I am ready.** ✓",
      },
      {
        heading: "Short forms",
        text: "In speaking and friendly messages, join them:\n- I am → **I'm**\n- she is → **she's**, it is → **it's**\n- we are → **we're**, they are → **they're**\n- is not → **isn't**, are not → **aren't**, I am not → **I'm not**",
      },
      {
        heading: "Past: was and were",
        text: "- I **was** tired yesterday.\n- The shop **was** closed.\n- We **were** late. They **were** at home.\nUse **was** with I, he, she, it; **were** with we, you, they.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *My mother teacher* → **My mother is a teacher**\n- *They is coming* → **They are coming**\n- *We was late* → **We were late**\n- *I am agree* → **I agree** (agree is already the action)",
      },
    ],
    sheet: {
      definitions: [{ term: "be", meaning: "am / is / are (now), was / were (past): joins a person to what they are, how they are or where they are." }],
      points: ["I am; he/she/it is; we/you/they are.", "I/he/she/it was; we/you/they were.", "Never leave it out: She is happy."],
      mistakes: ["She happy", "They is", "We was", "I am agree"],
      tip: "Describing someone or saying where they are? You need am, is or are.",
    },
    choose: [
      { name: "are", question: "My friends ___ at the cinema.", right: ["are", "Yes: *friends* = they → are."], wrong: [["is", "*friends* is more than one."], ["am", "Only with *I*."], ["be", "Use a form: are."]] },
      { name: "missing", question: "Which is correct?", right: ["My brother is a nurse.", "Yes."], wrong: [["My brother nurse.", "Missing *is a*."], ["My brother is nurse.", "Needs *a*: a nurse."], ["My brother are a nurse.", "One brother → is."]] },
    ],
    message: {
      prompt: "A message to a new colleague. Tap every sentence with a mistake in **am / is / are / was / were**. There are 4.",
      segments: [
        ok("Hi Meera,", "Correct.", true),
        err(1, "I very happy to meet you today.", "Mistake: **I am very happy** / **I'm very happy**."),
        ok("Our team is small but friendly.", "Correct."),
        err(2, "The manager in a meeting now.", "Mistake: **The manager is in a meeting.**", true),
        err(3, "We was all new last year too.", "Mistake: **We were**."),
        err(4, "The lunch timings is on the notice board.", "Mistake: **The lunch timings are**."),
        ok("See you tomorrow!", "Correct."),
      ],
      ideas: ["I am very happy", "The manager is in a meeting", "We were", "timings are"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *She very tired today.*", answers: ["She is very tired today.", "She's very tired today."], why: "Add *is*." },
      { name: "fix2", question: "Correct the sentence and type it: *They was at home yesterday.*", answers: ["They were at home yesterday."], why: "*they* → were." },
    ],
    teach: {
      prompt: "Teach it: when do we use am, is and are, and why can't we leave them out?",
      model: "We use am with I, is with he, she, it or one thing, and are with we, you, they or more than one. In the past, was goes with I, he, she and it, and were with we, you and they. English always needs one of them to join a person to a description or a place, so we say 'She is happy' and 'He is in the office', never 'She happy'.",
    },
    exam: {
      sort: { question: "Which word fits?", columns: ["am", "is", "are"], rows: [["I ___ hungry.", 0], ["The bus ___ late.", 1], ["You ___ right.", 2], ["My parents ___ in Kochi.", 2]], why: "I am; one thing is; we/you/they are." },
      tap: { question: "Tap the wrong word.", text: "The children [was] in the garden.", why: "*children* → were." },
      fix: { question: "Correct the sentence and type it: *My office near the station.*", answers: ["My office is near the station."], why: "Add *is*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "be-verbs.p-am",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "I ___ from Assam.",
      "options": [
        {
          "text": "is",
          "feedback": "Only with he/she/it."
        },
        {
          "text": "am",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "are",
          "feedback": "With we/you/they."
        },
        {
          "text": "be",
          "feedback": "Use a form: am."
        }
      ]
    },
    {
      "id": "be-verbs.p-is",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The shop ___ closed today.",
      "options": [
        {
          "text": "be",
          "feedback": "Use a form."
        },
        {
          "text": "am",
          "feedback": "Only with I."
        },
        {
          "text": "is",
          "correct": true,
          "feedback": "Yes: one thing → is."
        },
        {
          "text": "are",
          "feedback": "One shop → is."
        }
      ]
    },
    {
      "id": "be-verbs.p-missing",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "She doctor.",
          "feedback": "Missing *is a*."
        },
        {
          "text": "She are a doctor.",
          "feedback": "*she* → is."
        },
        {
          "text": "She is a doctor.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "She is doctor.",
          "feedback": "Needs *a*."
        }
      ]
    },
    {
      "id": "be-verbs.p-were",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "We ___ late for the meeting yesterday.",
      "options": [
        {
          "text": "were",
          "correct": true,
          "feedback": "Yes: we → were."
        },
        {
          "text": "are",
          "feedback": "*yesterday* is past."
        },
        {
          "text": "was",
          "feedback": "*we* → were."
        },
        {
          "text": "is",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "be-verbs.p-place",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "My keys on the table.",
          "feedback": "Missing *are*."
        },
        {
          "text": "My keys am on the table.",
          "feedback": "Wrong."
        },
        {
          "text": "My keys is on the table.",
          "feedback": "*keys* → are."
        },
        {
          "text": "My keys are on the table.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "be-verbs.p-agree",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I am agree with you.",
          "feedback": "No *am* before *agree*."
        },
        {
          "text": "I am agreeing with you.",
          "feedback": "Not used like this."
        },
        {
          "text": "I agree with you.",
          "correct": true,
          "feedback": "Yes: *agree* is the action."
        },
        {
          "text": "I agreed with you now.",
          "feedback": "Wrong tense."
        }
      ]
    },
    {
      "id": "be-verbs.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "They [is] my friends.",
      "explanation": "*They are*.",
      "form": "tap"
    },
    {
      "id": "be-verbs.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "I [is] ready.",
      "explanation": "*I am*.",
      "form": "tap"
    },
    {
      "id": "be-verbs.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "We [was] very happy.",
      "explanation": "*We were*.",
      "form": "tap"
    },
    {
      "id": "be-verbs.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "The rooms [is] clean.",
      "explanation": "*rooms* → are.",
      "form": "tap"
    },
    {
      "id": "be-verbs.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the extra word.",
      "text": "I [am] know the answer.",
      "explanation": "*I know the answer.*",
      "form": "tap"
    },
    {
      "id": "be-verbs.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "My parents [was] in Chennai last week.",
      "explanation": "*were*.",
      "form": "tap"
    },
    {
      "id": "be-verbs.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which word fits?",
      "columns": [
        "am",
        "is",
        "are"
      ],
      "rows": [
        {
          "label": "I ___ tired.",
          "answer": [
            0
          ]
        },
        {
          "label": "He ___ tired.",
          "answer": [
            1
          ]
        },
        {
          "label": "We ___ tired.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "I am; he is; we are.",
      "form": "table"
    },
    {
      "id": "be-verbs.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "was or were?",
      "columns": [
        "was",
        "were"
      ],
      "rows": [
        {
          "label": "I ___ at home.",
          "answer": [
            0
          ]
        },
        {
          "label": "They ___ at home.",
          "answer": [
            1
          ]
        },
        {
          "label": "The film ___ long.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "I/he/she/it was; we/you/they were.",
      "form": "table"
    },
    {
      "id": "be-verbs.p-sort-d",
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
          "label": "She is in the office.",
          "answer": [
            0
          ]
        },
        {
          "label": "She in the office.",
          "answer": [
            1
          ]
        },
        {
          "label": "You were right.",
          "answer": [
            0
          ]
        },
        {
          "label": "I am agree.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Never leave *be* out; no *am* before *agree*.",
      "form": "table"
    },
    {
      "id": "be-verbs.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *He happy.*",
      "fields": [
        {
          "answers": [
            "He is happy.",
            "He's happy."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Add *is*.",
      "form": "fix"
    },
    {
      "id": "be-verbs.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *We is ready.*",
      "fields": [
        {
          "answers": [
            "We are ready.",
            "We're ready."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*we* → are.",
      "form": "fix"
    },
    {
      "id": "be-verbs.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *The children was tired.*",
      "fields": [
        {
          "answers": [
            "The children were tired."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*children* → were.",
      "form": "fix"
    },
    {
      "id": "be-verbs.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *My sister a teacher.*",
      "fields": [
        {
          "answers": [
            "My sister is a teacher.",
            "My sister's a teacher."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Add *is*.",
      "form": "fix"
    },
    {
      "id": "be-verbs.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *I am not agree with this plan.*",
      "fields": [
        {
          "answers": [
            "I don't agree with this plan."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*I don't agree*.",
      "form": "fix"
    },
    {
      "id": "be-verbs.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *The files in the blue folder.*",
      "fields": [
        {
          "answers": [
            "The files are in the blue folder."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Add *are*.",
      "form": "fix"
    },
    {
      "id": "be-verbs.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "When do we use *am*, *is* and *are*? [2]",
      "modelAnswer": "Am with I; is with he, she, it or one thing.\nAre with we, you, they or more than one.",
      "form": "short"
    },
    {
      "id": "be-verbs.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is *She happy* wrong? Correct it. [2]",
      "modelAnswer": "English needs a form of be to join a person to a description.\nCorrect: She is happy.",
      "form": "short"
    },
    {
      "id": "be-verbs.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain *was* and *were*, and why *I am agree* is wrong. [3]",
      "modelAnswer": "Was goes with I, he, she and it; were with we, you and they.\nAgree is already the action word.\nSo say I agree, not I am agree.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

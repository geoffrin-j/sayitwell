import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 0 (Start here: the basics). Questions and negatives with do / does / did, and with be.

export const questionsNegatives: Topic = {
  id: "questions-negatives",
  ...usageLesson("questions-negatives", {
    title: "Questions and negatives: Do you…? I don't…",
    summary: "Making questions and negatives: with am/is/are, move it to the front (Are you ready?) or add not (I'm not ready); with other verbs, use do/does/did and the base verb (Do you work here? She doesn't eat meat. Did you go?), not She doesn't eats or Did you went.",
    notes: [
      {
        heading: "With am, is, are: move it or add not",
        text: "- You **are** ready. → **Are** you ready?\n- She **is** at home. → **Is** she at home?\n- I **am not** ready. She **isn't** at home. They **aren't** late.",
      },
      {
        heading: "With other verbs: do, does, did",
        text: "Put **do / does / did** in front, then the base verb:\n- You work here. → **Do** you **work** here?\n- She likes tea. → **Does** she **like** tea?\n- They came. → **Did** they **come**?",
      },
      {
        heading: "Negatives: don't, doesn't, didn't",
        text: "- I **don't** eat meat. We **don't** know.\n- He **doesn't** drive.\n- They **didn't** call.\nAfter do/does/did, the verb goes back to its **base form**: no -s, no -ed.",
      },
      {
        heading: "One time word only",
        tone: "tip",
        text: "**does** and **did** already carry the -s and the past, so the main verb doesn't:\n- *Does she works?* ✗ → **Does she work?** ✓\n- *I didn't went.* ✗ → **I didn't go.** ✓\n- *He don't know.* ✗ → **He doesn't know.** ✓",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *You are coming?* (in writing) → **Are you coming?**\n- *Why you are late?* → **Why are you late?**\n- *She don't like it* → **She doesn't like it**\n- *Did you saw it?* → **Did you see it?**",
      },
    ],
    sheet: {
      definitions: [{ term: "Base verb", meaning: "The plain verb: go, work, like (no -s, -ed or -ing)." }],
      points: ["am/is/are: move to the front for a question; add not for a negative.", "Other verbs: do/does/did + base verb.", "he/she/it: does, doesn't."],
      mistakes: ["Does she works?", "I didn't went", "He don't know", "Why you are late?"],
      tip: "After do, does or did, use the plain verb.",
    },
    choose: [
      { name: "does", question: "___ your brother live in Mumbai?", right: ["Does", "Yes: brother = he → does."], wrong: [["Do", "*he* → does."], ["Is", "*live* needs do/does."], ["Are", "*live* needs do/does, not are."]] },
      { name: "didnt", question: "Which is correct?", right: ["I didn't see him yesterday.", "Yes."], wrong: [["I didn't saw him yesterday.", "After *didn't*: base verb."], ["I not saw him yesterday.", "Needs *didn't*."], ["I don't saw him yesterday.", "Past: *didn't see*."]] },
    ],
    message: {
      prompt: "A chat with a shop. Tap every sentence with a mistake in a **question or negative**. There are 4.",
      segments: [
        ok("Hello,", "Correct.", true),
        err(1, "You have this shirt in blue?", "Mistake: **Do you have this shirt in blue?**"),
        err(2, "My size don't fit in the black one.", "Mistake: **My size doesn't fit** / **The black one doesn't fit me.**"),
        ok("I ordered a medium last week.", "Correct.", true),
        err(3, "Does the price includes delivery?", "Mistake: **Does the price include delivery?**"),
        err(4, "I didn't received any email about it.", "Mistake: **I didn't receive**."),
      ],
      ideas: ["Do you have", "doesn't fit", "Does the price include", "didn't receive"],
    },
    fixes: [
      { name: "fix1", question: "Make it a question and type it: *She speaks Tamil.*", answers: ["Does she speak Tamil?"], why: "*Does* + base verb." },
      { name: "fix2", question: "Correct the sentence and type it: *He don't work on Sundays.*", answers: ["He doesn't work on Sundays.", "He does not work on Sundays."], why: "*he* → doesn't." },
    ],
    teach: {
      prompt: "Teach it: how do you make questions and negatives in English?",
      model: "With am, is or are, move it to the front for a question ('Are you ready?') and add not for a negative ('I'm not ready'). With other verbs, use do, does or did: 'Do you work here?', 'She doesn't eat meat', 'Did they come?'. Does and did already show he/she/it and the past, so the main verb stays plain: 'Does she work?', not 'Does she works?', and 'I didn't go', not 'I didn't went'.",
    },
    exam: {
      sort: { question: "Correct or wrong?", columns: ["Correct", "Wrong"], rows: [["Do you like cricket?", 0], ["Does he likes cricket?", 1], ["We didn't win.", 0], ["She don't know.", 1]], why: "do/does/did + base verb; he → doesn't." },
      tap: { question: "Tap the wrong word.", text: "Did you [finished] the report?", why: "*Did you finish*." },
      fix: { question: "Make it negative and type it: *They called me.*", answers: ["They didn't call me.", "They did not call me."], why: "*didn't* + base verb." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "questions-negatives.p-do",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "___ you speak Hindi?",
      "options": [
        {
          "text": "Do",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Does",
          "feedback": "*you* → do."
        },
        {
          "text": "Are",
          "feedback": "*speak* needs do."
        },
        {
          "text": "Is",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "questions-negatives.p-does",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "___ she work on Saturdays?",
      "options": [
        {
          "text": "Is",
          "feedback": "*work* needs does."
        },
        {
          "text": "Do",
          "feedback": "*she* → does."
        },
        {
          "text": "Are",
          "feedback": "Wrong."
        },
        {
          "text": "Does",
          "correct": true,
          "feedback": "Yes: she → does."
        }
      ]
    },
    {
      "id": "questions-negatives.p-doesnt",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "He doesn't likes coffee.",
          "feedback": "Base verb after *doesn't*."
        },
        {
          "text": "He doesn't like coffee.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "He don't like coffee.",
          "feedback": "*he* → doesn't."
        },
        {
          "text": "He not like coffee.",
          "feedback": "Needs *doesn't*."
        }
      ]
    },
    {
      "id": "questions-negatives.p-are",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which question is correct?",
      "options": [
        {
          "text": "Are you hungry?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Do you hungry?",
          "feedback": "With *hungry*, use *are*."
        },
        {
          "text": "You are hungry?",
          "feedback": "Move *are* to the front."
        },
        {
          "text": "Are hungry you?",
          "feedback": "Wrong order."
        }
      ]
    },
    {
      "id": "questions-negatives.p-did",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Do you called him?",
          "feedback": "Wrong."
        },
        {
          "text": "Did you call him?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "You did call him?",
          "feedback": "Wrong order for a question."
        },
        {
          "text": "Did you called him?",
          "feedback": "Base verb after *did*."
        }
      ]
    },
    {
      "id": "questions-negatives.p-why",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Why you are late?",
          "feedback": "Move *are* before *you*."
        },
        {
          "text": "Why are you late?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Why you late?",
          "feedback": "Missing *are*."
        },
        {
          "text": "Why do you late?",
          "feedback": "Use *are*."
        }
      ]
    },
    {
      "id": "questions-negatives.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "She [don't] eat meat.",
      "explanation": "*doesn't*.",
      "form": "tap"
    },
    {
      "id": "questions-negatives.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "Do you [likes] cricket?",
      "explanation": "*like*.",
      "form": "tap"
    },
    {
      "id": "questions-negatives.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "I didn't [went] to the party.",
      "explanation": "*go*.",
      "form": "tap"
    },
    {
      "id": "questions-negatives.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "[Do] he live here?",
      "explanation": "*Does*.",
      "form": "tap"
    },
    {
      "id": "questions-negatives.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "Does the bus [stops] near your house?",
      "explanation": "*stop*.",
      "form": "tap"
    },
    {
      "id": "questions-negatives.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "Did they [paid] the bill?",
      "explanation": "*pay*.",
      "form": "tap"
    },
    {
      "id": "questions-negatives.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Do or Does?",
      "columns": [
        "Do",
        "Does"
      ],
      "rows": [
        {
          "label": "___ you know him?",
          "answer": [
            0
          ]
        },
        {
          "label": "___ she know him?",
          "answer": [
            1
          ]
        },
        {
          "label": "___ they know him?",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "he/she/it → does.",
      "form": "table"
    },
    {
      "id": "questions-negatives.p-sort-a",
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
          "label": "I don't know.",
          "answer": [
            0
          ]
        },
        {
          "label": "He don't know.",
          "answer": [
            1
          ]
        },
        {
          "label": "Is it far?",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "he → doesn't.",
      "form": "table"
    },
    {
      "id": "questions-negatives.p-sort-d",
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
          "label": "Did you see it?",
          "answer": [
            0
          ]
        },
        {
          "label": "Did you saw it?",
          "answer": [
            1
          ]
        },
        {
          "label": "Where does he work?",
          "answer": [
            0
          ]
        },
        {
          "label": "Where he works?",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "did + base verb; does + subject.",
      "form": "table"
    },
    {
      "id": "questions-negatives.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Make it a question and type it: *You like tea.*",
      "fields": [
        {
          "answers": [
            "Do you like tea?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Do* + you.",
      "form": "fix"
    },
    {
      "id": "questions-negatives.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Make it negative and type it: *I eat meat.*",
      "fields": [
        {
          "answers": [
            "I don't eat meat.",
            "I do not eat meat."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*don't*.",
      "form": "fix"
    },
    {
      "id": "questions-negatives.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *She don't drive.*",
      "fields": [
        {
          "answers": [
            "She doesn't drive.",
            "She does not drive."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*doesn't*.",
      "form": "fix"
    },
    {
      "id": "questions-negatives.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it a question and type it: *He lives in Kochi.*",
      "fields": [
        {
          "answers": [
            "Does he live in Kochi?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Does* + base verb.",
      "form": "fix"
    },
    {
      "id": "questions-negatives.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the question and type it: *Did you finished your work?*",
      "fields": [
        {
          "answers": [
            "Did you finish your work?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Base verb.",
      "form": "fix"
    },
    {
      "id": "questions-negatives.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it negative and type it: *They went to the wedding.*",
      "fields": [
        {
          "answers": [
            "They didn't go to the wedding.",
            "They did not go to the wedding."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*didn't go*.",
      "form": "fix"
    },
    {
      "id": "questions-negatives.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How do you make a question with *are*? Give an example. [2]",
      "modelAnswer": "Move are to the front, before the subject.\nFor example: You are ready → Are you ready?",
      "form": "short"
    },
    {
      "id": "questions-negatives.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is *Does she works?* wrong? [2]",
      "modelAnswer": "Does already shows the -s for she.\nSo the main verb stays plain: Does she work?",
      "form": "short"
    },
    {
      "id": "questions-negatives.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain how to make negatives in the present and past, with examples. [3]",
      "modelAnswer": "Present: don't, or doesn't with he/she/it, plus the base verb: She doesn't drive.\nPast: didn't plus the base verb: They didn't go.\nThe main verb never takes -s or -ed after these.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

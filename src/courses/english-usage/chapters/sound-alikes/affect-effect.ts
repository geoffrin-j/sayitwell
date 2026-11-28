import type { HighlightSegment, Topic } from "../../schema";

// General English, notes then a workshop (docs/english.md). Affect / effect; accept / except.

const MESSAGE: HighlightSegment[] = [
  { para: true, kind: "other", text: "The new timetable has affected every class in the school.", note: "Correct: *affected* = verb, changed." },
  { idea: 1, kind: "idea", text: "The biggest affect has been on sports clubs.", note: "Mistake: a noun after *the biggest*, so **effect**." },
  { kind: "other", text: "Training now ends after dark, which has had a bad effect on numbers.", note: "Correct: *effect* = noun, result." },
  { idea: 2, kind: "idea", text: "Will the changes effect the football team?", note: "Mistake: a verb meaning *change or influence*, so **affect**." },
  { para: true, idea: 3, kind: "idea", text: "The head has excepted that there is a problem.", note: "Mistake: *agreed / admitted*, so **accepted**." },
  { kind: "other", text: "All clubs except chess will move to the morning.", note: "Correct: *except* = apart from." },
  { idea: 4, kind: "idea", text: "Students who don't except the new times can talk to their tutors.", note: "Mistake: *agree to*, so **accept**." },
];

export const affectEffect: Topic = {
  id: "affect-effect",
  title: "Affect or effect? Accept or except?",
  summary: "Choosing between affect (a verb: to change or influence) and effect (a noun: a result), and between accept (to receive or agree) and except (apart from), with tests and memory tricks.",
  minutes: 12,
  screens: [
    {
      type: "notes",
      sections: [
        {
          heading: "Affect or effect?",
          text: "- **affect** is usually a **verb**: to change or influence something. The rain **affected** the match. ✓\n- **effect** is usually a **noun**: a result. The rain had a big **effect** on the match. ✓\n- Look for a noun signal: **an** effect, **the** effect, **side effects**, **have an effect on**. ✓\n(Advanced: *to effect change* is a verb meaning *to bring about*. You'll rarely need it.)",
        },
        {
          heading: "Accept or except?",
          text: "- **accept**: a **verb**, to receive or agree to. Please **accept** this gift. She **accepted** the offer. ✓\n- **except**: **apart from**, not including. Everyone came **except** Tom. ✓",
        },
        {
          heading: "Try it",
          tone: "example",
          text: "*Lack of sleep can ___ your memory. Its ___ is worse before exams.*\n- After *can*, you need a verb → **affect**.\n- After *its*, you need a noun → **effect**.\n*I ___ all your points ___ the last one.*\n- agree to → **accept**; apart from → **except**.",
        },
        {
          heading: "Memory tricks",
          tone: "tip",
          text: "- **A**ffect is an **A**ction (verb); **E**ffect is the **E**nd result (noun).\n- **Ac**cept: **ac**quire, **ac**knowledge. **Ex**cept: **ex**clude.",
        },
        {
          heading: "Common mistakes",
          tone: "mistake",
          text: "- *The effect of the storm* ✓ but *The storm effected us* → **affected**\n- *What was the affect?* → **effect**\n- *I except your apology* → **accept**\n- *Everyone accept me* → **except**",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "affect", meaning: "Verb: to change or influence. The rain affected the match." },
        { term: "effect", meaning: "Noun: a result. It had an effect on…" },
        { term: "accept", meaning: "Verb: to receive or agree to." },
        { term: "except", meaning: "Apart from, not including." },
      ],
      points: ["After a / an / the / its: effect.", "After can / will / to: affect."],
      mistakes: ["it effected us", "the affect was", "I except", "everyone accept me"],
      examTips: ["Affect = Action, Effect = End result."],
    },
    { type: "part", title: "Workshop", intro: "Choose, find the mistakes in a real message, then fix sentences yourself." },
    {
      type: "try",
      label: "Choose",
      question: {
        kind: "mcq",
        id: "affect-effect.w-effect",
        question: "Screens before bed can have a bad ___ on sleep.",
        options: [
          { text: "effect", correct: true, feedback: "Yes. A noun after *a bad*." },
          { text: "affect", feedback: "A verb; here you need a noun." },
          { text: "except", feedback: "Means *apart from*." },
          { text: "accept", feedback: "Means *agree to*." },
        ],
      },
    },
    {
      type: "try",
      label: "Choose",
      question: {
        kind: "mcq",
        id: "affect-effect.w-except",
        question: "The shop is open every day ___ Sunday.",
        options: [
          { text: "except", correct: true, feedback: "Yes. Apart from Sunday." },
          { text: "accept", feedback: "Means *receive or agree*." },
          { text: "affect", feedback: "Means *influence*." },
          { text: "effect", feedback: "Means *result*." },
        ],
      },
    },
    {
      type: "highlight",
      id: "affect-effect.highlight",
      mode: "errors",
      prompt: "Here's a school newsletter. Tap every sentence with an **affect / effect / accept / except** mistake. There are 4.",
      segments: MESSAGE,
      ideas: ["biggest affect → effect", "effect the team → affect", "has excepted → accepted", "don't except → accept"],
    },
    {
      type: "try",
      label: "Fix it",
      question: {
        kind: "typed",
        id: "affect-effect.w-fix1",
        question: "Correct the sentence and type it: *The medicine had no affect on my headache.*",
        fields: [{ answers: ["The medicine had no effect on my headache."], format: "sentence" }],
        explanation: "A noun: *effect*.",
      },
    },
    {
      type: "try",
      label: "Fix it",
      question: {
        kind: "typed",
        id: "affect-effect.w-fix2",
        question: "Correct the sentence and type it: *We except credit cards.*",
        fields: [{ answers: ["We accept credit cards."], format: "sentence" }],
        explanation: "Receive: *accept*.",
      },
    },
    {
      type: "explain-it",
      id: "affect-effect.teach",
      prompt: "Teach it: how do you choose between affect and effect, and between accept and except?",
      modelAnswer:
        "Affect is usually a verb meaning to change or influence, as in 'the rain affected the match'. Effect is usually a noun meaning a result, often after a, an, the or its, as in 'the rain had an effect'. Accept is a verb meaning to receive or agree to, while except means apart from. A memory trick: affect is an action, effect is the end result.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "affect-effect.exam-sort",
          question: "Which word fits each gap?",
          columns: ["affect", "effect", "accept", "except"],
          rows: [
            { label: "Did the noise ___ your work?", answer: [0] },
            { label: "I can't ___ this money.", answer: [2] },
            { label: "Everyone ___ Maria agreed.", answer: [3] },
            { label: "The special ___ were amazing.", answer: [1] },
          ],
          explanation: "Verb: affect, accept. Noun: effect. Apart from: except.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "affect-effect.exam-tap",
          question: "Tap the wrong word.",
          text: "Cold weather can [effect] your mood.",
          explanation: "A verb after *can*: *affect*.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "affect-effect.exam-fix",
          question: "Correct the sentence and type it: *She excepted the job offer.*",
          fields: [{ answers: ["She accepted the job offer."], format: "sentence" }],
          explanation: "Agreed to: *accepted*.",
        },
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "affect-effect.p-effect",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The film had a strong ___ on me.",
      "options": [
        {
          "text": "effect",
          "correct": true,
          "feedback": "Yes. A noun."
        },
        {
          "text": "accept",
          "feedback": "Receive."
        },
        {
          "text": "affect",
          "feedback": "A verb."
        },
        {
          "text": "except",
          "feedback": "Apart from."
        }
      ]
    },
    {
      "id": "affect-effect.p-affect",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Will the rain ___ the race?",
      "options": [
        {
          "text": "affect",
          "correct": true,
          "feedback": "Yes. A verb."
        },
        {
          "text": "except",
          "feedback": "Apart from."
        },
        {
          "text": "effect",
          "feedback": "A noun."
        },
        {
          "text": "accept",
          "feedback": "Receive."
        }
      ]
    },
    {
      "id": "affect-effect.p-accept",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "I'm happy to ___ your invitation.",
      "options": [
        {
          "text": "except",
          "feedback": "Apart from."
        },
        {
          "text": "affect",
          "feedback": "Influence."
        },
        {
          "text": "accept",
          "correct": true,
          "feedback": "Yes. Receive."
        },
        {
          "text": "effect",
          "feedback": "Result."
        }
      ]
    },
    {
      "id": "affect-effect.p-except",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "All the shops were shut ___ the bakery.",
      "options": [
        {
          "text": "except",
          "correct": true,
          "feedback": "Yes. Apart from."
        },
        {
          "text": "accept",
          "feedback": "Receive."
        },
        {
          "text": "affect",
          "feedback": "Influence."
        },
        {
          "text": "effect",
          "feedback": "Result."
        }
      ]
    },
    {
      "id": "affect-effect.p-side",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "This medicine has no side ___.",
      "options": [
        {
          "text": "accepts",
          "feedback": "Wrong word."
        },
        {
          "text": "excepts",
          "feedback": "Wrong word."
        },
        {
          "text": "affects",
          "feedback": "Verb form."
        },
        {
          "text": "effects",
          "correct": true,
          "feedback": "Yes. A noun."
        }
      ]
    },
    {
      "id": "affect-effect.p-deeply",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which sentence is correct?",
      "options": [
        {
          "text": "The news affected her deeply.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The news effected her deeply.",
          "feedback": "Verb: *affected*."
        },
        {
          "text": "The news excepted her deeply.",
          "feedback": "Wrong word."
        },
        {
          "text": "The news had an affect on her.",
          "feedback": "Noun: *effect*."
        }
      ]
    },
    {
      "id": "affect-effect.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "Smoking can [effect] your lungs.",
      "explanation": "*affect*.",
      "form": "tap"
    },
    {
      "id": "affect-effect.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "Everyone [accept] Sam was invited.",
      "explanation": "*except*.",
      "form": "tap"
    },
    {
      "id": "affect-effect.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "What was the [affect] of the new law?",
      "explanation": "*effect*.",
      "form": "tap"
    },
    {
      "id": "affect-effect.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "Please [except] my apology.",
      "explanation": "*accept*.",
      "form": "tap"
    },
    {
      "id": "affect-effect.p-tap-d1",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two wrong words.",
      "text": "The cuts will [effect] everyone [accept] the managers.",
      "explanation": "*affect*; *except*.",
      "form": "tap"
    },
    {
      "id": "affect-effect.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "The music had a calming [affect] on the baby.",
      "explanation": "*effect*.",
      "form": "tap"
    },
    {
      "id": "affect-effect.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "affect or effect?",
      "columns": [
        "affect",
        "effect"
      ],
      "rows": [
        {
          "label": "the ___",
          "answer": [
            1
          ]
        },
        {
          "label": "to ___",
          "answer": [
            0
          ]
        },
        {
          "label": "an ___",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Noun after *the/an*; verb after *to*.",
      "form": "table"
    },
    {
      "id": "affect-effect.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "accept or except?",
      "columns": [
        "accept",
        "except"
      ],
      "rows": [
        {
          "label": "I ___ the challenge.",
          "answer": [
            0
          ]
        },
        {
          "label": "every day ___ Monday",
          "answer": [
            1
          ]
        },
        {
          "label": "We don't ___ cash.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Receive / apart from.",
      "form": "table"
    },
    {
      "id": "affect-effect.p-sort-d",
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
          "label": "The drought affected the harvest.",
          "answer": [
            0
          ]
        },
        {
          "label": "It had a huge affect.",
          "answer": [
            1
          ]
        },
        {
          "label": "Everyone excepted the result.",
          "answer": [
            1
          ]
        },
        {
          "label": "All except two passed.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Affect = verb; effect = noun.",
      "form": "table"
    },
    {
      "id": "affect-effect.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *Noise can effect your sleep.*",
      "fields": [
        {
          "answers": [
            "Noise can affect your sleep."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*affect*.",
      "form": "fix"
    },
    {
      "id": "affect-effect.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *I except your offer.*",
      "fields": [
        {
          "answers": [
            "I accept your offer."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*accept*.",
      "form": "fix"
    },
    {
      "id": "affect-effect.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *The new rule had no affect.*",
      "fields": [
        {
          "answers": [
            "The new rule had no effect."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*effect*.",
      "form": "fix"
    },
    {
      "id": "affect-effect.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *Everybody accept Lee finished the race.*",
      "fields": [
        {
          "answers": [
            "Everybody except Lee finished the race."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*except*.",
      "form": "fix"
    },
    {
      "id": "affect-effect.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *The storm effected every town accept ours.*",
      "fields": [
        {
          "answers": [
            "The storm affected every town except ours."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*affected*; *except*.",
      "form": "fix"
    },
    {
      "id": "affect-effect.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *She excepted that the change would effect her job.*",
      "fields": [
        {
          "answers": [
            "She accepted that the change would affect her job."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*accepted*; *affect*.",
      "form": "fix"
    },
    {
      "id": "affect-effect.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is the difference between *affect* and *effect*? Give an example of each. [2]",
      "modelAnswer": "Affect is usually a verb meaning to change or influence, e.g. The rain affected the match.\nEffect is usually a noun meaning a result, e.g. The rain had an effect on the match.",
      "form": "short"
    },
    {
      "id": "affect-effect.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What do *accept* and *except* mean? Use each in a sentence. [2]",
      "modelAnswer": "Accept means to receive or agree to, e.g. I accept your apology.\nExcept means apart from, e.g. Everyone came except Tom.",
      "form": "short"
    },
    {
      "id": "affect-effect.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give a memory trick for affect/effect, and explain how a word like *the* or *an* helps you choose. [3]",
      "modelAnswer": "Affect is an Action (a verb); Effect is the End result (a noun).\nA, an, the or its before the word show that a noun is needed.\nSo after these words use effect, and after can, will or to use affect.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

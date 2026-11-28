import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, notes then a workshop (docs/english.md). Double negatives; any / no / none.

export const doubleNegatives: Topic = {
  id: "double-negatives",
  ...usageLesson("double-negatives", {
    title: "Double negatives: I don't know nothing",
    summary: "Using one negative per idea in standard English: I don't know anything (or I know nothing), not I don't know nothing; any after not; and words that are already negative (nobody, never, hardly, no one).",
    notes: [
      {
        heading: "One negative is enough",
        text: "In standard English, two negatives in one idea are wrong (in some languages and dialects they're normal):\n- *I don't know nothing.* ✗ → **I don't know anything.** ✓ or **I know nothing.** ✓\n- *We didn't see nobody.* ✗ → **We didn't see anybody.** ✓ / **We saw nobody.** ✓",
      },
      {
        heading: "not … any",
        text: "After **not / n't**, use **any, anyone, anything, anywhere, ever**:\n- I **don't** have **any** money. ✓\n- She **didn't** go **anywhere**. ✓\n- I **haven't ever** been there. → **I've never been there.** ✓",
      },
      {
        heading: "Hidden negatives",
        text: "Some words are already negative: **never, nobody, no one, nothing, none, nowhere, hardly, barely, scarcely**.\n- *I can't hardly hear you.* ✗ → **I can hardly hear you.** ✓\n- *Nobody didn't come.* ✗ → **Nobody came.** ✓",
      },
      {
        heading: "Two correct versions",
        tone: "example",
        text: "*There isn't no milk left.* ✗\n→ **There isn't any milk left.** (not + any)\n→ **There's no milk left.** (one negative: no)",
      },
      { heading: "Common mistakes", tone: "mistake", text: "- *I don't want nothing* → **I don't want anything**\n- *She never told nobody* → **She never told anybody**\n- *I can't hardly wait* → **I can hardly wait**\n- *Don't go nowhere* → **Don't go anywhere**" },
    ],
    sheet: {
      definitions: [{ term: "Double negative", meaning: "Two negatives for one idea: I don't know nothing. Use one." }],
      points: ["not + any / anyone / anything / anywhere / ever.", "never, nobody, nothing, hardly are already negative."],
      mistakes: ["don't know nothing", "can't hardly", "nobody didn't"],
      tip: "Count the negatives: one per idea.",
    },
    choose: [
      { name: "any", question: "I didn't buy ___.", right: ["anything", "Yes. *not … anything*."], wrong: [["nothing", "Double negative."], ["something nothing", "Wrong."], ["none thing", "Wrong."]] },
      { name: "hardly", question: "Which is correct?", right: ["I can hardly see the board.", "Yes."], wrong: [["I can't hardly see the board.", "*hardly* is already negative."], ["I can't hardly not see the board.", "Too many negatives."], ["I hardly can't see the board.", "Double negative."]] },
    ],
    message: {
      prompt: "A complaint message. Tap every sentence with a **double negative**. There are 4.",
      segments: [
        err(1, "I didn't get no reply to my last email.", "Mistake: **I didn't get any reply** / **I got no reply**.", true),
        ok("I called the helpline twice.", "Correct."),
        err(2, "Nobody didn't answer the phone.", "Mistake: **Nobody answered the phone.**"),
        err(3, "I can't hardly believe how slow this is.", "Mistake: **I can hardly believe**.", true),
        ok("I have never had this problem before.", "Correct: one negative."),
        err(4, "Please don't close the complaint without telling nobody.", "Mistake: **without telling anybody** (*without* is already negative)."),
      ],
      ideas: ["didn't get no reply → any", "Nobody didn't answer → Nobody answered", "can't hardly → can hardly", "without telling nobody → anybody"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *I don't need nothing.*", answers: ["I don't need anything.", "I need nothing."], why: "One negative." },
      { name: "fix2", question: "Correct the sentence and type it: *We didn't go nowhere last weekend.*", answers: ["We didn't go anywhere last weekend.", "We went nowhere last weekend."], why: "One negative." },
    ],
    teach: {
      prompt: "Teach it: what is a double negative, and how do you avoid it?",
      model: "A double negative uses two negatives for one idea, as in 'I don't know nothing'. Standard English uses only one: either not with any, anyone, anything or anywhere, as in 'I don't know anything', or a single negative word, as in 'I know nothing'. Words like never, nobody, nothing, hardly and without are already negative, so don't add not to them: 'I can hardly hear you'.",
    },
    exam: {
      sort: { question: "Correct or double negative?", columns: ["Correct", "Double negative"], rows: [["I didn't see anyone.", 0], ["I didn't see no one.", 1], ["She has no money.", 0], ["She hasn't got no money.", 1]], why: "One negative per idea." },
      tap: { question: "Tap the word that makes a double negative.", text: "He never says [nothing] in meetings.", why: "*never says anything*." },
      fix: { question: "Correct the sentence and type it: *There isn't no time left.*", answers: ["There isn't any time left.", "There is no time left.", "There's no time left."], why: "One negative." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "double-negatives.p-any",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "I don't have ___ money.",
      "options": [
        {
          "text": "none",
          "feedback": "Double negative."
        },
        {
          "text": "any",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "nothing",
          "feedback": "Wrong."
        },
        {
          "text": "no",
          "feedback": "Double negative."
        }
      ]
    },
    {
      "id": "double-negatives.p-anyone",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "She didn't tell ___.",
      "options": [
        {
          "text": "nobody",
          "feedback": "Double negative."
        },
        {
          "text": "anyone",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "no one",
          "feedback": "Double negative."
        },
        {
          "text": "none",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "double-negatives.p-hardly",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I can hardly hear you.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I can't hardly not hear you.",
          "feedback": "Wrong."
        },
        {
          "text": "I hardly can't hear you.",
          "feedback": "Double negative."
        },
        {
          "text": "I can't hardly hear you.",
          "feedback": "*hardly* is negative."
        }
      ]
    },
    {
      "id": "double-negatives.p-never",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "He never says anything.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "He doesn't never say anything.",
          "feedback": "Double negative."
        },
        {
          "text": "He never doesn't say.",
          "feedback": "Wrong."
        },
        {
          "text": "He never says nothing.",
          "feedback": "Double negative."
        }
      ]
    },
    {
      "id": "double-negatives.p-nobody",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Nobody not came.",
          "feedback": "Wrong."
        },
        {
          "text": "Not nobody came.",
          "feedback": "Wrong."
        },
        {
          "text": "Nobody didn't come to the meeting.",
          "feedback": "Double negative."
        },
        {
          "text": "Nobody came to the meeting.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "double-negatives.p-without",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "He left without saying nothing.",
          "feedback": "*without* is negative."
        },
        {
          "text": "He didn't leave without saying nothing.",
          "feedback": "Too many negatives."
        },
        {
          "text": "He left without saying anything.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "He left without not saying anything.",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "double-negatives.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that makes a double negative.",
      "text": "I don't want [nothing].",
      "explanation": "*anything*.",
      "form": "tap"
    },
    {
      "id": "double-negatives.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that makes a double negative.",
      "text": "We didn't see [nobody].",
      "explanation": "*anybody*.",
      "form": "tap"
    },
    {
      "id": "double-negatives.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the extra negative.",
      "text": "I [can't] hardly wait.",
      "explanation": "*can hardly*.",
      "form": "tap"
    },
    {
      "id": "double-negatives.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that makes a double negative.",
      "text": "She never goes [nowhere].",
      "explanation": "*anywhere*.",
      "form": "tap"
    },
    {
      "id": "double-negatives.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the extra negative.",
      "text": "Nobody [didn't] answer the phone.",
      "explanation": "*Nobody answered*.",
      "form": "tap"
    },
    {
      "id": "double-negatives.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that makes a double negative.",
      "text": "He left without telling [nobody].",
      "explanation": "*anybody*.",
      "form": "tap"
    },
    {
      "id": "double-negatives.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Correct or double negative?",
      "columns": [
        "Correct",
        "Double negative"
      ],
      "rows": [
        {
          "label": "I know nothing.",
          "answer": [
            0
          ]
        },
        {
          "label": "I don't know nothing.",
          "answer": [
            1
          ]
        },
        {
          "label": "I don't know anything.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "One negative.",
      "form": "table"
    },
    {
      "id": "double-negatives.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Correct or double negative?",
      "columns": [
        "Correct",
        "Double negative"
      ],
      "rows": [
        {
          "label": "She has no time.",
          "answer": [
            0
          ]
        },
        {
          "label": "She hasn't got no time.",
          "answer": [
            1
          ]
        },
        {
          "label": "I can hardly see.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "One negative.",
      "form": "table"
    },
    {
      "id": "double-negatives.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Correct or double negative?",
      "columns": [
        "Correct",
        "Double negative"
      ],
      "rows": [
        {
          "label": "None of us went.",
          "answer": [
            0
          ]
        },
        {
          "label": "None of us didn't go.",
          "answer": [
            1
          ]
        },
        {
          "label": "I've never been anywhere so hot.",
          "answer": [
            0
          ]
        },
        {
          "label": "I haven't never been there.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "None and never are already negative.",
      "form": "table"
    },
    {
      "id": "double-negatives.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *I don't need nothing.*",
      "fields": [
        {
          "answers": [
            "I don't need anything."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "One negative.",
      "form": "fix"
    },
    {
      "id": "double-negatives.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *We didn't see nobody.*",
      "fields": [
        {
          "answers": [
            "We didn't see anybody."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "One negative.",
      "form": "fix"
    },
    {
      "id": "double-negatives.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *I can't hardly breathe.*",
      "fields": [
        {
          "answers": [
            "I can hardly breathe."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*hardly*.",
      "form": "fix"
    },
    {
      "id": "double-negatives.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *She doesn't go nowhere.*",
      "fields": [
        {
          "answers": [
            "She doesn't go anywhere."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "One negative.",
      "form": "fix"
    },
    {
      "id": "double-negatives.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *Nobody didn't complain.*",
      "fields": [
        {
          "answers": [
            "Nobody complained."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "One negative.",
      "form": "fix"
    },
    {
      "id": "double-negatives.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *He never told nobody nothing.*",
      "fields": [
        {
          "answers": [
            "He never told anybody anything."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "One negative.",
      "form": "fix"
    },
    {
      "id": "double-negatives.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is a double negative? Give an example. [2]",
      "modelAnswer": "Two negatives used for one idea.\nFor example: I don't know nothing.",
      "form": "short"
    },
    {
      "id": "double-negatives.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two correct versions of *I don't have no money*. [2]",
      "modelAnswer": "I don't have any money.\nI have no money.",
      "form": "short"
    },
    {
      "id": "double-negatives.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain why *I can't hardly hear* is wrong, and name two other hidden negatives. [3]",
      "modelAnswer": "Hardly is already negative.\nAdding can't makes a double negative, so say I can hardly hear.\nOther hidden negatives include never, nobody, nothing and without.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

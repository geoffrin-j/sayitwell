import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 21 (Linking and structure), gap check 2. Guessing: must be, might be, can't be; must have…

export const guessing: Topic = {
  id: "guessing",
  ...usageLesson("guessing", {
    title: "It must be, it can't be, it might have been",
    summary: "Saying how sure you are when you guess from evidence: must be (almost sure it's true), might / may / could be (perhaps), can't be (almost sure it isn't), and the past forms must have / might have / can't have + past participle (He must have missed the bus; She can't have seen the message), with phrases for the same idea (I'm sure, probably, I doubt), and slips like must have went, mustn't be for can't be, and He might missed it.",
    notes: [
      {
        heading: "Now: must, might, can't + be",
        text: "You see some evidence and guess:\n- **must be** (I'm almost sure it's true): *The lights are off. They **must be** asleep.*\n- **might / may / could be** (perhaps): *She **might be** in a meeting.*\n- **can't be** (I'm almost sure it isn't): *That **can't be** Ravi; he's in Dubai.*\nThe opposite of *must be* is **can't be**, not *mustn't be*.",
      },
      {
        heading: "Past: must have / might have / can't have + past participle",
        text: "- He's late. He **must have missed** the bus.\n- I can't find my keys. I **might have left** them at the office.\n- She **can't have seen** the message: she hasn't replied.\nThe verb after *have* is the **past participle**: *gone, seen, taken, left, forgotten*.",
      },
      {
        heading: "The same idea in plain words",
        text: "- *He must have missed the bus* = **I'm sure he missed the bus.**\n- *She might be busy* = **Perhaps she's busy.** / **She's probably busy.**\n- *It can't be true* = **I really doubt it's true.**\nUse whichever you can say quickly in conversation.",
      },
      {
        heading: "In reports and news",
        text: "Careful writers use these to avoid claiming too much:\n- *The fire **may have been caused** by a short circuit.* (not proven)\n- *The delay **could be** due to the rain.*\nThis is part of checking facts: say how sure you are.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *He must have went* → **He must have gone**\n- *He might missed it* → **He might have missed it**\n- *It mustn't be true* (meaning I'm sure it isn't) → **It can't be true**\n- *She must be forgot* → **She must have forgotten**\n- *Maybe he must be* → **He might be** / **Maybe he is**",
      },
    ],
    sheet: {
      definitions: [{ term: "past participle", meaning: "The verb form after have: gone, seen, taken, forgotten." }],
      points: ["must be / might be / can't be for now.", "must have / might have / can't have + past participle for the past.", "Opposite of must be: can't be."],
      mistakes: ["must have went", "might missed", "mustn't be (for can't be)"],
      tip: "*have* + past participle: *must have gone*.",
    },
    choose: [
      { name: "must", question: "Anu's car is outside her house, and her lights are on. Best guess?", right: ["She must be at home.", "Yes: strong evidence."], wrong: [["She can't be at home.", "The evidence says she is."], ["She must have be at home.", "No."], ["She mustn't be at home.", "Wrong meaning."]] },
      { name: "cant", question: "Ravi said he was in Delhi all week. You think you see him in Kochi. What do you say?", right: ["That can't be Ravi.", "Yes."], wrong: [["That mustn't be Ravi.", "*can't be*."], ["That must be Ravi.", "The evidence says no."], ["That can't been Ravi.", "*can't be*."]] },
      { name: "past", question: "Your colleague hasn't arrived, and he's never late. Best guess?", right: ["He might have missed the train.", "Yes."], wrong: [["He might missed the train.", "Needs *have*."], ["He might have miss the train.", "*have missed*."], ["He must missed the train.", "Needs *have missed*."]] },
    ],
    fixes: [
      { name: "gone", question: "Correct it and type it: *They must have went home.*", answers: ["They must have gone home."], why: "*have gone*." },
      { name: "forgotten", question: "Correct it and type it: *She must be forgot the meeting.*", answers: ["She must have forgotten the meeting.", "She must have forgotten about the meeting."], why: "*must have forgotten*." },
    ],
    teach: {
      prompt: "Teach it: how do you say how sure you are when you guess?",
      model: "Use must be when you're almost sure something is true, might, may or could be when it's possible, and can't be when you're almost sure it isn't. For the past, use must have, might have or can't have with the past participle: He must have missed the bus. She can't have seen the message. The opposite of must be is can't be, not mustn't be, and don't say must have went.",
    },
    exam: {
      sort: { question: "How sure?", columns: ["almost sure: yes", "perhaps", "almost sure: no"], rows: [["It must be true.", 0], ["It might be true.", 1], ["It can't be true.", 2], ["It could be true.", 1]], why: "must, might / could, can't." },
      tap: { question: "Tap the mistake.", text: "The road is wet. It [must have rain] last night.", why: "*must have rained*." },
      fix: { question: "Type the opposite of *must be* (two words).", answers: ["can't be", "cannot be"], why: "*can't be*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "guessing.p-must",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The lights are off and the door is locked. Best guess?",
      "options": [
        {
          "text": "They mustn't be in.",
          "feedback": "Odd: *can't be in*."
        },
        {
          "text": "They must be in.",
          "feedback": "Unlikely."
        },
        {
          "text": "They must be out.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "They can't be out.",
          "feedback": "The evidence says they are."
        }
      ]
    },
    {
      "id": "guessing.p-might",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "You're not sure where Anu is. Which fits?",
      "options": [
        {
          "text": "She might is in a meeting.",
          "feedback": "*might be*."
        },
        {
          "text": "She must be in a meeting.",
          "feedback": "Too sure."
        },
        {
          "text": "She might be in a meeting.",
          "correct": true,
          "feedback": "Yes: perhaps."
        },
        {
          "text": "She can't be in a meeting.",
          "feedback": "Too sure."
        }
      ]
    },
    {
      "id": "guessing.p-cant",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which means *I'm almost sure it isn't true*?",
      "options": [
        {
          "text": "It mustn't be true.",
          "feedback": "Not this meaning."
        },
        {
          "text": "It must be true.",
          "feedback": "Opposite."
        },
        {
          "text": "It might be true.",
          "feedback": "Perhaps."
        },
        {
          "text": "It can't be true.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "guessing.p-past",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "He's never late, but he isn't here. Best guess?",
      "options": [
        {
          "text": "He must missed the bus.",
          "feedback": "*must have missed*."
        },
        {
          "text": "He must have miss the bus.",
          "feedback": "*missed*."
        },
        {
          "text": "He must has missed the bus.",
          "feedback": "*must have*."
        },
        {
          "text": "He must have missed the bus.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "guessing.p-gone",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "They might have went home.",
          "feedback": "*gone*."
        },
        {
          "text": "They might have gone home.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "They might gone home.",
          "feedback": "*have gone*."
        },
        {
          "text": "They might has gone home.",
          "feedback": "*have*."
        }
      ]
    },
    {
      "id": "guessing.p-report",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In a report, the cause isn't proven. Which is careful?",
      "options": [
        {
          "text": "The fire must be caused by a short circuit.",
          "feedback": "Too sure, wrong form."
        },
        {
          "text": "The fire may have been caused by a short circuit.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The fire was definitely caused by a short circuit.",
          "feedback": "Not proven."
        },
        {
          "text": "Everyone knows a short circuit caused it.",
          "feedback": "Over-claim."
        }
      ]
    },
    {
      "id": "guessing.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "He [must have went] home early.",
      "explanation": "*must have gone*.",
      "form": "tap"
    },
    {
      "id": "guessing.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "She [might missed] the train.",
      "explanation": "*might have missed*.",
      "form": "tap"
    },
    {
      "id": "guessing.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "That [mustn't] be Ravi: he's in Dubai.",
      "explanation": "*can't*.",
      "form": "tap"
    },
    {
      "id": "guessing.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the mistake.",
      "text": "The road is wet. It [must have rain] last night.",
      "explanation": "*must have rained*.",
      "form": "tap"
    },
    {
      "id": "guessing.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the mistake.",
      "text": "You [can't have saw] the message: it was deleted.",
      "explanation": "*can't have seen*.",
      "form": "tap"
    },
    {
      "id": "guessing.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the careful word.",
      "text": "The delay [could] be due to the strike.",
      "explanation": "Not sure: *could*.",
      "form": "tap"
    },
    {
      "id": "guessing.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "How sure?",
      "columns": [
        "almost sure: yes",
        "perhaps",
        "almost sure: no"
      ],
      "rows": [
        {
          "label": "must be",
          "answer": [
            0
          ]
        },
        {
          "label": "might be",
          "answer": [
            1
          ]
        },
        {
          "label": "can't be",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "must, might, can't.",
      "form": "table"
    },
    {
      "id": "guessing.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Now or past?",
      "columns": [
        "now",
        "past"
      ],
      "rows": [
        {
          "label": "He must be tired.",
          "answer": [
            0
          ]
        },
        {
          "label": "He must have been tired.",
          "answer": [
            1
          ]
        },
        {
          "label": "She might be busy.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "have + past participle = past.",
      "form": "table"
    },
    {
      "id": "guessing.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Correct or wrong?",
      "columns": [
        "correct",
        "wrong"
      ],
      "rows": [
        {
          "label": "She can't have seen it.",
          "answer": [
            0
          ]
        },
        {
          "label": "She can't have saw it.",
          "answer": [
            1
          ]
        },
        {
          "label": "They may have left.",
          "answer": [
            0
          ]
        },
        {
          "label": "They may have leave.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "have + past participle.",
      "form": "table"
    },
    {
      "id": "guessing.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the opposite of *must be* (two words).",
      "fields": [
        {
          "answers": [
            "can't be",
            "cannot be"
          ],
          "format": "text"
        }
      ],
      "explanation": "*can't be*.",
      "form": "fix"
    },
    {
      "id": "guessing.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "She might be in a meeting."
      ],
      "explanation": "Perhaps.",
      "form": "fix"
    },
    {
      "id": "guessing.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *They must have went home.*",
      "fields": [
        {
          "answers": [
            "They must have gone home."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*gone*.",
      "form": "fix"
    },
    {
      "id": "guessing.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *She must be forgot the meeting.*",
      "fields": [
        {
          "answers": [
            "She must have forgotten the meeting.",
            "She must have forgotten about the meeting."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*must have forgotten*.",
      "form": "fix"
    },
    {
      "id": "guessing.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "He must have missed the last bus."
      ],
      "explanation": "A past guess.",
      "form": "fix"
    },
    {
      "id": "guessing.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Rewrite with *must have* and type it: *I'm sure he left early.*",
      "fields": [
        {
          "answers": [
            "He must have left early."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*must have left*.",
      "form": "fix"
    },
    {
      "id": "guessing.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What do must be, might be and can't be mean? [2]",
      "modelAnswer": "Must be: almost sure it's true. Might be: perhaps.\nCan't be: almost sure it isn't true.",
      "form": "short"
    },
    {
      "id": "guessing.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How do you guess about the past? Give an example. [2]",
      "modelAnswer": "must, might or can't + have + past participle.\nHe must have missed the bus.",
      "form": "short"
    },
    {
      "id": "guessing.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why do careful reports use may have or could be? Give an example. [3]",
      "modelAnswer": "They show how sure the writer is.\nThey avoid claiming something that isn't proven.\nThe fire may have been caused by a short circuit.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

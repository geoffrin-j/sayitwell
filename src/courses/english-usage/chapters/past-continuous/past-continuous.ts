import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 9 (Tenses in use), gap check 2. Past continuous: what was happening.

export const pastContinuous: Topic = {
  id: "past-continuous",
  ...usageLesson("past-continuous", {
    title: "What was happening: I was cooking when the power went off",
    summary: "Setting the scene in a story or explaining what you were in the middle of: was / were + -ing (I was cooking, They were waiting), with the past simple for the short event that broke in (I was cooking when the power went off), while for two longer actions at the same time (While I was driving, my phone rang), questions (What were you doing at 8?), and slips like I was cook, When I was cooking, the power was going off and I was knowing.",
    notes: [
      {
        heading: "was / were + -ing",
        text: "For an action **in progress** at a time in the past:\n- At 8 pm, I **was cooking**.\n- They **were waiting** at the bus stop.\n- **What were you doing** when I called? → *I **was driving**.*\nI / he / she / it **was**; you / we / they **were**.",
      },
      {
        heading: "The long action and the short event",
        text: "The **long** action: past continuous. The **short** event that broke in: past simple.\n- I **was cooking** **when** the power **went off**.\n- She **was crossing** the road **when** she **saw** the accident.\n- **While** I **was sleeping**, someone **rang** the bell.",
      },
      {
        heading: "Setting the scene",
        text: "Stories often start with the background in the past continuous:\n*It **was raining**, and everyone **was hurrying** home. I **was standing** at the bus stop when a car **stopped** in front of me.*\nThen the past simple moves the story on.",
      },
      {
        heading: "In explanations",
        text: "Useful when you explain what happened:\n- *Sorry I missed your call. I **was driving**.*\n- *The machine stopped while we **were printing** the report.*\n- *I **was talking** to the manager when you messaged.*",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *I was cook* → **I was cooking**\n- *When I cooked, the power went off* (sounds like after) → **When I was cooking, the power went off.**\n- *the power was going off* (short event) → **the power went off**\n- *I was knowing him* → **I knew him**\n- *We was waiting* → **We were waiting**",
      },
    ],
    sheet: {
      definitions: [{ term: "past continuous", meaning: "was / were + -ing: an action in progress in the past." }],
      points: ["was / were + -ing for the long action.", "Past simple for the short event: when it went off.", "while + two long actions."],
      mistakes: ["I was cook", "We was waiting", "the power was going off (short event)"],
      tip: "Long action: *was …ing*; short event: past simple.",
    },
    choose: [
      { name: "call", question: "Why didn't you answer my call?", right: ["Sorry, I was driving.", "Yes: in progress then."], wrong: [["Sorry, I drove.", "Sounds like a finished trip."], ["Sorry, I was drive.", "Needs -ing."], ["Sorry, I am driving.", "That's now."]] },
      { name: "when", question: "Which is correct?", right: ["We were having dinner when the guests arrived.", "Yes."], wrong: [["We had dinner when the guests were arriving.", "The long action is dinner."], ["We were have dinner when the guests arrived.", "Needs -ing."], ["We was having dinner when the guests arrived.", "*we were*."]] },
      { name: "while", question: "___ I was waiting for the bus, it started to rain.", right: ["While", "Yes."], wrong: [["During", "*during* + a noun: during the wait."], ["Since", "No."], ["For", "No."]] },
    ],
    fixes: [
      { name: "cook", question: "Correct it and type it: *I was cook when you called.*", answers: ["I was cooking when you called."], why: "*was cooking*." },
      { name: "were", question: "Correct it and type it: *We was waiting outside the hall.*", answers: ["We were waiting outside the hall."], why: "*we were*." },
    ],
    teach: {
      prompt: "Teach it: when do you use was or were with -ing?",
      model: "Use was or were with the -ing verb for an action that was in progress at a time in the past: At eight, I was cooking. Use the past simple for the short event that broke into it: I was cooking when the power went off. Use while for two long actions: While I was driving, my phone rang. It's useful for setting the scene in a story and for explaining, like Sorry, I was driving.",
    },
    exam: {
      sort: { question: "Long action or short event?", columns: ["long action (was …ing)", "short event (past simple)"], rows: [["I was sleeping", 0], ["the phone rang", 1], ["they were watching TV", 0], ["the lights went out", 1]], why: "Long action, short event." },
      tap: { question: "Tap the mistake.", text: "I was walking home when I [was seeing] an accident.", why: "*saw*: a short event." },
      fix: { question: "Type the missing word: *They ___ waiting when the bus came.*", answers: ["were"], why: "*they were*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "past-continuous.p-call",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why didn't you answer my call?",
      "options": [
        {
          "text": "Sorry, I am driving.",
          "feedback": "That's now."
        },
        {
          "text": "Sorry, I was driving.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Sorry, I drive.",
          "feedback": "A habit."
        },
        {
          "text": "Sorry, I was drive.",
          "feedback": "Needs -ing."
        }
      ]
    },
    {
      "id": "past-continuous.p-were",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "They were waiting at the gate.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "They were wait at the gate.",
          "feedback": "Needs -ing."
        },
        {
          "text": "They waiting at the gate.",
          "feedback": "Needs *were*."
        },
        {
          "text": "They was waiting at the gate.",
          "feedback": "*they were*."
        }
      ]
    },
    {
      "id": "past-continuous.p-short",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is the short event? *I was cooking when the power went off.*",
      "options": [
        {
          "text": "both",
          "feedback": "One is long, one is short."
        },
        {
          "text": "neither",
          "feedback": "One is short."
        },
        {
          "text": "the power went off",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I was cooking",
          "feedback": "That's the long action."
        }
      ]
    },
    {
      "id": "past-continuous.p-when",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I was walking home when I was seeing the accident.",
          "feedback": "Short event: *saw*."
        },
        {
          "text": "I was walk home when I saw the accident.",
          "feedback": "Needs -ing."
        },
        {
          "text": "I walked home when I was see the accident.",
          "feedback": "No."
        },
        {
          "text": "I was walking home when I saw the accident.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "past-continuous.p-while",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "___ we were having dinner, the guests arrived.",
      "options": [
        {
          "text": "Since",
          "feedback": "No."
        },
        {
          "text": "For",
          "feedback": "No."
        },
        {
          "text": "During",
          "feedback": "*during* + a noun."
        },
        {
          "text": "While",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "past-continuous.p-scene",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which line sets the scene at the start of a story?",
      "options": [
        {
          "text": "I will go home.",
          "feedback": "Future."
        },
        {
          "text": "In the end, I got home.",
          "feedback": "That's the end."
        },
        {
          "text": "It was raining, and everyone was hurrying home.",
          "correct": true,
          "feedback": "Yes: background."
        },
        {
          "text": "Then the bus stopped.",
          "feedback": "That moves the story on."
        }
      ]
    },
    {
      "id": "past-continuous.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "I [was cook] when you called.",
      "explanation": "*was cooking*.",
      "form": "tap"
    },
    {
      "id": "past-continuous.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "We [was waiting] outside.",
      "explanation": "*were waiting*.",
      "form": "tap"
    },
    {
      "id": "past-continuous.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the short event.",
      "text": "I was sleeping when [the phone rang].",
      "explanation": "Past simple.",
      "form": "tap"
    },
    {
      "id": "past-continuous.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the mistake.",
      "text": "She was crossing the road when she [was seeing] a cow.",
      "explanation": "*saw*.",
      "form": "tap"
    },
    {
      "id": "past-continuous.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the long action.",
      "text": "[While I was driving], my phone rang twice.",
      "explanation": "Past continuous.",
      "form": "tap"
    },
    {
      "id": "past-continuous.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the verb that shouldn't take -ing.",
      "text": "I [was knowing] him at school.",
      "explanation": "*knew*.",
      "form": "tap"
    },
    {
      "id": "past-continuous.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Correct or wrong?",
      "columns": [
        "correct",
        "wrong"
      ],
      "rows": [
        {
          "label": "I was reading.",
          "answer": [
            0
          ]
        },
        {
          "label": "I was read.",
          "answer": [
            1
          ]
        },
        {
          "label": "They were talking.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "was / were + -ing.",
      "form": "table"
    },
    {
      "id": "past-continuous.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Long action or short event?",
      "columns": [
        "long action",
        "short event"
      ],
      "rows": [
        {
          "label": "we were playing cricket",
          "answer": [
            0
          ]
        },
        {
          "label": "it started to rain",
          "answer": [
            1
          ]
        },
        {
          "label": "I was working",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Long: was …ing; short: past simple.",
      "form": "table"
    },
    {
      "id": "past-continuous.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "was or were?",
      "columns": [
        "was",
        "were"
      ],
      "rows": [
        {
          "label": "I",
          "answer": [
            0
          ]
        },
        {
          "label": "you",
          "answer": [
            1
          ]
        },
        {
          "label": "she",
          "answer": [
            0
          ]
        },
        {
          "label": "they",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "I / he / she / it: was.",
      "form": "table"
    },
    {
      "id": "past-continuous.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the missing word: *They ___ waiting when the bus came.*",
      "fields": [
        {
          "answers": [
            "were"
          ],
          "format": "text"
        }
      ],
      "explanation": "*they were*.",
      "form": "fix"
    },
    {
      "id": "past-continuous.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I was sleeping when you called."
      ],
      "explanation": "Long action + short event.",
      "form": "fix"
    },
    {
      "id": "past-continuous.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *I was cook when you called.*",
      "fields": [
        {
          "answers": [
            "I was cooking when you called."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*was cooking*.",
      "form": "fix"
    },
    {
      "id": "past-continuous.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *We was waiting outside the hall.*",
      "fields": [
        {
          "answers": [
            "We were waiting outside the hall."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*we were*.",
      "form": "fix"
    },
    {
      "id": "past-continuous.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "While we were eating, the lights went out."
      ],
      "explanation": "while + long action.",
      "form": "fix"
    },
    {
      "id": "past-continuous.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct it and type it: *I was watching TV when the lights were going out.*",
      "fields": [
        {
          "answers": [
            "I was watching TV when the lights went out."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Short event: *went out*.",
      "form": "fix"
    },
    {
      "id": "past-continuous.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How do you make the past continuous? Give an example. [2]",
      "modelAnswer": "was or were and the verb with -ing.\nFor example: I was cooking at eight.",
      "form": "short"
    },
    {
      "id": "past-continuous.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Which tense goes with the long action, and which with the short event? [2]",
      "modelAnswer": "The long action: past continuous, I was cooking.\nThe short event: past simple, the power went off.",
      "form": "short"
    },
    {
      "id": "past-continuous.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Write a sentence with while and one with when, and explain the difference. [3]",
      "modelAnswer": "While I was driving, my phone rang.\nI was cooking when the power went off.\nWhile goes with the long action; when often goes with the short event.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 0 (Start here: the basics), gap check 2. Likes and wants.

export const likesWants: Topic = {
  id: "likes-wants",
  ...usageLesson("likes-wants", {
    title: "I like cooking, I want to go, I'd like a tea",
    summary: "Talking about likes, wants and needs: like / love / enjoy / hate + -ing (I like cooking, She enjoys reading), want / need / hope + to (I want to go home, I need to call him), would like for polite requests (I'd like a tea, please; Would you like some water?), don't mind, and slips like I want go, I like to cooking, I am liking it and I want that you come.",
    notes: [
      {
        heading: "like, love, enjoy, hate + -ing",
        text: "- I **like cooking**.\n- She **loves dancing**.\n- We **enjoy watching** cricket.\n- He **hates waiting**.\n- I **don't mind** walking. (it's okay for me)\nWith *like* and *love*, *to* is fine too: **I like to cook.** With *enjoy* and *don't mind*, only -ing.",
      },
      {
        heading: "want, need, hope + to",
        text: "- I **want to go** home.\n- I **need to call** my mother.\n- We **hope to visit** Goa.\nSomeone else: **I want you to come.** (not *I want that you come*)",
      },
      {
        heading: "I'd like: polite",
        text: "**I'd like** (= I would like) is a polite *I want*:\n- **I'd like a tea**, please.\n- **I'd like to book** a table for four.\n- **Would you like** some water? → *Yes, please. / No, thank you.*\nIn a shop or a restaurant, *I'd like* sounds better than *I want*.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *I want go* → **I want to go**\n- *I enjoy to read* → **I enjoy reading**\n- *I like to cooking* → **I like cooking** / **I like to cook**\n- *I am liking it* → **I like it**\n- *I want that you come* → **I want you to come**",
      },
    ],
    sheet: {
      definitions: [{ term: "I'd like", meaning: "I would like: a polite way to say I want." }],
      points: ["like, love, enjoy, hate + -ing.", "want, need, hope + to.", "I'd like… / Would you like…? for polite offers and requests."],
      mistakes: ["I want go", "I enjoy to read", "I am liking it"],
      tip: "*enjoy* + -ing; *want* + to.",
    },
    choose: [
      { name: "enjoy", question: "Which is correct?", right: ["I enjoy reading.", "Yes."], wrong: [["I enjoy to read.", "*enjoy* + -ing."], ["I enjoy read.", "Needs -ing."], ["I am enjoy reading.", "No *am*."]] },
      { name: "want", question: "Which is correct?", right: ["I want to learn English.", "Yes."], wrong: [["I want learn English.", "Needs *to*."], ["I want learning English.", "*want* + to."], ["I am wanting learn English.", "No."]] },
      { name: "polite", question: "At a café, what's the politest way to order?", right: ["I'd like a coffee, please.", "Yes."], wrong: [["Give coffee.", "Too direct."], ["I want coffee.", "Okay, but *I'd like* is politer."], ["Coffee me.", "No."]] },
    ],
    fixes: [
      { name: "go", question: "Correct it and type it: *I want go home.*", answers: ["I want to go home."], why: "*want to*." },
      { name: "you-come", question: "Correct it and type it: *I want that you come tomorrow.*", answers: ["I want you to come tomorrow."], why: "*want you to*." },
    ],
    teach: {
      prompt: "Teach it: how do you talk about likes and wants?",
      model: "After like, love, enjoy and hate, use the -ing form: I like cooking, she enjoys reading. After want, need and hope, use to: I want to go home, I need to call him. For someone else, say I want you to come, not I want that you come. To ask or offer politely, use would like: I'd like a tea, please. Would you like some water? Don't say I am liking it: say I like it.",
    },
    exam: {
      sort: { question: "-ing or to?", columns: ["+ -ing", "+ to"], rows: [["enjoy", 0], ["want", 1], ["don't mind", 0], ["need", 1]], why: "enjoy, don't mind + -ing; want, need + to." },
      tap: { question: "Tap the mistake.", text: "I [am liking] this song.", why: "*I like*." },
      fix: { question: "Type the short form of *I would*: *___ like a tea, please.*", answers: ["I'd"], why: "*I'd like*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "likes-wants.p-enjoy",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I enjoy reading.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I am enjoy reading.",
          "feedback": "No."
        },
        {
          "text": "I enjoy to read.",
          "feedback": "*enjoy* + -ing."
        },
        {
          "text": "I enjoy read.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "likes-wants.p-want",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I wanting go home.",
          "feedback": "No."
        },
        {
          "text": "I want go home.",
          "feedback": "Needs *to*."
        },
        {
          "text": "I want to go home.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I want going home.",
          "feedback": "*want to*."
        }
      ]
    },
    {
      "id": "likes-wants.p-like",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I am liking it.",
          "feedback": "No -ing."
        },
        {
          "text": "I like it.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I am like it.",
          "feedback": "No."
        },
        {
          "text": "I liking it.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "likes-wants.p-polite",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "You're at a café. Politest order?",
      "options": [
        {
          "text": "Coffee.",
          "feedback": "Too short."
        },
        {
          "text": "I want coffee.",
          "feedback": "Less polite."
        },
        {
          "text": "Give me coffee.",
          "feedback": "Too direct."
        },
        {
          "text": "I'd like a coffee, please.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "likes-wants.p-you-come",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I want that you come.",
          "feedback": "*want you to*."
        },
        {
          "text": "I want you to come.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I want you come.",
          "feedback": "Needs *to*."
        },
        {
          "text": "I want you coming.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "likes-wants.p-mind",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*I don't mind walking* means:",
      "options": [
        {
          "text": "I can't walk.",
          "feedback": "No."
        },
        {
          "text": "I hate walking.",
          "feedback": "No."
        },
        {
          "text": "I forgot to walk.",
          "feedback": "No."
        },
        {
          "text": "Walking is okay for me.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "likes-wants.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "I [want go] to the beach.",
      "explanation": "*want to go*.",
      "form": "tap"
    },
    {
      "id": "likes-wants.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "She [enjoys to cook] for her family.",
      "explanation": "*enjoys cooking*.",
      "form": "tap"
    },
    {
      "id": "likes-wants.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the mistake.",
      "text": "I [am liking] this film.",
      "explanation": "*I like*.",
      "form": "tap"
    },
    {
      "id": "likes-wants.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the mistake.",
      "text": "My mother [wants that I study] medicine.",
      "explanation": "*wants me to study*.",
      "form": "tap"
    },
    {
      "id": "likes-wants.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the mistake.",
      "text": "I [like to cooking] on Sundays.",
      "explanation": "*like cooking* / *like to cook*.",
      "form": "tap"
    },
    {
      "id": "likes-wants.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the less polite phrase.",
      "text": "Waiter: *What would you like?* Me: [I want a dosa.]",
      "explanation": "*I'd like a dosa, please.*",
      "form": "tap"
    },
    {
      "id": "likes-wants.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "+ -ing or + to?",
      "columns": [
        "+ -ing",
        "+ to"
      ],
      "rows": [
        {
          "label": "enjoy",
          "answer": [
            0
          ]
        },
        {
          "label": "want",
          "answer": [
            1
          ]
        },
        {
          "label": "need",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "enjoy + -ing; want, need + to.",
      "form": "table"
    },
    {
      "id": "likes-wants.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Correct or wrong?",
      "columns": [
        "correct",
        "wrong"
      ],
      "rows": [
        {
          "label": "I love dancing.",
          "answer": [
            0
          ]
        },
        {
          "label": "I want learn.",
          "answer": [
            1
          ]
        },
        {
          "label": "I hope to visit.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Patterns.",
      "form": "table"
    },
    {
      "id": "likes-wants.p-sort-d",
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
          "label": "I'd like to book a table.",
          "answer": [
            0
          ]
        },
        {
          "label": "Would you like some water?",
          "answer": [
            0
          ]
        },
        {
          "label": "I am wanting tea.",
          "answer": [
            1
          ]
        },
        {
          "label": "I want that you help me.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "*I'd like*; *want you to*.",
      "form": "table"
    },
    {
      "id": "likes-wants.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the short form of *I would*: *___ like a tea, please.*",
      "fields": [
        {
          "answers": [
            "I'd"
          ],
          "format": "text"
        }
      ],
      "explanation": "*I'd like*.",
      "form": "fix"
    },
    {
      "id": "likes-wants.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I'd like a cup of tea, please."
      ],
      "explanation": "Polite.",
      "form": "fix"
    },
    {
      "id": "likes-wants.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *I want go home.*",
      "fields": [
        {
          "answers": [
            "I want to go home."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*want to*.",
      "form": "fix"
    },
    {
      "id": "likes-wants.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *I enjoy to watch cricket.*",
      "fields": [
        {
          "answers": [
            "I enjoy watching cricket."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*enjoy watching*.",
      "form": "fix"
    },
    {
      "id": "likes-wants.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Would you like some water?"
      ],
      "explanation": "An offer.",
      "form": "fix"
    },
    {
      "id": "likes-wants.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct it and type it: *I want that you come tomorrow.*",
      "fields": [
        {
          "answers": [
            "I want you to come tomorrow."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*want you to*.",
      "form": "fix"
    },
    {
      "id": "likes-wants.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two sentences about things you like, with -ing. [2]",
      "modelAnswer": "I like cooking for my family.\nI enjoy watching cricket on TV.",
      "form": "short"
    },
    {
      "id": "likes-wants.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "When do you use I'd like instead of I want? Give an example. [2]",
      "modelAnswer": "When you ask politely, in a shop or a restaurant.\nI'd like a tea, please.",
      "form": "short"
    },
    {
      "id": "likes-wants.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Correct these: I want go. I enjoy to read. I am liking it. [3]",
      "modelAnswer": "I want to go (want + to).\nI enjoy reading (enjoy + -ing).\nI like it (no -ing with like here).",
      "form": "short"
    },
  ],
  // practice-bank:end
};

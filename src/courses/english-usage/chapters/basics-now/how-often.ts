import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 0 (Start here: the basics), gap check 2. How often: always, usually, never.

export const howOften: Topic = {
  id: "how-often",
  ...usageLesson("how-often", {
    title: "How often: always, usually, never",
    summary: "Saying how often you do things: always, usually, often, sometimes, rarely, never; where they go (I always walk to work; She is usually late: after am/is/are, before other verbs); every day, twice a week, once a month at the end; the question How often…?; and slips like I go always, I am always go, Never I eat meat and two times in a week.",
    notes: [
      {
        heading: "From always to never",
        text: "**always** (100%) → **usually** → **often** → **sometimes** → **rarely** → **never** (0%)\n- I **always** drink tea in the morning.\n- We **sometimes** eat out on Sundays.\n- He **never** smokes.",
      },
      {
        heading: "Where they go",
        text: "- **Before** most verbs: I **always walk** to work. She **often calls** her mother.\n- **After** am / is / are: He **is usually** late. They **are never** at home.\n- With *don't / doesn't*: I **don't usually** eat breakfast.",
      },
      {
        heading: "Every day, twice a week",
        text: "These go at the **end**:\n- I go to the gym **twice a week**.\n- We visit my grandparents **once a month**.\n- She checks her email **every day**.\n**once, twice, three times** + **a** day / week / month / year.",
      },
      {
        heading: "Asking: How often…?",
        text: "- **How often do you** go home? → *Every weekend. / About once a month.*\n- **How often does** the bus come? → *Every twenty minutes.*",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *I go always to the temple* → **I always go to the temple.**\n- *I am always go* → **I always go**\n- *Never I eat meat* → **I never eat meat.**\n- *two times in a week* → **twice a week**\n- *I don't never* → **I never / I don't ever**",
      },
    ],
    sheet: {
      definitions: [{ term: "twice", meaning: "Two times: *twice a week*." }],
      points: ["always → usually → often → sometimes → rarely → never.", "Before most verbs; after am/is/are.", "every day, twice a week: at the end."],
      mistakes: ["I go always", "I am always go", "two times in a week"],
      tip: "*I always go*, but *I'm always late*.",
    },
    choose: [
      { name: "place", question: "Which is correct?", right: ["I usually take the bus.", "Yes: before the verb."], wrong: [["I take usually the bus.", "Before the verb."], ["Usually I am take the bus.", "No *am*."], ["I usually am take the bus.", "No *am*."]] },
      { name: "be", question: "Which is correct?", right: ["She is always on time.", "Yes: after *is*."], wrong: [["She always is on time.", "After *is*."], ["Always she on time.", "Needs *is*."], ["She is on time always every.", "Not natural."]] },
      { name: "twice", question: "Natural way to say *two times in a week*?", right: ["twice a week", "Yes."], wrong: [["two times in week", "No."], ["double week", "No."], ["two weekly times", "No."]] },
    ],
    fixes: [
      { name: "always", question: "Correct it and type it: *I go always to the market on Sunday.*", answers: ["I always go to the market on Sunday.", "I always go to the market on Sundays."], why: "*always* before the verb." },
    ],
    orders: [
      { name: "often", question: "Put the words in order.", answers: ["How often do you call your parents?"], why: "*How often do you…?*" },
    ],
    teach: {
      prompt: "Teach it: how do you say how often you do something?",
      model: "Use always, usually, often, sometimes, rarely or never. They go before most verbs, like I always walk to work, but after am, is or are, like He is usually late. Phrases like every day, once a month and twice a week go at the end: I go to the gym twice a week. To ask, say How often do you…? Don't say I go always or two times in a week.",
    },
    exam: {
      sort: { question: "Correct or wrong?", columns: ["correct", "wrong"], rows: [["I never eat meat.", 0], ["Never I eat meat.", 1], ["He is often tired.", 0], ["He often is tired.", 1]], why: "Before verbs; after be." },
      tap: { question: "Tap the mistake.", text: "We visit my aunt [two times in a month].", why: "*twice a month*." },
      fix: { question: "Type the word for *two times*.", answers: ["twice"], why: "*twice*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "how-often.p-most",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which word means 100% of the time?",
      "options": [
        {
          "text": "often",
          "feedback": "Less."
        },
        {
          "text": "rarely",
          "feedback": "Almost never."
        },
        {
          "text": "sometimes",
          "feedback": "Less."
        },
        {
          "text": "always",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "how-often.p-zero",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which word means 0%?",
      "options": [
        {
          "text": "usually",
          "feedback": "Much more."
        },
        {
          "text": "never",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "rarely",
          "feedback": "A little."
        },
        {
          "text": "sometimes",
          "feedback": "More."
        }
      ]
    },
    {
      "id": "how-often.p-place",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I walk usually to work.",
          "feedback": "Before the verb."
        },
        {
          "text": "Usually I am walk to work.",
          "feedback": "No *am*."
        },
        {
          "text": "I am usually walk to work.",
          "feedback": "No *am*."
        },
        {
          "text": "I usually walk to work.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "how-often.p-be",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "He is late never.",
          "feedback": "No."
        },
        {
          "text": "Never he is late.",
          "feedback": "No."
        },
        {
          "text": "He never is late.",
          "feedback": "After *is*."
        },
        {
          "text": "He is never late.",
          "correct": true,
          "feedback": "Yes: after *is*."
        }
      ]
    },
    {
      "id": "how-often.p-twice",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*Two times a week* is better as:",
      "options": [
        {
          "text": "twice a week",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "double a week",
          "feedback": "No."
        },
        {
          "text": "two times in a week",
          "feedback": "No."
        },
        {
          "text": "twice in week",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "how-often.p-ask",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "How do you ask about a habit?",
      "options": [
        {
          "text": "When often do you go?",
          "feedback": "No."
        },
        {
          "text": "How many do you go to the gym?",
          "feedback": "*How often*."
        },
        {
          "text": "How often do you go to the gym?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "How often you go to the gym?",
          "feedback": "Needs *do*."
        }
      ]
    },
    {
      "id": "how-often.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "I [go always] to the temple on Fridays.",
      "explanation": "*always go*.",
      "form": "tap"
    },
    {
      "id": "how-often.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "We visit them [two times in a month].",
      "explanation": "*twice a month*.",
      "form": "tap"
    },
    {
      "id": "how-often.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong order.",
      "text": "[Never I eat] meat.",
      "explanation": "*I never eat*.",
      "form": "tap"
    },
    {
      "id": "how-often.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the extra word.",
      "text": "I [am] always go to bed at ten.",
      "explanation": "*I always go*.",
      "form": "tap"
    },
    {
      "id": "how-often.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong position.",
      "text": "She [often is] busy on Mondays.",
      "explanation": "*is often*.",
      "form": "tap"
    },
    {
      "id": "how-often.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the double negative.",
      "text": "I [don't never] drink coffee.",
      "explanation": "*never* / *don't ever*.",
      "form": "tap"
    },
    {
      "id": "how-often.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "More often or less often than *sometimes*?",
      "columns": [
        "more often",
        "less often"
      ],
      "rows": [
        {
          "label": "usually",
          "answer": [
            0
          ]
        },
        {
          "label": "rarely",
          "answer": [
            1
          ]
        },
        {
          "label": "always",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "always → never.",
      "form": "table"
    },
    {
      "id": "how-often.p-sort-a",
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
          "label": "I always walk.",
          "answer": [
            0
          ]
        },
        {
          "label": "I walk always.",
          "answer": [
            1
          ]
        },
        {
          "label": "She is usually late.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Before verbs; after be.",
      "form": "table"
    },
    {
      "id": "how-often.p-sort-d",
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
          "label": "once a month",
          "answer": [
            0
          ]
        },
        {
          "label": "one time in a month",
          "answer": [
            1
          ]
        },
        {
          "label": "three times a year",
          "answer": [
            0
          ]
        },
        {
          "label": "twice in a week",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "once, twice, three times + a.",
      "form": "table"
    },
    {
      "id": "how-often.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for *two times*.",
      "fields": [
        {
          "answers": [
            "twice"
          ],
          "format": "text"
        }
      ],
      "explanation": "*twice*.",
      "form": "fix"
    },
    {
      "id": "how-often.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I usually get up at six."
      ],
      "explanation": "Before the verb.",
      "form": "fix"
    },
    {
      "id": "how-often.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *I go always to the market on Sunday.*",
      "fields": [
        {
          "answers": [
            "I always go to the market on Sunday.",
            "I always go to the market on Sundays."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*always* before the verb.",
      "form": "fix"
    },
    {
      "id": "how-often.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *She always is late.*",
      "fields": [
        {
          "answers": [
            "She is always late.",
            "She's always late."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "After *is*.",
      "form": "fix"
    },
    {
      "id": "how-often.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "How often does the bus come?"
      ],
      "explanation": "Asking how often.",
      "form": "fix"
    },
    {
      "id": "how-often.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct it and type it: *I am going to gym two times in a week.*",
      "fields": [
        {
          "answers": [
            "I go to the gym twice a week.",
            "I'm going to the gym twice a week.",
            "I am going to the gym twice a week."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*the gym*, *twice a week*.",
      "form": "fix"
    },
    {
      "id": "how-often.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Put these in order from most to least often: never, always, sometimes, usually. [2]",
      "modelAnswer": "always, usually, sometimes, never.\nAlways is the most often; never is zero.",
      "form": "short"
    },
    {
      "id": "how-often.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Where do always and never go in a sentence? [2]",
      "modelAnswer": "Before most verbs: I always walk.\nAfter am, is or are: He is never late.",
      "form": "short"
    },
    {
      "id": "how-often.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Write three sentences about how often you do things, with always, sometimes and twice a week. [3]",
      "modelAnswer": "I always drink tea in the morning.\nI sometimes eat out on Sundays.\nI go to the gym twice a week.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

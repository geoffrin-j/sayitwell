import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// General English, notes then a workshop (docs/english.md). Is / are, was / were (subject–verb agreement with be).

export const isAre: Topic = {
  id: "is-are",
  ...usageLesson("is-are", {
    title: "Is or are? Was or were?",
    summary: "Matching is/are and was/were to the subject: is and was with he, she, it and singular nouns, are and were with you, we, they and plurals; the special cases I am / I was and you were; and finding the real subject in phrases like one of my friends.",
    notes: [
      {
        heading: "The pattern",
        text: "| subject | present | past |\n|---|---|---|\n| I | am | was |\n| he, she, it, one thing | is | was |\n| you, we, they, plurals | are | were |\nNote: **you** always takes **are / were**, even for one person: *You **were** right.* ✓ (✗ *you was*)",
      },
      {
        heading: "Find the real subject",
        text: "- **One of** + plural: the subject is **one**. **One of** my friends **is** a pilot. ✓\n- Extra words between subject and verb don't count: The **keys** to the car **were** missing. ✓\n- Two subjects joined by **and**: plural. My **sister and I were** late. ✓",
      },
      {
        heading: "Try it",
        tone: "example",
        text: "*The box of chocolates ___ on the table.* → the **box** (one) → **was**.\n*One of the windows ___ broken.* → **one** → **is**.\n*The children in the back row ___ laughing.* → **the children** (they) → **were**.",
      },
      { heading: "Memory trick", tone: "tip", text: "- Replace the subject with **he / she / it** or **they**: *it* → is / was; *they* → are / were.\n- **You** is always plural in grammar: *you are*, *you were*." },
      { heading: "Common mistakes", tone: "mistake", text: "- *We was late* → **We were**\n- *You was right* → **You were**\n- *My parents is* → **are**\n- *One of my friends are* → **is**\n- *The keys was* → **were**" },
    ],
    sheet: {
      definitions: [
        { term: "is / was", meaning: "With he, she, it, one person or thing. (I am / I was.)" },
        { term: "are / were", meaning: "With you, we, they, plurals, X and Y." },
      ],
      points: ["You are / you were, always.", "One of + plural → is / was.", "Ignore the words between the subject and the verb."],
      mistakes: ["we was", "you was", "my parents is", "one of my friends are"],
      tip: "Swap the subject for *it* or *they* to check.",
    },
    choose: [
      { name: "we", question: "We ___ very tired after the match.", right: ["were", "Yes. *We* → were."], wrong: [["was", "*we was* is wrong."], ["is", "Wrong tense and form."], ["be", "Not a finite verb here."]] },
      { name: "one-of", question: "One of my cousins ___ a doctor.", right: ["is", "Yes. The subject is *one*."], wrong: [["are", "*cousins* isn't the subject: *one* is."], ["am", "Only with *I*."], ["were", "Plural and past."]] },
    ],
    message: {
      prompt: "Here's a message. Tap every sentence with an **is / are / was / were** mistake. There are 4.",
      segments: [
        err(1, "We was so excited about the trip to the waterfall.", "Mistake: **we were**.", true),
        ok("The road to the falls was long and narrow.", "Correct: *the road* → was."),
        err(2, "My parents is still talking about it.", "Mistake: plural, so **are**."),
        err(3, "One of the guides were very funny.", "Mistake: the subject is *one*, so **was**.", true),
        ok("The views from the top were amazing.", "Correct: *the views* → were."),
        err(4, "You was right about bringing a raincoat!", "Mistake: **you were**, always."),
      ],
      ideas: ["We was → were", "parents is → are", "One of the guides were → was", "You was → You were"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *You was late again.*", answers: ["You were late again."], why: "*you were*." },
      { name: "fix2", question: "Correct the sentence and type it: *The flowers in the garden is beautiful.*", answers: ["The flowers in the garden are beautiful."], why: "The subject is *the flowers*: *are*." },
    ],
    teach: {
      prompt: "Teach it: how do you choose between is and are, and between was and were?",
      model: "Use is and was with he, she, it and any single person or thing, and are and were with you, we, they, plural nouns and two subjects joined by and. I takes am and was, and you always takes are and were, even for one person. Find the real subject: in 'one of my friends' the subject is one, so it takes is; ignore words between the subject and the verb.",
    },
    exam: {
      sort: { question: "was or were?", columns: ["was", "were"], rows: [["The bag of apples ___ heavy.", 0], ["You ___ brilliant!", 1], ["My brother and I ___ at home.", 1], ["Nobody ___ hurt.", 0]], why: "One thing / nobody: was. You, X and Y: were." },
      tap: { question: "Tap the wrong word.", text: "The pictures on the wall [is] mine.", why: "*the pictures* → *are*." },
      fix: { question: "Correct the sentence and type it: *One of the questions were very hard.*", answers: ["One of the questions was very hard."], why: "Subject *one*: *was*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "is-are.p-we",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "We ___ at home last night.",
      "options": [
        {
          "text": "were",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "is",
          "feedback": "Wrong."
        },
        {
          "text": "are",
          "feedback": "Wrong tense."
        },
        {
          "text": "was",
          "feedback": "*we was* is wrong."
        }
      ]
    },
    {
      "id": "is-are.p-you",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "You ___ right!",
      "options": [
        {
          "text": "be",
          "feedback": "Wrong."
        },
        {
          "text": "was",
          "feedback": "*you was* is wrong."
        },
        {
          "text": "were",
          "correct": true,
          "feedback": "Yes. *you were*, always."
        },
        {
          "text": "is",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "is-are.p-one",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "One of my friends ___ from Kenya.",
      "options": [
        {
          "text": "are",
          "feedback": "Not *friends*: *one*."
        },
        {
          "text": "is",
          "correct": true,
          "feedback": "Yes. The subject is *one*."
        },
        {
          "text": "were",
          "feedback": "Plural."
        },
        {
          "text": "am",
          "feedback": "Only with *I*."
        }
      ]
    },
    {
      "id": "is-are.p-box",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The box of pencils ___ on the shelf.",
      "options": [
        {
          "text": "am",
          "feedback": "Wrong."
        },
        {
          "text": "were",
          "feedback": "Plural."
        },
        {
          "text": "are",
          "feedback": "Not *pencils*."
        },
        {
          "text": "is",
          "correct": true,
          "feedback": "Yes. The subject is *the box*."
        }
      ]
    },
    {
      "id": "is-are.p-and",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "My sister and I ___ born in the same hospital.",
      "options": [
        {
          "text": "were",
          "correct": true,
          "feedback": "Yes. X and Y = plural."
        },
        {
          "text": "was",
          "feedback": "Two people: plural."
        },
        {
          "text": "is",
          "feedback": "Wrong."
        },
        {
          "text": "am",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "is-are.p-which",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "The keys to the shed was under the mat.",
          "feedback": "*keys* → were."
        },
        {
          "text": "The keys to the shed were under the mat.",
          "correct": true,
          "feedback": "Yes. *keys* is the subject."
        },
        {
          "text": "The keys to the shed is under the mat.",
          "feedback": "*keys* → are/were."
        },
        {
          "text": "The key to the sheds were under the mat.",
          "feedback": "*key* → was."
        }
      ]
    },
    {
      "id": "is-are.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "They [was] very kind.",
      "explanation": "*were*.",
      "form": "tap"
    },
    {
      "id": "is-are.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "You [was] late again.",
      "explanation": "*were*.",
      "form": "tap"
    },
    {
      "id": "is-are.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "One of the doors [are] locked.",
      "explanation": "*is*.",
      "form": "tap"
    },
    {
      "id": "is-are.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "The children in my class [is] noisy.",
      "explanation": "*are*.",
      "form": "tap"
    },
    {
      "id": "is-are.p-tap-d1",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two wrong words.",
      "text": "We [was] tired because the beds [was] hard.",
      "explanation": "*were*; *were*.",
      "form": "tap"
    },
    {
      "id": "is-are.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "The cost of the tickets [were] high.",
      "explanation": "*the cost* → *was*.",
      "form": "tap"
    },
    {
      "id": "is-are.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "is or are?",
      "columns": [
        "is",
        "are"
      ],
      "rows": [
        {
          "label": "she ___",
          "answer": [
            0
          ]
        },
        {
          "label": "the dogs ___",
          "answer": [
            1
          ]
        },
        {
          "label": "you ___",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "you → are.",
      "form": "table"
    },
    {
      "id": "is-are.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "was or were?",
      "columns": [
        "was",
        "were"
      ],
      "rows": [
        {
          "label": "I ___",
          "answer": [
            0
          ]
        },
        {
          "label": "we ___",
          "answer": [
            1
          ]
        },
        {
          "label": "one of them ___",
          "answer": [
            0
          ]
        },
        {
          "label": "Tom and Ana ___",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "one of them: was.",
      "form": "table"
    },
    {
      "id": "is-are.p-sort-d",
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
          "label": "The list of names is long.",
          "answer": [
            0
          ]
        },
        {
          "label": "You was brilliant.",
          "answer": [
            1
          ]
        },
        {
          "label": "My friends and I were lost.",
          "answer": [
            0
          ]
        },
        {
          "label": "One of the cakes were burnt.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Find the real subject.",
      "form": "table"
    },
    {
      "id": "is-are.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *We was at the beach.*",
      "fields": [
        {
          "answers": [
            "We were at the beach."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*were*.",
      "form": "fix"
    },
    {
      "id": "is-are.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *They is my cousins.*",
      "fields": [
        {
          "answers": [
            "They are my cousins."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*are*.",
      "form": "fix"
    },
    {
      "id": "is-are.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *You was right.*",
      "fields": [
        {
          "answers": [
            "You were right."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*were*.",
      "form": "fix"
    },
    {
      "id": "is-are.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *One of the answers are wrong.*",
      "fields": [
        {
          "answers": [
            "One of the answers is wrong."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*is*.",
      "form": "fix"
    },
    {
      "id": "is-are.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *The flowers in the vase was dying.*",
      "fields": [
        {
          "answers": [
            "The flowers in the vase were dying."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*were*.",
      "form": "fix"
    },
    {
      "id": "is-are.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *My brother and me was late.*",
      "fields": [
        {
          "answers": [
            "My brother and I were late."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*My brother and I were*.",
      "form": "fix"
    },
    {
      "id": "is-are.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why is *you was* wrong? Write the correct form. [2]",
      "modelAnswer": "You always takes the plural form of the verb, even for one person.\nThe correct form is you were.",
      "form": "short"
    },
    {
      "id": "is-are.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain why *One of my friends is* uses *is*. [2]",
      "modelAnswer": "The subject is one, which is singular.\nMy friends only describes which one, so it doesn't decide the verb.",
      "form": "short"
    },
    {
      "id": "is-are.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain how to find the subject in *The price of the tickets ___ gone up*, and choose *has* or *have*. [3]",
      "modelAnswer": "Ask what has gone up: the price.\nOf the tickets describes the price, so it is not the subject.\nThe price is singular, so has: The price of the tickets has gone up.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 4 (Small words), gap check 2. Some, any, a lot of, no.

export const someAny: Topic = {
  id: "some-any",
  ...usageLesson("some-any", {
    title: "Some, any, a lot of, no",
    summary: "Talking about amounts without exact numbers: some in positive sentences (I bought some rice), any in questions and negatives (Do you have any questions? We don't have any milk), some in offers and requests (Would you like some tea? Can I have some water?), a lot of for a big amount, no for zero (There's no sugar), and slips like I don't have some money, Do you have some doubts? (meaning questions) and I have not any.",
    notes: [
      {
        heading: "some: yes sentences",
        text: "- I bought **some** rice.\n- There are **some** people outside.\n- We need **some** help.\n*some* works with things you can count (people, apples) and things you can't (rice, water, help).",
      },
      {
        heading: "any: questions and not",
        text: "- Do you have **any** questions?\n- Is there **any** milk?\n- We **don't** have **any** milk.\n- There **aren't any** buses after ten.",
      },
      {
        heading: "some in offers and requests",
        text: "When you expect *yes*, use **some** in a question:\n- **Would you like some** tea?\n- **Can I have some** water, please?\n- **Could you give me some** advice?",
      },
      {
        heading: "a lot of, no",
        text: "- **a lot of** = a big amount: *There's **a lot of** traffic. She has **a lot of** friends.*\n- **no** = zero: *There's **no** sugar.* = *There isn't **any** sugar.*\nDon't use two negatives: not *There isn't no sugar*.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *I don't have some money* → **I don't have any money**\n- *Any people came* → **Some people came**\n- *I have not any* → **I don't have any**\n- *There isn't no milk* → **There's no milk / There isn't any milk**\n- *Do you have any doubts?* (meaning questions) → **Do you have any questions?**",
      },
    ],
    sheet: {
      definitions: [{ term: "a lot of", meaning: "A big amount: *a lot of traffic, a lot of friends*." }],
      points: ["some: yes sentences, offers, requests.", "any: questions and not.", "no = not any."],
      mistakes: ["I don't have some", "There isn't no", "I have not any"],
      tip: "*not … any* = *no*.",
    },
    choose: [
      { name: "neg", question: "Which is correct?", right: ["We don't have any bread.", "Yes."], wrong: [["We don't have some bread.", "Negative: any."], ["We don't have no bread.", "Two negatives."], ["We have not any bread.", "Use *don't have*."]] },
      { name: "offer", question: "You're offering a guest a drink. Which is best?", right: ["Would you like some tea?", "Yes: *some* in offers."], wrong: [["Would you like any tea?", "Offers use *some*."], ["You want tea any?", "No."], ["Do you like a tea some?", "No."]] },
      { name: "doubt", question: "At the end of a talk, what should the speaker ask?", right: ["Do you have any questions?", "Yes."], wrong: [["Do you have any doubts?", "*doubt* means you're not sure it's true."], ["Do you have some doubt?", "No."], ["Any doubts are there?", "No."]] },
    ],
    fixes: [
      { name: "money", question: "Correct it and type it: *I don't have some money.*", answers: ["I don't have any money.", "I do not have any money.", "I have no money."], why: "*any* after not." },
      { name: "no-no", question: "Correct it and type it: *There isn't no sugar.*", answers: ["There isn't any sugar.", "There is no sugar.", "There's no sugar.", "There is not any sugar."], why: "One negative." },
    ],
    teach: {
      prompt: "Teach it: when do you use some, any and no?",
      model: "Use some in positive sentences, like I bought some rice, and in offers and requests, like Would you like some tea? Use any in questions and negatives: Do you have any questions? We don't have any milk. No means zero: There's no sugar means There isn't any sugar. Don't use two negatives, like There isn't no sugar, and use a lot of for a big amount.",
    },
    exam: {
      sort: { question: "some or any?", columns: ["some", "any"], rows: [["I'd like ___ water, please.", 0], ["Are there ___ seats left?", 1], ["She bought ___ fruit.", 0], ["I didn't see ___ buses.", 1]], why: "some: yes and offers; any: questions and not." },
      tap: { question: "Tap the mistake.", text: "Sorry, I don't have [some] change.", why: "*any change*." },
      fix: { question: "Type one word that means *not any*: *There's ___ milk.*", answers: ["no"], why: "*no* = not any.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "some-any.p-pos",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I bought rices.",
          "feedback": "No."
        },
        {
          "text": "I bought a rice.",
          "feedback": "*some rice*."
        },
        {
          "text": "I bought any rice.",
          "feedback": "Positive: some."
        },
        {
          "text": "I bought some rice.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "some-any.p-neg",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "We don't have some bread.",
          "feedback": "Negative: any."
        },
        {
          "text": "We don't have any bread.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "We have not any bread.",
          "feedback": "*don't have*."
        },
        {
          "text": "We don't have no bread.",
          "feedback": "Two negatives."
        }
      ]
    },
    {
      "id": "some-any.p-question",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Are there some seats left?",
          "feedback": "Questions: usually any."
        },
        {
          "text": "Are there any seats left?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Are there no seats left any?",
          "feedback": "No."
        },
        {
          "text": "Is there seats any?",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "some-any.p-offer",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Offering a guest a drink:",
      "options": [
        {
          "text": "Would you like some tea?",
          "correct": true,
          "feedback": "Yes: offers use some."
        },
        {
          "text": "Like tea some?",
          "feedback": "No."
        },
        {
          "text": "Would you like any tea?",
          "feedback": "*some*."
        },
        {
          "text": "You want any tea?",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "some-any.p-no",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*There's no sugar* means:",
      "options": [
        {
          "text": "There isn't any sugar.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "There's a lot of sugar.",
          "feedback": "No."
        },
        {
          "text": "There's a little sugar.",
          "feedback": "No."
        },
        {
          "text": "There's no one.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "some-any.p-questions",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "At the end of a class, the teacher asks:",
      "options": [
        {
          "text": "Do you have some doubts?",
          "feedback": "No."
        },
        {
          "text": "Do you have any doubts?",
          "feedback": "*doubt* means not believing something."
        },
        {
          "text": "Do you have any questions?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Any doubts are there?",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "some-any.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "Sorry, I don't have [some] change.",
      "explanation": "*any*.",
      "form": "tap"
    },
    {
      "id": "some-any.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "There isn't [no] milk.",
      "explanation": "*any*.",
      "form": "tap"
    },
    {
      "id": "some-any.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the mistake.",
      "text": "[Any people] came to the meeting late.",
      "explanation": "*Some people*.",
      "form": "tap"
    },
    {
      "id": "some-any.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word to change in this request.",
      "text": "Can I have [any] water, please?",
      "explanation": "*some* in requests.",
      "form": "tap"
    },
    {
      "id": "some-any.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the mistake.",
      "text": "I [have not any] questions.",
      "explanation": "*don't have any*.",
      "form": "tap"
    },
    {
      "id": "some-any.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that means a big amount.",
      "text": "There was [a lot of] traffic today.",
      "explanation": "*a lot of*.",
      "form": "tap"
    },
    {
      "id": "some-any.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "some or any?",
      "columns": [
        "some",
        "any"
      ],
      "rows": [
        {
          "label": "I need ___ help.",
          "answer": [
            0
          ]
        },
        {
          "label": "We don't have ___ eggs.",
          "answer": [
            1
          ]
        },
        {
          "label": "She bought ___ apples.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "some: yes; any: not.",
      "form": "table"
    },
    {
      "id": "some-any.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "some or any?",
      "columns": [
        "some",
        "any"
      ],
      "rows": [
        {
          "label": "Would you like ___ coffee?",
          "answer": [
            0
          ]
        },
        {
          "label": "Is there ___ water?",
          "answer": [
            1
          ]
        },
        {
          "label": "Can I have ___ bread?",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Offers and requests: some.",
      "form": "table"
    },
    {
      "id": "some-any.p-sort-d",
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
          "label": "There's no time.",
          "answer": [
            0
          ]
        },
        {
          "label": "There isn't no time.",
          "answer": [
            1
          ]
        },
        {
          "label": "There isn't any time.",
          "answer": [
            0
          ]
        },
        {
          "label": "I don't have some time.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "One negative.",
      "form": "table"
    },
    {
      "id": "some-any.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type one word that means *not any*: *There's ___ milk.*",
      "fields": [
        {
          "answers": [
            "no"
          ],
          "format": "text"
        }
      ],
      "explanation": "*no*.",
      "form": "fix"
    },
    {
      "id": "some-any.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Would you like some biscuits?"
      ],
      "explanation": "An offer.",
      "form": "fix"
    },
    {
      "id": "some-any.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *I don't have some money.*",
      "fields": [
        {
          "answers": [
            "I don't have any money.",
            "I do not have any money.",
            "I have no money."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*any*.",
      "form": "fix"
    },
    {
      "id": "some-any.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *There isn't no sugar.*",
      "fields": [
        {
          "answers": [
            "There isn't any sugar.",
            "There is no sugar.",
            "There's no sugar.",
            "There is not any sugar."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "One negative.",
      "form": "fix"
    },
    {
      "id": "some-any.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "We don't have any milk left."
      ],
      "explanation": "any in a negative.",
      "form": "fix"
    },
    {
      "id": "some-any.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it a polite request and type it: *Give me water.* (start *Can I have*)",
      "fields": [
        {
          "answers": [
            "Can I have some water, please?",
            "Can I have some water please?",
            "Can I have some water?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*some* in requests.",
      "form": "fix"
    },
    {
      "id": "some-any.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "When do you use some and when do you use any? [2]",
      "modelAnswer": "Some in positive sentences: I bought some rice.\nAny in questions and negatives: We don't have any milk.",
      "form": "short"
    },
    {
      "id": "some-any.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why do we say Would you like some tea? and not any? [2]",
      "modelAnswer": "In offers and requests, you expect yes.\nSo we use some, as in positive sentences.",
      "form": "short"
    },
    {
      "id": "some-any.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Correct these: I don't have some money. There isn't no milk. I have not any. [3]",
      "modelAnswer": "I don't have any money.\nThere isn't any milk, or There's no milk.\nI don't have any, not I have not any.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

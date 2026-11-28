import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 0 (Start here: the basics). Plurals: -s, -es, -ies, irregular plurals, this/these.

export const plurals: Topic = {
  id: "plurals",
  ...usageLesson("plurals", {
    title: "Plurals: one book, two books",
    summary: "Making more than one: add -s (books), -es after s, sh, ch, x (buses, boxes), -ies after a consonant + y (cities); irregular plurals (men, women, children, people); a plural after numbers (two years, not two year); and this/that with one, these/those with more than one.",
    notes: [
      {
        heading: "Add -s",
        text: "Most words just add **-s**:\n- one book → two **books**\n- one car → three **cars**\n- one friend → many **friends**",
      },
      {
        heading: "Some spelling changes",
        text: "- After **s, sh, ch, x**, add **-es**: bus → **buses**, dish → **dishes**, watch → **watches**, box → **boxes**\n- Consonant + **y** → **-ies**: city → **cities**, baby → **babies** (but day → **days**, boy → **boys**)\n- Some **-f / -fe** → **-ves**: knife → **knives**, life → **lives**",
      },
      {
        heading: "Special plurals",
        tone: "tip",
        text: "Learn these by heart:\n- man → **men**, woman → **women**\n- child → **children**, person → **people**\n- foot → **feet**, tooth → **teeth**\nThey never take -s: *childrens*, *peoples* (for many persons) ✗.",
      },
      {
        heading: "After a number, use the plural",
        text: "Many Indian languages keep the word the same after a number. English doesn't:\n- *two year* ✗ → **two years** ✓\n- *five rupee* ✗ → **five rupees** ✓\n- **this** book / **that** book (one) → **these** books / **those** books (more)",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *I have three brother* → **I have three brothers**\n- *These book is mine* → **These books are mine**\n- *Many peoples came* → **Many people came**\n- *two childs* → **two children**",
      },
    ],
    sheet: {
      definitions: [{ term: "Plural", meaning: "More than one: books, buses, cities, children." }],
      points: ["Most words: -s.", "s, sh, ch, x: -es. Consonant + y: -ies.", "men, women, children, people, feet, teeth.", "this/that + one; these/those + more."],
      mistakes: ["three brother", "these book", "peoples", "childs"],
      tip: "See a number above one? Check the next word is plural.",
    },
    choose: [
      { name: "number", question: "I have worked here for five ___.", right: ["years", "Yes: after five, plural."], wrong: [["year", "After a number above one, use the plural."], ["yeares", "Just -s."], ["years'", "No apostrophe."]] },
      { name: "people", question: "How many ___ came to the wedding?", right: ["people", "Yes: *people* is already plural."], wrong: [["peoples", "No -s for many persons."], ["persons", "Very formal; use *people*."], ["peoplees", "Not a word."]] },
    ],
    message: {
      prompt: "A note about an office event. Tap every sentence with a **plural mistake**. There are 4.",
      segments: [
        ok("Thank you all for coming!", "Correct.", true),
        err(1, "More than fifty peoples joined the event.", "Mistake: **fifty people**."),
        err(2, "We gave prizes to three childs from the staff families.", "Mistake: **three children**."),
        ok("The food was excellent.", "Correct.", true),
        err(3, "These photo will be shared on Monday.", "Mistake: **These photos**."),
        err(4, "We also collected two box of old clothes for donation.", "Mistake: **two boxes**."),
      ],
      ideas: ["fifty people", "three children", "These photos", "two boxes"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *I bought two watch for my sons.*", answers: ["I bought two watches for my sons."], why: "*watch* → watches." },
      { name: "fix2", question: "Correct the sentence and type it: *These city are very crowded.*", answers: ["These cities are very crowded."], why: "*city* → cities, with *are*." },
    ],
    teach: {
      prompt: "Teach it: how do you make a word plural in English?",
      model: "Most words add -s, like books. Words ending in s, sh, ch or x add -es, like buses and boxes. A consonant followed by y becomes -ies, like cities. Some words are special: men, women, children, people, feet and teeth. After any number above one, the word must be plural, so we say 'two years', not 'two year'. Use this and that for one, and these and those for more than one.",
    },
    exam: {
      sort: { question: "Which plural is correct?", columns: ["Correct", "Wrong"], rows: [["two buses", 0], ["three babys", 1], ["many women", 0], ["four childrens", 1]], why: "buses; babies; women; children." },
      tap: { question: "Tap the word that should be plural.", text: "We stayed in Goa for six [day].", why: "*six days*." },
      fix: { question: "Correct the sentence and type it: *This shoes are new.*", answers: ["These shoes are new."], why: "*these* with more than one." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "plurals.p-s",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "I have two ___.",
      "options": [
        {
          "text": "sister",
          "feedback": "After *two*, plural."
        },
        {
          "text": "sisteres",
          "feedback": "Just -s."
        },
        {
          "text": "sisters",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "sister's",
          "feedback": "No apostrophe."
        }
      ]
    },
    {
      "id": "plurals.p-es",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "We need three ___.",
      "options": [
        {
          "text": "box",
          "feedback": "After *three*, plural."
        },
        {
          "text": "boxies",
          "feedback": "Wrong."
        },
        {
          "text": "boxs",
          "feedback": "After x: -es."
        },
        {
          "text": "boxes",
          "correct": true,
          "feedback": "Yes: x → -es."
        }
      ]
    },
    {
      "id": "plurals.p-ies",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Mumbai and Delhi are big ___.",
      "options": [
        {
          "text": "cityes",
          "feedback": "Wrong."
        },
        {
          "text": "city",
          "feedback": "Two cities."
        },
        {
          "text": "citys",
          "feedback": "-y → -ies."
        },
        {
          "text": "cities",
          "correct": true,
          "feedback": "Yes: consonant + y → -ies."
        }
      ]
    },
    {
      "id": "plurals.p-children",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "How many ___ are in the class?",
      "options": [
        {
          "text": "children",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "childs",
          "feedback": "Special plural: children."
        },
        {
          "text": "childrens",
          "feedback": "Already plural."
        },
        {
          "text": "child",
          "feedback": "Plural needed."
        }
      ]
    },
    {
      "id": "plurals.p-these",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "___ shoes are very comfortable.",
      "options": [
        {
          "text": "This",
          "feedback": "*this* is for one."
        },
        {
          "text": "Thises",
          "feedback": "Not a word."
        },
        {
          "text": "These",
          "correct": true,
          "feedback": "Yes: more than one."
        },
        {
          "text": "That",
          "feedback": "*that* is for one."
        }
      ]
    },
    {
      "id": "plurals.p-days",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "We stayed for three dayes.",
          "feedback": "Just -s."
        },
        {
          "text": "We stayed for three day.",
          "feedback": "After *three*, plural."
        },
        {
          "text": "We stayed for three daies.",
          "feedback": "Vowel + y: just -s."
        },
        {
          "text": "We stayed for three days.",
          "correct": true,
          "feedback": "Yes: vowel + y → -s."
        }
      ]
    },
    {
      "id": "plurals.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that should be plural.",
      "text": "I have three [brother].",
      "explanation": "*brothers*.",
      "form": "tap"
    },
    {
      "id": "plurals.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong plural.",
      "text": "There are many [peoples] here.",
      "explanation": "*people*.",
      "form": "tap"
    },
    {
      "id": "plurals.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "[This] books are mine.",
      "explanation": "*These books*.",
      "form": "tap"
    },
    {
      "id": "plurals.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong plural.",
      "text": "She bought two [watchs].",
      "explanation": "*watches*.",
      "form": "tap"
    },
    {
      "id": "plurals.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong plural.",
      "text": "The [babys] are sleeping.",
      "explanation": "*babies*.",
      "form": "tap"
    },
    {
      "id": "plurals.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that should be plural.",
      "text": "It costs fifty [rupee].",
      "explanation": "*rupees*.",
      "form": "tap"
    },
    {
      "id": "plurals.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Correct plural or wrong?",
      "columns": [
        "Correct",
        "Wrong"
      ],
      "rows": [
        {
          "label": "books",
          "answer": [
            0
          ]
        },
        {
          "label": "bookes",
          "answer": [
            1
          ]
        },
        {
          "label": "cars",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Most words: -s.",
      "form": "table"
    },
    {
      "id": "plurals.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Correct plural or wrong?",
      "columns": [
        "Correct",
        "Wrong"
      ],
      "rows": [
        {
          "label": "dishes",
          "answer": [
            0
          ]
        },
        {
          "label": "childrens",
          "answer": [
            1
          ]
        },
        {
          "label": "women",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "-es after sh; children.",
      "form": "table"
    },
    {
      "id": "plurals.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "this or these?",
      "columns": [
        "this",
        "these"
      ],
      "rows": [
        {
          "label": "___ phone",
          "answer": [
            0
          ]
        },
        {
          "label": "___ phones",
          "answer": [
            1
          ]
        },
        {
          "label": "___ people",
          "answer": [
            1
          ]
        },
        {
          "label": "___ city",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "this + one; these + more.",
      "form": "table"
    },
    {
      "id": "plurals.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *I have two bag.*",
      "fields": [
        {
          "answers": [
            "I have two bags."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*bags*.",
      "form": "fix"
    },
    {
      "id": "plurals.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *We need five chair.*",
      "fields": [
        {
          "answers": [
            "We need five chairs."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*chairs*.",
      "form": "fix"
    },
    {
      "id": "plurals.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *There are three bus at the stop.*",
      "fields": [
        {
          "answers": [
            "There are three buses at the stop."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*buses*.",
      "form": "fix"
    },
    {
      "id": "plurals.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *Many peoples came.*",
      "fields": [
        {
          "answers": [
            "Many people came."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*people*.",
      "form": "fix"
    },
    {
      "id": "plurals.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *This mango are sweet.* (more than one mango)",
      "fields": [
        {
          "answers": [
            "These mangoes are sweet."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*These mangoes*.",
      "form": "fix"
    },
    {
      "id": "plurals.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *Two lady and three man waited.*",
      "fields": [
        {
          "answers": [
            "Two ladies and three men waited."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*ladies*, *men*.",
      "form": "fix"
    },
    {
      "id": "plurals.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How do most English words become plural? Give two examples. [2]",
      "modelAnswer": "Most add -s.\nFor example: book → books, car → cars.",
      "form": "short"
    },
    {
      "id": "plurals.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two special plurals that don't add -s. [2]",
      "modelAnswer": "man → men.\nchild → children (or person → people).",
      "form": "short"
    },
    {
      "id": "plurals.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain three spelling rules for plurals, with an example of each. [3]",
      "modelAnswer": "After s, sh, ch or x, add -es: bus → buses.\nConsonant + y becomes -ies: city → cities.\nSome -f or -fe words become -ves: knife → knives.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

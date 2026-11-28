import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 0 (Start here: the basics). Basic word order: who, does, what, where, when.

export const wordOrder: Topic = {
  id: "word-order",
  ...usageLesson("word-order", {
    title: "Word order: I eat rice",
    summary: "The basic order of an English sentence: who (subject), then the action (verb), then what (object), then where and when: I eat rice at home every day. Many Indian languages put the verb last (I rice eat); English puts it second.",
    notes: [
      {
        heading: "The basic order",
        text: "Most English sentences follow one order:\n1. **Who**: the person or thing doing it (the subject)\n2. **Does**: the action (the verb)\n3. **What**: the thing it's done to (the object)\n- **I** **eat** **rice**.\n- **My sister** **teaches** **maths**.\n- **Ravi** **bought** **a phone**.",
      },
      {
        heading: "The verb comes second",
        tone: "tip",
        text: "In Hindi, Tamil, Bengali and many other languages, the verb often comes last: *I rice eat*. In English the verb comes **straight after the subject**.\n- *I rice eat.* ✗ → **I eat rice.** ✓\n- *She English speaks.* ✗ → **She speaks English.** ✓",
      },
      {
        heading: "Then where, then when",
        text: "After the object, put **where**, then **when**:\n- I eat rice **at home** **every day**.\n- We met Priya **at the station** **yesterday**.\nA time can also go at the very start: **Every day**, I eat rice at home.",
      },
      {
        heading: "Every sentence needs a subject",
        text: "English doesn't drop the subject, even when it's clear:\n- *Am going to office.* ✗ → **I'm going to the office.** ✓\n- *Is raining.* ✗ → **It's raining.** ✓ (use **it** for weather and time)",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *I tea drink every morning* → **I drink tea every morning**\n- *Yesterday market I went* → **Yesterday I went to the market**\n- *Is very hot today* → **It's very hot today**\n- *Every day I to work go* → **Every day I go to work**",
      },
    ],
    sheet: {
      definitions: [
        { term: "Subject", meaning: "Who or what does the action: *Ravi* bought a phone." },
        { term: "Verb", meaning: "The action word: Ravi *bought* a phone." },
        { term: "Object", meaning: "What the action is done to: Ravi bought *a phone*." },
      ],
      points: ["Order: who → does → what → where → when.", "The verb comes second, straight after the subject.", "Always include a subject; use *it* for weather and time."],
      mistakes: ["I rice eat", "Is raining", "Yesterday market I went"],
      tip: "Find the action word and put it straight after the person.",
    },
    choose: [
      { name: "svo", question: "Which sentence is in the right order?", right: ["I drink tea every morning.", "Yes: who, does, what, when."], wrong: [["I tea drink every morning.", "The verb comes straight after *I*."], ["Every morning tea I drink.", "The verb should come after *I*."], ["Drink I tea every morning.", "Start with who."]] },
      { name: "it", question: "Which is correct?", right: ["It's raining outside.", "Yes: weather needs *it*."], wrong: [["Is raining outside.", "Missing the subject *it*."], ["Raining is outside.", "Wrong order."], ["Outside raining.", "No verb or subject."]] },
    ],
    message: {
      prompt: "A message to a friend. Tap every sentence with the **words in the wrong order or a missing subject**. There are 4.",
      segments: [
        ok("Hi Anu!", "Correct.", true),
        err(1, "Yesterday Chennai I reached.", "Mistake: **Yesterday I reached Chennai.**"),
        ok("The train was late.", "Correct."),
        err(2, "Is very hot here.", "Mistake: **It's very hot here.**"),
        err(3, "My cousin a new flat has bought.", "Mistake: **My cousin has bought a new flat.**", true),
        ok("It's near the beach.", "Correct."),
        err(4, "Tomorrow we the temple will visit.", "Mistake: **Tomorrow we will visit the temple.**"),
        ok("Call me soon!", "Correct: an instruction doesn't need a subject."),
      ],
      ideas: ["Yesterday I reached Chennai", "It's very hot", "has bought a new flat", "will visit the temple"],
    },
    fixes: [
      { name: "fix1", question: "Put the words in the right order and type the sentence: *My father newspaper reads every morning.*", answers: ["My father reads the newspaper every morning.", "My father reads a newspaper every morning.", "Every morning my father reads the newspaper.", "Every morning, my father reads the newspaper."], why: "Who → does → what → when." },
      { name: "fix2", question: "Add the missing subject and type it: *Is already ten o'clock.*", answers: ["It is already ten o'clock.", "It's already ten o'clock."], why: "Time needs *it*." },
    ],
    teach: {
      prompt: "Teach it: what is the basic order of an English sentence?",
      model: "An English sentence usually goes: who (the subject), then the action (the verb), then what (the object), then where and when. For example: 'I eat rice at home every day.' Many Indian languages put the verb at the end, but in English it comes straight after the subject. Every sentence needs a subject, so we say 'It's raining', not 'Is raining'.",
    },
    exam: {
      sort: { question: "Right order or wrong order?", columns: ["Right", "Wrong"], rows: [["She speaks Hindi.", 0], ["She Hindi speaks.", 1], ["We play cricket on Sundays.", 0], ["On Sundays cricket we play.", 1]], why: "The verb comes straight after the subject." },
      tap: { question: "Tap the verb that is in the wrong place.", text: "My brother a car [bought] last year.", why: "*My brother bought a car last year.*" },
      fix: { question: "Put the words in order and type the sentence: *every day / to work / I / go*", answers: ["I go to work every day.", "Every day I go to work.", "Every day, I go to work."], why: "Who → does → where → when." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "word-order.p-svo",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which sentence is in the right order?",
      "options": [
        {
          "text": "English she speaks.",
          "feedback": "Start with who."
        },
        {
          "text": "She English speaks.",
          "feedback": "The verb comes after *she*."
        },
        {
          "text": "She speaks English.",
          "correct": true,
          "feedback": "Yes: who, does, what."
        },
        {
          "text": "Speaks she English.",
          "feedback": "That's a question form."
        }
      ]
    },
    {
      "id": "word-order.p-milk",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which sentence is in the right order?",
      "options": [
        {
          "text": "Drink I milk at night.",
          "feedback": "Start with who."
        },
        {
          "text": "At night milk I drink.",
          "feedback": "Verb after *I*."
        },
        {
          "text": "I drink milk at night.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I milk drink at night.",
          "feedback": "Verb after *I*."
        }
      ]
    },
    {
      "id": "word-order.p-weather",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Cold is today.",
          "feedback": "Wrong order."
        },
        {
          "text": "Is cold today.",
          "feedback": "Missing *it*."
        },
        {
          "text": "Today cold.",
          "feedback": "No verb."
        },
        {
          "text": "It's cold today.",
          "correct": true,
          "feedback": "Yes: weather needs *it*."
        }
      ]
    },
    {
      "id": "word-order.p-where",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is in the best order?",
      "options": [
        {
          "text": "We yesterday Ravi met at the mall.",
          "feedback": "Verb after *we*."
        },
        {
          "text": "We met at the mall Ravi yesterday.",
          "feedback": "*Ravi* comes straight after *met*."
        },
        {
          "text": "We met Ravi at the mall yesterday.",
          "correct": true,
          "feedback": "Yes: who, does, what, where, when."
        },
        {
          "text": "Ravi we met yesterday at the mall.",
          "feedback": "Start with who."
        }
      ]
    },
    {
      "id": "word-order.p-time",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "It's already late.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Is already late.",
          "feedback": "Missing *it*."
        },
        {
          "text": "Late is already.",
          "feedback": "Wrong order."
        },
        {
          "text": "Already late.",
          "feedback": "No subject or verb."
        }
      ]
    },
    {
      "id": "word-order.p-long",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is in the right order?",
      "options": [
        {
          "text": "Every evening at home dinner my mother cooks.",
          "feedback": "Verb after *my mother*."
        },
        {
          "text": "My mother dinner cooks at home every evening.",
          "feedback": "Verb after *my mother*."
        },
        {
          "text": "My mother cooks dinner at home every evening.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "My mother cooks at home dinner every evening.",
          "feedback": "*dinner* straight after *cooks*."
        }
      ]
    },
    {
      "id": "word-order.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the verb that is in the wrong place.",
      "text": "I a letter [wrote].",
      "explanation": "*I wrote a letter.*",
      "form": "tap"
    },
    {
      "id": "word-order.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the verb that is in the wrong place.",
      "text": "We cricket [play] on Sundays.",
      "explanation": "*We play cricket on Sundays.*",
      "form": "tap"
    },
    {
      "id": "word-order.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the verb that is in the wrong place.",
      "text": "My uncle in Dubai [works].",
      "explanation": "*My uncle works in Dubai.*",
      "form": "tap"
    },
    {
      "id": "word-order.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the verb that is in the wrong place.",
      "text": "Yesterday the new manager us [called].",
      "explanation": "*Yesterday the new manager called us.*",
      "form": "tap"
    },
    {
      "id": "word-order.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the verb that is in the wrong place.",
      "text": "Every year my parents to Shirdi [go].",
      "explanation": "*Every year my parents go to Shirdi.*",
      "form": "tap"
    },
    {
      "id": "word-order.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the verb that is in the wrong place.",
      "text": "The children their homework quickly [finished].",
      "explanation": "*The children finished their homework quickly.*",
      "form": "tap"
    },
    {
      "id": "word-order.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Right order or wrong order?",
      "columns": [
        "Right",
        "Wrong"
      ],
      "rows": [
        {
          "label": "I like mangoes.",
          "answer": [
            0
          ]
        },
        {
          "label": "I mangoes like.",
          "answer": [
            1
          ]
        },
        {
          "label": "He reads books.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Verb after the subject.",
      "form": "table"
    },
    {
      "id": "word-order.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Right or wrong?",
      "columns": [
        "Right",
        "Wrong"
      ],
      "rows": [
        {
          "label": "It's hot today.",
          "answer": [
            0
          ]
        },
        {
          "label": "Is hot today.",
          "answer": [
            1
          ]
        },
        {
          "label": "We go to school by bus.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Every sentence needs a subject.",
      "form": "table"
    },
    {
      "id": "word-order.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Right or wrong?",
      "columns": [
        "Right",
        "Wrong"
      ],
      "rows": [
        {
          "label": "Last week we visited Ooty.",
          "answer": [
            0
          ]
        },
        {
          "label": "Last week Ooty we visited.",
          "answer": [
            1
          ]
        },
        {
          "label": "She teaches English at a school in Kochi.",
          "answer": [
            0
          ]
        },
        {
          "label": "She at a school English teaches.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Who → does → what → where → when.",
      "form": "table"
    },
    {
      "id": "word-order.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order and type the sentence: *I / tea / drink*",
      "fields": [
        {
          "answers": [
            "I drink tea."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Who → does → what.",
      "form": "fix"
    },
    {
      "id": "word-order.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Add the missing subject and type it: *Is raining.*",
      "fields": [
        {
          "answers": [
            "It is raining.",
            "It's raining."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Weather: *it*.",
      "form": "fix"
    },
    {
      "id": "word-order.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Put the words in order and type the sentence: *rice / we / eat / every day*",
      "fields": [
        {
          "answers": [
            "We eat rice every day.",
            "Every day we eat rice.",
            "Every day, we eat rice."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Who → does → what → when.",
      "form": "fix"
    },
    {
      "id": "word-order.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the order and type it: *My friend a new bike bought.*",
      "fields": [
        {
          "answers": [
            "My friend bought a new bike."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Verb after *my friend*.",
      "form": "fix"
    },
    {
      "id": "word-order.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order and type the sentence: *in Delhi / my brother / works / now*",
      "fields": [
        {
          "answers": [
            "My brother works in Delhi now.",
            "Now my brother works in Delhi.",
            "My brother now works in Delhi."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Who → does → where → when.",
      "form": "fix"
    },
    {
      "id": "word-order.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the order and type it: *Yesterday market I went with my mother.*",
      "fields": [
        {
          "answers": [
            "Yesterday I went to the market with my mother.",
            "Yesterday, I went to the market with my mother.",
            "I went to the market with my mother yesterday."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Who → does → where.",
      "form": "fix"
    },
    {
      "id": "word-order.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is the basic order of an English sentence? [2]",
      "modelAnswer": "Who (subject), then the action (verb), then what (object).\nFor example: I eat rice.",
      "form": "short"
    },
    {
      "id": "word-order.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is *Is raining* wrong? Correct it. [2]",
      "modelAnswer": "Every English sentence needs a subject.\nFor weather we use it: It's raining.",
      "form": "short"
    },
    {
      "id": "word-order.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain how English word order is different from many Indian languages, with an example. [3]",
      "modelAnswer": "Many Indian languages put the verb at the end.\nEnglish puts the verb straight after the subject.\nSo I rice eat becomes I eat rice.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

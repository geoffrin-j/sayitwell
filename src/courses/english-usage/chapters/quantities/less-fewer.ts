import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// General English, notes then a workshop (docs/english.md). Less / fewer (and amount / number).

export const lessFewer: Topic = {
  id: "less-fewer",
  ...usageLesson("less-fewer", {
    title: "Less or fewer?",
    summary: "Using fewer with countable plurals (fewer cars) and less with uncountable nouns (less traffic) in careful writing; the same split for number / amount; and the common exceptions with times, money and distances (less than ten minutes).",
    notes: [
      {
        heading: "The rule for careful writing",
        text: "- **fewer** + plural countable nouns: **fewer** cars, **fewer** mistakes, **fewer** people ✓\n- **less** + uncountable nouns: **less** traffic, **less** time, **less** sugar ✓\nIn casual speech many people say *less* for both, but in exams and formal writing, keep them separate.",
      },
      {
        heading: "The same split elsewhere",
        text: "- **number of** + countable: a large **number of** students ✓\n- **amount of** + uncountable: a large **amount of** water ✓ (✗ *amount of people*)\n- **many / much**, **few / little** follow the same pattern.",
      },
      {
        heading: "Exceptions: times, money, distances",
        text: "When you think of a quantity as **one amount**, use **less than**:\n- **less than** ten minutes, **less than** 50 dollars, **less than** five kilometres ✓\n- Also *one less thing to worry about*.",
      },
      {
        heading: "Count it?",
        tone: "example",
        text: "*There are ___ trees in the city now.* → trees can be counted → **fewer trees**.\n*There is ___ shade in summer.* → shade can't be counted → **less shade**.\n*The journey takes ___ than an hour.* → time as an amount → **less than**.",
      },
      { heading: "Common mistakes", tone: "mistake", text: "- *less people* → **fewer people**\n- *less mistakes* → **fewer mistakes**\n- *fewer water* → **less water**\n- *the amount of students* → **the number of students**" },
    ],
    sheet: {
      definitions: [
        { term: "fewer / number of", meaning: "With plural countable nouns: fewer cars, a number of students." },
        { term: "less / amount of", meaning: "With uncountable nouns: less traffic, an amount of water." },
      ],
      points: ["Times, money, distances: less than ten minutes.", "Supermarket signs often say *10 items or less*; careful writing says *or fewer*."],
      mistakes: ["less people", "less mistakes", "fewer water", "amount of students"],
      tip: "If you can count them, use *fewer*.",
    },
    choose: [
      { name: "fewer", question: "This year ___ students failed the test.", right: ["fewer", "Yes. *students* can be counted."], wrong: [["less", "*less* is for uncountable nouns."], ["little", "Doesn't fit."], ["much", "Uncountable only."]] },
      { name: "number", question: "A large ___ of people attended.", right: ["number", "Yes. *people* is countable."], wrong: [["amount", "*amount* is for uncountable nouns."], ["much", "Doesn't fit."], ["deal", "*a great deal of* is for uncountable nouns."]] },
    ],
    message: {
      prompt: "Here's a report about a car-free day. Tap every sentence with a **less / fewer** or **amount / number** mistake. There are 4.",
      segments: [
        err(1, "On the car-free day, there were much less cars in the centre.", "Mistake: countable: **far fewer cars**.", true),
        ok("There was less noise and less pollution.", "Correct: uncountable: *less*."),
        err(2, "The amount of cyclists doubled.", "Mistake: countable: **The number of cyclists**."),
        err(3, "Shops reported fewer litter on the streets.", "Mistake: uncountable: **less litter**.", true),
        ok("Most journeys took less than twenty minutes.", "Correct: time as an amount."),
        err(4, "Next year the council hopes to see even less accidents.", "Mistake: countable: **fewer accidents**."),
      ],
      ideas: ["much less cars → far fewer", "amount of cyclists → number", "fewer litter → less", "less accidents → fewer"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *I made less mistakes this time.*", answers: ["I made fewer mistakes this time."], why: "Countable: *fewer*." },
      { name: "fix2", question: "Correct the sentence and type it: *We need fewer sugar in this recipe.*", answers: ["We need less sugar in this recipe."], why: "Uncountable: *less*." },
    ],
    teach: {
      prompt: "Teach it: how do you choose between less and fewer?",
      model: "In careful writing, use fewer with plural nouns you can count, like fewer cars or fewer mistakes, and less with uncountable nouns, like less traffic or less time. The same split applies to number of, for countable nouns, and amount of, for uncountable ones. With times, money and distances thought of as one amount, use less than, as in less than ten minutes.",
    },
    exam: {
      sort: { question: "less or fewer?", columns: ["less", "fewer"], rows: [["___ homework", 0], ["___ friends", 1], ["___ electricity", 0], ["___ buses", 1]], why: "Uncountable: less. Countable: fewer." },
      tap: { question: "Tap the wrong word.", text: "There are [less] trains on Sundays.", why: "*fewer trains*." },
      fix: { question: "Correct the sentence and type it: *The amount of people here is amazing.*", answers: ["The number of people here is amazing."], why: "Countable: *number*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "less-fewer.p-fewer",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "There are ___ cars on Sundays.",
      "options": [
        {
          "text": "little",
          "feedback": "Wrong."
        },
        {
          "text": "less",
          "feedback": "*cars* is countable."
        },
        {
          "text": "much",
          "feedback": "Wrong."
        },
        {
          "text": "fewer",
          "correct": true,
          "feedback": "Yes. Countable."
        }
      ]
    },
    {
      "id": "less-fewer.p-less",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "I want to spend ___ money.",
      "options": [
        {
          "text": "less",
          "correct": true,
          "feedback": "Yes. Uncountable."
        },
        {
          "text": "many",
          "feedback": "Wrong."
        },
        {
          "text": "fewer",
          "feedback": "*money* is uncountable."
        },
        {
          "text": "few",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "less-fewer.p-number",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The ___ of visitors has grown.",
      "options": [
        {
          "text": "number",
          "correct": true,
          "feedback": "Yes. Countable."
        },
        {
          "text": "much",
          "feedback": "Wrong."
        },
        {
          "text": "amount",
          "feedback": "*amount* is for uncountable nouns."
        },
        {
          "text": "lot",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "less-fewer.p-amount",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A huge ___ of rain fell.",
      "options": [
        {
          "text": "few",
          "feedback": "Wrong."
        },
        {
          "text": "number",
          "feedback": "*rain* is uncountable."
        },
        {
          "text": "amount",
          "correct": true,
          "feedback": "Yes. Uncountable."
        },
        {
          "text": "many",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "less-fewer.p-than",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The journey takes ___ than an hour.",
      "options": [
        {
          "text": "little",
          "feedback": "Wrong."
        },
        {
          "text": "fewer",
          "feedback": "Times as an amount: *less than*."
        },
        {
          "text": "lesser",
          "feedback": "Wrong."
        },
        {
          "text": "less",
          "correct": true,
          "feedback": "Yes. Time as one amount."
        }
      ]
    },
    {
      "id": "less-fewer.p-which",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct in formal writing?",
      "options": [
        {
          "text": "Fewer students and fewer noise.",
          "feedback": "*less noise*."
        },
        {
          "text": "Less students and fewer noise.",
          "feedback": "Swapped."
        },
        {
          "text": "Fewer students and less noise.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Less students and less noise.",
          "feedback": "*fewer students*."
        }
      ]
    },
    {
      "id": "less-fewer.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "There were [less] people than last year.",
      "explanation": "*fewer*.",
      "form": "tap"
    },
    {
      "id": "less-fewer.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "Use [fewer] salt next time.",
      "explanation": "*less*.",
      "form": "tap"
    },
    {
      "id": "less-fewer.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "The [amount] of students has doubled.",
      "explanation": "*number*.",
      "form": "tap"
    },
    {
      "id": "less-fewer.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "I made [less] mistakes today.",
      "explanation": "*fewer*.",
      "form": "tap"
    },
    {
      "id": "less-fewer.p-tap-d1",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two wrong words.",
      "text": "[Less] cars means [fewer] pollution.",
      "explanation": "*Fewer cars*; *less pollution*.",
      "form": "tap"
    },
    {
      "id": "less-fewer.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "A large [amount] of people protested.",
      "explanation": "*number*.",
      "form": "tap"
    },
    {
      "id": "less-fewer.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "less or fewer?",
      "columns": [
        "less",
        "fewer"
      ],
      "rows": [
        {
          "label": "___ water",
          "answer": [
            0
          ]
        },
        {
          "label": "___ books",
          "answer": [
            1
          ]
        },
        {
          "label": "___ time",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Uncountable: less.",
      "form": "table"
    },
    {
      "id": "less-fewer.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "number or amount?",
      "columns": [
        "number",
        "amount"
      ],
      "rows": [
        {
          "label": "a ___ of eggs",
          "answer": [
            0
          ]
        },
        {
          "label": "an ___ of flour",
          "answer": [
            1
          ]
        },
        {
          "label": "a ___ of mistakes",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Countable: number.",
      "form": "table"
    },
    {
      "id": "less-fewer.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Correct or not (formal writing)?",
      "columns": [
        "Correct",
        "Wrong"
      ],
      "rows": [
        {
          "label": "It costs less than ten dollars.",
          "answer": [
            0
          ]
        },
        {
          "label": "Less people voted.",
          "answer": [
            1
          ]
        },
        {
          "label": "Fewer trains run at night.",
          "answer": [
            0
          ]
        },
        {
          "label": "We have fewer time.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "*fewer people*; *less time*.",
      "form": "table"
    },
    {
      "id": "less-fewer.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *I have less friends here.*",
      "fields": [
        {
          "answers": [
            "I have fewer friends here."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*fewer*.",
      "form": "fix"
    },
    {
      "id": "less-fewer.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *We need fewer noise.*",
      "fields": [
        {
          "answers": [
            "We need less noise."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*less*.",
      "form": "fix"
    },
    {
      "id": "less-fewer.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *The amount of cars is rising.*",
      "fields": [
        {
          "answers": [
            "The number of cars is rising."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*number*.",
      "form": "fix"
    },
    {
      "id": "less-fewer.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *There are less buses after ten.*",
      "fields": [
        {
          "answers": [
            "There are fewer buses after ten."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*fewer*.",
      "form": "fix"
    },
    {
      "id": "less-fewer.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *Less people means fewer traffic.*",
      "fields": [
        {
          "answers": [
            "Fewer people means less traffic."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Swap them.",
      "form": "fix"
    },
    {
      "id": "less-fewer.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *A large amount of tourists visit every year.*",
      "fields": [
        {
          "answers": [
            "A large number of tourists visit every year."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*number*.",
      "form": "fix"
    },
    {
      "id": "less-fewer.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "When do we use *fewer* and when *less*? Give an example of each. [2]",
      "modelAnswer": "Fewer is used with plural countable nouns, e.g. fewer cars.\nLess is used with uncountable nouns, e.g. less traffic.",
      "form": "short"
    },
    {
      "id": "less-fewer.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why do we say *less than ten minutes* even though minutes can be counted? [2]",
      "modelAnswer": "Times, money and distances are often thought of as one amount.\nSo less than is used, e.g. less than ten minutes.",
      "form": "short"
    },
    {
      "id": "less-fewer.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain the difference between *number* and *amount*, and correct *the amount of students*. [3]",
      "modelAnswer": "Number is used with countable nouns.\nAmount is used with uncountable nouns.\nStudents can be counted, so it should be the number of students.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

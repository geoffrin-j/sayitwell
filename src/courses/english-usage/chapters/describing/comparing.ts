import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 1 (Everyday words and phrases), gap check 2. Comparing: bigger, more expensive, the best.

export const comparing: Topic = {
  id: "comparing",
  ...usageLesson("comparing", {
    title: "Comparing: bigger, more expensive, the best",
    summary: "Comparing two or more things: short words + -er / the -est (cheap, cheaper, the cheapest; big, bigger, the biggest; easy, easier, the easiest), long words with more / the most (more expensive, the most comfortable), good / better / the best and bad / worse / the worst, than (bigger than my phone), as … as and not as … as, and slips like more better, more cheaper, the most best, bigger from and same like.",
    notes: [
      {
        heading: "Short words: -er, the -est",
        text: "- cheap → **cheaper** → **the cheapest**\n- big → **bigger** → **the biggest** (double the last letter)\n- easy → **easier** → **the easiest** (y → i)\n- nice → **nicer** → **the nicest**\n*This bus is **cheaper than** the train.* / *It's **the cheapest** way.*",
      },
      {
        heading: "Long words: more, the most",
        text: "- expensive → **more expensive** → **the most expensive**\n- comfortable → **more comfortable** → **the most comfortable**\n- important → **more important** → **the most important**\nUse **more** *or* -er, **never both**: not *more cheaper*.",
      },
      {
        heading: "The special ones",
        text: "- good → **better** → **the best**\n- bad → **worse** → **the worst**\n- far → **further** → **the furthest**\n*My new job is **better than** my old one.* / *That was **the worst** traffic of the year.*",
      },
      {
        heading: "than, as … as",
        text: "- Two things: **than**: *Kochi is bigger **than** Thrissur.* (not *bigger from*)\n- The same: **as … as**: *My phone is **as good as** yours.*\n- Not the same: **not as … as**: *The bus isn't **as fast as** the train.*\n- *the same as*: *My answer is **the same as** yours.* (not *same like*)",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *more better* → **better**\n- *more cheaper* → **cheaper**\n- *the most best* → **the best**\n- *bigger from my house* → **bigger than my house**\n- *same like mine* → **the same as mine**",
      },
    ],
    sheet: {
      definitions: [{ term: "than", meaning: "The word after a comparing word: *cheaper than*." }],
      points: ["Short: -er, the -est. Long: more, the most.", "good, better, the best; bad, worse, the worst.", "than; as … as; the same as."],
      mistakes: ["more better", "bigger from", "the most best", "same like"],
      tip: "Never *more* and -er together.",
    },
    choose: [
      { name: "better", question: "Which is correct?", right: ["This phone is better than the old one.", "Yes."], wrong: [["This phone is more better than the old one.", "Just *better*."], ["This phone is gooder than the old one.", "*better*."], ["This phone is better from the old one.", "*than*."]] },
      { name: "most", question: "It costs more than all the others. It's ___.", right: ["the most expensive", "Yes."], wrong: [["the expensivest", "Long word: the most."], ["the more expensive", "*the most* for all of them."], ["most expensivest", "No."]] },
      { name: "as", question: "Both buses take 40 minutes. Which fits?", right: ["The red bus is as fast as the blue bus.", "Yes: the same."], wrong: [["The red bus is faster than the blue bus.", "They're the same."], ["The red bus is as faster as the blue bus.", "*as fast as*."], ["The red bus is same fast like the blue bus.", "No."]] },
    ],
    fixes: [
      { name: "cheaper", question: "Correct it and type it: *Train tickets are more cheaper than flights.*", answers: ["Train tickets are cheaper than flights."], why: "Just *cheaper*." },
      { name: "same", question: "Correct it and type it: *My shirt is same like yours.*", answers: ["My shirt is the same as yours."], why: "*the same as*." },
    ],
    teach: {
      prompt: "Teach it: how do you compare things in English?",
      model: "For short words, add -er to compare two things and the -est for the top one: cheaper, the cheapest; bigger, the biggest. For long words, use more and the most: more expensive, the most expensive. Never use more with -er, so not more cheaper. Good becomes better and the best; bad becomes worse and the worst. Use than after the comparing word, as … as for the same, and the same as, not same like.",
    },
    exam: {
      sort: { question: "-er or more?", columns: ["-er", "more"], rows: [["cheap", 0], ["expensive", 1], ["big", 0], ["comfortable", 1]], why: "Short words: -er; long words: more." },
      tap: { question: "Tap the mistake.", text: "Kochi is [bigger from] Thrissur.", why: "*bigger than*." },
      fix: { question: "Type the top form of *bad*: *That was the ___ day of my life.*", answers: ["worst"], why: "bad, worse, the worst.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "comparing.p-cheap",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The comparing form of *cheap* is:",
      "options": [
        {
          "text": "cheaper",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "more cheap",
          "feedback": "Short word: -er."
        },
        {
          "text": "more cheaper",
          "feedback": "Never both."
        },
        {
          "text": "cheapest",
          "feedback": "That's the top one."
        }
      ]
    },
    {
      "id": "comparing.p-expensive",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The top form of *expensive* is:",
      "options": [
        {
          "text": "the expensivest",
          "feedback": "Long word: most."
        },
        {
          "text": "most expensivest",
          "feedback": "No."
        },
        {
          "text": "the most expensive",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "the more expensive",
          "feedback": "*most*."
        }
      ]
    },
    {
      "id": "comparing.p-good",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "This phone is more better than the old one.",
          "feedback": "Just *better*."
        },
        {
          "text": "This phone is gooder than the old one.",
          "feedback": "*better*."
        },
        {
          "text": "This phone is better than the old one.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "This phone is better from the old one.",
          "feedback": "*than*."
        }
      ]
    },
    {
      "id": "comparing.p-bad",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "That was the baddest traffic of the year.",
          "feedback": "*worst*."
        },
        {
          "text": "That was the most bad traffic.",
          "feedback": "*worst*."
        },
        {
          "text": "That was the worse traffic.",
          "feedback": "*the worst*."
        },
        {
          "text": "That was the worst traffic of the year.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "comparing.p-as",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The two bags cost the same. Which fits?",
      "options": [
        {
          "text": "My bag is as expensive as yours.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "My bag is same expensive like yours.",
          "feedback": "No."
        },
        {
          "text": "My bag is as more expensive as yours.",
          "feedback": "No."
        },
        {
          "text": "My bag is more expensive than yours.",
          "feedback": "They're the same."
        }
      ]
    },
    {
      "id": "comparing.p-big",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The comparing form of *big* is:",
      "options": [
        {
          "text": "biggest",
          "feedback": "That's the top one."
        },
        {
          "text": "biger",
          "feedback": "Double the g."
        },
        {
          "text": "bigger",
          "correct": true,
          "feedback": "Yes: double the g."
        },
        {
          "text": "more big",
          "feedback": "Short word: -er."
        }
      ]
    },
    {
      "id": "comparing.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "Kochi is [bigger from] Thrissur.",
      "explanation": "*bigger than*.",
      "form": "tap"
    },
    {
      "id": "comparing.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "The train is [more cheaper] than the bus.",
      "explanation": "*cheaper*.",
      "form": "tap"
    },
    {
      "id": "comparing.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the mistake.",
      "text": "My answer is [same like] yours.",
      "explanation": "*the same as*.",
      "form": "tap"
    },
    {
      "id": "comparing.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the mistake.",
      "text": "This is [the most best] biryani in town.",
      "explanation": "*the best*.",
      "form": "tap"
    },
    {
      "id": "comparing.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the mistake.",
      "text": "Today is [more hot] than yesterday.",
      "explanation": "*hotter*.",
      "form": "tap"
    },
    {
      "id": "comparing.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the mistake.",
      "text": "The bus isn't [as fast than] the train.",
      "explanation": "*as fast as*.",
      "form": "tap"
    },
    {
      "id": "comparing.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "-er or more?",
      "columns": [
        "-er",
        "more"
      ],
      "rows": [
        {
          "label": "cheap",
          "answer": [
            0
          ]
        },
        {
          "label": "expensive",
          "answer": [
            1
          ]
        },
        {
          "label": "small",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Short: -er; long: more.",
      "form": "table"
    },
    {
      "id": "comparing.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Match the forms.",
      "columns": [
        "better / the best",
        "worse / the worst",
        "further / the furthest"
      ],
      "rows": [
        {
          "label": "good",
          "answer": [
            0
          ]
        },
        {
          "label": "bad",
          "answer": [
            1
          ]
        },
        {
          "label": "far",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "The special ones.",
      "form": "table"
    },
    {
      "id": "comparing.p-sort-d",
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
          "label": "easier",
          "answer": [
            0
          ]
        },
        {
          "label": "more easier",
          "answer": [
            1
          ]
        },
        {
          "label": "the most comfortable",
          "answer": [
            0
          ]
        },
        {
          "label": "the comfortablest",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Never both.",
      "form": "table"
    },
    {
      "id": "comparing.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the top form of *bad*: *That was the ___ day of my life.*",
      "fields": [
        {
          "answers": [
            "worst"
          ],
          "format": "text"
        }
      ],
      "explanation": "*worst*.",
      "form": "fix"
    },
    {
      "id": "comparing.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "The bus is cheaper than the train."
      ],
      "explanation": "-er + than.",
      "form": "fix"
    },
    {
      "id": "comparing.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *Train tickets are more cheaper than flights.*",
      "fields": [
        {
          "answers": [
            "Train tickets are cheaper than flights."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*cheaper*.",
      "form": "fix"
    },
    {
      "id": "comparing.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *My shirt is same like yours.*",
      "fields": [
        {
          "answers": [
            "My shirt is the same as yours."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*the same as*.",
      "form": "fix"
    },
    {
      "id": "comparing.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "This is the most comfortable chair in the house."
      ],
      "explanation": "the most.",
      "form": "fix"
    },
    {
      "id": "comparing.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct it and type it: *Mumbai is more bigger from Pune.*",
      "fields": [
        {
          "answers": [
            "Mumbai is bigger than Pune."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*bigger than*.",
      "form": "fix"
    },
    {
      "id": "comparing.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How do you compare with short words and long words? [2]",
      "modelAnswer": "Short words add -er: cheaper, bigger.\nLong words use more: more expensive.",
      "form": "short"
    },
    {
      "id": "comparing.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give the forms of good and bad. [2]",
      "modelAnswer": "good, better, the best.\nbad, worse, the worst.",
      "form": "short"
    },
    {
      "id": "comparing.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Correct these: more better, bigger from, same like. [3]",
      "modelAnswer": "better (not more better).\nbigger than (not bigger from).\nthe same as (not same like).",
      "form": "short"
    },
  ],
  // practice-bank:end
};

import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 1 (Everyday words and phrases), gap check 5. Describing words or -ly words: good or well.

export const goodWell: Topic = {
  id: "good-well",
  ...usageLesson("good-well", {
    title: "Good or well, careful or carefully",
    summary: "Choosing between a describing word (for a person or thing: a careful driver, good English) and an -ly word (for how someone does something: she drives carefully, he speaks well): the -ly ending (quick → quickly, easy → easily, careful → carefully), good → well, words that stay the same (fast, hard, late, early), after look, feel, seem, taste, sound use the describing word (You look tired; The food tastes good), I'm well (healthy) vs I'm good (fine, casual), and slips like He drives careful, She speaks English very good, I am good in maths and work hardly.",
    notes: [
      {
        heading: "A thing, or how it's done?",
        text: "- **Describing word** tells you about a **person or thing**: *a **careful** driver*, *a **quick** lunch*, *her English is **good***.\n- **-ly word** tells you **how** someone **does** something: *she drives **carefully***, *we ate **quickly***, *she speaks English **well***.",
      },
      {
        heading: "Making -ly words",
        text: "- quick → **quickly**, slow → **slowly**, careful → **carefully**\n- easy → **easily**, happy → **happily** (y → i)\n- **good → well** (not *goodly*)\n- Some stay the same: **fast, hard, late, early**: *He works **hard***. *The bus came **late***.\n(*hardly* means *almost not*: *I hardly slept*. *lately* means *recently*.)",
      },
      {
        heading: "After look, feel, seem, taste, sound",
        text: "These verbs describe **how something is**, so use the describing word:\n- *You look **tired***. *I feel **sick***. *The food tastes **good***. *That sounds **great***.\n- **I'm well** = I'm healthy. **I'm good** = I'm fine (casual). Both are fine replies to *How are you?*",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *He drives careful* → **He drives carefully.**\n- *She speaks English very good* → **She speaks English very well.**\n- *I am good in maths* → **I'm good at maths.**\n- *He works hardly* → **He works hard.** (*hardly* = almost not)\n- *The food tastes well* → **The food tastes good.**",
      },
    ],
    sheet: {
      definitions: [{ term: "-ly word (adverb)", meaning: "A word that tells how something is done: *carefully, quickly, well*." }],
      points: ["Thing or person → describing word; how it's done → -ly word.", "good → well; fast, hard, late, early stay the same.", "look, feel, taste, sound + describing word."],
      mistakes: ["drives careful", "speaks very good", "good in maths", "works hardly"],
      tip: "Ask: *how* does she do it? Then use -ly (or *well*).",
    },
    choose: [
      { name: "well", question: "Which is correct?", right: ["She speaks English very well.", "Yes: how she speaks."], wrong: [["She speaks English very good.", "*well*."], ["She speaks very goodly.", "No such word."], ["She speaks English very nice.", "*well*."]] },
      { name: "careful", question: "Which is correct?", right: ["Please drive carefully.", "Yes."], wrong: [["Please drive careful.", "How → *carefully*."], ["Please drive care.", "No."], ["Please drive carefulness.", "No."]] },
      { name: "taste", question: "Which is correct?", right: ["The biryani tastes good.", "Yes: after *taste*, a describing word."], wrong: [["The biryani tastes well.", "After *taste*: *good*."], ["The biryani tastes goodly.", "No."], ["The biryani is tasting good well.", "No."]] },
    ],
    fixes: [
      { name: "hard", question: "Correct it and type it: *He works hardly every day.*", answers: ["He works hard every day."], why: "*hard*; *hardly* means almost not." },
      { name: "at", question: "Correct it and type it: *I am good in maths.*", answers: ["I am good at maths.", "I'm good at maths."], why: "*good at*." },
    ],
    teach: {
      prompt: "Teach it: when do you use good and when well, careful and when carefully?",
      model: "Use the describing word for a person or thing, like a careful driver or good English, and the -ly word for how someone does something, like she drives carefully. Good becomes well: she speaks English well. Fast, hard, late and early stay the same, and hardly means almost not. After look, feel, seem, taste and sound, use the describing word: you look tired, it tastes good. Say good at maths, not good in maths.",
    },
    exam: {
      sort: { question: "Describing word or -ly word?", columns: ["describing word", "-ly word"], rows: [["a ___ driver (careful / carefully)", 0], ["she drives ___ (careful / carefully)", 1], ["the food tastes ___ (good / well)", 0], ["he sings ___ (good / well)", 1]], why: "Thing, or how it's done?" },
      tap: { question: "Tap the mistake.", text: "My sister speaks Hindi very [good].", why: "*very well*." },
      fix: { question: "Type the -ly word for *good*.", answers: ["well"], why: "good → well.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "good-well.p-well",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "She speaks English very good.",
          "feedback": "*well*."
        },
        {
          "text": "She speaks very goodly.",
          "feedback": "No."
        },
        {
          "text": "She speaks English very nice.",
          "feedback": "*well*."
        },
        {
          "text": "She speaks English very well.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "good-well.p-careful",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Please drive carefully.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Please carefully drive careful.",
          "feedback": "No."
        },
        {
          "text": "Please drive careful.",
          "feedback": "*carefully*."
        },
        {
          "text": "Please drive care.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "good-well.p-taste",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "The food is tasting well.",
          "feedback": "No."
        },
        {
          "text": "The food tastes goodly.",
          "feedback": "No."
        },
        {
          "text": "The food tastes well.",
          "feedback": "After *taste*: *good*."
        },
        {
          "text": "The food tastes good.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "good-well.p-hard",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*He works hard* means:",
      "options": [
        {
          "text": "He hardly works.",
          "feedback": "Opposite."
        },
        {
          "text": "His work is difficult.",
          "feedback": "Not quite."
        },
        {
          "text": "He works rarely.",
          "feedback": "No."
        },
        {
          "text": "He works a lot.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "good-well.p-hardly",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*I hardly slept* means:",
      "options": [
        {
          "text": "I almost didn't sleep.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I slept well.",
          "feedback": "Opposite."
        },
        {
          "text": "I slept a lot.",
          "feedback": "No."
        },
        {
          "text": "I slept hard.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "good-well.p-at",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I'm well at maths.",
          "feedback": "*good at*."
        },
        {
          "text": "I'm good in maths.",
          "feedback": "*at*."
        },
        {
          "text": "I'm good at maths.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I'm good on maths.",
          "feedback": "*at*."
        }
      ]
    },
    {
      "id": "good-well.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "My sister speaks Hindi very [good].",
      "explanation": "*well*.",
      "form": "tap"
    },
    {
      "id": "good-well.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "Please drive [careful] on the ghat road.",
      "explanation": "*carefully*.",
      "form": "tap"
    },
    {
      "id": "good-well.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the mistake.",
      "text": "He works [hardly] every day.",
      "explanation": "*hard*.",
      "form": "tap"
    },
    {
      "id": "good-well.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the mistake.",
      "text": "The soup tastes [well].",
      "explanation": "*good*.",
      "form": "tap"
    },
    {
      "id": "good-well.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the mistake.",
      "text": "I am good [in] English.",
      "explanation": "*at*.",
      "form": "tap"
    },
    {
      "id": "good-well.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the mistake.",
      "text": "She finished the work very [quick].",
      "explanation": "*quickly*.",
      "form": "tap"
    },
    {
      "id": "good-well.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Describing word or -ly word?",
      "columns": [
        "describing word",
        "-ly word"
      ],
      "rows": [
        {
          "label": "a careful driver",
          "answer": [
            0
          ]
        },
        {
          "label": "drives carefully",
          "answer": [
            1
          ]
        },
        {
          "label": "a quick lunch",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Thing or how.",
      "form": "table"
    },
    {
      "id": "good-well.p-sort-a",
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
          "label": "She sings well.",
          "answer": [
            0
          ]
        },
        {
          "label": "She sings good.",
          "answer": [
            1
          ]
        },
        {
          "label": "He works hard.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Forms.",
      "form": "table"
    },
    {
      "id": "good-well.p-sort-d",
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
          "label": "You look tired.",
          "answer": [
            0
          ]
        },
        {
          "label": "You look tiredly.",
          "answer": [
            1
          ]
        },
        {
          "label": "It sounds great.",
          "answer": [
            0
          ]
        },
        {
          "label": "It sounds greatly.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "After look, sound: describing word.",
      "form": "table"
    },
    {
      "id": "good-well.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the -ly word for *good*.",
      "fields": [
        {
          "answers": [
            "well"
          ],
          "format": "text"
        }
      ],
      "explanation": "*well*.",
      "form": "fix"
    },
    {
      "id": "good-well.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "She speaks English very well."
      ],
      "explanation": "well.",
      "form": "fix"
    },
    {
      "id": "good-well.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *He drives careful.*",
      "fields": [
        {
          "answers": [
            "He drives carefully."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*carefully*.",
      "form": "fix"
    },
    {
      "id": "good-well.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *I am good in maths.*",
      "fields": [
        {
          "answers": [
            "I am good at maths.",
            "I'm good at maths."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*good at*.",
      "form": "fix"
    },
    {
      "id": "good-well.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Please drive carefully on the ghat road."
      ],
      "explanation": "carefully.",
      "form": "fix"
    },
    {
      "id": "good-well.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct it and type it: *He works hardly every day.*",
      "fields": [
        {
          "answers": [
            "He works hard every day."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*hard*.",
      "form": "fix"
    },
    {
      "id": "good-well.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "When do you use a describing word and when an -ly word? [2]",
      "modelAnswer": "Describing word for a person or thing: a careful driver.\n-ly word for how something is done: she drives carefully.",
      "form": "short"
    },
    {
      "id": "good-well.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What's the difference between hard and hardly? [2]",
      "modelAnswer": "Hard means with a lot of effort: he works hard.\nHardly means almost not: I hardly slept.",
      "form": "short"
    },
    {
      "id": "good-well.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Correct these: She speaks very good. The food tastes well. He drives careful. [3]",
      "modelAnswer": "She speaks very well.\nThe food tastes good.\nHe drives carefully.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

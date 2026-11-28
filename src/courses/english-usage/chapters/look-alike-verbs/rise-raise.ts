import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// General English, notes then a workshop (docs/english.md). Rise / raise.

export const riseRaise: Topic = {
  id: "rise-raise",
  ...usageLesson("rise-raise", {
    title: "Rise or raise?",
    summary: "Choosing between rise (to go up by itself, with no object: prices rise) and raise (to lift or increase something, with an object: raise your hand), and their forms rise/rose/risen and raise/raised/raised.",
    notes: [
      {
        heading: "By itself, or to something?",
        text: "- **rise**: something goes up **by itself**. No object after it. The sun **rises**. Prices have **risen**. ✓\n- **raise**: someone lifts or increases **something**. An object follows. **Raise** your hand. They **raised** the price. ✓",
      },
      {
        heading: "Forms",
        text: "- **rise · rose · risen**: The river **rose** overnight. Temperatures have **risen**. ✓\n- **raise · raised · raised**: The school **raised** a lot of money. They've **raised** the rent. ✓\n- Nouns: a **rise** in prices; a pay **rise** (British) / a **raise** (American).",
      },
      {
        heading: "Find the object",
        tone: "example",
        text: "*The government has ___ taxes.* → *taxes* is the object → **raised**.\n*Taxes have ___.* → nothing after it → **risen**.\n*Please ___ if you have a question.* → *raise* needs an object → **raise your hand**.",
      },
      { heading: "Memory trick", tone: "tip", text: "- **raise** has an **a** for an **object** it acts on: you raise **a** hand, **a** flag, **a** price.\n- The sun **rises** by itself: nobody raises it." },
      { heading: "Common mistakes", tone: "mistake", text: "- *Prices have raised* → **risen**\n- *Rise your hand* → **Raise** your hand\n- *The sun raised at six* → **rose**\n- *They rose the rent* → **raised**" },
    ],
    sheet: {
      definitions: [
        { term: "rise (rose, risen)", meaning: "Go up by itself, no object: prices rise." },
        { term: "raise (raised, raised)", meaning: "Lift or increase something, with an object: raise your hand, raise money." },
      ],
      points: ["Object after the verb? raise.", "Nothing after it? rise."],
      mistakes: ["prices have raised", "rise your hand", "the sun raised", "they rose the rent"],
      tip: "Can you ask *raise what?* If yes, it's *raise*.",
    },
    choose: [
      { name: "risen", question: "The cost of bread has ___ again.", right: ["risen", "Yes. Going up by itself; *have risen*."], wrong: [["raised", "*raised* needs an object."], ["rose", "After *has*, use *risen*."], ["rised", "Not a word."]] },
      { name: "raise", question: "If you know the answer, ___ your hand.", right: ["raise", "Yes. An object: *your hand*."], wrong: [["rise", "*rise* takes no object."], ["rose", "Wrong form and verb."], ["risen", "Wrong form."]] },
    ],
    message: {
      prompt: "Here's a local news update. Tap every sentence with a **rise / raise** mistake. There are 4.",
      segments: [
        err(1, "Bus fares have raised by ten per cent this year.", "Mistake: going up by themselves, so **have risen**.", true),
        err(2, "The company says it rose prices because fuel costs more.", "Mistake: an object (*prices*), so **raised** prices."),
        ok("Many passengers raised their concerns at a public meeting.", "Correct: *raised their concerns* (an object)."),
        err(3, "One man rised his voice and had to be calmed down.", "Mistake: not a word; with an object it's **raised** his voice.", true),
        ok("Meanwhile, the river has risen after heavy rain.", "Correct: going up by itself."),
        err(4, "The council will rise money to repair the flood walls.", "Mistake: an object (*money*), so **raise** money."),
      ],
      ideas: ["fares have raised → risen", "rose prices → raised", "rised his voice → raised", "rise money → raise"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *The temperature raised quickly.*", answers: ["The temperature rose quickly."], why: "No object: *rose*." },
      { name: "fix2", question: "Correct the sentence and type it: *Our school rose a lot of money for charity.*", answers: ["Our school raised a lot of money for charity."], why: "An object (*a lot of money*): *raised*." },
    ],
    teach: {
      prompt: "Teach it: how do you choose between rise and raise?",
      model: "Rise means to go up by itself and has no object, as in 'the sun rises' or 'prices have risen'; its forms are rise, rose, risen. Raise means to lift or increase something, so an object follows, as in 'raise your hand' or 'they raised the price'; its forms are raise, raised, raised. Check whether there is an object after the verb.",
    },
    exam: {
      sort: { question: "rise or raise?", columns: ["rise", "raise"], rows: [["___ a flag", 1], ["The sun will ___ at six.", 0], ["___ money for charity", 1], ["Smoke began to ___.", 0]], why: "Object: raise. No object: rise." },
      tap: { question: "Tap the wrong word.", text: "Unemployment has [raised] sharply.", why: "No object: *has risen*." },
      fix: { question: "Correct the sentence and type it: *Please rise your hand before speaking.*", answers: ["Please raise your hand before speaking."], why: "Object (*your hand*): *raise*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "rise-raise.p-sun",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The sun ___ in the east.",
      "options": [
        {
          "text": "raise",
          "feedback": "Wrong verb."
        },
        {
          "text": "rises",
          "correct": true,
          "feedback": "Yes. By itself."
        },
        {
          "text": "raises",
          "feedback": "*raises* needs an object."
        },
        {
          "text": "rose",
          "feedback": "Wrong tense for a fact."
        }
      ]
    },
    {
      "id": "rise-raise.p-hand",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "___ your hand if you need help.",
      "options": [
        {
          "text": "Rose",
          "feedback": "Wrong."
        },
        {
          "text": "Raise",
          "correct": true,
          "feedback": "Yes. An object: *your hand*."
        },
        {
          "text": "Rise",
          "feedback": "*rise* takes no object."
        },
        {
          "text": "Risen",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "rise-raise.p-prices",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Petrol prices have ___ again.",
      "options": [
        {
          "text": "rose",
          "feedback": "After *have*: *risen*."
        },
        {
          "text": "raised",
          "feedback": "Needs an object."
        },
        {
          "text": "risen",
          "correct": true,
          "feedback": "Yes. By themselves; *have risen*."
        },
        {
          "text": "rised",
          "feedback": "Not a word."
        }
      ]
    },
    {
      "id": "rise-raise.p-money",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The club ___ a lot of money last year.",
      "options": [
        {
          "text": "rised",
          "feedback": "Not a word."
        },
        {
          "text": "risen",
          "feedback": "Wrong form and verb."
        },
        {
          "text": "raised",
          "correct": true,
          "feedback": "Yes. An object: *money*."
        },
        {
          "text": "rose",
          "feedback": "*rise* takes no object."
        }
      ]
    },
    {
      "id": "rise-raise.p-rose",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The river ___ two metres overnight.",
      "options": [
        {
          "text": "risen",
          "feedback": "Needs *had*."
        },
        {
          "text": "raised",
          "feedback": "Needs an object."
        },
        {
          "text": "rised",
          "feedback": "Not a word."
        },
        {
          "text": "rose",
          "correct": true,
          "feedback": "Yes. Past of *rise*, no object."
        }
      ]
    },
    {
      "id": "rise-raise.p-which",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "The landlord rised the rent.",
          "feedback": "Not a word."
        },
        {
          "text": "The landlord raised the rent, so our costs rose.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The landlord raised the rent, so our costs raised.",
          "feedback": "Costs *rose* (no object)."
        },
        {
          "text": "The landlord rose the rent, so our costs raised.",
          "feedback": "Swapped."
        }
      ]
    },
    {
      "id": "rise-raise.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "Please [rise] your hand.",
      "explanation": "*raise*.",
      "form": "tap"
    },
    {
      "id": "rise-raise.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "The temperature [raised] at midday.",
      "explanation": "*rose*.",
      "form": "tap"
    },
    {
      "id": "rise-raise.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "Food prices have [raised] this year.",
      "explanation": "*risen*.",
      "form": "tap"
    },
    {
      "id": "rise-raise.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "The students [rose] money for the trip.",
      "explanation": "*raised*.",
      "form": "tap"
    },
    {
      "id": "rise-raise.p-tap-d1",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two wrong words.",
      "text": "When the curtain [raised], the audience [rose] their phones.",
      "explanation": "The curtain *rose*; they *raised* their phones.",
      "form": "tap"
    },
    {
      "id": "rise-raise.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "Steam [raised] from the cup.",
      "explanation": "*rose*.",
      "form": "tap"
    },
    {
      "id": "rise-raise.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "rise or raise?",
      "columns": [
        "rise",
        "raise"
      ],
      "rows": [
        {
          "label": "___ a flag",
          "answer": [
            1
          ]
        },
        {
          "label": "The sun will ___.",
          "answer": [
            0
          ]
        },
        {
          "label": "___ your voice",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Object: raise.",
      "form": "table"
    },
    {
      "id": "rise-raise.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which form fits?",
      "columns": [
        "rose",
        "raised",
        "risen"
      ],
      "rows": [
        {
          "label": "The balloon ___ into the sky.",
          "answer": [
            0
          ]
        },
        {
          "label": "They have ___ the price.",
          "answer": [
            1
          ]
        },
        {
          "label": "Prices have ___.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "rise, rose, risen; raise, raised.",
      "form": "table"
    },
    {
      "id": "rise-raise.p-sort-d",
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
          "label": "The moon rose over the hills.",
          "answer": [
            0
          ]
        },
        {
          "label": "Unemployment has raised.",
          "answer": [
            1
          ]
        },
        {
          "label": "They raised three children.",
          "answer": [
            0
          ]
        },
        {
          "label": "He rose his glass.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Object: raise.",
      "form": "table"
    },
    {
      "id": "rise-raise.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *Rise your hand to answer.*",
      "fields": [
        {
          "answers": [
            "Raise your hand to answer."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Raise*.",
      "form": "fix"
    },
    {
      "id": "rise-raise.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *The sun raised at six.*",
      "fields": [
        {
          "answers": [
            "The sun rose at six."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*rose*.",
      "form": "fix"
    },
    {
      "id": "rise-raise.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *Prices have raised a lot.*",
      "fields": [
        {
          "answers": [
            "Prices have risen a lot."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*risen*.",
      "form": "fix"
    },
    {
      "id": "rise-raise.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *The council rose taxes.*",
      "fields": [
        {
          "answers": [
            "The council raised taxes."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*raised*.",
      "form": "fix"
    },
    {
      "id": "rise-raise.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *Sales raised after the company rose its prices.*",
      "fields": [
        {
          "answers": [
            "Sales rose after the company raised its prices."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Swap the verbs.",
      "form": "fix"
    },
    {
      "id": "rise-raise.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *The water has raised above the bridge.*",
      "fields": [
        {
          "answers": [
            "The water has risen above the bridge."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*risen*.",
      "form": "fix"
    },
    {
      "id": "rise-raise.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain the difference between *rise* and *raise*. [2]",
      "modelAnswer": "Rise means to go up by itself and has no object.\nRaise means to lift or increase something, so it has an object.",
      "form": "short"
    },
    {
      "id": "rise-raise.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give the three forms of *rise* and of *raise*. [2]",
      "modelAnswer": "Rise, rose, risen.\nRaise, raised, raised.",
      "form": "short"
    },
    {
      "id": "rise-raise.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain how to choose between *has risen* and *has raised* in *The company has ___ salaries* and *Salaries have ___*. [3]",
      "modelAnswer": "Look for an object after the verb.\nIn the first sentence salaries is the object, so has raised.\nIn the second there is no object, so have risen.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

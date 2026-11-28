import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 24 (Say it better: precise words). Collocations: words that naturally go together.

export const collocationWords: Topic = {
  id: "collocation-words",
  ...usageLesson("collocation-words", {
    title: "Words that go together: heavy rain, make a decision",
    summary: "Collocations, the word pairs that simply sound right: make a decision, a mistake, progress; take a break, a photo, notes; do homework, a favour, your best; pay attention; catch a bus, a cold; heavy rain and traffic, strong tea, a high price, a tight deadline, a close friend; highly recommended, deeply grateful, fast asleep, wide awake; and common mismatches (strong rain, do a mistake, high traffic, make a photo, give attention).",
    notes: [
      {
        heading: "Why some pairs just sound right",
        text: "There's often no rule: English speakers say **heavy rain**, not *strong rain*, and **make a mistake**, not *do a mistake*, because those pairs are what everyone hears. These pairs are **collocations**. Learn them as one unit, like a single word.",
      },
      {
        heading: "Verb pairs",
        text: "- **make**: a decision, a mistake, progress, an effort, a call, a suggestion, money, a plan\n- **take**: a break, a photo, a chance, a seat, notes, a taxi, medicine\n- **do**: homework, a favour, your best, business, the dishes, an exercise\n- **pay**: attention, a visit, a compliment\n- **catch**: a bus, a train, a cold, someone's eye\n- **keep**: a promise, a secret, calm\n(For do and make in general, see Unit 5.)",
      },
      {
        heading: "Describing-word pairs",
        text: "- **heavy** rain, traffic, workload\n- **strong** tea, coffee, wind, opinion\n- **high** price, standard, temperature, speed\n- **a tight deadline**, **a close friend**, **a deep sleep**, **bitter cold**\n- **highly recommended**, **deeply grateful**, **bitterly disappointed**, **fully aware**\n- **fast asleep**, **wide awake**",
      },
      {
        heading: "Variety is fine; mismatches aren't",
        tone: "tip",
        text: "Some pairs differ between countries, and both are fine:\n- **take a decision** (British) and **make a decision**\n- **write an exam** (Indian) and **take** / **sit an exam** (British). *Give an exam* means *set* one in most countries, so with people abroad say **take an exam**.\nReal mismatches sound wrong everywhere: *strong rain*, *do a mistake*, *high traffic*, *make a photo*, *give attention*.",
      },
      {
        heading: "Does this sound natural?",
        tone: "example",
        text: "- *There's heavy traffic on MG Road.* Natural.\n- *This restaurant is highly recommended.* Natural.\n- *I drink powerful tea.* Odd: **strong tea**.\n- *The baby is quick asleep.* Odd: **fast asleep**.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *There was strong rain* → **There was heavy rain.**\n- *I did a mistake* → **I made a mistake.**\n- *There's high traffic today* → **There's heavy traffic today.**\n- *Can you make a photo of us?* → **Can you take a photo of us?**\n- *Please give attention* → **Please pay attention.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "make", meaning: "a decision, a mistake, progress, an effort" },
        { term: "take / do", meaning: "a break, a photo, notes / homework, a favour, your best" },
        { term: "heavy / strong", meaning: "rain, traffic / tea, wind" },
        { term: "fast asleep, wide awake", meaning: "Fixed pairs for sleep." },
      ],
      points: ["Learn pairs as one unit.", "Regional variants are fine (take a decision, write an exam).", "Mismatches sound wrong everywhere."],
      mistakes: ["strong rain", "do a mistake", "high traffic", "make a photo", "give attention"],
      tip: "When you meet a new word, notice the word next to it.",
    },
    choose: [
      { name: "mistake", question: "Which is correct?", right: ["I made a mistake in the bill.", "Yes: *make a mistake*."], wrong: [["I did a mistake in the bill.", "*make a mistake*."], ["I took a mistake in the bill.", "*make a mistake*."], ["I gave a mistake in the bill.", "*make a mistake*."]] },
      { name: "traffic", question: "Which is natural?", right: ["The traffic is heavy this evening.", "Yes."], wrong: [["The traffic is high this evening.", "*heavy traffic*."], ["The traffic is strong this evening.", "*heavy traffic*."], ["The traffic is big this evening.", "*heavy traffic*."]] },
      { name: "photo", question: "Asking a stranger at a temple. Which is correct?", right: ["Could you take a photo of us?", "Yes: *take a photo*."], wrong: [["Could you make a photo of us?", "*take a photo*."], ["Could you do a photo of us?", "*take a photo*."], ["Could you catch a photo of us?", "*take a photo*."]] },
    ],
    speak: {
      prompt: "Listen, then say each pair as one unit, the way you'd say one word.",
      lines: ["heavy rain, heavy traffic", "strong tea, strong wind", "make a decision, make a mistake", "take a break, take a photo", "highly recommended, fast asleep"],
    },
    message: {
      prompt: "A message to a friend. Tap every sentence with a **pair that doesn't go together**. There are 4.",
      segments: [
        ok("Sorry I missed your call!", "Correct.", true),
        err(1, "There was strong rain all afternoon in Kozhikode.", "**heavy rain**."),
        err(2, "Then I did a mistake and caught the wrong bus.", "**made a mistake** (caught the bus is correct)."),
        ok("By the time I got home I was exhausted.", "Correct."),
        err(3, "I made myself a cup of powerful tea and sat down.", "**strong tea**."),
        err(4, "My brother was already quick asleep, so the house was quiet.", "**fast asleep**."),
        ok("Let's talk tomorrow!", "Correct.", true),
      ],
      ideas: ["strong rain → heavy rain", "did a mistake → made a mistake", "powerful tea → strong tea", "quick asleep → fast asleep"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *Please give attention to the safety rules.*", answers: ["Please pay attention to the safety rules."], why: "*pay attention*." },
      { name: "fix2", question: "Correct the sentence and type it: *I did a big mistake yesterday.*", answers: ["I made a big mistake yesterday."], why: "*make a mistake*." },
    ],
    teach: {
      prompt: "Teach it: what are collocations, and how should you learn them?",
      model: "Collocations are words that naturally go together, like heavy rain, strong tea, make a decision, take a photo and pay attention. Often there is no rule: people say heavy rain, not strong rain, because that's what everyone hears. Learn the pair as one unit, like one word. Some pairs differ between countries, like take a decision or write an exam, and both are fine. Real mismatches like do a mistake, high traffic and make a photo sound wrong everywhere.",
    },
    exam: {
      sort: { question: "make, take or do?", columns: ["make", "take", "do"], rows: [["___ a decision", 0], ["___ a break", 1], ["___ homework", 2], ["___ a photo", 1]], why: "make a decision; take a break, a photo; do homework." },
      tap: { question: "Tap the word that doesn't go with the other.", text: "We had [strong] rain all week.", why: "*heavy rain*." },
      fix: { question: "Correct the sentence and type it: *There is high traffic near the station.*", answers: ["There is heavy traffic near the station.", "There's heavy traffic near the station."], why: "*heavy traffic*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "collocation-words.p-decision",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "We need to ___ a decision by Friday.",
      "options": [
        {
          "text": "make",
          "correct": true,
          "feedback": "Yes: *make a decision*."
        },
        {
          "text": "catch",
          "feedback": "*make a decision*."
        },
        {
          "text": "do",
          "feedback": "*make a decision*."
        },
        {
          "text": "give",
          "feedback": "*make a decision*."
        }
      ]
    },
    {
      "id": "collocation-words.p-attention",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Please ___ attention to the safety rules.",
      "options": [
        {
          "text": "make",
          "feedback": "*pay attention*."
        },
        {
          "text": "pay",
          "correct": true,
          "feedback": "Yes: *pay attention*."
        },
        {
          "text": "do",
          "feedback": "*pay attention*."
        },
        {
          "text": "give",
          "feedback": "*pay attention*."
        }
      ]
    },
    {
      "id": "collocation-words.p-break",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "You've been working for three hours. Let's ___ a break.",
      "options": [
        {
          "text": "catch",
          "feedback": "*take a break*."
        },
        {
          "text": "make",
          "feedback": "*take a break*."
        },
        {
          "text": "do",
          "feedback": "*take a break*."
        },
        {
          "text": "take",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "collocation-words.p-tea",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is natural?",
      "options": [
        {
          "text": "I like my tea high.",
          "feedback": "*strong tea*."
        },
        {
          "text": "I like my tea powerful.",
          "feedback": "*strong tea*."
        },
        {
          "text": "I like my tea strong.",
          "correct": true,
          "feedback": "Yes: *strong tea*."
        },
        {
          "text": "I like my tea heavy.",
          "feedback": "*strong tea*."
        }
      ]
    },
    {
      "id": "collocation-words.p-asleep",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The children were ___ asleep by nine.",
      "options": [
        {
          "text": "quick",
          "feedback": "*fast asleep*."
        },
        {
          "text": "deep",
          "feedback": "*deep sleep*, but *fast asleep*."
        },
        {
          "text": "fast",
          "correct": true,
          "feedback": "Yes: *fast asleep*."
        },
        {
          "text": "heavy",
          "feedback": "*fast asleep*."
        }
      ]
    },
    {
      "id": "collocation-words.p-variant",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "For a colleague abroad, clearest way to say you'll sit an exam on Monday?",
      "options": [
        {
          "text": "I'm giving an exam on Monday.",
          "feedback": "*Give an exam* usually means set one."
        },
        {
          "text": "I'm doing an exam paper giving on Monday.",
          "feedback": "Not correct."
        },
        {
          "text": "I'm taking an exam on Monday.",
          "correct": true,
          "feedback": "Yes: clear everywhere."
        },
        {
          "text": "I'm making an exam on Monday.",
          "feedback": "Not a collocation."
        }
      ]
    },
    {
      "id": "collocation-words.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "I [did] a mistake in my form.",
      "explanation": "*made a mistake*.",
      "form": "tap"
    },
    {
      "id": "collocation-words.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "There was [strong] rain last night.",
      "explanation": "*heavy rain*.",
      "form": "tap"
    },
    {
      "id": "collocation-words.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "Could you [make] a photo of us?",
      "explanation": "*take a photo*.",
      "form": "tap"
    },
    {
      "id": "collocation-words.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "The traffic is very [high] near Vyttila.",
      "explanation": "*heavy*.",
      "form": "tap"
    },
    {
      "id": "collocation-words.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "The restaurant came [strongly] recommended by my cousin.",
      "explanation": "*highly recommended*.",
      "form": "tap"
    },
    {
      "id": "collocation-words.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "After the coffee I was wide [open] all night.",
      "explanation": "*wide awake*.",
      "form": "tap"
    },
    {
      "id": "collocation-words.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "make or take?",
      "columns": [
        "make",
        "take"
      ],
      "rows": [
        {
          "label": "___ a decision",
          "answer": [
            0
          ]
        },
        {
          "label": "___ a photo",
          "answer": [
            1
          ]
        },
        {
          "label": "___ a mistake",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "make a decision, a mistake; take a photo.",
      "form": "table"
    },
    {
      "id": "collocation-words.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "heavy or strong?",
      "columns": [
        "heavy",
        "strong"
      ],
      "rows": [
        {
          "label": "___ rain",
          "answer": [
            0
          ]
        },
        {
          "label": "___ coffee",
          "answer": [
            1
          ]
        },
        {
          "label": "___ traffic",
          "answer": [
            0
          ]
        },
        {
          "label": "___ wind",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "heavy rain, traffic; strong coffee, wind.",
      "form": "table"
    },
    {
      "id": "collocation-words.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Natural pair or mismatch?",
      "columns": [
        "natural",
        "mismatch"
      ],
      "rows": [
        {
          "label": "deeply grateful",
          "answer": [
            0
          ]
        },
        {
          "label": "deeply recommended",
          "answer": [
            1
          ]
        },
        {
          "label": "a tight deadline",
          "answer": [
            0
          ]
        },
        {
          "label": "a narrow deadline",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "deeply grateful; highly recommended; a tight deadline.",
      "form": "table"
    },
    {
      "id": "collocation-words.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *I did two mistakes in the test.*",
      "fields": [
        {
          "answers": [
            "I made two mistakes in the test."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*make a mistake*.",
      "form": "fix"
    },
    {
      "id": "collocation-words.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *There is strong rain today.*",
      "fields": [
        {
          "answers": [
            "There is heavy rain today.",
            "There's heavy rain today."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*heavy rain*.",
      "form": "fix"
    },
    {
      "id": "collocation-words.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *Please give attention to the board.*",
      "fields": [
        {
          "answers": [
            "Please pay attention to the board."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*pay attention*.",
      "form": "fix"
    },
    {
      "id": "collocation-words.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *Can you make a photo of the cake?*",
      "fields": [
        {
          "answers": [
            "Can you take a photo of the cake?",
            "Could you take a photo of the cake?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*take a photo*.",
      "form": "fix"
    },
    {
      "id": "collocation-words.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *We have a narrow deadline.*",
      "fields": [
        {
          "answers": [
            "We have a tight deadline.",
            "We have a very tight deadline.",
            "We have a really tight deadline."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*a tight deadline*.",
      "form": "fix"
    },
    {
      "id": "collocation-words.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *I'm strongly grateful for your help.*",
      "fields": [
        {
          "answers": [
            "I'm deeply grateful for your help.",
            "I am deeply grateful for your help.",
            "I'm very grateful for your help.",
            "I'm really grateful for your help.",
            "I'm extremely grateful for your help."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*deeply grateful*.",
      "form": "fix"
    },
    {
      "id": "collocation-words.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is a collocation? Give two examples. [2]",
      "modelAnswer": "Words that naturally go together.\nFor example: heavy rain and make a decision.",
      "form": "short"
    },
    {
      "id": "collocation-words.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why might *I'm giving an exam* confuse someone outside India, and what's clearer? [2]",
      "modelAnswer": "In most countries, give an exam means set or run one, as a teacher does.\nSay I'm taking an exam (or sitting an exam).",
      "form": "short"
    },
    {
      "id": "collocation-words.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Correct three mismatches: *strong rain*, *do a mistake*, *high traffic*. [3]",
      "modelAnswer": "Strong rain becomes heavy rain.\nDo a mistake becomes make a mistake.\nHigh traffic becomes heavy traffic.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

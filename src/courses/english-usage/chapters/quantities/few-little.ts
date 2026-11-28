import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// General English, notes then a workshop (docs/english.md). Few / a few / little / a little.

export const fewLittle: Topic = {
  id: "few-little",
  ...usageLesson("few-little", {
    title: "Few, a few, little, a little",
    summary: "Choosing few or a few (countable) and little or a little (uncountable), and the big difference the a makes: a few / a little = some, enough (positive); few / little = not many, not enough (negative).",
    notes: [
      {
        heading: "Countable or uncountable",
        text: "- **few / a few** + plural countable: **a few** friends, **few** cars ✓\n- **little / a little** + uncountable: **a little** milk, **little** time ✓\n(Like *many / much*.)",
      },
      {
        heading: "The a changes the feeling",
        text: "- **a few / a little** = **some**, a small but **useful** amount (positive): I have **a few** friends here, so I'm happy. ✓ · There's **a little** time left; let's finish. ✓\n- **few / little** = **not many / not much**, **not enough** (negative): **Few** people came; the hall was empty. ✓ · We have **little** time; hurry! ✓",
      },
      {
        heading: "Glass half full?",
        tone: "example",
        text: "*I know ___ words of Spanish, enough to order food.* → positive → **a few**.\n*He has ___ patience; he gets angry quickly.* → not enough → **little**.\n*Could I have ___ sugar, please?* → some → **a little**.",
      },
      { heading: "Memory trick", tone: "tip", text: "- **a** few / **a** little = **a**dds something (some).\n- few / little without *a* = almost **none**." },
      { heading: "Common mistakes", tone: "mistake", text: "- *a few water* → **a little water**\n- *a little people* → **a few people**\n- *Few* when you mean *some*: *I have few friends, so I'm never lonely* → **a few friends**" },
    ],
    sheet: {
      definitions: [
        { term: "a few / a little", meaning: "Some, enough (positive): a few friends, a little time." },
        { term: "few / little", meaning: "Not many, not enough (negative): few people came; little hope." },
      ],
      points: ["few with countable; little with uncountable.", "The *a* makes it positive."],
      mistakes: ["a few water", "a little people", "few (when you mean some)"],
      tip: "*a* = some. No *a* = hardly any.",
    },
    choose: [
      { name: "a-little", question: "Would you like ___ milk in your tea?", right: ["a little", "Yes. Uncountable, and *some*."], wrong: [["a few", "*milk* is uncountable."], ["few", "Countable, and negative."], ["little", "Sounds like *hardly any*."]] },
      { name: "few", question: "The film was boring, so ___ people stayed to the end.", right: ["few", "Yes. Not many: negative."], wrong: [["a few", "That's positive: *some*."], ["a little", "Uncountable."], ["little", "Uncountable."]] },
    ],
    message: {
      prompt: "Here's a message. Tap every sentence with a **few / little** mistake. There are 4.",
      segments: [
        err(1, "I've only been here a week, but I've already made few friends, so I'm really happy.", "Mistake: positive meaning: **a few friends**.", true),
        err(2, "There's a few space in my flat, but it's cosy.", "Mistake: *space* is uncountable: **a little space** (or *little space*)."),
        ok("I've learnt a few words of the language.", "Correct: *a few* + countable, positive."),
        err(3, "The trouble is that a little people here speak English.", "Mistake: countable: **few people** (negative here).", true),
        err(4, "Could you send me little money for the bus? I've got almost none.", "Mistake: asking for some: **a little money**."),
        ok("Little by little, things are getting easier.", "Correct: a fixed phrase."),
      ],
      ideas: ["made few friends (positive) → a few", "a few space → a little", "a little people → few", "send me little money → a little"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *Add a few salt to the soup.*", answers: ["Add a little salt to the soup."], why: "Uncountable: *a little*." },
      { name: "fix2", question: "Correct the sentence and type it: *I have a little questions.*", answers: ["I have a few questions."], why: "Countable: *a few*." },
    ],
    teach: {
      prompt: "Teach it: how do you choose between few, a few, little and a little?",
      model: "Use few and a few with plural countable nouns, and little and a little with uncountable nouns. The a changes the meaning: a few and a little mean some, a small but useful amount, so they sound positive, as in 'I have a few friends here'. Few and little without a mean not many or not much, almost none, so they sound negative, as in 'few people came'.",
    },
    exam: {
      sort: { question: "Which fits?", columns: ["a few", "a little", "few", "little"], rows: [["I need ___ help with this. (some)", 1], ["___ students passed; it was very hard.", 2], ["Let's take ___ photos. (some)", 0], ["There's ___ hope now; it's almost over.", 3]], why: "Countable: few; uncountable: little. *a* = some." },
      tap: { question: "Tap the wrong word.", text: "Can I ask you a [little] questions?", why: "Countable: *a few questions*." },
      fix: { question: "Correct the sentence and type it: *There is a few rice left.*", answers: ["There is a little rice left.", "There's a little rice left."], why: "Uncountable: *a little*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "few-little.p-a-few",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "I have ___ questions.",
      "options": [
        {
          "text": "much",
          "feedback": "Uncountable."
        },
        {
          "text": "little",
          "feedback": "Uncountable."
        },
        {
          "text": "a few",
          "correct": true,
          "feedback": "Yes. Countable, some."
        },
        {
          "text": "a little",
          "feedback": "*questions* is countable."
        }
      ]
    },
    {
      "id": "few-little.p-a-little",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Add ___ salt.",
      "options": [
        {
          "text": "a little",
          "correct": true,
          "feedback": "Yes. Uncountable, some."
        },
        {
          "text": "few",
          "feedback": "Countable."
        },
        {
          "text": "a few",
          "feedback": "*salt* is uncountable."
        },
        {
          "text": "many",
          "feedback": "Countable."
        }
      ]
    },
    {
      "id": "few-little.p-few",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "___ people understood the joke, so nobody laughed.",
      "options": [
        {
          "text": "Few",
          "correct": true,
          "feedback": "Yes. Not many: negative."
        },
        {
          "text": "A little",
          "feedback": "Uncountable."
        },
        {
          "text": "Little",
          "feedback": "Uncountable."
        },
        {
          "text": "A few",
          "feedback": "Positive: *some*."
        }
      ]
    },
    {
      "id": "few-little.p-little",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "There's ___ hope of finding it now.",
      "options": [
        {
          "text": "little",
          "correct": true,
          "feedback": "Yes. Hardly any."
        },
        {
          "text": "a few",
          "feedback": "Countable."
        },
        {
          "text": "few",
          "feedback": "Countable."
        },
        {
          "text": "a little",
          "feedback": "That's positive."
        }
      ]
    },
    {
      "id": "few-little.p-positive",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "I know ___ words of Arabic, enough to say hello.",
      "options": [
        {
          "text": "little",
          "feedback": "Uncountable."
        },
        {
          "text": "few",
          "feedback": "Sounds negative."
        },
        {
          "text": "a few",
          "correct": true,
          "feedback": "Yes. Some, positive."
        },
        {
          "text": "a little",
          "feedback": "*words* is countable."
        }
      ]
    },
    {
      "id": "few-little.p-which",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I need few time and few minutes.",
          "feedback": "Wrong."
        },
        {
          "text": "I need a little time and a little minutes alone.",
          "feedback": "*a few minutes*."
        },
        {
          "text": "I need a little time and a few minutes alone.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I need a few time and a little minutes alone.",
          "feedback": "Swapped."
        }
      ]
    },
    {
      "id": "few-little.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "Can I have a [few] milk?",
      "explanation": "*a little milk*.",
      "form": "tap"
    },
    {
      "id": "few-little.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "There are a [little] apples left.",
      "explanation": "*a few apples*.",
      "form": "tap"
    },
    {
      "id": "few-little.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "She has [a few] patience; she's very calm. (some)",
      "explanation": "Uncountable: *a little patience*.",
      "form": "tap"
    },
    {
      "id": "few-little.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "Very [little] students came; the room was almost empty.",
      "explanation": "*few students*.",
      "form": "tap"
    },
    {
      "id": "few-little.p-tap-d1",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two wrong words.",
      "text": "We have a [little] days and a [few] money left.",
      "explanation": "*a few days*; *a little money*.",
      "form": "tap"
    },
    {
      "id": "few-little.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "I have [few] friends nearby, so I'm never lonely.",
      "explanation": "Positive: *a few*.",
      "form": "tap"
    },
    {
      "id": "few-little.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "few or little?",
      "columns": [
        "a few",
        "a little"
      ],
      "rows": [
        {
          "label": "___ eggs",
          "answer": [
            0
          ]
        },
        {
          "label": "___ juice",
          "answer": [
            1
          ]
        },
        {
          "label": "___ coins",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Countable: few.",
      "form": "table"
    },
    {
      "id": "few-little.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Positive or negative?",
      "columns": [
        "Positive (some)",
        "Negative (hardly any)"
      ],
      "rows": [
        {
          "label": "I have a few ideas.",
          "answer": [
            0
          ]
        },
        {
          "label": "We have little time.",
          "answer": [
            1
          ]
        },
        {
          "label": "Few people agreed.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "*a* = some.",
      "form": "table"
    },
    {
      "id": "few-little.p-sort-d",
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
          "label": "I speak a little French.",
          "answer": [
            0
          ]
        },
        {
          "label": "There are a little chairs.",
          "answer": [
            1
          ]
        },
        {
          "label": "Few shops open on Sundays.",
          "answer": [
            0
          ]
        },
        {
          "label": "I need a few help.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "*a few chairs*; *a little help*.",
      "form": "table"
    },
    {
      "id": "few-little.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *I need a few water.*",
      "fields": [
        {
          "answers": [
            "I need a little water."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*a little*.",
      "form": "fix"
    },
    {
      "id": "few-little.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *I bought a little oranges.*",
      "fields": [
        {
          "answers": [
            "I bought a few oranges."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*a few*.",
      "form": "fix"
    },
    {
      "id": "few-little.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *She has little friends, so she's happy here.* (positive)",
      "fields": [
        {
          "answers": [
            "She has a few friends, so she's happy here."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Positive, countable: *a few*.",
      "form": "fix"
    },
    {
      "id": "few-little.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *There's a few traffic today.*",
      "fields": [
        {
          "answers": [
            "There's a little traffic today."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Uncountable.",
      "form": "fix"
    },
    {
      "id": "few-little.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *Wait a little minutes and add a few sugar.*",
      "fields": [
        {
          "answers": [
            "Wait a few minutes and add a little sugar."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Swap them.",
      "form": "fix"
    },
    {
      "id": "few-little.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *A few rain fell, so the plants are still dry.*",
      "fields": [
        {
          "answers": [
            "Little rain fell, so the plants are still dry."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Uncountable, negative: *Little*.",
      "form": "fix"
    },
    {
      "id": "few-little.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "When do we use *a few* and when *a little*? Give an example of each. [2]",
      "modelAnswer": "A few is used with plural countable nouns, e.g. a few friends.\nA little is used with uncountable nouns, e.g. a little milk.",
      "form": "short"
    },
    {
      "id": "few-little.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain the difference between *I have a few friends* and *I have few friends*. [2]",
      "modelAnswer": "A few friends means some friends, which is positive.\nFew friends means not many, which sounds negative.",
      "form": "short"
    },
    {
      "id": "few-little.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain how *a* changes the meaning in *little* / *a little*, with an example. [3]",
      "modelAnswer": "A little means some, a small but useful amount.\nLittle without a means hardly any, not enough.\nFor example: I have a little time, so I can help; I have little time, so I can't.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

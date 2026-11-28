import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// General English, notes then a workshop (docs/english.md). A / the.

export const aThe: Topic = {
  id: "a-the",
  ...usageLesson("a-the", {
    title: "A or the?",
    summary: "Choosing between a/an (one of many, or mentioned for the first time) and the (a particular one both people know: mentioned before, the only one, or made clear by the sentence), plus jobs, superlatives and unique things.",
    notes: [
      {
        heading: "a / an: any one, or new",
        text: "- One of many, not a particular one: Can I borrow **a** pen? (any pen) ✓\n- Mentioned for the **first time**: I saw **a** dog in the park. ✓\n- Jobs and what something is: She's **a** doctor. It's **an** amazing idea. ✓ (✗ *She's doctor*)",
      },
      {
        heading: "the: a particular one",
        text: "- Mentioned **before**: I saw a dog. **The** dog was huge. ✓\n- The **only one**: **the** sun, **the** moon, **the** internet, **the** capital of Peru. ✓\n- Made clear by the sentence: **the** pen on my desk, **the** girl who won. ✓\n- **Superlatives**: **the** best, **the** tallest. ✓ (✗ *a best*)\n- Both people know which: Close **the** door, please. ✓",
      },
      {
        heading: "First mention, then the",
        tone: "example",
        text: "*I bought ___ shirt and ___ jacket. ___ shirt was cheap, but ___ jacket was expensive.*\n→ **a** shirt, **a** jacket (new), **The** shirt, **the** jacket (now known).",
      },
      { heading: "Memory trick", tone: "tip", text: "Ask: *does the listener know which one?* Yes → **the**. No → **a / an**." },
      { heading: "Common mistakes", tone: "mistake", text: "- *She is doctor* → **a doctor**\n- *It's a best film* → **the best**\n- *A sun is shining* → **The sun**\n- *I saw a film. A film was long.* → **The film**" },
    ],
    sheet: {
      definitions: [
        { term: "a / an", meaning: "Any one, or first mention; jobs: she's a doctor." },
        { term: "the", meaning: "A particular one: mentioned before, the only one, made clear, superlatives." },
      ],
      points: ["First mention: a. Second mention: the.", "the sun, the moon, the best."],
      mistakes: ["She is doctor", "a best", "a sun", "repeating a after first mention"],
      tip: "Does the listener know which one? Then *the*.",
    },
    choose: [
      { name: "job", question: "My uncle is ___ engineer.", right: ["an", "Yes. Jobs take *a / an*."], wrong: [["the", "Not a particular known engineer."], ["(no article)", "Jobs need *a / an* in English."], ["a", "*engineer* starts with a vowel sound."]] },
      { name: "second", question: "I found a wallet. ___ wallet had no money in it.", right: ["The", "Yes. Mentioned before."], wrong: [["A", "It's no longer new: *the*."], ["An", "Wrong."], ["(no article)", "Needs an article."]] },
    ],
    message: {
      prompt: "Here's a message. Tap every sentence with an **a / the** mistake. There are 4.",
      segments: [
        ok("Yesterday we went to a new restaurant in town.", "Correct: first mention.", true),
        err(1, "A restaurant was very busy.", "Mistake: second mention, so **The** restaurant."),
        err(2, "My sister, who is chef, said the food was excellent.", "Mistake: jobs take *a*: **who is a chef**."),
        err(3, "It was a best curry I've ever had.", "Mistake: superlative: **the best**.", true),
        ok("Afterwards we walked by the river under the moon.", "Correct: *the river* (known), *the moon* (only one)."),
        err(4, "A moon was really bright.", "Mistake: only one: **The moon**."),
      ],
      ideas: ["A restaurant (second mention) → The", "who is chef → a chef", "a best curry → the best", "A moon → The moon"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *She wants to be teacher.*", answers: ["She wants to be a teacher."], why: "Jobs: *a teacher*." },
      { name: "fix2", question: "Correct the sentence and type it: *Everest is a highest mountain in the world.*", answers: ["Everest is the highest mountain in the world."], why: "Superlative: *the highest*." },
    ],
    teach: {
      prompt: "Teach it: how do you choose between a and the?",
      model: "Use a or an for any one of many, for something mentioned for the first time, and for jobs, as in 'she's a doctor'. Use the for a particular one the listener knows: something mentioned before, the only one, like the sun, something made clear by the sentence, like the pen on my desk, and with superlatives, like the best. Ask whether the listener knows which one.",
    },
    exam: {
      sort: { question: "a / an or the?", columns: ["a / an", "the"], rows: [["He's ___ pilot.", 0], ["___ Earth goes round the sun.", 1], ["It's ___ tallest building here.", 1], ["Can I have ___ glass of water?", 0]], why: "Jobs and any one: a. Only one and superlatives: the." },
      tap: { question: "Tap the wrong word.", text: "I read a book last week. [A] book was about space.", why: "Second mention: *The book*." },
      fix: { question: "Correct the sentence and type it: *My father is architect.*", answers: ["My father is an architect."], why: "Jobs: *an architect*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "a-the.p-job",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "My mother is ___ nurse.",
      "options": [
        {
          "text": "(no article)",
          "feedback": "Jobs need *a*."
        },
        {
          "text": "an",
          "feedback": "*nurse*: consonant sound."
        },
        {
          "text": "a",
          "correct": true,
          "feedback": "Yes. Jobs."
        },
        {
          "text": "the",
          "feedback": "Not a particular nurse."
        }
      ]
    },
    {
      "id": "a-the.p-sun",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "___ sun is very hot today.",
      "options": [
        {
          "text": "(no article)",
          "feedback": "Needs *the*."
        },
        {
          "text": "An",
          "feedback": "Wrong."
        },
        {
          "text": "A",
          "feedback": "There's only one sun."
        },
        {
          "text": "The",
          "correct": true,
          "feedback": "Yes. Only one."
        }
      ]
    },
    {
      "id": "a-the.p-second",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "I saw a cat. ___ cat was black.",
      "options": [
        {
          "text": "(no article)",
          "feedback": "Needs an article."
        },
        {
          "text": "A",
          "feedback": "Second mention: *the*."
        },
        {
          "text": "The",
          "correct": true,
          "feedback": "Yes. Mentioned before."
        },
        {
          "text": "An",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "a-the.p-best",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "This is ___ best pizza in town.",
      "options": [
        {
          "text": "the",
          "correct": true,
          "feedback": "Yes. Superlative."
        },
        {
          "text": "an",
          "feedback": "Wrong."
        },
        {
          "text": "a",
          "feedback": "Superlatives take *the*."
        },
        {
          "text": "(no article)",
          "feedback": "Needs *the*."
        }
      ]
    },
    {
      "id": "a-the.p-any",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Can you pass me ___ pen? Any pen will do.",
      "options": [
        {
          "text": "(no article)",
          "feedback": "Needs an article."
        },
        {
          "text": "the",
          "feedback": "Not a particular pen."
        },
        {
          "text": "an",
          "feedback": "*pen*: consonant sound."
        },
        {
          "text": "a",
          "correct": true,
          "feedback": "Yes. Any one."
        }
      ]
    },
    {
      "id": "a-the.p-clear",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "An girl who won is my cousin.",
          "feedback": "Wrong."
        },
        {
          "text": "The girl who won is my cousin.",
          "correct": true,
          "feedback": "Yes. Made clear by *who won*."
        },
        {
          "text": "Girl who won is my cousin.",
          "feedback": "Needs *the*."
        },
        {
          "text": "A girl who won is my cousin.",
          "feedback": "A particular girl: *the*."
        }
      ]
    },
    {
      "id": "a-the.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "[A] moon is full tonight.",
      "explanation": "*The moon*.",
      "form": "tap"
    },
    {
      "id": "a-the.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "He wants to be [the] pilot.",
      "explanation": "*a pilot*.",
      "form": "tap"
    },
    {
      "id": "a-the.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "It's [a] biggest city in the country.",
      "explanation": "*the biggest*.",
      "form": "tap"
    },
    {
      "id": "a-the.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "I bought a shirt. [A] shirt was blue.",
      "explanation": "*The shirt*.",
      "form": "tap"
    },
    {
      "id": "a-the.p-tap-d1",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two wrong words.",
      "text": "My aunt is [the] engineer, and she built [a] longest bridge here.",
      "explanation": "*an engineer*; *the longest*.",
      "form": "tap"
    },
    {
      "id": "a-the.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "Could you close [a] window, please? The one by your desk.",
      "explanation": "A particular window: *the*.",
      "form": "tap"
    },
    {
      "id": "a-the.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "a / an or the?",
      "columns": [
        "a / an",
        "the"
      ],
      "rows": [
        {
          "label": "___ sky",
          "answer": [
            1
          ]
        },
        {
          "label": "___ doctor (her job)",
          "answer": [
            0
          ]
        },
        {
          "label": "___ best day",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Only one / superlative: the. Jobs: a.",
      "form": "table"
    },
    {
      "id": "a-the.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "a / an or the?",
      "columns": [
        "a / an",
        "the"
      ],
      "rows": [
        {
          "label": "I need ___ new phone.",
          "answer": [
            0
          ]
        },
        {
          "label": "___ phone you lent me broke.",
          "answer": [
            1
          ]
        },
        {
          "label": "He's ___ artist.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Any one / jobs: a. Particular: the.",
      "form": "table"
    },
    {
      "id": "a-the.p-sort-d",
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
          "label": "She is a lawyer.",
          "answer": [
            0
          ]
        },
        {
          "label": "It's a hottest day of the year.",
          "answer": [
            1
          ]
        },
        {
          "label": "The internet is slow.",
          "answer": [
            0
          ]
        },
        {
          "label": "I met a man. A man was kind.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Superlative; second mention.",
      "form": "table"
    },
    {
      "id": "a-the.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *She is dentist.*",
      "fields": [
        {
          "answers": [
            "She is a dentist."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*a dentist*.",
      "form": "fix"
    },
    {
      "id": "a-the.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *A sun rises in the east.*",
      "fields": [
        {
          "answers": [
            "The sun rises in the east."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*The sun*.",
      "form": "fix"
    },
    {
      "id": "a-the.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *It's a tallest tree here.*",
      "fields": [
        {
          "answers": [
            "It's the tallest tree here."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*the tallest*.",
      "form": "fix"
    },
    {
      "id": "a-the.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *I found a key. A key was rusty.*",
      "fields": [
        {
          "answers": [
            "I found a key. The key was rusty."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*The key*.",
      "form": "fix"
    },
    {
      "id": "a-the.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *My uncle is the farmer and grows a best mangoes in the village.*",
      "fields": [
        {
          "answers": [
            "My uncle is a farmer and grows the best mangoes in the village."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*a farmer*; *the best*.",
      "form": "fix"
    },
    {
      "id": "a-the.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *A teacher who helped me most was Mr Rao.*",
      "fields": [
        {
          "answers": [
            "The teacher who helped me most was Mr Rao."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "A particular teacher: *The*.",
      "form": "fix"
    },
    {
      "id": "a-the.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two uses of *the*, with an example of each. [2]",
      "modelAnswer": "Something mentioned before, e.g. I saw a dog. The dog was big.\nThe only one, e.g. the sun, or a superlative, e.g. the best.",
      "form": "short"
    },
    {
      "id": "a-the.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why do we say *She's a doctor*, not *She's doctor*? [2]",
      "modelAnswer": "In English, jobs need an article.\nA shows she is one of many doctors.",
      "form": "short"
    },
    {
      "id": "a-the.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain the use of *a* and *the* in *I bought a shirt and a jacket. The shirt was cheap.* [3]",
      "modelAnswer": "A is used for the shirt and jacket because they are mentioned for the first time.\nThe is used next because the listener now knows which shirt.\nThe rule: first mention a, then the.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well pronunciation: weak forms and the schwa (a cup of tea = ə CUP ə TEA).

export const weakForms: Topic = {
  id: "weak-forms",
  ...usageLesson("weak-forms", {
    title: "Weak forms: a cup of tea sounds like ə CUP ə TEA",
    summary: "Why English sounds fast: small grammar words (a, the, to, of, and, for, can, was, at) are said short and soft with the schwa, the weak uh sound (a cup of tea = ə CUP ə TEA; I can swim = I kən SWIM), while the important words stay strong; saying every word fully (a common habit from syllable-timed Indian languages) sounds slow and stiff; and how hearing weak forms makes fast speech easier to follow.",
    workshop: "Choose which words are strong and weak, then practise the rhythm.",
    notes: [
      {
        heading: "Strong words and weak words",
        text: "In English, the **important words** (nouns, main verbs, describing words: *cup, tea, go, Kochi, quickly*) are **strong**. The small grammar words are **weak**: short, soft, and squeezed between the strong ones.\n- *a CUP of TEA* sounds like **ə CUP ə TEA**\n- *I want to GO to KOCHI* sounds like **I WANT tə GO tə KOCHI**",
      },
      {
        heading: "The schwa: the weak uh",
        text: "The schwa (written **ə**) is a short, lazy *uh*. It's the most common sound in English. Weak words use it:\n- **a** → ə · **the** → thə · **to** → tə · **of** → əv · **and** → ən\n- **for** → fə · **can** → kən · **was** → wəz · **at** → ət\nIt also hides in longer words: *ba**na**na* = bə-NA-nə, *a**bout*** = ə-BOUT.",
      },
      {
        heading: "Why it matters",
        tone: "tip",
        text: "Many Indian languages give **every syllable the same length**. Carried into English, *A CUP OF TEA* (all strong) sounds slow and stiff, and listeners can't find the important words. Weak forms let the strong words stand out, and they're why fast English seems to swallow words: once you know them, fast speech gets easier to follow.",
      },
      {
        heading: "When small words are strong",
        text: "- At the **end** of a sentence: *What are you looking AT?*\n- When you **stress them on purpose**: *I CAN swim!* (someone doubted it)\n- **can't** is always strong: *I CAN'T swim.* That's how listeners tell *can* from *can't*.",
      },
      { heading: "Common mistakes", tone: "mistake", text: "- every word full and equal: *A. CUP. OF. TEA.* → **ə CUP ə TEA**\n- strong *can*: *I CAN swim* (when not stressing it) → **I kən SWIM**\n- full *to*: *I want TOO go* → **I want tə GO**\n- full *and*: *bread AND butter* → **bread ən butter**" },
    ],
    sheet: {
      definitions: [
        { term: "Strong words", meaning: "Nouns, main verbs, describing words." },
        { term: "Weak words", meaning: "a, the, to, of, and, for, can, was, at." },
        { term: "Schwa (ə)", meaning: "The short, lazy uh: ə CUP ə TEA." },
        { term: "can / can't", meaning: "kən (weak) / CAN'T (always strong)." },
      ],
      points: ["Strong words stand out; small words shrink.", "The schwa is the most common English sound.", "Small words are strong at the end or when stressed on purpose."],
      mistakes: ["every word equal", "strong can", "a full, strong to or and"],
      tip: "Clap only on the strong words: a CUP of TEA = two claps.",
    },
    choose: [
      { name: "strong", question: "In *I want to go to Kochi*, which words are strong?", right: ["want, go, Kochi", "Yes: the important words."], wrong: [["I, to, to", "Those are weak."], ["every word equally", "That sounds slow and stiff."], ["to, go", "*to* is weak."]] },
      { name: "can", question: "Listen. Is *can* strong or weak here?", say: "I can swim.", right: ["weak: I kən swim", "Yes: *can* is weak unless stressed."], wrong: [["strong: I CAN swim", "Only when you stress it on purpose."], ["it sounds like can't", "*can't* is strong and clear."], ["it isn't said", "It's said, just weakly."]] },
      { name: "schwa", question: "Which word has a schwa (weak uh) in it?", right: ["about (ə-BOUT)", "Yes."], wrong: [["cat", "A strong a."], ["see", "A long ee."], ["go", "A strong o."]] },
    ],
    speak: {
      prompt: "Listen, then say each line. Clap only on the strong words; let the small words shrink.",
      lines: ["a cup of tea", "I want to go to Kochi.", "bread and butter", "I can swim, but I can't dive.", "What are you looking at?"],
    },
    teach: {
      prompt: "Teach it: what are weak forms and why do they matter?",
      model: "In English the important words, like nouns and main verbs, are strong, and small grammar words like a, the, to, of, and, can and was are weak: short and soft, usually with the schwa, a lazy uh sound. So a cup of tea sounds like ə CUP ə TEA. Many Indian languages give every syllable the same length, and saying every English word fully sounds slow and stiff. Small words are strong only at the end of a sentence or when you stress them on purpose, and can't is always strong.",
    },
    exam: {
      sort: { question: "Usually strong or weak?", columns: ["strong", "weak"], rows: [["cup", 0], ["of", 1], ["Kochi", 0], ["the", 1]], why: "Content words strong; grammar words weak." },
      tap: { question: "Tap the two strong words.", text: "a [cup] of [tea]", why: "ə CUP ə TEA." },
      fix: { question: "How many strong words are in *a cup of tea*? Type the number.", answers: ["2", "two"], why: "*cup* and *tea*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "weak-forms.p-cup",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In *a cup of tea*, which words are strong?",
      "options": [
        {
          "text": "a, cup",
          "feedback": "*a* is weak."
        },
        {
          "text": "a, of",
          "feedback": "Those are weak."
        },
        {
          "text": "cup, tea",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "all four equally",
          "feedback": "Sounds stiff."
        }
      ]
    },
    {
      "id": "weak-forms.p-schwa",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The schwa is:",
      "options": [
        {
          "text": "a stressed vowel",
          "feedback": "Opposite."
        },
        {
          "text": "a short, lazy uh sound",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a long ee sound",
          "feedback": "No."
        },
        {
          "text": "a silent letter",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "weak-forms.p-cant",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Listen. Which sentence do you hear?",
      "options": [
        {
          "text": "I come today.",
          "feedback": "There's a *can't*."
        },
        {
          "text": "I can come to stay.",
          "feedback": "Different words."
        },
        {
          "text": "I can't come today.",
          "correct": true,
          "feedback": "Yes: *can't* is strong and clear."
        },
        {
          "text": "I can come today.",
          "feedback": "*can* would be weak and short."
        }
      ],
      "say": "I can't come today."
    },
    {
      "id": "weak-forms.p-go",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In *I want to go to Kochi*, how is *to* usually said?",
      "options": [
        {
          "text": "strong: TOO",
          "feedback": "Only when stressed."
        },
        {
          "text": "like two",
          "feedback": "Strong, not here."
        },
        {
          "text": "weak: tə",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "not at all",
          "feedback": "It's said, weakly."
        }
      ]
    },
    {
      "id": "weak-forms.p-end",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "When is a small word like *at* strong?",
      "options": [
        {
          "text": "never",
          "feedback": "At the end it's strong."
        },
        {
          "text": "always",
          "feedback": "Usually weak."
        },
        {
          "text": "at the end of a sentence: What are you looking at?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "only in writing",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "weak-forms.p-banana",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Where are the schwas in *banana*?",
      "options": [
        {
          "text": "none",
          "feedback": "Two."
        },
        {
          "text": "the middle a",
          "feedback": "That's the strong one."
        },
        {
          "text": "the first and last a: bə-NA-nə",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "all three",
          "feedback": "The middle one is strong."
        }
      ]
    },
    {
      "id": "weak-forms.p-tap-e1",
      "kind": "tap",
      "marks": 2,
      "level": "easy",
      "question": "Tap the two strong words.",
      "text": "a [glass] of [water]",
      "explanation": "ə GLASS əv WATER.",
      "form": "tap"
    },
    {
      "id": "weak-forms.p-tap-e2",
      "kind": "tap",
      "marks": 2,
      "level": "easy",
      "question": "Tap the two strong words.",
      "text": "[bread] and [butter]",
      "explanation": "*and* is weak.",
      "form": "tap"
    },
    {
      "id": "weak-forms.p-tap-a1",
      "kind": "tap",
      "marks": 3,
      "level": "average",
      "question": "Tap the three strong words.",
      "text": "I [want] to [go] to [Kochi].",
      "explanation": "*to* is weak.",
      "form": "tap"
    },
    {
      "id": "weak-forms.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that is always strong.",
      "text": "I can swim, but I [can't] dive.",
      "explanation": "*can't* is always strong.",
      "form": "tap"
    },
    {
      "id": "weak-forms.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the small word that is strong here.",
      "text": "What are you looking [at]?",
      "explanation": "At the end, it's strong.",
      "form": "tap"
    },
    {
      "id": "weak-forms.p-tap-d2",
      "kind": "tap",
      "marks": 3,
      "level": "difficult",
      "question": "Tap the three strong words.",
      "text": "The [bus] was [late] for [work].",
      "explanation": "The, was, for are weak.",
      "form": "tap"
    },
    {
      "id": "weak-forms.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Usually strong or weak?",
      "columns": [
        "strong",
        "weak"
      ],
      "rows": [
        {
          "label": "tea",
          "answer": [
            0
          ]
        },
        {
          "label": "a",
          "answer": [
            1
          ]
        },
        {
          "label": "Kochi",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Content words strong.",
      "form": "table"
    },
    {
      "id": "weak-forms.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Usually strong or weak?",
      "columns": [
        "strong",
        "weak"
      ],
      "rows": [
        {
          "label": "go",
          "answer": [
            0
          ]
        },
        {
          "label": "to",
          "answer": [
            1
          ]
        },
        {
          "label": "market",
          "answer": [
            0
          ]
        },
        {
          "label": "and",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Grammar words weak.",
      "form": "table"
    },
    {
      "id": "weak-forms.p-sort-d",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "can: weak or strong?",
      "columns": [
        "weak (kən)",
        "strong (CAN)"
      ],
      "rows": [
        {
          "label": "I can swim.",
          "answer": [
            0
          ]
        },
        {
          "label": "Yes, I CAN! (someone doubted it)",
          "answer": [
            1
          ]
        },
        {
          "label": "Can you help?",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Strong only when stressed or at the end.",
      "form": "table"
    },
    {
      "id": "weak-forms.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "How many strong words in *a cup of tea*? Type the number.",
      "fields": [
        {
          "answers": [
            "2",
            "two"
          ],
          "format": "text"
        }
      ],
      "explanation": "*cup*, *tea*.",
      "form": "fix"
    },
    {
      "id": "weak-forms.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the strong word in *for me*.",
      "fields": [
        {
          "answers": [
            "me"
          ],
          "format": "text"
        }
      ],
      "explanation": "*for* is weak.",
      "form": "fix"
    },
    {
      "id": "weak-forms.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "How many strong words in *I want to go to Kochi*? Type the number.",
      "fields": [
        {
          "answers": [
            "3",
            "three"
          ],
          "format": "text"
        }
      ],
      "explanation": "want, go, Kochi.",
      "form": "fix"
    },
    {
      "id": "weak-forms.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the word that is always strong: *can* or *can't*?",
      "fields": [
        {
          "answers": [
            "can't"
          ],
          "format": "text"
        }
      ],
      "explanation": "*can't*.",
      "form": "fix"
    },
    {
      "id": "weak-forms.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "How many syllables have a schwa in *banana*? Type the number.",
      "fields": [
        {
          "answers": [
            "2",
            "two"
          ],
          "format": "text"
        }
      ],
      "explanation": "bə-NA-nə.",
      "form": "fix"
    },
    {
      "id": "weak-forms.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type the strong word in *a lot of rice* that names the food.",
      "fields": [
        {
          "answers": [
            "rice"
          ],
          "format": "text"
        }
      ],
      "explanation": "*rice* is strong.",
      "form": "fix"
    },
    {
      "id": "weak-forms.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What are weak forms? Give an example. [2]",
      "modelAnswer": "Small grammar words said short and soft, usually with the schwa.\nFor example: a cup of tea sounds like ə CUP ə TEA.",
      "form": "short"
    },
    {
      "id": "weak-forms.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why does saying every word fully sound stiff in English? [2]",
      "modelAnswer": "English stresses the important words and shortens the small ones.\nIf every word is equal, listeners can't find the important words.",
      "form": "short"
    },
    {
      "id": "weak-forms.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "How do listeners tell *can* from *can't*? [3]",
      "modelAnswer": "Can is usually weak and short: kən.\nCan't is always strong and clear.\nSo the strong vowel tells listeners it's can't.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

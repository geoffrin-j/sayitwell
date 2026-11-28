import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 1 (Everyday words and phrases), gap check 2. Describing: adjectives, very, too, enough.

export const describingWords: Topic = {
  id: "describing-words",
  ...usageLesson("describing-words", {
    title: "Describing things: a big house, too hot, not big enough",
    summary: "Describing people, places and things: adjectives before the thing (a big house, an old friend) or after be (The house is big), adjectives with no plural (two new phones, not news phones), very and really, too (more than you want: It's too hot to sleep), enough (after an adjective: not big enough; before a noun: enough chairs), and slips like a house big, very much tired, too much hot and enough big.",
    notes: [
      {
        heading: "Where the describing word goes",
        text: "- **Before** the thing: a **big** house, an **old** friend, **cold** water\n- **After** am/is/are: The house **is big**. My friend **is kind**.\nDescribing words never take -s: **two new phones**, **three tall boys** (not *news*, *talls*).",
      },
      {
        heading: "very and really",
        text: "Make it stronger with **very** or **really**:\n- It's **very hot** today.\n- She's **really kind**.\nNot *very much tired*: **very tired**. (*very much* goes with verbs: *I like it very much*.)",
      },
      {
        heading: "too: more than you want",
        text: "**too** + describing word = more than is good, a problem:\n- This shirt is **too big**. (I can't wear it.)\n- It's **too hot to sleep**.\n**Very** is just strong; **too** is a problem: *It's very hot* (but okay) vs *It's too hot* (I can't…).",
      },
      {
        heading: "enough: as much as you need",
        text: "- **After** a describing word: The room isn't **big enough**. He's **old enough** to drive.\n- **Before** a thing: We don't have **enough chairs**. Is there **enough time**?",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *a house big* → **a big house**\n- *very much tired* → **very tired**\n- *too much hot* → **too hot**\n- *enough big* → **big enough**\n- *This tea is too good!* (meaning very good) → **This tea is really good!**",
      },
    ],
    sheet: {
      definitions: [{ term: "too", meaning: "More than you want: a problem. *too hot to sleep*." }],
      points: ["Before the thing, or after be; no -s.", "very / really = stronger; too = a problem.", "big enough; enough chairs."],
      mistakes: ["a house big", "very much tired", "too much hot", "enough big"],
      tip: "*too* means a problem, not *very*.",
    },
    choose: [
      { name: "order", question: "Which is correct?", right: ["I bought a new phone.", "Yes."], wrong: [["I bought a phone new.", "Before the thing."], ["I bought a news phone.", "No -s."], ["I bought new a phone.", "a + new + phone."]] },
      { name: "too", question: "The bag is so heavy that you can't carry it. Which fits?", right: ["It's too heavy.", "Yes: a problem."], wrong: [["It's very much heavy.", "No *much*."], ["It's heavy enough.", "That means heavy as needed."], ["It's enough heavy.", "Order: heavy enough."]] },
      { name: "good", question: "The food is excellent. Which is best?", right: ["The food is really good!", "Yes."], wrong: [["The food is too good!", "*too* sounds like a problem in careful English."], ["The food is very much good!", "No *much*."], ["The food is good enough!", "Sounds like just okay."]] },
    ],
    fixes: [
      { name: "enough", question: "Correct it and type it: *The hall is not enough big.*", answers: ["The hall is not big enough.", "The hall isn't big enough."], why: "*big enough*." },
      { name: "tired", question: "Correct it and type it: *I am very much tired today.*", answers: ["I am very tired today.", "I'm very tired today.", "I am really tired today.", "I'm really tired today."], why: "*very tired*." },
    ],
    teach: {
      prompt: "Teach it: how do you use describing words, too and enough?",
      model: "Describing words go before the thing, like a big house, or after am, is or are, like The house is big, and they never take -s. Use very or really to make them stronger: very tired, not very much tired. Too means more than you want, a problem: It's too hot to sleep. Enough goes after a describing word, like big enough, and before a thing, like enough chairs.",
    },
    exam: {
      sort: { question: "Correct or wrong?", columns: ["correct", "wrong"], rows: [["old enough", 0], ["enough old", 1], ["too hot", 0], ["too much hot", 1]], why: "big enough; too hot." },
      tap: { question: "Tap the mistake.", text: "We stayed in a [hotel cheap] near the station.", why: "*a cheap hotel*." },
      fix: { question: "Type the missing word: *We don't have ___ chairs for everyone.*", answers: ["enough"], why: "*enough* + thing.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "describing-words.p-order",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "a big house",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a house big",
          "feedback": "Before the thing."
        },
        {
          "text": "a bigs house",
          "feedback": "No -s."
        },
        {
          "text": "big a house",
          "feedback": "a + big + house."
        }
      ]
    },
    {
      "id": "describing-words.p-plural",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "two new phone",
          "feedback": "*phones*."
        },
        {
          "text": "two news phones",
          "feedback": "No -s on *new*."
        },
        {
          "text": "two phone new",
          "feedback": "No."
        },
        {
          "text": "two new phones",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "describing-words.p-very",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I'm tired very.",
          "feedback": "No."
        },
        {
          "text": "I'm very much tired.",
          "feedback": "No *much*."
        },
        {
          "text": "I'm very tired.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I'm too much tired.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "describing-words.p-too",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The shirt is so big that you can't wear it. Which fits?",
      "options": [
        {
          "text": "It's too big.",
          "correct": true,
          "feedback": "Yes: a problem."
        },
        {
          "text": "It's very big.",
          "feedback": "Doesn't show the problem."
        },
        {
          "text": "It's big enough.",
          "feedback": "Opposite."
        },
        {
          "text": "It's too much big.",
          "feedback": "No *much*."
        }
      ]
    },
    {
      "id": "describing-words.p-enough",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "The room isn't big enough.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The room isn't big too.",
          "feedback": "No."
        },
        {
          "text": "The room isn't enough big.",
          "feedback": "*big enough*."
        },
        {
          "text": "The room isn't enough.",
          "feedback": "Incomplete."
        }
      ]
    },
    {
      "id": "describing-words.p-enough-noun",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "We don't have enough of chairs.",
          "feedback": "No *of*."
        },
        {
          "text": "We don't have chairs enough.",
          "feedback": "Old-fashioned."
        },
        {
          "text": "We don't have enough chairs.",
          "correct": true,
          "feedback": "Yes: before a thing."
        },
        {
          "text": "We don't have enoughs chairs.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "describing-words.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "We stayed in a [hotel cheap].",
      "explanation": "*a cheap hotel*.",
      "form": "tap"
    },
    {
      "id": "describing-words.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "I'm [very much happy] today.",
      "explanation": "*very happy*.",
      "form": "tap"
    },
    {
      "id": "describing-words.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the mistake.",
      "text": "This tea is [too much hot].",
      "explanation": "*too hot*.",
      "form": "tap"
    },
    {
      "id": "describing-words.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the mistake.",
      "text": "He's not [enough old] to drive.",
      "explanation": "*old enough*.",
      "form": "tap"
    },
    {
      "id": "describing-words.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the mistake.",
      "text": "We bought two [news] chairs.",
      "explanation": "*new*.",
      "form": "tap"
    },
    {
      "id": "describing-words.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that sounds like a problem here.",
      "text": "The biryani was [too] good! (you loved it)",
      "explanation": "*really good*.",
      "form": "tap"
    },
    {
      "id": "describing-words.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Correct or wrong?",
      "columns": [
        "correct",
        "wrong"
      ],
      "rows": [
        {
          "label": "a tall man",
          "answer": [
            0
          ]
        },
        {
          "label": "a man tall",
          "answer": [
            1
          ]
        },
        {
          "label": "an old friend",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Before the thing.",
      "form": "table"
    },
    {
      "id": "describing-words.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Just strong, or a problem?",
      "columns": [
        "just strong",
        "a problem"
      ],
      "rows": [
        {
          "label": "It's very hot, but nice.",
          "answer": [
            0
          ]
        },
        {
          "label": "It's too hot to sleep.",
          "answer": [
            1
          ]
        },
        {
          "label": "She's really kind.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "*too* = a problem.",
      "form": "table"
    },
    {
      "id": "describing-words.p-sort-d",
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
          "label": "big enough",
          "answer": [
            0
          ]
        },
        {
          "label": "enough big",
          "answer": [
            1
          ]
        },
        {
          "label": "enough time",
          "answer": [
            0
          ]
        },
        {
          "label": "too much tired",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Word order.",
      "form": "table"
    },
    {
      "id": "describing-words.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the missing word: *We don't have ___ chairs for everyone.*",
      "fields": [
        {
          "answers": [
            "enough"
          ],
          "format": "text"
        }
      ],
      "explanation": "*enough*.",
      "form": "fix"
    },
    {
      "id": "describing-words.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "It's too hot to sleep."
      ],
      "explanation": "too + a problem.",
      "form": "fix"
    },
    {
      "id": "describing-words.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *The hall is not enough big.*",
      "fields": [
        {
          "answers": [
            "The hall is not big enough.",
            "The hall isn't big enough."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*big enough*.",
      "form": "fix"
    },
    {
      "id": "describing-words.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *I am very much tired today.*",
      "fields": [
        {
          "answers": [
            "I am very tired today.",
            "I'm very tired today.",
            "I am really tired today.",
            "I'm really tired today."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*very tired*.",
      "form": "fix"
    },
    {
      "id": "describing-words.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "The flat isn't big enough for us."
      ],
      "explanation": "big enough.",
      "form": "fix"
    },
    {
      "id": "describing-words.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct it and type it: *We stayed in a hotel cheap near the station.*",
      "fields": [
        {
          "answers": [
            "We stayed in a cheap hotel near the station."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*a cheap hotel*.",
      "form": "fix"
    },
    {
      "id": "describing-words.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Where can a describing word go? Give two examples. [2]",
      "modelAnswer": "Before the thing: a big house.\nAfter am, is or are: The house is big.",
      "form": "short"
    },
    {
      "id": "describing-words.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What is the difference between very hot and too hot? [2]",
      "modelAnswer": "Very hot is just strong, but it may be okay.\nToo hot is a problem: too hot to sleep.",
      "form": "short"
    },
    {
      "id": "describing-words.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Where does enough go? Give two examples. [3]",
      "modelAnswer": "After a describing word: big enough.\nBefore a thing: enough chairs.\nNever before a describing word: not enough big.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

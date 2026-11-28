import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// General English, notes then a workshop (docs/english.md). A / an: by sound, not spelling.

export const aAn: Topic = {
  id: "a-an",
  ...usageLesson("a-an", {
    title: "A or an?",
    summary: "Choosing a or an by the sound at the start of the next word, not the letter: an hour, an MP, a university, a European country, a one-way street.",
    notes: [
      {
        heading: "It's the sound that counts",
        text: "- **a** before a **consonant sound**: **a** book, **a** car, **a** tall tree. ✓\n- **an** before a **vowel sound**: **an** apple, **an** egg, **an** old house. ✓\nThe article goes with the **next word**, even if it's an adjective: **an** easy test, **a** huge egg. ✓",
      },
      {
        heading: "Spelling can trick you",
        text: "- Silent **h** → vowel sound → **an**: **an hour**, **an honest** person, **an honour**. ✓\n- **u** or **eu** that sounds like *you* → **a**: **a university**, **a uniform**, **a useful** tip, **a European** city. ✓\n- **o** that sounds like *w* → **a**: **a one**-way street, **a once**-in-a-lifetime trip. ✓\n- Letters and abbreviations said letter by letter: **an MP**, **an X-ray**, **an FBI** agent, but **a UN** report (*you-en*). ✓",
      },
      {
        heading: "Say it aloud",
        tone: "example",
        text: "*___ hour* → *our* (vowel sound) → **an hour**.\n*___ university* → *you-ni…* (consonant sound *y*) → **a university**.\n*___ honest answer* → *on-est* → **an honest answer**.",
      },
      { heading: "Memory trick", tone: "tip", text: "Say the word aloud: if it starts with **a, e, i, o, u** as a sound, use **an**." },
      { heading: "Common mistakes", tone: "mistake", text: "- *a hour* → **an hour**\n- *an university* → **a university**\n- *an European* → **a European**\n- *a MP* → **an MP**\n- *an one-day trip* → **a one-day trip**" },
    ],
    sheet: {
      definitions: [
        { term: "a", meaning: "Before a consonant sound: a book, a university, a one-way street." },
        { term: "an", meaning: "Before a vowel sound: an apple, an hour, an MP." },
      ],
      points: ["Sound, not spelling.", "The article matches the very next word: an easy test, a huge egg."],
      mistakes: ["a hour", "an university", "an European", "a MP"],
      tip: "Say the next word aloud and listen to its first sound.",
    },
    choose: [
      { name: "hour", question: "The film lasted ___ hour.", right: ["an", "Yes. *hour* starts with a vowel sound (silent h)."], wrong: [["a", "The *h* is silent: vowel sound."], ["the", "Changes the meaning."], ["one an", "Wrong."]] },
      { name: "uni", question: "She's studying at ___ university in Ghana.", right: ["a", "Yes. *university* starts with a *y* sound."], wrong: [["an", "The sound is *you*: a consonant sound."], ["a an", "Wrong."], ["an a", "Wrong."]] },
    ],
    message: {
      prompt: "Here's a message. Tap every sentence with an **a / an** mistake. There are 4.",
      segments: [
        err(1, "I waited a hour for the bus this morning.", "Mistake: silent *h*: **an hour**.", true),
        ok("Then a man sat next to me with an enormous dog.", "Correct: *a man*, *an enormous*."),
        err(2, "He said he worked at an university nearby.", "Mistake: *you* sound: **a university**."),
        err(3, "He was wearing a orange jacket.", "Mistake: vowel sound: **an orange** jacket.", true),
        ok("It was an unusual morning.", "Correct: *un-* is a vowel sound."),
        err(4, "Later I saw a MP giving a speech in the square.", "Mistake: *em-pee*: **an MP**."),
      ],
      ideas: ["a hour → an hour", "an university → a university", "a orange → an orange", "a MP → an MP"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *It was an useful lesson.*", answers: ["It was a useful lesson."], why: "*useful* starts with a *y* sound." },
      { name: "fix2", question: "Correct the sentence and type it: *She is a honest person.*", answers: ["She is an honest person."], why: "Silent *h*: *an honest*." },
    ],
    teach: {
      prompt: "Teach it: how do you choose between a and an?",
      model: "Choose by the sound at the start of the next word, not its spelling. Use an before a vowel sound, as in an apple, an hour or an MP, and a before a consonant sound, as in a book, a university or a one-way street. The article matches the very next word, even an adjective, as in an easy test.",
    },
    exam: {
      sort: { question: "a or an?", columns: ["a", "an"], rows: [["___ uniform", 0], ["___ honour", 1], ["___ X-ray", 1], ["___ one-off event", 0]], why: "Sound, not spelling." },
      tap: { question: "Tap the wrong word.", text: "We had [a] interesting talk.", why: "*an interesting*." },
      fix: { question: "Correct the sentence and type it: *He is an European singer.*", answers: ["He is a European singer."], why: "*European* starts with a *y* sound." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "a-an.p-apple",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "I ate ___ apple.",
      "options": [
        {
          "text": "the",
          "feedback": "Changes the meaning."
        },
        {
          "text": "one an",
          "feedback": "Wrong."
        },
        {
          "text": "an",
          "correct": true,
          "feedback": "Yes. Vowel sound."
        },
        {
          "text": "a",
          "feedback": "*apple* starts with a vowel sound."
        }
      ]
    },
    {
      "id": "a-an.p-book",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "She bought ___ book.",
      "options": [
        {
          "text": "an",
          "feedback": "*book* starts with a consonant sound."
        },
        {
          "text": "a an",
          "feedback": "Wrong."
        },
        {
          "text": "an a",
          "feedback": "Wrong."
        },
        {
          "text": "a",
          "correct": true,
          "feedback": "Yes. Consonant sound."
        }
      ]
    },
    {
      "id": "a-an.p-honest",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "He's ___ honest man.",
      "options": [
        {
          "text": "one",
          "feedback": "Changes the meaning."
        },
        {
          "text": "a",
          "feedback": "The *h* is silent."
        },
        {
          "text": "the",
          "feedback": "Changes the meaning."
        },
        {
          "text": "an",
          "correct": true,
          "feedback": "Yes. Silent *h*."
        }
      ]
    },
    {
      "id": "a-an.p-uniform",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "We wear ___ uniform at school.",
      "options": [
        {
          "text": "a",
          "correct": true,
          "feedback": "Yes. *you* sound."
        },
        {
          "text": "the",
          "feedback": "Changes the meaning."
        },
        {
          "text": "an",
          "feedback": "*uniform* starts with a *y* sound."
        },
        {
          "text": "one an",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "a-an.p-mp",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "She met ___ MP at the event.",
      "options": [
        {
          "text": "a",
          "feedback": "Said *em-pee*: vowel sound."
        },
        {
          "text": "an a",
          "feedback": "Wrong."
        },
        {
          "text": "the",
          "feedback": "Changes the meaning."
        },
        {
          "text": "an",
          "correct": true,
          "feedback": "Yes. *em*: vowel sound."
        }
      ]
    },
    {
      "id": "a-an.p-adj",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "It was a unique and an unusual day.",
          "correct": true,
          "feedback": "Yes. *unique* = *you*, *unusual* = vowel sound."
        },
        {
          "text": "It was an unique and a unusual day.",
          "feedback": "Both swapped."
        },
        {
          "text": "It was a unique and a unusual day.",
          "feedback": "*unusual*: vowel sound."
        },
        {
          "text": "It was an unique and an unusual day.",
          "feedback": "*unique* starts with a *y* sound."
        }
      ]
    },
    {
      "id": "a-an.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "I saw [a] elephant at the zoo.",
      "explanation": "*an elephant*.",
      "form": "tap"
    },
    {
      "id": "a-an.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "She is [an] teacher.",
      "explanation": "*a teacher*.",
      "form": "tap"
    },
    {
      "id": "a-an.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "We waited for [a] hour.",
      "explanation": "*an hour*.",
      "form": "tap"
    },
    {
      "id": "a-an.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "He studies at [an] university.",
      "explanation": "*a university*.",
      "form": "tap"
    },
    {
      "id": "a-an.p-tap-d1",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two wrong words.",
      "text": "It was [a] honour to meet [an] European writer.",
      "explanation": "*an honour*; *a European*.",
      "form": "tap"
    },
    {
      "id": "a-an.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "The doctor ordered [a] X-ray.",
      "explanation": "*an X-ray* (*ex*).",
      "form": "tap"
    },
    {
      "id": "a-an.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "a or an?",
      "columns": [
        "a",
        "an"
      ],
      "rows": [
        {
          "label": "___ egg",
          "answer": [
            1
          ]
        },
        {
          "label": "___ dog",
          "answer": [
            0
          ]
        },
        {
          "label": "___ orange",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Vowel sound: an.",
      "form": "table"
    },
    {
      "id": "a-an.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "a or an?",
      "columns": [
        "a",
        "an"
      ],
      "rows": [
        {
          "label": "___ hour",
          "answer": [
            1
          ]
        },
        {
          "label": "___ useful tip",
          "answer": [
            0
          ]
        },
        {
          "label": "___ umbrella",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Silent h; *you* sound.",
      "form": "table"
    },
    {
      "id": "a-an.p-sort-d",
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
          "label": "an FBI agent",
          "answer": [
            0
          ]
        },
        {
          "label": "a one-way street",
          "answer": [
            0
          ]
        },
        {
          "label": "an hotel room",
          "answer": [
            1
          ]
        },
        {
          "label": "a honest answer",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "*a hotel* (h is said); *an honest*.",
      "form": "table"
    },
    {
      "id": "a-an.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *I need a umbrella.*",
      "fields": [
        {
          "answers": [
            "I need an umbrella."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*an umbrella*.",
      "form": "fix"
    },
    {
      "id": "a-an.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *She has an cat.*",
      "fields": [
        {
          "answers": [
            "She has a cat."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*a cat*.",
      "form": "fix"
    },
    {
      "id": "a-an.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *It takes a hour to get there.*",
      "fields": [
        {
          "answers": [
            "It takes an hour to get there."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*an hour*.",
      "form": "fix"
    },
    {
      "id": "a-an.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *He is an university student.*",
      "fields": [
        {
          "answers": [
            "He is a university student."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*a university*.",
      "form": "fix"
    },
    {
      "id": "a-an.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *It was an one-day trip to a old castle.*",
      "fields": [
        {
          "answers": [
            "It was a one-day trip to an old castle."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*a one-day*; *an old*.",
      "form": "fix"
    },
    {
      "id": "a-an.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *She is a MBA graduate from an European university.*",
      "fields": [
        {
          "answers": [
            "She is an MBA graduate from a European university."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*an MBA*; *a European*.",
      "form": "fix"
    },
    {
      "id": "a-an.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "When do we use *a* and when *an*? Give an example of each. [2]",
      "modelAnswer": "A is used before a consonant sound, e.g. a book.\nAn is used before a vowel sound, e.g. an apple.",
      "form": "short"
    },
    {
      "id": "a-an.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why do we say *an hour* but *a house*? [2]",
      "modelAnswer": "In hour the h is silent, so the word starts with a vowel sound.\nIn house the h is pronounced, so it starts with a consonant sound.",
      "form": "short"
    },
    {
      "id": "a-an.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain why it is *a university* but *an umbrella*, though both start with *u*. [3]",
      "modelAnswer": "The choice depends on sound, not spelling.\nUniversity starts with a y sound, which is a consonant sound, so a.\nUmbrella starts with a vowel sound, so an.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

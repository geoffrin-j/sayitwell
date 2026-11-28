import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well pronunciation: double letters are one short sound (little, apple, coffee).

export const doubleLetters: Topic = {
  id: "double-letters",
  ...usageLesson("double-letters", {
    title: "Double letters, one sound: little, apple, coffee",
    summary: "Saying English double letters as one short sound (little, apple, coffee, letter, summer, account, not lit-tle with a long held t), unlike the long doubled consonants in Malayalam and other Indian languages; the exceptions where two sounds really meet (accept = ak-sept, and across words: bad dog, black car); and why it matters for rhythm, with listen-and-repeat practice.",
    workshop: "Choose how each word is said, then practise.",
    notes: [
      {
        heading: "Spelling isn't sound",
        text: "English spells many words with double letters, but **says them as one short sound**:\n- **little** = *li-tle*, **apple** = *a-ple*, **coffee** = *co-fee*\n- **letter**, **summer**, **dinner**, **happy**, **village**, **account**\nIn Malayalam and several other Indian languages, a doubled consonant is held longer. Carried into English, *lit-tle* or *cof-fee* sounds heavy and slows the rhythm.",
      },
      {
        heading: "How to say them",
        text: "Say the word as if it had **one** letter: *happy* like *hapy*, *dinner* like *diner* (the vowel stays short). Keep it light and quick; the stress usually falls on the first part: **HAP**-py, **DIN**-ner, **LIT**-tle.",
      },
      {
        heading: "When two sounds really meet",
        tone: "tip",
        text: "- **cc** before e or i is two sounds: **accept** = *ak-SEPT*, **access** = *AK-ses*, **success** = *suk-SES*.\n- **Across two words**, the same sound can be held a little: *bad dog*, *black car*, *this sink*.\n- **Compound words**: *book-keeper*, *misspell* (*mis-spell*).",
      },
      {
        heading: "Words to practise",
        text: "- one short sound: **little, apple, coffee, letter, summer, dinner, happy, village, account, office**\n- two sounds: **accept, success, accident** (*AK-si-dent*)",
      },
      { heading: "Common mistakes", tone: "mistake", text: "- *lit-tle* (long t) → **little** (one short t)\n- *cof-fee* (long f) → **coffee**\n- *ac-count* (long k) → **account** (*a-COUNT*)\n- *a-cept* (one sound) → **accept** (*ak-SEPT*)" },
    ],
    sheet: {
      definitions: [
        { term: "Double letters", meaning: "Usually one short sound: little, coffee." },
        { term: "cc before e / i", meaning: "Two sounds: accept, success." },
        { term: "Across words", meaning: "bad dog, black car: held a little." },
      ],
      points: ["Spelling isn't sound.", "Keep double letters light and quick.", "Watch accept, success, accident."],
      mistakes: ["lit-tle", "cof-fee", "ac-count (long k)", "a-cept"],
      tip: "Say happy as if it were spelt hapy.",
    },
    choose: [
      { name: "coffee", question: "How is the *ff* in *coffee* said?", right: ["one short f sound", "Yes."], wrong: [["a long, held f", "That's the doubled-consonant habit."], ["two separate f sounds", "No."], ["a p sound", "No."]] },
      { name: "accept", question: "How is the *cc* in *accept* said?", right: ["two sounds: k and s (ak-SEPT)", "Yes: cc before e is two sounds."], wrong: [["one k sound", "That would be *a-cept*."], ["one s sound", "Then it sounds like *a-sept*."], ["a long held k", "No."]] },
      { name: "little", question: "Listen. Which spelling matches the word you hear?", say: "little", right: ["little", "Yes: one short t sound."], wrong: [["lightly", "That has a long i."], ["litter", "That ends in *-er*."], ["lentil", "That starts *len-*."]] },
    ],
    speak: {
      prompt: "Listen, then say each line. Keep the double letters light and quick.",
      lines: ["little, apple, coffee", "letter, summer, dinner", "happy, village, account", "I'd like a little coffee after dinner.", "I accept: it was a big success."],
    },
    teach: {
      prompt: "Teach it: how should you say English double letters?",
      model: "English often spells a sound with double letters but says it as one short sound: little, apple, coffee, letter and happy. In Malayalam and some other Indian languages a doubled consonant is held longer, and carrying that into English makes words sound heavy. Say them as if spelt with one letter. The exceptions are cc before e or i, which is two sounds (accept, success), and the same sound across two words, like bad dog.",
    },
    exam: {
      sort: { question: "One sound or two?", columns: ["one short sound", "two sounds"], rows: [["coffee (ff)", 0], ["accept (cc)", 1], ["little (tt)", 0], ["success (cc)", 1]], why: "cc before e is k + s." },
      tap: { question: "Tap the word where the double letters make two different sounds.", text: "I [accept] the offer and the coffee.", why: "*accept* = ak-sept." },
      fix: { question: "This learner writes the way they speak. Type the correct spelling: *aksept*", answers: ["accept"], why: "*accept*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "double-letters.p-happy",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How is the *pp* in *happy* said?",
      "options": [
        {
          "text": "two separate p sounds",
          "feedback": "No."
        },
        {
          "text": "a b sound",
          "feedback": "No."
        },
        {
          "text": "a long, held p",
          "feedback": "That's the doubled-consonant habit."
        },
        {
          "text": "one short p",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "double-letters.p-success",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How is the *cc* in *success* said?",
      "options": [
        {
          "text": "two sounds: k and s",
          "correct": true,
          "feedback": "Yes: suk-SES."
        },
        {
          "text": "one s",
          "feedback": "No."
        },
        {
          "text": "one k",
          "feedback": "Then it sounds like *su-kes*."
        },
        {
          "text": "a long k",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "double-letters.p-summer",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Listen. Which word do you hear?",
      "options": [
        {
          "text": "simmer",
          "feedback": "Different vowel."
        },
        {
          "text": "summer",
          "correct": true,
          "feedback": "Yes: one short m."
        },
        {
          "text": "summary",
          "feedback": "That has three syllables."
        },
        {
          "text": "sum",
          "feedback": "One syllable."
        }
      ],
      "say": "summer"
    },
    {
      "id": "double-letters.p-account",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is right for *account*?",
      "options": [
        {
          "text": "AC-count, stress first",
          "feedback": "Stress is on *count*."
        },
        {
          "text": "a-COUNT, one short k",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "ak-COUNT with a long k",
          "feedback": "Too heavy."
        },
        {
          "text": "a-co-unt, three syllables",
          "feedback": "Two."
        }
      ]
    },
    {
      "id": "double-letters.p-across",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "When can the same sound be held a little longer?",
      "options": [
        {
          "text": "inside letter",
          "feedback": "One short t."
        },
        {
          "text": "inside coffee",
          "feedback": "One short f."
        },
        {
          "text": "across two words, like bad dog",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "inside little",
          "feedback": "One short t."
        }
      ]
    },
    {
      "id": "double-letters.p-accident",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "How is *accident* said?",
      "options": [
        {
          "text": "ak-KI-dent",
          "feedback": "Wrong stress."
        },
        {
          "text": "AK-si-dent",
          "correct": true,
          "feedback": "Yes: cc before i is k + s."
        },
        {
          "text": "A-ki-dent",
          "feedback": "Missing the s."
        },
        {
          "text": "A-si-dent",
          "feedback": "Missing the k."
        }
      ]
    },
    {
      "id": "double-letters.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word whose double letters make two different sounds.",
      "text": "Thanks, I [accept] your offer.",
      "explanation": "*accept* = ak-sept.",
      "form": "tap"
    },
    {
      "id": "double-letters.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word with a double letter said as one short sound.",
      "text": "Would you like some [coffee]?",
      "explanation": "*coffee* = one f.",
      "form": "tap"
    },
    {
      "id": "double-letters.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word whose cc makes two sounds.",
      "text": "The event was a big [success].",
      "explanation": "*success* = suk-ses.",
      "form": "tap"
    },
    {
      "id": "double-letters.p-tap-a2",
      "kind": "tap",
      "marks": 2,
      "level": "average",
      "question": "Tap the two words with double letters said as one sound.",
      "text": "My [little] sister wrote a [letter].",
      "explanation": "One short t each.",
      "form": "tap"
    },
    {
      "id": "double-letters.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word where cc is said as one k sound.",
      "text": "I opened an [account] after the accident.",
      "explanation": "*account* = a-count.",
      "form": "tap"
    },
    {
      "id": "double-letters.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word where two sounds really meet across words.",
      "text": "That was a bad [dog], not a good one.",
      "explanation": "*bad dog*: the d is held a little.",
      "form": "tap"
    },
    {
      "id": "double-letters.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "One sound or two?",
      "columns": [
        "one short sound",
        "two sounds"
      ],
      "rows": [
        {
          "label": "apple (pp)",
          "answer": [
            0
          ]
        },
        {
          "label": "accept (cc)",
          "answer": [
            1
          ]
        },
        {
          "label": "dinner (nn)",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "cc before e = k + s.",
      "form": "table"
    },
    {
      "id": "double-letters.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "One sound or two?",
      "columns": [
        "one short sound",
        "two sounds"
      ],
      "rows": [
        {
          "label": "village (ll)",
          "answer": [
            0
          ]
        },
        {
          "label": "success (cc)",
          "answer": [
            1
          ]
        },
        {
          "label": "office (ff)",
          "answer": [
            0
          ]
        },
        {
          "label": "accident (cc)",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "cc before e / i = k + s.",
      "form": "table"
    },
    {
      "id": "double-letters.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Held a little longer, or not?",
      "columns": [
        "held a little",
        "one short sound"
      ],
      "rows": [
        {
          "label": "bad dog",
          "answer": [
            0
          ]
        },
        {
          "label": "little",
          "answer": [
            1
          ]
        },
        {
          "label": "black car",
          "answer": [
            0
          ]
        },
        {
          "label": "summer",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Only across words.",
      "form": "table"
    },
    {
      "id": "double-letters.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "This learner writes the way they speak. Type the correct word: *cofee*",
      "fields": [
        {
          "answers": [
            "coffee"
          ],
          "format": "text"
        }
      ],
      "explanation": "*coffee*: spelt ff, said as one f.",
      "form": "fix"
    },
    {
      "id": "double-letters.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "This learner writes the way they speak. Type the correct word: *hapy*",
      "fields": [
        {
          "answers": [
            "happy"
          ],
          "format": "text"
        }
      ],
      "explanation": "*happy*.",
      "form": "fix"
    },
    {
      "id": "double-letters.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "This learner writes the way they speak. Type the correct word: *aksept*",
      "fields": [
        {
          "answers": [
            "accept"
          ],
          "format": "text"
        }
      ],
      "explanation": "*accept*.",
      "form": "fix"
    },
    {
      "id": "double-letters.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "This learner writes the way they speak. Type the correct word: *suksess*",
      "fields": [
        {
          "answers": [
            "success"
          ],
          "format": "text"
        }
      ],
      "explanation": "*success*.",
      "form": "fix"
    },
    {
      "id": "double-letters.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "This learner writes the way they speak. Type the correct word: *akount*",
      "fields": [
        {
          "answers": [
            "account"
          ],
          "format": "text"
        }
      ],
      "explanation": "*account*.",
      "form": "fix"
    },
    {
      "id": "double-letters.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "This learner writes the way they speak. Type the correct word: *aksident*",
      "fields": [
        {
          "answers": [
            "accident"
          ],
          "format": "text"
        }
      ],
      "explanation": "*accident*.",
      "form": "fix"
    },
    {
      "id": "double-letters.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How are double letters in *little* and *coffee* said? [2]",
      "modelAnswer": "As one short sound, not a long held one.\nSay them as if spelt with one letter: litle, cofee.",
      "form": "short"
    },
    {
      "id": "double-letters.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "When does *cc* make two sounds? Give an example. [2]",
      "modelAnswer": "Before e or i, cc is a k sound and an s sound.\nFor example: accept, success, accident.",
      "form": "short"
    },
    {
      "id": "double-letters.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why do some learners say double letters too long, and why does it matter? [3]",
      "modelAnswer": "In Malayalam and some other languages, doubled consonants are held longer.\nCarried into English, it makes words sound heavy.\nIt also slows the rhythm of speech.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

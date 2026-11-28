import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well pronunciation: no extra vowels at the start or end of words (school, not is-school; book, not book-u).

export const extraVowels: Topic = {
  id: "extra-vowels",
  ...usageLesson("extra-vowels", {
    title: "No extra vowels: school, not is-school; book, not book-u",
    summary: "Saying words without adding vowels English doesn't have: no vowel before sp-, st-, sk- (school, street, station, speak, not is-school or e-station), and no -u or -a after a final consonant (book, bus, fan, not book-u, bus-u), habits from many Indian languages where words rarely start with two consonants or end in one; counting syllables to check; with listen-and-repeat practice.",
    workshop: "Listen and count the syllables, then practise the words.",
    notes: [
      {
        heading: "Why vowels creep in",
        text: "In many Indian languages, words rarely **start with two consonants** (like *st-*) or **end on a consonant** (like *-k*). So speakers add a small vowel to make the word easier: *is-school*, *e-station*, *book-u*, *bus-u*. Listeners hear an extra syllable, and some words change: *speak* can sound like *is-peak*.",
      },
      {
        heading: "Words that start with s + consonant",
        text: "Go **straight into the s**: hiss it, then the next sound. No vowel first.\n- **school** (1 syllable), **street** (1), **station** (2: *sta-tion*), **speak** (1), **sport** (1), **smile** (1), **snack** (1)\nPractice: say *sss* for a second, then add the word: *sss…school*.",
      },
      {
        heading: "Words that end on a consonant",
        text: "**Stop** on the last sound. Close your lips or tongue and stop; don't open into a vowel.\n- **book**, **bus**, **fan**, **desk**, **lunch**, **match**, **phone**\nIf a vowel comes next, the sounds join naturally: *book_on the table*.",
      },
      {
        heading: "Count the syllables",
        tone: "tip",
        text: "Tap the table once for each syllable as you say the word:\n- *school* = 1 tap · *station* = 2 · *bus* = 1 · *desk* = 1\nIf you tap more than the dictionary shows, a vowel has crept in.",
      },
      { heading: "Common mistakes", tone: "mistake", text: "- *is-school*, *is-tation* → **school**, **station**\n- *e-speak*, *e-sport* → **speak**, **sport**\n- *book-u*, *bus-u*, *fan-u* → **book**, **bus**, **fan**\n- *desk-u*, *lunch-u* → **desk**, **lunch**" },
    ],
    sheet: {
      definitions: [
        { term: "s + consonant", meaning: "Go straight into the s: school, street, speak." },
        { term: "Final consonant", meaning: "Stop on it: book, bus, fan." },
        { term: "Syllables", meaning: "school 1, station 2, bus 1." },
      ],
      points: ["No vowel before sp-, st-, sk-.", "No -u after the last consonant.", "Tap the syllables to check."],
      mistakes: ["is-school", "e-station", "book-u", "bus-u"],
      tip: "Hiss the s first: sss…school.",
    },
    choose: [
      { name: "school", question: "Listen. How many syllables does this word have?", say: "school", right: ["1", "Yes: *school* is one syllable."], wrong: [["2", "No extra vowel: not *is-school*."], ["3", "Too many."], ["4", "Too many."]] },
      { name: "station", question: "Listen. How many syllables does this word have?", say: "station", right: ["2", "Yes: *sta-tion*."], wrong: [["1", "Two: *sta-tion*."], ["3", "No vowel before *st*: not *e-sta-tion*."], ["4", "Too many."]] },
      { name: "bus", question: "Which is the right way to say *bus*?", right: ["one syllable, stopping on the s", "Yes."], wrong: [["two syllables: bus-u", "No *-u* at the end."], ["two syllables: e-bus", "No vowel at the start."], ["three syllables", "Too many."]] },
    ],
    speak: {
      prompt: "Listen, then say each line. Hiss straight into the s, and stop cleanly on the last sound.",
      lines: ["school, street, speak", "station, sport, smile", "book, bus, desk", "The school bus stops at the station.", "I'll speak to the sports teacher."],
    },
    teach: {
      prompt: "Teach it: how do you avoid adding extra vowels?",
      model: "Many Indian languages rarely start a word with two consonants or end it on a consonant, so speakers add a vowel: is-school, e-station, book-u, bus-u. In English, go straight into the s at the start: hiss it, then say the word, as in school and speak. At the end, stop cleanly on the last sound, as in book and bus. To check, tap once for each syllable: school is one, station is two.",
    },
    exam: {
      sort: { question: "How many syllables?", columns: ["1", "2"], rows: [["school", 0], ["station", 1], ["street", 0], ["student", 1]], why: "No extra vowel: school 1, street 1." },
      tap: { question: "Tap the word a learner might say with an extra vowel at the start.", text: "Please wait at the [station] for me.", why: "Not *e-station*: go straight into *st*." },
      fix: { question: "This learner writes the way they speak. Type the correct word: *iskool*", answers: ["school"], why: "*school*: no vowel before *sch*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "extra-vowels.p-street",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Listen. How many syllables does this word have?",
      "options": [
        {
          "text": "2",
          "feedback": "No extra vowel: not *is-treet*."
        },
        {
          "text": "4",
          "feedback": "Too many."
        },
        {
          "text": "3",
          "feedback": "Too many."
        },
        {
          "text": "1",
          "correct": true,
          "feedback": "Yes: *street*, no vowel before *st*."
        }
      ],
      "say": "street"
    },
    {
      "id": "extra-vowels.p-speak",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Listen. How many syllables does this word have?",
      "options": [
        {
          "text": "3",
          "feedback": "Too many."
        },
        {
          "text": "1",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "2",
          "feedback": "Not *is-peak*."
        },
        {
          "text": "0",
          "feedback": "Every word has at least one."
        }
      ],
      "say": "speak"
    },
    {
      "id": "extra-vowels.p-student",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Listen. How many syllables does this word have?",
      "options": [
        {
          "text": "3",
          "feedback": "Not *is-tu-dent*."
        },
        {
          "text": "1",
          "feedback": "Two."
        },
        {
          "text": "4",
          "feedback": "Too many."
        },
        {
          "text": "2",
          "correct": true,
          "feedback": "Yes: *stu-dent*."
        }
      ],
      "say": "student"
    },
    {
      "id": "extra-vowels.p-desk",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is the right way to say *desk*?",
      "options": [
        {
          "text": "one syllable, stopping on the k",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "desk-u, two syllables",
          "feedback": "No *-u* at the end."
        },
        {
          "text": "e-desk, two syllables",
          "feedback": "No vowel at the start."
        },
        {
          "text": "de-sek, two syllables",
          "feedback": "No vowel inside."
        }
      ]
    },
    {
      "id": "extra-vowels.p-sport",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Listen. How many syllables does this word have?",
      "options": [
        {
          "text": "4",
          "feedback": "Too many."
        },
        {
          "text": "1",
          "correct": true,
          "feedback": "Yes: *sport*."
        },
        {
          "text": "3",
          "feedback": "Too many."
        },
        {
          "text": "2",
          "feedback": "Not *e-sport*."
        }
      ],
      "say": "sport"
    },
    {
      "id": "extra-vowels.p-why",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why do some speakers say *is-school*?",
      "options": [
        {
          "text": "It sounds more polite.",
          "feedback": "No."
        },
        {
          "text": "English spelling has a hidden i.",
          "feedback": "There's no i."
        },
        {
          "text": "Their first language rarely starts words with two consonants.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's the British way.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "extra-vowels.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word a learner might start with an extra vowel.",
      "text": "Let's meet at the bus [stop].",
      "explanation": "Not *is-top*: go straight into *st*.",
      "form": "tap"
    },
    {
      "id": "extra-vowels.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word a learner might end with an extra *-u*.",
      "text": "I left my [book] at home.",
      "explanation": "Not *book-u*.",
      "form": "tap"
    },
    {
      "id": "extra-vowels.p-tap-a1",
      "kind": "tap",
      "marks": 2,
      "level": "average",
      "question": "Tap the two words that start with s + consonant.",
      "text": "The [students] waited at the [station].",
      "explanation": "*st-*: no vowel first.",
      "form": "tap"
    },
    {
      "id": "extra-vowels.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word with one syllable.",
      "text": "Please [speak] slowly in the interview.",
      "explanation": "*speak* = 1.",
      "form": "tap"
    },
    {
      "id": "extra-vowels.p-tap-d1",
      "kind": "tap",
      "marks": 3,
      "level": "difficult",
      "question": "Tap the three words that start with s + consonant.",
      "text": "The [small] [school] is on the main [street].",
      "explanation": "sm-, sch-, st-.",
      "form": "tap"
    },
    {
      "id": "extra-vowels.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word with two syllables.",
      "text": "The [station] is near the bus stop.",
      "explanation": "*sta-tion*.",
      "form": "tap"
    },
    {
      "id": "extra-vowels.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "How many syllables?",
      "columns": [
        "1",
        "2"
      ],
      "rows": [
        {
          "label": "bus",
          "answer": [
            0
          ]
        },
        {
          "label": "station",
          "answer": [
            1
          ]
        },
        {
          "label": "school",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "No extra vowels.",
      "form": "table"
    },
    {
      "id": "extra-vowels.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "How many syllables?",
      "columns": [
        "1",
        "2"
      ],
      "rows": [
        {
          "label": "street",
          "answer": [
            0
          ]
        },
        {
          "label": "student",
          "answer": [
            1
          ]
        },
        {
          "label": "speak",
          "answer": [
            0
          ]
        },
        {
          "label": "smiling",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "No vowel before s + consonant.",
      "form": "table"
    },
    {
      "id": "extra-vowels.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Starts with s + consonant?",
      "columns": [
        "yes",
        "no"
      ],
      "rows": [
        {
          "label": "snack",
          "answer": [
            0
          ]
        },
        {
          "label": "seat",
          "answer": [
            1
          ]
        },
        {
          "label": "sport",
          "answer": [
            0
          ]
        },
        {
          "label": "sun",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "sn-, sp- are clusters; se-, su- aren't.",
      "form": "table"
    },
    {
      "id": "extra-vowels.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "This learner writes the way they speak. Type the correct word: *iskool*",
      "fields": [
        {
          "answers": [
            "school"
          ],
          "format": "text"
        }
      ],
      "explanation": "*school*.",
      "form": "fix"
    },
    {
      "id": "extra-vowels.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "This learner writes the way they speak. Type the correct word: *bus-u*",
      "fields": [
        {
          "answers": [
            "bus"
          ],
          "format": "text"
        }
      ],
      "explanation": "*bus*.",
      "form": "fix"
    },
    {
      "id": "extra-vowels.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "This learner writes the way they speak. Type the correct word: *estation*",
      "fields": [
        {
          "answers": [
            "station"
          ],
          "format": "text"
        }
      ],
      "explanation": "*station*.",
      "form": "fix"
    },
    {
      "id": "extra-vowels.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "This learner writes the way they speak. Type the correct word: *ispeak*",
      "fields": [
        {
          "answers": [
            "speak"
          ],
          "format": "text"
        }
      ],
      "explanation": "*speak*.",
      "form": "fix"
    },
    {
      "id": "extra-vowels.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "This learner writes the way they speak. Type the correct word: *isteet*",
      "fields": [
        {
          "answers": [
            "street"
          ],
          "format": "text"
        }
      ],
      "explanation": "*street*: no vowel, and the r stays.",
      "form": "fix"
    },
    {
      "id": "extra-vowels.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "This learner writes the way they speak. Type the correct word: *desku*",
      "fields": [
        {
          "answers": [
            "desk"
          ],
          "format": "text"
        }
      ],
      "explanation": "*desk*.",
      "form": "fix"
    },
    {
      "id": "extra-vowels.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What extra vowels do some learners add, and where? [2]",
      "modelAnswer": "A vowel before s + consonant at the start, like is-school or e-station.\nA vowel after the last consonant, like book-u or bus-u.",
      "form": "short"
    },
    {
      "id": "extra-vowels.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How can you check you haven't added a vowel? [2]",
      "modelAnswer": "Tap once for each syllable as you say the word.\nIf you tap more than the dictionary shows, a vowel has crept in.",
      "form": "short"
    },
    {
      "id": "extra-vowels.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain how to say *school* and *book* without extra vowels. [3]",
      "modelAnswer": "For school, hiss the s first, then go straight into the word.\nFor book, stop cleanly on the last sound.\nDon't open into a vowel at the end.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well pronunciation: sentence stress and intonation (falling, rising, lists).

export const stressTune: Topic = {
  id: "stress-tune",
  ...usageLesson("stress-tune", {
    title: "Sentence stress and tune: I said MONday",
    summary: "Making meaning with your voice: stressing the most important word (I said MONday, not Tuesday), a falling tune to finish statements and wh-questions (Where do you live?), a rising tune for yes / no questions (Are you coming?), and the list tune (rising, rising, falling); why rising at the end of every sentence sounds unsure; and speaking in chunks with short pauses, as in a talk or interview.",
    workshop: "Choose the stressed word and the tune, then practise.",
    notes: [
      {
        heading: "Stress the word that matters",
        text: "In each sentence, one word carries the most weight: usually the **new** or **important** information. Moving it changes the meaning:\n- I said **MON**day. (not Tuesday)\n- **I** said Monday. (not someone else)\n- I **SAID** Monday. (I did say it)\nSay the stressed word a little **longer, louder and higher**. (For stress inside words, see Unit 7.2.)",
      },
      {
        heading: "Falling and rising",
        text: "- **Falling** ↘ at the end: statements and wh-questions. *I live in Kochi.* ↘ / *Where do you live?* ↘\n- **Rising** ↗ at the end: yes / no questions. *Are you coming?* ↗ / *Is this seat free?* ↗\n- **Lists**: rise on each item, fall on the last. *We need rice ↗, oil ↗ and onions ↘.*",
      },
      {
        heading: "Don't rise at the end of everything",
        tone: "tip",
        text: "If every sentence rises at the end, listeners hear questions or doubt: *I finished the report ↗* sounds like *I finished it… I think?* In an interview or a talk, let statements **fall**. A clear fall sounds confident.",
      },
      {
        heading: "Speak in chunks",
        text: "Group words into short chunks of meaning, with a tiny pause between:\n- *Last year / I moved to Kochi / for a new job.*\nOne chunk, one stressed word. This is how clear speakers sound calm and easy to follow, especially in talks and on calls.",
      },
      { heading: "Common mistakes", tone: "mistake", text: "- every word stressed the same → stress the important word\n- rising at the end of statements → **fall** to finish\n- falling on yes / no questions (sounds like an order) → **rise**: *Are you free?* ↗\n- no pauses, all one breath → speak in chunks" },
    ],
    sheet: {
      definitions: [
        { term: "Stressed word", meaning: "Longer, louder, higher: the important one." },
        { term: "Fall ↘", meaning: "Statements and wh-questions." },
        { term: "Rise ↗", meaning: "Yes / no questions." },
        { term: "List tune", meaning: "Rise, rise, fall on the last item." },
      ],
      points: ["Moving the stress changes the meaning.", "A clear fall sounds confident.", "Speak in chunks with short pauses."],
      mistakes: ["every word equal", "rising on statements", "falling on yes / no questions", "no pauses"],
      tip: "Record one answer and listen: does each statement fall at the end?",
    },
    choose: [
      { name: "monday", question: "Your friend thinks the meeting is on Tuesday. Which word do you stress in *I said Monday*?", right: ["Monday", "Yes: the corrected information."], wrong: [["I", "That would mean *not someone else*."], ["said", "That would mean *I did say it*."], ["no word", "Stress shows the correction."]] },
      { name: "rise", question: "Listen. Does the voice go up or down at the end?", say: "Are you coming tomorrow?", right: ["up: it's a yes / no question", "Yes."], wrong: [["down: it's a statement", "It's a yes / no question."], ["flat", "Yes / no questions usually rise."], ["down: it's a wh-question", "There's no wh-word."]] },
      { name: "fall", question: "Which tune fits *Where do you work?*", right: ["falling at the end", "Yes: wh-questions usually fall."], wrong: [["rising at the end", "That's for yes / no questions."], ["rising on every word", "No."], ["flat all the way", "Sounds bored."]] },
    ],
    speak: {
      prompt: "Listen, then say each line. Make statements fall, yes / no questions rise, and lists rise-rise-fall.",
      lines: ["I said Monday, not Tuesday.", "Where do you live?", "Are you coming tomorrow?", "We need rice, oil and onions.", "Last year, I moved to Kochi for a new job."],
    },
    teach: {
      prompt: "Teach it: how does your voice change the meaning of a sentence?",
      model: "Stress the most important word by making it longer, louder and higher: I said MONday means not Tuesday. Statements and wh-questions fall at the end, yes or no questions rise, and lists rise on each item and fall on the last. If every sentence rises, you sound unsure, so let statements fall in interviews and talks. Speak in short chunks with a tiny pause between them, one stressed word per chunk.",
    },
    exam: {
      sort: { question: "Falling or rising at the end?", columns: ["falling", "rising"], rows: [["I live in Kochi.", 0], ["Are you free?", 1], ["Where do you work?", 0], ["Is this seat taken?", 1]], why: "Statements and wh-questions fall; yes / no questions rise." },
      tap: { question: "Tap the word to stress: you're correcting the day.", text: "No, the exam is on [Friday].", why: "Stress the new information." },
      fix: { question: "Type the word to stress in *I'll call you tomorrow* if someone thought you'd call today.", answers: ["tomorrow"], why: "*tomorrow* is the correction.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "stress-tune.p-i",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*I said Monday*, stressing *I*, means:",
      "options": [
        {
          "text": "not Tuesday",
          "feedback": "That's stress on *Monday*."
        },
        {
          "text": "not someone else",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "nothing special",
          "feedback": "Stress changes meaning."
        },
        {
          "text": "I did say it",
          "feedback": "That's stress on *said*."
        }
      ]
    },
    {
      "id": "stress-tune.p-rise",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which usually rises at the end?",
      "options": [
        {
          "text": "Are you free tomorrow?",
          "correct": true,
          "feedback": "Yes: a yes / no question."
        },
        {
          "text": "I'm going home.",
          "feedback": "Statements fall."
        },
        {
          "text": "Where are you going?",
          "feedback": "Wh-questions fall."
        },
        {
          "text": "Please sit down.",
          "feedback": "Usually falls."
        }
      ]
    },
    {
      "id": "stress-tune.p-fall",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Listen. Does the voice go up or down at the end?",
      "options": [
        {
          "text": "flat",
          "feedback": "It falls."
        },
        {
          "text": "down: it's a statement",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "up: it's a yes / no question",
          "feedback": "It's a statement."
        },
        {
          "text": "up and up",
          "feedback": "No."
        }
      ],
      "say": "I finished the report yesterday."
    },
    {
      "id": "stress-tune.p-list",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The list tune is:",
      "options": [
        {
          "text": "fall on every item",
          "feedback": "No."
        },
        {
          "text": "rise, rise, fall on the last item",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "flat all the way",
          "feedback": "No."
        },
        {
          "text": "rise on every item",
          "feedback": "Then the list sounds unfinished."
        }
      ]
    },
    {
      "id": "stress-tune.p-unsure",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Rising at the end of every statement makes you sound:",
      "options": [
        {
          "text": "confident",
          "feedback": "Opposite."
        },
        {
          "text": "formal",
          "feedback": "No."
        },
        {
          "text": "unsure",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "angry",
          "feedback": "Not usually."
        }
      ]
    },
    {
      "id": "stress-tune.p-chunk",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is spoken in good chunks?",
      "options": [
        {
          "text": "Lastyear Imovedto Kochiforanewjob.",
          "feedback": "No pauses."
        },
        {
          "text": "Last year / I moved to Kochi / for a new job.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Last year I / moved to / Kochi for / a / new / job.",
          "feedback": "Too many breaks."
        },
        {
          "text": "Last / year I moved / to Kochi for a / new job.",
          "feedback": "Breaks the meaning."
        }
      ]
    },
    {
      "id": "stress-tune.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word to stress: you're correcting the place.",
      "text": "No, I live in [Kochi], not Kollam.",
      "explanation": "Stress the correction.",
      "form": "tap"
    },
    {
      "id": "stress-tune.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word to stress: you're correcting who.",
      "text": "[I] made the booking, not Ravi.",
      "explanation": "Stress *I*.",
      "form": "tap"
    },
    {
      "id": "stress-tune.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word to stress: you're correcting the time.",
      "text": "The train leaves at [seven], not eight.",
      "explanation": "Stress *seven*.",
      "form": "tap"
    },
    {
      "id": "stress-tune.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the item where the voice falls in this list.",
      "text": "We need rice, oil and [onions].",
      "explanation": "Fall on the last item.",
      "form": "tap"
    },
    {
      "id": "stress-tune.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word to stress: someone said you didn't send it.",
      "text": "I [did] send the email.",
      "explanation": "Stress *did*.",
      "form": "tap"
    },
    {
      "id": "stress-tune.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word to stress: the colour is the new information.",
      "text": "I'd like the [blue] one, please.",
      "explanation": "Stress *blue*.",
      "form": "tap"
    },
    {
      "id": "stress-tune.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Falling or rising at the end?",
      "columns": [
        "falling",
        "rising"
      ],
      "rows": [
        {
          "label": "I'm tired.",
          "answer": [
            0
          ]
        },
        {
          "label": "Are you ready?",
          "answer": [
            1
          ]
        },
        {
          "label": "What's your name?",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Statements and wh-questions fall.",
      "form": "table"
    },
    {
      "id": "stress-tune.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Falling or rising at the end?",
      "columns": [
        "falling",
        "rising"
      ],
      "rows": [
        {
          "label": "Where do you work?",
          "answer": [
            0
          ]
        },
        {
          "label": "Do you work here?",
          "answer": [
            1
          ]
        },
        {
          "label": "I work in Kochi.",
          "answer": [
            0
          ]
        },
        {
          "label": "Is it far?",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Yes / no questions rise.",
      "form": "table"
    },
    {
      "id": "stress-tune.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "What does the stress on the capital word mean?",
      "columns": [
        "not Tuesday",
        "not someone else",
        "I did say it"
      ],
      "rows": [
        {
          "label": "I said MONday.",
          "answer": [
            0
          ]
        },
        {
          "label": "I said Monday.",
          "answer": [
            2
          ]
        },
        {
          "label": "I SAID Monday.",
          "answer": [
            2
          ]
        },
        {
          "label": "I said Monday, not Asha.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Moving the stress changes the meaning.",
      "form": "table"
    },
    {
      "id": "stress-tune.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word to stress: *We meet on Friday* (someone said Thursday).",
      "fields": [
        {
          "answers": [
            "Friday"
          ],
          "format": "text"
        }
      ],
      "explanation": "The correction.",
      "form": "fix"
    },
    {
      "id": "stress-tune.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word to stress: *She called me* (not him).",
      "fields": [
        {
          "answers": [
            "me"
          ],
          "format": "text"
        }
      ],
      "explanation": "The correction.",
      "form": "fix"
    },
    {
      "id": "stress-tune.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type up or down: does *Are you coming?* usually rise or fall at the end?",
      "fields": [
        {
          "answers": [
            "up",
            "rise",
            "rises"
          ],
          "format": "text"
        }
      ],
      "explanation": "Yes / no questions rise.",
      "form": "fix"
    },
    {
      "id": "stress-tune.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type up or down: does *Where are you?* usually rise or fall at the end?",
      "fields": [
        {
          "answers": [
            "down",
            "fall",
            "falls"
          ],
          "format": "text"
        }
      ],
      "explanation": "Wh-questions fall.",
      "form": "fix"
    },
    {
      "id": "stress-tune.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type the word to stress: *I'll pay* (you, not your friend, will pay).",
      "fields": [
        {
          "answers": [
            "I"
          ],
          "format": "text"
        }
      ],
      "explanation": "Stress *I*.",
      "form": "fix"
    },
    {
      "id": "stress-tune.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type the word to stress: *Take the red bag* (not the black one).",
      "fields": [
        {
          "answers": [
            "red"
          ],
          "format": "text"
        }
      ],
      "explanation": "The colour is the contrast.",
      "form": "fix"
    },
    {
      "id": "stress-tune.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How do you stress a word in a sentence? [2]",
      "modelAnswer": "Say it a little longer, louder and higher.\nUsually it's the new or most important word.",
      "form": "short"
    },
    {
      "id": "stress-tune.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Which kinds of sentence fall at the end, and which rise? [2]",
      "modelAnswer": "Statements and wh-questions usually fall.\nYes or no questions usually rise.",
      "form": "short"
    },
    {
      "id": "stress-tune.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why should statements fall in an interview, and what are chunks? [3]",
      "modelAnswer": "Rising at the end of every statement sounds unsure.\nA clear fall sounds confident.\nChunks are short groups of meaning with a tiny pause between them.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

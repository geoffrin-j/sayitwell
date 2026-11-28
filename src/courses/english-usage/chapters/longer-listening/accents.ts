import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 12 (Listening). The same message in different accents.

export const accentsListen: Topic = {
  id: "accents",
  ...usageLesson("accents", {
    title: "Same message, different accents",
    summary: "Understanding English spoken with different accents: why there's no single right accent, a few common differences (the r in car and water; the t in water and city; vowels in can't, dance, day; rhythm), how to tune in (focus on stressed words, give it a few sentences, don't panic at the first unfamiliar sound), and that Indian English is one of the world's accents; with one travel message to play in British, American, Indian and Australian voices.",
    workshop: "Play the message in at least two accents (tap the accent buttons). Then answer.",
    notes: [
      {
        heading: "No single right accent",
        text: "English is spoken by hundreds of millions of people with different accents: British, American, Indian, Australian, Nigerian, Singaporean and many more. **Indian English is one of them.** The goal isn't to sound like someone else; it's to be **clear** and to **understand** many accents.",
      },
      {
        heading: "A few common differences",
        text: "- **r after a vowel** (car, water, never): said in American and most Indian English; usually silent in British and Australian.\n- **t between vowels** (water, city, better): often a soft *d* sound in American (*wadder*).\n- **vowels**: *can't*, *dance*, *bath* sound like *kahnt* in British, *kant* in American.\n- **day**, **mate**: in Australian English can sound closer to *die*, *mite*.\nThese are tendencies; people vary.",
      },
      {
        heading: "How to tune in",
        tone: "tip",
        text: "- **Give it a few sentences.** Your ear adjusts quickly.\n- **Hold on to the stressed words**: they carry the message in every accent (see Unit 18).\n- **Don't stop at one strange sound**; the context usually tells you the word.\n- **Ask** if you need to: *Sorry, could you say that again?* (Unit 1)",
      },
    ],
    sheet: {
      definitions: [
        { term: "accent", meaning: "A way of pronouncing a language." },
        { term: "r after a vowel", meaning: "Said in American and Indian English; often silent in British." },
        { term: "tune in", meaning: "Get used to a new accent over a few sentences." },
      ],
      points: ["Indian English is one of the world's accents.", "Aim to be clear and to understand many accents.", "Stressed words carry the message."],
      mistakes: ["thinking one accent is the only correct one", "giving up after one strange sound", "copying an accent instead of being clear"],
      tip: "Listen to one message in four accents, one after another.",
    },
    listen: {
      title: "A message from a travel company",
      intro: "Play this message, then tap another accent and play it again. Try all the accents your device has.",
      rate: 0.95,
      lines: [
        "Hello, this is Coastline Travels with an update about your trip to Munnar.",
        "Your bus will leave at half past seven tomorrow morning, not at eight.",
        "Please be at the city bus stand by quarter past seven, and bring a warm jacket: it can be cold in the hills after dark.",
        "Your hotel is the Green Hills Resort. Lunch is included, but dinner is not.",
        "If you have any questions, call us on our helpline. Have a great trip!",
      ],
    },
    choose: [
      { name: "time", question: "When does the bus leave now?", right: ["7:30 am", "Yes: *half past seven*."], wrong: [["8:00 am", "That was the old time."], ["7:15 am", "That's when to be at the bus stand."], ["7:30 pm", "Morning."]] },
      { name: "bring", question: "What should you bring?", right: ["a warm jacket", "Yes."], wrong: [["lunch", "Lunch is included."], ["an umbrella", "Not mentioned."], ["dinner", "Not mentioned."]] },
      { name: "accent", question: "What's the goal when it comes to accents?", right: ["to be clear and to understand many accents", "Yes."], wrong: [["to speak with a British accent", "No single accent is the goal."], ["to avoid Indian English", "Indian English is one of the world's accents."], ["to copy American films", "Clarity matters, not copying."]] },
    ],
    teach: {
      prompt: "Teach it: how do you understand English in an accent you're not used to?",
      model: "There's no single right accent; Indian English is one of many, and the goal is to be clear and to understand others. Accents differ in a few common ways, like whether the r in car is said, how the t in water sounds, and some vowels. To tune in, give it a few sentences, hold on to the stressed words, don't stop at one strange sound because the context usually helps, and ask politely if you need it again.",
    },
    exam: {
      sort: { question: "True or false?", columns: ["true", "false"], rows: [["Indian English is one of the world's accents.", 0], ["Only British English is correct.", 1], ["Stressed words help in every accent.", 0], ["You should stop at every strange sound.", 1]], why: "Clear, not copied." },
      tap: { question: "Tap the word where the r is often silent in British English.", text: "Please park the [car] near the gate.", why: "*car*: r after a vowel." },
      fix: { question: "From the travel message: what is the hotel called? Type it.", answers: ["Green Hills Resort", "the Green Hills Resort", "Green Hills"], why: "*the Green Hills Resort*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "accents.p-goal",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What's the goal with accents?",
      "options": [
        {
          "text": "to sound British",
          "feedback": "No single accent is the goal."
        },
        {
          "text": "to speak only Indian English",
          "feedback": "Understand many."
        },
        {
          "text": "to be clear and understand many accents",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "to lose your accent completely",
          "feedback": "Clarity matters more."
        }
      ]
    },
    {
      "id": "accents.p-indian",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Is Indian English an accent of English?",
      "options": [
        {
          "text": "No, it's wrong English.",
          "feedback": "It's one of the world's accents."
        },
        {
          "text": "Yes, one of many world accents.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Only in India.",
          "feedback": "It's heard worldwide."
        },
        {
          "text": "Only in films.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "accents.p-r",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In British English, the r in *car* is usually:",
      "options": [
        {
          "text": "rolled",
          "feedback": "No."
        },
        {
          "text": "said like a w",
          "feedback": "No."
        },
        {
          "text": "doubled",
          "feedback": "No."
        },
        {
          "text": "silent",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "accents.p-tune",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Best way to tune in to a new accent?",
      "options": [
        {
          "text": "Stop at every strange sound.",
          "feedback": "No."
        },
        {
          "text": "Only listen to your own accent.",
          "feedback": "No."
        },
        {
          "text": "Give it a few sentences and hold on to the stressed words.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Give up after one sentence.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "accents.p-message",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Listen. What time is the meeting?",
      "options": [
        {
          "text": "10:30",
          "correct": true,
          "feedback": "Yes: *half past ten*."
        },
        {
          "text": "10:15",
          "feedback": "Half past."
        },
        {
          "text": "9:30",
          "feedback": "Ten."
        },
        {
          "text": "11:30",
          "feedback": "Ten."
        }
      ],
      "say": "The meeting has moved to half past ten in the second-floor room."
    },
    {
      "id": "accents.p-ask",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "You can't follow someone's accent. Best?",
      "options": [
        {
          "text": "Sorry, could you say that again a bit more slowly?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Nod and pretend.",
          "feedback": "You'll miss the message."
        },
        {
          "text": "Speak properly.",
          "feedback": "Rude."
        },
        {
          "text": "Your accent is wrong.",
          "feedback": "Rude."
        }
      ]
    },
    {
      "id": "accents.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word where the r is often silent in British English.",
      "text": "The [water] is cold.",
      "explanation": "*water*: r after a vowel.",
      "form": "tap"
    },
    {
      "id": "accents.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word whose t often sounds like a d in American English.",
      "text": "My [city] is by the sea.",
      "explanation": "*city*.",
      "form": "tap"
    },
    {
      "id": "accents.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that sounds like kahnt in British English.",
      "text": "I [can't] come today.",
      "explanation": "*can't*.",
      "form": "tap"
    },
    {
      "id": "accents.p-tap-a2",
      "kind": "tap",
      "marks": 2,
      "level": "average",
      "question": "Tap the words that carry the message (stressed).",
      "text": "The [bus] leaves at [seven].",
      "explanation": "Stressed words.",
      "form": "tap"
    },
    {
      "id": "accents.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the polite request.",
      "text": "[Sorry, could you say that again?] I didn't catch the name.",
      "explanation": "Ask politely.",
      "form": "tap"
    },
    {
      "id": "accents.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that's often said with an r in American and Indian English but not British.",
      "text": "Turn left at the [corner].",
      "explanation": "*corner*.",
      "form": "tap"
    },
    {
      "id": "accents.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "True or false?",
      "columns": [
        "true",
        "false"
      ],
      "rows": [
        {
          "label": "There are many English accents.",
          "answer": [
            0
          ]
        },
        {
          "label": "Only one accent is correct.",
          "answer": [
            1
          ]
        },
        {
          "label": "Indian English is one accent.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Many accents.",
      "form": "table"
    },
    {
      "id": "accents.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Helpful or not?",
      "columns": [
        "helpful",
        "not helpful"
      ],
      "rows": [
        {
          "label": "focus on stressed words",
          "answer": [
            0
          ]
        },
        {
          "label": "stop at each strange sound",
          "answer": [
            1
          ]
        },
        {
          "label": "give it a few sentences",
          "answer": [
            0
          ]
        },
        {
          "label": "pretend you understood",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Tuning in.",
      "form": "table"
    },
    {
      "id": "accents.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "r after a vowel: usually said or silent?",
      "columns": [
        "said",
        "silent"
      ],
      "rows": [
        {
          "label": "American English",
          "answer": [
            0
          ]
        },
        {
          "label": "British English",
          "answer": [
            1
          ]
        },
        {
          "label": "most Indian English",
          "answer": [
            0
          ]
        },
        {
          "label": "Australian English",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "A common difference.",
      "form": "table"
    },
    {
      "id": "accents.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for a way of pronouncing a language.",
      "fields": [
        {
          "answers": [
            "accent",
            "an accent"
          ],
          "format": "text"
        }
      ],
      "explanation": "*accent*.",
      "form": "fix"
    },
    {
      "id": "accents.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the missing word: Indian English is one of the world's ___.",
      "fields": [
        {
          "answers": [
            "accents"
          ],
          "format": "text"
        }
      ],
      "explanation": "*accents*.",
      "form": "fix"
    },
    {
      "id": "accents.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the two-word phrase for getting used to an accent: tune ___.",
      "fields": [
        {
          "answers": [
            "in"
          ],
          "format": "text"
        }
      ],
      "explanation": "*tune in*.",
      "form": "fix"
    },
    {
      "id": "accents.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type what you should hold on to in any accent: the ___ words.",
      "fields": [
        {
          "answers": [
            "stressed",
            "important",
            "key"
          ],
          "format": "text"
        }
      ],
      "explanation": "*stressed words*.",
      "form": "fix"
    },
    {
      "id": "accents.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type the polite request start: Sorry, could you say that ___?",
      "fields": [
        {
          "answers": [
            "again"
          ],
          "format": "text"
        }
      ],
      "explanation": "*again*.",
      "form": "fix"
    },
    {
      "id": "accents.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type the goal (one word): to be ___ and understand many accents.",
      "fields": [
        {
          "answers": [
            "clear",
            "understood"
          ],
          "format": "text"
        }
      ],
      "explanation": "*clear*.",
      "form": "fix"
    },
    {
      "id": "accents.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What's the goal with accents in English? [2]",
      "modelAnswer": "To speak clearly so that others understand you.\nTo understand many different accents, not to copy one.",
      "form": "short"
    },
    {
      "id": "accents.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two common accent differences in English. [2]",
      "modelAnswer": "The r in car is said in American English but usually silent in British.\nThe t in water often sounds like a d in American English.",
      "form": "short"
    },
    {
      "id": "accents.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "How can you tune in to an accent you're not used to? [3]",
      "modelAnswer": "Give it a few sentences; your ear adjusts quickly.\nHold on to the stressed words and don't stop at one strange sound.\nAsk politely if you need it again.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

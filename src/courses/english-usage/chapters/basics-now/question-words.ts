import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 0 (Start here: the basics), gap check 2. Question words.

export const questionWords: Topic = {
  id: "question-words",
  ...usageLesson("question-words", {
    title: "Question words: what, where, who, why, how much",
    summary: "Asking for information with question words: what, where, when, who, why, which, whose, and how (how much, how many, how long, how far, how old); the order (Where do you live? What time does it start? Who is your manager?); which or what; how much (money, water) or how many (people, days); and slips like Where you live?, What time it starts? and How much people?",
    notes: [
      {
        heading: "The question words",
        text: "- **What** (a thing): *What's your name? What do you need?*\n- **Where** (a place): *Where do you live?*\n- **When** (a time): *When does the shop open?*\n- **Who** (a person): *Who is your teacher?*\n- **Why** (a reason): *Why are you late?*\n- **Which** (one from a few): *Which bus goes to the station?*\n- **Whose** (owner): *Whose bag is this?*",
      },
      {
        heading: "How + another word",
        text: "- **How much** (money; things you can't count): *How much is this? How much water?*\n- **How many** (things you can count): *How many people? How many days?*\n- **How long**: *How long does it take?*\n- **How far**: *How far is the station?*\n- **How old**: *How old is your son?*\n- **What time**: *What time does it start?*",
      },
      {
        heading: "The order",
        text: "**Question word + do/does/did or am/is/are + person + verb**\n- **Where do you** work?\n- **What time does** the bank **open**?\n- **Why are you** late?\n- **When did** she **call**?\nWhen *who* or *what* is the one doing the action: **Who called?** **What happened?** (no *did*)",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Where you live?* → **Where do you live?**\n- *What time it starts?* → **What time does it start?**\n- *How much people?* → **How many people?**\n- *Why you are late?* → **Why are you late?**\n- *Who did call you?* → **Who called you?**",
      },
    ],
    sheet: {
      definitions: [{ term: "question word", meaning: "A word that asks for information: what, where, who, why, how…" }],
      points: ["Question word + do/does/did or am/is/are + person + verb.", "How much: money, water; how many: people, days.", "Who called? What happened? (no did)"],
      mistakes: ["Where you live?", "What time it starts?", "How much people?"],
      tip: "Count it? *How many*. Can't count it? *How much*.",
    },
    choose: [
      { name: "where", question: "Which question is correct?", right: ["Where do you work?", "Yes."], wrong: [["Where you work?", "Needs *do*."], ["Where you are work?", "No."], ["Where does you work?", "*you* → do."]] },
      { name: "many", question: "___ people are coming to the wedding?", right: ["How many", "Yes: you can count people."], wrong: [["How much", "For things you can't count."], ["How long", "That's time."], ["What many", "No."]] },
      { name: "time", question: "Which is correct?", right: ["What time does the train leave?", "Yes."], wrong: [["What time the train leaves?", "Needs *does*."], ["What time does the train leaves?", "After *does*: leave."], ["What time is the train leave?", "No."]] },
    ],
    fixes: [
      { name: "live", question: "Correct it and type it: *Where you live?*", answers: ["Where do you live?"], why: "*do you*." },
      { name: "much", question: "Correct it and type it: *How much people came?*", answers: ["How many people came?"], why: "*How many* + people." },
    ],
    teach: {
      prompt: "Teach it: how do you ask a question with what, where or how much?",
      model: "Start with the question word: what for a thing, where for a place, when for a time, who for a person, why for a reason, which for one of a few, and whose for the owner. Then add do, does or did, or am, is or are, then the person and the verb: Where do you work? Why are you late? Use how much for money and things you can't count, and how many for things you can count, like people and days.",
    },
    exam: {
      sort: { question: "How much or how many?", columns: ["how much", "how many"], rows: [["money", 0], ["people", 1], ["water", 0], ["days", 1]], why: "Count it? *How many*." },
      tap: { question: "Tap the mistake.", text: "Excuse me, [what time it opens]?", why: "*What time does it open?*" },
      fix: { question: "Type the question word: *___ bag is this?* (asking about the owner)", answers: ["Whose"], why: "*Whose* = belonging to who.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "question-words.p-place",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which word asks about a place?",
      "options": [
        {
          "text": "where",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "why",
          "feedback": "Reason."
        },
        {
          "text": "who",
          "feedback": "Person."
        },
        {
          "text": "when",
          "feedback": "Time."
        }
      ]
    },
    {
      "id": "question-words.p-reason",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which word asks for a reason?",
      "options": [
        {
          "text": "whose",
          "feedback": "The owner."
        },
        {
          "text": "what",
          "feedback": "A thing."
        },
        {
          "text": "why",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "which",
          "feedback": "One of a few."
        }
      ]
    },
    {
      "id": "question-words.p-much",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "___ is this shirt?",
      "options": [
        {
          "text": "How long",
          "feedback": "Time."
        },
        {
          "text": "How many",
          "feedback": "For things you count."
        },
        {
          "text": "How much",
          "correct": true,
          "feedback": "Yes: money."
        },
        {
          "text": "What much",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "question-words.p-order",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Where is your sister work?",
          "feedback": "No."
        },
        {
          "text": "Where does your sister works?",
          "feedback": "After *does*: work."
        },
        {
          "text": "Where your sister works?",
          "feedback": "Needs *does*."
        },
        {
          "text": "Where does your sister work?",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "question-words.p-who",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Someone phoned you. Which question is correct?",
      "options": [
        {
          "text": "Who called?",
          "correct": true,
          "feedback": "Yes: no *did*."
        },
        {
          "text": "Whom called?",
          "feedback": "No."
        },
        {
          "text": "Who did call?",
          "feedback": "Who is the one acting."
        },
        {
          "text": "Who called you did?",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "question-words.p-which",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "There are three buses. You want the one to Aluva. Ask:",
      "options": [
        {
          "text": "Which bus goes to Aluva?",
          "correct": true,
          "feedback": "Yes: one of a few."
        },
        {
          "text": "Who bus goes to Aluva?",
          "feedback": "No."
        },
        {
          "text": "What bus goes to Aluva?",
          "feedback": "Fine in speech, but *which* is better for a few."
        },
        {
          "text": "Whose bus goes to Aluva?",
          "feedback": "Owner."
        }
      ]
    },
    {
      "id": "question-words.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "Excuse me, [where you live]?",
      "explanation": "*where do you live*.",
      "form": "tap"
    },
    {
      "id": "question-words.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong question word.",
      "text": "[How much] people are coming?",
      "explanation": "*How many*.",
      "form": "tap"
    },
    {
      "id": "question-words.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the mistake.",
      "text": "[What time it starts]?",
      "explanation": "*What time does it start?*",
      "form": "tap"
    },
    {
      "id": "question-words.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong order.",
      "text": "[Why you are] late today?",
      "explanation": "*Why are you*.",
      "form": "tap"
    },
    {
      "id": "question-words.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the extra word.",
      "text": "Who [did] call you last night?",
      "explanation": "*Who called you?*",
      "form": "tap"
    },
    {
      "id": "question-words.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "[Who's] phone is this?",
      "explanation": "*Whose*.",
      "form": "tap"
    },
    {
      "id": "question-words.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "What does it ask about?",
      "columns": [
        "a place",
        "a time",
        "a person"
      ],
      "rows": [
        {
          "label": "where",
          "answer": [
            0
          ]
        },
        {
          "label": "when",
          "answer": [
            1
          ]
        },
        {
          "label": "who",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Question words.",
      "form": "table"
    },
    {
      "id": "question-words.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "How much or how many?",
      "columns": [
        "how much",
        "how many"
      ],
      "rows": [
        {
          "label": "rice",
          "answer": [
            0
          ]
        },
        {
          "label": "days",
          "answer": [
            1
          ]
        },
        {
          "label": "money",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Count it? *How many*.",
      "form": "table"
    },
    {
      "id": "question-words.p-sort-d",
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
          "label": "How long does it take?",
          "answer": [
            0
          ]
        },
        {
          "label": "How far it is?",
          "answer": [
            1
          ]
        },
        {
          "label": "What happened?",
          "answer": [
            0
          ]
        },
        {
          "label": "Who did break it?",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Order, and no *did* with who/what as the doer.",
      "form": "table"
    },
    {
      "id": "question-words.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the question word for a time: *___ does the shop open?*",
      "fields": [
        {
          "answers": [
            "When",
            "What time"
          ],
          "format": "text"
        }
      ],
      "explanation": "*When / What time*.",
      "form": "fix"
    },
    {
      "id": "question-words.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Where do you work?"
      ],
      "explanation": "Question word + do + you.",
      "form": "fix"
    },
    {
      "id": "question-words.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *Where you live?*",
      "fields": [
        {
          "answers": [
            "Where do you live?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*do you*.",
      "form": "fix"
    },
    {
      "id": "question-words.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *How much people came?*",
      "fields": [
        {
          "answers": [
            "How many people came?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*How many*.",
      "form": "fix"
    },
    {
      "id": "question-words.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "How long does the journey take?"
      ],
      "explanation": "How long.",
      "form": "fix"
    },
    {
      "id": "question-words.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct it and type it: *What time the train leaves?*",
      "fields": [
        {
          "answers": [
            "What time does the train leave?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*does* + leave.",
      "form": "fix"
    },
    {
      "id": "question-words.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give four question words and what each asks about. [2]",
      "modelAnswer": "Where asks about a place, and when asks about a time.\nWho asks about a person, and why asks for a reason.",
      "form": "short"
    },
    {
      "id": "question-words.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "When do you use how much and how many? [2]",
      "modelAnswer": "How many: things you can count, like people and days.\nHow much: money and things you can't count, like water.",
      "form": "short"
    },
    {
      "id": "question-words.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Correct these: Where you work? What time it starts? Who did call? [3]",
      "modelAnswer": "Where do you work? (add do)\nWhat time does it start? (add does)\nWho called? (no did when who is the doer)",
      "form": "short"
    },
  ],
  // practice-bank:end
};

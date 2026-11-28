import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 5 (Confusing verbs), gap check 3. The busy verb get.

export const getMeanings: Topic = {
  id: "get-meanings",
  ...usageLesson("get-meanings", {
    title: "One verb, many jobs: get",
    summary: "The verb get, which speakers use all the time in many meanings: get = receive or obtain (I got a message, get a job), get + a describing word = become (get tired, get better, get married), get + a place = arrive (get home, get to work, get there), get = understand (I don't get it), get + something done (get my hair cut, get the car fixed), have got = have (British), with when a more precise verb is better in writing (received, obtained, reached), and slips like I got married with her, I reached home and got angry on him.",
    notes: [
      {
        heading: "get = receive, buy, obtain",
        text: "- **I got** your message. (received)\n- **She got** a new job. (found / was given)\n- **Can you get** some milk on the way home? (buy)\n- **I need to get** a certificate from the office. (obtain)",
      },
      {
        heading: "get + describing word = become",
        text: "- **get tired, get hungry, get angry, get bored**\n- **get better** (recover), **get worse**\n- **get married, get engaged, get divorced**\n- **get lost, get wet, get ready**\n*It's **getting** late. Prices are **getting** higher.*",
      },
      {
        heading: "get + a place = arrive",
        text: "- **What time did you get home?**\n- **How do I get to the station?**\n- **I'll call you when I get there.**\nNo *to* before *home* or *there*: *get home*, *get there*, but *get to work*, *get to Kochi*.",
      },
      {
        heading: "More jobs get does",
        text: "- **I don't get it.** (understand; casual)\n- **get + something + done** (someone does it for you): *I need to **get my hair cut**. We **got the car fixed**.*\n- **have got** = have (British, casual): *I've got two brothers. Have you got a pen?*\n- In formal writing, a precise verb is often better: **received** your letter, **obtained** a licence, **reached** the office.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *She got married with him* → **She got married to him.** / **She married him.**\n- *I got angry on him* → **I got angry with him.**\n- *I reached to home* → **I got home.** / **I reached home.**\n- *I will get cut my hair* → **I'll get my hair cut.**\n- *I am getting fever* → **I've got a fever.** / **I have a fever.**",
      },
    ],
    sheet: {
      definitions: [{ term: "get + something + done", meaning: "Someone else does it for you: *get my hair cut*." }],
      points: ["get = receive / buy / obtain.", "get + describing word = become; get + place = arrive.", "I don't get it = I don't understand."],
      mistakes: ["married with", "angry on", "get cut my hair"],
      tip: "In formal writing, try a precise verb: received, reached.",
    },
    choose: [
      { name: "become", question: "*It's getting dark* means:", right: ["It's becoming dark.", "Yes."], wrong: [["It's receiving darkness.", "No."], ["It's arriving dark.", "No."], ["It was dark.", "No."]] },
      { name: "arrive", question: "Which is correct?", right: ["What time did you get home?", "Yes."], wrong: [["What time did you get to home?", "No *to* before home."], ["What time did you reach to home?", "No *to*."], ["What time you got home?", "Needs *did*."]] },
      { name: "done", question: "Someone will repair your bike for you. Which is correct?", right: ["I'm getting my bike repaired.", "Yes."], wrong: [["I'm getting repaired my bike.", "Order."], ["I'm getting my bike repair.", "*repaired*."], ["I'm repairing my bike by someone.", "No."]] },
    ],
    fixes: [
      { name: "married", question: "Correct it and type it: *She got married with a doctor.*", answers: ["She got married to a doctor.", "She married a doctor."], why: "*married to*." },
      { name: "angry", question: "Correct it and type it: *My father got angry on me.*", answers: ["My father got angry with me."], why: "*angry with*." },
    ],
    teach: {
      prompt: "Teach it: what jobs does the verb get do?",
      model: "Get can mean receive, buy or obtain: I got your message, can you get some milk? With a describing word it means become: get tired, get better, get married. With a place it means arrive: get home, get to work, with no to before home or there. I don't get it means I don't understand. Get my hair cut means someone else does it for you. In formal writing, a precise verb like received or reached is often better.",
    },
    exam: {
      sort: { question: "What does get mean here?", columns: ["receive / buy", "become", "arrive"], rows: [["I got a letter.", 0], ["She's getting tired.", 1], ["We got there at six.", 2], ["Can you get some bread?", 0]], why: "Many meanings." },
      tap: { question: "Tap the mistake.", text: "I'll call you when I [get to home].", why: "*get home*." },
      fix: { question: "Type the missing word: *I don't ___ it. Can you explain again?*", answers: ["get"], why: "*I don't get it* = I don't understand.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "get-meanings.p-receive",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*I got your email* means:",
      "options": [
        {
          "text": "I became your email.",
          "feedback": "No."
        },
        {
          "text": "I received your email.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I sent your email.",
          "feedback": "No."
        },
        {
          "text": "I arrived at your email.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "get-meanings.p-become",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*It's getting cold* means:",
      "options": [
        {
          "text": "It was cold.",
          "feedback": "No."
        },
        {
          "text": "It's buying cold.",
          "feedback": "No."
        },
        {
          "text": "It's becoming cold.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's receiving cold.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "get-meanings.p-arrive",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I'll call you when I get to home.",
          "feedback": "No *to*."
        },
        {
          "text": "I'll call you when I get home.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I'll call you when I reach to home.",
          "feedback": "No *to*."
        },
        {
          "text": "I'll call you when I got home.",
          "feedback": "*get*."
        }
      ]
    },
    {
      "id": "get-meanings.p-understand",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*I don't get it* means:",
      "options": [
        {
          "text": "I can't find it.",
          "feedback": "No."
        },
        {
          "text": "I don't understand.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I don't want it.",
          "feedback": "No."
        },
        {
          "text": "I didn't receive it.",
          "feedback": "Possible, but usually *understand*."
        }
      ]
    },
    {
      "id": "get-meanings.p-done",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A tailor will shorten your trousers. Which is correct?",
      "options": [
        {
          "text": "I'm getting shortened my trousers.",
          "feedback": "Order."
        },
        {
          "text": "I'm shortening my trousers by tailor.",
          "feedback": "No."
        },
        {
          "text": "I'm getting my trousers shortened.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I'm getting my trousers shorten.",
          "feedback": "*shortened*."
        }
      ]
    },
    {
      "id": "get-meanings.p-formal",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In a formal letter, *I got your letter* is better as:",
      "options": [
        {
          "text": "I became your letter.",
          "feedback": "No."
        },
        {
          "text": "I took your letter.",
          "feedback": "No."
        },
        {
          "text": "I gotted your letter.",
          "feedback": "No."
        },
        {
          "text": "I received your letter.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "get-meanings.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "What time did you [get to home]?",
      "explanation": "*get home*.",
      "form": "tap"
    },
    {
      "id": "get-meanings.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "She got married [with] an engineer.",
      "explanation": "*to*.",
      "form": "tap"
    },
    {
      "id": "get-meanings.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the mistake.",
      "text": "My father got angry [on] me.",
      "explanation": "*with*.",
      "form": "tap"
    },
    {
      "id": "get-meanings.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the get that means become.",
      "text": "It's [getting] late; let's go.",
      "explanation": "become.",
      "form": "tap"
    },
    {
      "id": "get-meanings.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the mistake.",
      "text": "I need to [get cut my hair].",
      "explanation": "*get my hair cut*.",
      "form": "tap"
    },
    {
      "id": "get-meanings.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the mistake.",
      "text": "I [am getting fever] since yesterday.",
      "explanation": "*I've had a fever*.",
      "form": "tap"
    },
    {
      "id": "get-meanings.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "What does get mean?",
      "columns": [
        "receive",
        "become"
      ],
      "rows": [
        {
          "label": "I got a parcel.",
          "answer": [
            0
          ]
        },
        {
          "label": "I got tired.",
          "answer": [
            1
          ]
        },
        {
          "label": "She got a prize.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Meanings.",
      "form": "table"
    },
    {
      "id": "get-meanings.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "What does get mean?",
      "columns": [
        "become",
        "arrive",
        "understand"
      ],
      "rows": [
        {
          "label": "get better",
          "answer": [
            0
          ]
        },
        {
          "label": "get to work",
          "answer": [
            1
          ]
        },
        {
          "label": "I don't get it.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Meanings.",
      "form": "table"
    },
    {
      "id": "get-meanings.p-sort-d",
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
          "label": "We got the car fixed.",
          "answer": [
            0
          ]
        },
        {
          "label": "We got fixed the car.",
          "answer": [
            1
          ]
        },
        {
          "label": "She got married to Ravi.",
          "answer": [
            0
          ]
        },
        {
          "label": "She got married with Ravi.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Patterns.",
      "form": "table"
    },
    {
      "id": "get-meanings.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the missing word: *I don't ___ it. Can you explain?*",
      "fields": [
        {
          "answers": [
            "get"
          ],
          "format": "text"
        }
      ],
      "explanation": "*get*.",
      "form": "fix"
    },
    {
      "id": "get-meanings.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "What time did you get home?"
      ],
      "explanation": "get = arrive.",
      "form": "fix"
    },
    {
      "id": "get-meanings.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *She got married with a doctor.*",
      "fields": [
        {
          "answers": [
            "She got married to a doctor.",
            "She married a doctor."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*married to*.",
      "form": "fix"
    },
    {
      "id": "get-meanings.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *My father got angry on me.*",
      "fields": [
        {
          "answers": [
            "My father got angry with me."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*angry with*.",
      "form": "fix"
    },
    {
      "id": "get-meanings.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "I need to get my phone repaired."
      ],
      "explanation": "get + something + done.",
      "form": "fix"
    },
    {
      "id": "get-meanings.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct it and type it: *I will get cut my hair tomorrow.*",
      "fields": [
        {
          "answers": [
            "I will get my hair cut tomorrow.",
            "I'll get my hair cut tomorrow.",
            "I'm getting my hair cut tomorrow."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*get my hair cut*.",
      "form": "fix"
    },
    {
      "id": "get-meanings.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two meanings of get, with examples. [2]",
      "modelAnswer": "Receive: I got your message.\nBecome: I'm getting tired.",
      "form": "short"
    },
    {
      "id": "get-meanings.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How do you use get with a place? [2]",
      "modelAnswer": "Get means arrive: get home, get to work.\nNo to before home or there.",
      "form": "short"
    },
    {
      "id": "get-meanings.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What does get my hair cut mean, and when is a verb other than get better? [3]",
      "modelAnswer": "Someone else cuts my hair for me.\nIn formal writing, a precise verb is often better.\nFor example, received, reached or obtained.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

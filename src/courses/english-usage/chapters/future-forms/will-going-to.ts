import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// General English, notes then a workshop (docs/english.md). Will / going to / present continuous for the future.

export const willGoingTo: Topic = {
  id: "will-going-to",
  ...usageLesson("will-going-to", {
    title: "Will or going to?",
    summary: "Talking about the future: will for decisions made now, offers, promises and opinions; going to for plans already made and predictions from evidence you can see; and the present continuous for fixed arrangements (I'm meeting her at six).",
    notes: [
      {
        heading: "will",
        text: "- **Decisions made now**, at the moment of speaking: The phone's ringing. I**'ll** get it! ✓\n- **Offers and promises**: I**'ll** help you. I**'ll** call you tonight. ✓\n- **Opinions about the future** (often with *I think, probably*): I think it **will** be a great match. ✓",
      },
      {
        heading: "going to",
        text: "- **Plans already decided**: I**'m going to** study medicine. (I decided before now) ✓\n- **Predictions from evidence** you can see now: Look at those clouds. It**'s going to** rain. ✓",
      },
      {
        heading: "Present continuous for arrangements",
        text: "For **fixed arrangements** with other people, with a time or place, the present continuous is most natural:\n- I**'m meeting** Ravi at six. We**'re flying** to Accra on Friday. ✓",
      },
      {
        heading: "Decided now or before?",
        tone: "example",
        text: "\"We've run out of milk.\" \"Oh, I**'ll** buy some.\" → deciding now → **will**.\n\"Why are you taking your bag?\" \"I**'m going to** buy some milk.\" → already planned → **going to**.\n*Look at that glass at the edge of the table! It**'s going to** fall.* → evidence now.",
      },
      { heading: "Common mistakes", tone: "mistake", text: "- Phone rings: *I'm going to answer it* → **I'll answer it**\n- *Look at the sky! It will rain* → **It's going to rain**\n- Already booked: *I will visit my aunt tomorrow* → **I'm going to visit** / **I'm visiting**\n- *I will to call you* → **I'll call you**" },
    ],
    sheet: {
      definitions: [
        { term: "will", meaning: "Decisions made now, offers, promises, opinions about the future." },
        { term: "going to", meaning: "Plans already made; predictions from evidence now." },
        { term: "present continuous", meaning: "Fixed arrangements: I'm meeting her at six." },
      ],
      points: ["Decided now: will. Decided before: going to.", "Evidence you can see: going to."],
      mistakes: ["I'm going to answer it (phone ringing)", "It will rain (black clouds)", "will to"],
      tip: "Ask: when was this decided? Now → will. Before → going to.",
    },
    choose: [
      { name: "now", question: "\"I can't open this jar.\" \"Give it to me. I ___ open it.\"", right: ["'ll", "Yes. An offer, decided now."], wrong: [["'m going to", "Not a plan made earlier."], ["open", "Needs a future form."], ["will to", "No *to*."]] },
      { name: "evidence", question: "Watch out! That ladder ___ fall!", right: ["is going to", "Yes. Evidence you can see now."], wrong: [["will", "With visible evidence, *going to* is used."], ["falls", "Not a future form here."], ["is falling to", "Wrong."]] },
    ],
    message: {
      prompt: "Here's a message. Tap every sentence with a **will / going to** mistake. There are 4.",
      segments: [
        err(1, "I've already booked my ticket: I will visit my cousins in Nairobi next month.", "Mistake: a plan made before: **I'm going to visit** (or *I'm visiting*).", true),
        ok("I think it will be the best trip ever.", "Correct: an opinion about the future."),
        err(2, "Look at all these bags; my suitcase will burst!", "Mistake: evidence now: **is going to burst**."),
        err(3, "Oh, you need help packing? OK, I'm going to come over after lunch.", "Mistake: an offer decided now: **I'll come over**.", true),
        ok("I'm meeting my cousins at the airport on the 3rd.", "Correct: a fixed arrangement."),
        err(4, "I promise I will to send you photos.", "Mistake: no *to*: **I'll send** you photos."),
      ],
      ideas: ["will visit (already booked) → going to visit", "will burst (evidence) → is going to burst", "I'm going to come (offer) → I'll come", "will to send → will send"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *Look at those clouds! It will rain.*", answers: ["Look at those clouds! It's going to rain.", "Look at those clouds! It is going to rain."], why: "Evidence now: *going to*." },
      { name: "fix2", question: "Correct the sentence and type it: *The doorbell's ringing. I'm going to get it.*", answers: ["The doorbell's ringing. I'll get it.", "The doorbell's ringing. I will get it."], why: "Decided now: *I'll*." },
    ],
    teach: {
      prompt: "Teach it: how do you choose between will and going to?",
      model: "Use will for decisions made at the moment of speaking, offers, promises and opinions about the future, as in 'I'll get it' or 'I think it will rain'. Use going to for plans you made before now and predictions based on evidence you can see, as in 'look at those clouds, it's going to rain'. For fixed arrangements with a time or place, the present continuous is natural: 'I'm meeting her at six'.",
    },
    exam: {
      sort: { question: "will or going to?", columns: ["will", "going to"], rows: [["\"I'm cold.\" \"I ___ close the window.\"", 0], ["She's bought paint: she ___ paint her room.", 1], ["I promise I ___ be careful.", 0], ["He's running too fast; he ___ fall.", 1]], why: "Now / promise: will. Plan / evidence: going to." },
      tap: { question: "Tap the extra word.", text: "I will [to] help you with that.", why: "*I'll help you*." },
      fix: { question: "Correct the sentence and type it: *I've decided: I will learn Spanish next year.* (a plan made before)", answers: ["I've decided: I'm going to learn Spanish next year.", "I've decided: I am going to learn Spanish next year."], why: "A plan made before: *going to*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "will-going-to.p-offer",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "\"I'm thirsty.\" \"I ___ get you some water.\"",
      "options": [
        {
          "text": "will to",
          "feedback": "No *to*."
        },
        {
          "text": "'ll",
          "correct": true,
          "feedback": "Yes. An offer, decided now."
        },
        {
          "text": "'m going to",
          "feedback": "Not planned before."
        },
        {
          "text": "get",
          "feedback": "Needs a future form."
        }
      ]
    },
    {
      "id": "will-going-to.p-plan",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "We've booked it: we ___ visit Egypt in May.",
      "options": [
        {
          "text": "are going to",
          "correct": true,
          "feedback": "Yes. A plan made before."
        },
        {
          "text": "will to",
          "feedback": "Wrong."
        },
        {
          "text": "will",
          "feedback": "Already planned: *going to*."
        },
        {
          "text": "visit",
          "feedback": "Needs a future form."
        }
      ]
    },
    {
      "id": "will-going-to.p-evidence",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Look at those clouds! It ___ rain.",
      "options": [
        {
          "text": "is going to",
          "correct": true,
          "feedback": "Yes. Evidence now."
        },
        {
          "text": "will",
          "feedback": "With visible evidence: *going to*."
        },
        {
          "text": "is raining to",
          "feedback": "Wrong."
        },
        {
          "text": "rains",
          "feedback": "Not future here."
        }
      ]
    },
    {
      "id": "will-going-to.p-promise",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "I promise I ___ tell anyone.",
      "options": [
        {
          "text": "will not to",
          "feedback": "No *to*."
        },
        {
          "text": "doesn't",
          "feedback": "Wrong person and tense."
        },
        {
          "text": "don't",
          "feedback": "Wrong tense."
        },
        {
          "text": "won't",
          "correct": true,
          "feedback": "Yes. A promise."
        }
      ]
    },
    {
      "id": "will-going-to.p-arrange",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "I ___ my grandmother at the station at five.",
      "options": [
        {
          "text": "meeting",
          "feedback": "Needs *am*."
        },
        {
          "text": "am meeting",
          "correct": true,
          "feedback": "Yes. A fixed arrangement."
        },
        {
          "text": "meet",
          "feedback": "Needs a future form."
        },
        {
          "text": "will to meet",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "will-going-to.p-which",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "\"The doorbell!\" \"I'm going to answer it.\"",
          "feedback": "Not planned before: *I'll*."
        },
        {
          "text": "\"The doorbell!\" \"I'll answer it.\"",
          "correct": true,
          "feedback": "Yes. Decided now."
        },
        {
          "text": "\"The doorbell!\" \"I will to answer it.\"",
          "feedback": "No *to*."
        },
        {
          "text": "\"The doorbell!\" \"I answer it.\"",
          "feedback": "Needs *will*."
        }
      ]
    },
    {
      "id": "will-going-to.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the extra word.",
      "text": "I will [to] help you.",
      "explanation": "*I'll help you*.",
      "form": "tap"
    },
    {
      "id": "will-going-to.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "Look out! You [will] fall! (you're slipping)",
      "explanation": "Evidence: *are going to*.",
      "form": "tap"
    },
    {
      "id": "will-going-to.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong words.",
      "text": "\"I've no pen.\" \"I [am going to] lend you one.\"",
      "explanation": "Decided now: *I'll*.",
      "form": "tap"
    },
    {
      "id": "will-going-to.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "I've decided: I [will] study law. (already planned)",
      "explanation": "*am going to*.",
      "form": "tap"
    },
    {
      "id": "will-going-to.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "The sky is black; there [will] be a storm.",
      "explanation": "Evidence: *is going to*.",
      "form": "tap"
    },
    {
      "id": "will-going-to.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "We [will] fly to Accra on Friday; the tickets are booked.",
      "explanation": "Arrangement: *are flying* / *are going to fly*.",
      "form": "tap"
    },
    {
      "id": "will-going-to.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "will or going to?",
      "columns": [
        "will",
        "going to"
      ],
      "rows": [
        {
          "label": "An offer made now",
          "answer": [
            0
          ]
        },
        {
          "label": "A plan made last week",
          "answer": [
            1
          ]
        },
        {
          "label": "A promise",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Now / promise: will. Plan: going to.",
      "form": "table"
    },
    {
      "id": "will-going-to.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "will or going to?",
      "columns": [
        "will",
        "going to"
      ],
      "rows": [
        {
          "label": "Prediction from black clouds",
          "answer": [
            1
          ]
        },
        {
          "label": "Opinion: *I think…*",
          "answer": [
            0
          ]
        },
        {
          "label": "Decision while ordering food",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Evidence: going to.",
      "form": "table"
    },
    {
      "id": "will-going-to.p-sort-d",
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
          "label": "I'll carry that for you.",
          "answer": [
            0
          ]
        },
        {
          "label": "Look! That car is going to crash!",
          "answer": [
            0
          ]
        },
        {
          "label": "I'm going to answer the phone (it's ringing now).",
          "answer": [
            1
          ]
        },
        {
          "label": "I will to visit you.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Decided now: will; no *to*.",
      "form": "table"
    },
    {
      "id": "will-going-to.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *I will to call you later.*",
      "fields": [
        {
          "answers": [
            "I will call you later."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No *to*.",
      "form": "fix"
    },
    {
      "id": "will-going-to.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *Look at that sky! It will snow.*",
      "fields": [
        {
          "answers": [
            "Look at that sky! It is going to snow."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Evidence.",
      "form": "fix"
    },
    {
      "id": "will-going-to.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *\"It's cold.\" \"I'm going to close the window.\"* (decided now)",
      "fields": [
        {
          "answers": [
            "\"It's cold.\" \"I'll close the window.\""
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Decided now.",
      "form": "fix"
    },
    {
      "id": "will-going-to.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *I've decided: I will learn to drive this summer.*",
      "fields": [
        {
          "answers": [
            "I've decided: I am going to learn to drive this summer."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "A plan.",
      "form": "fix"
    },
    {
      "id": "will-going-to.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *She's carrying too many plates; she will drop them!*",
      "fields": [
        {
          "answers": [
            "She's carrying too many plates; she is going to drop them!"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Evidence.",
      "form": "fix"
    },
    {
      "id": "will-going-to.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *I will meet Sara at six; we arranged it yesterday.*",
      "fields": [
        {
          "answers": [
            "I am meeting Sara at six; we arranged it yesterday."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Arrangement.",
      "form": "fix"
    },
    {
      "id": "will-going-to.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "When do we use *will* and when *going to*? [2]",
      "modelAnswer": "Will is for decisions made now, offers and promises.\nGoing to is for plans already made and predictions from evidence.",
      "form": "short"
    },
    {
      "id": "will-going-to.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why do we say *It's going to rain* when we see black clouds? [2]",
      "modelAnswer": "We are predicting from evidence we can see now.\nPredictions based on present evidence use going to.",
      "form": "short"
    },
    {
      "id": "will-going-to.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain why *I'm meeting Ravi at six* is natural for the future. [3]",
      "modelAnswer": "It is a fixed arrangement with another person.\nThe time is already agreed.\nFor fixed arrangements, the present continuous is the most natural future form.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

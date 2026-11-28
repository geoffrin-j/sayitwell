import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 21 (Linking and structure), gap check 5. Future continuous and future perfect.

export const futureInProgress: Topic = {
  id: "future-in-progress",
  ...usageLesson("future-in-progress", {
    title: "I'll be working, I'll have finished: the future in more detail",
    summary: "Two future forms that make plans and deadlines precise: the future continuous, will be + -ing, for something in progress at a future time (This time tomorrow, I'll be flying to Dubai; Don't call at 8, I'll be driving) and for polite questions about plans (Will you be using the car tonight?); and the future perfect, will have + past participle, for something finished before a future time (By Friday, I'll have finished the report; By June, we'll have lived here for ten years), with by and by the time, and slips like By Friday I will finish (when you mean before), I will be finish and I will have finish.",
    workshop: "Choose the right future form, fix the slips, then put a deadline sentence in order.",
    notes: [
      {
        heading: "Will be + -ing: in progress then",
        text: "Something that will be **happening at a particular future time**:\n- **This time tomorrow, I'll be flying to Dubai.**\n- **Don't call at 8. I'll be driving.**\n- **At 10 am, we'll be having the team meeting.**",
      },
      {
        heading: "Polite questions about plans",
        text: "**Will you be…?** asks about someone's plans politely, without asking them to do anything:\n- **Will you be using the car tonight?** (softer than *Can I take the car?*)\n- **Will you be joining us for lunch?**",
      },
      {
        heading: "Will have + past participle: finished before then",
        text: "Something **finished before a future time**, often with **by**:\n- **By Friday, I'll have finished the report.**\n- **By the time you arrive, we'll have eaten.**\n- **By June, we'll have lived here for ten years.**",
      },
      {
        heading: "Why it's useful at work",
        text: "Deadlines and handovers become precise:\n- *I'll finish the report by Friday.* (a promise)\n- **By Friday, I'll have finished the first draft, and I'll be working on the charts next week.** (exactly where you'll be)",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *I will be finish* → **I'll have finished** / **I'll finish**\n- *I will have finish* → **I'll have finished**\n- *By the time you will arrive* → **By the time you arrive** (no *will* after *by the time*)\n- *Don't call at 8, I will drive* → **I'll be driving**\n- *Will you use the car tonight?* (can sound like a demand) → **Will you be using the car tonight?**",
      },
    ],
    sheet: {
      definitions: [
        { term: "future continuous", meaning: "will be + -ing: in progress at a future time." },
        { term: "future perfect", meaning: "will have + past participle: finished before a future time." },
      ],
      points: ["I'll be driving at 8 (in progress then).", "By Friday, I'll have finished (done before then).", "Will you be using…? = a polite plan question."],
      mistakes: ["I will be finish", "I will have finish", "by the time you will arrive"],
      tip: "*by* + time → often *will have done*.",
    },
    choose: [
      { name: "progress", question: "Your friend wants to call at 8. You'll be in the car then. Say:", right: ["Don't call at 8. I'll be driving.", "Yes."], wrong: [["Don't call at 8. I'll drive.", "In progress then: *I'll be driving*."], ["Don't call at 8. I'm drive.", "No."], ["Don't call at 8. I'll have driven.", "That means finished."]] },
      { name: "perfect", question: "Which is correct?", right: ["By Friday, I'll have finished the report.", "Yes."], wrong: [["By Friday, I'll be finish the report.", "No."], ["By Friday, I'll have finish the report.", "*finished*."], ["By Friday, I finished the report.", "That's past."]] },
      { name: "polite", question: "Politest way to ask if you can use the car tonight?", right: ["Will you be using the car tonight?", "Yes: a soft question about plans."], wrong: [["Will you use the car tonight?", "Can sound like a demand."], ["Give me the car tonight.", "Too direct."], ["You using car?", "Too casual."]] },
    ],
    fixes: [
      { name: "finished", question: "Correct it and type it: *By Monday, I will have finish the slides.*", answers: ["By Monday, I will have finished the slides.", "By Monday, I'll have finished the slides."], why: "*have finished*." },
    ],
    orders: [
      { name: "time", question: "Put the words in order.", answers: ["By the time you arrive, we'll have eaten."], why: "No *will* after *by the time*." },
    ],
    teach: {
      prompt: "Teach it: when do you use will be doing and will have done?",
      model: "Use will be plus -ing for something in progress at a future time: This time tomorrow, I'll be flying to Dubai; don't call at 8, I'll be driving. Will you be using the car tonight? is also a polite way to ask about someone's plans. Use will have plus the past participle for something finished before a future time, often with by: By Friday, I'll have finished the report. After by the time, use the present: by the time you arrive, not by the time you will arrive.",
    },
    exam: {
      sort: { question: "In progress then, or finished by then?", columns: ["in progress (will be -ing)", "finished (will have done)"], rows: [["At 8, I'll be driving.", 0], ["By Friday, I'll have sent it.", 1], ["This time tomorrow, we'll be flying.", 0], ["By June, we'll have moved.", 1]], why: "Two future forms." },
      tap: { question: "Tap the mistake.", text: "By the time you [will arrive], we'll have eaten.", why: "*you arrive*." },
      fix: { question: "Type the missing word: *By Friday, I'll ___ finished.*", answers: ["have"], why: "*I'll have finished*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "future-in-progress.p-progress",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Don't call at 8; you'll be in the car then. Say:",
      "options": [
        {
          "text": "I'll be driving.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I drive.",
          "feedback": "No."
        },
        {
          "text": "I'll have driven.",
          "feedback": "Finished."
        },
        {
          "text": "I'll drive.",
          "feedback": "In progress: *be driving*."
        }
      ]
    },
    {
      "id": "future-in-progress.p-perfect",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "By Friday, I finished.",
          "feedback": "Past."
        },
        {
          "text": "By Friday, I'll have finish the report.",
          "feedback": "*finished*."
        },
        {
          "text": "By Friday, I'll be finish the report.",
          "feedback": "No."
        },
        {
          "text": "By Friday, I'll have finished the report.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "future-in-progress.p-polite",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Politest question about the car?",
      "options": [
        {
          "text": "Give me the car.",
          "feedback": "Too direct."
        },
        {
          "text": "Car tonight?",
          "feedback": "Too short."
        },
        {
          "text": "Will you be using the car tonight?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Will you use the car tonight?",
          "feedback": "Can sound like a demand."
        }
      ]
    },
    {
      "id": "future-in-progress.p-bythetime",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "By the time you arrived, we'll eat.",
          "feedback": "No."
        },
        {
          "text": "By the time you arrive, we'll have eaten.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "By the time you arrive, we eat.",
          "feedback": "No."
        },
        {
          "text": "By the time you will arrive, we'll have eaten.",
          "feedback": "No *will* after *by the time*."
        }
      ]
    },
    {
      "id": "future-in-progress.p-meaning",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*This time tomorrow, I'll be flying* means:",
      "options": [
        {
          "text": "I'll have landed.",
          "feedback": "No."
        },
        {
          "text": "I'll be in the middle of a flight then.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I'll book a flight.",
          "feedback": "No."
        },
        {
          "text": "I flew yesterday.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "future-in-progress.p-by",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which word often goes with the future perfect?",
      "options": [
        {
          "text": "yesterday",
          "feedback": "Past."
        },
        {
          "text": "ago",
          "feedback": "Past."
        },
        {
          "text": "by (by Friday)",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "since",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "future-in-progress.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "Don't call at 8. I [will drive] then.",
      "explanation": "*will be driving*.",
      "form": "tap"
    },
    {
      "id": "future-in-progress.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "By Monday, I will have [finish] the slides.",
      "explanation": "*finished*.",
      "form": "tap"
    },
    {
      "id": "future-in-progress.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the mistake.",
      "text": "By the time you [will arrive], dinner will be ready.",
      "explanation": "*arrive*.",
      "form": "tap"
    },
    {
      "id": "future-in-progress.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the polite plan question.",
      "text": "[Will you be joining us for lunch?]",
      "explanation": "Polite.",
      "form": "tap"
    },
    {
      "id": "future-in-progress.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the future perfect.",
      "text": "[By June, we'll have lived here for ten years.]",
      "explanation": "Finished by then.",
      "form": "tap"
    },
    {
      "id": "future-in-progress.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the future continuous.",
      "text": "[At 10, we'll be having the team meeting.]",
      "explanation": "In progress then.",
      "form": "tap"
    },
    {
      "id": "future-in-progress.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "In progress or finished by then?",
      "columns": [
        "in progress",
        "finished by then"
      ],
      "rows": [
        {
          "label": "I'll be driving at 8.",
          "answer": [
            0
          ]
        },
        {
          "label": "By Friday, I'll have sent it.",
          "answer": [
            1
          ]
        },
        {
          "label": "This time tomorrow, we'll be flying.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Two forms.",
      "form": "table"
    },
    {
      "id": "future-in-progress.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Correct or wrong?",
      "columns": [
        "correct",
        "wrong"
      ],
      "rows": [
        {
          "label": "I'll have finished.",
          "answer": [
            0
          ]
        },
        {
          "label": "I'll be finish.",
          "answer": [
            1
          ]
        },
        {
          "label": "I'll be working.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Forms.",
      "form": "table"
    },
    {
      "id": "future-in-progress.p-sort-d",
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
          "label": "By the time you arrive…",
          "answer": [
            0
          ]
        },
        {
          "label": "By the time you will arrive…",
          "answer": [
            1
          ]
        },
        {
          "label": "Will you be using the printer?",
          "answer": [
            0
          ]
        },
        {
          "label": "I will have finish by noon.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Forms.",
      "form": "table"
    },
    {
      "id": "future-in-progress.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the missing word: *By Friday, I'll ___ finished.*",
      "fields": [
        {
          "answers": [
            "have"
          ],
          "format": "text"
        }
      ],
      "explanation": "*have*.",
      "form": "fix"
    },
    {
      "id": "future-in-progress.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I'll be driving at eight."
      ],
      "explanation": "In progress.",
      "form": "fix"
    },
    {
      "id": "future-in-progress.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *By Monday, I will have finish the slides.*",
      "fields": [
        {
          "answers": [
            "By Monday, I will have finished the slides.",
            "By Monday, I'll have finished the slides."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*finished*.",
      "form": "fix"
    },
    {
      "id": "future-in-progress.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *Don't call at 8, I will drive.*",
      "fields": [
        {
          "answers": [
            "Don't call at 8, I'll be driving.",
            "Don't call at 8. I'll be driving.",
            "Don't call at 8, I will be driving."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*be driving*.",
      "form": "fix"
    },
    {
      "id": "future-in-progress.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "By the time you arrive, we'll have eaten."
      ],
      "explanation": "Finished before.",
      "form": "fix"
    },
    {
      "id": "future-in-progress.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it a polite plan question and type it: *Will you use the car tonight?*",
      "fields": [
        {
          "answers": [
            "Will you be using the car tonight?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*be using*.",
      "form": "fix"
    },
    {
      "id": "future-in-progress.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What does I'll be working mean, compared with I'll work? [2]",
      "modelAnswer": "I'll be working: in the middle of work at a future time.\nI'll work: a plan, promise or decision.",
      "form": "short"
    },
    {
      "id": "future-in-progress.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Make a future perfect sentence with by and explain it. [2]",
      "modelAnswer": "By Friday, I'll have finished the report.\nThe report will be done before Friday.",
      "form": "short"
    },
    {
      "id": "future-in-progress.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Correct these: I will be finish. By the time you will come. I will have finish. [3]",
      "modelAnswer": "I'll have finished, or I'll finish.\nBy the time you come.\nI'll have finished.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

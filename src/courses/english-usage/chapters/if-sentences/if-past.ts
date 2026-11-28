import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 21 (Linking and structure). If about the past: If I had known, I would have come.

export const ifPast: Topic = {
  id: "if-past",
  ...usageLesson("if-past", {
    title: "If I had known, I would have come: if about the past",
    summary: "Talking about a past that didn't happen: If + had + past participle, then would have + past participle (If I had left earlier, I would have caught the train); short forms (I'd known, I'd have come); regrets with I wish I had…; and slips like If I would have known, If I knew earlier, I would come (for the past), would of and the wrong past participle (would have went).",
    notes: [
      {
        heading: "A past that didn't happen",
        text: "**If** + **had** + past participle, **would have** + past participle:\n- **If** I **had left** earlier, I **would have caught** the train. (I didn't leave early, so I missed it.)\n- **If** you **had told** me, I **would have helped**. (You didn't tell me.)\nThis is how people talk about mistakes, regrets and lucky escapes.",
      },
      {
        heading: "Short forms in speech",
        text: "- If I**'d** known… (= I had known)\n- …I**'d have** come. (= I would have come; said *I'd've* in fast speech)\n- If we**'d** taken the bus, we **wouldn't have** been late.",
      },
      {
        heading: "Past participles to know",
        text: "Many are the -ed form (called, waited, missed). Common irregular ones:\n- go → **gone**, come → **come**, see → **seen**, take → **taken**\n- know → **known**, tell → **told**, do → **done**, get → **got**\n- give → **given**, write → **written**, eat → **eaten**, be → **been**",
      },
      {
        heading: "Regrets: I wish I had…",
        tone: "tip",
        text: "**I wish I had** + past participle = I'm sorry I didn't:\n- **I wish I had studied** harder. / **I wish I hadn't said** that.\nSay **would have**, never *would of* (they sound the same; see Unit 13).",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *If I would have known, I would have come.* → **If I had known, I would have come.**\n- *If I knew earlier, I would come.* (about yesterday) → **If I had known earlier, I would have come.**\n- *I would have went.* → **I would have gone.**\n- *I would of helped you.* → **I would have helped you.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "If + had + past participle", meaning: "If I had left earlier, …" },
        { term: "would have + past participle", meaning: "…I would have caught the train." },
        { term: "I wish I had…", meaning: "A regret about the past." },
        { term: "gone, seen, taken, known, done", meaning: "Common past participles." },
      ],
      points: ["No would right after if.", "would have + gone, not went.", "would have, never would of."],
      mistakes: ["If I would have known", "If I knew earlier, I would come (past)", "would have went", "would of"],
      tip: "Think of one thing yesterday that could have gone differently: If I had…, I would have…",
    },
    choose: [
      { name: "known", question: "You didn't know about the party. Which is correct?", right: ["If I had known, I would have come.", "Yes."], wrong: [["If I would have known, I would have come.", "No *would* after *if*."], ["If I knew, I would come.", "That's about now, not the past."], ["If I had known, I will come.", "Mixed patterns."]] },
      { name: "gone", question: "Which is correct?", right: ["We would have gone to the beach.", "Yes: *gone*."], wrong: [["We would have went to the beach.", "Past participle: *gone*."], ["We would of gone to the beach.", "*would have*."], ["We would have go to the beach.", "*gone*."]] },
      { name: "wish", question: "You didn't study and you failed. Best regret?", right: ["I wish I had studied harder.", "Yes."], wrong: [["I wish I studied harder yesterday.", "For the past: *had studied*."], ["I wish I would study harder before.", "Not correct."], ["I wish I have studied harder.", "*had studied*."]] },
    ],
    speak: {
      prompt: "Listen, then say each line. Then say one If I had…, I would have… about your own week.",
      lines: ["If I'd left earlier, I would have caught the train.", "If you'd told me, I would have helped.", "We wouldn't have been late if we'd taken the bus.", "I wish I had studied harder.", "I wish I hadn't said that."],
    },
    orders: [
      { name: "ord1", question: "Put the words in order.", answers: ["I would have called you."], why: "*would have* + past participle." },
      { name: "ord2", question: "Put the words in order.", answers: ["I wish I had listened."], why: "A regret: *I wish I had…*" },
    ],
    message: {
      prompt: "A message after missing a flight. Tap every sentence with a **mistake**. There are 4.",
      segments: [
        ok("I missed my flight to Delhi this morning.", "Correct.", true),
        err(1, "If I would have left at five, I would have reached on time.", "**If I had left at five, …**"),
        err(2, "If the taxi came on time, I would have made it.", "**If the taxi had come on time, …**"),
        err(3, "I would of called you, but my phone was dead.", "**I would have called you…**"),
        err(4, "I wish I had went the night before.", "**I wish I had gone the night before.**"),
      ],
      ideas: ["If I would have left → If I had left", "If the taxi came → had come", "would of → would have", "had went → had gone"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *If I would have known, I would have helped.*", answers: ["If I had known, I would have helped.", "If I'd known, I would have helped.", "If I'd known, I'd have helped."], why: "*If I had known…*" },
      { name: "fix2", question: "Correct the sentence and type it: *She would have went home.*", answers: ["She would have gone home."], why: "*gone*." },
    ],
    teach: {
      prompt: "Teach it: how do you talk about a past that didn't happen?",
      model: "Use if plus had plus the past participle, then would have plus the past participle: If I had left earlier, I would have caught the train. It's about something that didn't happen, often a mistake or a regret. Never put would straight after if. Use the past participle after have: would have gone, not would have went, and say would have, never would of. For regrets, say I wish I had studied harder.",
    },
    exam: {
      sort: { question: "Past simple or past participle?", columns: ["past simple", "past participle"], rows: [["went", 0], ["gone", 1], ["saw", 0], ["seen", 1]], why: "would have + past participle: gone, seen." },
      tap: { question: "Tap the wrong word.", text: "If you had asked, I would [of] helped.", why: "*would have*." },
      fix: { question: "Correct the sentence and type it: *If I knew yesterday, I would come.* (about the past)", answers: ["If I had known yesterday, I would have come.", "If I'd known yesterday, I would have come.", "If I'd known yesterday, I'd have come."], why: "Past: *had known… would have come*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "if-past.p-known",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*If I had ___, I would have come.*",
      "options": [
        {
          "text": "knew",
          "feedback": "Past simple; needs *known*."
        },
        {
          "text": "knowed",
          "feedback": "Not a word."
        },
        {
          "text": "know",
          "feedback": "Needs *known*."
        },
        {
          "text": "known",
          "correct": true,
          "feedback": "Yes: past participle."
        }
      ]
    },
    {
      "id": "if-past.p-would",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "If you asked, I would have helped.",
          "feedback": "Past: *had asked*."
        },
        {
          "text": "If you would have asked, I would have helped.",
          "feedback": "No *would* after *if*."
        },
        {
          "text": "If you had asked, I will have helped.",
          "feedback": "*would have*."
        },
        {
          "text": "If you had asked, I would have helped.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "if-past.p-gone",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "We would have went by train.",
          "feedback": "*gone*."
        },
        {
          "text": "We would have gone by train.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "We would have go by train.",
          "feedback": "*gone*."
        },
        {
          "text": "We would of gone by train.",
          "feedback": "*would have*."
        }
      ]
    },
    {
      "id": "if-past.p-wish",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A regret about yesterday. Which is correct?",
      "options": [
        {
          "text": "I wish I would take an umbrella.",
          "feedback": "Not about the past."
        },
        {
          "text": "I wish I had taken an umbrella.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I wish I took an umbrella yesterday.",
          "feedback": "*had taken*."
        },
        {
          "text": "I wish I have taken an umbrella.",
          "feedback": "*had taken*."
        }
      ]
    },
    {
      "id": "if-past.p-meaning",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*If we had left earlier, we would have caught the bus.* What happened?",
      "options": [
        {
          "text": "We left late and missed the bus.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "We left early and caught the bus.",
          "feedback": "Opposite."
        },
        {
          "text": "We always leave late.",
          "feedback": "No."
        },
        {
          "text": "We will leave early tomorrow.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "if-past.p-short",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*I'd have come* means:",
      "options": [
        {
          "text": "I did come",
          "feedback": "No."
        },
        {
          "text": "I had come",
          "feedback": "No."
        },
        {
          "text": "I would have come",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I have come",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "if-past.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "I would [of] called you.",
      "explanation": "*have*.",
      "form": "tap"
    },
    {
      "id": "if-past.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "She would have [went] home.",
      "explanation": "*gone*.",
      "form": "tap"
    },
    {
      "id": "if-past.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the extra word.",
      "text": "If I [would] have known, I'd have come.",
      "explanation": "*If I had known…*",
      "form": "tap"
    },
    {
      "id": "if-past.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "If you had told me, I [will] have helped.",
      "explanation": "*would have helped*.",
      "form": "tap"
    },
    {
      "id": "if-past.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "I wish I [studied] harder last year.",
      "explanation": "*had studied*.",
      "form": "tap"
    },
    {
      "id": "if-past.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "If the taxi [came] on time, we wouldn't have missed the flight.",
      "explanation": "*had come*.",
      "form": "tap"
    },
    {
      "id": "if-past.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Past simple or past participle?",
      "columns": [
        "past simple",
        "past participle"
      ],
      "rows": [
        {
          "label": "went",
          "answer": [
            0
          ]
        },
        {
          "label": "gone",
          "answer": [
            1
          ]
        },
        {
          "label": "took",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "would have + past participle.",
      "form": "table"
    },
    {
      "id": "if-past.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Past participle of…",
      "columns": [
        "known",
        "seen",
        "written"
      ],
      "rows": [
        {
          "label": "know",
          "answer": [
            0
          ]
        },
        {
          "label": "see",
          "answer": [
            1
          ]
        },
        {
          "label": "write",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Common past participles.",
      "form": "table"
    },
    {
      "id": "if-past.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Correct or wrong?",
      "columns": [
        "Correct",
        "Wrong"
      ],
      "rows": [
        {
          "label": "If I had known, I'd have come.",
          "answer": [
            0
          ]
        },
        {
          "label": "If I would have known, I'd have come.",
          "answer": [
            1
          ]
        },
        {
          "label": "I would have gone.",
          "answer": [
            0
          ]
        },
        {
          "label": "I would of gone.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "had + participle; would have.",
      "form": "table"
    },
    {
      "id": "if-past.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *I would of come.*",
      "fields": [
        {
          "answers": [
            "I would have come.",
            "I'd have come."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*would have*.",
      "form": "fix"
    },
    {
      "id": "if-past.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I would have helped you."
      ],
      "explanation": "*would have* + past participle.",
      "form": "fix"
    },
    {
      "id": "if-past.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *If I would have known, I would have helped.*",
      "fields": [
        {
          "answers": [
            "If I had known, I would have helped.",
            "If I'd known, I would have helped.",
            "If I'd known, I'd have helped."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*If I had known…*",
      "form": "fix"
    },
    {
      "id": "if-past.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *We would have went to the party.*",
      "fields": [
        {
          "answers": [
            "We would have gone to the party.",
            "We'd have gone to the party."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*gone*.",
      "form": "fix"
    },
    {
      "id": "if-past.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "If I had known, I would have come."
      ],
      "explanation": "*had known… would have come*.",
      "form": "fix"
    },
    {
      "id": "if-past.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Write a regret with *I wish I had* and type it: (you didn't save money)",
      "fields": [
        {
          "answers": [
            "I wish I had saved money.",
            "I wish I had saved some money.",
            "I wish I'd saved money.",
            "I wish I'd saved some money.",
            "I wish I had saved more money."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*I wish I had saved…*",
      "form": "fix"
    },
    {
      "id": "if-past.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Write a sentence about a past that didn't happen, using *If I had…*. [2]",
      "modelAnswer": "If plus had plus the past participle: If I had left earlier,\nthen would have plus the past participle: I would have caught the train.",
      "form": "short"
    },
    {
      "id": "if-past.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is *would of* wrong? [2]",
      "modelAnswer": "It sounds like would have in fast speech, but it isn't a correct form.\nAlways write would have.",
      "form": "short"
    },
    {
      "id": "if-past.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Correct three: *If I would have known*, *would have went*, *I wish I studied* (about last year). [3]",
      "modelAnswer": "If I would have known becomes If I had known.\nWould have went becomes would have gone.\nI wish I studied becomes I wish I had studied.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

import type { HighlightSegment, Topic } from "../../schema";

// General English, notes then a workshop (docs/english.md). Will / shall / would.

const MESSAGE: HighlightSegment[] = [
  { para: true, kind: "other", text: "I'll meet you at the station at six.", note: "Correct: *will* for a promise or arrangement made now." },
  { idea: 1, kind: "idea", text: "I will carry your bags for you?", note: "Mistake: an offer as a question uses **Shall I**: *Shall I carry your bags?*" },
  { idea: 2, kind: "idea", text: "If the train will be late, text me.", note: "Mistake: after *if* (about the future), use the present: **If the train is late**." },
  { kind: "other", text: "Shall we get something to eat first?", note: "Correct: *Shall we…?* for a suggestion." },
  { para: true, idea: 3, kind: "idea", text: "I would like that you choose the restaurant.", note: "Mistake: **I'd like you to choose** (would like + person + *to*)." },
  { kind: "other", text: "Would you mind booking a table?", note: "Correct: *Would you mind…?* is a polite request." },
  { idea: 4, kind: "idea", text: "Ravi said he will come too, but he didn't reply.", note: "Mistake: reported *will* becomes **would**: *Ravi said he would come*." },
];

export const willShallWould: Topic = {
  id: "will-shall-would",
  title: "Will, shall and would",
  summary: "Using will for predictions, promises, decisions and requests; shall for offers and suggestions with I and we; and would for polite requests, wishes (would like), imagined situations and reported speech, plus the if-clause rule.",
  minutes: 12,
  screens: [
    {
      type: "notes",
      sections: [
        {
          heading: "Will",
          text: "- **Predictions:** It **will** be cold tomorrow. ✓\n- **Decisions made now:** I'm thirsty. I**'ll** get some water. ✓\n- **Promises:** I**'ll** call you tonight. ✓\n- **Requests:** **Will** you help me? ✓\n- After *if*, *when*, *before*, *as soon as* about the future, use the **present**: **If it rains**, we'll stay in. ✓ (✗ *If it will rain*)",
        },
        {
          heading: "Shall",
          text: "In modern English, **shall** is used mainly in questions with **I** and **we**:\n- **Offers:** **Shall I** open the window? ✓\n- **Suggestions:** **Shall we** start? ✓\n- **Asking for advice:** What **shall I** wear? ✓\nIt also appears in formal rules: *Visitors **shall** sign in at reception.*\n✗ *Shall you come?* To ask about someone's plans, use **Will you…?**",
        },
        {
          heading: "Would",
          text: "- **Polite requests:** **Would** you pass the salt? ✓ / **Would** you mind waiting? ✓\n- **Wanting, politely:** I**'d like** a coffee. I**'d like you to** meet Sara. ✓ (✗ *I would like that you…*)\n- **Imagined situations:** If I won, I **would** travel. ✓\n- **Reported speech:** \"I **will** come.\" → He said he **would** come. ✓",
        },
        {
          heading: "Offer or prediction?",
          tone: "example",
          text: "- \"That bag looks heavy.\" \"**Shall I** carry it?\" → an offer (question with I).\n- \"**I'll** carry it.\" → an offer as a statement: *will*.\n- \"It **will** rain later.\" → a prediction: *will*.\n- \"**Will** you carry it?\" → asking someone else: *will*.",
        },
        {
          heading: "Memory trick",
          tone: "tip",
          text: "- **Shall** is almost always **Shall I…?** or **Shall we…?**\n- After **if** about the future, **no will**.",
        },
        {
          heading: "Common mistakes",
          tone: "mistake",
          text: "- *I will open the window?* (offer) → **Shall I open the window?**\n- *If I will see him* → **If I see him**\n- *I would like that you come* → **I'd like you to come**\n- *He said he will come* (reported) → **He said he would come**",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "will", meaning: "Predictions, decisions made now, promises, requests (Will you…?)." },
        { term: "shall", meaning: "Offers and suggestions with I / we: Shall I…? Shall we…?" },
        { term: "would", meaning: "Polite requests, would like, imagined situations, reported will." },
      ],
      points: ["No *will* after *if / when* about the future.", "I'd like you to… (not *that you*).", "Reported *will* → *would*."],
      mistakes: ["I will open the window? (offer)", "If it will rain", "I would like that you come", "He said he will come"],
      examTips: ["Offering or suggesting with I or we? Start with *Shall*."],
    },
    {
      type: "part",
      title: "Workshop",
      intro: "Choose, find the mistakes in a real message, then fix sentences yourself.",
    },
    {
      type: "try",
      label: "Choose",
      question: {
        kind: "mcq",
        id: "will-shall-would.w-offer",
        question: "\"It's dark in here.\" \"___ I turn on the light?\"",
        options: [
          { text: "Shall", correct: true, feedback: "Yes. An offer with *I*: *Shall I…?*" },
          { text: "Will", feedback: "*Will I…?* asks about the future, not an offer." },
          { text: "Would", feedback: "*Would I…?* doesn't make an offer." },
          { text: "Do", feedback: "*Do I turn on…?* asks about a habit." },
        ],
      },
    },
    {
      type: "try",
      label: "Choose",
      question: {
        kind: "mcq",
        id: "will-shall-would.w-if",
        question: "Which sentence is correct?",
        options: [
          { text: "When she arrives, I'll call you.", correct: true, feedback: "Yes. Present after *when* about the future." },
          { text: "When she will arrive, I'll call you.", feedback: "No *will* after *when* about the future." },
          { text: "When she arrives, I call you.", feedback: "The main clause needs *will*: *I'll call*." },
          { text: "When she would arrive, I'll call you.", feedback: "*Would* doesn't fit here." },
        ],
      },
    },
    {
      type: "highlight",
      id: "will-shall-would.highlight",
      mode: "errors",
      prompt: "Here's a message. Tap every sentence with a **will / shall / would** mistake. There are 4.",
      segments: MESSAGE,
      ideas: ["I will carry…? → Shall I carry…?", "If the train will be → If the train is", "would like that you → would like you to", "said he will → said he would"],
    },
    {
      type: "try",
      label: "Fix it",
      question: {
        kind: "typed",
        id: "will-shall-would.w-fix1",
        question: "Correct the sentence and type it: *I would like that you stay for dinner.*",
        fields: [{ answers: ["I would like you to stay for dinner.", "I'd like you to stay for dinner."], format: "sentence" }],
        explanation: "*would like* + person + *to* + verb.",
      },
    },
    {
      type: "try",
      label: "Fix it",
      question: {
        kind: "typed",
        id: "will-shall-would.w-fix2",
        question: "Correct the sentence and type it: *If you will need help, call me.*",
        fields: [{ answers: ["If you need help, call me."], format: "sentence" }],
        explanation: "No *will* after *if* about the future.",
      },
    },
    {
      type: "explain-it",
      id: "will-shall-would.teach",
      prompt: "Teach it: when do you use will, shall and would?",
      modelAnswer:
        "Use will for predictions, decisions made at the moment of speaking, promises and requests like 'Will you help me?', but not straight after if or when: say 'If it rains', not 'If it will rain'. Use shall mainly in questions with I or we, to offer or suggest: 'Shall I open the window?', 'Shall we go?'. Use would for polite requests, 'would like', imagined situations, and when reporting will in the past: 'He said he would come'.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "will-shall-would.exam-sort",
          question: "Which word fits each gap?",
          columns: ["will", "shall", "would"],
          rows: [
            { label: "___ we go for a walk?", answer: [1] },
            { label: "I think it ___ snow tonight.", answer: [0] },
            { label: "___ you mind closing the door?", answer: [2] },
            { label: "I promise I ___ be on time.", answer: [0] },
          ],
          explanation: "Suggestion with we: shall. Prediction and promise: will. Polite request: would.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "will-shall-would.exam-tap",
          question: "Tap the word that should be removed.",
          text: "As soon as the results [will] come out, I'll tell you.",
          explanation: "No *will* after *as soon as* about the future: *as soon as the results come out*.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "will-shall-would.exam-fix",
          question: "Report the sentence and type it: *\"I will help you,\" she said.* → She said …",
          fields: [{ answers: ["She said she would help me.", "She said that she would help me.", "She said she would help you.", "She said that she would help you."], format: "sentence" }],
          explanation: "Reported *will* becomes *would*.",
        },
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "will-shall-would.p-offer",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "\"The bins are full.\" \"___ I empty them?\"",
      "options": [
        {
          "text": "Will",
          "feedback": "Not an offer."
        },
        {
          "text": "Shall",
          "correct": true,
          "feedback": "Yes. An offer."
        },
        {
          "text": "Would",
          "feedback": "Doesn't fit."
        },
        {
          "text": "Do",
          "feedback": "Doesn't fit."
        }
      ]
    },
    {
      "id": "will-shall-would.p-predict",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "I think Brazil ___ win the match.",
      "options": [
        {
          "text": "wills",
          "feedback": "No *-s*."
        },
        {
          "text": "will",
          "correct": true,
          "feedback": "Yes. A prediction."
        },
        {
          "text": "shall",
          "feedback": "Not a prediction."
        },
        {
          "text": "would",
          "feedback": "Not here."
        }
      ]
    },
    {
      "id": "will-shall-would.p-polite",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is the most polite request?",
      "options": [
        {
          "text": "Would you open the door, please?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Shall you open the door?",
          "feedback": "Wrong use of *shall*."
        },
        {
          "text": "You will open the door?",
          "feedback": "Not polite."
        },
        {
          "text": "Open the door.",
          "feedback": "An order."
        }
      ]
    },
    {
      "id": "will-shall-would.p-if",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "If it ___ tomorrow, we'll cancel.",
      "options": [
        {
          "text": "would rain",
          "feedback": "Doesn't fit."
        },
        {
          "text": "shall rain",
          "feedback": "No."
        },
        {
          "text": "will rain",
          "feedback": "No *will* after *if*."
        },
        {
          "text": "rains",
          "correct": true,
          "feedback": "Yes. Present after *if*."
        }
      ]
    },
    {
      "id": "will-shall-would.p-reported",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "\"I'll call you.\" → She promised she ___ call me.",
      "options": [
        {
          "text": "can",
          "feedback": "Changes the meaning."
        },
        {
          "text": "shall",
          "feedback": "No."
        },
        {
          "text": "would",
          "correct": true,
          "feedback": "Yes. Reported *will*."
        },
        {
          "text": "will",
          "feedback": "Report it with *would*."
        }
      ]
    },
    {
      "id": "will-shall-would.p-like",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I'd like you to meet my sister.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I'd like that you meet my sister.",
          "feedback": "*like you to*."
        },
        {
          "text": "I'd like you meet my sister.",
          "feedback": "Needs *to*."
        },
        {
          "text": "I'd like you meeting my sister.",
          "feedback": "Needs *to meet*."
        }
      ]
    },
    {
      "id": "will-shall-would.p-tap-shall",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that should be *Shall*.",
      "text": "[Will] we go to the park?",
      "explanation": "A suggestion with *we*: *Shall we…?*",
      "form": "tap"
    },
    {
      "id": "will-shall-would.p-tap-will-if",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the extra word.",
      "text": "If you [will] see Tom, say hello.",
      "explanation": "*If you see*.",
      "form": "tap"
    },
    {
      "id": "will-shall-would.p-tap-reported",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "He said he [will] help us yesterday.",
      "explanation": "*would*.",
      "form": "tap"
    },
    {
      "id": "will-shall-would.p-tap-like",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "I would like [that] you come.",
      "explanation": "*I'd like you to come*.",
      "form": "tap"
    },
    {
      "id": "will-shall-would.p-tap-when",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the extra word.",
      "text": "When the film [will] finish, we'll get dinner.",
      "explanation": "*When the film finishes*.",
      "form": "tap"
    },
    {
      "id": "will-shall-would.p-tap-shall-you",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "[Shall] you be at home this evening?",
      "explanation": "Asking about someone's plans: *Will you…?*",
      "form": "tap"
    },
    {
      "id": "will-shall-would.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "will or shall?",
      "columns": [
        "will",
        "shall"
      ],
      "rows": [
        {
          "label": "___ I help you?",
          "answer": [
            1
          ]
        },
        {
          "label": "It ___ be sunny.",
          "answer": [
            0
          ]
        },
        {
          "label": "___ we dance?",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Offers and suggestions with I/we: shall.",
      "form": "table"
    },
    {
      "id": "will-shall-would.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which use of *would*?",
      "columns": [
        "Polite request",
        "Imagined",
        "Reported"
      ],
      "rows": [
        {
          "label": "Would you help me?",
          "answer": [
            0
          ]
        },
        {
          "label": "If I were rich, I would travel.",
          "answer": [
            1
          ]
        },
        {
          "label": "She said she would wait.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Three uses.",
      "form": "table"
    },
    {
      "id": "will-shall-would.p-sort-d",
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
          "label": "As soon as I'll arrive, I'll text.",
          "answer": [
            1
          ]
        },
        {
          "label": "Shall I bring anything?",
          "answer": [
            0
          ]
        },
        {
          "label": "He said he will come, but he didn't.",
          "answer": [
            1
          ]
        },
        {
          "label": "I'll do it now.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Time clauses; reported will.",
      "form": "table"
    },
    {
      "id": "will-shall-would.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Make it an offer and type it: *I carry your bag?*",
      "fields": [
        {
          "answers": [
            "Shall I carry your bag?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Shall I…?*",
      "form": "fix"
    },
    {
      "id": "will-shall-would.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *If it will snow, we'll stay inside.*",
      "fields": [
        {
          "answers": [
            "If it snows, we'll stay inside.",
            "If it snows, we will stay inside."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No *will* after *if*.",
      "form": "fix"
    },
    {
      "id": "will-shall-would.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *I would like that you sit here.*",
      "fields": [
        {
          "answers": [
            "I would like you to sit here.",
            "I'd like you to sit here."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*like you to*.",
      "form": "fix"
    },
    {
      "id": "will-shall-would.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Report it and type it: *\"I will be late,\" he said.* → He said …",
      "fields": [
        {
          "answers": [
            "He said he would be late.",
            "He said that he would be late."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*would*.",
      "form": "fix"
    },
    {
      "id": "will-shall-would.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *Shall you come to my party?*",
      "fields": [
        {
          "answers": [
            "Will you come to my party?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Asking someone's plans: *Will you…?*",
      "form": "fix"
    },
    {
      "id": "will-shall-would.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *Before you will leave, close the windows.*",
      "fields": [
        {
          "answers": [
            "Before you leave, close the windows."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No *will* after *before*.",
      "form": "fix"
    },
    {
      "id": "will-shall-would.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "When do we use *Shall I…?* and *Shall we…?* Give an example of each. [2]",
      "modelAnswer": "Shall I…? makes an offer, e.g. Shall I open the window?\nShall we…? makes a suggestion, e.g. Shall we go?",
      "form": "short"
    },
    {
      "id": "will-shall-would.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is *If I will see her, I'll tell her* wrong? Write the correct version. [2]",
      "modelAnswer": "After if, talking about the future, we use the present tense, not will.\nCorrect: If I see her, I'll tell her.",
      "form": "short"
    },
    {
      "id": "will-shall-would.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three different uses of *would*, with an example of each. [3]",
      "modelAnswer": "Polite requests, e.g. Would you help me?\nImagined situations, e.g. If I won, I would travel.\nReported will, e.g. He said he would come.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

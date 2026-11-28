import type { HighlightSegment, Topic } from "../../schema";

// General English, notes then a workshop (docs/english.md). Can / could / may / might: ability, permission, possibility.

const MESSAGE: HighlightSegment[] = [
  { para: true, idea: 1, kind: "idea", text: "My cousin can to speak four languages.", note: "Mistake: no *to* after a modal. **can speak**." },
  { kind: "other", text: "When she was six, she could already read in two of them.", note: "Correct: *could* for ability in the past." },
  { idea: 2, kind: "idea", text: "She mays visit us next month.", note: "Mistake: modals never add *-s*. **She may visit**." },
  { kind: "other", text: "If she comes, we might take her to the coast.", note: "Correct: *might* for a possibility." },
  { para: true, idea: 3, kind: "idea", text: "It may rains while she is here, so she should pack a coat.", note: "Mistake: after a modal, the base verb. **It may rain**." },
  { kind: "other", text: "May I borrow your large suitcase for her?", note: "Correct: *May I…?* is a polite request for permission." },
  { idea: 4, kind: "idea", text: "Last year I can't find a suitcase big enough.", note: "Mistake: past ability needs **couldn't**: *I couldn't find*." },
];

export const canMayMight: Topic = {
  id: "can-may-might",
  title: "Can, could, may and might",
  summary: "Choosing between can, could, may and might for ability, permission and possibility; the rules every modal verb follows (no to, no -s, base verb after it); and why can't means impossible, not just unlikely.",
  minutes: 12,
  screens: [
    {
      type: "notes",
      sections: [
        {
          heading: "Ability",
          text: "- **can**: ability now. She **can** swim. ✓\n- **could**: ability in the past. When I was five, I **could** swim. ✓\n- For other tenses use **be able to**: I'll **be able to** swim soon. ✓ (✗ *I will can swim*)",
        },
        {
          heading: "Permission and requests",
          text: "- **Can I…?** everyday, friendly: **Can I** open the window? ✓\n- **Could I…?** more polite. **Could I** ask a question? ✓\n- **May I…?** polite and more formal: **May I** come in? ✓\n- Giving permission: You **can** / **may** leave early. ✓",
        },
        {
          heading: "Possibility",
          text: "- **may**, **might**, **could**: something is possible. It **may** rain. It **might** rain. It **could** rain. ✓ (*might* sounds a little less certain)\n- Negative possibility: It **may not** / **might not** rain. ✓\n- **can't** means you're sure something is **impossible**: That **can't** be Ali; he's abroad. ✓\n- ✗ *It can't rain today* to mean *it probably won't*: say *it might not rain*.",
        },
        {
          heading: "Rules for every modal",
          tone: "example",
          text: "Modals (*can, could, may, might, will, shall, would, should, must*) follow three rules:\n1. **Base verb after them, no *to***: she can **swim** (✗ *can to swim*).\n2. **No -s**: she **can** (✗ *she cans*).\n3. **Questions and negatives without *do***: **Can** you…? I **can't**… (✗ *Do you can…?*)",
        },
        {
          heading: "Memory trick",
          tone: "tip",
          text: "- Past ability? Swap **can** → **could**: *I can't* → *I couldn't*.\n- Sure it's impossible? **can't**. Just not sure? **might not**.",
        },
        {
          heading: "Common mistakes",
          tone: "mistake",
          text: "- *can to go* → **can go**\n- *she mays* → **she may**\n- *it may rains* → **it may rain**\n- *I will can* → **I will be able to**\n- *Yesterday I can't* → **Yesterday I couldn't**\n- *May I know your name?* (common in India, but stiff elsewhere) → **Could I take your name?** / **Sorry, what's your name?**",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "can / could", meaning: "Ability (now / in the past); permission (could is more polite)." },
        { term: "may", meaning: "Polite or formal permission; possibility." },
        { term: "might", meaning: "Possibility, a little less certain than may." },
        { term: "can't", meaning: "Certain it's impossible: That can't be true." },
      ],
      points: ["Modal + base verb: no *to*, no *-s*.", "Past ability: could / couldn't.", "Future ability: will be able to."],
      mistakes: ["can to go", "she mays", "it may rains", "I will can"],
      examTips: ["Read the sentence with *is able to* / *is allowed to* / *is possibly going to* to find the right meaning."],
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
        id: "can-may-might.w-past",
        question: "Before the operation, my grandfather ___ walk without a stick.",
        options: [
          { text: "couldn't", correct: true, feedback: "Yes. Ability in the past: *couldn't*." },
          { text: "can't", feedback: "That's the present." },
          { text: "mightn't", feedback: "That's about possibility, not ability." },
          { text: "may not", feedback: "Possibility or permission, not past ability." },
        ],
      },
    },
    {
      type: "try",
      label: "Choose",
      question: {
        kind: "mcq",
        id: "can-may-might.w-cant",
        question: "\"That ___ be Priya at the door. She's in Delhi this week.\"",
        options: [
          { text: "can't", correct: true, feedback: "Yes. You're sure it's impossible." },
          { text: "might not", feedback: "Too weak: you're certain, not unsure." },
          { text: "may", feedback: "That says it's possible: the opposite." },
          { text: "couldn't to", feedback: "No *to* after a modal." },
        ],
      },
    },
    {
      type: "highlight",
      id: "can-may-might.highlight",
      mode: "errors",
      prompt: "Here's a message. Tap every sentence with a **modal verb** mistake. There are 4.",
      segments: MESSAGE,
      ideas: ["can to speak → can speak", "She mays → She may", "may rains → may rain", "Last year I can't → couldn't"],
    },
    {
      type: "try",
      label: "Fix it",
      question: {
        kind: "typed",
        id: "can-may-might.w-fix1",
        question: "Correct the sentence and type it: *Next year I will can drive.*",
        fields: [{ answers: ["Next year I will be able to drive.", "Next year I'll be able to drive."], format: "sentence" }],
        explanation: "Two modals can't go together: *will be able to*.",
      },
    },
    {
      type: "try",
      label: "Fix it",
      question: {
        kind: "typed",
        id: "can-may-might.w-fix2",
        question: "Make it more polite and type it: *Can I see the manager?* (use *Could* or *May*)",
        fields: [{ answers: ["Could I see the manager?", "May I see the manager?", "Could I see the manager, please?", "May I see the manager, please?"], format: "sentence" }],
        explanation: "*Could I* and *May I* are more polite than *Can I*.",
      },
    },
    {
      type: "explain-it",
      id: "can-may-might.teach",
      prompt: "Teach it: when do you use can, could, may and might?",
      modelAnswer:
        "Use can for ability now and could for ability in the past; for other tenses use be able to. For permission, can is friendly, could is more polite and may is polite and formal. For possibility use may, might or could, with might a little less certain; use can't when you are sure something is impossible. After any modal use the base verb with no to and no -s, as in 'she can swim'.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "can-may-might.exam-sort",
          question: "What does the modal mean in each sentence?",
          columns: ["Ability", "Permission", "Possibility"],
          rows: [
            { label: "She can play the violin.", answer: [0] },
            { label: "May I sit here?", answer: [1] },
            { label: "We might be late.", answer: [2] },
            { label: "You can go now.", answer: [1] },
          ],
          explanation: "The same modal can have different meanings: read the whole sentence.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "can-may-might.exam-tap",
          question: "Tap the wrong word.",
          text: "He might [comes] to the party later.",
          explanation: "After a modal: base verb, *might come*.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "can-may-might.exam-fix",
          question: "Correct the sentence and type it: *Do you can help me?*",
          fields: [{ answers: ["Can you help me?", "Could you help me?"], format: "sentence" }],
          explanation: "Modals make questions without *do*.",
        },
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "can-may-might.p-ability",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "She ___ swim when she was four.",
      "options": [
        {
          "text": "can",
          "feedback": "Present."
        },
        {
          "text": "could",
          "correct": true,
          "feedback": "Yes. Past ability."
        },
        {
          "text": "might",
          "feedback": "Not ability."
        },
        {
          "text": "may",
          "feedback": "Not ability."
        }
      ]
    },
    {
      "id": "can-may-might.p-base",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "He cans play the guitar.",
          "feedback": "No *-s*."
        },
        {
          "text": "He can to play the guitar.",
          "feedback": "No *to*."
        },
        {
          "text": "He can plays the guitar.",
          "feedback": "Base verb."
        },
        {
          "text": "He can play the guitar.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "can-may-might.p-polite",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which request is most polite and formal?",
      "options": [
        {
          "text": "Do I can leave early?",
          "feedback": "Wrong form."
        },
        {
          "text": "May I leave early today?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Can I leave early today?",
          "feedback": "Fine, but less formal."
        },
        {
          "text": "I leave early today?",
          "feedback": "Not a proper question."
        }
      ]
    },
    {
      "id": "can-may-might.p-possible",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "\"Take an umbrella. It ___ rain.\"",
      "options": [
        {
          "text": "might",
          "correct": true,
          "feedback": "Yes. Possibility."
        },
        {
          "text": "can't",
          "feedback": "That says it's impossible."
        },
        {
          "text": "could to",
          "feedback": "No *to*."
        },
        {
          "text": "must",
          "feedback": "Too certain."
        }
      ]
    },
    {
      "id": "can-may-might.p-future",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Next year she ___ vote.",
      "options": [
        {
          "text": "will can",
          "feedback": "Two modals can't go together."
        },
        {
          "text": "cans",
          "feedback": "No *-s*."
        },
        {
          "text": "can to",
          "feedback": "No *to*."
        },
        {
          "text": "will be able to",
          "correct": true,
          "feedback": "Yes. Future ability."
        }
      ]
    },
    {
      "id": "can-may-might.p-impossible",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "\"You've only just eaten. You ___ be hungry already!\"",
      "options": [
        {
          "text": "may",
          "feedback": "Says it's possible."
        },
        {
          "text": "can't",
          "correct": true,
          "feedback": "Yes. Sure it's impossible."
        },
        {
          "text": "might not",
          "feedback": "Too weak."
        },
        {
          "text": "couldn't to",
          "feedback": "No *to*."
        }
      ]
    },
    {
      "id": "can-may-might.p-tap-to",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the extra word.",
      "text": "We can [to] meet tomorrow.",
      "explanation": "*can meet*.",
      "form": "tap"
    },
    {
      "id": "can-may-might.p-tap-s",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "She [cans] speak French.",
      "explanation": "*can*.",
      "form": "tap"
    },
    {
      "id": "can-may-might.p-tap-base",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "It may [snows] tonight.",
      "explanation": "*may snow*.",
      "form": "tap"
    },
    {
      "id": "can-may-might.p-tap-past",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "Yesterday I [can't] open the door.",
      "explanation": "*couldn't*.",
      "form": "tap"
    },
    {
      "id": "can-may-might.p-tap-do",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the extra word.",
      "text": "[Do] you can help me with this?",
      "explanation": "*Can you help me?*",
      "form": "tap"
    },
    {
      "id": "can-may-might.p-tap-will",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "Soon you will [can] read without glasses.",
      "explanation": "*will be able to read*.",
      "form": "tap"
    },
    {
      "id": "can-may-might.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Ability or permission?",
      "columns": [
        "Ability",
        "Permission"
      ],
      "rows": [
        {
          "label": "I can ride a bike.",
          "answer": [
            0
          ]
        },
        {
          "label": "Can I use your phone?",
          "answer": [
            1
          ]
        },
        {
          "label": "You may sit down.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Read the whole sentence.",
      "form": "table"
    },
    {
      "id": "can-may-might.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Correct or not?",
      "columns": [
        "Correct",
        "Wrong"
      ],
      "rows": [
        {
          "label": "She might comes later.",
          "answer": [
            1
          ]
        },
        {
          "label": "Could you help me?",
          "answer": [
            0
          ]
        },
        {
          "label": "He mays be right.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Base verb, no *-s*.",
      "form": "table"
    },
    {
      "id": "can-may-might.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "What does each sentence mean?",
      "columns": [
        "Possible",
        "Impossible",
        "Past ability"
      ],
      "rows": [
        {
          "label": "That can't be true.",
          "answer": [
            1
          ]
        },
        {
          "label": "It could rain.",
          "answer": [
            0
          ]
        },
        {
          "label": "I could read at four.",
          "answer": [
            2
          ]
        },
        {
          "label": "They might be lost.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "can't = impossible.",
      "form": "table"
    },
    {
      "id": "can-may-might.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *I can to cook pasta.*",
      "fields": [
        {
          "answers": [
            "I can cook pasta."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No *to*.",
      "form": "fix"
    },
    {
      "id": "can-may-might.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *She can sings well.*",
      "fields": [
        {
          "answers": [
            "She can sing well."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Base verb.",
      "form": "fix"
    },
    {
      "id": "can-may-might.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *Last week I can't come.*",
      "fields": [
        {
          "answers": [
            "Last week I couldn't come.",
            "Last week I could not come."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Past: *couldn't*.",
      "form": "fix"
    },
    {
      "id": "can-may-might.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *It might rains later.*",
      "fields": [
        {
          "answers": [
            "It might rain later."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Base verb.",
      "form": "fix"
    },
    {
      "id": "can-may-might.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *Do you can speak Spanish?*",
      "fields": [
        {
          "answers": [
            "Can you speak Spanish?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No *do*.",
      "form": "fix"
    },
    {
      "id": "can-may-might.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *After the course I will can drive.*",
      "fields": [
        {
          "answers": [
            "After the course I will be able to drive.",
            "After the course I'll be able to drive."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*will be able to*.",
      "form": "fix"
    },
    {
      "id": "can-may-might.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two meanings of *can*, with an example of each. [2]",
      "modelAnswer": "Ability, e.g. I can swim.\nPermission, e.g. You can go now.",
      "form": "short"
    },
    {
      "id": "can-may-might.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain the difference between *It might not rain* and *It can't rain*. [2]",
      "modelAnswer": "It might not rain means rain is possible but not certain.\nIt can't rain means the speaker is sure rain is impossible.",
      "form": "short"
    },
    {
      "id": "can-may-might.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "State three rules that every modal verb follows, with an example. [3]",
      "modelAnswer": "The verb after a modal is the base form with no to, e.g. can swim.\nModals never add -s, e.g. she can.\nQuestions and negatives need no do, e.g. Can you…? I can't.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

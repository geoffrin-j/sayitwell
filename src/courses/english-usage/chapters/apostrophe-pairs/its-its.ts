import type { HighlightSegment, Topic } from "../../schema";

// General English, notes then a workshop (docs/english.md). Its / it's, your / you're, whose / who's.

const MESSAGE: HighlightSegment[] = [
  { para: true, idea: 1, kind: "idea", text: "Thanks for looking after my cat while I'm away; its very kind of you.", note: "Mistake: *it is* very kind, so **it's**." },
  { kind: "other", text: "It's been ill recently, so it may sleep a lot.", note: "Correct: *it's* = *it has* (been ill)." },
  { idea: 2, kind: "idea", text: "Please fill it's water bowl every morning.", note: "Mistake: belonging, so **its**: *its water bowl*." },
  { kind: "other", text: "The cat food is in the cupboard by its bed.", note: "Correct: *its bed* = the bed belonging to it." },
  { para: true, idea: 3, kind: "idea", text: "Your welcome to use the spare room.", note: "Mistake: *you are* welcome, so **You're**." },
  { kind: "other", text: "The key is under your doormat.", note: "Correct: *your* = belonging to you." },
  { idea: 4, kind: "idea", text: "Who's umbrella was left in the hall?", note: "Mistake: asking about owner, so **Whose umbrella**." },
  { kind: "other", text: "You're a star!", note: "Correct: *you are* a star." },
];

export const itsIts: Topic = {
  id: "its-its",
  title: "Its or it's? (and your, whose)",
  summary: "Telling apart the pairs that sound the same: its and it's, your and you're, whose and who's. The apostrophe means letters are missing (it is, it has), so the words that show belonging never have one.",
  minutes: 12,
  screens: [
    {
      type: "notes",
      sections: [
        {
          heading: "The apostrophe means a missing letter",
          text: "In these pairs, the apostrophe shows that letters have been **left out**:\n- **it's** = it **is** / it **has**: **It's** raining. **It's** been a long day. ✓\n- **you're** = you **are**: **You're** late. ✓\n- **who's** = who **is** / who **has**: **Who's** coming? **Who's** seen my keys? ✓",
        },
        {
          heading: "Belonging: no apostrophe",
          text: "The words that show **belonging** never have an apostrophe:\n- **its**: The dog wagged **its** tail. ✓ (✗ *it's tail*)\n- **your**: Is this **your** coat? ✓\n- **whose**: **Whose** phone is this? ✓\nThe same is true of **hers, ours, yours, theirs**: no apostrophe. (✗ *her's*, *your's*)",
        },
        {
          heading: "The test",
          tone: "example",
          text: "Say the sentence with the **long form**. If it still makes sense, use the apostrophe.\n- *The company changed ___ logo.* → *it is logo*? ✗ → **its**\n- *___ going to be hot.* → *It is going to be hot* ✓ → **It's**\n- *___ bag is this?* → *Who is bag*? ✗ → **Whose**",
        },
        {
          heading: "Memory trick",
          tone: "tip",
          text: "- **his, hers, its**: none of them has an apostrophe.\n- **It's** always means **it is** or **it has**. No exceptions.",
        },
        {
          heading: "Common mistakes",
          tone: "mistake",
          text: "- *The bird hurt it's wing* → **its wing**\n- *Its cold* → **It's cold**\n- *Your welcome* → **You're welcome**\n- *Who's book is this?* → **Whose book**",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "it's / you're / who's", meaning: "Short forms: it is or it has; you are; who is or who has." },
        { term: "its / your / whose", meaning: "Belonging: its tail, your coat, whose phone. Never an apostrophe." },
      ],
      points: ["Test with the long form: if *it is / you are / who is* works, use the apostrophe.", "his, hers, its, ours, yours, theirs: no apostrophe."],
      mistakes: ["it's tail", "Its cold", "Your welcome", "Who's book"],
      examTips: ["Read it aloud with *it is*: if it sounds wrong, it's *its*."],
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
        id: "its-its.w-has",
        question: "___ been three years since we last met.",
        options: [
          { text: "It's", correct: true, feedback: "Yes. *It has been*: the apostrophe stands for *ha*." },
          { text: "Its", feedback: "*Its* shows belonging; here it means *it has*." },
          { text: "Its'", feedback: "Not a word." },
          { text: "It is'", feedback: "Not a correct form." },
        ],
      },
    },
    {
      type: "try",
      label: "Choose",
      question: {
        kind: "mcq",
        id: "its-its.w-whose",
        question: "___ turn is it to wash up?",
        options: [
          { text: "Whose", correct: true, feedback: "Yes. Asking about owner: *whose turn*." },
          { text: "Who's", feedback: "*Who is turn*? doesn't make sense." },
          { text: "Who", feedback: "*Who turn* is missing the belonging word." },
          { text: "Whos", feedback: "Not a word." },
        ],
      },
    },
    {
      type: "highlight",
      id: "its-its.highlight",
      mode: "errors",
      prompt: "Here's a note left for a friend. Tap every sentence with an **its / your / whose** mistake. There are 4.",
      segments: MESSAGE,
      ideas: ["its very kind → it's", "it's water bowl → its", "Your welcome → You're", "Who's umbrella → Whose"],
    },
    {
      type: "try",
      label: "Fix it",
      question: {
        kind: "typed",
        id: "its-its.w-fix1",
        question: "Correct the sentence and type it: *The tree has lost all it's leaves.*",
        fields: [{ answers: ["The tree has lost all its leaves."], format: "sentence" }],
        explanation: "Belonging: *its leaves*.",
      },
    },
    {
      type: "try",
      label: "Fix it",
      question: {
        kind: "typed",
        id: "its-its.w-fix2",
        question: "Correct the sentence and type it: *Your going to love this film.*",
        fields: [{ answers: ["You're going to love this film."], format: "sentence" }],
        explanation: "*You are* going: *You're*.",
      },
    },
    {
      type: "explain-it",
      id: "its-its.teach",
      prompt: "Teach it: how do you choose between its and it's (and your/you're, whose/who's)?",
      modelAnswer:
        "The apostrophe shows that letters are missing: it's means it is or it has, you're means you are, and who's means who is or who has. Words that show belonging, like its, your and whose, never have an apostrophe, just like his and hers. To check, read the sentence with the long form, such as 'it is': if it makes sense, use the apostrophe; if not, use the belonging word.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "its-its.exam-sort",
          question: "Which word fits each gap?",
          columns: ["its", "it's"],
          rows: [
            { label: "___ too late to change the plan.", answer: [1] },
            { label: "The school celebrated ___ hundredth birthday.", answer: [0] },
            { label: "___ been raining all week.", answer: [1] },
            { label: "Every plant needs ___ own pot.", answer: [0] },
          ],
          explanation: "*It is / it has*: it's. Belonging: its.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "its-its.exam-tap",
          question: "Tap the wrong word.",
          text: "Is this jacket [your's] or mine?",
          explanation: "*Yours* never has an apostrophe.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "its-its.exam-fix",
          question: "Correct the sentence and type it: *Who's shoes are these?*",
          fields: [{ answers: ["Whose shoes are these?"], format: "sentence" }],
          explanation: "Asking about owner: *Whose*.",
        },
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "its-its.p-its",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The bird flapped ___ wings.",
      "options": [
        {
          "text": "its",
          "correct": true,
          "feedback": "Yes. Belonging."
        },
        {
          "text": "it is",
          "feedback": "Doesn't fit."
        },
        {
          "text": "it's",
          "feedback": "*it is wings*? No."
        },
        {
          "text": "its'",
          "feedback": "Not a word."
        }
      ]
    },
    {
      "id": "its-its.p-it-is",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "___ cold outside.",
      "options": [
        {
          "text": "Its'",
          "feedback": "Not a word."
        },
        {
          "text": "It",
          "feedback": "Missing the verb."
        },
        {
          "text": "Its",
          "feedback": "Belonging, not *it is*."
        },
        {
          "text": "It's",
          "correct": true,
          "feedback": "Yes. *It is* cold."
        }
      ]
    },
    {
      "id": "its-its.p-youre",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "\"Thank you!\" \"___ welcome.\"",
      "options": [
        {
          "text": "Youre",
          "feedback": "Needs an apostrophe."
        },
        {
          "text": "Your",
          "feedback": "Belonging."
        },
        {
          "text": "You're",
          "correct": true,
          "feedback": "Yes. *You are* welcome."
        },
        {
          "text": "Your'e",
          "feedback": "Not a word."
        }
      ]
    },
    {
      "id": "its-its.p-whose",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "___ keys are these?",
      "options": [
        {
          "text": "Whose",
          "correct": true,
          "feedback": "Yes. Asking about owner."
        },
        {
          "text": "Who's",
          "feedback": "*Who is keys*? No."
        },
        {
          "text": "Who",
          "feedback": "Missing belonging."
        },
        {
          "text": "Whos",
          "feedback": "Not a word."
        }
      ]
    },
    {
      "id": "its-its.p-has",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "___ been a long week.",
      "options": [
        {
          "text": "Its",
          "feedback": "Belonging, not *it has*."
        },
        {
          "text": "It's",
          "correct": true,
          "feedback": "Yes. *It has* been."
        },
        {
          "text": "It's'",
          "feedback": "Not a word."
        },
        {
          "text": "Its'",
          "feedback": "Not a word."
        }
      ]
    },
    {
      "id": "its-its.p-yours",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which sentence is correct?",
      "options": [
        {
          "text": "The red bag is you're.",
          "feedback": "*you are*? No."
        },
        {
          "text": "The red bag is your's.",
          "feedback": "*yours* never has an apostrophe."
        },
        {
          "text": "The red bag is yours'.",
          "feedback": "Not a word."
        },
        {
          "text": "The red bag is yours.",
          "correct": true,
          "feedback": "Yes. No apostrophe in *yours*."
        }
      ]
    },
    {
      "id": "its-its.p-tap-its",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "The dog chased [it's] tail.",
      "explanation": "*its tail*.",
      "form": "tap"
    },
    {
      "id": "its-its.p-tap-its2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "[Its] going to be a great day.",
      "explanation": "*It's* (it is).",
      "form": "tap"
    },
    {
      "id": "its-its.p-tap-your",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "[Your] the best friend I have.",
      "explanation": "*You're* (you are).",
      "form": "tap"
    },
    {
      "id": "its-its.p-tap-whos",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "[Who's] coat is on the floor?",
      "explanation": "*Whose coat*.",
      "form": "tap"
    },
    {
      "id": "its-its.p-tap-two",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two wrong words.",
      "text": "[Its] clear the company has lost [it's] way.",
      "explanation": "*It's clear*; *its way*.",
      "form": "tap"
    },
    {
      "id": "its-its.p-tap-hers",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "The blue pen is mine and the black one is [her's].",
      "explanation": "*hers*.",
      "form": "tap"
    },
    {
      "id": "its-its.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "its or it's?",
      "columns": [
        "its",
        "it's"
      ],
      "rows": [
        {
          "label": "___ raining.",
          "answer": [
            1
          ]
        },
        {
          "label": "The cat licked ___ paw.",
          "answer": [
            0
          ]
        },
        {
          "label": "___ my turn.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "it is → it's.",
      "form": "table"
    },
    {
      "id": "its-its.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Which word fits?",
      "columns": [
        "your",
        "you're",
        "whose",
        "who's"
      ],
      "rows": [
        {
          "label": "___ late again!",
          "answer": [
            1
          ]
        },
        {
          "label": "Is this ___ bag?",
          "answer": [
            0
          ]
        },
        {
          "label": "___ coming tonight?",
          "answer": [
            3
          ]
        },
        {
          "label": "___ idea was this?",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Long-form test.",
      "form": "table"
    },
    {
      "id": "its-its.p-sort-d",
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
          "label": "It's been snowing since dawn.",
          "answer": [
            0
          ]
        },
        {
          "label": "The team lost it's best player.",
          "answer": [
            1
          ]
        },
        {
          "label": "Whose turn is it?",
          "answer": [
            0
          ]
        },
        {
          "label": "The prize is your's.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Belonging words have no apostrophe.",
      "form": "table"
    },
    {
      "id": "its-its.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *The house lost it's roof in the storm.*",
      "fields": [
        {
          "answers": [
            "The house lost its roof in the storm."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*its*.",
      "form": "fix"
    },
    {
      "id": "its-its.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *Its too hot today.*",
      "fields": [
        {
          "answers": [
            "It's too hot today."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*It's*.",
      "form": "fix"
    },
    {
      "id": "its-its.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *Your going to be late.*",
      "fields": [
        {
          "answers": [
            "You're going to be late."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*You're*.",
      "form": "fix"
    },
    {
      "id": "its-its.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *Who's phone is ringing?*",
      "fields": [
        {
          "answers": [
            "Whose phone is ringing?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Whose*.",
      "form": "fix"
    },
    {
      "id": "its-its.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *Its a shame the shop closed it's doors.*",
      "fields": [
        {
          "answers": [
            "It's a shame the shop closed its doors."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*It's a shame*; *its doors*.",
      "form": "fix"
    },
    {
      "id": "its-its.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *Whose going to tell them that the money is their's?*",
      "fields": [
        {
          "answers": [
            "Who's going to tell them that the money is theirs?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Who's*; *theirs*.",
      "form": "fix"
    },
    {
      "id": "its-its.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is the difference between *its* and *it's*? Give an example of each. [2]",
      "modelAnswer": "It's is short for it is or it has, e.g. It's raining.\nIts shows belonging, e.g. The dog wagged its tail.",
      "form": "short"
    },
    {
      "id": "its-its.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain a quick test for choosing *your* or *you're*. [2]",
      "modelAnswer": "Read the sentence with you are in place of the word.\nIf it makes sense use you're; if not, use your.",
      "form": "short"
    },
    {
      "id": "its-its.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why does *its* have no apostrophe when *Sara's* does? [3]",
      "modelAnswer": "Sara's uses an apostrophe to show belonging for a noun.\nIts is a possessive pronoun, like his and hers, which never take an apostrophe.\nIn it's the apostrophe only shows missing letters, from it is or it has.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

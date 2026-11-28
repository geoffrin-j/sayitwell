import type { HighlightSegment, Topic } from "../../schema";

// General English, notes then a workshop (docs/english.md). Have / has (and do / does), subject–verb agreement.

const MESSAGE: HighlightSegment[] = [
  { para: true, idea: 1, kind: "idea", text: "My sister have a new job in the city.", note: "Mistake: *my sister* = *she*, so **has**: *My sister has a new job*." },
  { kind: "other", text: "She has to leave home at seven every morning.", note: "Correct: *she has to*." },
  { idea: 2, kind: "idea", text: "Does she has time for breakfast?", note: "Mistake: after *does*, the base form **have**: *Does she have time…?*" },
  { kind: "other", text: "Not really, so my parents have started packing her a lunch.", note: "Correct: *my parents* = *they*, so *have*." },
  { para: true, idea: 3, kind: "idea", text: "Everyone in our family have helped her settle in.", note: "Mistake: *everyone* is singular, so **has**: *Everyone… has helped*." },
  { kind: "other", text: "My brother and I have painted her flat.", note: "Correct: *my brother and I* = *we*, so *have*." },
  { idea: 4, kind: "idea", text: "It still don't have curtains, though.", note: "Mistake: *it* needs **doesn't**: *It still doesn't have curtains*." },
];

export const haveHas: Topic = {
  id: "have-has",
  title: "Have or has?",
  summary: "Matching have and has (and do and does) to the subject: has with he, she, it and singular nouns, have with I, you, we, they and plurals; the base form have after does, doesn't, did and modals; and tricky subjects like everyone and my sister and I.",
  minutes: 12,
  screens: [
    {
      type: "notes",
      sections: [
        {
          heading: "The rule",
          text: "- **has** with **he, she, it** and any **one** person or thing: *my sister* **has**, *the dog* **has**, *Lagos* **has**. ✓\n- **have** with **I, you, we, they** and **plurals**: *my parents* **have**, *the dogs* **have**. ✓\nThe same pattern works for **does / do**: she **does**, they **do**; and for **is / are**, **was / were**.",
        },
        {
          heading: "After does, did, doesn't and modals: have",
          text: "When *does*, *doesn't*, *did* or a modal (*will, can, must, might…*) comes first, it carries the grammar, so the next verb is the **base form**:\n- **Does** she **have** a bike? ✓ (✗ *Does she has*)\n- He **doesn't have** time. ✓ (✗ *doesn't has*)\n- She **will have** finished by six. ✓ (✗ *will has*)",
        },
        {
          heading: "Tricky subjects",
          text: "- **everyone, everybody, someone, nobody, each**: singular → **has**. *Everyone* **has** a ticket. ✓\n- **X and Y**: plural → **have**. *My brother and I* **have**… ✓\n- Look past the extra words to the real subject: *The box of old books* **has** gone. ✓ (the **box**, not the books)\n- **The news**, **maths**: singular → **has**.",
        },
        {
          heading: "Find the subject",
          tone: "example",
          text: "*The children in the back row ___ finished.*\n1. Who has finished? **The children** (not *the back row*).\n2. Children = **they**.\n3. → **have**: *The children in the back row have finished.*",
        },
        {
          heading: "Memory trick",
          tone: "tip",
          text: "- Replace the subject with **he / she / it** or **they**: *he* → **has**, *they* → **have**.\n- See *does*, *did* or a modal? The next verb is just **have**.",
        },
        {
          heading: "Common mistakes",
          tone: "mistake",
          text: "- *She have* → **She has**\n- *Does he has* → **Does he have**\n- *Everyone have* → **Everyone has**\n- *It don't* → **It doesn't**",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "has / does / is", meaning: "With he, she, it, one person or thing, everyone, nobody, each." },
        { term: "have / do / are", meaning: "With I, you, we, they, plurals, X and Y." },
      ],
      points: ["After does, doesn't, did or a modal: base form *have*.", "Find the real subject: the box of books has…", "Swap the subject for he/she/it or they to check."],
      mistakes: ["She have", "Does he has", "Everyone have", "It don't"],
      examTips: ["Can't decide? Say the sentence with *he* or *they* in place of the subject."],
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
        id: "have-has.w-box",
        question: "The bag of apples ___ been in the car all day.",
        options: [
          { text: "has", correct: true, feedback: "Yes. The subject is *the bag* (one), not the apples." },
          { text: "have", feedback: "The subject is *the bag*, not *apples*." },
          { text: "having", feedback: "Not a complete verb here." },
          { text: "haves", feedback: "Not a word." },
        ],
      },
    },
    {
      type: "try",
      label: "Choose",
      question: {
        kind: "mcq",
        id: "have-has.w-does",
        question: "Which question is correct?",
        options: [
          { text: "Does your school have a library?", correct: true, feedback: "Yes. After *does*, the base form *have*." },
          { text: "Does your school has a library?", feedback: "*Does* already shows *it*: use *have*." },
          { text: "Do your school has a library?", feedback: "*School* = *it*: *Does… have*." },
          { text: "Has your school have a library?", feedback: "Two verbs: *Does… have* or *Has… got*." },
        ],
      },
    },
    {
      type: "highlight",
      id: "have-has.highlight",
      mode: "errors",
      prompt: "Here's a message. Tap every sentence with a **have / has / do / does** mistake. There are 4.",
      segments: MESSAGE,
      ideas: ["sister have → sister has", "Does she has → Does she have", "Everyone… have → has", "It don't → It doesn't"],
    },
    {
      type: "try",
      label: "Fix it",
      question: {
        kind: "typed",
        id: "have-has.w-fix1",
        question: "Correct the sentence and type it: *Nobody have finished the test yet.*",
        fields: [{ answers: ["Nobody has finished the test yet."], format: "sentence" }],
        explanation: "*Nobody* is singular: *has*.",
      },
    },
    {
      type: "try",
      label: "Fix it",
      question: {
        kind: "typed",
        id: "have-has.w-fix2",
        question: "Correct the sentence and type it: *He doesn't has any brothers.*",
        fields: [{ answers: ["He doesn't have any brothers.", "He does not have any brothers."], format: "sentence" }],
        explanation: "After *doesn't*, the base form *have*.",
      },
    },
    {
      type: "explain-it",
      id: "have-has.teach",
      prompt: "Teach it: how do you choose between have and has?",
      modelAnswer:
        "Use has with he, she, it and any single person or thing, and with words like everyone and nobody. Use have with I, you, we, they, plural nouns and two subjects joined by and. After does, doesn't, did or a modal like will or can, always use the base form have. To check, find the real subject and replace it with he, she, it or they.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "have-has.exam-sort",
          question: "have or has?",
          columns: ["have", "has"],
          rows: [
            { label: "Each of the rooms ___ a window.", answer: [1] },
            { label: "My aunt and uncle ___ a farm.", answer: [0] },
            { label: "Did she ___ lunch?", answer: [0] },
            { label: "The team captain ___ the ball.", answer: [1] },
          ],
          explanation: "Each: singular. X and Y: plural. After *did*: have.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "have-has.exam-tap",
          question: "Tap the wrong word.",
          text: "My grandparents [has] lived here for fifty years.",
          explanation: "*Grandparents* = *they*: *have lived*.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "have-has.exam-fix",
          question: "Correct the sentence and type it: *The phone don't have any charge left.*",
          fields: [{ answers: ["The phone doesn't have any charge left.", "The phone does not have any charge left."], format: "sentence" }],
          explanation: "*The phone* = *it*: *doesn't have*.",
        },
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "have-has.p-she",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "She ___ a lot of homework.",
      "options": [
        {
          "text": "haves",
          "feedback": "Not a word."
        },
        {
          "text": "have",
          "feedback": "*she* → has."
        },
        {
          "text": "having",
          "feedback": "Not complete."
        },
        {
          "text": "has",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "have-has.p-they",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "My cousins ___ a big dog.",
      "options": [
        {
          "text": "has",
          "feedback": "*cousins* → they."
        },
        {
          "text": "have",
          "correct": true,
          "feedback": "Yes. Plural."
        },
        {
          "text": "haves",
          "feedback": "Not a word."
        },
        {
          "text": "is have",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "have-has.p-does",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Does he ___ a bike?",
      "options": [
        {
          "text": "having",
          "feedback": "Wrong form."
        },
        {
          "text": "had",
          "feedback": "Wrong tense."
        },
        {
          "text": "have",
          "correct": true,
          "feedback": "Yes. After *does*: base form."
        },
        {
          "text": "has",
          "feedback": "*does* already shows *he*."
        }
      ]
    },
    {
      "id": "have-has.p-everyone",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Everyone ___ to wear a uniform.",
      "options": [
        {
          "text": "are",
          "feedback": "Wrong verb."
        },
        {
          "text": "haves",
          "feedback": "Not a word."
        },
        {
          "text": "have",
          "feedback": "*Everyone* takes *has*."
        },
        {
          "text": "has",
          "correct": true,
          "feedback": "Yes. *Everyone* is singular."
        }
      ]
    },
    {
      "id": "have-has.p-subject",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The list of names ___ been lost.",
      "options": [
        {
          "text": "have",
          "feedback": "Not *names*: the *list*."
        },
        {
          "text": "having",
          "feedback": "Not complete."
        },
        {
          "text": "are",
          "feedback": "Wrong verb."
        },
        {
          "text": "has",
          "correct": true,
          "feedback": "Yes. The subject is *the list*."
        }
      ]
    },
    {
      "id": "have-has.p-and",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Neither the bus nor the train ___ arrived. My brother and I ___ waited an hour.",
      "options": [
        {
          "text": "have / has",
          "feedback": "The other way round."
        },
        {
          "text": "has / have",
          "correct": true,
          "feedback": "Yes. *neither… nor* with singular nouns: has; *X and I*: have."
        },
        {
          "text": "have / have",
          "feedback": "*Neither the bus nor the train* is singular here."
        },
        {
          "text": "has / has",
          "feedback": "*My brother and I* = we."
        }
      ]
    },
    {
      "id": "have-has.p-tap-she",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "My aunt [have] three cats.",
      "explanation": "*has*.",
      "form": "tap"
    },
    {
      "id": "have-has.p-tap-they",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "The students [has] finished.",
      "explanation": "*have*.",
      "form": "tap"
    },
    {
      "id": "have-has.p-tap-does",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "Does your phone [has] a camera?",
      "explanation": "*have*.",
      "form": "tap"
    },
    {
      "id": "have-has.p-tap-dont",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "It [don't] have a lid.",
      "explanation": "*doesn't*.",
      "form": "tap"
    },
    {
      "id": "have-has.p-tap-will",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "By June she will [has] saved enough.",
      "explanation": "*will have*.",
      "form": "tap"
    },
    {
      "id": "have-has.p-tap-each",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "Each of the rooms [have] a balcony.",
      "explanation": "*Each* is singular: *has*.",
      "form": "tap"
    },
    {
      "id": "have-has.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "have or has?",
      "columns": [
        "have",
        "has"
      ],
      "rows": [
        {
          "label": "I ___",
          "answer": [
            0
          ]
        },
        {
          "label": "the cat ___",
          "answer": [
            1
          ]
        },
        {
          "label": "we ___",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "he/she/it → has.",
      "form": "table"
    },
    {
      "id": "have-has.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "have or has?",
      "columns": [
        "have",
        "has"
      ],
      "rows": [
        {
          "label": "Nobody ___ called.",
          "answer": [
            1
          ]
        },
        {
          "label": "Did you ___ fun?",
          "answer": [
            0
          ]
        },
        {
          "label": "The children ___ gone.",
          "answer": [
            0
          ]
        },
        {
          "label": "The news ___ arrived.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Nobody, the news: singular.",
      "form": "table"
    },
    {
      "id": "have-has.p-sort-d",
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
          "label": "The box of toys have broken.",
          "answer": [
            1
          ]
        },
        {
          "label": "My parents and I have moved.",
          "answer": [
            0
          ]
        },
        {
          "label": "Does anyone has a pen?",
          "answer": [
            1
          ]
        },
        {
          "label": "Maths has always been my favourite.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Find the real subject.",
      "form": "table"
    },
    {
      "id": "have-has.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *He have a cold.*",
      "fields": [
        {
          "answers": [
            "He has a cold."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*has*.",
      "form": "fix"
    },
    {
      "id": "have-has.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *We has a test tomorrow.*",
      "fields": [
        {
          "answers": [
            "We have a test tomorrow."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*have*.",
      "form": "fix"
    },
    {
      "id": "have-has.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *Does she has any sisters?*",
      "fields": [
        {
          "answers": [
            "Does she have any sisters?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "After *does*: *have*.",
      "form": "fix"
    },
    {
      "id": "have-has.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *Everybody have finished.*",
      "fields": [
        {
          "answers": [
            "Everybody has finished."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Everybody* is singular.",
      "form": "fix"
    },
    {
      "id": "have-has.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *The bag of oranges have split.*",
      "fields": [
        {
          "answers": [
            "The bag of oranges has split."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "The subject is *the bag*.",
      "form": "fix"
    },
    {
      "id": "have-has.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *He doesn't has the keys, and she don't know where they are.*",
      "fields": [
        {
          "answers": [
            "He doesn't have the keys, and she doesn't know where they are."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*doesn't have*; *doesn't know*.",
      "form": "fix"
    },
    {
      "id": "have-has.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "When do we use *has* and when *have*? Give an example of each. [2]",
      "modelAnswer": "Has with he, she, it or one person or thing, e.g. She has a pen.\nHave with I, you, we, they or plurals, e.g. They have pens.",
      "form": "short"
    },
    {
      "id": "have-has.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is *Does she has a car?* wrong? Write the correct version. [2]",
      "modelAnswer": "After does, the main verb is the base form, because does already shows she.\nCorrect: Does she have a car?",
      "form": "short"
    },
    {
      "id": "have-has.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain why *The colour of the walls has faded* uses *has*, and give a tip for finding the subject. [3]",
      "modelAnswer": "The subject is the colour, which is singular.\nThe walls are part of the phrase describing it, not the subject.\nTip: ask who or what has faded, then replace it with he, she, it or they.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

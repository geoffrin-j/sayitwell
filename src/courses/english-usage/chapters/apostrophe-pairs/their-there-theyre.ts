import type { HighlightSegment, Topic } from "../../schema";

// General English, notes then a workshop (docs/english.md). Their / there / they're.

const MESSAGE: HighlightSegment[] = [
  { para: true, kind: "other", text: "My neighbours are moving to Canada next month.", note: "Correct: no sound-alikes here." },
  { idea: 1, kind: "idea", text: "There house has already been sold.", note: "Mistake: belonging, so **Their house**." },
  { idea: 2, kind: "idea", text: "Their going to live near the coast.", note: "Mistake: *they are* going, so **They're**." },
  { kind: "other", text: "Their children are excited about the snow.", note: "Correct: *their* children = the children belonging to them." },
  { para: true, idea: 3, kind: "idea", text: "They're is a good school close to there new flat.", note: "Two mistakes in one: **There is** a good school (not *they are is*), close to **their** new flat." },
  { kind: "other", text: "They're hoping we'll visit them there in the summer.", note: "Correct: *they're* = they are; *there* = in that place." },
  { idea: 4, kind: "idea", text: "I've never been their, so I'd love to go.", note: "Mistake: a place, so **there**." },
];

export const theirThereTheyre: Topic = {
  id: "their-there-theyre",
  title: "Their, there and they're",
  summary: "Choosing between their (belonging to them), there (a place, or there is / there are) and they're (they are), with a test and memory tricks for each.",
  minutes: 12,
  screens: [
    {
      type: "notes",
      sections: [
        {
          heading: "Three words, one sound",
          text: "- **their**: belonging to them. **Their** car is red. ✓\n- **there**: a place (*over there*), or the start of **there is / there are**. Put it **there**. **There** are three cats. ✓\n- **they're**: short for **they are**. **They're** late. ✓",
        },
        {
          heading: "The tests",
          text: "1. Can you say **they are**? → **they're**.\n2. Is it about a **place**, or does it start *there is / are / was / were*? → **there**.\n3. Is something **theirs**, belonging to them? → **their**.",
        },
        {
          heading: "Try the tests",
          tone: "example",
          text: "*___ dog sleeps over ___ because ___ out all day.*\n- *They are dog*? No. A place? No. Belongs to them? Yes → **Their** dog.\n- *over ___*: a place → **there**.\n- *because they are out* → **they're**.\n**Their dog sleeps over there because they're out all day.**",
        },
        {
          heading: "Memory tricks",
          tone: "tip",
          text: "- **there** has **here** inside it: both are places.\n- **their** has **heir** inside it: an heir owns things.\n- **they're**: the apostrophe replaces the **a** of *are*.",
        },
        {
          heading: "Common mistakes",
          tone: "mistake",
          text: "- *There bags* → **Their bags**\n- *Their coming* → **They're coming**\n- *I'll meet you their* → **there**\n- *Theirs a problem* → **There's a problem** (*theirs* means *belonging to them*)",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "their", meaning: "Belonging to them: their car." },
        { term: "there", meaning: "A place (over there), or there is / there are." },
        { term: "they're", meaning: "They are: they're late." },
      ],
      points: ["Test 1: they are? → they're.", "Test 2: place, or there is/are? → there.", "Test 3: belongs to them? → their."],
      mistakes: ["There bags", "Their coming", "meet you their", "Theirs a problem"],
      examTips: ["*there* contains *here*: both are about place."],
    },
    { type: "part", title: "Workshop", intro: "Choose, find the mistakes in a real message, then fix sentences yourself." },
    {
      type: "try",
      label: "Choose",
      question: {
        kind: "mcq",
        id: "their-there-theyre.w-are",
        question: "___ are twelve students in the club.",
        options: [
          { text: "There", correct: true, feedback: "Yes. *There are*." },
          { text: "Their", feedback: "Nothing belongs to anyone here." },
          { text: "They're", feedback: "*They are are*? No." },
          { text: "Theirs", feedback: "Means *belonging to them*." },
        ],
      },
    },
    {
      type: "try",
      label: "Choose",
      question: {
        kind: "mcq",
        id: "their-there-theyre.w-all",
        question: "Which sentence is correct?",
        options: [
          { text: "They're leaving their bikes there.", correct: true, feedback: "Yes. They are / belonging / place." },
          { text: "Their leaving there bikes they're.", feedback: "All three are swapped." },
          { text: "There leaving their bikes they're.", feedback: "*There leaving* and *they're* at the end are wrong." },
          { text: "They're leaving there bikes their.", feedback: "*there bikes* and *their* at the end are wrong." },
        ],
      },
    },
    {
      type: "highlight",
      id: "their-there-theyre.highlight",
      mode: "errors",
      prompt: "Here's a message. Tap every sentence with a **their / there / they're** mistake. There are 4.",
      segments: MESSAGE,
      ideas: ["There house → Their", "Their going → They're", "They're is… there new flat → There is… their", "been their → there"],
    },
    {
      type: "try",
      label: "Fix it",
      question: {
        kind: "typed",
        id: "their-there-theyre.w-fix1",
        question: "Correct the sentence and type it: *Their is a problem with there car.*",
        fields: [{ answers: ["There is a problem with their car.", "There's a problem with their car."], format: "sentence" }],
        explanation: "*There is*; *their car*.",
      },
    },
    {
      type: "try",
      label: "Fix it",
      question: {
        kind: "typed",
        id: "their-there-theyre.w-fix2",
        question: "Correct the sentence and type it: *There sure there team will win.*",
        fields: [{ answers: ["They're sure their team will win.", "They are sure their team will win."], format: "sentence" }],
        explanation: "*They are* sure; *their* team.",
      },
    },
    {
      type: "explain-it",
      id: "their-there-theyre.teach",
      prompt: "Teach it: how do you choose between their, there and they're?",
      modelAnswer:
        "Use they're only when you could say 'they are'. Use there for a place, as in 'over there', or to start 'there is' and 'there are'. Use their when something belongs to them, as in 'their car'. A memory trick: there contains here, which is also a place.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "their-there-theyre.exam-sort",
          question: "Which word fits each gap?",
          columns: ["their", "there", "they're"],
          rows: [
            { label: "___ was a loud bang.", answer: [1] },
            { label: "___ both doctors.", answer: [2] },
            { label: "We ate at ___ house.", answer: [0] },
            { label: "Leave it over ___.", answer: [1] },
          ],
          explanation: "they are → they're; place or there was → there; belonging → their.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "their-there-theyre.exam-tap",
          question: "Tap the wrong word.",
          text: "The players lifted [there] trophy.",
          explanation: "Belonging: *their trophy*.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "their-there-theyre.exam-fix",
          question: "Correct the sentence and type it: *Their are more chairs in the hall.*",
          fields: [{ answers: ["There are more chairs in the hall."], format: "sentence" }],
          explanation: "*There are*.",
        },
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "their-there-theyre.p-their",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The children forgot ___ coats.",
      "options": [
        {
          "text": "their",
          "correct": true,
          "feedback": "Yes. Belonging."
        },
        {
          "text": "they're",
          "feedback": "They are coats? No."
        },
        {
          "text": "there",
          "feedback": "A place."
        },
        {
          "text": "theirs",
          "feedback": "Not before a noun."
        }
      ]
    },
    {
      "id": "their-there-theyre.p-theyre",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "___ coming at six.",
      "options": [
        {
          "text": "There",
          "feedback": "A place."
        },
        {
          "text": "Their",
          "feedback": "Belonging."
        },
        {
          "text": "Theyre",
          "feedback": "Needs an apostrophe."
        },
        {
          "text": "They're",
          "correct": true,
          "feedback": "Yes. They are coming."
        }
      ]
    },
    {
      "id": "their-there-theyre.p-there-is",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "___ is a café on the corner.",
      "options": [
        {
          "text": "They're",
          "feedback": "They are is? No."
        },
        {
          "text": "Theirs",
          "feedback": "Belonging."
        },
        {
          "text": "There",
          "correct": true,
          "feedback": "Yes. *There is*."
        },
        {
          "text": "Their",
          "feedback": "Belonging."
        }
      ]
    },
    {
      "id": "their-there-theyre.p-place",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Put the boxes over ___.",
      "options": [
        {
          "text": "their",
          "feedback": "Belonging."
        },
        {
          "text": "there",
          "correct": true,
          "feedback": "Yes. A place."
        },
        {
          "text": "they're",
          "feedback": "They are? No."
        },
        {
          "text": "theyre",
          "feedback": "Not a word."
        }
      ]
    },
    {
      "id": "their-there-theyre.p-all",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which sentence is correct?",
      "options": [
        {
          "text": "Their's no doubt there proud of they're son.",
          "feedback": "All three wrong."
        },
        {
          "text": "Theirs no doubt they're proud of there son.",
          "feedback": "*Theirs* and *there son* are wrong."
        },
        {
          "text": "There's no doubt they're proud of their son.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "There's no doubt their proud of they're son.",
          "feedback": "*their proud* and *they're son* are wrong."
        }
      ]
    },
    {
      "id": "their-there-theyre.p-theirs",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The house on the left is ___.",
      "options": [
        {
          "text": "theirs",
          "correct": true,
          "feedback": "Yes. Belonging to them, with no noun after it: *theirs*."
        },
        {
          "text": "their's",
          "feedback": "Never an apostrophe."
        },
        {
          "text": "there's",
          "feedback": "There is? No."
        },
        {
          "text": "they'res",
          "feedback": "Not a word."
        }
      ]
    },
    {
      "id": "their-there-theyre.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "[There] dog barks all night.",
      "explanation": "*Their dog*.",
      "form": "tap"
    },
    {
      "id": "their-there-theyre.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "[Their] are two buses an hour.",
      "explanation": "*There are*.",
      "form": "tap"
    },
    {
      "id": "their-there-theyre.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "I think [their] lost.",
      "explanation": "*they're* (they are) lost.",
      "form": "tap"
    },
    {
      "id": "their-there-theyre.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "We stayed [their] for a week.",
      "explanation": "A place: *there*.",
      "form": "tap"
    },
    {
      "id": "their-there-theyre.p-tap-d1",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two wrong words.",
      "text": "[Their] going to sell [there] flat.",
      "explanation": "*They're going*; *their flat*.",
      "form": "tap"
    },
    {
      "id": "their-there-theyre.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "[Theirs] a mistake in this sentence.",
      "explanation": "*There's* (there is).",
      "form": "tap"
    },
    {
      "id": "their-there-theyre.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which word fits?",
      "columns": [
        "their",
        "there",
        "they're"
      ],
      "rows": [
        {
          "label": "___ happy.",
          "answer": [
            2
          ]
        },
        {
          "label": "___ phones",
          "answer": [
            0
          ]
        },
        {
          "label": "over ___",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "They are / belonging / place.",
      "form": "table"
    },
    {
      "id": "their-there-theyre.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Which word fits?",
      "columns": [
        "their",
        "there",
        "they're"
      ],
      "rows": [
        {
          "label": "___ were no tickets left.",
          "answer": [
            1
          ]
        },
        {
          "label": "___ not answering.",
          "answer": [
            2
          ]
        },
        {
          "label": "I like ___ garden.",
          "answer": [
            0
          ]
        },
        {
          "label": "Is anyone ___?",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "there were; they're not; their garden; a place.",
      "form": "table"
    },
    {
      "id": "their-there-theyre.p-sort-d",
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
          "label": "They're parents are teachers.",
          "answer": [
            1
          ]
        },
        {
          "label": "There's no time left.",
          "answer": [
            0
          ]
        },
        {
          "label": "The choice is theirs.",
          "answer": [
            0
          ]
        },
        {
          "label": "Their was a storm.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Apply the three tests.",
      "form": "table"
    },
    {
      "id": "their-there-theyre.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *There cat is black.*",
      "fields": [
        {
          "answers": [
            "Their cat is black."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Their*.",
      "form": "fix"
    },
    {
      "id": "their-there-theyre.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *Their late again.*",
      "fields": [
        {
          "answers": [
            "They're late again.",
            "They are late again."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*They're*.",
      "form": "fix"
    },
    {
      "id": "their-there-theyre.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *Their is a letter for you.*",
      "fields": [
        {
          "answers": [
            "There is a letter for you.",
            "There's a letter for you."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*There is*.",
      "form": "fix"
    },
    {
      "id": "their-there-theyre.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *I left my bag their.*",
      "fields": [
        {
          "answers": [
            "I left my bag there."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "A place: *there*.",
      "form": "fix"
    },
    {
      "id": "their-there-theyre.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *There parents say their not coming.*",
      "fields": [
        {
          "answers": [
            "Their parents say they're not coming.",
            "Their parents say they are not coming."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Their parents*; *they're not*.",
      "form": "fix"
    },
    {
      "id": "their-there-theyre.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *Theirs a gap between they're house and our's.*",
      "fields": [
        {
          "answers": [
            "There's a gap between their house and ours.",
            "There is a gap between their house and ours."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*There's*; *their house*; *ours*.",
      "form": "fix"
    },
    {
      "id": "their-there-theyre.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is the difference between *their* and *they're*? Give an example of each. [2]",
      "modelAnswer": "Their shows belonging, e.g. their house.\nThey're is short for they are, e.g. They're late.",
      "form": "short"
    },
    {
      "id": "their-there-theyre.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give a memory trick for *there*, and two ways it is used. [2]",
      "modelAnswer": "There contains here, which is also a place.\nIt is used for places (over there) and to start there is / there are.",
      "form": "short"
    },
    {
      "id": "their-there-theyre.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain why *There's* and *Theirs* are easily confused, and when to use each. [3]",
      "modelAnswer": "They sound the same but mean different things.\nThere's is short for there is or there has, e.g. There's a problem.\nTheirs means belonging to them, used without a noun, e.g. The house is theirs.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

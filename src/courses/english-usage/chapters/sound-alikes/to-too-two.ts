import type { HighlightSegment, Topic } from "../../schema";

// General English, notes then a workshop (docs/english.md). To / too / two; than / then.

const MESSAGE: HighlightSegment[] = [
  { para: true, kind: "other", text: "We went to the new pizza place last night.", note: "Correct: *to* = direction." },
  { idea: 1, kind: "idea", text: "It was to busy to get a table at first.", note: "Mistake: *excessively* busy, so **too busy**. (The second *to* is correct.)" },
  { kind: "other", text: "We waited for about twenty minutes, then we sat by the window.", note: "Correct: *then* = next." },
  { idea: 2, kind: "idea", text: "I ordered too pizzas because my brother was coming two.", note: "Two mistakes: **two pizzas** (the number) and coming **too** (also)." },
  { para: true, idea: 3, kind: "idea", text: "The pizzas were even better then the ones at our usual place.", note: "Mistake: comparing, so **better than**." },
  { kind: "other", text: "They cost more than we expected, but it was worth it.", note: "Correct: *more than* (comparison)." },
  { idea: 4, kind: "idea", text: "We were so full that we decided too walk home.", note: "Mistake: *to* + verb, so **decided to walk**." },
];

export const toTooTwo: Topic = {
  id: "to-too-two",
  title: "To, too and two; than and then",
  summary: "Choosing between to (direction, or to + verb), too (also, or more than enough) and two (the number); and between than (comparing) and then (time, next, or as a result).",
  minutes: 12,
  screens: [
    {
      type: "notes",
      sections: [
        {
          heading: "To, too and two",
          text: "- **to**: direction, or before a verb. Go **to** school. I want **to** eat. ✓\n- **too**: **also**, or **more than enough**. I'm coming **too**. It's **too** hot. ✓\n- **two**: the number **2**. **Two** tickets. ✓",
        },
        {
          heading: "Than and then",
          text: "- **than**: for **comparing**. Taller **than**, more **than**, rather **than**. ✓\n- **then**: **time** or **next** (*first… then…*), **at that time**, or **as a result** (*if… then…*). We ate, **then** we left. ✓\n- ✗ *better then* → **better than**.",
        },
        {
          heading: "Try it",
          tone: "example",
          text: "*I have ___ go ___ the shop ___ buy ___ eggs, ___ I'll be home. It's ___ late for coffee; I'd rather have tea ___ coffee.*\n**I have to go to the shop to buy two eggs, then I'll be home. It's too late for coffee; I'd rather have tea than coffee.**",
        },
        {
          heading: "Memory tricks",
          tone: "tip",
          text: "- **too** has **too many o's**: it means *more than enough* (or *also*).\n- **two** shares its **w** with **tw**elve, **tw**enty, **tw**in.\n- **than** and comp**a**re both have an **a**; **then** and wh**e**n both have an **e**.",
        },
        {
          heading: "Common mistakes",
          tone: "mistake",
          text: "- *to much* → **too much**\n- *me to* (also) → **me too**\n- *faster then* → **faster than**\n- *too eat* → **to eat**",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "to", meaning: "Direction (to school) or before a verb (to eat)." },
        { term: "too", meaning: "Also, or more than enough: me too; too hot." },
        { term: "two", meaning: "The number 2." },
        { term: "than / then", meaning: "than = comparing; then = time, next, or as a result." },
      ],
      points: ["too = also / too much.", "Comparing? than. Next or at that time? then."],
      mistakes: ["to much", "me to", "faster then", "too eat"],
      examTips: ["Can you swap in *also* or *very much*? Then it's *too*."],
    },
    { type: "part", title: "Workshop", intro: "Choose, find the mistakes in a real message, then fix sentences yourself." },
    {
      type: "try",
      label: "Choose",
      question: {
        kind: "mcq",
        id: "to-too-two.w-too",
        question: "This soup is ___ salty ___ eat.",
        options: [
          { text: "too / to", correct: true, feedback: "Yes. *too* = more than enough; *to* + verb." },
          { text: "to / too", feedback: "The other way round." },
          { text: "two / to", feedback: "*two* is the number." },
          { text: "too / too", feedback: "The second must be *to* before a verb." },
        ],
      },
    },
    {
      type: "try",
      label: "Choose",
      question: {
        kind: "mcq",
        id: "to-too-two.w-than",
        question: "She is older ___ her brother.",
        options: [
          { text: "than", correct: true, feedback: "Yes. Comparing." },
          { text: "then", feedback: "*then* is about time." },
          { text: "that", feedback: "Doesn't compare." },
          { text: "to", feedback: "*older to* is wrong." },
        ],
      },
    },
    {
      type: "highlight",
      id: "to-too-two.highlight",
      mode: "errors",
      prompt: "Here's a message. Tap every sentence with a **to / too / two / than / then** mistake. There are 4.",
      segments: MESSAGE,
      ideas: ["to busy → too busy", "too pizzas… coming two → two pizzas… too", "better then → better than", "decided too walk → to walk"],
    },
    {
      type: "try",
      label: "Fix it",
      question: {
        kind: "typed",
        id: "to-too-two.w-fix1",
        question: "Correct the sentence and type it: *I ate to much cake, and my sister did to.*",
        fields: [{ answers: ["I ate too much cake, and my sister did too."], format: "sentence" }],
        explanation: "*too much*; *did too* (also).",
      },
    },
    {
      type: "try",
      label: "Fix it",
      question: {
        kind: "typed",
        id: "to-too-two.w-fix2",
        question: "Correct the sentence and type it: *The train is faster then the bus.*",
        fields: [{ answers: ["The train is faster than the bus."], format: "sentence" }],
        explanation: "Comparing: *than*.",
      },
    },
    {
      type: "explain-it",
      id: "to-too-two.teach",
      prompt: "Teach it: how do you choose between to, too and two, and between than and then?",
      modelAnswer:
        "Use two for the number 2. Use too when you mean also or more than enough, as in 'me too' or 'too hot'. Use to for direction or before a verb, as in 'go to school' or 'want to eat'. Use than when comparing, as in 'taller than', and then for time or what comes next, as in 'we ate, then we left'.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "to-too-two.exam-sort",
          question: "Which word fits each gap?",
          columns: ["to", "too", "two"],
          rows: [
            { label: "I need ___ more minutes.", answer: [2] },
            { label: "Can I come ___?", answer: [1] },
            { label: "We drove ___ the airport.", answer: [0] },
            { label: "The box is ___ heavy.", answer: [1] },
          ],
          explanation: "Number: two. Also / more than enough: too. Direction: to.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "to-too-two.exam-tap",
          question: "Tap the wrong word.",
          text: "I'd rather walk [then] wait for the bus.",
          explanation: "*rather… than*: comparing.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "to-too-two.exam-fix",
          question: "Correct the sentence and type it: *First we cooked, than we ate.*",
          fields: [{ answers: ["First we cooked, then we ate."], format: "sentence" }],
          explanation: "Next in time: *then*.",
        },
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "to-too-two.p-too",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Can I come ___?",
      "options": [
        {
          "text": "to",
          "feedback": "Direction or before a verb."
        },
        {
          "text": "two",
          "feedback": "The number."
        },
        {
          "text": "too",
          "correct": true,
          "feedback": "Yes. Also."
        },
        {
          "text": "tow",
          "feedback": "To pull."
        }
      ]
    },
    {
      "id": "to-too-two.p-two",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "I have ___ sisters.",
      "options": [
        {
          "text": "too",
          "feedback": "No."
        },
        {
          "text": "tu",
          "feedback": "Not a word."
        },
        {
          "text": "two",
          "correct": true,
          "feedback": "Yes. The number."
        },
        {
          "text": "to",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "to-too-two.p-than",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "This test was harder ___ the last one.",
      "options": [
        {
          "text": "that",
          "feedback": "Doesn't compare."
        },
        {
          "text": "than",
          "correct": true,
          "feedback": "Yes. Comparing."
        },
        {
          "text": "to",
          "feedback": "No."
        },
        {
          "text": "then",
          "feedback": "Time."
        }
      ]
    },
    {
      "id": "to-too-two.p-then",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Finish your homework, ___ you can play.",
      "options": [
        {
          "text": "to",
          "feedback": "No."
        },
        {
          "text": "too",
          "feedback": "No."
        },
        {
          "text": "then",
          "correct": true,
          "feedback": "Yes. Next."
        },
        {
          "text": "than",
          "feedback": "Comparing."
        }
      ]
    },
    {
      "id": "to-too-two.p-too-to",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "It's ___ cold ___ swim.",
      "options": [
        {
          "text": "too / to",
          "correct": true,
          "feedback": "Yes. More than enough; to + verb."
        },
        {
          "text": "to / too",
          "feedback": "Swapped."
        },
        {
          "text": "too / too",
          "feedback": "Second must be *to*."
        },
        {
          "text": "two / to",
          "feedback": "*two* is the number."
        }
      ]
    },
    {
      "id": "to-too-two.p-rather",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I'd rather to read than watch TV.",
          "feedback": "No *to* after *rather*."
        },
        {
          "text": "I'd rather read than watch TV.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I'd rather read too watch TV.",
          "feedback": "Wrong word."
        },
        {
          "text": "I'd rather read then watch TV.",
          "feedback": "*rather… than*."
        }
      ]
    },
    {
      "id": "to-too-two.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "This bag is [to] heavy.",
      "explanation": "*too heavy*.",
      "form": "tap"
    },
    {
      "id": "to-too-two.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "We walked [too] the station.",
      "explanation": "*to the station*.",
      "form": "tap"
    },
    {
      "id": "to-too-two.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "She is taller [then] me.",
      "explanation": "*than*.",
      "form": "tap"
    },
    {
      "id": "to-too-two.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "I ate [two] much at lunch.",
      "explanation": "*too much*.",
      "form": "tap"
    },
    {
      "id": "to-too-two.p-tap-d1",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two wrong words.",
      "text": "I want [too] go [to].",
      "explanation": "*to go*; *too* (also).",
      "form": "tap"
    },
    {
      "id": "to-too-two.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "If you're tired, [than] you should rest.",
      "explanation": "*If… then*.",
      "form": "tap"
    },
    {
      "id": "to-too-two.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "to, too or two?",
      "columns": [
        "to",
        "too",
        "two"
      ],
      "rows": [
        {
          "label": "___ o'clock",
          "answer": [
            2
          ]
        },
        {
          "label": "me ___",
          "answer": [
            1
          ]
        },
        {
          "label": "go ___ bed",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "number / also / direction.",
      "form": "table"
    },
    {
      "id": "to-too-two.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "than or then?",
      "columns": [
        "than",
        "then"
      ],
      "rows": [
        {
          "label": "more ___ ten",
          "answer": [
            0
          ]
        },
        {
          "label": "back ___, phones were rare",
          "answer": [
            1
          ]
        },
        {
          "label": "better ___ ever",
          "answer": [
            0
          ]
        },
        {
          "label": "and ___ it rained",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Comparing / time.",
      "form": "table"
    },
    {
      "id": "to-too-two.p-sort-d",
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
          "label": "It's too late to call.",
          "answer": [
            0
          ]
        },
        {
          "label": "He's older then me.",
          "answer": [
            1
          ]
        },
        {
          "label": "I need two more chairs.",
          "answer": [
            0
          ]
        },
        {
          "label": "She wants to come to.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "*come too*; *older than*.",
      "form": "table"
    },
    {
      "id": "to-too-two.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *I like pizza to.*",
      "fields": [
        {
          "answers": [
            "I like pizza too."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Also: *too*.",
      "form": "fix"
    },
    {
      "id": "to-too-two.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *We need too more players.*",
      "fields": [
        {
          "answers": [
            "We need two more players."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "The number: *two*.",
      "form": "fix"
    },
    {
      "id": "to-too-two.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *My phone is newer then yours.*",
      "fields": [
        {
          "answers": [
            "My phone is newer than yours."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*than*.",
      "form": "fix"
    },
    {
      "id": "to-too-two.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *It's to noisy in here.*",
      "fields": [
        {
          "answers": [
            "It's too noisy in here."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*too noisy*.",
      "form": "fix"
    },
    {
      "id": "to-too-two.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *First we went too the market, than we had lunch.*",
      "fields": [
        {
          "answers": [
            "First we went to the market, then we had lunch."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*to the market*; *then*.",
      "form": "fix"
    },
    {
      "id": "to-too-two.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *There are to many people here, more then last year.*",
      "fields": [
        {
          "answers": [
            "There are too many people here, more than last year."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*too many*; *more than*.",
      "form": "fix"
    },
    {
      "id": "to-too-two.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What are the two meanings of *too*? Give an example of each. [2]",
      "modelAnswer": "Also, e.g. I'm coming too.\nMore than enough, e.g. It's too hot.",
      "form": "short"
    },
    {
      "id": "to-too-two.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "When do we use *than* and when *then*? Give an example of each. [2]",
      "modelAnswer": "Than is used for comparing, e.g. taller than me.\nThen is used for time or what comes next, e.g. we ate, then we left.",
      "form": "short"
    },
    {
      "id": "to-too-two.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give a memory trick for each of *too*, *two* and *than*. [3]",
      "modelAnswer": "Too has too many o's, meaning more than enough.\nTwo shares its w with twelve, twenty and twin.\nThan and compare both have an a.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

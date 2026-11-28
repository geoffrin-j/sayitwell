import type { HighlightSegment, Topic } from "../../schema";

// General English, notes then a workshop (docs/english.md). Lose / loose; advice / advise; practice / practise (British).

const MESSAGE: HighlightSegment[] = [
  { para: true, kind: "other", text: "Here's some advice for your first match.", note: "Correct: *advice* = noun." },
  { idea: 1, kind: "idea", text: "Bring a spare pair of socks in case you loose one.", note: "Mistake: a verb meaning *fail to keep*, so **lose**: *in case you lose one*." },
  { idea: 2, kind: "idea", text: "Your boots should not feel lose.", note: "Mistake: an adjective meaning *not tight*, so **loose**." },
  { kind: "other", text: "Don't worry if you lose; everyone does at first.", note: "Correct: *lose* = not win." },
  { para: true, idea: 3, kind: "idea", text: "I would advice you to arrive early.", note: "Mistake: a verb, so **advise** (with an *s*)." },
  { idea: 4, kind: "idea", text: "Try to practice your passing every day.", note: "Mistake: in British English the verb is **practise** (*s*); the noun is *practice*." },
  { kind: "other", text: "Football practice starts at four on Saturdays.", note: "Correct: *practice* = noun." },
];

export const loseLoose: Topic = {
  id: "lose-loose",
  title: "Lose or loose? Advice or advise?",
  summary: "Choosing between lose (a verb: fail to keep, or not win) and loose (an adjective: not tight), and between noun and verb pairs that differ by one letter: advice/advise, and in British spelling practice/practise and licence/license.",
  minutes: 12,
  screens: [
    {
      type: "notes",
      sections: [
        {
          heading: "Lose or loose?",
          text: "- **lose** (one *o*, rhymes with *shoes*): a **verb**: to fail to keep, or not to win. Don't **lose** your keys. We might **lose** the match. ✓\n- **loose** (two *o*'s, rhymes with *goose*): an **adjective**: not tight, not fixed. This shirt is **loose**. A **loose** tooth. ✓",
        },
        {
          heading: "Noun with c, verb with s",
          text: "- **advice** (noun, ends in a *s* sound): She gave me good **advice**. ✓\n- **advise** (verb, ends in a *z* sound): I **advise** you to rest. ✓\nIn **British** spelling, the same pattern works for:\n- **practice** (noun) / **practise** (verb): football **practice**; **practise** the piano.\n- **licence** (noun) / **license** (verb): a driving **licence**; **licensed** to sell food.",
        },
        {
          heading: "Try it",
          tone: "example",
          text: "*If you ___ weight, your jeans will feel ___.* → a verb, then an adjective → **lose**, **loose**.\n*Can you ___ me? I need some ___.* → verb, then noun → **advise**, **advice**.",
        },
        {
          heading: "Memory tricks",
          tone: "tip",
          text: "- **Loose** has **lots of o's**, like a loose, baggy shirt; **lose** has **lost** an *o*.\n- **ice** is a thing (a noun): adv**ice**, pract**ice**, lic**ence**.",
        },
        {
          heading: "Common mistakes",
          tone: "mistake",
          text: "- *Don't loose it* → **lose**\n- *The handle is lose* → **loose**\n- *Can you advice me?* → **advise**\n- *Some good advise* → **advice**",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "lose / loose", meaning: "lose = verb (fail to keep, not win); loose = adjective (not tight)." },
        { term: "advice / advise", meaning: "advice = noun; advise = verb." },
        { term: "practice / practise", meaning: "British: practice = noun; practise = verb (also licence / license)." },
      ],
      points: ["Doing it? The verb (lose, advise, practise).", "A thing? The noun with c (advice, practice)."],
      mistakes: ["don't loose it", "the handle is lose", "can you advice me", "some advise"],
      examTips: ["Put *a* or *some* before it: if that works, it's the noun (*some advice*)."],
    },
    { type: "part", title: "Workshop", intro: "Choose, find the mistakes in a real message, then fix sentences yourself." },
    {
      type: "try",
      label: "Choose",
      question: {
        kind: "mcq",
        id: "lose-loose.w-loose",
        question: "One of the screws is ___, so the shelf wobbles.",
        options: [
          { text: "loose", correct: true, feedback: "Yes. Not tight: adjective." },
          { text: "lose", feedback: "*lose* is a verb." },
          { text: "lost", feedback: "A lost screw would be missing, not wobbly." },
          { text: "loss", feedback: "A noun meaning *something lost*." },
        ],
      },
    },
    {
      type: "try",
      label: "Choose",
      question: {
        kind: "mcq",
        id: "lose-loose.w-advise",
        question: "Doctors ___ drinking plenty of water.",
        options: [
          { text: "advise", correct: true, feedback: "Yes. A verb." },
          { text: "advice", feedback: "*advice* is the noun." },
          { text: "advices", feedback: "*Advice* has no plural." },
          { text: "adviced", feedback: "Not a word." },
        ],
      },
    },
    {
      type: "highlight",
      id: "lose-loose.highlight",
      mode: "errors",
      prompt: "Here's a coach's message. Tap every sentence with a **lose / loose / advice / advise / practice / practise** mistake. There are 4.",
      segments: MESSAGE,
      ideas: ["you loose one → lose", "feel lose → loose", "would advice → advise", "to practice (verb) → practise"],
    },
    {
      type: "try",
      label: "Fix it",
      question: {
        kind: "typed",
        id: "lose-loose.w-fix1",
        question: "Correct the sentence and type it: *If we loose this game, we're out.*",
        fields: [{ answers: ["If we lose this game, we're out."], format: "sentence" }],
        explanation: "Not win: *lose*.",
      },
    },
    {
      type: "try",
      label: "Fix it",
      question: {
        kind: "typed",
        id: "lose-loose.w-fix2",
        question: "Correct the sentence and type it: *Thanks for the advise.*",
        fields: [{ answers: ["Thanks for the advice."], format: "sentence" }],
        explanation: "A noun after *the*: *advice*.",
      },
    },
    {
      type: "explain-it",
      id: "lose-loose.teach",
      prompt: "Teach it: how do you choose between lose and loose, and between advice and advise?",
      modelAnswer:
        "Lose is a verb meaning to fail to keep something or not to win, while loose is an adjective meaning not tight. Advice is the noun, a thing you give, and advise is the verb, what you do. In British spelling the same noun and verb pattern works for practice and practise, and licence and license: the noun has a c, the verb has an s.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "lose-loose.exam-sort",
          question: "Which word fits each gap?",
          columns: ["lose", "loose", "advice", "advise"],
          rows: [
            { label: "My belt is too ___.", answer: [1] },
            { label: "Can I ask your ___?", answer: [2] },
            { label: "Try not to ___ your ticket.", answer: [0] },
            { label: "I ___ you to wait.", answer: [3] },
          ],
          explanation: "Not tight: loose. A thing: advice. Fail to keep: lose. Doing it: advise.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "lose-loose.exam-tap",
          question: "Tap the wrong word.",
          text: "She needs to [practice] her speech before Friday.",
          explanation: "British spelling: the verb is *practise*.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "lose-loose.exam-fix",
          question: "Correct the sentence and type it: *Be careful not to loose your phone.*",
          fields: [{ answers: ["Be careful not to lose your phone."], format: "sentence" }],
          explanation: "Verb: *lose*.",
        },
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "lose-loose.p-lose",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Don't ___ your passport.",
      "options": [
        {
          "text": "loose",
          "feedback": "An adjective."
        },
        {
          "text": "loss",
          "feedback": "A noun."
        },
        {
          "text": "lose",
          "correct": true,
          "feedback": "Yes. A verb."
        },
        {
          "text": "lost",
          "feedback": "Wrong form after *don't*."
        }
      ]
    },
    {
      "id": "lose-loose.p-loose",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "My shoelace is ___.",
      "options": [
        {
          "text": "loss",
          "feedback": "A noun."
        },
        {
          "text": "loose",
          "correct": true,
          "feedback": "Yes. Not tight."
        },
        {
          "text": "lost",
          "feedback": "Missing, not untied."
        },
        {
          "text": "lose",
          "feedback": "A verb."
        }
      ]
    },
    {
      "id": "lose-loose.p-advice",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Can you give me some ___?",
      "options": [
        {
          "text": "advice",
          "correct": true,
          "feedback": "Yes. A noun."
        },
        {
          "text": "advise",
          "feedback": "A verb."
        },
        {
          "text": "adviced",
          "feedback": "Not a word."
        },
        {
          "text": "advices",
          "feedback": "No plural."
        }
      ]
    },
    {
      "id": "lose-loose.p-advise",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "I ___ you to book early.",
      "options": [
        {
          "text": "advices",
          "feedback": "Not a word."
        },
        {
          "text": "advize",
          "feedback": "Not British spelling."
        },
        {
          "text": "advice",
          "feedback": "A noun."
        },
        {
          "text": "advise",
          "correct": true,
          "feedback": "Yes. A verb."
        }
      ]
    },
    {
      "id": "lose-loose.p-practise",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In British English, which is correct?",
      "options": [
        {
          "text": "I practise the violin every day.",
          "correct": true,
          "feedback": "Yes. Verb: *practise*."
        },
        {
          "text": "I practice the violin every day.",
          "feedback": "British verb: *practise*."
        },
        {
          "text": "I practising violin daily.",
          "feedback": "Missing *am*."
        },
        {
          "text": "I practise the violin every day at violin practise.",
          "feedback": "The noun is *practice*."
        }
      ]
    },
    {
      "id": "lose-loose.p-licence",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In British English, which is correct?",
      "options": [
        {
          "text": "She has a driving licens.",
          "feedback": "Misspelt."
        },
        {
          "text": "She has a driving license.",
          "feedback": "British noun: *licence*."
        },
        {
          "text": "She has a driving lisence.",
          "feedback": "Misspelt."
        },
        {
          "text": "She has a driving licence.",
          "correct": true,
          "feedback": "Yes. Noun: *licence*."
        }
      ]
    },
    {
      "id": "lose-loose.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "Try not to [loose] the game.",
      "explanation": "*lose*.",
      "form": "tap"
    },
    {
      "id": "lose-loose.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "This jumper is too [lose].",
      "explanation": "*loose*.",
      "form": "tap"
    },
    {
      "id": "lose-loose.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "Thanks for your [advise].",
      "explanation": "*advice*.",
      "form": "tap"
    },
    {
      "id": "lose-loose.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "The doctor [adviced] rest.",
      "explanation": "*advised*.",
      "form": "tap"
    },
    {
      "id": "lose-loose.p-tap-d1",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two wrong words.",
      "text": "If you [loose] weight, your belt will feel [lose].",
      "explanation": "*lose*; *loose*.",
      "form": "tap"
    },
    {
      "id": "lose-loose.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word (British spelling).",
      "text": "Choir [practise] is on Tuesday.",
      "explanation": "Noun: *practice*.",
      "form": "tap"
    },
    {
      "id": "lose-loose.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "lose or loose?",
      "columns": [
        "lose",
        "loose"
      ],
      "rows": [
        {
          "label": "a ___ tooth",
          "answer": [
            1
          ]
        },
        {
          "label": "___ your way",
          "answer": [
            0
          ]
        },
        {
          "label": "___ the match",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Adjective / verb.",
      "form": "table"
    },
    {
      "id": "lose-loose.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "advice or advise?",
      "columns": [
        "advice",
        "advise"
      ],
      "rows": [
        {
          "label": "a piece of ___",
          "answer": [
            0
          ]
        },
        {
          "label": "I'd ___ against it",
          "answer": [
            1
          ]
        },
        {
          "label": "useful ___",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Noun / verb.",
      "form": "table"
    },
    {
      "id": "lose-loose.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Noun or verb (British spelling)?",
      "columns": [
        "Noun",
        "Verb"
      ],
      "rows": [
        {
          "label": "practice",
          "answer": [
            0
          ]
        },
        {
          "label": "practise",
          "answer": [
            1
          ]
        },
        {
          "label": "licence",
          "answer": [
            0
          ]
        },
        {
          "label": "license",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Noun with c, verb with s.",
      "form": "table"
    },
    {
      "id": "lose-loose.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *I always loose my keys.*",
      "fields": [
        {
          "answers": [
            "I always lose my keys."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*lose*.",
      "form": "fix"
    },
    {
      "id": "lose-loose.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *The dog got lose.*",
      "fields": [
        {
          "answers": [
            "The dog got loose."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*loose*.",
      "form": "fix"
    },
    {
      "id": "lose-loose.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *She gave me good advise.*",
      "fields": [
        {
          "answers": [
            "She gave me good advice."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*advice*.",
      "form": "fix"
    },
    {
      "id": "lose-loose.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *What would you advice?*",
      "fields": [
        {
          "answers": [
            "What would you advise?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*advise*.",
      "form": "fix"
    },
    {
      "id": "lose-loose.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence (British spelling) and type it: *I need to practice more before band practise.*",
      "fields": [
        {
          "answers": [
            "I need to practise more before band practice."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Verb *practise*; noun *practice*.",
      "form": "fix"
    },
    {
      "id": "lose-loose.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *If the screw is lose, you might loose the handle.*",
      "fields": [
        {
          "answers": [
            "If the screw is loose, you might lose the handle."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*loose*; *lose*.",
      "form": "fix"
    },
    {
      "id": "lose-loose.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is the difference between *lose* and *loose*? Give an example of each. [2]",
      "modelAnswer": "Lose is a verb meaning to fail to keep or not to win, e.g. Don't lose your keys.\nLoose is an adjective meaning not tight, e.g. a loose shirt.",
      "form": "short"
    },
    {
      "id": "lose-loose.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain the difference between *advice* and *advise*, including how they sound. [2]",
      "modelAnswer": "Advice is the noun, ending in an s sound, e.g. some advice.\nAdvise is the verb, ending in a z sound, e.g. I advise you to rest.",
      "form": "short"
    },
    {
      "id": "lose-loose.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "In British English, explain the pattern shared by advice/advise, practice/practise and licence/license. [3]",
      "modelAnswer": "In each pair, the noun is spelt with a c.\nThe verb is spelt with an s.\nFor example, football practice is the noun, and to practise the piano is the verb.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

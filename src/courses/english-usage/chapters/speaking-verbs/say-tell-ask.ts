import type { HighlightSegment, Topic } from "../../schema";

// General English, notes then a workshop (docs/english.md). Say / tell / ask, including reported questions.

const MESSAGE: HighlightSegment[] = [
  { para: true, idea: 1, kind: "idea", text: "Yesterday my brother said me that the match was cancelled.", note: "Mistake: *said me*. Use **told me** (tell + person), or **said that** with no person." },
  { kind: "other", text: "I asked him why it was cancelled.", note: "Correct: *ask* + person + question word, with normal word order." },
  { idea: 2, kind: "idea", text: "He told that the pitch was flooded.", note: "Mistake: *told that* with no person. Use **said that**, or **told me that**." },
  { idea: 3, kind: "idea", text: "Then he asked to me if I wanted to watch a film instead.", note: "Mistake: *asked to me*. Use **asked me**: no *to* before the person." },
  { kind: "other", text: "I said yes and told him a joke about the weather.", note: "Correct: *say yes*; *tell a joke*." },
  { para: true, idea: 4, kind: "idea", text: "Mum asked where were we going.", note: "Mistake: question word order in a reported question. Use **asked where we were going**." },
  { kind: "other", text: "We told her the truth: we were going to the cinema.", note: "Correct: *tell the truth* is a fixed phrase." },
  { kind: "other", text: "She said that we should be home by nine.", note: "Correct: *say that…* needs no person." },
];

export const sayTellAsk: Topic = {
  id: "say-tell-ask",
  title: "Say, tell and ask",
  summary: "When to use say, tell and ask: say + the words, tell + a person, ask + a question or request; fixed phrases with tell; and the word order of reported questions (she asked where we were going).",
  minutes: 12,
  screens: [
    {
      type: "notes",
      sections: [
        {
          heading: "Say: the words",
          text: "**Say** focuses on the words. You don't need a person after it.\n- She **said** (that) she was tired. ✓\n- He **said** hello / yes / sorry. ✓\n- If you add a person, use **to**: He **said** sorry **to** me. ✓\n- ✗ *She said me she was tired.*",
        },
        {
          heading: "Tell: a person",
          text: "**Tell** is followed by the **person** you're speaking to.\n- She **told me** (that) she was tired. ✓\n- He **told us** to wait. ✓ (tell + person + *to* + verb, for instructions)\n- ✗ *He told that he was tired.* (no person: use *said*)\n**Fixed phrases with tell** (no person needed): tell **the truth**, tell **a lie**, tell **a story**, tell **a joke**, tell **the time**, tell **the difference**.",
        },
        {
          heading: "Ask: questions and requests",
          text: "- **ask** (someone) a question: She **asked me** a question. ✓\n- **ask** someone **to** do something: He **asked us to** sit down. ✓\n- **ask for** something: I **asked for** the bill. ✓\n- **ask if / whether**: She **asked if** I was ready. ✓\n- ✗ *He asked to me…* (no *to* before the person)",
        },
        {
          heading: "Reported questions",
          tone: "example",
          text: "When you report a question, it becomes a normal statement: **subject before verb**, no question mark, no *do/does/did*.\n- \"Where **are you** going?\" → She asked where **we were** going. ✓\n- \"What time **does** the film **start**?\" → He asked what time the film **started**. ✓\n- ✗ *She asked where were we going.*",
        },
        {
          heading: "Memory trick",
          tone: "tip",
          text: "- You **tell** a **person**; you **say** **words**.\n- If you can put *me* / *him* / *us* straight after it, the verb is **tell** or **ask**, never **say**.",
        },
        {
          heading: "Common mistakes",
          tone: "mistake",
          text: "- *said me* → **told me**\n- *told that* → **said that** (or **told me that**)\n- *asked to him* → **asked him**\n- *asked where was he* → **asked where he was**",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "say", meaning: "Give the words: say (that)…, say hello, say sorry to someone." },
        { term: "tell", meaning: "Speak to a person: tell me (that)…, tell us to wait; tell the truth / a lie / a story / a joke." },
        { term: "ask", meaning: "Question or request: ask me a question, ask us to sit, ask for the bill, ask if…" },
      ],
      points: [
        "tell + person; say + words (to + person if needed).",
        "No *to* before the person after *ask* or *tell*.",
        "Reported questions use statement order: she asked where we were going.",
      ],
      mistakes: ["said me", "told that (with no person)", "asked to him", "asked where were we"],
      examTips: ["Can you put *me* straight after the verb? Then it's tell or ask, not say."],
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
        id: "say-tell-ask.w-told",
        question: "She ___ me the bus would be late.",
        options: [
          { text: "told", correct: true, feedback: "Yes. A person (*me*) follows, so it's *tell*." },
          { text: "said", feedback: "*Said* can't take *me* straight after it: *said to me*, or *told me*." },
          { text: "asked", feedback: "She's giving information, not asking." },
          { text: "spoke", feedback: "*Spoke* doesn't report what someone said like this." },
        ],
      },
    },
    {
      type: "try",
      label: "Choose",
      question: {
        kind: "mcq",
        id: "say-tell-ask.w-order",
        question: "Which reported question is correct?",
        options: [
          { text: "He asked what time the shop closed.", correct: true, feedback: "Yes. Statement order, no *does*." },
          { text: "He asked what time does the shop close.", feedback: "Reported questions don't use *does* or question order." },
          { text: "He asked what time did the shop close.", feedback: "No *did*: *what time the shop closed*." },
          { text: "He asked to me what time the shop closed.", feedback: "No *to* before the person: *asked me*." },
        ],
      },
    },
    {
      type: "highlight",
      id: "say-tell-ask.highlight",
      mode: "errors",
      prompt: "Here's a message from a student. Tap every sentence with a **say / tell / ask** mistake. There are 4.",
      segments: MESSAGE,
      ideas: ["said me → told me", "told that → said that", "asked to me → asked me", "asked where were we → asked where we were"],
    },
    {
      type: "try",
      label: "Fix it",
      question: {
        kind: "typed",
        id: "say-tell-ask.w-fix1",
        question: "Correct the sentence and type it: *My friend said me a funny story.*",
        fields: [{ answers: ["My friend told me a funny story."], format: "sentence" }],
        explanation: "*Tell* a story, and *tell* + person.",
      },
    },
    {
      type: "try",
      label: "Fix it",
      question: {
        kind: "typed",
        id: "say-tell-ask.w-fix2",
        question: "Report the question and type the sentence: *\"Where do you live?\" she asked me.* → She asked me …",
        fields: [{ answers: ["She asked me where I lived.", "She asked me where I live."], format: "sentence" }],
        explanation: "Statement order and no *do*: *where I lived*.",
      },
    },
    {
      type: "explain-it",
      id: "say-tell-ask.teach",
      prompt: "Teach it: how do you choose between say, tell and ask?",
      modelAnswer:
        "Use say for the words someone speaks, with no person straight after it, as in 'she said she was tired' or 'he said sorry to me'. Use tell when the person you speak to follows the verb, as in 'she told me', and in fixed phrases like tell the truth or tell a joke. Use ask for questions and requests: ask me a question, ask us to sit, ask for the bill. When reporting a question, use statement word order: she asked where we were going.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "say-tell-ask.exam-sort",
          question: "Which verb fits each gap?",
          columns: ["say / said", "tell / told", "ask / asked"],
          rows: [
            { label: "Did she ___ you about the party?", answer: [1] },
            { label: "He ___ goodbye and left.", answer: [0] },
            { label: "Can I ___ you a question?", answer: [2] },
            { label: "Always ___ the truth.", answer: [1] },
          ],
          explanation: "tell + person or fixed phrase; say + words; ask + question.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "say-tell-ask.exam-tap",
          question: "Tap the wrong word.",
          text: "The teacher [said] us to open our books.",
          explanation: "Instructions to a person use *told*: *told us to open*.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "say-tell-ask.exam-fix",
          question: "Correct the sentence and type it: *He asked to me if I was hungry.*",
          fields: [{ answers: ["He asked me if I was hungry.", "He asked me whether I was hungry."], format: "sentence" }],
          explanation: "No *to* before the person after *ask*.",
        },
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "say-tell-ask.p-told-me",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "He ___ me his name.",
      "options": [
        {
          "text": "asked",
          "feedback": "He's giving, not asking."
        },
        {
          "text": "spoke",
          "feedback": "Doesn't fit."
        },
        {
          "text": "told",
          "correct": true,
          "feedback": "Yes. tell + person."
        },
        {
          "text": "said",
          "feedback": "*said me* is wrong."
        }
      ]
    },
    {
      "id": "say-tell-ask.p-said-hello",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "She ___ hello to everyone.",
      "options": [
        {
          "text": "said",
          "correct": true,
          "feedback": "Yes. say + the words (to + person)."
        },
        {
          "text": "asked",
          "feedback": "Not a question."
        },
        {
          "text": "told",
          "feedback": "*told hello* is wrong."
        },
        {
          "text": "talked",
          "feedback": "Doesn't fit."
        }
      ]
    },
    {
      "id": "say-tell-ask.p-asked-for",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "I ___ the waiter for some water.",
      "options": [
        {
          "text": "asked",
          "correct": true,
          "feedback": "Yes. ask (someone) for something."
        },
        {
          "text": "said",
          "feedback": "*said the waiter* is wrong."
        },
        {
          "text": "spoke",
          "feedback": "Doesn't fit."
        },
        {
          "text": "told",
          "feedback": "You're requesting, not informing."
        }
      ]
    },
    {
      "id": "say-tell-ask.p-fixed",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which phrase is correct?",
      "options": [
        {
          "text": "tell sorry",
          "feedback": "We *say* sorry."
        },
        {
          "text": "say the truth",
          "feedback": "We *tell* the truth."
        },
        {
          "text": "tell a lie",
          "correct": true,
          "feedback": "Yes. A fixed phrase with *tell*."
        },
        {
          "text": "say a lie",
          "feedback": "We *tell* lies."
        }
      ]
    },
    {
      "id": "say-tell-ask.p-reported-q",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "\"Have you eaten?\" → She asked ___",
      "options": [
        {
          "text": "if had I eaten.",
          "feedback": "Question order."
        },
        {
          "text": "me have you eaten.",
          "feedback": "Not reported."
        },
        {
          "text": "had I eaten.",
          "feedback": "Question order."
        },
        {
          "text": "if I had eaten.",
          "correct": true,
          "feedback": "Yes. Statement order, *had eaten*."
        }
      ]
    },
    {
      "id": "say-tell-ask.p-instructions",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which sentence is correct?",
      "options": [
        {
          "text": "The coach said us to warm up.",
          "feedback": "*said us* is wrong."
        },
        {
          "text": "The coach asked to us warming up.",
          "feedback": "Wrong pattern."
        },
        {
          "text": "The coach told us to warm up.",
          "correct": true,
          "feedback": "Yes. tell + person + to + verb."
        },
        {
          "text": "The coach told to us to warm up.",
          "feedback": "No *to* before the person."
        }
      ]
    },
    {
      "id": "say-tell-ask.p-tap-said",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "My mum [said] me to tidy my room.",
      "explanation": "*told me to*.",
      "form": "tap"
    },
    {
      "id": "say-tell-ask.p-tap-told",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "He [told] that he was tired.",
      "explanation": "No person: *said that*.",
      "form": "tap"
    },
    {
      "id": "say-tell-ask.p-tap-to",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the extra word.",
      "text": "She asked [to] him for help.",
      "explanation": "*asked him for help*.",
      "form": "tap"
    },
    {
      "id": "say-tell-ask.p-tap-order",
      "kind": "tap",
      "marks": 2,
      "level": "average",
      "question": "Tap the two words in the wrong order.",
      "text": "I asked her where [was] [she] going.",
      "explanation": "*where she was going*.",
      "form": "tap"
    },
    {
      "id": "say-tell-ask.p-tap-two",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two wrong words.",
      "text": "He [said] us the news and [told] that it was good.",
      "explanation": "*told us…*, *said that…*.",
      "form": "tap"
    },
    {
      "id": "say-tell-ask.p-tap-did",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that shouldn't be there.",
      "text": "They asked me what time [did] the train leave.",
      "explanation": "*what time the train left*.",
      "form": "tap"
    },
    {
      "id": "say-tell-ask.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "say or tell?",
      "columns": [
        "say",
        "tell"
      ],
      "rows": [
        {
          "label": "___ a story",
          "answer": [
            1
          ]
        },
        {
          "label": "___ goodbye",
          "answer": [
            0
          ]
        },
        {
          "label": "___ the time",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Fixed phrases.",
      "form": "table"
    },
    {
      "id": "say-tell-ask.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which verb fits?",
      "columns": [
        "said",
        "told",
        "asked"
      ],
      "rows": [
        {
          "label": "She ___ me to wait.",
          "answer": [
            1
          ]
        },
        {
          "label": "He ___ nothing.",
          "answer": [
            0
          ]
        },
        {
          "label": "They ___ for directions.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "tell + person; say + words; ask for.",
      "form": "table"
    },
    {
      "id": "say-tell-ask.p-sort-d",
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
          "label": "She said to me that she was ready.",
          "answer": [
            0
          ]
        },
        {
          "label": "He asked me what did I want.",
          "answer": [
            1
          ]
        },
        {
          "label": "I told him the difference.",
          "answer": [
            0
          ]
        },
        {
          "label": "They said us goodbye.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "say to + person; reported question order.",
      "form": "table"
    },
    {
      "id": "say-tell-ask.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *She said me the answer.*",
      "fields": [
        {
          "answers": [
            "She told me the answer."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*told me*.",
      "form": "fix"
    },
    {
      "id": "say-tell-ask.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *Can I tell you a question?*",
      "fields": [
        {
          "answers": [
            "Can I ask you a question?",
            "May I ask you a question?",
            "Could I ask you a question?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "We *ask* questions.",
      "form": "fix"
    },
    {
      "id": "say-tell-ask.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *He told that the shop was closed.*",
      "fields": [
        {
          "answers": [
            "He said that the shop was closed.",
            "He said the shop was closed.",
            "He told me that the shop was closed.",
            "He told me the shop was closed.",
            "He told us that the shop was closed.",
            "He told us the shop was closed."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*said that*, or *told me that*.",
      "form": "fix"
    },
    {
      "id": "say-tell-ask.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Report the question and type it: *\"Are you ready?\" he asked me.* → He asked me …",
      "fields": [
        {
          "answers": [
            "He asked me if I was ready.",
            "He asked me whether I was ready."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*if I was ready*.",
      "form": "fix"
    },
    {
      "id": "say-tell-ask.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Report the question and type it: *\"Where did you buy it?\" she asked.* → She asked …",
      "fields": [
        {
          "answers": [
            "She asked where I had bought it.",
            "She asked where I bought it.",
            "She asked me where I had bought it.",
            "She asked me where I bought it."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No *did*; statement order.",
      "form": "fix"
    },
    {
      "id": "say-tell-ask.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *The doctor said him to rest and asked to him to come back.*",
      "fields": [
        {
          "answers": [
            "The doctor told him to rest and asked him to come back."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*told him to*; *asked him to*.",
      "form": "fix"
    },
    {
      "id": "say-tell-ask.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain the difference between *say* and *tell*, with an example of each. [2]",
      "modelAnswer": "Tell is followed by the person spoken to, e.g. She told me the time.\nSay focuses on the words and needs to before a person, e.g. She said hello to me.",
      "form": "short"
    },
    {
      "id": "say-tell-ask.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is *He asked where was the station* wrong? Write the correct version. [2]",
      "modelAnswer": "A reported question uses statement word order, not question order.\nCorrect: He asked where the station was.",
      "form": "short"
    },
    {
      "id": "say-tell-ask.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three fixed phrases that use *tell* but no person, and use one in a sentence. [3]",
      "modelAnswer": "Tell the truth, tell a lie, tell a story (or a joke, the time, the difference).\nThese phrases use tell even without a person after it.\nA sentence such as: Always tell the truth.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 8 (Longer sentences and stories). Giving reasons and examples.

export const reasonWords: Topic = {
  id: "reason-words",
  ...usageLesson("reason-words", {
    title: "Giving reasons and examples: because, so that, for example",
    summary: "Explaining why, and showing what you mean: because and because of, so that (a purpose: I saved money so that I could buy a bike), that's why, the reason is that, and examples with for example and such as; giving one reason and one example so people believe you; and slips like the reason is because, so that for a result, for example like and that's why only.",
    notes: [
      {
        heading: "Why? Give a reason",
        text: "An opinion or a choice sounds stronger with a reason:\n- *I like Kochi.* → I like Kochi **because** the people are friendly.\n- **because** + a sentence; **because of** + a noun: *because of the traffic*\n- **The reason is that** … (more formal): *The reason is that the bus was full.*\n- **That's why** … (looks back at the reason): *The bus was full. That's why I was late.*",
      },
      {
        heading: "So or so that?",
        tone: "tip",
        text: "- **so** = a result: *It rained, **so** the match was cancelled.*\n- **so that** = a purpose, what you want to happen: *I left early **so that** I could catch the train.*\nAfter **so that**, you usually need **can / could / will / would**.",
      },
      {
        heading: "Show what you mean: examples",
        text: "- **for example** + a sentence or a list: *Kerala has lovely places. **For example**, Munnar and Wayanad.*\n- **such as** + things in the middle of a sentence: *I like sports **such as** cricket and badminton.*\nOne reason + one example is enough to make a point clear.",
      },
      {
        heading: "Reason and example together",
        tone: "example",
        text: "I prefer the train to the bus **because** it's more comfortable. **For example**, last month I went to Chennai by train and I slept the whole way. **That's why** I always book the train now.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *The reason is because the bus was late.* → **The reason is that the bus was late.**\n- *It rained so that the match was cancelled.* → **It rained, so the match was cancelled.**\n- *For example like Munnar.* → **For example, Munnar.** / **such as Munnar**\n- *That's why only I came.* → **That's why I came.** (see Unit 14)",
      },
    ],
    sheet: {
      definitions: [
        { term: "because / because of", meaning: "+ sentence / + noun." },
        { term: "so that", meaning: "A purpose: so that I could catch the train." },
        { term: "That's why", meaning: "Looks back at the reason." },
        { term: "for example / such as", meaning: "Show what you mean." },
      ],
      points: ["One reason + one example makes a point clear.", "so = result; so that = purpose.", "The reason is that…"],
      mistakes: ["the reason is because", "so that (for a result)", "for example like", "that's why only"],
      tip: "Give one opinion today, then add because and for example.",
    },
    choose: [
      { name: "purpose", question: "Which is correct?", right: ["I saved money so that I could buy a bike.", "Yes: a purpose."], wrong: [["I saved money so I could buy a bike so that.", "Not correct."], ["I saved money because of I could buy a bike.", "*because of* + a noun."], ["I saved money for I can buy a bike.", "Not natural."]] },
      { name: "reason", question: "Which is correct?", right: ["The reason is that the shop was closed.", "Yes."], wrong: [["The reason is because the shop was closed.", "*The reason is that…*"], ["The reason is due to the shop was closed.", "Not correct."], ["Reason is shop closed.", "Not a full sentence."]] },
      { name: "example", question: "Which is correct?", right: ["I enjoy sports such as football and cricket.", "Yes."], wrong: [["I enjoy sports for example like football and cricket.", "Use one: *for example* or *such as*."], ["I enjoy sports such like football and cricket.", "*such as*."], ["I enjoy sports example football and cricket.", "Needs *for example* / *such as*."]] },
    ],
    speak: {
      prompt: "Listen, then say each line. Then give your own opinion, a reason and an example.",
      lines: ["I like Kochi because the people are friendly.", "I left early so that I could catch the train.", "The reason is that the bus was full.", "For example, last month I went by train.", "That's why I always book the train now."],
    },
    orders: [
      { name: "ord1", question: "Put the words in order.", answers: ["I studied hard so that I could pass."], why: "*so that* = a purpose." },
      { name: "ord2", question: "Put the words in order.", answers: ["That's why I was late."], why: "*That's why* looks back at the reason." },
    ],
    message: {
      prompt: "A message explaining a choice. Tap every sentence with a **mistake**. There are 4.",
      segments: [
        ok("I've decided to study in Bengaluru, not Delhi.", "Correct.", true),
        err(1, "The reason is because my cousin lives there.", "**The reason is that my cousin lives there.**"),
        err(2, "It's also closer, so that I can come home often.", "Result here: **It's also closer, so I can come home often.**"),
        ok("The weather is better too.", "Correct."),
        err(3, "There are good colleges for example like Christ and Jain.", "**…good colleges, such as Christ and Jain.**"),
        err(4, "That's why only I chose Bengaluru.", "**That's why I chose Bengaluru.**"),
      ],
      ideas: ["the reason is because → the reason is that", "so that (result) → so", "for example like → such as", "That's why only → That's why"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *The reason is because I was ill.*", answers: ["The reason is that I was ill.", "The reason was that I was ill."], why: "*The reason is that…*" },
      { name: "fix2", question: "Join with *so that* and type it: *I woke up early. I wanted to catch the first bus.*", answers: ["I woke up early so that I could catch the first bus.", "I woke up early so that I would catch the first bus."], why: "*so that I could…* = a purpose." },
    ],
    teach: {
      prompt: "Teach it: how do you give reasons and examples?",
      model: "Give a reason with because plus a sentence, or because of plus a noun. You can also say The reason is that…, not the reason is because, and That's why… to look back at the reason. So gives a result, but so that gives a purpose, what you want to happen: I left early so that I could catch the train. Show what you mean with for example or such as, but not both together. One reason and one example are enough to make a point clear.",
    },
    exam: {
      sort: { question: "so or so that?", columns: ["so (result)", "so that (purpose)"], rows: [["It rained, ___ we stayed in.", 0], ["I left early ___ I could get a seat.", 1], ["She was tired, ___ she slept.", 0], ["Speak slowly ___ everyone can follow.", 1]], why: "so = result; so that = purpose." },
      tap: { question: "Tap the extra word.", text: "I like fruits, for example [like] mangoes.", why: "*for example, mangoes* / *such as mangoes*." },
      fix: { question: "Correct the sentence and type it: *It was late so that we took a taxi.*", answers: ["It was late, so we took a taxi.", "It was late so we took a taxi.", "We took a taxi because it was late."], why: "A result: *so*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "reason-words.p-purpose",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*so that* shows:",
      "options": [
        {
          "text": "a result",
          "feedback": "That's *so*."
        },
        {
          "text": "a purpose",
          "correct": true,
          "feedback": "Yes: what you want to happen."
        },
        {
          "text": "a time",
          "feedback": "That's *when*."
        },
        {
          "text": "a choice",
          "feedback": "That's *or*."
        }
      ]
    },
    {
      "id": "reason-words.p-thatswhy",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*The bus was full. ___ I was late.*",
      "options": [
        {
          "text": "That's why",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Because",
          "feedback": "Then it needs a full sentence after."
        },
        {
          "text": "So that",
          "feedback": "A purpose."
        },
        {
          "text": "For example",
          "feedback": "An example."
        }
      ]
    },
    {
      "id": "reason-words.p-such",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I like fruits such like mangoes and grapes.",
          "feedback": "*such as*."
        },
        {
          "text": "I like fruits for example like mangoes.",
          "feedback": "Not both."
        },
        {
          "text": "I like fruits as such mangoes.",
          "feedback": "*such as*."
        },
        {
          "text": "I like fruits such as mangoes and grapes.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "reason-words.p-reason",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Reason being train late.",
          "feedback": "Not a full sentence."
        },
        {
          "text": "The reason is due to the train was late.",
          "feedback": "Not correct."
        },
        {
          "text": "The reason is because the train was late.",
          "feedback": "*The reason is that…*"
        },
        {
          "text": "The reason is that the train was late.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "reason-words.p-couldsee",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I sat in front so that see the board.",
          "feedback": "Needs *I could*."
        },
        {
          "text": "I sat in front because of I could see the board.",
          "feedback": "*because of* + a noun."
        },
        {
          "text": "I sat in front so I could see the board so that.",
          "feedback": "Not correct."
        },
        {
          "text": "I sat in front so that I could see the board.",
          "correct": true,
          "feedback": "Yes: a purpose."
        }
      ]
    },
    {
      "id": "reason-words.p-only",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "That's why I called you.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "That's why only I called you.",
          "feedback": "No *only*."
        },
        {
          "text": "That's because why I called you.",
          "feedback": "Not correct."
        },
        {
          "text": "That's the why I called you.",
          "feedback": "Not correct."
        }
      ]
    },
    {
      "id": "reason-words.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the extra word.",
      "text": "That's why [only] I came early.",
      "explanation": "*That's why I came early.*",
      "form": "tap"
    },
    {
      "id": "reason-words.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the extra word.",
      "text": "I enjoy games, for example [like] chess.",
      "explanation": "*for example, chess*.",
      "form": "tap"
    },
    {
      "id": "reason-words.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "The reason is [because] I was busy.",
      "explanation": "*that*.",
      "form": "tap"
    },
    {
      "id": "reason-words.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong words.",
      "text": "It was raining [so that] we cancelled the picnic.",
      "explanation": "A result: *so*.",
      "form": "tap"
    },
    {
      "id": "reason-words.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the missing-word mistake.",
      "text": "I saved money so that [buy] a scooter.",
      "explanation": "*so that I could buy*.",
      "form": "tap"
    },
    {
      "id": "reason-words.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "I wore a jacket [because] it was cold, so that's the reason why only.",
      "explanation": "Too much: *I wore a jacket because it was cold.*",
      "form": "tap"
    },
    {
      "id": "reason-words.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Reason or example?",
      "columns": [
        "reason",
        "example"
      ],
      "rows": [
        {
          "label": "because it's cheap",
          "answer": [
            0
          ]
        },
        {
          "label": "for example, Munnar",
          "answer": [
            1
          ]
        },
        {
          "label": "such as tea and coffee",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "because gives a reason; for example / such as give examples.",
      "form": "table"
    },
    {
      "id": "reason-words.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "so or so that?",
      "columns": [
        "so",
        "so that"
      ],
      "rows": [
        {
          "label": "It rained, ___ we stayed in.",
          "answer": [
            0
          ]
        },
        {
          "label": "I left early ___ I could get a seat.",
          "answer": [
            1
          ]
        },
        {
          "label": "I was tired, ___ I slept.",
          "answer": [
            0
          ]
        },
        {
          "label": "Speak clearly ___ everyone can hear.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "so = result; so that = purpose.",
      "form": "table"
    },
    {
      "id": "reason-words.p-sort-d",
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
          "label": "The reason is that…",
          "answer": [
            0
          ]
        },
        {
          "label": "The reason is because…",
          "answer": [
            1
          ]
        },
        {
          "label": "such as rice and dal",
          "answer": [
            0
          ]
        },
        {
          "label": "for example like rice",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "that; one example phrase.",
      "form": "table"
    },
    {
      "id": "reason-words.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *The reason is because I was late.*",
      "fields": [
        {
          "answers": [
            "The reason is that I was late.",
            "The reason was that I was late."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*The reason is that…*",
      "form": "fix"
    },
    {
      "id": "reason-words.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "The reason is that I was ill."
      ],
      "explanation": "*The reason is that…*",
      "form": "fix"
    },
    {
      "id": "reason-words.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *I like cities for example like Pune.*",
      "fields": [
        {
          "answers": [
            "I like cities such as Pune.",
            "I like cities like Pune.",
            "I like cities, for example Pune."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "One example phrase.",
      "form": "fix"
    },
    {
      "id": "reason-words.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *That's why only I left.*",
      "fields": [
        {
          "answers": [
            "That's why I left.",
            "That is why I left."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No *only*.",
      "form": "fix"
    },
    {
      "id": "reason-words.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "I left early so that I could get a seat."
      ],
      "explanation": "*so that* = a purpose.",
      "form": "fix"
    },
    {
      "id": "reason-words.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Join with *so that* and type it: *I set an alarm. I wanted to wake up early.*",
      "fields": [
        {
          "answers": [
            "I set an alarm so that I could wake up early.",
            "I set an alarm so that I would wake up early.",
            "I set an alarm so that I'd wake up early."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*so that I could…*",
      "form": "fix"
    },
    {
      "id": "reason-words.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give an opinion with a reason. [2]",
      "modelAnswer": "An opinion, such as I like Kochi.\nA reason with because, such as because the people are friendly.",
      "form": "short"
    },
    {
      "id": "reason-words.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What is the difference between *so* and *so that*? [2]",
      "modelAnswer": "So gives a result: It rained, so we stayed in.\nSo that gives a purpose: I left early so that I could catch the train.",
      "form": "short"
    },
    {
      "id": "reason-words.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give an opinion with one reason and one example. [3]",
      "modelAnswer": "An opinion: I prefer the train to the bus.\nA reason: because it's more comfortable.\nAn example: For example, last month I slept all the way to Chennai.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

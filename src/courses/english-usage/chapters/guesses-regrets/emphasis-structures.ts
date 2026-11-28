import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 21 (Linking and structure), gap check 2. Sentences that put the focus where you want it.

export const emphasisStructures: Topic = {
  id: "emphasis-structures",
  ...usageLesson("emphasis-structures", {
    title: "What I need is…: putting the focus where you want it",
    summary: "Sentence patterns that point at the important part, in speech and writing: What I need is… / What worries me is… (the focus at the end), It was Ravi who… / It's the price that… (correcting or highlighting one part), not only … but also, the thing is…, and the reason is that… (not the reason is because), with when to use them (one or two per talk or email, at the key moment) and slips like What I need is that more time and Not only he came late but also.",
    notes: [
      {
        heading: "What … is …",
        text: "Start with **What**, and the important part comes **last**, where people hear it best:\n- *I need more time.* → **What I need is more time.**\n- *The cost worries me.* → **What worries me is the cost.**\n- **What we should do is** call the client today.\nVery useful at the start of a key point in a talk or a meeting.",
      },
      {
        heading: "It was … who / that …",
        text: "Point at **one** part, often to correct someone:\n- *Ravi found the mistake.* → **It was Ravi who found the mistake.** (not me)\n- **It's the delivery date that** worries me, not the price.\n- **It was in 2019 that** we opened the first branch.",
      },
      {
        heading: "not only … but also",
        text: "Adds a second point that's even stronger:\n- *The new route is **not only** shorter **but also** cheaper.*\n- *She **not only** finished early **but also** helped the others.*\nAt the start of a sentence, the order changes (formal): **Not only did** she finish early, **but** she **also** helped the others.",
      },
      {
        heading: "The thing is…, The reason is that…",
        text: "- **The thing is**, we don't have enough staff. (casual: introduces the real problem)\n- **The reason is that** the supplier changed. (not *The reason is because*)\nUse one or two of these patterns at the key moment. Too many make you sound like a sales pitch.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *What I need is that more time* → **What I need is more time.**\n- *It was Ravi which found it* → **It was Ravi who found it.**\n- *Not only he came late, but also…* → **Not only did he come late, but…** / **He not only came late but also…**\n- *The reason is because…* → **The reason is that…**\n- Using these patterns in every sentence",
      },
    ],
    sheet: {
      definitions: [{ term: "emphasis", meaning: "Making one part of what you say stand out." }],
      points: ["What I need is… puts the key part last.", "It was … who / that … points at one part.", "not only … but also; The reason is that…"],
      mistakes: ["What I need is that…", "The reason is because…", "Not only he came…"],
      tip: "One or two per talk or email, at the key moment.",
    },
    choose: [
      { name: "what", question: "Which puts the focus on *more staff*?", right: ["What we need is more staff.", "Yes."], wrong: [["What we need is that more staff.", "No *that*."], ["More staff is what need we.", "Word order."], ["We need is more staff.", "Needs *What*."]] },
      { name: "it-was", question: "Your manager thinks you made the error. Actually, the software did. Best reply?", right: ["Actually, it was the software that changed the figures.", "Yes: points at one part."], wrong: [["The software is what it was.", "Unclear."], ["It was the software who changed the figures.", "*who* is for people."], ["Not only the software.", "Incomplete."]] },
      { name: "reason", question: "Which is correct?", right: ["The reason is that the supplier changed.", "Yes."], wrong: [["The reason is because the supplier changed.", "*The reason is that*."], ["The reason why is because the supplier changed.", "Repeats the idea."], ["Because the reason, the supplier changed.", "No."]] },
    ],
    fixes: [
      { name: "what-need", question: "Rewrite with *What* and type it: *I need a clear answer.* (start *What I need is*)", answers: ["What I need is a clear answer."], why: "Focus at the end." },
      { name: "not-only", question: "Combine with *not only … but also* and type it: *The new office is bigger. It is also closer to the station.* (start *The new office is not only*)", answers: ["The new office is not only bigger but also closer to the station.", "The new office is not only bigger, but also closer to the station."], why: "*not only bigger but also closer*." },
    ],
    teach: {
      prompt: "Teach it: how can a sentence pattern put the focus where you want it?",
      model: "Start with What to put the key part at the end: What I need is more time. Use It was … who or that to point at one part, often to correct someone: It was Ravi who found the mistake. Use not only … but also to add a stronger second point. Say The reason is that, not The reason is because. Use one or two of these at the key moment; in every sentence they sound like a sales pitch.",
    },
    exam: {
      sort: { question: "Correct or wrong?", columns: ["correct", "wrong"], rows: [["What worries me is the cost.", 0], ["What worries me is that the cost.", 1], ["It was Meera who called.", 0], ["The reason is because it rained.", 1]], why: "No extra *that*; *The reason is that*." },
      tap: { question: "Tap the mistake.", text: "It was the new manager [which] approved the plan.", why: "*who* for a person." },
      fix: { question: "Type the missing word: *The reason is ___ the train was cancelled.*", answers: ["that"], why: "*The reason is that*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "emphasis-structures.p-what",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which puts the focus on *more time*?",
      "options": [
        {
          "text": "I need is more time.",
          "feedback": "Needs *What*."
        },
        {
          "text": "What I need is more time.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "What I need is that more time.",
          "feedback": "No *that*."
        },
        {
          "text": "More time what I need.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "emphasis-structures.p-it-was",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Your colleague thinks Anu found the mistake. It was Ravi. Reply:",
      "options": [
        {
          "text": "Actually, Ravi it was found it.",
          "feedback": "No."
        },
        {
          "text": "Actually, what Ravi found.",
          "feedback": "No."
        },
        {
          "text": "Actually, it was Ravi which found it.",
          "feedback": "*who*."
        },
        {
          "text": "Actually, it was Ravi who found it.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "emphasis-structures.p-not-only",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Not only the route is shorter but also cheaper.",
          "feedback": "Order."
        },
        {
          "text": "The route not only is shorter also cheaper.",
          "feedback": "No."
        },
        {
          "text": "The route is not only shorter but cheaper also only.",
          "feedback": "No."
        },
        {
          "text": "The route is not only shorter but also cheaper.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "emphasis-structures.p-reason",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "The reason is because the supplier changed.",
          "feedback": "*that*."
        },
        {
          "text": "The reason is that the supplier changed.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Because the reason is the supplier.",
          "feedback": "No."
        },
        {
          "text": "The reason is why the supplier changed.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "emphasis-structures.p-thing",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*The thing is, we don't have enough staff.* What does *The thing is* do?",
      "options": [
        {
          "text": "introduces the real problem",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "asks a question",
          "feedback": "No."
        },
        {
          "text": "ends the conversation",
          "feedback": "No."
        },
        {
          "text": "names an object",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "emphasis-structures.p-overuse",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "How often should you use these patterns in a talk?",
      "options": [
        {
          "text": "once or twice, at the key moment",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "only in the title",
          "feedback": "No."
        },
        {
          "text": "never",
          "feedback": "They help."
        },
        {
          "text": "in every sentence",
          "feedback": "Sounds like a sales pitch."
        }
      ]
    },
    {
      "id": "emphasis-structures.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the extra word.",
      "text": "What I need is [that] a clear answer.",
      "explanation": "No *that*.",
      "form": "tap"
    },
    {
      "id": "emphasis-structures.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "It was the new manager [which] approved it.",
      "explanation": "*who*.",
      "form": "tap"
    },
    {
      "id": "emphasis-structures.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the mistake.",
      "text": "The reason is [because] the bus was late.",
      "explanation": "*that*.",
      "form": "tap"
    },
    {
      "id": "emphasis-structures.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the part that puts the focus at the end.",
      "text": "[What worries me is] the deadline.",
      "explanation": "*What … is*.",
      "form": "tap"
    },
    {
      "id": "emphasis-structures.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong order.",
      "text": "[Not only he finished] early, but he also helped us.",
      "explanation": "*Not only did he finish*.",
      "form": "tap"
    },
    {
      "id": "emphasis-structures.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the part that corrects one detail.",
      "text": "No, [it was on Tuesday that] we met, not Monday.",
      "explanation": "*It was … that*.",
      "form": "tap"
    },
    {
      "id": "emphasis-structures.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Correct or wrong?",
      "columns": [
        "correct",
        "wrong"
      ],
      "rows": [
        {
          "label": "What I want is a break.",
          "answer": [
            0
          ]
        },
        {
          "label": "What I want is that a break.",
          "answer": [
            1
          ]
        },
        {
          "label": "It was Meera who called.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "No extra *that*.",
      "form": "table"
    },
    {
      "id": "emphasis-structures.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which pattern?",
      "columns": [
        "What … is",
        "It was … who / that",
        "not only … but also"
      ],
      "rows": [
        {
          "label": "What we need is a plan.",
          "answer": [
            0
          ]
        },
        {
          "label": "It was Ravi who said it.",
          "answer": [
            1
          ]
        },
        {
          "label": "It's not only fast but also cheap.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Three patterns.",
      "form": "table"
    },
    {
      "id": "emphasis-structures.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Correct or wrong?",
      "columns": [
        "correct",
        "wrong"
      ],
      "rows": [
        {
          "label": "The reason is that it rained.",
          "answer": [
            0
          ]
        },
        {
          "label": "The reason is because it rained.",
          "answer": [
            1
          ]
        },
        {
          "label": "Not only did she win, but she also broke the record.",
          "answer": [
            0
          ]
        },
        {
          "label": "Not only she won, but also broke the record.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Forms.",
      "form": "table"
    },
    {
      "id": "emphasis-structures.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the missing word: *The reason is ___ the train was cancelled.*",
      "fields": [
        {
          "answers": [
            "that"
          ],
          "format": "text"
        }
      ],
      "explanation": "*that*.",
      "form": "fix"
    },
    {
      "id": "emphasis-structures.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "What we need is more time."
      ],
      "explanation": "Focus at the end.",
      "form": "fix"
    },
    {
      "id": "emphasis-structures.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Rewrite with *What* and type it: *I need a clear answer.* (start *What I need is*)",
      "fields": [
        {
          "answers": [
            "What I need is a clear answer."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Focus at the end.",
      "form": "fix"
    },
    {
      "id": "emphasis-structures.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Rewrite to point at Ravi and type it: *Ravi found the mistake.* (start *It was Ravi*)",
      "fields": [
        {
          "answers": [
            "It was Ravi who found the mistake.",
            "It was Ravi that found the mistake."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*It was Ravi who…*",
      "form": "fix"
    },
    {
      "id": "emphasis-structures.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "It was the price that worried us."
      ],
      "explanation": "Pointing at one part.",
      "form": "fix"
    },
    {
      "id": "emphasis-structures.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Combine with *not only … but also* and type it: *The new office is bigger. It is also closer to the station.* (start *The new office is not only*)",
      "fields": [
        {
          "answers": [
            "The new office is not only bigger but also closer to the station.",
            "The new office is not only bigger, but also closer to the station."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*not only … but also*.",
      "form": "fix"
    },
    {
      "id": "emphasis-structures.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Rewrite with What: The cost worries me. Why does it help? [2]",
      "modelAnswer": "What worries me is the cost.\nThe important part comes last, where people notice it.",
      "form": "short"
    },
    {
      "id": "emphasis-structures.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "When is It was … who useful? Give an example. [2]",
      "modelAnswer": "To point at one part, often to correct someone.\nIt was Ravi who found the mistake, not me.",
      "form": "short"
    },
    {
      "id": "emphasis-structures.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three emphasis patterns and one warning about using them. [3]",
      "modelAnswer": "What I need is…, and It was … who / that….\nNot only … but also, and The reason is that….\nUse one or two at the key moment; too many sound like a sales pitch.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

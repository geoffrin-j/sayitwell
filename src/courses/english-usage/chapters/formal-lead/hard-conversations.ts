import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 35 (Formal: leading people). Hard conversations with team members.

export const hardConversations: Topic = {
  id: "hard-conversations",
  ...usageLesson("hard-conversations", {
    title: "Hard conversations: performance and bad news",
    summary: "The conversations leaders put off: a repeated performance problem, a no to a request (a raise, leave, a promotion), and bad news (a project cancelled, a shift change). How to do them well: in private, soon, and prepared; the point early, kindly but clearly (I want to talk about deadlines. Three of the last four reports were late); facts, not labels; listening to their side (Is something making it hard?); agreeing a clear next step and a date to review; saying no with the reason and what's possible; and slips like hinting for weeks, I am not happy with your attitude, and softening so much that the message is lost.",
    workshop: "Choose clear, kind openings, then hold a short performance conversation with the coach.",
    notes: [
      {
        heading: "Before you start",
        text: "- **In private**, and **soon**: problems grow when they wait.\n- **Prepare the facts**: dates, examples, the effect.\n- Decide **what you want to happen next**.",
      },
      {
        heading: "Say the point early, clearly and kindly",
        text: "- **Thanks for making time. I want to talk about deadlines.**\n- **Three of the last four reports were late, and the client noticed last week.**\nFacts, not labels: not *You're lazy* or *I'm not happy with your attitude*.\nDon't hint for weeks, and don't soften so much that they leave without knowing there's a problem.",
      },
      {
        heading: "Listen, then agree a way forward",
        text: "- **Is something making it hard to finish on time?** (then really listen)\n- **What would help?**\n- **So, from now on, you'll tell me by Wednesday if a report is at risk, and I'll help you plan. Let's review in a month.**",
      },
      {
        heading: "Saying no, and bad news",
        text: "- No, with the reason and what's possible: **I can't approve a raise this quarter, because the budget is frozen until April. What I can do is review it then, and put you forward for the team-lead training now.**\n- Bad news, plainly first, then what it means: **I'm afraid the project has been cancelled. Nobody is losing their job; you'll all move to the new client from Monday. I'll answer every question I can.**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- Hinting for weeks instead of saying it\n- *I am not happy with your attitude* → facts and examples\n- Softening until the message disappears\n- Doing it in front of others\n- No next step or review date",
      },
    ],
    sheet: {
      definitions: [
        { term: "performance", meaning: "How well someone does their job." },
        { term: "review (date)", meaning: "A time to check how things are going." },
      ],
      points: ["Private, soon, prepared.", "The point early; facts, not labels.", "Listen; agree a next step and a review date; say no with the reason and what's possible."],
      mistakes: ["hinting for weeks", "attitude labels", "no next step"],
      tip: "Clear is kind.",
    },
    choose: [
      { name: "open", question: "Best way to start a talk about late reports?", right: ["I want to talk about deadlines. Three of the last four reports were late.", "Yes: early, factual."], wrong: [["You're lazy.", "A label."], ["So… how's the family? (and never mentioning the reports)", "Hinting."], ["I am not happy with your attitude.", "Vague label."]] },
      { name: "listen", question: "After stating the problem, what next?", right: ["Is something making it hard to finish on time?", "Yes: listen."], wrong: [["Any excuses?", "Hostile."], ["That's all. Leave.", "No conversation."], ["Everyone else manages.", "Comparing."]] },
      { name: "no", question: "A team member asks for a raise you can't give now. Best answer?", right: ["I can't approve a raise this quarter because the budget is frozen until April, but I can review it then.", "Yes: no, reason, what's possible."], wrong: [["Maybe later, we'll see.", "Vague."], ["You don't deserve it.", "Harsh, and maybe untrue."], ["I'll try. (meaning no)", "Misleading."]] },
    ],
    talk: {
      task: "Talk to **Arun**, a team member whose reports have been **late three times this month**. Open clearly, give the facts, ask about his side, and agree a next step and a review date. (Imagine he says the new software is slowing him down.)",
      seconds: [40, 90],
      ask: [
        "Arun: Hi. You wanted to see me?",
      ],
      cues: [
        { label: "Open", hint: "*Thanks for making time. I want to talk about…*" },
        { label: "Facts", hint: "*Three reports this month were late…*" },
        { label: "Their side", hint: "*Is something making it hard…?*" },
        { label: "Next step", hint: "*So, from now on…*" },
        { label: "Review", hint: "*Let's review in…*" },
      ],
      parts: [
        { label: "The point early", pattern: /\b(?:I want to talk about|I'd like to talk about)\b/i, missing: "Say the point early: *I want to talk about…*" },
        { label: "Facts", pattern: /\b(?:three|3)\b/i, missing: "Give the facts: three late reports this month." },
        { label: "Their side", pattern: /\b(?:is something|what's making|what would help|is there anything)\b/i, missing: "Ask about his side: *Is something making it hard…?*" },
        { label: "A review date", pattern: /\breview\b|\bcheck in\b|\bcatch up\b/i, missing: "Agree when you'll review it." },
      ],
      checklist: ["The point early, kindly.", "Facts, not labels.", "I asked about his side and listened.", "A clear next step.", "A review date."],
      model: ["Thanks for making time, Arun. I want to talk about deadlines.", "Three of your reports this month were late, and the client mentioned it on Friday.", "Is something making it hard to finish on time?", "That makes sense. The new software has slowed everyone down. So, I'll book you on the training session next week, and from now on, could you tell me by Wednesday if a report is at risk?", "Let's review how it's going in a month."],
    },
    teach: {
      prompt: "Teach it: how do you hold a hard conversation with a team member?",
      model: "Do it in private, soon and prepared with facts. Say the point early, clearly and kindly: I want to talk about deadlines; three of the last four reports were late. Use facts and examples, not labels like lazy or bad attitude, and don't hint for weeks or soften the message away. Then listen to their side, agree a clear next step, and set a date to review. When you have to say no or share bad news, say it plainly, give the reason, and say what is possible.",
    },
    exam: {
      sort: { question: "Fact or label?", columns: ["fact", "label"], rows: [["Three reports were late this month.", 0], ["You're lazy.", 1], ["The client mentioned it on Friday.", 0], ["Your attitude is bad.", 1]], why: "Facts, not labels." },
      tap: { question: "Tap the misleading no.", text: "Can I have a raise? — [I'll try.] (You know you can't.)", why: "Say no, the reason, and what's possible." },
      fix: { question: "Type the three words that start the point clearly: *I want ___ ___ ___ deadlines.*", answers: ["to talk about"], why: "*I want to talk about…*", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "hard-conversations.p-where",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Where should a performance conversation happen?",
      "options": [
        {
          "text": "in private",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "in the team meeting",
          "feedback": "No."
        },
        {
          "text": "by email to everyone",
          "feedback": "No."
        },
        {
          "text": "in the group chat",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "hard-conversations.p-when",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "When?",
      "options": [
        {
          "text": "only at the yearly appraisal",
          "feedback": "Too late."
        },
        {
          "text": "soon, before the problem grows",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "after months of hinting",
          "feedback": "Too late."
        },
        {
          "text": "never",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "hard-conversations.p-open",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Best opening?",
      "options": [
        {
          "text": "I want to talk about deadlines. Three of the last four reports were late.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "You're lazy.",
          "feedback": "A label."
        },
        {
          "text": "So… how's the family?",
          "feedback": "Hinting."
        },
        {
          "text": "I'm not happy with your attitude.",
          "feedback": "Vague."
        }
      ]
    },
    {
      "id": "hard-conversations.p-listen",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "After stating the facts:",
      "options": [
        {
          "text": "end the meeting",
          "feedback": "No."
        },
        {
          "text": "ask about their side and listen",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "compare them with others",
          "feedback": "No."
        },
        {
          "text": "list more complaints",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "hard-conversations.p-end",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "How should it end?",
      "options": [
        {
          "text": "a threat",
          "feedback": "No."
        },
        {
          "text": "no ending",
          "feedback": "No."
        },
        {
          "text": "Okay, try harder.",
          "feedback": "Vague."
        },
        {
          "text": "a clear next step and a review date",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "hard-conversations.p-no",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Saying no to a raise you can't give now:",
      "options": [
        {
          "text": "Maybe, we'll see.",
          "feedback": "Vague."
        },
        {
          "text": "No, the reason, and what's possible",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I'll try. (meaning no)",
          "feedback": "Misleading."
        },
        {
          "text": "You don't deserve it.",
          "feedback": "Harsh."
        }
      ]
    },
    {
      "id": "hard-conversations.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the label.",
      "text": "We need to talk. [You're lazy.]",
      "explanation": "Use facts.",
      "form": "tap"
    },
    {
      "id": "hard-conversations.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the facts.",
      "text": "I want to talk about deadlines. [Three reports this month were late.]",
      "explanation": "Facts.",
      "form": "tap"
    },
    {
      "id": "hard-conversations.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the listening question.",
      "text": "[Is something making it hard to finish on time?]",
      "explanation": "Their side.",
      "form": "tap"
    },
    {
      "id": "hard-conversations.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the misleading answer.",
      "text": "Can I have a raise? — [I'll try.] (You know you can't.)",
      "explanation": "Be clear.",
      "form": "tap"
    },
    {
      "id": "hard-conversations.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the next step.",
      "text": "[From now on, tell me by Wednesday if a report is at risk.]",
      "explanation": "Next step.",
      "form": "tap"
    },
    {
      "id": "hard-conversations.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the review date.",
      "text": "Let's see how it goes. [We'll review it in a month.]",
      "explanation": "Review.",
      "form": "tap"
    },
    {
      "id": "hard-conversations.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Fact or label?",
      "columns": [
        "fact",
        "label"
      ],
      "rows": [
        {
          "label": "Three reports were late.",
          "answer": [
            0
          ]
        },
        {
          "label": "You're lazy.",
          "answer": [
            1
          ]
        },
        {
          "label": "The client mentioned it on Friday.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Facts.",
      "form": "table"
    },
    {
      "id": "hard-conversations.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Good or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "saying the point early",
          "answer": [
            0
          ]
        },
        {
          "label": "hinting for weeks",
          "answer": [
            1
          ]
        },
        {
          "label": "listening to their side",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "hard-conversations.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Clear no or misleading?",
      "columns": [
        "clear",
        "misleading"
      ],
      "rows": [
        {
          "label": "I can't approve a raise this quarter, but I can review it in April.",
          "answer": [
            0
          ]
        },
        {
          "label": "I'll try.",
          "answer": [
            1
          ]
        },
        {
          "label": "The budget is frozen until April, so not now.",
          "answer": [
            0
          ]
        },
        {
          "label": "Maybe, we'll see.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Clear is kind.",
      "form": "table"
    },
    {
      "id": "hard-conversations.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the three words: *I want ___ ___ ___ deadlines.*",
      "fields": [
        {
          "answers": [
            "to talk about"
          ],
          "format": "text"
        }
      ],
      "explanation": "*to talk about*.",
      "form": "fix"
    },
    {
      "id": "hard-conversations.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I want to talk about deadlines."
      ],
      "explanation": "The point.",
      "form": "fix"
    },
    {
      "id": "hard-conversations.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Use facts and type it: *You're lazy.* (three reports late this month; start *Three of*)",
      "fields": [
        {
          "answers": [
            "Three of your reports were late this month.",
            "Three of your reports this month were late.",
            "Three of the reports this month were late."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Facts.",
      "form": "fix"
    },
    {
      "id": "hard-conversations.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Ask about their side and type it: (start *Is something*)",
      "fields": [
        {
          "answers": [
            "Is something making it hard to finish on time?",
            "Is something making it hard?",
            "Is something making it difficult to finish on time?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Listening.",
      "form": "fix"
    },
    {
      "id": "hard-conversations.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Let's review how it's going in a month."
      ],
      "explanation": "Review.",
      "form": "fix"
    },
    {
      "id": "hard-conversations.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Say no clearly and type it: *I'll try.* (no raise this quarter; review in April; start *I can't approve*)",
      "fields": [
        {
          "answers": [
            "I can't approve a raise this quarter, but I can review it in April.",
            "I can't approve a raise this quarter. I can review it in April.",
            "I can't approve a raise this quarter, but we can review it in April."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Clear.",
      "form": "fix"
    },
    {
      "id": "hard-conversations.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Where and when should a hard conversation happen? [2]",
      "modelAnswer": "In private, not in front of others.\nSoon, before the problem grows.",
      "form": "short"
    },
    {
      "id": "hard-conversations.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why use facts instead of labels? [2]",
      "modelAnswer": "Facts can be checked and fixed.\nLabels like lazy feel personal and start arguments.",
      "form": "short"
    },
    {
      "id": "hard-conversations.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "How should a performance conversation end? [3]",
      "modelAnswer": "With a clear next step for both of you.\nWith support if they need it.\nWith a date to review how it's going.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

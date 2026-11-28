import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 35 (Formal: leading people). Delegating clearly.

export const delegating: Topic = {
  id: "delegating",
  ...usageLesson("delegating", {
    title: "Delegating: handing over work clearly",
    summary: "Giving a task to someone in your team so it gets done well: the task and why it matters (Could you take over the monthly sales report? The directors use it to plan stock), what good looks like, the deadline, how much freedom they have (You decide the layout, but keep these three figures), when you'll check in, and offering support (Come to me if you get stuck), then trusting them; checking they've understood without testing (What do you need from me?); and slips like Do the needful, You handle it, I'm busy, micromanaging every step, and handing over a task without the reason or a date.",
    workshop: "Choose clear hand-overs, fix vague ones, then delegate a task with the coach.",
    notes: [
      {
        heading: "Five parts of a clear hand-over",
        text: "1. **The task**: *Could you take over the monthly sales report?*\n2. **Why it matters**: *The directors use it to plan stock for the next month.*\n3. **What good looks like**: *Two pages, with the three key figures on the first page.*\n4. **When**: *by the 5th of each month.*\n5. **Support and check-in**: *Let's meet on the 2nd to look at your first draft. Come to me any time if you get stuck.*",
      },
      {
        heading: "How much freedom?",
        text: "Say what's fixed and what's theirs to decide:\n- **You decide the layout, but please keep these three figures.**\n- **Use whichever supplier you think is best, up to ₹50,000.**\n- **Check with me before you send anything to the client.**",
      },
      {
        heading: "Check understanding, then trust",
        text: "- Not *Do you understand?* but **What do you need from me to get started?** / **How would you approach it?**\n- Then step back. Checking every hour (**micromanaging**) tells people you don't trust them.\n- When it's done: **Thanks, this is really clear. The directors were pleased.**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Do the needful* / *You handle it* → the five parts\n- No reason: people do better work when they know why\n- No deadline, or *ASAP*\n- Micromanaging every step\n- Taking the task back at the first problem instead of helping",
      },
    ],
    sheet: {
      definitions: [
        { term: "delegate", meaning: "Give part of your work to someone else, with the authority to do it." },
        { term: "micromanage", meaning: "Control every small detail of someone's work." },
      ],
      points: ["Task, why, what good looks like, when, support.", "Say what's fixed and what's their choice.", "Ask what they need; then trust them."],
      mistakes: ["Do the needful", "no reason or date", "micromanaging"],
      tip: "*What do you need from me?* beats *Do you understand?*",
    },
    choose: [
      { name: "clear", question: "Which hand-over is clearest?", right: ["Could you take over the sales report? The directors use it to plan stock. It's due on the 5th; let's look at your draft on the 2nd.", "Yes: task, why, when, check-in."], wrong: [["Sales report, do the needful.", "Vague."], ["You handle it, I'm busy.", "No detail or support."], ["Do the report ASAP.", "No reason or clear date."]] },
      { name: "check", question: "Best way to check understanding?", right: ["What do you need from me to get started?", "Yes."], wrong: [["Do you understand?", "They'll usually say yes."], ["Is it clear or not?", "Sounds like a test."], ["Repeat everything I said.", "Sounds like school."]] },
      { name: "trust", question: "You delegated a task this morning. What now?", right: ["check in at the agreed time and be available if they need you", "Yes."], wrong: [["check their screen every hour", "Micromanaging."], ["take it back at the first question", "Help instead."], ["forget about it completely", "Check in as agreed."]] },
    ],
    talk: {
      task: "Delegate a task to **Ravi**, a new team member: organising the **team's quarterly training day** on **15 March**. Cover the task, why it matters, what good looks like, the deadline, his freedom (budget **₹30,000**), and when you'll check in.",
      seconds: [40, 90],
      cues: [
        { label: "Task", hint: "*Could you organise…?*" },
        { label: "Why", hint: "*It matters because…*" },
        { label: "What good looks like", hint: "*a venue, lunch, three sessions…*" },
        { label: "Freedom", hint: "*You decide…, up to ₹30,000.*" },
        { label: "Check-in + support", hint: "*Let's meet on… Come to me if…*" },
      ],
      parts: [
        { label: "Why it matters", pattern: /\b(?:because|so that|it matters|the reason)\b/i, missing: "Say why it matters." },
        { label: "The date", pattern: /\b15 March\b|\bMarch 15\b|\bfifteenth of March\b/i, missing: "Give the date: 15 March." },
        { label: "The budget", pattern: /30,?000/, missing: "Give his freedom: a budget of ₹30,000." },
        { label: "A check-in", pattern: /\b(?:let's meet|check in|catch up|let's look)\b/i, missing: "Say when you'll check in." },
      ],
      checklist: ["The task, clearly.", "Why it matters.", "What good looks like and the deadline.", "His freedom and the budget.", "When we'll check in, and support."],
      model: ["Ravi, could you organise our quarterly training day on 15 March?", "It matters because it's the one day the whole team learns together, and last time people said it was too rushed.", "A good day would have a venue near the office, lunch, and three short sessions with breaks.", "You decide the venue and the schedule, with a budget of up to ₹30,000.", "Let's meet next Friday to look at your plan, and come to me any time if you get stuck."],
    },
    teach: {
      prompt: "Teach it: how do you delegate a task well?",
      model: "Give five things: the task, why it matters, what good looks like, the deadline, and when you'll check in, with an offer of support. Say what's fixed and what they can decide, like a budget limit. Check understanding by asking What do you need from me to get started?, not Do you understand? Then trust them: don't micromanage, check in when you agreed, and thank them when it's done. Never just say Do the needful.",
    },
    exam: {
      sort: { question: "Clear delegating or not?", columns: ["clear", "not clear"], rows: [["It's due on the 5th; let's meet on the 2nd.", 0], ["Do it ASAP.", 1], ["The directors use it to plan stock.", 0], ["You handle it, I'm busy.", 1]], why: "Task, why, when, support." },
      tap: { question: "Tap the vague hand-over.", text: "Ravi, about the training day: [do the needful].", why: "Give the five parts." },
      fix: { question: "Type the word for controlling every small detail of someone's work.", answers: ["micromanage", "micromanaging"], why: "*micromanage*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "delegating.p-parts",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A clear hand-over includes:",
      "options": [
        {
          "text": "*Do the needful*",
          "feedback": "Vague."
        },
        {
          "text": "only the task",
          "feedback": "Not enough."
        },
        {
          "text": "the task, why, what good looks like, when, and support",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "only the deadline",
          "feedback": "Not enough."
        }
      ]
    },
    {
      "id": "delegating.p-why",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why say why a task matters?",
      "options": [
        {
          "text": "To make it longer.",
          "feedback": "No."
        },
        {
          "text": "People do better work when they know the reason.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's a rule.",
          "feedback": "No."
        },
        {
          "text": "It doesn't matter.",
          "feedback": "It does."
        }
      ]
    },
    {
      "id": "delegating.p-check",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Best way to check understanding?",
      "options": [
        {
          "text": "Repeat it all back.",
          "feedback": "Sounds like school."
        },
        {
          "text": "Any doubts?",
          "feedback": "*questions*."
        },
        {
          "text": "What do you need from me to get started?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Do you understand?",
          "feedback": "They'll say yes."
        }
      ]
    },
    {
      "id": "delegating.p-freedom",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which line gives clear freedom?",
      "options": [
        {
          "text": "Ask me about every detail.",
          "feedback": "Micromanaging."
        },
        {
          "text": "Do whatever.",
          "feedback": "Too vague."
        },
        {
          "text": "You decide the venue, with a budget of up to ₹30,000.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Spend anything.",
          "feedback": "No limit."
        }
      ]
    },
    {
      "id": "delegating.p-micro",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*Micromanaging* means:",
      "options": [
        {
          "text": "delegating well",
          "feedback": "Opposite."
        },
        {
          "text": "controlling every small detail of someone's work",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "managing a small team",
          "feedback": "No."
        },
        {
          "text": "a small manager",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "delegating.p-after",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "After delegating, you should:",
      "options": [
        {
          "text": "check every hour",
          "feedback": "Micromanaging."
        },
        {
          "text": "check in when agreed and be available",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "forget it",
          "feedback": "Check in."
        },
        {
          "text": "take it back at the first problem",
          "feedback": "Help instead."
        }
      ]
    },
    {
      "id": "delegating.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the vague hand-over.",
      "text": "Ravi, about the training day: [do the needful].",
      "explanation": "Give the five parts.",
      "form": "tap"
    },
    {
      "id": "delegating.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the reason.",
      "text": "Could you do the sales report? [The directors use it to plan stock.]",
      "explanation": "Why it matters.",
      "form": "tap"
    },
    {
      "id": "delegating.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the check-in.",
      "text": "It's due on the 5th. [Let's look at your draft on the 2nd.]",
      "explanation": "A check-in.",
      "form": "tap"
    },
    {
      "id": "delegating.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the 'test' question.",
      "text": "That's the task. [Do you understand?]",
      "explanation": "*What do you need from me?*",
      "form": "tap"
    },
    {
      "id": "delegating.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the limit on freedom.",
      "text": "Choose any supplier you like, [up to ₹50,000].",
      "explanation": "A clear limit.",
      "form": "tap"
    },
    {
      "id": "delegating.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the micromanaging.",
      "text": "I gave Ravi the task and [then checked his screen every hour].",
      "explanation": "Trust them.",
      "form": "tap"
    },
    {
      "id": "delegating.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Clear hand-over or not?",
      "columns": [
        "clear",
        "not clear"
      ],
      "rows": [
        {
          "label": "It's due on the 5th.",
          "answer": [
            0
          ]
        },
        {
          "label": "Do it ASAP.",
          "answer": [
            1
          ]
        },
        {
          "label": "The directors use it to plan stock.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Clear.",
      "form": "table"
    },
    {
      "id": "delegating.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which part of the hand-over?",
      "columns": [
        "why",
        "when",
        "support"
      ],
      "rows": [
        {
          "label": "It matters because clients see it.",
          "answer": [
            0
          ]
        },
        {
          "label": "by Friday 5 pm",
          "answer": [
            1
          ]
        },
        {
          "label": "Come to me if you get stuck.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Parts.",
      "form": "table"
    },
    {
      "id": "delegating.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good delegating or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "saying what's fixed and what's their choice",
          "answer": [
            0
          ]
        },
        {
          "label": "checking every hour",
          "answer": [
            1
          ]
        },
        {
          "label": "thanking them when it's done",
          "answer": [
            0
          ]
        },
        {
          "label": "*You handle it, I'm busy*",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "delegating.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for controlling every small detail of someone's work.",
      "fields": [
        {
          "answers": [
            "micromanage",
            "micromanaging"
          ],
          "format": "text"
        }
      ],
      "explanation": "*micromanage*.",
      "form": "fix"
    },
    {
      "id": "delegating.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Could you take over the sales report?"
      ],
      "explanation": "The task.",
      "form": "fix"
    },
    {
      "id": "delegating.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it clear and type it: *Do the report ASAP.* (start *Could you do the report by*)",
      "fields": [
        {
          "answers": [
            "Could you do the report by Friday?",
            "Could you do the report by Friday, please?",
            "Could you do the report by 5 pm on Friday?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "A real date.",
      "form": "fix"
    },
    {
      "id": "delegating.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Check understanding and type it: *Do you understand?* (start *What do you need*)",
      "fields": [
        {
          "answers": [
            "What do you need from me to get started?",
            "What do you need from me?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Better check.",
      "form": "fix"
    },
    {
      "id": "delegating.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Let's meet on Friday to look at your plan."
      ],
      "explanation": "A check-in.",
      "form": "fix"
    },
    {
      "id": "delegating.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Offer support and type it: (start *Come to me*)",
      "fields": [
        {
          "answers": [
            "Come to me if you get stuck.",
            "Come to me any time if you get stuck.",
            "Come to me if you need help."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Support.",
      "form": "fix"
    },
    {
      "id": "delegating.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What are the parts of a clear hand-over? [2]",
      "modelAnswer": "The task and why it matters.\nWhat good looks like, when, and when you'll check in.",
      "form": "short"
    },
    {
      "id": "delegating.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why ask What do you need from me? instead of Do you understand? [2]",
      "modelAnswer": "People usually say yes to Do you understand?\nThe open question shows what they really need.",
      "form": "short"
    },
    {
      "id": "delegating.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What should you do after delegating a task? [3]",
      "modelAnswer": "Check in at the agreed time, not every hour.\nBe available if they get stuck.\nThank them specifically when it's done.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 40 (Formal: everyday work). Status updates to your manager.

export const statusUpdates: Topic = {
  id: "status-updates",
  ...usageLesson("status-updates", {
    title: "Status updates: telling your manager where things are",
    summary: "Keeping your manager informed in a short message or email, so they never have to chase you: the three-part update (done, next, blockers or risks), the overall status in one line first (On track for Friday / One day behind), facts and numbers, flagging problems early with a suggested fix (The supplier is two days late. I suggest we use the backup supplier for this week), asking clearly for what you need, and slips like Work is going on, Everything is fine (when it isn't), hiding a delay until the deadline, and a long story instead of the status.",
    workshop: "Sort update lines into done, next and blockers, then write a status update.",
    notes: [
      {
        heading: "Status first",
        text: "Your manager wants the answer at once:\n- **The report is on track for Friday.**\n- **The website launch is one day behind; it'll be ready on Tuesday.**\nThen the details.",
      },
      {
        heading: "Done, next, blockers",
        text: "- **Done**: *I've finished the sales figures and the first two charts.*\n- **Next**: *Today I'll write the summary; tomorrow, the slides.*\n- **Blockers or risks**: *I'm waiting for the March numbers from accounts.*\nShort lines or bullet points are fine.",
      },
      {
        heading: "Flag problems early, with a fix",
        text: "Bad news early is much better than bad news late:\n- **The supplier is two days late with the labels. I suggest we use the backup supplier for this week; it costs ₹2,000 more. Shall I go ahead?**\nA problem + a suggested fix + a clear question.",
      },
      {
        heading: "Ask for what you need",
        text: "- **Could you approve the extra ₹2,000 by tomorrow?**\n- **Could you ask accounts to send the March figures?**\nNot a hint buried in the middle of a long message.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Work is going on* → what's done, what's next\n- *Everything is fine* when it isn't\n- Hiding a delay until the deadline\n- A long story before the status\n- A problem with no suggested fix",
      },
    ],
    sheet: {
      definitions: [
        { term: "on track", meaning: "Going as planned, on time." },
        { term: "blocker", meaning: "Something stopping your progress." },
        { term: "flag (a problem)", meaning: "Tell someone about it early." },
      ],
      points: ["Status in one line first.", "Done, next, blockers.", "Flag problems early, with a fix and a clear ask."],
      mistakes: ["Work is going on", "hiding delays", "no suggested fix"],
      tip: "Your manager should never have to chase you.",
    },
    choose: [
      { name: "status", question: "Best first line of an update?", right: ["The report is on track for Friday.", "Yes."], wrong: [["Work is going on.", "Says nothing."], ["So on Monday I started and then…", "Status first."], ["Everything is fine, don't worry.", "Vague."]] },
      { name: "flag", question: "The supplier is late. Best message?", right: ["The supplier is two days late. I suggest we use the backup supplier this week. Shall I go ahead?", "Yes: problem, fix, question."], wrong: [["say nothing until the deadline", "Too late."], ["Problem with supplier.", "No fix."], ["It's not my fault.", "Not helpful."]] },
      { name: "blocker", question: "Which is a blocker?", right: ["I'm waiting for the March numbers from accounts.", "Yes."], wrong: [["I've finished the charts.", "Done."], ["Tomorrow I'll write the summary.", "Next."], ["The report is on track.", "Status."]] },
    ],
    write: {
      task: "Write a short status update (60–110 words) to your manager, **Priya**, about the **quarterly report** due **Friday**. **Done**: sales figures and two charts. **Next**: summary today, slides tomorrow. **Blocker**: still waiting for **March figures from accounts**; without them by **Wednesday**, the report will be **one day late**. Suggest a fix and ask for what you need.",
      target: [60, 110],
      work: true,
      frame: [
        { label: "Status", hint: "*The report is on track for Friday, but…*" },
        { label: "Done and next", hint: "*I've finished… Today… tomorrow…*" },
        { label: "Blocker + fix", hint: "*I'm still waiting for… I suggest…*" },
        { label: "The ask", hint: "*Could you…?*" },
      ],
      parts: [
        { label: "Status first", pattern: /^[\s\S]{0,140}\b(?:on track|behind|late)\b/i, missing: "Give the status in the first line: on track, or behind." },
        { label: "The blocker", pattern: /\bMarch figures\b/i, missing: "Name the blocker: the March figures from accounts." },
        { label: "A clear ask", pattern: /\b(?:could you|would you|can you)\b/i, missing: "Ask clearly for what you need." },
      ],
      checklist: ["The status in the first line.", "What's done and what's next.", "The blocker, and its effect.", "A suggested fix.", "A clear ask."],
      model: ["Hi Priya,", "Quick update: the quarterly report is on track for Friday, but there's one risk.", "I've finished the sales figures and the first two charts. Today I'm writing the summary, and tomorrow I'll do the slides.", "I'm still waiting for the March figures from accounts, because their system was down last week. If I don't have them by Wednesday, the report will be one day late. I suggest I use the February figures as a placeholder and update them later.", "Could you ask accounts to send the March figures by Wednesday?", "Thanks,\nAnu"],
    },
    teach: {
      prompt: "Teach it: how do you write a good status update?",
      model: "Put the status in the first line: on track for Friday, or one day behind. Then say what's done, what's next, and any blockers or risks, in short lines. Flag problems early, not at the deadline, and always suggest a fix with a clear question, like Shall I go ahead? Ask directly for what you need. Avoid vague lines like Work is going on, and never say everything is fine when it isn't.",
    },
    exam: {
      sort: { question: "Done, next, or blocker?", columns: ["done", "next", "blocker"], rows: [["I've finished the charts.", 0], ["Tomorrow I'll do the slides.", 1], ["I'm waiting for the March figures.", 2], ["I've sent the draft to Ravi.", 0]], why: "Three parts." },
      tap: { question: "Tap the vague update.", text: "Hi Priya, [work is going on]. Will update.", why: "What's done, what's next?" },
      fix: { question: "Type the missing word: going as planned, on time. *on ___*", answers: ["track"], why: "*on track*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "status-updates.p-first",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best first line of an update?",
      "options": [
        {
          "text": "So on Monday I started…",
          "feedback": "Status first."
        },
        {
          "text": "The report is on track for Friday.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Don't worry.",
          "feedback": "Vague."
        },
        {
          "text": "Work is going on.",
          "feedback": "Says nothing."
        }
      ]
    },
    {
      "id": "status-updates.p-parts",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The three parts of an update are:",
      "options": [
        {
          "text": "only problems",
          "feedback": "Not enough."
        },
        {
          "text": "done, next, blockers",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "hello, story, goodbye",
          "feedback": "No."
        },
        {
          "text": "only good news",
          "feedback": "Not honest."
        }
      ]
    },
    {
      "id": "status-updates.p-blocker",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is a blocker?",
      "options": [
        {
          "text": "I'm waiting for the March figures.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "On track for Friday.",
          "feedback": "Status."
        },
        {
          "text": "Tomorrow, the slides.",
          "feedback": "Next."
        },
        {
          "text": "I've finished the charts.",
          "feedback": "Done."
        }
      ]
    },
    {
      "id": "status-updates.p-early",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "When should you flag a problem?",
      "options": [
        {
          "text": "at the deadline",
          "feedback": "Too late."
        },
        {
          "text": "only if asked",
          "feedback": "Flag it."
        },
        {
          "text": "as early as possible",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "never",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "status-updates.p-fix",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A good problem message includes:",
      "options": [
        {
          "text": "the problem, a suggested fix and a clear question",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "only the problem",
          "feedback": "Add a fix."
        },
        {
          "text": "blame",
          "feedback": "No."
        },
        {
          "text": "a long story",
          "feedback": "Short."
        }
      ]
    },
    {
      "id": "status-updates.p-ontrack",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*On track* means:",
      "options": [
        {
          "text": "on a train",
          "feedback": "No."
        },
        {
          "text": "cancelled",
          "feedback": "No."
        },
        {
          "text": "going as planned, on time",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "late",
          "feedback": "Opposite."
        }
      ]
    },
    {
      "id": "status-updates.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the vague update.",
      "text": "Hi Priya, [work is going on].",
      "explanation": "Done, next, blockers.",
      "form": "tap"
    },
    {
      "id": "status-updates.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the status.",
      "text": "[The report is on track for Friday.] I've finished the charts.",
      "explanation": "Status first.",
      "form": "tap"
    },
    {
      "id": "status-updates.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the blocker.",
      "text": "[I'm still waiting for the March figures from accounts.]",
      "explanation": "Blocker.",
      "form": "tap"
    },
    {
      "id": "status-updates.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the suggested fix.",
      "text": "The supplier is late. [I suggest we use the backup supplier.]",
      "explanation": "Fix.",
      "form": "tap"
    },
    {
      "id": "status-updates.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the clear ask.",
      "text": "[Could you ask accounts to send the figures by Wednesday?]",
      "explanation": "Ask.",
      "form": "tap"
    },
    {
      "id": "status-updates.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the hidden problem.",
      "text": "All fine! [(The report will be two days late.)]",
      "explanation": "Flag it early.",
      "form": "tap"
    },
    {
      "id": "status-updates.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Done, next or blocker?",
      "columns": [
        "done",
        "next",
        "blocker"
      ],
      "rows": [
        {
          "label": "I've finished the charts.",
          "answer": [
            0
          ]
        },
        {
          "label": "Tomorrow I'll do the slides.",
          "answer": [
            1
          ]
        },
        {
          "label": "I'm waiting for approval.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Parts.",
      "form": "table"
    },
    {
      "id": "status-updates.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Good update or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "status in the first line",
          "answer": [
            0
          ]
        },
        {
          "label": "Work is going on.",
          "answer": [
            1
          ]
        },
        {
          "label": "a suggested fix",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "status-updates.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "flagging a delay early",
          "answer": [
            0
          ]
        },
        {
          "label": "hiding it until the deadline",
          "answer": [
            1
          ]
        },
        {
          "label": "a clear question to the manager",
          "answer": [
            0
          ]
        },
        {
          "label": "Everything is fine (when it isn't)",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Honest and early.",
      "form": "table"
    },
    {
      "id": "status-updates.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the missing word: *on ___* (going as planned).",
      "fields": [
        {
          "answers": [
            "track"
          ],
          "format": "text"
        }
      ],
      "explanation": "*track*.",
      "form": "fix"
    },
    {
      "id": "status-updates.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "The report is on track for Friday."
      ],
      "explanation": "Status.",
      "form": "fix"
    },
    {
      "id": "status-updates.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it a real update and type it: *Work is going on.* (start *The report is*)",
      "fields": [
        {
          "answers": [
            "The report is on track for Friday.",
            "The report is one day behind.",
            "The report is on track."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Status.",
      "form": "fix"
    },
    {
      "id": "status-updates.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Flag a problem with a fix and type it: (supplier late; use backup; start *The supplier is*)",
      "fields": [
        {
          "answers": [
            "The supplier is late. I suggest we use the backup supplier.",
            "The supplier is two days late. I suggest we use the backup supplier this week."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Problem + fix.",
      "form": "fix"
    },
    {
      "id": "status-updates.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "I suggest we use the backup supplier."
      ],
      "explanation": "Fix.",
      "form": "fix"
    },
    {
      "id": "status-updates.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Ask clearly and type it: (accounts should send figures by Wednesday; start *Could you ask*)",
      "fields": [
        {
          "answers": [
            "Could you ask accounts to send the figures by Wednesday?",
            "Could you ask accounts to send the March figures by Wednesday?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Clear ask.",
      "form": "fix"
    },
    {
      "id": "status-updates.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What are the three parts of a status update? [2]",
      "modelAnswer": "What's done and what's next.\nAny blockers or risks.",
      "form": "short"
    },
    {
      "id": "status-updates.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why flag problems early? [2]",
      "modelAnswer": "There's still time to fix them.\nYour manager isn't surprised at the deadline.",
      "form": "short"
    },
    {
      "id": "status-updates.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What should a message about a problem include? [3]",
      "modelAnswer": "The problem, with facts and numbers.\nA suggested fix for it.\nA clear question or request to the manager.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

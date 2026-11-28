import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 44 (Work pack: office and IT). Daily stand-ups, estimates and saying when work will be late.

export const standupsEstimates: Topic = {
  id: "standups-estimates",
  ...usageLesson("standups-estimates", {
    title: "Stand-ups and estimates you can keep",
    summary: "The spoken English of project work in IT and other teams: the daily stand-up in about 30 seconds (Yesterday I…, Today I'll…, I'm blocked on…), estimates with a range and an assumption (About two days, assuming the design is final), saying I don't know yet and when you will know, warning early when work will be late with a reason and options, and pushing back on extra work politely by asking about priorities (I can do that, but it would delay the payment page by two days. Which is the priority?), with slips like Will try (meaning no), It'll be done today itself (when you aren't sure), It's done, only testing is pending, No issues (when you're blocked) and long stand-up stories.",
    workshop: "Choose honest estimates and updates, then give a stand-up update with the coach.",
    notes: [
      {
        heading: "The daily stand-up in 30 seconds",
        text: "A **stand-up** is a short daily team meeting. Three lines:\n- **Yesterday I finished the login page.**\n- **Today I'll start on the password reset.**\n- **I'm blocked on the email server details; I'll check with Ravi after this.**\nNo long stories: problems are solved after the meeting, with the people involved.",
      },
      {
        heading: "Estimates you can keep",
        text: "An **estimate** is a careful guess of how long something will take. Give a **range** or *about*, and the **assumption**:\n- **About two days, assuming the design is final.**\n- **Two to three days, depending on the test results.**\n- Don't know yet? **I'm not sure yet. I'll look into it and give you an estimate by 3 pm.**\nNot *Will try* or *Today itself* when you aren't sure.",
      },
      {
        heading: "When it will be late",
        text: "Say it **early**, with the reason, a new date, and options:\n- **The report export will take one more day, because the data format changed.**\n- **I can deliver the basic version today, or the full one tomorrow. Which would you prefer?**\nBad news on Tuesday is better than a surprise on Friday.",
      },
      {
        heading: "Extra work: ask about priorities",
        text: "When someone adds work, don't just say yes, or no:\n- **I can do that, but it would delay the payment page by two days. Which is the priority?**\n- **Could we add it to next week's work instead?**\nThis is honest, and it lets the manager decide.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Will try* (meaning no) → **I don't think I can by Friday, but I could by Monday.**\n- *It'll be done today itself* (when unsure) → **I'll aim for today, but it may be tomorrow, because…**\n- *It's done, only testing is pending* → **The code is written; testing will take one more day.**\n- *No issues* when you're blocked → say the blocker\n- Five-minute stand-up stories",
      },
    ],
    sheet: {
      definitions: [
        { term: "stand-up", meaning: "A short daily team meeting: yesterday, today, blockers." },
        { term: "estimate", meaning: "A careful guess of how long something will take." },
      ],
      points: ["Stand-up: yesterday, today, blocked.", "Estimates: a range, plus the assumption.", "Late? Early, with a reason and options; extra work? Ask about priorities."],
      mistakes: ["Will try.", "Today itself.", "It's done, only testing is pending."],
      tip: "*Assuming…* turns a guess into an estimate you can defend.",
    },
    choose: [
      { name: "update", question: "Best stand-up update?", right: ["Yesterday I finished the login page. Today I'll start the password reset. I'm blocked on the server details.", "Yes: three short lines."], wrong: [["So, on Monday, I first opened my laptop and…", "Too long."], ["No issues.", "Not true if you're blocked."], ["Working on it.", "On what?"]] },
      { name: "estimate", question: "Your manager asks how long a task will take. Best answer?", right: ["About two days, assuming the design is final.", "Yes: a range and an assumption."], wrong: [["Today itself.", "Can you keep that?"], ["Will try.", "Not an estimate."], ["Don't know.", "Say when you'll know."]] },
      { name: "extra", question: "A manager adds a task. It would delay your current work. Best reply?", right: ["I can do that, but it would delay the payment page by two days. Which is the priority?", "Yes: honest, and they decide."], wrong: [["Okay. (and miss both deadlines)", "Say the cost."], ["No.", "Too blunt."], ["Not my job.", "Rude."]] },
    ],
    talk: {
      task: "Give your update at the daily stand-up (about 30 seconds). **Yesterday** you finished the login page; **today** you'll start the password reset; you're **blocked**, waiting for the email server details from Ravi. Then your manager asks how long the password reset will take: give an **estimate with an assumption**.",
      seconds: [20, 50],
      ask: [
        "Manager: Okay, your turn. And how long do you think the password reset will take?",
      ],
      cues: [
        { label: "Yesterday", hint: "*Yesterday I finished…*" },
        { label: "Today", hint: "*Today I'll start…*" },
        { label: "Blocked", hint: "*I'm blocked on…; I'll check with Ravi…*" },
        { label: "Estimate", hint: "*About two days, assuming…*" },
      ],
      parts: [
        { label: "Yesterday", pattern: /\byesterday\b/i, missing: "Say what you did yesterday." },
        { label: "Today", pattern: /\btoday\b/i, missing: "Say what you'll do today." },
        { label: "The blocker", pattern: /\bblock/i, missing: "Say what you're blocked on: the email server details." },
        { label: "An estimate with an assumption", pattern: /\b(?:assuming|as long as|provided|depending on|if I get)\b/i, missing: "Give an estimate with an assumption: *about two days, assuming…*" },
      ],
      checklist: ["Three short lines: yesterday, today, blocked.", "I said who I'll check with.", "My estimate had a range or *about*.", "I gave the assumption."],
      model: [
        "Yesterday I finished the login page, and it's ready for testing.",
        "Today I'll start on the password reset.",
        "I'm blocked on the email server details, so I'll check with Ravi straight after this.",
        "For the password reset, I'd say about two days, assuming I get the server details today.",
      ],
    },
    teach: {
      prompt: "Teach it: how do you give stand-up updates and estimates?",
      model: "At a stand-up, keep it to three short lines: what you did yesterday, what you'll do today, and what you're blocked on. When you give an estimate, use about or a range and say the assumption, like about two days, assuming the design is final. If you don't know, say when you'll know. If work will be late, say so early, with the reason, a new date and options. When someone adds work, say what it would delay and ask which is the priority. Don't say will try or today itself unless you mean it.",
    },
    exam: {
      sort: { question: "Honest update or not?", columns: ["honest", "not honest"], rows: [["About two days, assuming the design is final.", 0], ["It'll be done today itself. (not sure)", 1], ["I'm blocked on the server details.", 0], ["No issues. (when blocked)", 1]], why: "Honest and specific." },
      tap: { question: "Tap the assumption.", text: "About two days, [assuming the design is final].", why: "The assumption." },
      fix: { question: "Make it an honest estimate and type it: *Will try to finish.* (start *About two days, assuming*)", answers: ["About two days, assuming the design is final.", "About two days, assuming I get the server details today.", "About two days, assuming nothing changes."], why: "A range and an assumption." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "standups-estimates.p-standup",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A *stand-up* is:",
      "options": [
        {
          "text": "a comedy show",
          "feedback": "Not here."
        },
        {
          "text": "a desk",
          "feedback": "No."
        },
        {
          "text": "a long weekly review",
          "feedback": "No."
        },
        {
          "text": "a short daily team meeting",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "standups-estimates.p-three",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The three lines of a stand-up:",
      "options": [
        {
          "text": "hello, story, goodbye",
          "feedback": "No."
        },
        {
          "text": "yesterday, today, blocked",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "problems only",
          "feedback": "Not enough."
        },
        {
          "text": "plans for next year",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "standups-estimates.p-estimate",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A good estimate has:",
      "options": [
        {
          "text": "a range or *about*, plus the assumption",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "*today itself*",
          "feedback": "Can you keep it?"
        },
        {
          "text": "*will try*",
          "feedback": "Not an estimate."
        },
        {
          "text": "an exact minute",
          "feedback": "Unrealistic."
        }
      ]
    },
    {
      "id": "standups-estimates.p-unsure",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "You don't know how long yet. You say:",
      "options": [
        {
          "text": "Will try.",
          "feedback": "Vague."
        },
        {
          "text": "Today itself.",
          "feedback": "A guess."
        },
        {
          "text": "No idea.",
          "feedback": "Say when you'll know."
        },
        {
          "text": "I'll look into it and give you an estimate by 3 pm.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "standups-estimates.p-late",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Work will be late. When do you say?",
      "options": [
        {
          "text": "as early as possible, with a reason and options",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "at the deadline",
          "feedback": "Too late."
        },
        {
          "text": "only if asked",
          "feedback": "Say it."
        },
        {
          "text": "never",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "standups-estimates.p-extra",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A manager adds work that will delay your task. You say:",
      "options": [
        {
          "text": "Not my job.",
          "feedback": "Rude."
        },
        {
          "text": "I can, but it would delay the payment page. Which is the priority?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "No.",
          "feedback": "Too blunt."
        },
        {
          "text": "Okay. (and miss both)",
          "feedback": "Say the cost."
        }
      ]
    },
    {
      "id": "standups-estimates.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the blocker.",
      "text": "Today I'll start testing. [I'm blocked on the server details.]",
      "explanation": "Blocker.",
      "form": "tap"
    },
    {
      "id": "standups-estimates.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the assumption.",
      "text": "About two days, [assuming the design is final].",
      "explanation": "Assumption.",
      "form": "tap"
    },
    {
      "id": "standups-estimates.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the promise that may not be true.",
      "text": "Don't worry, [it'll be done today itself].",
      "explanation": "*I'll aim for today, but…*",
      "form": "tap"
    },
    {
      "id": "standups-estimates.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the options.",
      "text": "One more day is needed. [I can deliver the basic version today, or the full one tomorrow.]",
      "explanation": "Options.",
      "form": "tap"
    },
    {
      "id": "standups-estimates.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the misleading line.",
      "text": "[It's done, only testing is pending.]",
      "explanation": "*The code is written; testing will take a day.*",
      "form": "tap"
    },
    {
      "id": "standups-estimates.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the priority question.",
      "text": "It would delay the payment page by two days. [Which is the priority?]",
      "explanation": "Priority.",
      "form": "tap"
    },
    {
      "id": "standups-estimates.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Honest or not?",
      "columns": [
        "honest",
        "not honest"
      ],
      "rows": [
        {
          "label": "About two days, assuming the design is final.",
          "answer": [
            0
          ]
        },
        {
          "label": "Today itself. (not sure)",
          "answer": [
            1
          ]
        },
        {
          "label": "I'm blocked on the server.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Honest.",
      "form": "table"
    },
    {
      "id": "standups-estimates.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Yesterday, today or blocked?",
      "columns": [
        "yesterday",
        "today",
        "blocked"
      ],
      "rows": [
        {
          "label": "I finished the login page.",
          "answer": [
            0
          ]
        },
        {
          "label": "I'll start the reset.",
          "answer": [
            1
          ]
        },
        {
          "label": "I'm waiting for the server details.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Stand-up.",
      "form": "table"
    },
    {
      "id": "standups-estimates.p-sort-d",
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
          "label": "warning early about a delay",
          "answer": [
            0
          ]
        },
        {
          "label": "a five-minute stand-up story",
          "answer": [
            1
          ]
        },
        {
          "label": "asking which is the priority",
          "answer": [
            0
          ]
        },
        {
          "label": "No issues. (when blocked)",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "standups-estimates.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word: a careful guess of how long something will take.",
      "fields": [
        {
          "answers": [
            "estimate"
          ],
          "format": "text"
        }
      ],
      "explanation": "*estimate*.",
      "form": "fix"
    },
    {
      "id": "standups-estimates.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Today I'll start the password reset."
      ],
      "explanation": "Today.",
      "form": "fix"
    },
    {
      "id": "standups-estimates.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it honest and type it: *Will try.* (start *I don't think I can by Friday, but*)",
      "fields": [
        {
          "answers": [
            "I don't think I can by Friday, but I could by Monday.",
            "I don't think I can by Friday, but I could do it by Monday."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Honest.",
      "form": "fix"
    },
    {
      "id": "standups-estimates.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Add an assumption and type it: *Two days.* (start *About two days, assuming*)",
      "fields": [
        {
          "answers": [
            "About two days, assuming the design is final.",
            "About two days, assuming nothing changes.",
            "About two days, assuming I get the server details today."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Assumption.",
      "form": "fix"
    },
    {
      "id": "standups-estimates.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Which is the priority?"
      ],
      "explanation": "Priority.",
      "form": "fix"
    },
    {
      "id": "standups-estimates.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Ask about priorities and type it: (start *I can do that, but*)",
      "fields": [
        {
          "answers": [
            "I can do that, but it would delay the payment page. Which is the priority?",
            "I can do that, but it would delay the payment page by two days. Which is the priority?",
            "I can do that, but it would delay my other work. Which is the priority?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Priority.",
      "form": "fix"
    },
    {
      "id": "standups-estimates.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What do you say at a stand-up? [2]",
      "modelAnswer": "What you did yesterday and what you'll do today.\nAnything you're blocked on, briefly.",
      "form": "short"
    },
    {
      "id": "standups-estimates.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What makes a good estimate? [2]",
      "modelAnswer": "A range or about, not an exact promise.\nThe assumption it depends on, said clearly.",
      "form": "short"
    },
    {
      "id": "standups-estimates.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What should you do when your work will be late? [3]",
      "modelAnswer": "Say so as early as possible, before the deadline.\nGive the reason and a realistic new date.\nOffer options, like a basic version first.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

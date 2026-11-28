import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 44 (Work pack: office and IT). Writing bug reports people can act on.

export const bugReports: Topic = {
  id: "bug-reports",
  ...usageLesson("bug-reports", {
    title: "Writing a bug report someone can fix",
    summary: "Reporting a problem in software or an app so a developer or support team can find and fix it, whether you're a tester, a developer or an ordinary user: a specific title (PDF download fails for invoices over ₹1,00,000), numbered steps to reproduce, the expected result and the actual result, how often it happens and since when, the version, device or browser, a screenshot, the impact on work, one bug per report, and calm, factual wording, with slips like Not working, please check, Urgent!!!, It's not working at my end and Who coded this?",
    workshop: "Choose clear titles and steps, then write a bug report from your notes.",
    notes: [
      {
        heading: "A report someone can act on",
        text: "A good **bug** report (a bug is a mistake in software) has:\n1. **A specific title**\n2. **Steps to reproduce**: what to do, in order, to make it happen again\n3. **Expected result**: what should happen\n4. **Actual result**: what happens instead, with the exact error\n5. **How often, and since when**; the **version** and **device or browser**\n6. **The impact**, and a **screenshot**",
      },
      {
        heading: "A specific title",
        text: "The title should say **what fails** and **when**:\n- ✓ **PDF download fails for invoices over ₹1,00,000**\n- ✓ **Login button does nothing on Android 14**\n- ✗ *Urgent!!! Not working*\n- ✗ *Problem in app*",
      },
      {
        heading: "Steps, expected, actual",
        text: "Write steps so someone else can follow them exactly:\n*1. Open the billing app (version 3.2) in Chrome.\n2. Create an invoice for ₹1,20,000.\n3. Click Download PDF.*\n**Expected result**: the PDF downloads.\n**Actual result**: an error says *File not found*.\nOne bug per report: two problems need two reports.",
      },
      {
        heading: "Facts, not blame",
        text: "- **This blocks month-end invoices for three clients.** (the impact, calmly)\n- **It started after Monday's update.** (a useful clue, not an accusation)\nNot *Who coded this?* or *Very bad app.* The developer is on your side.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Not working, please check* → steps, expected and actual result\n- *Urgent!!!* with no reason → **the impact**\n- *It's not working at my end* with no details → version, browser, steps\n- Two or three bugs in one report\n- *Who coded this?* → facts, calmly",
      },
    ],
    sheet: {
      definitions: [
        { term: "bug", meaning: "A mistake in software that makes it go wrong." },
        { term: "steps to reproduce", meaning: "What to do, in order, to make a bug happen again." },
      ],
      points: ["A title that says what fails and when.", "Steps, expected result, actual result.", "How often, since when, version, impact; one bug per report."],
      mistakes: ["Not working, please check.", "Urgent!!!", "Who coded this?"],
      tip: "If someone else can't make it happen again, they can't fix it.",
    },
    choose: [
      { name: "title", question: "Which is the best bug title?", right: ["PDF download fails for invoices over ₹1,00,000", "Yes: what fails, and when."], wrong: [["Urgent!!! Not working", "Says nothing."], ["Problem in app", "Which problem?"], ["Please check fast", "Not a title."]] },
      { name: "actual", question: "Which line is an *actual result*?", right: ["An error says \"File not found\".", "Yes: what really happens."], wrong: [["The PDF should download.", "That's expected."], ["Click Download PDF.", "That's a step."], ["Very bad app.", "Not a fact."]] },
      { name: "two", question: "You found two different bugs. What do you do?", right: ["Write two separate reports.", "Yes: one bug per report."], wrong: [["Put both in one report.", "Harder to fix and track."], ["Report only the worse one.", "Report both."], ["Tell someone in the corridor.", "Write it down."]] },
    ],
    write: {
      task: "Write a bug report (60–120 words) from your notes. **Billing app, version 3.2, in Chrome.** Create an invoice **over ₹1,00,000** and click **Download PDF**: an error says **\"File not found\"**. Invoices **under ₹1,00,000 download fine**. It happens **every time**, since **Monday's update**. It's blocking invoices for **three clients due on Friday**. You have a screenshot. Include a title, steps to reproduce, and the expected and actual results.",
      target: [60, 120],
      work: true,
      frame: [
        { label: "Title", hint: "*Title: PDF download fails for…*" },
        { label: "Steps to reproduce", hint: "*1. Open… 2. Create… 3. Click…*" },
        { label: "Expected and actual", hint: "*Expected result: … Actual result: …*" },
        { label: "How often, impact", hint: "*This happens every time, since… It blocks…*" },
      ],
      parts: [
        { label: "Steps", pattern: /\b1\.\s|\bsteps?\b/i, missing: "Add numbered steps to reproduce: *1. Open the billing app…*" },
        { label: "Expected result", pattern: /\bexpected\b/i, missing: "Say what should happen: *Expected result: the PDF downloads.*" },
        { label: "Actual result", pattern: /\bactual\b|File not found/i, missing: "Say what actually happens: the \"File not found\" error." },
        { label: "The impact", pattern: /\b(?:Friday|clients?|blocks?)\b/i, missing: "Give the impact: three clients' invoices due on Friday." },
      ],
      checklist: ["A specific title.", "Numbered steps someone else can follow.", "Expected and actual results, with the exact error.", "How often, since when, the version and browser.", "The impact, calmly; a screenshot."],
      model: [
        "Title: PDF download fails for invoices over ₹1,00,000",
        "Steps to reproduce:\n1. Open the billing app (version 3.2) in Chrome.\n2. Create an invoice for ₹1,20,000.\n3. Click Download PDF.",
        "Expected result: the PDF downloads.",
        "Actual result: an error message says \"File not found\". Invoices under ₹1,00,000 download normally.",
        "This happens every time, and it started after Monday's update. It's blocking invoices for three clients that are due on Friday. A screenshot of the error is attached.",
      ],
    },
    teach: {
      prompt: "Teach it: how do you write a good bug report?",
      model: "Give it a specific title that says what fails and when. Write numbered steps to reproduce, so someone else can make the bug happen again. Then give the expected result and the actual result, with the exact error message. Say how often it happens and since when, which version, device or browser you used, and the impact on your work, and attach a screenshot. Write one bug per report, and keep it calm and factual: no Urgent!!! and no blame.",
    },
    exam: {
      sort: { question: "Useful in a bug report or not?", columns: ["useful", "not useful"], rows: [["Steps to reproduce", 0], ["Urgent!!! Not working", 1], ["The exact error message", 0], ["Who coded this?", 1]], why: "Facts help fix it." },
      tap: { question: "Tap the expected result.", text: "Click Save. [The invoice should save.] Instead, the page goes blank.", why: "What should happen." },
      fix: { question: "Type the missing word: what should happen is the *___ result*.", answers: ["expected"], why: "*expected result*; what really happens is the *actual result*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "bug-reports.p-title",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best bug title?",
      "options": [
        {
          "text": "Urgent!!! Not working",
          "feedback": "Says nothing."
        },
        {
          "text": "Problem in app",
          "feedback": "Which?"
        },
        {
          "text": "PDF download fails for invoices over ₹1,00,000",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Please check fast",
          "feedback": "Not a title."
        }
      ]
    },
    {
      "id": "bug-reports.p-steps",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*Steps to reproduce* are:",
      "options": [
        {
          "text": "how to fix it",
          "feedback": "No."
        },
        {
          "text": "who caused it",
          "feedback": "No."
        },
        {
          "text": "what to do, in order, to make the bug happen again",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "the history of the app",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "bug-reports.p-expected",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The *expected result* is:",
      "options": [
        {
          "text": "what actually happens",
          "feedback": "That's actual."
        },
        {
          "text": "what should happen",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "the error message",
          "feedback": "That's actual."
        },
        {
          "text": "the deadline",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "bug-reports.p-one",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Two different bugs need:",
      "options": [
        {
          "text": "a phone call only",
          "feedback": "Write it down."
        },
        {
          "text": "nothing",
          "feedback": "Report them."
        },
        {
          "text": "one long report",
          "feedback": "Harder to fix."
        },
        {
          "text": "two separate reports",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "bug-reports.p-details",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which detail helps most?",
      "options": [
        {
          "text": "the version and the browser you used",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "who you think coded it",
          "feedback": "No."
        },
        {
          "text": "the weather",
          "feedback": "No."
        },
        {
          "text": "your mood",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "bug-reports.p-tone",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The best tone for a bug report:",
      "options": [
        {
          "text": "angry, to show it's urgent",
          "feedback": "No."
        },
        {
          "text": "calm and factual",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "very long and emotional",
          "feedback": "No."
        },
        {
          "text": "blaming the developer",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "bug-reports.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the vague report.",
      "text": "Hi team, [not working, please check].",
      "explanation": "Steps, expected, actual.",
      "form": "tap"
    },
    {
      "id": "bug-reports.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the actual result.",
      "text": "Expected: the PDF downloads. [Actual: an error says \"File not found\".]",
      "explanation": "Actual.",
      "form": "tap"
    },
    {
      "id": "bug-reports.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the blaming line.",
      "text": "The page goes blank. [Who coded this?]",
      "explanation": "Facts, calmly.",
      "form": "tap"
    },
    {
      "id": "bug-reports.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the useful clue.",
      "text": "It happens every time, and [it started after Monday's update].",
      "explanation": "Clue.",
      "form": "tap"
    },
    {
      "id": "bug-reports.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the impact.",
      "text": "The export fails, [so we can't send month-end reports to three clients].",
      "explanation": "Impact.",
      "form": "tap"
    },
    {
      "id": "bug-reports.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the step.",
      "text": "[2. Create an invoice for ₹1,20,000.] Then click Download.",
      "explanation": "A step.",
      "form": "tap"
    },
    {
      "id": "bug-reports.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Useful or not?",
      "columns": [
        "useful",
        "not useful"
      ],
      "rows": [
        {
          "label": "steps to reproduce",
          "answer": [
            0
          ]
        },
        {
          "label": "Urgent!!!",
          "answer": [
            1
          ]
        },
        {
          "label": "a screenshot",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Facts.",
      "form": "table"
    },
    {
      "id": "bug-reports.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which part?",
      "columns": [
        "step",
        "expected",
        "actual"
      ],
      "rows": [
        {
          "label": "Click Download PDF.",
          "answer": [
            0
          ]
        },
        {
          "label": "The PDF downloads.",
          "answer": [
            1
          ]
        },
        {
          "label": "An error says \"File not found\".",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Parts.",
      "form": "table"
    },
    {
      "id": "bug-reports.p-sort-d",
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
          "label": "one bug per report",
          "answer": [
            0
          ]
        },
        {
          "label": "three bugs in one report",
          "answer": [
            1
          ]
        },
        {
          "label": "saying since when",
          "answer": [
            0
          ]
        },
        {
          "label": "It's not working at my end. (alone)",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "bug-reports.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word: a mistake in software.",
      "fields": [
        {
          "answers": [
            "bug"
          ],
          "format": "text"
        }
      ],
      "explanation": "*bug*.",
      "form": "fix"
    },
    {
      "id": "bug-reports.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Expected result: the PDF downloads."
      ],
      "explanation": "Expected.",
      "form": "fix"
    },
    {
      "id": "bug-reports.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it a fact and type it: *Who coded this? Very bad.* (start *It started after*)",
      "fields": [
        {
          "answers": [
            "It started after Monday's update.",
            "It started after the update on Monday."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "A clue, not blame.",
      "form": "fix"
    },
    {
      "id": "bug-reports.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Write the expected result and type it: (the PDF should download; start *Expected result*)",
      "fields": [
        {
          "answers": [
            "Expected result: the PDF downloads.",
            "Expected result: the PDF should download."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Expected.",
      "form": "fix"
    },
    {
      "id": "bug-reports.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "It started after Monday's update."
      ],
      "explanation": "Clue.",
      "form": "fix"
    },
    {
      "id": "bug-reports.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Give the impact and type it: (three clients' invoices due Friday; start *It's blocking*)",
      "fields": [
        {
          "answers": [
            "It's blocking invoices for three clients that are due on Friday.",
            "It's blocking invoices for three clients due on Friday.",
            "It's blocking three clients' invoices, due on Friday."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Impact.",
      "form": "fix"
    },
    {
      "id": "bug-reports.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What should a bug report include? [2]",
      "modelAnswer": "A specific title and numbered steps to reproduce.\nThe expected result and the actual result.",
      "form": "short"
    },
    {
      "id": "bug-reports.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why write one bug per report? [2]",
      "modelAnswer": "Each bug can be tracked and fixed on its own.\nTwo problems in one report often means one gets missed.",
      "form": "short"
    },
    {
      "id": "bug-reports.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "How should a bug report sound, and why? [3]",
      "modelAnswer": "Calm and factual, with no blame or capitals.\nThe developer is on your side and needs facts.\nThe impact shows the urgency better than Urgent!!!",
      "form": "short"
    },
  ],
  // practice-bank:end
};

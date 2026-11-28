import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 35 (Formal: leading people). Written proposals and business cases.

export const writtenProposals: Topic = {
  id: "written-proposals",
  ...usageLesson("written-proposals", {
    title: "Written proposals: making the case on one page",
    summary: "Writing a one-page proposal or business case that a busy manager can approve: a clear title and one-line summary, the problem with numbers, two or three options compared honestly (including doing nothing), your recommendation and why, the cost and the benefit, the main risk and how you'd reduce it, and the decision you need by when; headings and short paragraphs; and slips like long introductions, hiding the cost at the end, one option only, and We request you to kindly approve the same at the earliest.",
    workshop: "Order the parts of a proposal, then write a one-page proposal.",
    notes: [
      {
        heading: "The one-page shape",
        text: "- **Title and summary**: *Proposal: a second delivery van. Summary: a ₹9 lakh van would cut late deliveries by about half; I recommend we buy it in April.*\n- **The problem**, with numbers\n- **Options**, compared (including **doing nothing**)\n- **Recommendation**, and why\n- **Cost and benefit**\n- **Risk**, and how you'd reduce it\n- **The decision needed**, by when",
      },
      {
        heading: "The problem, with numbers",
        text: "- **In March, 38 of 210 deliveries (18%) were late, and we lost two regular customers.**\nNumbers turn a complaint into a case.",
      },
      {
        heading: "Options, honestly",
        text: "1. **Do nothing**: no cost, but late deliveries continue.\n2. **Hire a van when needed**: ₹4,000 a day; flexible, but often unavailable at short notice.\n3. **Buy a second van**: ₹9 lakh; on time and available, but a large one-off cost.\nShowing options proves you've thought about it, and makes your recommendation easier to trust.",
      },
      {
        heading: "Recommend, and name the risk",
        text: "- **I recommend option 3, because…**\n- **The main risk is the cost if orders fall. To reduce it, we could lease instead of buying for the first year.**\n- **Could we decide by 15 March, so the van is ready for the April peak?**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- A long introduction before the point\n- Only one option\n- Hiding the cost at the end\n- No numbers\n- *We request you to kindly approve the same at the earliest* → **Could we decide by 15 March?**",
      },
    ],
    sheet: {
      definitions: [
        { term: "business case", meaning: "A document explaining why something is worth paying for." },
        { term: "recommendation", meaning: "The option you advise, with reasons." },
      ],
      points: ["Summary first; the problem with numbers.", "Options, including doing nothing.", "Recommendation, cost, risk, and the decision needed by when."],
      mistakes: ["long introductions", "one option only", "approve the same at the earliest"],
      tip: "A busy reader should get it from the first two lines.",
    },
    choose: [
      { name: "start", question: "Best opening for a proposal?", right: ["Summary: a second delivery van would cut late deliveries by about half; I recommend buying it in April.", "Yes: the point first."], wrong: [["Our company was founded in 1998 and has grown…", "Long introduction."], ["We request you to kindly approve the same.", "Approve what?"], ["Vans are useful.", "No point."]] },
      { name: "options", question: "Why include *do nothing* as an option?", right: ["It shows the cost of not acting, and that you've considered it.", "Yes."], wrong: [["To fill space.", "No."], ["Because you want them to choose it.", "Not necessarily."], ["It's a rule.", "No."]] },
      { name: "close", question: "Best final line?", right: ["Could we decide by 15 March, so the van is ready for the April peak?", "Yes: decision and date."], wrong: [["Kindly approve the same at the earliest.", "Vague."], ["That's all.", "No ask."], ["Please consider.", "Vague."]] },
    ],
    write: {
      ideas: "report",
      task: "Write a short proposal (100–160 words) to your manager. **Problem**: in March, **38 of 210 deliveries were late**, and two customers left. **Options**: do nothing; hire a van when needed (**₹4,000 a day**); buy a second van (**₹9 lakh**). Recommend one, give the main risk and how to reduce it, and ask for a decision by **15 March**. Use short paragraphs.",
      target: [100, 160],
      work: true,
      frame: [
        { label: "Summary", hint: "*I recommend…, because…*" },
        { label: "Problem", hint: "*In March, 38 of 210…*" },
        { label: "Options", hint: "do nothing / hire / buy" },
        { label: "Risk", hint: "*The main risk is… To reduce it…*" },
        { label: "Decision", hint: "*Could we decide by 15 March?*" },
      ],
      parts: [
        { label: "The problem's numbers", pattern: /\b38\b[^.]*\b210\b/, missing: "Give the problem with numbers: 38 of 210 deliveries late." },
        { label: "Options", pattern: /\b(?:options?|do(?:ing)? nothing|hir(?:e|ing))\b/i, missing: "Compare the options, including doing nothing." },
        { label: "A risk", pattern: /\brisk\b/i, missing: "Name the main risk and how to reduce it." },
        { label: "The decision by when", pattern: /\b15 March\b/i, missing: "Ask for a decision by 15 March." },
      ],
      checklist: ["The recommendation at the start.", "The problem with numbers.", "Options, including doing nothing.", "Cost, benefit and the main risk.", "The decision needed, by when."],
      model: ["Summary: this proposal recommends buying a second delivery van, because late deliveries are costing us customers.", "In March, 38 of our 210 deliveries (18%) were late, and two regular customers moved to a competitor.", "We have three options. Doing nothing costs nothing now, but the delays will continue. Hiring a van when needed costs ₹4,000 a day, but vans are often unavailable at short notice. Buying a second van costs ₹9 lakh, but it would be available every day and should cut late deliveries by about half.", "The main risk is the cost if orders fall. To reduce it, we could lease the van for the first year instead of buying it.", "I therefore recommend the third option. Could we decide by 15 March, so the van is ready for the April peak?"],
    },
    teach: {
      prompt: "Teach it: how do you write a proposal a busy manager can approve?",
      model: "Put the recommendation in a one-line summary at the top. Then give the problem with numbers, compare two or three options honestly, including doing nothing, and say which you recommend and why. Show the cost and the benefit, name the main risk and how you'd reduce it, and end with the decision you need and by when. Use headings or short paragraphs, keep it to one page, and avoid lines like Kindly approve the same at the earliest.",
    },
    exam: {
      sort: { question: "Which part of a proposal?", columns: ["problem", "option", "decision needed"], rows: [["38 of 210 deliveries were late.", 0], ["Hire a van when needed: ₹4,000 a day.", 1], ["Could we decide by 15 March?", 2], ["Do nothing: no cost, but delays continue.", 1]], why: "Parts." },
      tap: { question: "Tap the vague ending.", text: "These are the options. [We request you to kindly approve the same at the earliest.]", why: "*Could we decide by 15 March?*" },
      fix: { question: "Type the word for the option you advise, with reasons.", answers: ["recommendation"], why: "*recommendation*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "written-proposals.p-first",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What should come first in a proposal?",
      "options": [
        {
          "text": "the cost hidden at the end",
          "feedback": "No."
        },
        {
          "text": "a one-line summary with the recommendation",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a long introduction",
          "feedback": "No."
        },
        {
          "text": "the company's history",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "written-proposals.p-numbers",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why give the problem with numbers?",
      "options": [
        {
          "text": "It's a rule.",
          "feedback": "No."
        },
        {
          "text": "To look clever.",
          "feedback": "No."
        },
        {
          "text": "They aren't needed.",
          "feedback": "They are."
        },
        {
          "text": "Numbers turn a complaint into a case.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "written-proposals.p-nothing",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why include *do nothing* as an option?",
      "options": [
        {
          "text": "To fill space.",
          "feedback": "No."
        },
        {
          "text": "Because you prefer it.",
          "feedback": "Not necessarily."
        },
        {
          "text": "It shows the cost of not acting.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's required.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "written-proposals.p-risk",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why name the main risk?",
      "options": [
        {
          "text": "It isn't needed.",
          "feedback": "It is."
        },
        {
          "text": "To scare them.",
          "feedback": "No."
        },
        {
          "text": "It shows you've thought it through, and builds trust.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "To change the subject.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "written-proposals.p-ending",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Best ending?",
      "options": [
        {
          "text": "Please consider.",
          "feedback": "Vague."
        },
        {
          "text": "That's all.",
          "feedback": "No ask."
        },
        {
          "text": "Kindly approve the same at the earliest.",
          "feedback": "Vague."
        },
        {
          "text": "Could we decide by 15 March?",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "written-proposals.p-length",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Ideal length?",
      "options": [
        {
          "text": "twenty pages",
          "feedback": "Too long."
        },
        {
          "text": "one line",
          "feedback": "Too short."
        },
        {
          "text": "as long as possible",
          "feedback": "No."
        },
        {
          "text": "about one page",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "written-proposals.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the long introduction.",
      "text": "[Our company was founded in 1998 and has grown steadily.] I recommend a second van.",
      "explanation": "Point first.",
      "form": "tap"
    },
    {
      "id": "written-proposals.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the problem with numbers.",
      "text": "[In March, 38 of 210 deliveries were late.]",
      "explanation": "Numbers.",
      "form": "tap"
    },
    {
      "id": "written-proposals.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the vague ending.",
      "text": "These are the options. [Kindly approve the same at the earliest.]",
      "explanation": "Decision and date.",
      "form": "tap"
    },
    {
      "id": "written-proposals.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the 'do nothing' option.",
      "text": "Options: [do nothing, which costs nothing but delays continue]; hire; buy.",
      "explanation": "Do nothing.",
      "form": "tap"
    },
    {
      "id": "written-proposals.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the risk and how to reduce it.",
      "text": "[The main risk is cost; to reduce it, we could lease for a year.]",
      "explanation": "Risk.",
      "form": "tap"
    },
    {
      "id": "written-proposals.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the recommendation.",
      "text": "[I recommend the third option], because it's available every day.",
      "explanation": "Recommendation.",
      "form": "tap"
    },
    {
      "id": "written-proposals.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which part?",
      "columns": [
        "problem",
        "decision needed"
      ],
      "rows": [
        {
          "label": "38 of 210 deliveries were late.",
          "answer": [
            0
          ]
        },
        {
          "label": "Could we decide by 15 March?",
          "answer": [
            1
          ]
        },
        {
          "label": "Two customers left.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Parts.",
      "form": "table"
    },
    {
      "id": "written-proposals.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Good proposal habit or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "options compared honestly",
          "answer": [
            0
          ]
        },
        {
          "label": "one option only",
          "answer": [
            1
          ]
        },
        {
          "label": "the cost stated clearly",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "written-proposals.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Which part?",
      "columns": [
        "option",
        "risk",
        "recommendation"
      ],
      "rows": [
        {
          "label": "Hire a van when needed: ₹4,000 a day.",
          "answer": [
            0
          ]
        },
        {
          "label": "The main risk is cost if orders fall.",
          "answer": [
            1
          ]
        },
        {
          "label": "I recommend buying a second van.",
          "answer": [
            2
          ]
        },
        {
          "label": "Do nothing: delays continue.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Parts.",
      "form": "table"
    },
    {
      "id": "written-proposals.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for the option you advise, with reasons.",
      "fields": [
        {
          "answers": [
            "recommendation"
          ],
          "format": "text"
        }
      ],
      "explanation": "*recommendation*.",
      "form": "fix"
    },
    {
      "id": "written-proposals.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I recommend buying a second van."
      ],
      "explanation": "Recommendation.",
      "form": "fix"
    },
    {
      "id": "written-proposals.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it a clear ending and type it: *Kindly approve the same at the earliest.* (start *Could we decide by*)",
      "fields": [
        {
          "answers": [
            "Could we decide by 15 March?",
            "Could we decide by Friday?",
            "Could we decide by 15 March, please?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Clear.",
      "form": "fix"
    },
    {
      "id": "written-proposals.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Give the problem with numbers and type it: (38 of 210 deliveries late in March; start *In March*)",
      "fields": [
        {
          "answers": [
            "In March, 38 of 210 deliveries were late.",
            "In March, 38 of our 210 deliveries were late."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Numbers.",
      "form": "fix"
    },
    {
      "id": "written-proposals.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Could we decide by 15 March?"
      ],
      "explanation": "Decision.",
      "form": "fix"
    },
    {
      "id": "written-proposals.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Name a risk and type it: (cost if orders fall; start *The main risk is*)",
      "fields": [
        {
          "answers": [
            "The main risk is the cost if orders fall.",
            "The main risk is cost if orders fall."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Risk.",
      "form": "fix"
    },
    {
      "id": "written-proposals.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What should go in the first two lines of a proposal? [2]",
      "modelAnswer": "A clear title and a one-line summary.\nThe recommendation, so a busy reader gets it at once.",
      "form": "short"
    },
    {
      "id": "written-proposals.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why compare options, including doing nothing? [2]",
      "modelAnswer": "It shows you've considered other choices.\nIt makes your recommendation easier to trust.",
      "form": "short"
    },
    {
      "id": "written-proposals.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What are the parts of a one-page proposal? [3]",
      "modelAnswer": "Summary and the problem with numbers.\nOptions, your recommendation, cost and benefit.\nThe main risk, and the decision needed by when.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

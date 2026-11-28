import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 32 (Formal: school and community). Notices and appeals for a community.

export const noticesAppeals: Topic = {
  id: "notices-appeals",
  ...usageLesson("notices-appeals", {
    title: "Notices and appeals for your community",
    summary: "Writing for a building, a club, a temple, church or mosque committee, or a local group: a notice people read in five seconds (a clear heading, what, when, where, what to do, who to contact), an invitation to an event, and a fundraising or help appeal that is honest and specific (We need ₹40,000 to repair the roof of the community hall; 30 families have given so far; please give what you can by 15 August), showing where money goes, a thank-you afterwards, and slips like All are requested to kindly co-operate, notices with no date, and appeals that pressure people.",
    workshop: "Fix a confusing notice, then write a short appeal for help.",
    notes: [
      {
        heading: "A notice in five seconds",
        text: "People glance at notices. Give them:\n- **A clear heading**: *WATER SUPPLY CUT: SUNDAY 9 AM–2 PM* (capitals are fine in a heading)\n- **What, when, where**\n- **What to do**: *Please store water on Saturday night.*\n- **Who to contact**: *Questions: Suresh, flat 2B, 98470 …*\nNot: *All residents are hereby requested to kindly co-operate.* (co-operate with what?)",
      },
      {
        heading: "Inviting people to an event",
        text: "- **Onam celebration for all residents**\n- **Saturday 14 September, 6 pm, the terrace**\n- **Games for children, a pot-luck dinner (bring one dish), and music**\n- **Please tell Meera (C-12) by Wednesday how many will come.**\nFriendly and complete: everyone knows what, when, where and what to do.",
      },
      {
        heading: "An honest appeal",
        text: "People give when they know **why, how much and where it goes**:\n- **The problem**: *The roof of the community hall leaks badly in the monsoon.*\n- **How much and for what**: *Repairs will cost ₹40,000 (quote attached).*\n- **Progress**: *30 families have given ₹22,000 so far.*\n- **The ask, without pressure**: *Please give what you can by 15 August. Every amount helps.*\n- **How**: *Cash to the treasurer, or UPI to the association's account.*",
      },
      {
        heading: "Say thank you, and report back",
        text: "- **Thank you to the 46 families who gave ₹41,200 for the hall roof. The repair was finished on 2 September; the receipts are on the notice board.**\nReporting back builds trust for the next appeal.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *All are requested to kindly co-operate* → say exactly what people should do\n- A notice with no date, time or contact\n- An appeal with no amount or purpose\n- Pressure: *Everyone must give ₹1,000* → **Please give what you can.**\n- No thank-you or report afterwards",
      },
    ],
    sheet: {
      definitions: [
        { term: "appeal", meaning: "A request to people for money or help, for a cause." },
        { term: "pot-luck", meaning: "A meal where everyone brings one dish." },
      ],
      points: ["Notice: heading, what, when, where, what to do, contact.", "Appeal: why, how much, progress, the ask, how to give.", "Thank people and report back."],
      mistakes: ["kindly co-operate", "no date or contact", "pressure"],
      tip: "Could someone act on it after reading it once?",
    },
    choose: [
      { name: "notice", question: "Which notice is clearest?", right: ["WATER SUPPLY CUT: Sunday 9 am–2 pm. Please store water on Saturday night. Questions: Suresh, 2B.", "Yes: what, when, what to do, contact."], wrong: [["All residents are requested to kindly co-operate.", "With what?"], ["Water problem. Note it.", "When?"], ["Important notice!!!", "Says nothing."]] },
      { name: "appeal", question: "Which line belongs in an honest appeal?", right: ["Repairs will cost ₹40,000; 30 families have given ₹22,000 so far.", "Yes: amount and progress."], wrong: [["Everyone must give ₹1,000 or else.", "Pressure."], ["Give generously.", "Vague."], ["Money is needed for things.", "Vague."]] },
      { name: "after", question: "After the appeal, what builds trust?", right: ["thanking people and showing how the money was spent", "Yes."], wrong: [["saying nothing", "People wonder."], ["asking again at once", "Report first."], ["deleting the notice", "Report back."]] },
    ],
    write: {
      ideas: "request",
      task: "Write an appeal (70–120 words) to your **residents' group**. The **community hall roof** leaks; repairs cost **₹40,000**; **30 families** have given **₹22,000** so far. Ask people to give what they can by **15 August**, say how to pay, and promise to report back.",
      target: [70, 120],
      frame: [
        { label: "The problem", hint: "*The roof of the community hall…*" },
        { label: "How much, progress", hint: "*Repairs will cost… So far…*" },
        { label: "The ask", hint: "*Please give what you can by…*" },
        { label: "How + report back", hint: "*Cash to… or UPI… We'll share the receipts…*" },
      ],
      parts: [
        { label: "The cost", pattern: /40,?000/, missing: "Say how much the repair costs: ₹40,000." },
        { label: "Progress", pattern: /22,?000|\b30 families\b/i, missing: "Say what has been given so far." },
        { label: "A deadline", pattern: /\b15 August\b/i, missing: "Give a date: by 15 August." },
        { label: "Report back", pattern: /\b(?:receipts?|report|update|share)\b/i, missing: "Promise to report back on how the money is spent." },
      ],
      checklist: ["The problem, clearly.", "How much, and progress so far.", "A gentle ask with a date.", "How to give.", "A promise to report back."],
      model: ["Dear neighbours,", "Could you help us repair the roof of our community hall? As many of you know, it leaks badly every monsoon, and the floor and chairs are getting damaged.", "The repair will cost ₹40,000, and the quote is on the notice board. Thank you to the 30 families who have already given ₹22,000.", "Please give what you can by 15 August. Every amount helps. You can pay the treasurer, Mr Varghese (A-4), in cash, or by UPI to the association's account.", "We'll share the receipts and photos of the finished roof on the notice board.", "Thank you,\nThe Residents' Committee"],
    },
    teach: {
      prompt: "Teach it: how do you write a good notice and an honest appeal?",
      model: "A notice should work in five seconds: a clear heading, what, when and where, what people should do, and who to contact. Don't write All are requested to kindly co-operate; say exactly what to do. An appeal should explain why, how much it costs and what has been given so far, ask gently without pressure, say how to give, and set a date. Afterwards, thank people and report how the money was spent.",
    },
    exam: {
      sort: { question: "Clear or vague?", columns: ["clear", "vague"], rows: [["Please store water on Saturday night.", 0], ["All are requested to kindly co-operate.", 1], ["Questions: Suresh, flat 2B.", 0], ["Important notice!!!", 1]], why: "Say exactly what to do." },
      tap: { question: "Tap the pressure.", text: "The hall needs repairs. [Every family must give ₹1,000 by Friday.]", why: "*Please give what you can.*" },
      fix: { question: "Type the word for a request to people for money or help for a cause.", answers: ["appeal"], why: "*appeal*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "notices-appeals.p-five",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A good notice can be understood in:",
      "options": [
        {
          "text": "never",
          "feedback": "No."
        },
        {
          "text": "ten minutes",
          "feedback": "Too long."
        },
        {
          "text": "an hour",
          "feedback": "No."
        },
        {
          "text": "about five seconds",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "notices-appeals.p-parts",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which belongs in a notice?",
      "options": [
        {
          "text": "a long poem",
          "feedback": "No."
        },
        {
          "text": "only *Please co-operate*",
          "feedback": "Co-operate with what?"
        },
        {
          "text": "what, when, where, what to do, who to contact",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "the chairman's biography",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "notices-appeals.p-cooperate",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What's wrong with *All are requested to kindly co-operate*?",
      "options": [
        {
          "text": "It doesn't say what to do.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It has a spelling mistake.",
          "feedback": "No."
        },
        {
          "text": "It's too short.",
          "feedback": "Not the problem."
        },
        {
          "text": "Nothing.",
          "feedback": "It's vague."
        }
      ]
    },
    {
      "id": "notices-appeals.p-appeal",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "An honest appeal says:",
      "options": [
        {
          "text": "why, how much, progress so far, and how to give",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Everyone must give ₹1,000.",
          "feedback": "Pressure."
        },
        {
          "text": "Give generously.",
          "feedback": "Vague."
        },
        {
          "text": "Money needed.",
          "feedback": "Vague."
        }
      ]
    },
    {
      "id": "notices-appeals.p-pressure",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which ask has no pressure?",
      "options": [
        {
          "text": "Please give what you can. Every amount helps.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Give or leave the building.",
          "feedback": "Threat."
        },
        {
          "text": "Everyone must give ₹1,000.",
          "feedback": "Pressure."
        },
        {
          "text": "Names of non-givers will be posted.",
          "feedback": "Pressure."
        }
      ]
    },
    {
      "id": "notices-appeals.p-after",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "What should happen after an appeal?",
      "options": [
        {
          "text": "nothing",
          "feedback": "Report back."
        },
        {
          "text": "delete the notice",
          "feedback": "Report."
        },
        {
          "text": "a new appeal at once",
          "feedback": "Report first."
        },
        {
          "text": "thank people and report how the money was spent",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "notices-appeals.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the vague line.",
      "text": "Water cut on Sunday. [All are requested to kindly co-operate.]",
      "explanation": "Say what to do.",
      "form": "tap"
    },
    {
      "id": "notices-appeals.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap what people should do.",
      "text": "Water cut on Sunday, 9–2. [Please store water on Saturday night.]",
      "explanation": "What to do.",
      "form": "tap"
    },
    {
      "id": "notices-appeals.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the progress.",
      "text": "Repairs cost ₹40,000. [30 families have given ₹22,000 so far.]",
      "explanation": "Progress.",
      "form": "tap"
    },
    {
      "id": "notices-appeals.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the pressure.",
      "text": "The hall needs repairs. [Every family must give ₹1,000 by Friday.]",
      "explanation": "*Please give what you can.*",
      "form": "tap"
    },
    {
      "id": "notices-appeals.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the contact.",
      "text": "Onam party, Saturday 6 pm, terrace. [Tell Meera (C-12) by Wednesday.]",
      "explanation": "Contact.",
      "form": "tap"
    },
    {
      "id": "notices-appeals.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the report back.",
      "text": "[Thank you to the 46 families who gave. The receipts are on the notice board.]",
      "explanation": "Report back.",
      "form": "tap"
    },
    {
      "id": "notices-appeals.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Clear or vague?",
      "columns": [
        "clear",
        "vague"
      ],
      "rows": [
        {
          "label": "Please store water on Saturday night.",
          "answer": [
            0
          ]
        },
        {
          "label": "All are requested to kindly co-operate.",
          "answer": [
            1
          ]
        },
        {
          "label": "Questions: Suresh, flat 2B.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Clear notices.",
      "form": "table"
    },
    {
      "id": "notices-appeals.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Honest appeal or pressure?",
      "columns": [
        "honest",
        "pressure"
      ],
      "rows": [
        {
          "label": "Please give what you can.",
          "answer": [
            0
          ]
        },
        {
          "label": "Everyone must give ₹1,000.",
          "answer": [
            1
          ]
        },
        {
          "label": "30 families have given so far.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "No pressure.",
      "form": "table"
    },
    {
      "id": "notices-appeals.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Which part of an appeal?",
      "columns": [
        "the problem",
        "how much",
        "the ask"
      ],
      "rows": [
        {
          "label": "The hall roof leaks every monsoon.",
          "answer": [
            0
          ]
        },
        {
          "label": "Repairs will cost ₹40,000.",
          "answer": [
            1
          ]
        },
        {
          "label": "Please give what you can by 15 August.",
          "answer": [
            2
          ]
        },
        {
          "label": "The floor and chairs are getting damaged.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Parts.",
      "form": "table"
    },
    {
      "id": "notices-appeals.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for a request for money or help for a cause.",
      "fields": [
        {
          "answers": [
            "appeal"
          ],
          "format": "text"
        }
      ],
      "explanation": "*appeal*.",
      "form": "fix"
    },
    {
      "id": "notices-appeals.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Please store water on Saturday night."
      ],
      "explanation": "What to do.",
      "form": "fix"
    },
    {
      "id": "notices-appeals.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it clear and type it: *All are requested to kindly co-operate.* (store water on Saturday night; start *Please*)",
      "fields": [
        {
          "answers": [
            "Please store water on Saturday night.",
            "Please store some water on Saturday night."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Clear.",
      "form": "fix"
    },
    {
      "id": "notices-appeals.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Remove the pressure and type it: *Everyone must give ₹1,000.* (start *Please give*)",
      "fields": [
        {
          "answers": [
            "Please give what you can.",
            "Please give what you can. Every amount helps."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No pressure.",
      "form": "fix"
    },
    {
      "id": "notices-appeals.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Please give what you can. Every amount helps."
      ],
      "explanation": "A gentle ask.",
      "form": "fix"
    },
    {
      "id": "notices-appeals.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Add a contact and type it: (questions go to Suresh, flat 2B; start *Questions:*)",
      "fields": [
        {
          "answers": [
            "Questions: Suresh, flat 2B."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Contact.",
      "form": "fix"
    },
    {
      "id": "notices-appeals.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What should every notice include? [2]",
      "modelAnswer": "A clear heading, and what, when and where.\nWhat people should do, and who to contact.",
      "form": "short"
    },
    {
      "id": "notices-appeals.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What makes an appeal honest? [2]",
      "modelAnswer": "It says why, how much, and what has been given so far.\nIt asks gently and says how the money will be used.",
      "form": "short"
    },
    {
      "id": "notices-appeals.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What should you do after a fundraising appeal, and why? [3]",
      "modelAnswer": "Thank the people who gave.\nShow how the money was spent, with receipts.\nIt builds trust for the next appeal.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

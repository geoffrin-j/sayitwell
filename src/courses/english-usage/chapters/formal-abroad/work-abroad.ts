import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 34 (Formal: moving and travelling). The first weeks at work abroad.

export const workAbroad: Topic = {
  id: "work-abroad",
  ...usageLesson("work-abroad", {
    title: "The first weeks at work abroad",
    summary: "The practical English of starting a job in another country: your induction (the first days of training), the rota or shift pattern, a line manager, HR (human resources), payslips (gross and net pay, tax, deductions, overtime), calling in sick properly (who, when, and how long you expect to be off), asking for help without apologising every time (Could you show me how this works?), annual leave requests, and slips like I will take leave tomorrow (without asking), My salary is less this month (instead of asking HR about a deduction) and I am having fever, I won't come.",
    workshop: "Sort payslip words, then write a sick-day message and a question to HR.",
    notes: [
      {
        heading: "Words you'll hear in week one",
        text: "- **induction**: the first days of training for new staff\n- **rota / shift pattern**: the timetable of who works when\n- **line manager**: the person you report to\n- **HR (human resources)**: the department for contracts, pay and leave\n- **annual leave**: paid holiday days",
      },
      {
        heading: "Your payslip",
        text: "- **gross pay**: before anything is taken off\n- **net pay**: what you actually receive\n- **deductions**: tax, national insurance or social security, pension\n- **overtime**: extra hours, often at a higher rate\nIf something looks wrong, ask HR **politely, with details**: *My payslip for March shows 12 hours of overtime, but I worked 16. Could you check, please?*",
      },
      {
        heading: "Calling in sick",
        text: "Follow your workplace's rule (often: **call** your line manager before your shift starts, not just a message). Say:\n- **Hi Sarah, it's Anu. I'm sorry, but I'm not well: I have a high temperature and I've been sick in the night.**\n- **I won't be able to come in today. I'll update you tomorrow morning.**\n- **Is there anything urgent I should hand over?**",
      },
      {
        heading: "Asking for help and leave",
        text: "- **Could you show me how this works?** / **Just to check, is this the right form?** (No need to apologise every time.)\n- **I'd like to request annual leave from 10 to 14 June. Is that possible?** (ask early, in writing, and wait for approval)",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *I will take leave tomorrow* → **Could I request leave for tomorrow?**\n- *My salary is less this month* → **Could you explain the deduction on my March payslip?**\n- *I am having fever, I won't come* (a text, after the shift starts) → **call before your shift, explain briefly, say when you'll update**\n- *Sorry, sorry, sorry* every time you ask a question\n- Not reading your contract and payslip",
      },
    ],
    sheet: {
      definitions: [
        { term: "rota", meaning: "A timetable of who works when." },
        { term: "net pay", meaning: "The money you actually receive, after deductions." },
        { term: "line manager", meaning: "The person you report to at work." },
      ],
      points: ["Induction, rota, line manager, HR, annual leave.", "Payslip: gross, net, deductions, overtime; ask HR with details.", "Sick: call before your shift; leave: request early and wait."],
      mistakes: ["I will take leave", "My salary is less", "a late text instead of a call"],
      tip: "Ask questions without apologising every time.",
    },
    choose: [
      { name: "net", question: "Your *net pay* is:", right: ["what you actually receive, after deductions", "Yes."], wrong: [["your pay before tax", "That's gross pay."], ["your overtime only", "No."], ["your yearly bonus", "No."]] },
      { name: "sick", question: "You wake up ill before an early shift. Best action?", right: ["call your line manager before your shift starts", "Yes: follow the rule."], wrong: [["send a text after the shift starts", "Too late."], ["just don't go", "Never."], ["ask a colleague to tell them later", "Call yourself."]] },
      { name: "leave", question: "Best way to ask for holiday?", right: ["I'd like to request annual leave from 10 to 14 June. Is that possible?", "Yes."], wrong: [["I will take leave next week.", "Ask, don't tell."], ["I'm going home for two weeks, bye.", "No."], ["Give me leave.", "Too direct."]] },
    ],
    write: {
      ideas: "request",
      task: "Write a short email (50–90 words) to **HR**. Your **March payslip** shows **12 hours of overtime**, but you worked **16** (you have the signed timesheets). Ask them politely to check and correct it.",
      target: [50, 90],
      work: true,
      frame: [
        { label: "Who and what", hint: "*I'm writing about my March payslip.*" },
        { label: "The problem, with numbers", hint: "*It shows 12 hours… I worked 16.*" },
        { label: "Proof", hint: "*I have the signed timesheets…*" },
        { label: "The request", hint: "*Could you please check…?*" },
      ],
      parts: [
        { label: "Both numbers", pattern: /\b12\b[^.]*\b16\b|\b16\b[^.]*\b12\b/, missing: "Give both numbers: 12 hours shown, 16 worked." },
        { label: "Proof", pattern: /\btimesheets?\b/i, missing: "Mention the signed timesheets." },
        { label: "A polite request", pattern: /\b(?:could you|would you|would it be possible)\b/i, missing: "Ask politely: *Could you please check…?*" },
      ],
      checklist: ["Which payslip.", "The problem, with both numbers.", "The proof.", "A polite request.", "No *my salary is less*."],
      model: ["Dear HR team,", "I'm writing about my March payslip. It shows 12 hours of overtime, but I worked 16 hours of overtime that month, because I covered two extra evening shifts.", "I have the signed timesheets for those shifts and can send copies.", "Could you please check this and let me know if the difference can be added to my April pay?", "Thank you,\nAnu Joseph (Ward 7)"],
    },
    teach: {
      prompt: "Teach it: what English do you need in your first weeks at work abroad?",
      model: "Learn the words you'll hear: induction, rota, line manager, HR and annual leave. On your payslip, gross pay is before deductions and net pay is what you receive; if something looks wrong, ask HR politely, with exact numbers. If you're ill, follow the rule, usually calling your line manager before your shift, and say when you'll update them. Ask for leave early and wait for approval, and ask questions without apologising every time.",
    },
    exam: {
      sort: { question: "Match the payslip word.", columns: ["before deductions", "what you receive", "taken off"], rows: [["gross pay", 0], ["net pay", 1], ["tax", 2], ["pension contribution", 2]], why: "Payslip words." },
      tap: { question: "Tap the vague complaint.", text: "Dear HR, [my salary is less this month]. Please do the needful.", why: "Give the payslip, the numbers and a request." },
      fix: { question: "Type the word for a timetable of who works when.", answers: ["rota"], why: "*rota*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "work-abroad.p-induction",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*Induction* means:",
      "options": [
        {
          "text": "a payslip",
          "feedback": "No."
        },
        {
          "text": "the first days of training for new staff",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a holiday",
          "feedback": "No."
        },
        {
          "text": "a promotion",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "work-abroad.p-rota",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A *rota* is:",
      "options": [
        {
          "text": "a type of bread",
          "feedback": "Not here."
        },
        {
          "text": "a contract",
          "feedback": "No."
        },
        {
          "text": "a timetable of who works when",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a bonus",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "work-abroad.p-gross",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*Gross pay* is:",
      "options": [
        {
          "text": "pay after tax",
          "feedback": "That's net."
        },
        {
          "text": "pay before deductions",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "overtime only",
          "feedback": "No."
        },
        {
          "text": "a bad salary",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "work-abroad.p-sick",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "You're ill before an early shift. Usually you should:",
      "options": [
        {
          "text": "call your line manager before the shift starts",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "post on social media",
          "feedback": "No."
        },
        {
          "text": "text after the shift starts",
          "feedback": "Too late."
        },
        {
          "text": "not tell anyone",
          "feedback": "Never."
        }
      ]
    },
    {
      "id": "work-abroad.p-leave",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Best way to ask for leave?",
      "options": [
        {
          "text": "I will take leave next week.",
          "feedback": "Ask, don't tell."
        },
        {
          "text": "I'm going, bye.",
          "feedback": "No."
        },
        {
          "text": "Give me leave.",
          "feedback": "Too direct."
        },
        {
          "text": "I'd like to request annual leave from 10 to 14 June. Is that possible?",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "work-abroad.p-payslip",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Your overtime looks wrong on your payslip. Best message to HR?",
      "options": [
        {
          "text": "My March payslip shows 12 hours of overtime, but I worked 16. Could you check, please?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Do the needful.",
          "feedback": "Vague."
        },
        {
          "text": "You cheated me.",
          "feedback": "Blaming."
        },
        {
          "text": "My salary is less.",
          "feedback": "Vague."
        }
      ]
    },
    {
      "id": "work-abroad.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word for the person you report to.",
      "text": "Please tell your [line manager] if you're ill.",
      "explanation": "*line manager*.",
      "form": "tap"
    },
    {
      "id": "work-abroad.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the vague complaint.",
      "text": "Dear HR, [my salary is less this month].",
      "explanation": "Give details.",
      "form": "tap"
    },
    {
      "id": "work-abroad.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the 'telling' instead of asking.",
      "text": "Hi Sarah, [I will take leave tomorrow].",
      "explanation": "*Could I request leave…?*",
      "form": "tap"
    },
    {
      "id": "work-abroad.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the update promise.",
      "text": "I won't be able to come in today. [I'll update you tomorrow morning.]",
      "explanation": "An update.",
      "form": "tap"
    },
    {
      "id": "work-abroad.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the proof.",
      "text": "I worked 16 hours. [I have the signed timesheets.]",
      "explanation": "Proof.",
      "form": "tap"
    },
    {
      "id": "work-abroad.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the unnecessary apology.",
      "text": "[Sorry, sorry, sorry,] could you show me how this works?",
      "explanation": "No need.",
      "form": "tap"
    },
    {
      "id": "work-abroad.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Match the word.",
      "columns": [
        "timetable of shifts",
        "paid holiday",
        "the person you report to"
      ],
      "rows": [
        {
          "label": "rota",
          "answer": [
            0
          ]
        },
        {
          "label": "annual leave",
          "answer": [
            1
          ]
        },
        {
          "label": "line manager",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Work words.",
      "form": "table"
    },
    {
      "id": "work-abroad.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Gross or net?",
      "columns": [
        "gross (before)",
        "net (after)"
      ],
      "rows": [
        {
          "label": "£2,400 before tax",
          "answer": [
            0
          ]
        },
        {
          "label": "£1,950 paid into your account",
          "answer": [
            1
          ]
        },
        {
          "label": "total salary on the contract",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Payslip.",
      "form": "table"
    },
    {
      "id": "work-abroad.p-sort-d",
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
          "label": "calling before your shift when ill",
          "answer": [
            0
          ]
        },
        {
          "label": "texting after it starts",
          "answer": [
            1
          ]
        },
        {
          "label": "asking HR with exact numbers",
          "answer": [
            0
          ]
        },
        {
          "label": "*My salary is less*",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "work-abroad.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for a timetable of who works when.",
      "fields": [
        {
          "answers": [
            "rota"
          ],
          "format": "text"
        }
      ],
      "explanation": "*rota*.",
      "form": "fix"
    },
    {
      "id": "work-abroad.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Could you show me how this works?"
      ],
      "explanation": "Asking for help.",
      "form": "fix"
    },
    {
      "id": "work-abroad.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it a request and type it: *I will take leave tomorrow.* (start *Could I request*)",
      "fields": [
        {
          "answers": [
            "Could I request leave for tomorrow?",
            "Could I request annual leave for tomorrow?",
            "Could I request a day's leave tomorrow?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Ask.",
      "form": "fix"
    },
    {
      "id": "work-abroad.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it specific and type it: *My salary is less this month.* (start *Could you explain*)",
      "fields": [
        {
          "answers": [
            "Could you explain the deduction on my payslip?",
            "Could you explain the deduction on my March payslip?",
            "Could you explain why my pay is lower this month?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Specific.",
      "form": "fix"
    },
    {
      "id": "work-abroad.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "I'd like to request annual leave in June."
      ],
      "explanation": "Leave.",
      "form": "fix"
    },
    {
      "id": "work-abroad.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Call in sick and type it: (start *I'm sorry, but I'm not well*)",
      "fields": [
        {
          "answers": [
            "I'm sorry, but I'm not well, and I won't be able to come in today.",
            "I'm sorry, but I'm not well. I won't be able to come in today.",
            "I'm sorry, but I'm not well, so I can't come in today."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Calling in sick.",
      "form": "fix"
    },
    {
      "id": "work-abroad.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What do induction and line manager mean? [2]",
      "modelAnswer": "Induction: the first days of training for new staff.\nLine manager: the person you report to.",
      "form": "short"
    },
    {
      "id": "work-abroad.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What is the difference between gross and net pay? [2]",
      "modelAnswer": "Gross pay is before deductions like tax.\nNet pay is what you actually receive.",
      "form": "short"
    },
    {
      "id": "work-abroad.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "How should you call in sick at a job abroad? [3]",
      "modelAnswer": "Follow the rule, usually calling your line manager before your shift.\nSay briefly what's wrong and that you can't come in.\nSay when you'll update them, and offer to hand over anything urgent.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

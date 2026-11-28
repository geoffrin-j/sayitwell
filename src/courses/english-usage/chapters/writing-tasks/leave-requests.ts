import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 23 (Writing for real life). Leave applications and requests to a manager.

export const leaveRequests: Topic = {
  id: "leave-requests",
  ...usageLesson("leave-requests", {
    title: "Asking for leave and making requests in writing",
    summary: "Writing a leave request or a request to a manager that gets a quick yes: a clear subject line; the request in the first sentence; the exact dates with days; a short reason (no long story); how your work will be covered; a polite close that asks for approval; replacing old forms like Respected Sir, I beg to state and kindly grant me leave; and writing your own leave email with the checker looking for dates.",
    workshop: "Read a model leave email, then write your own.",
    notes: [
      {
        heading: "What a manager needs to know",
        text: "A manager reading a leave request wants four things, quickly:\n1. **What** you're asking for (leave, a half day, to work from home).\n2. **When**: exact dates, with days.\n3. **Why**: one short line is enough.\n4. **Cover**: who will handle your work, or what you'll finish first.",
      },
      {
        heading: "The shape of the email",
        text: "- **Subject:** *Leave request: Mon 18 – Thu 21 November*\n- **Greeting:** *Dear Priya,* / *Hi Priya,* (whatever your office uses)\n- **The request, first:** *I'd like to request leave from Monday, 18 November to Thursday, 21 November.*\n- **The reason:** *My sister is getting married in Kollam.*\n- **Cover:** *Arun has agreed to handle my calls, and the sales report will be done by Friday.*\n- **Close:** *Please let me know if this is OK.* / *Kind regards, Anil*",
      },
      {
        heading: "Old forms to drop",
        tone: "mistake",
        text: "School letter-writing taught phrases that sound strange in a modern office:\n- *Respected Sir* → **Dear Mr Menon,** or **Dear Rahul,**\n- *I beg to state that…* → just say it: **I'd like to request…**\n- *Kindly grant me leave* → **Could I take leave…?** / **I'd like to request leave…**\n- *Thanking you, Yours obediently* → **Thank you. Kind regards,**\n- *I am suffering from fever* → **I have a fever** (Unit 13).",
      },
      {
        heading: "Sick leave on the day",
        tone: "tip",
        text: "Short is fine: *Hi Priya, I'm unwell today (fever) and won't be able to come in. I'll check messages at noon. Leela has the client list if anything urgent comes up. — Anil.* Send it early, before the working day starts.",
      },
    ],
    sheet: {
      definitions: [
        { term: "I'd like to request leave from…", meaning: "The request, in the first line." },
        { term: "Monday, 18 November", meaning: "Dates with days." },
        { term: "X will handle…", meaning: "Who covers your work." },
      ],
      points: ["Request first, then dates, reason, cover.", "One short line for the reason.", "Ask for approval politely."],
      mistakes: ["Respected Sir", "I beg to state", "Kindly grant me leave", "I am suffering from fever"],
      tip: "Put the dates in the subject line too.",
    },
    read: {
      label: "Model email",
      title: "Subject: Leave request: Wed 4 – Fri 6 December",
      intro: "Read the email. Find the request, the dates, the reason and the cover.",
      text: "Dear Mr Thomas,\n\nI'd like to request three days' leave from Wednesday, 4 December to Friday, 6 December. My father is having a small operation in Thrissur, and I need to be with him.\n\nBefore I go, I will finish the November stock report and share it with you on Tuesday. Divya has agreed to handle supplier calls while I'm away, and I'll check email once a day in case anything urgent comes up.\n\nPlease let me know if this is OK.\n\nKind regards,\nSneha Joseph",
    },
    choose: [
      { name: "first", question: "What does the first sentence of the email do?", right: ["makes the request and gives the dates", "Yes: the point first."], wrong: [["explains the operation in detail", "The reason is short and comes after."], ["greets the manager", "That's the greeting line."], ["says who will cover", "That comes later."]] },
      { name: "cover", question: "Which sentence tells the manager the work is covered?", right: ["Divya has agreed to handle supplier calls while I'm away.", "Yes."], wrong: [["My father is having a small operation.", "The reason."], ["Please let me know if this is OK.", "The close."], ["Dear Mr Thomas,", "The greeting."]] },
      { name: "old", question: "Which opening sounds most natural in a modern office?", right: ["I'd like to request leave from Monday, 9 December.", "Yes."], wrong: [["I beg to state that I need leave.", "Old-fashioned."], ["Respected Sir, kindly grant me leave.", "Old-fashioned."], ["With due respect, I humbly request leave.", "Old-fashioned."]] },
    ],
    write: {
      ideas: "request",
      task: "Write a leave email (60–110 words) to your manager, Ms Kavya Rao. You need leave from **Monday, 13 January to Wednesday, 15 January** for a family function in Kottayam. Say who will cover your work. Put the request and dates first.",
      target: [60, 110],
      work: true,
      frame: [
        { label: "Greeting", hint: "*Dear Ms Rao,* or *Dear Kavya,*" },
        { label: "Request and dates", hint: "*I'd like to request leave from Monday, 13 January to…*" },
        { label: "Reason", hint: "one short line" },
        { label: "Cover", hint: "who handles what; what you'll finish first" },
        { label: "Close", hint: "*Please let me know if this is OK. Kind regards, …*" },
      ],
      parts: [
        { label: "Dates", pattern: /\b13\b[\s\S]*\b15\b|\b(?:13|15)(?:th)?\s+January\b/i, missing: "No leave dates found: give the dates with days (Monday, 13 January to Wednesday, 15 January)." },
        { label: "Request", pattern: /\b(?:request|could i (?:take|have)|i'd like to take|i would like to take|may i take)\b/i, missing: "No clear request found: try *I'd like to request leave from…*" },
        { label: "Cover", pattern: /\b(?:handle|cover|look after|take care of|take over|in charge|finish|complete)\b/i, missing: "No cover found: say who will handle your work, or what you'll finish first." },
      ],
      checklist: ["The request and dates come first.", "Each date has its day.", "The reason is one short line.", "I said who will cover my work.", "No old forms (Respected Sir, I beg to state, kindly grant)."],
      model: ["Dear Ms Rao,", "I'd like to request leave from Monday, 13 January to Wednesday, 15 January for a family function in Kottayam.", "I'll finish the client presentation by Friday, 10 January and share it with the team. Rohan has agreed to handle my calls and emails while I'm away, and I'll be back on Thursday, 16 January.", "Please let me know if this is OK.", "Kind regards,\nAmal"],
    },
    teach: {
      prompt: "Teach it: how do you write a leave request your manager can say yes to quickly?",
      model: "Put the request and the exact dates with their days in the first sentence, and in the subject line too. Give the reason in one short line. Say who will handle your work and what you'll finish before you go. Close by asking politely, for example Please let me know if this is OK. Drop old forms like Respected Sir, I beg to state and Kindly grant me leave.",
    },
    exam: {
      sort: { question: "Modern or old-fashioned?", columns: ["modern", "old-fashioned"], rows: [["I'd like to request leave…", 0], ["I beg to state that…", 1], ["Kindly grant me leave.", 1], ["Could I take Friday off?", 0]], why: "Say it directly and politely." },
      tap: { question: "Tap the sentence that tells the manager the work is covered.", text: "I need leave on Friday for a wedding. [Meera will handle the morning shift.] Please let me know if this is OK.", why: "The cover." },
      fix: { question: "Make it modern and type it: *Respected Sir, I beg to state that I need leave on Monday.*", answers: ["Dear Sir, I'd like to request leave on Monday.", "Dear Sir, I would like to request leave on Monday.", "Dear Sir, I need leave on Monday.", "Dear Sir, could I take leave on Monday?", "Dear Sir, I'd like to take leave on Monday."], why: "Drop *Respected* and *I beg to state*.", format: "sentence" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "leave-requests.p-four",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What four things does a manager need in a leave request?",
      "options": [
        {
          "text": "only the dates",
          "feedback": "Also the reason and cover."
        },
        {
          "text": "what you want, the dates, a short reason, who covers your work",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "your whole family story",
          "feedback": "One short line is enough."
        },
        {
          "text": "an apology and a promise",
          "feedback": "Not needed."
        }
      ]
    },
    {
      "id": "leave-requests.p-subject",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best subject line for a leave email?",
      "options": [
        {
          "text": "Leave request: Mon 9 – Wed 11 June",
          "correct": true,
          "feedback": "Yes: clear, with dates."
        },
        {
          "text": "Request",
          "feedback": "Too vague."
        },
        {
          "text": "URGENT!!!",
          "feedback": "Shouting."
        },
        {
          "text": "Kindly read",
          "feedback": "Says nothing."
        }
      ]
    },
    {
      "id": "leave-requests.p-greet",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which greeting fits a modern office email to your manager, Rahul Menon?",
      "options": [
        {
          "text": "Dear Rahul, (or Dear Mr Menon,)",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Respected Sir,",
          "feedback": "Old-fashioned."
        },
        {
          "text": "To the Honourable Manager,",
          "feedback": "Old-fashioned."
        },
        {
          "text": "Hey bro,",
          "feedback": "Too casual."
        }
      ]
    },
    {
      "id": "leave-requests.p-reason",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "How long should the reason be?",
      "options": [
        {
          "text": "leave it out completely",
          "feedback": "A short reason helps."
        },
        {
          "text": "one short line",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "as long as possible",
          "feedback": "No."
        },
        {
          "text": "a full paragraph",
          "feedback": "Too long."
        }
      ]
    },
    {
      "id": "leave-requests.p-sick",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "You wake up with a fever. When should you send the sick-leave message?",
      "options": [
        {
          "text": "early, before the working day starts",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "after lunch",
          "feedback": "Too late."
        },
        {
          "text": "the next day",
          "feedback": "Too late."
        },
        {
          "text": "only if asked",
          "feedback": "Tell them early."
        }
      ]
    },
    {
      "id": "leave-requests.p-close",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Best closing line?",
      "options": [
        {
          "text": "I will take leave anyway.",
          "feedback": "Rude."
        },
        {
          "text": "Thanking you, yours obediently.",
          "feedback": "Old-fashioned."
        },
        {
          "text": "Please let me know if this is OK.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Kindly grant me leave and oblige.",
          "feedback": "Old-fashioned."
        }
      ]
    },
    {
      "id": "leave-requests.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the old-fashioned greeting.",
      "text": "[Respected Sir], I'd like to request leave on Friday.",
      "explanation": "*Dear Mr …,*",
      "form": "tap"
    },
    {
      "id": "leave-requests.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the dates.",
      "text": "I'd like to request leave [from Monday, 2 June to Tuesday, 3 June].",
      "explanation": "The dates, with days.",
      "form": "tap"
    },
    {
      "id": "leave-requests.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the old phrase.",
      "text": "[I beg to state that] I need leave on Monday.",
      "explanation": "*I'd like to request leave…*",
      "form": "tap"
    },
    {
      "id": "leave-requests.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the cover.",
      "text": "I'll be away on Thursday. [Joseph will handle the client calls.]",
      "explanation": "Who covers your work.",
      "form": "tap"
    },
    {
      "id": "leave-requests.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong verb form.",
      "text": "I can't come today because [I am suffering from] fever.",
      "explanation": "*I have a fever.*",
      "form": "tap"
    },
    {
      "id": "leave-requests.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the part that should come first.",
      "text": "My cousin's wedding is in Kannur and the whole family is going. [I'd like to request leave on Friday, 7 March.]",
      "explanation": "The request first.",
      "form": "tap"
    },
    {
      "id": "leave-requests.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Modern or old-fashioned?",
      "columns": [
        "modern",
        "old-fashioned"
      ],
      "rows": [
        {
          "label": "Dear Ms Rao,",
          "answer": [
            0
          ]
        },
        {
          "label": "Respected Madam,",
          "answer": [
            1
          ]
        },
        {
          "label": "Kind regards,",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Modern office forms.",
      "form": "table"
    },
    {
      "id": "leave-requests.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which part of a leave email?",
      "columns": [
        "request",
        "reason",
        "cover"
      ],
      "rows": [
        {
          "label": "Could I take Friday off?",
          "answer": [
            0
          ]
        },
        {
          "label": "My son has a school event.",
          "answer": [
            1
          ]
        },
        {
          "label": "Manu will answer my emails.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Request, reason, cover.",
      "form": "table"
    },
    {
      "id": "leave-requests.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Keep or cut?",
      "columns": [
        "keep",
        "cut"
      ],
      "rows": [
        {
          "label": "I'd like to request leave on Monday, 5 May.",
          "answer": [
            0
          ]
        },
        {
          "label": "I beg to state that I am in need of leave.",
          "answer": [
            1
          ]
        },
        {
          "label": "Shalini will handle my calls.",
          "answer": [
            0
          ]
        },
        {
          "label": "Kindly grant me leave and oblige.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Keep facts; cut old forms.",
      "form": "table"
    },
    {
      "id": "leave-requests.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *I am suffering from fever.*",
      "fields": [
        {
          "answers": [
            "I have a fever.",
            "I've got a fever.",
            "I have fever.",
            "I'm unwell with a fever."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*I have a fever.*",
      "form": "fix"
    },
    {
      "id": "leave-requests.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I'd like to request leave on Friday."
      ],
      "explanation": "The request.",
      "form": "fix"
    },
    {
      "id": "leave-requests.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it modern and type it: *Kindly grant me leave on Friday.*",
      "fields": [
        {
          "answers": [
            "Could I take leave on Friday?",
            "I'd like to request leave on Friday.",
            "I would like to request leave on Friday.",
            "Could I take Friday off?",
            "May I take leave on Friday?",
            "Could I have leave on Friday?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Ask directly and politely.",
      "form": "fix"
    },
    {
      "id": "leave-requests.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it modern and type it: *Thanking you in anticipation.*",
      "fields": [
        {
          "answers": [
            "Thank you.",
            "Thank you for your help.",
            "Thanks in advance.",
            "Thank you in advance.",
            "Thank you for considering my request.",
            "Thank you very much."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Thank you.* then *Kind regards,*",
      "form": "fix"
    },
    {
      "id": "leave-requests.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Ravi will handle my calls while I'm away."
      ],
      "explanation": "The cover.",
      "form": "fix"
    },
    {
      "id": "leave-requests.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Add the days and type it: *I'd like leave from 2 June to 4 June.* (2 June is a Monday)",
      "fields": [
        {
          "answers": [
            "I'd like leave from Monday, 2 June to Wednesday, 4 June.",
            "I'd like leave from Monday 2 June to Wednesday 4 June.",
            "I would like leave from Monday, 2 June to Wednesday, 4 June."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Days make mistakes easy to spot.",
      "form": "fix"
    },
    {
      "id": "leave-requests.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What should the first sentence of a leave email do? [2]",
      "modelAnswer": "Make the request clearly and politely.\nGive the exact dates with their days.",
      "form": "short"
    },
    {
      "id": "leave-requests.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two old forms to drop and what to use instead. [2]",
      "modelAnswer": "Respected Sir becomes Dear Mr Menon or Dear Rahul.\nKindly grant me leave becomes I'd like to request leave.",
      "form": "short"
    },
    {
      "id": "leave-requests.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why should a leave email say who will cover your work? [3]",
      "modelAnswer": "The manager's main worry is the work while you're away.\nNaming the cover answers that worry at once.\nIt makes a quick yes much more likely.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

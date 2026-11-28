import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 44 (Work pack: office and IT). Reporting IT problems and running a helpdesk call.

export const itHelpdesk: Topic = {
  id: "it-helpdesk",
  ...usageLesson("it-helpdesk", {
    title: "IT problems: reporting them and helping on the helpdesk",
    summary: "Both sides of an IT problem at work: reporting it so it can be fixed (what's wrong, since when, the exact error message, what you've tried, and how it affects your work), and helping as the helpdesk (When did it start? Does it happen every time? Has anything changed? Is anyone else affected?), raising a ticket and giving a time; plus the security rule that real IT staff never ask for your password, and what to do with a suspicious email, with slips like System is not working, I am facing issue, Same issue is coming, PFB the screenshot and Do the needful ASAP.",
    workshop: "Listen to a helpdesk call, then choose the clearest ways to report and solve problems.",
    notes: [
      {
        heading: "Report it in four parts",
        text: "1. **What's wrong**: *I can't open the shared drive.*\n2. **Since when**: *since this morning.*\n3. **What you've tried**: *I've restarted my laptop twice.*\n4. **The impact**: *I can't send invoices to clients, and three are due today.*\nThe impact tells IT how urgent it is, better than *ASAP*.",
      },
      {
        heading: "Exact words beat *not working*",
        text: "Give the **error message** word for word, or attach a screenshot:\n- **When I open the file, I get an error that says \"Access denied\".**\n- **I've attached a screenshot of the error.**\nNot *System is not working*: say which system, and what happens.",
      },
      {
        heading: "On the helpdesk side",
        text: "Ask, one question at a time:\n- **When did it start?** / **Does it happen every time, or only sometimes?**\n- **Has anything changed: an update, a new password?**\n- **Is anyone else affected?**\n- **Could you restart it and tell me what you see?**\nThen: **I've raised ticket 4528. It should be fixed within ten minutes.** (a **ticket** is the numbered record of the request)",
      },
      {
        heading: "Security: never share your password",
        text: "Real IT staff **never** ask for your password. If someone calls or emails asking for it: **I don't share my password. I'll call the helpdesk myself.**\nA suspicious email (an urgent link, a strange sender, a request for login details): don't click, and report it to IT.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *System is not working* → **The billing app shows an error when I save an invoice.**\n- *I am facing issue* → **I have a problem with…** / **…isn't working.**\n- *Same issue is coming* → **It's still happening.** / **I get the same error.**\n- *PFB the screenshot* → **I've attached a screenshot.**\n- *Do the needful ASAP* → say the impact and when you need it",
      },
    ],
    sheet: {
      definitions: [
        { term: "ticket", meaning: "A numbered record of a support request." },
        { term: "error message", meaning: "The words a computer shows when something goes wrong." },
      ],
      points: ["What, since when, what you've tried, the impact.", "The exact error message, or a screenshot.", "IT never asks for your password."],
      mistakes: ["System is not working.", "I am facing issue.", "PFB the screenshot."],
      tip: "Copy the error message word for word.",
    },
    listen: {
      title: "A call to the IT helpdesk",
      intro: "Play the call. Listen for the problem, what Meera has tried, what changed, and what happens next.",
      rate: 0.9,
      lines: [
        "Agent: IT helpdesk, this is Nikhil. How can I help?",
        "Meera: Hi, it's Meera from accounts. Since this morning, I can't open the shared drive.",
        "Agent: I'm sorry to hear that. What happens when you try?",
        "Meera: I get a message that says access denied. I've restarted my laptop twice.",
        "Agent: Thanks. Is anyone else in accounts having the same problem?",
        "Meera: I don't think so. Ravi can open it.",
        "Agent: Did you change your password recently?",
        "Meera: Yes, yesterday.",
        "Agent: That's probably it. I'll update your access now. I've raised ticket four, five, two, eight, and it should work within ten minutes.",
      ],
    },
    choose: [
      { name: "report", question: "Which is the clearest report?", right: ["Since this morning, I can't open the shared drive. It says \"Access denied\". I've restarted twice.", "Yes: what, when, the error, what you tried."], wrong: [["System is not working.", "Which system? What happens?"], ["I am facing issue, do the needful.", "No details."], ["Nothing works, urgent!!!", "No details."]] },
      { name: "changed", question: "In the call, what had changed for Meera?", right: ["She changed her password yesterday.", "Yes: that's why access was denied."], wrong: [["She got a new laptop.", "No."], ["Ravi changed the drive.", "Ravi could open it."], ["Nothing changed.", "Her password did."]] },
      { name: "password", question: "Someone from \"IT\" calls and asks for your password to fix your email. What do you say?", right: ["I don't share my password. I'll call the helpdesk myself.", "Yes: real IT never asks."], wrong: [["Okay, it's…", "Never."], ["Only the first half.", "Never any part."], ["Send me an email and I'll reply with it.", "Never."]] },
      { name: "impact", question: "Best way to show the problem is urgent?", right: ["I can't send invoices, and three are due today.", "Yes: the impact."], wrong: [["Do the needful ASAP.", "Vague."], ["URGENT! URGENT!", "Shouting."], ["Please fix fast, fast.", "No reason."]] },
    ],
    teach: {
      prompt: "Teach it: how do you report an IT problem so it gets fixed?",
      model: "Say what's wrong, since when, what you've already tried and how it affects your work, because the impact shows how urgent it is. Give the exact error message or attach a screenshot, instead of saying the system is not working. On the helpdesk, ask when it started, whether it happens every time, what has changed and whether anyone else is affected, then give a ticket number and a time. Never share your password: real IT staff never ask for it.",
    },
    exam: {
      sort: { question: "Clear IT English or not?", columns: ["clear", "not clear"], rows: [["I get an error that says \"Access denied\".", 0], ["System is not working.", 1], ["I've attached a screenshot.", 0], ["PFB the screenshot.", 1]], why: "Exact and natural." },
      tap: { question: "Tap the part that needs more detail.", text: "Hi, [my system is not working], please check.", why: "Which system, what happens, since when?" },
      fix: { question: "Make it natural and type it: *Same issue is coming.* (start *I get the same*)", answers: ["I get the same error.", "I get the same error again.", "I get the same error message."], why: "*I get the same error.*" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "it-helpdesk.p-parts",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A good IT problem report includes:",
      "options": [
        {
          "text": "only *not working*",
          "feedback": "Too vague."
        },
        {
          "text": "a complaint about IT",
          "feedback": "Facts."
        },
        {
          "text": "what, since when, what you tried, and the impact",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "your password",
          "feedback": "Never."
        }
      ]
    },
    {
      "id": "it-helpdesk.p-exact",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best way to describe an error?",
      "options": [
        {
          "text": "Give the exact error message, or a screenshot.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Say *some error*.",
          "feedback": "Vague."
        },
        {
          "text": "Say nothing.",
          "feedback": "Tell them."
        },
        {
          "text": "Describe the colour of the screen.",
          "feedback": "Not enough."
        }
      ]
    },
    {
      "id": "it-helpdesk.p-impact",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why say the impact?",
      "options": [
        {
          "text": "To complain.",
          "feedback": "No."
        },
        {
          "text": "It shows how urgent the problem is.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "To fill space.",
          "feedback": "No."
        },
        {
          "text": "It's a rule.",
          "feedback": "Not the reason."
        }
      ]
    },
    {
      "id": "it-helpdesk.p-ask",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A good helpdesk question:",
      "options": [
        {
          "text": "Are you sure?",
          "feedback": "Not helpful."
        },
        {
          "text": "Why did you break it?",
          "feedback": "Blaming."
        },
        {
          "text": "Can you buy a new laptop?",
          "feedback": "No."
        },
        {
          "text": "Has anything changed, like an update or a new password?",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "it-helpdesk.p-ticket",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A *ticket* at a helpdesk is:",
      "options": [
        {
          "text": "a numbered record of a support request",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a password",
          "feedback": "No."
        },
        {
          "text": "a train ticket",
          "feedback": "No."
        },
        {
          "text": "a fine",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "it-helpdesk.p-password",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A caller says they're from IT and asks for your password. You:",
      "options": [
        {
          "text": "email it",
          "feedback": "Never."
        },
        {
          "text": "tell them",
          "feedback": "Never."
        },
        {
          "text": "refuse and call the helpdesk yourself",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "give half",
          "feedback": "Never."
        }
      ]
    },
    {
      "id": "it-helpdesk.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the vague part.",
      "text": "Hi, [my system is not working].",
      "explanation": "Which system? What happens?",
      "form": "tap"
    },
    {
      "id": "it-helpdesk.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the exact error.",
      "text": "When I save, I get an error that says [\"Access denied\"].",
      "explanation": "Exact.",
      "form": "tap"
    },
    {
      "id": "it-helpdesk.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap what you've tried.",
      "text": "Since this morning, Outlook won't open. [I've restarted twice.]",
      "explanation": "What you tried.",
      "form": "tap"
    },
    {
      "id": "it-helpdesk.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the impact.",
      "text": "The printer is offline, [so I can't print today's delivery notes].",
      "explanation": "Impact.",
      "form": "tap"
    },
    {
      "id": "it-helpdesk.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the phrase to change.",
      "text": "[PFB the screenshot] of the error.",
      "explanation": "*I've attached a screenshot.*",
      "form": "tap"
    },
    {
      "id": "it-helpdesk.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the helpdesk question about others.",
      "text": "[Is anyone else affected?] And when did it start?",
      "explanation": "Others.",
      "form": "tap"
    },
    {
      "id": "it-helpdesk.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Clear or not clear?",
      "columns": [
        "clear",
        "not clear"
      ],
      "rows": [
        {
          "label": "I get an error that says \"Access denied\".",
          "answer": [
            0
          ]
        },
        {
          "label": "System is not working.",
          "answer": [
            1
          ]
        },
        {
          "label": "I've attached a screenshot.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Exact.",
      "form": "table"
    },
    {
      "id": "it-helpdesk.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which part of the report?",
      "columns": [
        "what",
        "tried",
        "impact"
      ],
      "rows": [
        {
          "label": "I can't open the shared drive.",
          "answer": [
            0
          ]
        },
        {
          "label": "I've restarted twice.",
          "answer": [
            1
          ]
        },
        {
          "label": "I can't send invoices today.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Parts.",
      "form": "table"
    },
    {
      "id": "it-helpdesk.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Safe or not safe?",
      "columns": [
        "safe",
        "not safe"
      ],
      "rows": [
        {
          "label": "reporting a strange email to IT",
          "answer": [
            0
          ]
        },
        {
          "label": "sharing your password with a caller",
          "answer": [
            1
          ]
        },
        {
          "label": "calling the helpdesk yourself",
          "answer": [
            0
          ]
        },
        {
          "label": "clicking an urgent link to *verify*",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Security.",
      "form": "table"
    },
    {
      "id": "it-helpdesk.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the missing word: *I've raised a ___ with IT.* (a numbered request)",
      "fields": [
        {
          "answers": [
            "ticket"
          ],
          "format": "text"
        }
      ],
      "explanation": "*ticket*.",
      "form": "fix"
    },
    {
      "id": "it-helpdesk.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I've attached a screenshot."
      ],
      "explanation": "Natural.",
      "form": "fix"
    },
    {
      "id": "it-helpdesk.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it natural and type it: *I am facing issue with the printer.* (start *I have a problem*)",
      "fields": [
        {
          "answers": [
            "I have a problem with the printer.",
            "I have a problem with the printer today."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Natural.",
      "form": "fix"
    },
    {
      "id": "it-helpdesk.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it natural and type it: *PFB the screenshot.* (start *I've attached*)",
      "fields": [
        {
          "answers": [
            "I've attached a screenshot.",
            "I've attached a screenshot of the error.",
            "I've attached the screenshot."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Natural.",
      "form": "fix"
    },
    {
      "id": "it-helpdesk.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Has anything changed recently?"
      ],
      "explanation": "Question.",
      "form": "fix"
    },
    {
      "id": "it-helpdesk.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Refuse safely and type it: (someone asks for your password; start *I don't share*)",
      "fields": [
        {
          "answers": [
            "I don't share my password. I'll call the helpdesk myself.",
            "I don't share my password.",
            "I don't share my password with anyone."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Safe.",
      "form": "fix"
    },
    {
      "id": "it-helpdesk.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What should you include when you report an IT problem? [2]",
      "modelAnswer": "What's wrong, since when, and the exact error.\nWhat you've tried, and the impact on your work.",
      "form": "short"
    },
    {
      "id": "it-helpdesk.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why give the exact error message? [2]",
      "modelAnswer": "It tells IT exactly what went wrong.\nThey can find the cause faster than from *not working*.",
      "form": "short"
    },
    {
      "id": "it-helpdesk.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What questions should a helpdesk agent ask? [3]",
      "modelAnswer": "When did it start, and does it happen every time?\nHas anything changed, like an update or a password?\nIs anyone else affected by the same problem?",
      "form": "short"
    },
  ],
  // practice-bank:end
};

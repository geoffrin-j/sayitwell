import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 44 (Work pack: office and IT). Invites, reminders and out-of-office messages.

export const officeAdmin: Topic = {
  id: "office-admin",
  ...usageLesson("office-admin", {
    title: "Invites, reminders and out-of-office messages",
    summary: "The small emails that keep an office running: meeting invites that say why, when (with the time zone), how long and where or which link; finding a time (Does Thursday at 3 work? If not, could you suggest two other times?); polite reminders and chasing an approval with the reason and a date (Just a gentle reminder about the invoice below. Could you approve it by Wednesday, so we can pay the supplier on time?); out-of-office replies with the dates and who to contact; booking rooms and blocking your calendar, with slips like Kindly revert at the earliest, Reminder 2!!!, I will be out of station, PFA and invites with no agenda.",
    workshop: "Choose clear invites and reminders, then write a polite reminder about an approval.",
    notes: [
      {
        heading: "Invites that work",
        text: "Say **why, when, how long, where**:\n- **Subject: Training dates: 30-minute call, Thursday 3 pm IST**\n- **Could we meet for 30 minutes on Thursday to agree the training dates? I'll send a video link.**\nFinding a time: **Does Thursday at 3 work for you? If not, could you suggest two other times?**",
      },
      {
        heading: "Reminders and chasing",
        text: "To **chase** is to remind someone again about something they haven't done. Be polite, and give the reason and a date:\n- **Just a gentle reminder about the invoice below. Could you approve it by Wednesday, so we can pay the supplier on time?**\n- Second time: **I'm following up on my email of 3 June. Would it help if I called to go through it?**\nNot *Kindly revert at the earliest* or *Reminder 2!!!*",
      },
      {
        heading: "Out-of-office replies",
        text: "An **out-of-office** reply goes automatically while you're away. Say the dates, and who can help:\n*Thank you for your email. I'm on leave from 10 to 14 June, with limited access to email. For anything urgent, please contact Arun Das in accounts. I'll reply when I'm back on 17 June.*\nNot *I will be out of station*: say **away** or **on leave**.",
      },
      {
        heading: "Rooms and calendars",
        text: "- **I've booked Meeting Room 2 from 2 to 3 pm.**\n- **I've blocked my calendar on Friday morning for the audit.**\n- **Could you accept the invite, so I know you can come?**\n- **I've moved the meeting to 4 pm; the link is the same.**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Kindly revert at the earliest* → **Could you reply by Wednesday?**\n- *Reminder 2!!!* → **I'm following up on my email of 3 June.**\n- *I will be out of station* → **I'll be away / on leave.**\n- *PFA* → **I've attached…**\n- An invite with no purpose or agenda\n- A *gentle reminder* every day",
      },
    ],
    sheet: {
      definitions: [
        { term: "chase", meaning: "Remind someone again about something they haven't done." },
        { term: "out-of-office", meaning: "An automatic email reply that says you're away." },
      ],
      points: ["Invites: why, when (with zone), how long, where.", "Reminders: polite, with a reason and a date.", "Out-of-office: the dates and who to contact."],
      mistakes: ["Kindly revert at the earliest.", "Reminder 2!!!", "I will be out of station."],
      tip: "A reason (*so we can pay on time*) gets a faster reply than *urgent*.",
    },
    choose: [
      { name: "invite", question: "Which invite is clearest?", right: ["Could we meet for 30 minutes on Thursday at 3 pm to agree the training dates?", "Yes: why, when, how long."], wrong: [["Meeting tomorrow, join.", "Why? When?"], ["Please be available.", "For what?"], ["Call at 3.", "Which day? About what?"]] },
      { name: "remind", question: "Best polite reminder?", right: ["Just a gentle reminder about the invoice below. Could you approve it by Wednesday, so we can pay on time?", "Yes: polite, a date, a reason."], wrong: [["Kindly revert at the earliest.", "No date or reason."], ["Reminder 2!!!", "Shouting."], ["Why haven't you replied?", "Blaming."]] },
      { name: "ooo", question: "Best line for an out-of-office reply?", right: ["I'm on leave from 10 to 14 June. For anything urgent, please contact Arun Das in accounts.", "Yes: dates and a contact."], wrong: [["I will be out of station.", "Not natural; no dates."], ["Not available.", "Until when?"], ["Don't email me.", "Rude."]] },
    ],
    write: {
      task: "Write a polite reminder email (50–100 words) to your manager, **Ms Shah**. On **3 June**, you sent her an invoice from **Greenleaf Printers** for **₹46,500** to approve. It needs paying by **12 June**, within the supplier's 30-day terms, and accounts need two days to process it. Ask her to approve it by **Wednesday, 10 June**. Include a subject line.",
      target: [50, 100],
      work: true,
      frame: [
        { label: "Subject", hint: "*Subject: Reminder: invoice approval for…*" },
        { label: "The reminder", hint: "*Just a gentle reminder about the invoice from… which I sent on…*" },
        { label: "The reason and date", hint: "*We need to pay it by… Could you approve it by…, so that…?*" },
        { label: "Close", hint: "*Please let me know if you need any more details.*" },
      ],
      parts: [
        { label: "The amount", pattern: /46,?500/, missing: "Give the amount: ₹46,500." },
        { label: "When you sent it", pattern: /\b3 June\b|\bbelow\b|\bearlier\b/i, missing: "Say when you sent it: on 3 June." },
        { label: "A polite request with a date", pattern: /\b(?:could you|would you be able to)\b[^.]*\b(?:Wednesday|10 June)\b/i, missing: "Ask politely, with a date: *Could you approve it by Wednesday, 10 June?*" },
        { label: "The reason", pattern: /\b12 June\b|\bterms\b/i, missing: "Give the reason: it must be paid by 12 June." },
      ],
      checklist: ["A clear subject line.", "What, how much, and when I sent it.", "A polite request with a date.", "The reason it matters.", "No *Kindly revert* and no capitals."],
      model: [
        "Subject: Reminder: invoice approval for Greenleaf Printers",
        "Dear Ms Shah,",
        "Just a gentle reminder about the invoice from Greenleaf Printers for ₹46,500, which I sent you on 3 June.",
        "We need to pay it by 12 June to stay within the supplier's 30-day terms. Could you approve it by Wednesday, 10 June, so that accounts have time to process the payment?",
        "Please let me know if you need any more details.",
        "Best regards,\nAnu Thomas",
      ],
    },
    teach: {
      prompt: "Teach it: how do you write good invites, reminders and out-of-office replies?",
      model: "An invite should say why you're meeting, when, with the time zone if people are in different places, how long and where or which link. When you chase someone, be polite and give a reason and a date: Could you approve it by Wednesday, so we can pay on time? Follow up on a specific email instead of writing Reminder 2. An out-of-office reply gives the dates you're away and who to contact. Avoid Kindly revert at the earliest and out of station.",
    },
    exam: {
      sort: { question: "Clear office email or not?", columns: ["clear", "not clear"], rows: [["Could you approve it by Wednesday?", 0], ["Kindly revert at the earliest.", 1], ["I'm on leave from 10 to 14 June.", 0], ["I will be out of station.", 1]], why: "Dates, reasons, natural English." },
      tap: { question: "Tap the part that needs changing.", text: "Dear Ms Shah, [Reminder 2!!!] Please approve the invoice.", why: "*I'm following up on my email of 3 June.*" },
      fix: { question: "Make it natural and type it: *I will be out of station next week.* (start *I'll be away*)", answers: ["I'll be away next week.", "I'll be away next week on leave."], why: "*away* or *on leave*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "office-admin.p-invite",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A good meeting invite says:",
      "options": [
        {
          "text": "nothing: just send it",
          "feedback": "Explain."
        },
        {
          "text": "why, when, how long, and where or which link",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "only the time",
          "feedback": "Not enough."
        },
        {
          "text": "only *meeting tomorrow*",
          "feedback": "Vague."
        }
      ]
    },
    {
      "id": "office-admin.p-time",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best way to find a time?",
      "options": [
        {
          "text": "Any time is fine, tell.",
          "feedback": "Vague."
        },
        {
          "text": "Does Thursday at 3 work? If not, could you suggest two other times?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Be free on Thursday.",
          "feedback": "Rude."
        },
        {
          "text": "Come Thursday.",
          "feedback": "Ask."
        }
      ]
    },
    {
      "id": "office-admin.p-chase",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "To *chase* someone at work means:",
      "options": [
        {
          "text": "to remind them again about something they haven't done",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "to complain about them",
          "feedback": "No."
        },
        {
          "text": "to fire them",
          "feedback": "No."
        },
        {
          "text": "to run after them",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "office-admin.p-remind",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Best polite reminder?",
      "options": [
        {
          "text": "Why no reply?",
          "feedback": "Blaming."
        },
        {
          "text": "Reminder 2!!!",
          "feedback": "Shouting."
        },
        {
          "text": "Kindly revert at the earliest.",
          "feedback": "No date or reason."
        },
        {
          "text": "Could you approve it by Wednesday, so we can pay on time?",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "office-admin.p-ooo",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "An out-of-office reply should include:",
      "options": [
        {
          "text": "*I will be out of station*",
          "feedback": "Not natural."
        },
        {
          "text": "the dates you're away and who to contact",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "nothing",
          "feedback": "Dates and a contact."
        },
        {
          "text": "why you're away, in detail",
          "feedback": "Not needed."
        }
      ]
    },
    {
      "id": "office-admin.p-station",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Natural English for *I will be out of station*:",
      "options": [
        {
          "text": "I'll be away.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I'll be at the station.",
          "feedback": "No."
        },
        {
          "text": "I'll be outside.",
          "feedback": "No."
        },
        {
          "text": "I'll be stationary.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "office-admin.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the vague invite.",
      "text": "Hi all, [meeting tomorrow, join].",
      "explanation": "Why, when, how long, where?",
      "form": "tap"
    },
    {
      "id": "office-admin.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the reason in the reminder.",
      "text": "Could you approve it by Wednesday, [so we can pay the supplier on time]?",
      "explanation": "Reason.",
      "form": "tap"
    },
    {
      "id": "office-admin.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the phrase to change.",
      "text": "Dear Ms Shah, [kindly revert at the earliest].",
      "explanation": "*Could you reply by Wednesday?*",
      "form": "tap"
    },
    {
      "id": "office-admin.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the contact in the out-of-office.",
      "text": "I'm on leave until 14 June. [For anything urgent, please contact Arun Das.]",
      "explanation": "Contact.",
      "form": "tap"
    },
    {
      "id": "office-admin.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the shouting.",
      "text": "[REMINDER 2!!!] Please approve.",
      "explanation": "*I'm following up on my email of 3 June.*",
      "form": "tap"
    },
    {
      "id": "office-admin.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the calendar action.",
      "text": "[I've blocked my calendar on Friday morning] for the audit.",
      "explanation": "Calendar.",
      "form": "tap"
    },
    {
      "id": "office-admin.p-sort-e",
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
          "label": "Could you reply by Wednesday?",
          "answer": [
            0
          ]
        },
        {
          "label": "Kindly revert at the earliest.",
          "answer": [
            1
          ]
        },
        {
          "label": "I'm on leave from 10 to 14 June.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Clear.",
      "form": "table"
    },
    {
      "id": "office-admin.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Invite, reminder or out-of-office?",
      "columns": [
        "invite",
        "reminder",
        "out-of-office"
      ],
      "rows": [
        {
          "label": "Could we meet for 30 minutes on Thursday?",
          "answer": [
            0
          ]
        },
        {
          "label": "Just a gentle reminder about the invoice.",
          "answer": [
            1
          ]
        },
        {
          "label": "I'm on leave until 14 June.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Types.",
      "form": "table"
    },
    {
      "id": "office-admin.p-sort-d",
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
          "label": "following up on a specific email",
          "answer": [
            0
          ]
        },
        {
          "label": "a reminder every day",
          "answer": [
            1
          ]
        },
        {
          "label": "giving the time zone",
          "answer": [
            0
          ]
        },
        {
          "label": "an invite with no purpose",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "office-admin.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the missing word: remind someone again. *I'll ___ the approval tomorrow.*",
      "fields": [
        {
          "answers": [
            "chase"
          ],
          "format": "text"
        }
      ],
      "explanation": "*chase*.",
      "form": "fix"
    },
    {
      "id": "office-admin.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Could you reply by Wednesday?"
      ],
      "explanation": "A date.",
      "form": "fix"
    },
    {
      "id": "office-admin.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it natural and type it: *I will be out of station next week.* (start *I'll be away*)",
      "fields": [
        {
          "answers": [
            "I'll be away next week."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Natural.",
      "form": "fix"
    },
    {
      "id": "office-admin.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Add a date and type it: *Kindly revert at the earliest.* (start *Could you reply by*)",
      "fields": [
        {
          "answers": [
            "Could you reply by Wednesday?",
            "Could you reply by Wednesday, please?",
            "Could you reply by Friday?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "A date.",
      "form": "fix"
    },
    {
      "id": "office-admin.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "I'm on leave until 14 June."
      ],
      "explanation": "Dates.",
      "form": "fix"
    },
    {
      "id": "office-admin.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Follow up politely and type it: *Reminder 2!!!* (start *I'm following up on*)",
      "fields": [
        {
          "answers": [
            "I'm following up on my email of 3 June.",
            "I'm following up on my earlier email.",
            "I'm following up on my email below."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Polite.",
      "form": "fix"
    },
    {
      "id": "office-admin.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What should a meeting invite say? [2]",
      "modelAnswer": "Why you're meeting, the day and the time.\nHow long it will take, and where or which link.",
      "form": "short"
    },
    {
      "id": "office-admin.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How do you chase an approval politely? [2]",
      "modelAnswer": "Refer to your earlier email and what it was about.\nAsk with a date and give the reason it matters.",
      "form": "short"
    },
    {
      "id": "office-admin.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What goes in an out-of-office reply? [3]",
      "modelAnswer": "A thank-you and the dates you're away.\nWho to contact for anything urgent.\nWhen you'll be back and able to reply.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

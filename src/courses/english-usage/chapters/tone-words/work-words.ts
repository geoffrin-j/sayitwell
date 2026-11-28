import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 20 (Vocabulary and tone). Everyday workplace words and abbreviations.

export const workWords: Topic = {
  id: "work-words",
  ...usageLesson("work-words", {
    title: "Workplace words: agenda, deadline, FYI, ETA",
    summary: "Words and short forms used in offices everywhere (agenda, minutes, deadline, action item, follow-up, stakeholder, catch-up; FYI, ASAP, ETA, EOD, OOO, cc), and Indian-English office words to swap for international ones (intimate → inform, out of station → out of town, do the needful → say exactly what you need).",
    notes: [
      {
        heading: "Meeting words",
        text: "- **agenda**: the list of topics for a meeting\n- **minutes**: the written notes of what was decided\n- **action items**: tasks agreed in a meeting, each with an owner\n- **follow-up**: a later message or meeting to check progress\n- **catch-up**: a short informal meeting to share updates\n- **stakeholders**: people affected by or interested in a project",
      },
      {
        heading: "Short forms in messages",
        text: "|Short form|Means|Use it for\n|FYI|for your information|sharing, no action needed\n|ASAP|as soon as possible|urgent; a date is clearer\n|ETA|estimated time of arrival|when something will be ready\n|EOD|end of (the working) day|today's deadline\n|OOO|out of office|on leave\n|cc|copy someone in|keep them informed",
      },
      {
        heading: "Deadlines without confusion",
        tone: "tip",
        text: "*ASAP* and *EOD* mean different times to different people, especially across time zones. Give a real time:\n- *Send it ASAP* → **Could you send it by 3 pm today?**\n- *By EOD* → **By 6 pm IST today**",
      },
      {
        heading: "Indian office words to swap",
        text: "These are understood in India but puzzle international colleagues:\n- *I will intimate you* → **I'll let you know** / **I'll inform you**\n- *I'm out of station* → **I'm out of town** / **I'm travelling**\n- *Please do the needful* → say exactly what you need: **Please approve the invoice**\n- *Kindly find attached* → **I've attached…**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *I'll intimate you once it's done* → **I'll let you know once it's done**\n- *Please send the minutes of meeting* → **Please send the minutes** / **the minutes of the meeting**\n- *He is OOO till Monday, FYI please action ASAP* → say one clear thing: **He's away until Monday; could you handle it by Friday?**",
      },
    ],
    sheet: {
      definitions: [
        { term: "Agenda / minutes", meaning: "Topics before a meeting / notes of decisions after it." },
        { term: "Action item", meaning: "A task agreed in a meeting, with an owner and a date." },
        { term: "FYI · ETA · EOD · OOO", meaning: "For your information · estimated time of arrival · end of day · out of office." },
      ],
      points: ["Give real times, not just ASAP or EOD.", "intimate → let you know; out of station → out of town.", "Say what you need instead of 'do the needful'."],
      mistakes: ["I will intimate you", "out of station", "do the needful"],
      tip: "If a colleague abroad might not know a word, use the plain version.",
    },
    choose: [
      { name: "minutes", question: "After a meeting, the written record of decisions is called the ___.", right: ["minutes", "Yes."], wrong: [["agenda", "That's the list of topics before the meeting."], ["action items", "Those are the tasks agreed."], ["stakeholders", "Those are people."]] },
      { name: "eta", question: "*What's the ETA on the report?* means:", right: ["When will the report be ready?", "Yes: estimated time of arrival."], wrong: [["Who wrote the report?", "No."], ["Is the report approved?", "No."], ["Where is the report saved?", "No."]] },
      { name: "intimate", question: "Most natural for an international colleague:", right: ["I'll let you know when it's ready.", "Yes."], wrong: [["I'll intimate you when it's ready.", "*Intimate* sounds odd internationally; it usually means very close or personal."], ["I'll revert back when it's ready.", "Say *get back to you*."], ["I'll do the needful when it's ready.", "Vague."]] },
    ],
    message: {
      prompt: "A message to a colleague in London. Tap every sentence with a word they might **not understand or misread**. There are 4.",
      segments: [
        ok("Hi Sarah,", "Correct.", true),
        err(1, "I'm out of station until Thursday.", "Better: **I'm travelling until Thursday** / **I'm out of town**."),
        err(2, "I'll intimate you once the client signs.", "Better: **I'll let you know once the client signs.**"),
        ok("The agenda for Friday's catch-up is attached.", "Correct."),
        err(3, "Please do the needful for the invoice.", "Better: say what you need: **Please approve the invoice.**", true),
        err(4, "Send the numbers by EOD.", "Better: give a time: **by 5 pm UK time today**."),
        ok("Thanks!", "Correct."),
      ],
      ideas: ["out of station → travelling", "intimate → let you know", "do the needful → say what you need", "EOD → a real time"],
    },
    fixes: [
      { name: "fix1", question: "Rewrite for an international colleague and type it: *I will intimate you tomorrow.*", answers: ["I will let you know tomorrow.", "I'll let you know tomorrow.", "I will inform you tomorrow.", "I'll inform you tomorrow."], why: "*let you know* / *inform you*." },
      { name: "fix2", question: "Rewrite and type it: *I am out of station this week.*", answers: ["I am out of town this week.", "I'm out of town this week.", "I am travelling this week.", "I'm travelling this week.", "I am away this week.", "I'm away this week."], why: "*out of town* / *travelling* / *away*." },
    ],
    teach: {
      prompt: "Teach it: explain agenda, minutes and action items, and why ASAP and EOD can cause problems.",
      model: "The agenda is the list of topics for a meeting, sent before it. The minutes are the notes of what was decided, sent after it. Action items are the tasks agreed, each with a person responsible and a date. ASAP and EOD can cause problems because people read them differently, especially in other time zones, so it's clearer to give a real time, like 'by 3 pm IST today'.",
    },
    exam: {
      sort: { question: "Which short form fits?", columns: ["FYI", "OOO", "ETA"], rows: [["I'm on leave next week.", 1], ["Sharing this, no action needed.", 0], ["When will the delivery arrive?", 2], ["Away from the office until Monday.", 1]], why: "OOO = out of office; FYI = for your information; ETA = expected time." },
      tap: { question: "Tap the phrase to replace for an international reader.", text: "Kindly [do the needful] and close the ticket.", why: "Say what you need, e.g. *Please check the fix and close the ticket.*" },
      fix: { question: "Correct the sentence and type it: *Please share the minutes of meeting.*", answers: ["Please share the minutes.", "Please share the minutes of the meeting."], why: "*the minutes* (of the meeting)." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "work-words.p-agenda",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The list of topics sent before a meeting is the ___.",
      "options": [
        {
          "text": "deadline",
          "feedback": "That's a time limit."
        },
        {
          "text": "follow-up",
          "feedback": "That's a later check."
        },
        {
          "text": "minutes",
          "feedback": "Those are the notes after it."
        },
        {
          "text": "agenda",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "work-words.p-fyi",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*FYI* means:",
      "options": [
        {
          "text": "first year intern",
          "feedback": "No."
        },
        {
          "text": "finish your item",
          "feedback": "No."
        },
        {
          "text": "follow your instructions",
          "feedback": "No."
        },
        {
          "text": "for your information",
          "correct": true,
          "feedback": "Yes: sharing, no action needed."
        }
      ]
    },
    {
      "id": "work-words.p-ooo",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "An auto-reply says *I'm OOO until Monday*. It means:",
      "options": [
        {
          "text": "on official orders",
          "feedback": "No."
        },
        {
          "text": "out of office",
          "correct": true,
          "feedback": "Yes: on leave or away."
        },
        {
          "text": "online only",
          "feedback": "No."
        },
        {
          "text": "out of order",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "work-words.p-intimate",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Best for an international colleague:",
      "options": [
        {
          "text": "I'll do the needful when it's approved.",
          "feedback": "Vague."
        },
        {
          "text": "I'll let you know when it's approved.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I'll intimate you when it's approved.",
          "feedback": "*Intimate* usually means very personal internationally."
        },
        {
          "text": "I'll revert back when it's approved.",
          "feedback": "Say *get back to you*."
        }
      ]
    },
    {
      "id": "work-words.p-station",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Most international way to say you're away:",
      "options": [
        {
          "text": "I'm on station leave until Thursday.",
          "feedback": "Not standard."
        },
        {
          "text": "I'm out of station until Thursday.",
          "feedback": "Indian English; may confuse colleagues abroad."
        },
        {
          "text": "I'm travelling until Thursday.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I'm off station until Thursday.",
          "feedback": "Not standard."
        }
      ]
    },
    {
      "id": "work-words.p-asap",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Clearest deadline for a team in two countries:",
      "options": [
        {
          "text": "Please send it ASAP.",
          "feedback": "People read ASAP differently."
        },
        {
          "text": "Please send it by 3 pm IST today.",
          "correct": true,
          "feedback": "Yes: a real time and zone."
        },
        {
          "text": "Please send it soonest.",
          "feedback": "Vague."
        },
        {
          "text": "Please send it by EOD.",
          "feedback": "Whose end of day?"
        }
      ]
    },
    {
      "id": "work-words.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word to replace for an international reader.",
      "text": "I'll [intimate] you tomorrow.",
      "explanation": "*let you know* / *inform*.",
      "form": "tap"
    },
    {
      "id": "work-words.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the phrase to replace for an international reader.",
      "text": "I'm [out of station] next week.",
      "explanation": "*out of town* / *travelling*.",
      "form": "tap"
    },
    {
      "id": "work-words.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the vague phrase.",
      "text": "Please [do the needful] for the refund.",
      "explanation": "Say what you need: *Please process the refund.*",
      "form": "tap"
    },
    {
      "id": "work-words.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the unclear deadline.",
      "text": "Send me the figures by [EOD].",
      "explanation": "Give a time: *by 6 pm IST*.",
      "form": "tap"
    },
    {
      "id": "work-words.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that's wrong here.",
      "text": "Please share the [agenda] of yesterday's meeting, with the decisions.",
      "explanation": "Decisions after a meeting are in the *minutes*.",
      "form": "tap"
    },
    {
      "id": "work-words.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the old-fashioned phrase.",
      "text": "[Kindly find attached] the invoice for March.",
      "explanation": "*I've attached* the invoice.",
      "form": "tap"
    },
    {
      "id": "work-words.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Before or after a meeting?",
      "columns": [
        "before",
        "after"
      ],
      "rows": [
        {
          "label": "agenda",
          "answer": [
            0
          ]
        },
        {
          "label": "minutes",
          "answer": [
            1
          ]
        },
        {
          "label": "action items sent out",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Agenda before; minutes after.",
      "form": "table"
    },
    {
      "id": "work-words.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which short form fits?",
      "columns": [
        "FYI",
        "ETA",
        "OOO"
      ],
      "rows": [
        {
          "label": "Sharing this, no action needed.",
          "answer": [
            0
          ]
        },
        {
          "label": "When will it arrive?",
          "answer": [
            1
          ]
        },
        {
          "label": "On leave this week.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Common short forms.",
      "form": "table"
    },
    {
      "id": "work-words.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "International or Indian-English office word?",
      "columns": [
        "International",
        "Indian English"
      ],
      "rows": [
        {
          "label": "I'll let you know.",
          "answer": [
            0
          ]
        },
        {
          "label": "I'll intimate you.",
          "answer": [
            1
          ]
        },
        {
          "label": "I'm travelling.",
          "answer": [
            0
          ]
        },
        {
          "label": "I'm out of station.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Use the international form with people abroad.",
      "form": "table"
    },
    {
      "id": "work-words.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Rewrite for an international colleague and type it: *I will intimate you.*",
      "fields": [
        {
          "answers": [
            "I will let you know.",
            "I'll let you know.",
            "I will inform you.",
            "I'll inform you."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*let you know*.",
      "form": "fix"
    },
    {
      "id": "work-words.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Rewrite and type it: *I am out of station today.*",
      "fields": [
        {
          "answers": [
            "I am out of town today.",
            "I'm out of town today.",
            "I am travelling today.",
            "I'm travelling today.",
            "I am away today.",
            "I'm away today."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*out of town* / *travelling*.",
      "form": "fix"
    },
    {
      "id": "work-words.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Replace *do the needful* with a clear request and type it: *Please do the needful for my leave.* (you want approval)",
      "fields": [
        {
          "answers": [
            "Please approve my leave.",
            "Could you approve my leave?",
            "Could you please approve my leave?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Say what you need.",
      "form": "fix"
    },
    {
      "id": "work-words.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Give a clear deadline and type it: *Send it ASAP.* (you need it by 4 pm)",
      "fields": [
        {
          "answers": [
            "Please send it by 4 pm.",
            "Send it by 4 pm.",
            "Could you send it by 4 pm?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "A real time.",
      "form": "fix"
    },
    {
      "id": "work-words.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Rewrite in modern English and type it: *Kindly find attached the report.*",
      "fields": [
        {
          "answers": [
            "I've attached the report.",
            "I have attached the report.",
            "Please find the report attached.",
            "The report is attached."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Plain modern wording.",
      "form": "fix"
    },
    {
      "id": "work-words.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *Please share the minutes of meeting.*",
      "fields": [
        {
          "answers": [
            "Please share the minutes.",
            "Please share the minutes of the meeting."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*the minutes (of the meeting)*.",
      "form": "fix"
    },
    {
      "id": "work-words.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What are an agenda and minutes? [2]",
      "modelAnswer": "An agenda is the list of topics sent before a meeting.\nMinutes are the notes of what was decided, sent after it.",
      "form": "short"
    },
    {
      "id": "work-words.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is *by 4 pm IST* clearer than *ASAP* or *EOD*? [2]",
      "modelAnswer": "ASAP and EOD mean different times to different people.\nA real time and time zone can't be misread.",
      "form": "short"
    },
    {
      "id": "work-words.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three Indian office phrases to change for international colleagues, with replacements. [3]",
      "modelAnswer": "I will intimate you becomes I'll let you know.\nI'm out of station becomes I'm travelling or out of town.\nPlease do the needful becomes a clear request, e.g. Please approve the invoice.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

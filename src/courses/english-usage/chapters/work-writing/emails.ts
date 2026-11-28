import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well at work (docs/english.md): writing clear emails.

export const emails: Topic = {
  id: "emails",
  ...usageLesson("emails", {
    title: "Writing clear work emails",
    summary: "Writing work emails people read and act on: a specific subject line, a greeting that fits, the point in the first line, one idea per short paragraph, a clear request with a date, and a polite close, while replacing old-fashioned phrases like PFA, revert back and Respected Sir.",
    notes: [
      {
        heading: "The shape of a good email",
        text: "1. **Subject line** that says what it's about: *Invoice 2041: payment due 15 June* (not *Hi* or *Urgent*).\n2. **Greeting**: *Dear Ms Rao,* (formal) · *Hi Arjun,* (colleague).\n3. **First line = the point**: *I'm writing to ask for the sales figures for May.*\n4. **Details**: short paragraphs, one idea each; bullet points for lists.\n5. **Clear request with a date**: *Could you send them by Thursday?*\n6. **Close**: *Thanks,* / *Best regards,* + your name.",
      },
      {
        heading: "Modern replacements",
        text: "- *Respected Sir / Madam* → **Dear Mr Shah** / **Dear Sir or Madam** (if you don't know the name)\n- *PFA* / *Please find attached herewith* → **I've attached…** / **Please find attached…**\n- *Kindly revert back* → **Please reply** / **Let me know**\n- *I am writing this mail to inform you that…* → **Just to let you know…** / start with the point\n- *Thanks and regards* is fine; *Thanking you* on its own is old-fashioned → **Thank you,**",
      },
      {
        heading: "Tone",
        text: "- Be **polite but direct**: requests as questions (*Could you…?*), not orders (*Send it today.*).\n- **Avoid all capitals** (it reads as shouting) and many exclamation marks.\n- Read it once as the receiver: is it clear what you want, and by when?",
      },
      {
        heading: "Before and after",
        tone: "example",
        text: "*Respected Sir, This is to inform you that PFA the report. Kindly revert back with your feedback at the earliest. Thanking you.*\n→ **Dear Mr Shah, I've attached the May report. Could you send me your feedback by Friday? Thank you, Priya**",
      },
      { heading: "Common mistakes", tone: "mistake", text: "- Vague subject lines (*Hi*, *Urgent*)\n- The point hidden in paragraph three\n- *PFA*, *revert back*, *at the earliest*\n- No date for the request" },
      {
        heading: "On your own",
        tone: "tip",
        text: "Before you send a real email in English, paste it into the writing checker on this site. It runs on your device and nothing is sent.",
      },
    ],
    sheet: {
      definitions: [{ term: "Good email", meaning: "Clear subject · point first · short paragraphs · request with a date · polite close." }],
      points: ["I've attached… (not PFA).", "Please reply / let me know (not revert back).", "Requests as questions: Could you…?"],
      mistakes: ["vague subject", "point hidden", "PFA / revert back", "no deadline"],
      tip: "Could someone act on it after reading only the first two lines?",
    },
    choose: [
      { name: "subject", question: "Which subject line is best?", right: ["Meeting moved to Thursday 3 p.m.", "Yes. Specific and useful."], wrong: [["Hi", "Says nothing."], ["Urgent!!!", "Vague and alarming."], ["Regarding the thing we discussed", "Too vague."]] },
      { name: "attach", question: "Which is the clearest modern phrase?", right: ["I've attached the signed contract.", "Yes."], wrong: [["PFA the signed contract.", "Abbreviations can confuse."], ["Please find attached herewith the signed contract.", "Old-fashioned and wordy."], ["Attached is herewith enclosed the contract.", "Confused."]] },
    ],
    message: {
      prompt: "An email to a client. Tap every sentence that should be rewritten in modern, clear email English. There are 4.",
      segments: [
        err(1, "Respected Sir,", "Rewrite: **Dear Mr Kapoor,** (use the name).", true),
        err(2, "This is to inform you that PFA the revised quote.", "Rewrite: **I've attached the revised quote.**", true),
        ok("The price includes delivery and installation.", "Clear."),
        err(3, "Kindly revert back at the earliest.", "Rewrite: **Could you let me know by Friday?** (give a date)"),
        ok("I'm happy to answer any questions.", "Clear."),
        err(4, "Thanking you.", "Rewrite: **Thank you,** / **Best regards,** + your name.", true),
      ],
      ideas: ["Respected Sir → Dear Mr Kapoor", "PFA → I've attached", "revert back at the earliest → let me know by Friday", "Thanking you → Thank you / Best regards"],
    },
    fixes: [
      { name: "fix1", question: "Rewrite in modern email English and type it: *Kindly revert back.*", answers: ["Please reply.", "Please let me know.", "Please get back to me.", "Could you reply?", "Could you let me know?", "Could you get back to me?"], why: "No *revert back*." },
      { name: "fix2", question: "Rewrite and type it: *PFA the agenda.*", answers: ["I've attached the agenda.", "I have attached the agenda.", "Please find the agenda attached.", "Please find attached the agenda."], why: "Write it out." },
    ],
    write: {
      ideas: "request",
      task: "Write a work email (60–110 words) to your colleague **Suresh**. You need the **March sales figures** for a report that's due to your manager on **Friday**. Ask him to send them by **Wednesday**. Include a subject line.",
      target: [60, 110],
      work: true,
      frame: [
        { label: "Subject", hint: "*Subject: March sales figures needed by Wednesday*" },
        { label: "The point first", hint: "*Could you send me…?*" },
        { label: "Why", hint: "*I need them for…*" },
        { label: "When + close", hint: "*by Wednesday… Thanks, …*" },
      ],
      parts: [
        { label: "Subject line", pattern: /^subject:/im, missing: "Start with a specific subject line: *Subject: …*" },
        { label: "Wednesday", pattern: /\bWednesday\b/i, missing: "Say when you need it: by Wednesday." },
      ],
      checklist: ["A specific subject line.", "The request in the first line.", "Why, and by when.", "Short paragraphs.", "No PFA, revert back or Respected Sir."],
      model: ["Subject: March sales figures needed by Wednesday", "Hi Suresh,", "Could you please send me the March sales figures for the south region?", "I need them for the quarterly report, which is due to Anita on Friday, because she is presenting it to the directors next week.", "If possible, could you send them by Wednesday afternoon? Let me know if anything is unclear.", "Thanks,\nPriya"],
    },
    teach: {
      prompt: "Teach it: what makes a work email clear and effective?",
      model: "Give it a specific subject line, use a greeting that fits, and put the main point in the first line. Keep paragraphs short with one idea each, use bullets for lists, and make a clear request with a date, phrased politely as a question. End with a simple close like Thank you or Best regards. Replace old-fashioned phrases: I've attached instead of PFA, let me know instead of kindly revert back.",
    },
    exam: {
      sort: { question: "Modern or old-fashioned?", columns: ["Modern", "Old-fashioned"], rows: [["I've attached the file.", 0], ["PFA the file.", 1], ["Could you reply by Monday?", 0], ["Kindly revert back at the earliest.", 1]], why: "Clear, direct, with a date." },
      tap: { question: "Tap the phrase to replace in a modern email.", text: "Please [revert back] with your comments by Friday.", why: "*reply* / *send* your comments." },
      fix: { question: "Rewrite the greeting and type it: *Respected Madam,* (her name is Ms Iyer)", answers: ["Dear Ms Iyer,"], why: "Use the name." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "emails.p-subject",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which subject line is best?",
      "options": [
        {
          "text": "Regarding",
          "feedback": "Says nothing."
        },
        {
          "text": "Urgent!!!",
          "feedback": "Says nothing about the topic."
        },
        {
          "text": "Hi",
          "feedback": "Not a subject."
        },
        {
          "text": "Invoice 2041: payment due 15 March",
          "correct": true,
          "feedback": "Yes. Specific."
        }
      ]
    },
    {
      "id": "emails.p-pfa",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Modern replacement for *PFA*:",
      "options": [
        {
          "text": "I've attached the report.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "PFA the same.",
          "feedback": "Unclear."
        },
        {
          "text": "Please find attached herewith.",
          "feedback": "Old-fashioned."
        },
        {
          "text": "Kindly find the attachment.",
          "feedback": "Old-fashioned."
        }
      ]
    },
    {
      "id": "emails.p-revert",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Modern replacement for *Kindly revert back*:",
      "options": [
        {
          "text": "Please reply by Friday.",
          "correct": true,
          "feedback": "Yes. Clear and dated."
        },
        {
          "text": "Revert back ASAP.",
          "feedback": "Unclear and pushy."
        },
        {
          "text": "Please revert back.",
          "feedback": "*revert* means go back to."
        },
        {
          "text": "Waiting for your revert.",
          "feedback": "Not standard."
        }
      ]
    },
    {
      "id": "emails.p-greet",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Best greeting to a client you've never met, Ms Anita Shah:",
      "options": [
        {
          "text": "Respected Madam,",
          "feedback": "Old-fashioned."
        },
        {
          "text": "Dear Anita Ma'am,",
          "feedback": "Mixed."
        },
        {
          "text": "Dear Ms Shah,",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Hi dear,",
          "feedback": "Too casual."
        }
      ]
    },
    {
      "id": "emails.p-first",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "What should the first line of a work email do?",
      "options": [
        {
          "text": "Say why you're writing.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Hope for good health.",
          "feedback": "Gets in the way."
        },
        {
          "text": "Apologise for writing.",
          "feedback": "Not needed."
        },
        {
          "text": "Introduce your whole company.",
          "feedback": "Too long."
        }
      ]
    },
    {
      "id": "emails.p-close",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which close is best for a work email?",
      "options": [
        {
          "text": "Thanking you in anticipation,",
          "feedback": "Old-fashioned."
        },
        {
          "text": "Do the needful.",
          "feedback": "Old-fashioned and vague."
        },
        {
          "text": "Thanks, Ravi",
          "correct": true,
          "feedback": "Yes. Friendly and clear."
        },
        {
          "text": "Yours obediently,",
          "feedback": "Old-fashioned."
        }
      ]
    },
    {
      "id": "emails.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the old-fashioned phrase.",
      "text": "[PFA] the report for March.",
      "explanation": "*I've attached…*",
      "form": "tap"
    },
    {
      "id": "emails.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the old-fashioned phrase.",
      "text": "[Respected Sir], I am writing about my leave.",
      "explanation": "*Dear Mr …*",
      "form": "tap"
    },
    {
      "id": "emails.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the phrase to replace.",
      "text": "Please [revert back] at the earliest.",
      "explanation": "*reply by…*",
      "form": "tap"
    },
    {
      "id": "emails.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the vague phrase.",
      "text": "Kindly [do the needful] regarding my refund.",
      "explanation": "Say exactly what you want.",
      "form": "tap"
    },
    {
      "id": "emails.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the phrase to remove.",
      "text": "[Hope you are doing well and in good health.] The report is late because the data arrived on Monday.",
      "explanation": "Start with the point.",
      "form": "tap"
    },
    {
      "id": "emails.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the vague deadline.",
      "text": "Please send the slides [at the earliest].",
      "explanation": "Give a date.",
      "form": "tap"
    },
    {
      "id": "emails.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Modern or old-fashioned?",
      "columns": [
        "Modern",
        "Old-fashioned"
      ],
      "rows": [
        {
          "label": "I've attached the file.",
          "answer": [
            0
          ]
        },
        {
          "label": "PFA",
          "answer": [
            1
          ]
        },
        {
          "label": "Dear Mr Kumar,",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Plain words.",
      "form": "table"
    },
    {
      "id": "emails.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Modern or old-fashioned?",
      "columns": [
        "Modern",
        "Old-fashioned"
      ],
      "rows": [
        {
          "label": "Please reply by Tuesday.",
          "answer": [
            0
          ]
        },
        {
          "label": "Kindly revert.",
          "answer": [
            1
          ]
        },
        {
          "label": "Thanking you,",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Plain words.",
      "form": "table"
    },
    {
      "id": "emails.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good subject line or not?",
      "columns": [
        "Good",
        "Weak"
      ],
      "rows": [
        {
          "label": "Meeting moved to 3 pm Thursday",
          "answer": [
            0
          ]
        },
        {
          "label": "Important",
          "answer": [
            1
          ]
        },
        {
          "label": "Leave request: 10–12 June",
          "answer": [
            0
          ]
        },
        {
          "label": "Query",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Specific subjects.",
      "form": "table"
    },
    {
      "id": "emails.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Rewrite in modern English and type it: *PFA the invoice.*",
      "fields": [
        {
          "answers": [
            "I've attached the invoice.",
            "I have attached the invoice.",
            "Please find the invoice attached.",
            "The invoice is attached."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Plain words.",
      "form": "fix"
    },
    {
      "id": "emails.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Rewrite and type it: *Kindly revert back.*",
      "fields": [
        {
          "answers": [
            "Please reply.",
            "Please let me know.",
            "Please get back to me.",
            "Please reply by Friday."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Plain words.",
      "form": "fix"
    },
    {
      "id": "emails.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Rewrite with a clear deadline (Friday) and type it: *Please send it at the earliest.*",
      "fields": [
        {
          "answers": [
            "Please send it by Friday.",
            "Could you send it by Friday?",
            "Could you send it by Friday, please?",
            "Please could you send it by Friday?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Give a day.",
      "form": "fix"
    },
    {
      "id": "emails.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Rewrite as a modern greeting and type it: *Respected Sir,* (to Mr Rao)",
      "fields": [
        {
          "answers": [
            "Dear Mr Rao,"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Dear Mr Rao,*",
      "form": "fix"
    },
    {
      "id": "emails.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Rewrite clearly and type it: *Kindly do the needful.* (you want a refund)",
      "fields": [
        {
          "answers": [
            "Please refund my payment.",
            "Please refund my money.",
            "Please refund me.",
            "Could you refund my payment?",
            "Could you please refund my payment?",
            "Please could you refund my payment?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Say what you want.",
      "form": "fix"
    },
    {
      "id": "emails.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Rewrite and type it: *Thanking you in anticipation,*",
      "fields": [
        {
          "answers": [
            "Thanks,",
            "Thank you,",
            "Many thanks,",
            "Best wishes,",
            "Kind regards,",
            "Best regards,"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Short and friendly.",
      "form": "fix"
    },
    {
      "id": "emails.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two features of a good subject line. [2]",
      "modelAnswer": "It names the topic specifically.\nIt includes a key detail, such as a date or number.",
      "form": "short"
    },
    {
      "id": "emails.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is *Please reply by Friday* better than *Kindly revert at the earliest*? [2]",
      "modelAnswer": "It uses plain, modern words.\nIt gives a clear deadline.",
      "form": "short"
    },
    {
      "id": "emails.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Describe the shape of a good work email. [3]",
      "modelAnswer": "A specific subject line and a fitting greeting.\nThe point in the first line, then one idea per short paragraph.\nA clear request with a date, and a polite close.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

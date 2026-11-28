import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well at work (docs/english.md): polite requests, refusals and reminders.

export const politeRequests: Topic = {
  id: "polite-requests",
  ...usageLesson("polite-requests", {
    title: "Polite requests, reminders and saying no",
    summary: "Asking for things politely (Could you…? Would you mind…?), softening with please, possibly and just, sending reminders without sounding rude, and saying no or disagreeing kindly, instead of orders (Send it today) or phrases that sound blunt in international English.",
    notes: [
      {
        heading: "From order to request",
        text: "In English, a direct order can sound rude even with *please*. Turn it into a **question**:\n- *Send me the file.* → **Could you send me the file?** ✓\n- *Do the needful.* → **Could you update the address, please?** (say exactly what you need) ✓\n- More polite: **Would you mind sending…?** · **I was wondering if you could…** ✓",
      },
      {
        heading: "Softeners",
        text: "Small words make a request feel lighter:\n- **just**: *Could you just check this?*\n- **possibly**: *Could you possibly join at 4?*\n- **a quick**: *Do you have a quick minute?*\n- **when you have a moment**: *…when you have a moment.*",
      },
      {
        heading: "Reminders and saying no",
        text: "- **Reminder**: *Just a quick reminder about the report. Could you send it by Friday?* (not *Why haven't you sent it?*)\n- **Saying no**: *I'm afraid I can't make it on Monday. Would Tuesday work?* (give a reason or another option)\n- **Disagreeing**: *I see your point, but I think…* / *I'm not sure that will work, because…*",
      },
      {
        heading: "Before and after",
        tone: "example",
        text: "*Send the invoice today itself. Why it is delayed?*\n→ **Could you send the invoice today, please? I just want to check whether there's been a delay.**",
      },
      { heading: "Common mistakes", tone: "mistake", text: "- Orders: *Send it.* → **Could you send it?**\n- *Do the needful* → say exactly what you need\n- Blunt reminders: *Why didn't you reply?* → **Just a quick reminder…**\n- A flat *No.* → **I'm afraid I can't…, but…**" },
    ],
    sheet: {
      definitions: [{ term: "Polite request", meaning: "A question: Could you…? Would you mind…ing? I was wondering if you could…" }],
      points: ["Softeners: just, possibly, a quick, when you have a moment.", "Reminder: Just a quick reminder about…", "No: I'm afraid I can't…, but…"],
      mistakes: ["orders", "do the needful", "blunt reminders", "a flat no"],
      tip: "Make it a question and add one softener.",
    },
    choose: [
      { name: "request", question: "Which is the most polite request to a senior colleague?", right: ["Would you mind looking at my slides before Friday?", "Yes."], wrong: [["Look at my slides before Friday.", "An order."], ["You must check my slides.", "Too strong."], ["Do the needful with my slides.", "Vague and not standard."]] },
      { name: "no", question: "Which is the best way to say no?", right: ["I'm afraid I can't join on Monday, but I'm free on Tuesday.", "Yes. Polite, with another option."], wrong: [["No, Monday is not possible.", "Blunt."], ["I won't come.", "Blunt."], ["Monday is impossible for me only.", "Blunt and non-standard."]] },
    ],
    message: {
      prompt: "Messages to colleagues. Tap every sentence that sounds **rude or unclear** and should be rewritten as a polite request. There are 4.",
      segments: [
        err(1, "Send me the updated figures.", "Rewrite: **Could you send me the updated figures?**", true),
        ok("Could you also add last year's numbers, when you have a moment?", "Polite."),
        err(2, "Why you didn't reply to my last email?", "Rewrite: **Just a quick reminder about my last email.**"),
        err(3, "Please do the needful regarding the travel booking.", "Rewrite with what you need: **Could you book my train to Pune for Monday?**", true),
        err(4, "No, I cannot attend the meeting.", "Rewrite: **I'm afraid I can't attend the meeting, but I can send my notes.**"),
        ok("Thanks so much for your help.", "Polite."),
      ],
      ideas: ["Send me… → Could you send…?", "Why you didn't reply → Just a quick reminder", "do the needful → say what you need", "No, I cannot → I'm afraid I can't…, but…"],
    },
    fixes: [
      { name: "fix1", question: "Make it a polite request and type it: *Call me tomorrow.*", answers: ["Could you call me tomorrow?", "Could you please call me tomorrow?", "Would you mind calling me tomorrow?", "Could you call me tomorrow, please?"], why: "A question." },
      { name: "fix2", question: "Make it polite (*Would you mind…*) and type it: *Close the window.*", answers: ["Would you mind closing the window?"], why: "*Would you mind* + -ing." },
    ],
    write: {
      ideas: "request",
      task: "Write a polite reminder (50–100 words) to **Mr Joseph** from the IT team. You asked him on **Monday** to fix your laptop's email problem, and it still isn't working. You need it for a **client call on Thursday**. Stay polite, but be clear.",
      target: [50, 100],
      work: true,
      frame: [
        { label: "Greeting and point", hint: "*I'm just following up on…*" },
        { label: "The problem", hint: "*Unfortunately, … still…*" },
        { label: "Request + why", hint: "*Would it be possible to… before Thursday, as…*" },
        { label: "Close", hint: "*Thanks for your help.*" },
      ],
      parts: [
        { label: "A soft request", pattern: /\b(?:could you|would you mind|would it be possible)\b/i, missing: "Ask softly: *Could you…? / Would it be possible to…?*" },
        { label: "Thursday", pattern: /\bThursday\b/i, missing: "Say why it matters: the client call on Thursday." },
      ],
      checklist: ["I said what I'm following up on.", "The problem, calmly.", "A soft, clear request with a time.", "Why it matters.", "No orders like *Do it today*."],
      model: ["Dear Mr Joseph,", "I'm just following up on my request from Monday about the email problem on my laptop.", "Unfortunately, I still can't send emails from my laptop, and the error message appears every time.", "Would it be possible to look at it before Thursday? I have a client call that morning, and I need to send the documents beforehand.", "Thanks for your help.", "Best regards,\nAnu"],
    },
    teach: {
      prompt: "Teach it: how do you make requests, reminders and refusals polite in English?",
      model: "Turn orders into questions, such as 'Could you send the file?' or 'Would you mind sending the file?', and add a softener like just, possibly or when you have a moment. Say exactly what you need instead of 'do the needful'. Send reminders gently, starting 'Just a quick reminder about…'. When you say no, say 'I'm afraid I can't…' and offer an alternative.",
    },
    exam: {
      sort: { question: "Polite or blunt?", columns: ["Polite", "Blunt"], rows: [["Could you check this?", 0], ["Check this.", 1], ["Just a quick reminder about the invoice.", 0], ["Why haven't you paid?", 1]], why: "Questions and softeners sound polite." },
      tap: { question: "Tap the phrase to replace with exactly what you need.", text: "Please [do the needful] for my leave application.", why: "Say exactly what you need, e.g. *approve my leave for 3 May*." },
      fix: { question: "Make it a polite request and type it: *Send the report by Friday.*", answers: ["Could you send the report by Friday?", "Could you please send the report by Friday?", "Would you mind sending the report by Friday?", "Could you send the report by Friday, please?"], why: "A question." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "polite-requests.p-could",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Most polite way to ask a colleague:",
      "options": [
        {
          "text": "You send me the file.",
          "feedback": "Sounds like an order."
        },
        {
          "text": "I want the file now.",
          "feedback": "Blunt."
        },
        {
          "text": "Could you send me the file, please?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Send me the file.",
          "feedback": "An order."
        }
      ]
    },
    {
      "id": "polite-requests.p-mind",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*Would you mind ___ the door?*",
      "options": [
        {
          "text": "to close",
          "feedback": "*mind* takes -ing."
        },
        {
          "text": "close",
          "feedback": "*mind* takes -ing."
        },
        {
          "text": "closed",
          "feedback": "Wrong form."
        },
        {
          "text": "closing",
          "correct": true,
          "feedback": "Yes. *mind* + -ing."
        }
      ]
    },
    {
      "id": "polite-requests.p-remind",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Best reminder:",
      "options": [
        {
          "text": "Send the report immediately.",
          "feedback": "An order."
        },
        {
          "text": "Just a quick reminder about the report due tomorrow.",
          "correct": true,
          "feedback": "Yes. Friendly."
        },
        {
          "text": "You forgot the report again.",
          "feedback": "Blame."
        },
        {
          "text": "Why haven't you sent the report?",
          "feedback": "Sounds like blame."
        }
      ]
    },
    {
      "id": "polite-requests.p-no",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Best way to say no to extra work:",
      "options": [
        {
          "text": "Not my job.",
          "feedback": "Rude."
        },
        {
          "text": "I'll see.",
          "feedback": "Unclear."
        },
        {
          "text": "I'd like to help, but I'm on a deadline today. Could it wait until Monday?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "No, I can't.",
          "feedback": "Too blunt."
        }
      ]
    },
    {
      "id": "polite-requests.p-disagree",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Most polite way to disagree:",
      "options": [
        {
          "text": "That's a bad idea.",
          "feedback": "Blunt."
        },
        {
          "text": "You're wrong.",
          "feedback": "Too blunt."
        },
        {
          "text": "No, no, no.",
          "feedback": "Rude."
        },
        {
          "text": "I see your point, but I think we need more time.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "polite-requests.p-soft",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which word softens a request?",
      "options": [
        {
          "text": "possibly",
          "correct": true,
          "feedback": "Yes: *Could you possibly…*"
        },
        {
          "text": "immediately",
          "feedback": "Makes it pushier."
        },
        {
          "text": "must",
          "feedback": "An order."
        },
        {
          "text": "definitely",
          "feedback": "Pushier."
        }
      ]
    },
    {
      "id": "polite-requests.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that makes this an order.",
      "text": "[Send] it today.",
      "explanation": "*Could you send it today?*",
      "form": "tap"
    },
    {
      "id": "polite-requests.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that sounds pushy.",
      "text": "I need it [immediately].",
      "explanation": "*by 3 pm, if possible*.",
      "form": "tap"
    },
    {
      "id": "polite-requests.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong form.",
      "text": "Would you mind [to check] my draft?",
      "explanation": "*checking*.",
      "form": "tap"
    },
    {
      "id": "polite-requests.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the phrase that sounds like blame.",
      "text": "[You didn't send] the slides.",
      "explanation": "*I haven't received the slides yet*.",
      "form": "tap"
    },
    {
      "id": "polite-requests.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the blunt phrase.",
      "text": "Thanks for the idea, but [that won't work].",
      "explanation": "*I'm not sure that will work because…*",
      "form": "tap"
    },
    {
      "id": "polite-requests.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word to replace for a softer request.",
      "text": "You [must] reply today.",
      "explanation": "*Could you reply today?*",
      "form": "tap"
    },
    {
      "id": "polite-requests.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Polite or blunt?",
      "columns": [
        "Polite",
        "Blunt"
      ],
      "rows": [
        {
          "label": "Could you help me?",
          "answer": [
            0
          ]
        },
        {
          "label": "Help me.",
          "answer": [
            1
          ]
        },
        {
          "label": "Would you mind waiting?",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Questions soften.",
      "form": "table"
    },
    {
      "id": "polite-requests.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Polite or blunt?",
      "columns": [
        "Polite",
        "Blunt"
      ],
      "rows": [
        {
          "label": "Just checking in on the report.",
          "answer": [
            0
          ]
        },
        {
          "label": "Where is the report?",
          "answer": [
            1
          ]
        },
        {
          "label": "I'm afraid I can't today.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Softeners help.",
      "form": "table"
    },
    {
      "id": "polite-requests.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Polite or blunt?",
      "columns": [
        "Polite",
        "Blunt"
      ],
      "rows": [
        {
          "label": "I'm not sure I agree.",
          "answer": [
            0
          ]
        },
        {
          "label": "You're wrong.",
          "answer": [
            1
          ]
        },
        {
          "label": "Could we possibly move it to Friday?",
          "answer": [
            0
          ]
        },
        {
          "label": "Move it to Friday.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Soften disagreement.",
      "form": "table"
    },
    {
      "id": "polite-requests.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Make it a polite request and type it: *Send me the report.*",
      "fields": [
        {
          "answers": [
            "Could you send me the report, please?",
            "Could you please send me the report?",
            "Can you send me the report, please?",
            "Would you send me the report, please?",
            "Please could you send me the report?",
            "Could you send me the report?",
            "Would you mind sending me the report?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Could you…, please?*",
      "form": "fix"
    },
    {
      "id": "polite-requests.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the form and type it: *Would you mind to wait?*",
      "fields": [
        {
          "answers": [
            "Would you mind waiting?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*mind* + -ing.",
      "form": "fix"
    },
    {
      "id": "polite-requests.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it polite and type it: *Call me back.*",
      "fields": [
        {
          "answers": [
            "Could you call me back, please?",
            "Could you please call me back?",
            "Can you call me back, please?",
            "Please could you call me back?",
            "Could you call me back?",
            "Would you mind calling me back?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Could you…?*",
      "form": "fix"
    },
    {
      "id": "polite-requests.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Rewrite as a friendly reminder starting *Just a quick reminder* and type it: *You haven't replied.*",
      "fields": [
        {
          "answers": [
            "Just a quick reminder about my email.",
            "Just a quick reminder about my last email.",
            "Just a quick reminder about my email below."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No blame.",
      "form": "fix"
    },
    {
      "id": "polite-requests.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it a softer disagreement and type it: *You're wrong.*",
      "fields": [
        {
          "answers": [
            "I'm not sure I agree.",
            "I'm not sure I agree with that.",
            "I see it differently.",
            "I see it a bit differently.",
            "I'm not sure that's right."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Soften it.",
      "form": "fix"
    },
    {
      "id": "polite-requests.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it polite and type it: *Give me one more day.*",
      "fields": [
        {
          "answers": [
            "Could I have one more day, please?",
            "Could I please have one more day?",
            "Could I have one more day?",
            "Could you give me one more day, please?",
            "Could you give me one more day?",
            "May I have one more day, please?",
            "Please could I have one more day?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Ask, don't order.",
      "form": "fix"
    },
    {
      "id": "polite-requests.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Turn *Send the file* into two polite requests. [2]",
      "modelAnswer": "Could you send the file, please?\nWould you mind sending the file?",
      "form": "short"
    },
    {
      "id": "polite-requests.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How can you send a reminder without sounding rude? [2]",
      "modelAnswer": "Use friendly words like just a quick reminder.\nDon't blame the person; mention the task and the date.",
      "form": "short"
    },
    {
      "id": "polite-requests.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain how to say no politely at work, with an example. [3]",
      "modelAnswer": "Show you'd like to help.\nGive a short reason.\nOffer another option, e.g. I'm on a deadline today; could it wait until Monday?",
      "form": "short"
    },
  ],
  // practice-bank:end
};

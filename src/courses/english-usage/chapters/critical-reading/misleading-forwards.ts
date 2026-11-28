import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 11 (Reading for real life). Spotting misleading forwards and scam messages.

export const misleadingForwards: Topic = {
  id: "misleading-forwards",
  ...usageLesson("misleading-forwards", {
    title: "Spotting misleading forwards",
    summary: "Reading forwarded messages with care: the red flags (URGENT, forward to 10 groups, no source or date, too good to be true, a link asking for bank or KYC details, a miracle cure, lots of capitals and !!!), the three checks before believing or sharing (who says so, when, does anyone else report it), and what to do instead of forwarding, with an invented forward to examine.",
    workshop: "Read the forward. Find the red flags, then decide what to do.",
    notes: [
      {
        heading: "Red flags",
        text: "Be careful when a message has:\n- **URGENT**, **BREAKING**, lots of **CAPITALS** and **!!!**\n- **Forward this to 10 groups** / **Share before it's deleted**\n- **No source** (who says so?) and **no date** (when?)\n- **Too good to be true**: free money, a prize you didn't enter, a job with huge pay for little work\n- **A link** asking for bank details, an OTP, a PIN or **KYC** updates\n- **A miracle cure** or a health claim *doctors don't want you to know*",
      },
      {
        heading: "Three checks before you believe or share",
        text: "1. **Who says so?** A named, real organisation, or *sources say*?\n2. **When?** Is there a date? Old stories are often forwarded as new.\n3. **Does anyone else report it?** Search the claim. If no reliable news site or official page mentions it, don't trust it.\nBanks never ask for your OTP, PIN or password by message or call.",
      },
      {
        heading: "What to do instead",
        tone: "tip",
        text: "- Don't click the link; don't share it.\n- If it claims to be from your bank or an office, contact them **using the number on their official website or your card**, not the number in the message.\n- If friends shared it, reply kindly: *I checked: this one isn't true. Here's why.*",
      },
    ],
    sheet: {
      definitions: [
        { term: "red flag", meaning: "A sign that something may be false or a scam." },
        { term: "source", meaning: "Who says so: a named, real organisation." },
        { term: "KYC", meaning: "Know Your Customer: ID checks; never done through a forwarded link." },
      ],
      points: ["Who says so? When? Does anyone else report it?", "Banks never ask for an OTP or PIN by message.", "Don't click, don't share; check officially."],
      mistakes: ["forwarding to be safe", "clicking to check", "calling the number in the message"],
      tip: "Pause for ten seconds before you forward anything.",
    },
    read: {
      label: "An invented forward",
      title: "A message in a family group",
      intro: "Read this forwarded message (it's invented for this lesson). Look for red flags.",
      text: "URGENT!!! BANK NOTICE\n\nDear customer, your bank account will be BLOCKED TODAY due to incomplete KYC!!!\n\nClick here to update your KYC immediately: bit-ly-kyc-update.example\n\nEnter your account number, ATM PIN and the OTP you receive. This is the LAST CHANCE.\n\nAlso, the government is giving ₹5,000 free to every family this week. Forward this message to 10 groups to get your money!\n\nForwarded many times",
    },
    choose: [
      { name: "flag", question: "Which is the biggest red flag?", right: ["It asks for your ATM PIN and OTP through a link.", "Yes: banks never ask for these by message."], wrong: [["It mentions KYC.", "KYC is real; the link and PIN request are the problem."], ["It says Dear customer.", "Common, but not the biggest flag."], ["It was forwarded in a family group.", "That doesn't make it true or false."]] },
      { name: "do", question: "What should you do?", right: ["Not click; contact your bank using the number on its official website or your card.", "Yes."], wrong: [["Click to check if it's real.", "Clicking can be the danger."], ["Forward it to warn others.", "Spreads it further."], ["Call the number in the message.", "That may be the scammers."]] },
      { name: "money", question: "*Forward this to 10 groups to get ₹5,000.* What's wrong with it?", right: ["Too good to be true, no source, and forwarding can't earn money.", "Yes."], wrong: [["Nothing, if it's from the government.", "It doesn't say who or when; no official source."], ["The amount is too small.", "No."], ["It should say 20 groups.", "No."]] },
    ],
    teach: {
      prompt: "Teach it: how do you spot a misleading forward?",
      model: "Look for red flags: URGENT, lots of capitals and exclamation marks, forward this to 10 groups, no source and no date, something too good to be true, a link asking for bank details, a PIN, an OTP or KYC, or a miracle cure. Before believing or sharing, ask who says so, when, and whether anyone else reliable reports it. Banks never ask for your OTP or PIN by message. Don't click or share; contact the bank or office using the number on their official website.",
    },
    exam: {
      sort: { question: "Red flag or normal?", columns: ["red flag", "normal"], rows: [["Forward to 10 groups!", 0], ["A named source and a date", 1], ["Enter your OTP at this link", 0], ["A report on a trusted news site", 1]], why: "Red flags vs signs of a real source." },
      tap: { question: "Tap the red flag.", text: "Your parcel is waiting. [Pay ₹25 at this link within 1 hour] or it will be returned.", why: "Urgency plus a payment link." },
      fix: { question: "Type the three-letter word for the code you should never share by message (it's sent to your phone).", answers: ["OTP"], why: "One-time password.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "misleading-forwards.p-otp",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A message asks for your OTP to *keep your account active*. What should you do?",
      "options": [
        {
          "text": "Share only half.",
          "feedback": "Never share it."
        },
        {
          "text": "Share it quickly.",
          "feedback": "That's how money is stolen."
        },
        {
          "text": "Never share it; the bank doesn't ask for it.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Reply to ask why.",
          "feedback": "Don't engage."
        }
      ]
    },
    {
      "id": "misleading-forwards.p-flag",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is a red flag?",
      "options": [
        {
          "text": "A link to an official site you typed yourself",
          "feedback": "Fine."
        },
        {
          "text": "Forward this to 10 groups!",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A named source and date",
          "feedback": "That's a good sign."
        },
        {
          "text": "A calm, clear message",
          "feedback": "Not a red flag."
        }
      ]
    },
    {
      "id": "misleading-forwards.p-source",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which check comes first?",
      "options": [
        {
          "text": "Does it have nice pictures?",
          "feedback": "No."
        },
        {
          "text": "Is it in capitals?",
          "feedback": "A flag, not a check."
        },
        {
          "text": "Who says so?",
          "correct": true,
          "feedback": "Yes: the source."
        },
        {
          "text": "How many people shared it?",
          "feedback": "Not proof."
        }
      ]
    },
    {
      "id": "misleading-forwards.p-prize",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*Congratulations! You've won ₹25 lakh in a lottery!* You never entered. This is:",
      "options": [
        {
          "text": "almost certainly a scam",
          "correct": true,
          "feedback": "Yes: too good to be true."
        },
        {
          "text": "a bank notice",
          "feedback": "No."
        },
        {
          "text": "true if it has a logo",
          "feedback": "Logos are easy to copy."
        },
        {
          "text": "lucky",
          "feedback": "You didn't enter."
        }
      ]
    },
    {
      "id": "misleading-forwards.p-cure",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*Drinking hot water with lemon cures all diseases, doctors hide this!* What's wrong?",
      "options": [
        {
          "text": "A miracle claim with no source; doctors 'hiding' it is a red flag.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Nothing; lemon is healthy.",
          "feedback": "\"Cures all diseases\" isn't true."
        },
        {
          "text": "It should say cold water.",
          "feedback": "No."
        },
        {
          "text": "It needs more capitals.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "misleading-forwards.p-contact",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A message says it's from your bank. Best way to check?",
      "options": [
        {
          "text": "Click the link.",
          "feedback": "Could be dangerous."
        },
        {
          "text": "Call the number in the message.",
          "feedback": "It may be the scammers."
        },
        {
          "text": "Ask in a family group.",
          "feedback": "Not reliable."
        },
        {
          "text": "Call the number on your card or the bank's official website.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "misleading-forwards.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the red flag.",
      "text": "[URGENT!!!] Your SIM will be blocked today.",
      "explanation": "Urgency and capitals.",
      "form": "tap"
    },
    {
      "id": "misleading-forwards.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the red flag.",
      "text": "Win a free phone! [Forward to 15 friends] to claim.",
      "explanation": "Forwarding can't win anything.",
      "form": "tap"
    },
    {
      "id": "misleading-forwards.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap what you must never share.",
      "text": "To update KYC, enter your account number and [the OTP] sent to you.",
      "explanation": "Never share an OTP.",
      "form": "tap"
    },
    {
      "id": "misleading-forwards.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the missing check: the message has no…",
      "text": "Breaking news! Schools closed tomorrow! [Source: none given]",
      "explanation": "No source.",
      "form": "tap"
    },
    {
      "id": "misleading-forwards.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the red flag.",
      "text": "Work from home, earn [₹50,000 a week], no experience needed!",
      "explanation": "Too good to be true.",
      "form": "tap"
    },
    {
      "id": "misleading-forwards.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the red flag.",
      "text": "Doctors don't want you to know this [miracle cure] for diabetes.",
      "explanation": "Miracle cure.",
      "form": "tap"
    },
    {
      "id": "misleading-forwards.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Red flag or good sign?",
      "columns": [
        "red flag",
        "good sign"
      ],
      "rows": [
        {
          "label": "URGENT!!!",
          "answer": [
            0
          ]
        },
        {
          "label": "a named source",
          "answer": [
            1
          ]
        },
        {
          "label": "Share before it's deleted",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Signs to watch.",
      "form": "table"
    },
    {
      "id": "misleading-forwards.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Red flag or good sign?",
      "columns": [
        "red flag",
        "good sign"
      ],
      "rows": [
        {
          "label": "a link asking for your PIN",
          "answer": [
            0
          ]
        },
        {
          "label": "a date and an official website",
          "answer": [
            1
          ]
        },
        {
          "label": "free money for forwarding",
          "answer": [
            0
          ]
        },
        {
          "label": "reported by several trusted news sites",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Signs to watch.",
      "form": "table"
    },
    {
      "id": "misleading-forwards.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good action or risky?",
      "columns": [
        "good action",
        "risky"
      ],
      "rows": [
        {
          "label": "call the number on your card",
          "answer": [
            0
          ]
        },
        {
          "label": "click the link to check",
          "answer": [
            1
          ]
        },
        {
          "label": "search the claim on trusted sites",
          "answer": [
            0
          ]
        },
        {
          "label": "forward it just in case",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Check officially; don't click or share.",
      "form": "table"
    },
    {
      "id": "misleading-forwards.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the three-letter code you must never share (sent by SMS).",
      "fields": [
        {
          "answers": [
            "OTP"
          ],
          "format": "text"
        }
      ],
      "explanation": "One-time password.",
      "form": "fix"
    },
    {
      "id": "misleading-forwards.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for a sign that something may be false: a red ___.",
      "fields": [
        {
          "answers": [
            "flag"
          ],
          "format": "text"
        }
      ],
      "explanation": "*red flag*.",
      "form": "fix"
    },
    {
      "id": "misleading-forwards.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the first check: ___ says so?",
      "fields": [
        {
          "answers": [
            "who",
            "Who"
          ],
          "format": "text"
        }
      ],
      "explanation": "*Who says so?*",
      "form": "fix"
    },
    {
      "id": "misleading-forwards.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the second check: ___? (Is there a date?)",
      "fields": [
        {
          "answers": [
            "when",
            "When"
          ],
          "format": "text"
        }
      ],
      "explanation": "*When?*",
      "form": "fix"
    },
    {
      "id": "misleading-forwards.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type a kind reply to a friend who shared a false forward: *I checked: this one isn't ___.*",
      "fields": [
        {
          "answers": [
            "true",
            "real",
            "correct"
          ],
          "format": "text"
        }
      ],
      "explanation": "*true*.",
      "form": "fix"
    },
    {
      "id": "misleading-forwards.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type what banks never ask for by message (three letters, your card number's secret code).",
      "fields": [
        {
          "answers": [
            "PIN"
          ],
          "format": "text"
        }
      ],
      "explanation": "*PIN*.",
      "form": "fix"
    },
    {
      "id": "misleading-forwards.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two red flags in a forwarded message. [2]",
      "modelAnswer": "Urgency, capitals and !!!, or forward this to 10 groups.\nA link asking for bank details, an OTP or a PIN.",
      "form": "short"
    },
    {
      "id": "misleading-forwards.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What three checks should you do before believing a forward? [2]",
      "modelAnswer": "Who says so, and when (is there a date)?\nDoes anyone reliable, like a trusted news site, report it too?",
      "form": "short"
    },
    {
      "id": "misleading-forwards.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A message from 'your bank' asks you to update KYC at a link. What should you do, and why? [3]",
      "modelAnswer": "Don't click the link or share any details.\nBanks never ask for an OTP, PIN or password by message.\nContact the bank using the number on your card or its official website.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 1 (Everyday words and phrases), gap check 3. Phones, apps and payments.

export const phoneApps: Topic = {
  id: "phone-apps",
  ...usageLesson("phone-apps", {
    title: "Phones, apps and payments: charge, recharge, the network",
    summary: "The words for phones and apps in daily life: charge your phone (the battery is low / dead), recharge or top up your plan, the network is weak, no signal, mobile data, Wi-Fi and the password, download and update an app, log in and log out, an OTP, scan the QR code, pay by UPI, the payment failed, and slips like My phone is in charging, My balance is over, The net is not coming, Send me the OTP and I will tell.",
    notes: [
      {
        heading: "The phone itself",
        text: "- **My battery is low.** / **My phone is dead.** (no battery)\n- **Can I charge my phone here?** / **My phone is charging.**\n- **There's no signal here.** / **The network is weak.**\n- **I'll turn on my mobile data.** / **What's the Wi-Fi password?**",
      },
      {
        heading: "Plans and apps",
        text: "- **I need to recharge.** / **top up** (add money to a plan)\n- **download / install** an app, **update** it\n- **log in / sign in**, **log out / sign out**\n- **I forgot my password.** → **Reset it.**\n- **turn on / off notifications**",
      },
      {
        heading: "Paying",
        text: "- **Can I pay by UPI?** / **Scan the QR code.**\n- **The payment failed.** / **The money was debited, but the payment failed.**\n- **I've sent it. Can you check?** / **Did you receive it?**\n- **an OTP** (one-time password): you type it yourself. **Never read it out or send it to anyone.**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *My phone is in charging* → **My phone is charging.**\n- *My balance is over* → **I've run out of balance / data.** / **I need to recharge.**\n- *The net is not coming* → **The internet isn't working.** / **There's no signal.**\n- *Switch off the data* (fine) but *Off the data* → **Turn off the data.**\n- *Tell me the OTP* from a stranger → **never share an OTP**",
      },
    ],
    sheet: {
      definitions: [
        { term: "recharge / top up", meaning: "Add money or data to your phone plan." },
        { term: "signal", meaning: "The connection to the phone network." },
        { term: "OTP", meaning: "One-time password: a code only you should use." },
      ],
      points: ["low / dead battery; charge, charging.", "recharge, mobile data, Wi-Fi, no signal.", "Pay by UPI; never share an OTP."],
      mistakes: ["in charging", "balance is over", "net is not coming"],
      tip: "An OTP is for you only.",
    },
    choose: [
      { name: "charging", question: "Which is correct?", right: ["My phone is charging.", "Yes."], wrong: [["My phone is in charging.", "No *in*."], ["My phone is charge.", "No."], ["My phone charging is.", "No."]] },
      { name: "balance", question: "You've used all your data. Natural way to say it?", right: ["I've run out of data. I need to recharge.", "Yes."], wrong: [["My balance is over.", "Not natural."], ["Data finished off.", "No."], ["My data is closed.", "No."]] },
      { name: "otp", question: "A delivery man calls and asks for the OTP you just got. Best reply?", right: ["Sorry, I don't share OTPs. I'll check the app myself.", "Yes."], wrong: [["Sure, it's 4512.", "Never share it."], ["Only the first two digits.", "Never any of it."], ["Send me yours first.", "No."]] },
    ],
    fixes: [
      { name: "net", question: "Make it natural and type it: *The net is not coming.*", answers: ["The internet isn't working.", "The internet is not working.", "There's no signal.", "There is no signal."], why: "*The internet isn't working.*" },
      { name: "in-charging", question: "Correct it and type it: *My phone is in charging.*", answers: ["My phone is charging."], why: "No *in*." },
    ],
    teach: {
      prompt: "Teach it: what words do you need for phones and apps?",
      model: "Say my battery is low or my phone is dead, and my phone is charging, not in charging. If there's no connection, say there's no signal or the network is weak. Recharge or top up your plan when you run out of data. You download, update, log in to and log out of apps. Pay by UPI or scan the QR code, and if it doesn't work, say the payment failed. Never share an OTP with anyone.",
    },
    exam: {
      sort: { question: "Natural or not?", columns: ["natural", "not natural"], rows: [["My phone is dead.", 0], ["My phone is in charging.", 1], ["There's no signal.", 0], ["The net is not coming.", 1]], why: "Phone phrases." },
      tap: { question: "Tap the mistake.", text: "I can't call you because [my balance is over].", why: "*I've run out of balance*." },
      fix: { question: "Type the two words for adding money to a phone plan (another word for recharge).", answers: ["top up", "top-up"], why: "*top up*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "phone-apps.p-dead",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*My phone is dead* means:",
      "options": [
        {
          "text": "It's stolen.",
          "feedback": "No."
        },
        {
          "text": "It's broken forever.",
          "feedback": "Usually just no battery."
        },
        {
          "text": "The battery is empty.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's on silent.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "phone-apps.p-charging",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "My phone is in charging.",
          "feedback": "No *in*."
        },
        {
          "text": "My phone charging is.",
          "feedback": "No."
        },
        {
          "text": "My phone is charge.",
          "feedback": "No."
        },
        {
          "text": "My phone is charging.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "phone-apps.p-signal",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "You can't call because there's no network. Say:",
      "options": [
        {
          "text": "There's no signal here.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Net is not coming.",
          "feedback": "Not natural."
        },
        {
          "text": "Range is not there.",
          "feedback": "Not natural."
        },
        {
          "text": "Phone is no.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "phone-apps.p-recharge",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "You've used all your data. Say:",
      "options": [
        {
          "text": "I've run out of data. I need to recharge.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Data is finish.",
          "feedback": "No."
        },
        {
          "text": "My data closed.",
          "feedback": "No."
        },
        {
          "text": "My balance is over.",
          "feedback": "Not natural."
        }
      ]
    },
    {
      "id": "phone-apps.p-failed",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "You paid, but the shop didn't get it. Say:",
      "options": [
        {
          "text": "UPI not came.",
          "feedback": "No."
        },
        {
          "text": "The payment failed. Can you check?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Payment is not going.",
          "feedback": "Not natural."
        },
        {
          "text": "Money gone, no payment.",
          "feedback": "Unclear."
        }
      ]
    },
    {
      "id": "phone-apps.p-otp",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Who should you share an OTP with?",
      "options": [
        {
          "text": "someone from the bank who calls",
          "feedback": "Never."
        },
        {
          "text": "the delivery person",
          "feedback": "Never."
        },
        {
          "text": "a friend",
          "feedback": "Never."
        },
        {
          "text": "nobody",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "phone-apps.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "Wait, my phone is [in charging].",
      "explanation": "*charging*.",
      "form": "tap"
    },
    {
      "id": "phone-apps.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the unnatural phrase.",
      "text": "Sorry, [the net is not coming] here.",
      "explanation": "*There's no signal*.",
      "form": "tap"
    },
    {
      "id": "phone-apps.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the unnatural phrase.",
      "text": "I can't call you because [my balance is over].",
      "explanation": "*I've run out of balance*.",
      "form": "tap"
    },
    {
      "id": "phone-apps.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap what you should never share.",
      "text": "I shared my Wi-Fi password, my email and [my OTP].",
      "explanation": "Never share an OTP.",
      "form": "tap"
    },
    {
      "id": "phone-apps.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the payment problem.",
      "text": "The money was debited, but [the payment failed].",
      "explanation": "*the payment failed*.",
      "form": "tap"
    },
    {
      "id": "phone-apps.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word for adding money to a plan.",
      "text": "I need to [top up] my phone.",
      "explanation": "*top up*.",
      "form": "tap"
    },
    {
      "id": "phone-apps.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Natural or not?",
      "columns": [
        "natural",
        "not natural"
      ],
      "rows": [
        {
          "label": "My battery is low.",
          "answer": [
            0
          ]
        },
        {
          "label": "My phone is in charging.",
          "answer": [
            1
          ]
        },
        {
          "label": "There's no signal.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Phone phrases.",
      "form": "table"
    },
    {
      "id": "phone-apps.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Phone, app or payment?",
      "columns": [
        "phone",
        "app",
        "payment"
      ],
      "rows": [
        {
          "label": "charge",
          "answer": [
            0
          ]
        },
        {
          "label": "log in",
          "answer": [
            1
          ]
        },
        {
          "label": "scan the QR code",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Words.",
      "form": "table"
    },
    {
      "id": "phone-apps.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Safe or unsafe?",
      "columns": [
        "safe",
        "unsafe"
      ],
      "rows": [
        {
          "label": "typing your own OTP into the app",
          "answer": [
            0
          ]
        },
        {
          "label": "reading your OTP to a caller",
          "answer": [
            1
          ]
        },
        {
          "label": "asking the café for the Wi-Fi password",
          "answer": [
            0
          ]
        },
        {
          "label": "sending your UPI PIN to a seller",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Never share OTPs or PINs.",
      "form": "table"
    },
    {
      "id": "phone-apps.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the two words that mean the same as recharge.",
      "fields": [
        {
          "answers": [
            "top up",
            "top-up"
          ],
          "format": "text"
        }
      ],
      "explanation": "*top up*.",
      "form": "fix"
    },
    {
      "id": "phone-apps.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "What's the Wi-Fi password?"
      ],
      "explanation": "A useful question.",
      "form": "fix"
    },
    {
      "id": "phone-apps.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it natural and type it: *The net is not coming.*",
      "fields": [
        {
          "answers": [
            "The internet isn't working.",
            "The internet is not working.",
            "There's no signal.",
            "There is no signal."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Natural.",
      "form": "fix"
    },
    {
      "id": "phone-apps.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *My phone is in charging.*",
      "fields": [
        {
          "answers": [
            "My phone is charging."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No *in*.",
      "form": "fix"
    },
    {
      "id": "phone-apps.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "The money was debited, but the payment failed."
      ],
      "explanation": "A payment problem.",
      "form": "fix"
    },
    {
      "id": "phone-apps.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it natural and type it: *My balance is over, so I can't call.*",
      "fields": [
        {
          "answers": [
            "I've run out of balance, so I can't call.",
            "I have run out of balance, so I can't call.",
            "I've run out of credit, so I can't call.",
            "I need to recharge, so I can't call."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*I've run out of balance*.",
      "form": "fix"
    },
    {
      "id": "phone-apps.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two ways to say your phone has no battery. [2]",
      "modelAnswer": "My battery is low, or my phone is dead.\nCan I charge my phone here?",
      "form": "short"
    },
    {
      "id": "phone-apps.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What do recharge and signal mean? [2]",
      "modelAnswer": "Recharge means add money or data to your phone plan.\nSignal is the connection to the phone network.",
      "form": "short"
    },
    {
      "id": "phone-apps.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What is an OTP, and what is the rule about it? [3]",
      "modelAnswer": "An OTP is a one-time password sent to your phone.\nOnly you should type it into the app or website.\nNever read it out or send it to anyone.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

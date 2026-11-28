import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 28 (Formal: running a life). Talking to a bank: lost cards, wrong debits, KYC.

export const bankTalk: Topic = {
  id: "bank-talk",
  ...usageLesson("bank-talk", {
    title: "At the bank: lost cards, wrong debits and KYC",
    summary: "The English for sorting out bank problems at the branch or on the helpline: blocking a lost card (I'd like to block my debit card, please), reporting a transaction you don't recognise (There's a debit of ₹4,999 on 12 March that I didn't make), updating KYC and details, asking for a statement, a complaint or reference number and a time frame, and the safety rule that real banks never ask for your PIN, OTP or password, with slips like My card is lost, block it fast and I want my money back now.",
    workshop: "Listen to a helpline call, pick the right phrases, then decide what to share and what never to share.",
    notes: [
      {
        heading: "Say what you need, first",
        text: "Start with the request, then the details:\n- **I'd like to block my debit card, please. I think it was stolen this morning.**\n- **I'm calling about a transaction I don't recognise.**\n- **I'd like to update my mobile number on my account.**\n- **Could I have a statement for the last six months, please?**",
      },
      {
        heading: "Give exact details",
        text: "Banks need facts: **the date, the amount, where it happened** and **when you noticed**.\n- *There's a debit of **₹4,999** on **12 March** from an online shop I've never used. I noticed it this morning.*\nSay amounts clearly: *four thousand, nine hundred and ninety-nine rupees*. Have your account number or the last four digits of your card ready.",
      },
      {
        heading: "Get a number and a time",
        text: "Before you end any call or leave the counter:\n- **Could I have a complaint or reference number, please?**\n- **How long will it take? / When should I hear back?**\n- **What should I do if I don't hear by then?**\nWrite the number, the date and the name of the person you spoke to.",
      },
      {
        heading: "Never share these",
        tone: "mistake",
        text: "A real bank will **never** ask for your **PIN, OTP, CVV or password**, on the phone, by message or by email. If someone asks, it's a fraud: **I won't share that. I'll call the bank myself.** Then call the number on the back of your card or on the bank's official website, not a number from a message.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *My card is lost, block it fast* → **I've lost my card. Could you block it, please?**\n- *I want my money back now* → **I'd like this amount reversed, please.**\n- *Some money is cut from my account* → **There's a debit I don't recognise.**\n- *Do the needful* → say exactly what you need\n- Ending the call without a reference number",
      },
    ],
    sheet: {
      definitions: [
        { term: "debit", meaning: "Money taken out of your account." },
        { term: "block a card", meaning: "Stop a card so nobody can use it." },
        { term: "KYC", meaning: "Know Your Customer: the ID and address details a bank must keep up to date." },
        { term: "reference number", meaning: "The number for your complaint or request, so you can follow it up." },
      ],
      points: ["Request first, then details: date, amount, where.", "Always get a reference number and a time frame.", "Never share PIN, OTP, CVV or password."],
      mistakes: ["*some money is cut*", "*do the needful*", "no reference number"],
      tip: "Write down the number, the date and the name.",
    },
    listen: {
      title: "A call to the bank helpline",
      intro: "Play the call. Listen for what Rahul asks for, the details he gives and what he gets at the end.",
      rate: 0.88,
      lines: [
        "Agent: Good morning, Lakeside Bank. How can I help you?",
        "Rahul: Good morning. I'd like to block my debit card, please. I think it was stolen on the train this morning.",
        "Agent: I'm sorry to hear that. Could you confirm the last four digits of the card?",
        "Rahul: Yes, it's two, eight, one, six.",
        "Agent: Thank you. The card is now blocked. Have you noticed any transactions you don't recognise?",
        "Rahul: Yes, there's a debit of one thousand, two hundred rupees at ten fifteen today. I didn't make it.",
        "Agent: I'll raise a dispute for that. Your reference number is D, four, four, seven, zero, nine. You'll hear from us within seven working days.",
        "Rahul: Thank you. And how do I get a new card?",
        "Agent: A new card will be posted to your registered address within ten days.",
      ],
    },
    choose: [
      { name: "first", question: "What did Rahul ask for first?", right: ["to block his debit card", "Yes: request first."], wrong: [["a new account", "No."], ["a statement", "No."], ["a loan", "No."]] },
      { name: "amount", question: "How much was the debit he didn't make?", right: ["₹1,200", "Yes: *one thousand, two hundred rupees*."], wrong: [["₹2,816", "That was the card number."], ["₹10,150", "That was the time: ten fifteen."], ["₹447", "That was in the reference number."]] },
      { name: "otp", question: "A caller says they're from your bank and asks for the OTP just sent to you. What do you say?", right: ["I won't share that. I'll call the bank myself.", "Yes: banks never ask for an OTP."], wrong: [["Sure, it's 4512.", "Never."], ["Only the first three digits.", "Never any of it."], ["Call me back later and I'll tell you.", "Never share it."]] },
    ],
    fixes: [
      { name: "cut", question: "Make it clear and formal, and type it: *Some money is cut from my account.* (use *debit* and *recognise*)", answers: ["There's a debit I don't recognise.", "There is a debit I don't recognise.", "There's a debit I don't recognise on my account.", "There is a debit on my account that I don't recognise.", "There's a debit on my account that I don't recognise."], why: "*a debit I don't recognise*." },
      { name: "block", question: "Make it polite and type it: *My card is lost, block it fast.*", answers: ["I've lost my card. Could you block it, please?", "I have lost my card. Could you block it, please?", "I've lost my card. Could you block it please?", "I've lost my card. Could you please block it?"], why: "Polite and clear." },
    ],
    teach: {
      prompt: "Teach it: how do you sort out a problem with your bank?",
      model: "Start with what you need, like I'd like to block my debit card, please, or I'm calling about a transaction I don't recognise. Then give exact details: the date, the amount, where it happened and when you noticed. Before you finish, ask for a reference number and how long it will take, and write them down with the date and the name of the person. Never share your PIN, OTP, CVV or password with anyone, even someone who says they're from the bank.",
    },
    exam: {
      sort: { question: "Fine to tell the bank, or never share?", columns: ["fine to tell", "never share"], rows: [["the last four digits of your card", 0], ["your OTP", 1], ["the date of the debit", 0], ["your PIN", 1]], why: "Banks never ask for PIN, OTP, CVV or password." },
      tap: { question: "Tap the vague request.", text: "I'm calling about my account. [Please do the needful.]", why: "Say exactly what you need." },
      fix: { question: "Type the missing word: *Could I have a ___ number, please?* (the number for following up a complaint)", answers: ["reference", "complaint"], why: "*a reference number*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "bank-talk.p-first",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What should you say first on a call to the bank?",
      "options": [
        {
          "text": "what you need: *I'd like to block my debit card, please.*",
          "correct": true,
          "feedback": "Yes: request first."
        },
        {
          "text": "your PIN",
          "feedback": "Never."
        },
        {
          "text": "your whole life story",
          "feedback": "Too much."
        },
        {
          "text": "that you're angry",
          "feedback": "Facts first."
        }
      ]
    },
    {
      "id": "bank-talk.p-debit",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*Debit* means:",
      "options": [
        {
          "text": "money paid in",
          "feedback": "That's a credit."
        },
        {
          "text": "money taken out of your account",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a bank card's PIN",
          "feedback": "No."
        },
        {
          "text": "a loan",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "bank-talk.p-never",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which should you never tell anyone, even someone who says they're from your bank?",
      "options": [
        {
          "text": "your name",
          "feedback": "Fine to tell."
        },
        {
          "text": "which branch you use",
          "feedback": "Fine to tell."
        },
        {
          "text": "the date of a wrong debit",
          "feedback": "Fine to tell."
        },
        {
          "text": "your OTP",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "bank-talk.p-details",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which explanation gives the bank what it needs?",
      "options": [
        {
          "text": "Your bank is useless.",
          "feedback": "No facts."
        },
        {
          "text": "Some money went somewhere.",
          "feedback": "Vague."
        },
        {
          "text": "There's a debit of ₹4,999 on 12 March from a shop I've never used. I noticed it this morning.",
          "correct": true,
          "feedback": "Yes: amount, date, where, when noticed."
        },
        {
          "text": "My account has a problem, do the needful.",
          "feedback": "Vague."
        }
      ]
    },
    {
      "id": "bank-talk.p-number",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Before you end the call, what should you ask for?",
      "options": [
        {
          "text": "a reference number and how long it will take",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "nothing",
          "feedback": "Get a number."
        },
        {
          "text": "the agent's home address",
          "feedback": "No."
        },
        {
          "text": "a new account",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "bank-talk.p-kyc",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*KYC* is:",
      "options": [
        {
          "text": "a kind of loan",
          "feedback": "No."
        },
        {
          "text": "a bank holiday",
          "feedback": "No."
        },
        {
          "text": "a card number",
          "feedback": "No."
        },
        {
          "text": "the ID and address details a bank must keep up to date",
          "correct": true,
          "feedback": "Yes: Know Your Customer."
        }
      ]
    },
    {
      "id": "bank-talk.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the thing you must never share.",
      "text": "I gave the bank my name, the last four digits of my card and [my PIN].",
      "explanation": "Never share your PIN.",
      "form": "tap"
    },
    {
      "id": "bank-talk.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the vague request.",
      "text": "I'm calling about my account. [Please do the needful.]",
      "explanation": "Say what you need.",
      "form": "tap"
    },
    {
      "id": "bank-talk.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the translated phrase.",
      "text": "[Some money is cut from my account] since yesterday.",
      "explanation": "*There's a debit I don't recognise.*",
      "form": "tap"
    },
    {
      "id": "bank-talk.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the detail the bank needs most.",
      "text": "I was shopping, I was tired, and [the debit was ₹1,200 at 10:15 am].",
      "explanation": "Amount and time.",
      "form": "tap"
    },
    {
      "id": "bank-talk.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the step to take after a suspicious call.",
      "text": "I didn't share the OTP, and [I called the number on the back of my card].",
      "explanation": "Call the bank yourself.",
      "form": "tap"
    },
    {
      "id": "bank-talk.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the impolite request.",
      "text": "I've lost my card. [Block it fast.]",
      "explanation": "*Could you block it, please?*",
      "form": "tap"
    },
    {
      "id": "bank-talk.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Fine to tell the bank, or never share?",
      "columns": [
        "fine to tell",
        "never share"
      ],
      "rows": [
        {
          "label": "the amount of the debit",
          "answer": [
            0
          ]
        },
        {
          "label": "your password",
          "answer": [
            1
          ]
        },
        {
          "label": "the date you noticed",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Never share PIN, OTP, CVV or password.",
      "form": "table"
    },
    {
      "id": "bank-talk.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Request, detail, or follow-up?",
      "columns": [
        "request",
        "detail",
        "follow-up"
      ],
      "rows": [
        {
          "label": "I'd like to block my card, please.",
          "answer": [
            0
          ]
        },
        {
          "label": "The debit was on 12 March.",
          "answer": [
            1
          ]
        },
        {
          "label": "Could I have a reference number?",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Request first, then details, then a number.",
      "form": "table"
    },
    {
      "id": "bank-talk.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Real bank, or probably fraud?",
      "columns": [
        "real bank",
        "probably fraud"
      ],
      "rows": [
        {
          "label": "a call asking for your OTP to *stop a debit*",
          "answer": [
            1
          ]
        },
        {
          "label": "a call you made to the number on your card",
          "answer": [
            0
          ]
        },
        {
          "label": "a message with a link to *update KYC now*",
          "answer": [
            1
          ]
        },
        {
          "label": "a letter at your registered address asking you to visit the branch",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Banks never ask for OTP, PIN or password.",
      "form": "table"
    },
    {
      "id": "bank-talk.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word: money taken out of your account.",
      "fields": [
        {
          "answers": [
            "debit"
          ],
          "format": "text"
        }
      ],
      "explanation": "*debit*.",
      "form": "fix"
    },
    {
      "id": "bank-talk.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I'd like to block my debit card, please."
      ],
      "explanation": "Request first.",
      "form": "fix"
    },
    {
      "id": "bank-talk.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it clear and formal, and type it: *Some money is cut from my account.* (use *debit* and *recognise*)",
      "fields": [
        {
          "answers": [
            "There's a debit I don't recognise.",
            "There is a debit I don't recognise.",
            "There's a debit on my account that I don't recognise.",
            "There is a debit on my account that I don't recognise."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*a debit I don't recognise*.",
      "form": "fix"
    },
    {
      "id": "bank-talk.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it polite and type it: *My card is lost, block it fast.*",
      "fields": [
        {
          "answers": [
            "I've lost my card. Could you block it, please?",
            "I have lost my card. Could you block it, please?",
            "I've lost my card. Could you please block it?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Polite and clear.",
      "form": "fix"
    },
    {
      "id": "bank-talk.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Could I have a reference number, please?"
      ],
      "explanation": "Before you end the call.",
      "form": "fix"
    },
    {
      "id": "bank-talk.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it polite and type it: *I want my money back now.* (use *I'd like* and *reversed*)",
      "fields": [
        {
          "answers": [
            "I'd like this amount reversed, please.",
            "I would like this amount reversed, please.",
            "I'd like the amount reversed, please.",
            "I'd like this debit reversed, please."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*I'd like this amount reversed, please.*",
      "form": "fix"
    },
    {
      "id": "bank-talk.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Name four things a bank will never ask you for. [2]",
      "modelAnswer": "Your PIN and your OTP.\nYour CVV and your password.",
      "form": "short"
    },
    {
      "id": "bank-talk.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What details should you give about a debit you don't recognise? [2]",
      "modelAnswer": "The amount, the date and where it happened.\nWhen you noticed it.",
      "form": "short"
    },
    {
      "id": "bank-talk.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What should you do before ending a call about a bank problem? [3]",
      "modelAnswer": "Ask for a reference number.\nAsk how long it will take and what to do if you don't hear.\nWrite down the number, the date and the person's name.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

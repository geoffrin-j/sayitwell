import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 43 (Work pack: shops and retail). Returns, exchanges and faulty items.

export const returnsExchanges: Topic = {
  id: "returns-exchanges",
  ...usageLesson("returns-exchanges", {
    title: "Returns, exchanges and faulty items",
    summary: "Handling a customer who brings something back, in a shop or by email: knowing the return policy and explaining it simply (within 14 days, with the receipt), the questions to ask (Do you have the receipt? What's the problem with it? Would you like an exchange or a refund?), how long a refund takes, faulty items under warranty (repair or replace), saying no politely with what you can offer, bringing in a manager, and replying to a customer's email about a faulty product, with slips like No receipt, no return, You must have broken it, Refund is not possible (alone) and Return back. The lesson teaches the English only: always follow your shop's policy.",
    workshop: "Choose the best replies about returns, then answer a customer's email about a faulty mixer grinder.",
    notes: [
      {
        heading: "Know the policy, say it simply",
        text: "- **You can return or exchange items within 14 days, with the receipt.**\n- **Sale items can be exchanged, but not refunded.**\nTell customers when they buy, not only when they come back. Always follow your own shop's policy.",
      },
      {
        heading: "A customer brings something back",
        text: "- **Of course. Do you have the receipt?**\n- **What's the problem with it?** (listen; don't argue)\n- **Would you like an exchange or a refund?**\n- **The refund will go back to your card within five to seven working days.**",
      },
      {
        heading: "Faulty items and the warranty",
        text: "- **I'm sorry it stopped working.**\n- **It's under warranty, so we can repair it or replace it.**\n- Be honest about time: **A repair usually takes about a week. We'll call you when it's ready.**\nNever suggest the customer broke it. If you're not sure what's covered, check with your manager.",
      },
      {
        heading: "Saying no, politely",
        text: "Say what you **can** do:\n- **I'm afraid we can't refund it without a receipt, but we can offer an exchange.**\n- **I'm afraid it's been more than 14 days. Let me ask my manager if there's anything we can do.**\nNot *No receipt, no return* or *Not our problem.*",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *No receipt, no return* → **I'm afraid…, but we can…**\n- *You must have broken it* → never accuse; **What's the problem with it?**\n- *Refund is not possible* (alone) → add what is possible\n- *Return back* → **return**\n- *I will give exchange* → **We can exchange it.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "exchange", meaning: "Swap an item for another one." },
        { term: "warranty", meaning: "A promise to repair or replace a faulty product for a set time." },
        { term: "faulty", meaning: "Not working properly." },
      ],
      points: ["Explain the policy simply, and follow it.", "Receipt? Problem? Exchange or refund?", "No? Say what you can do, or ask a manager."],
      mistakes: ["No receipt, no return.", "You must have broken it.", "Return back."],
      tip: "Listen to the problem before you mention the rules.",
    },
    choose: [
      { name: "first", question: "A customer brings back a shirt. Best first line?", right: ["Of course. Do you have the receipt?", "Yes: helpful and calm."], wrong: [["Why are you returning it?", "Sounds suspicious."], ["No returns.", "Check the policy."], ["You must have worn it.", "Never accuse."]] },
      { name: "faulty", question: "A kettle bought last month has stopped working. It's under warranty. Best reply?", right: ["I'm sorry it stopped working. It's under warranty, so we can repair it or replace it.", "Yes."], wrong: [["You must have dropped it.", "Never accuse."], ["Not our problem.", "Rude."], ["Buy a new one.", "Unhelpful."]] },
      { name: "noreceipt", question: "No receipt, and your policy needs one for a refund. Best reply?", right: ["I'm afraid we can't refund it without a receipt, but we can offer an exchange.", "Yes: no, plus an option."], wrong: [["No receipt, no return.", "Blunt."], ["Then go.", "Rude."], ["Refund is not possible.", "Add what is possible."]] },
    ],
    write: {
      task: "Reply to this customer email (80–130 words). **Ms Rekha Iyer** bought a mixer grinder on **2 March**; it stopped working after a week, and she asks for a refund. Your shop's policy: a faulty item within **30 days** can be **replaced or fully refunded**. She should bring it with the **receipt** to the store, or you can **collect it** from her home. Refunds go back to the original payment method within **five to seven working days**.",
      target: [80, 130],
      work: true,
      frame: [
        { label: "Thanks and sorry", hint: "*Thank you for your email, and I'm sorry…*" },
        { label: "Her options", hint: "*As it's within 30 days, you can choose…*" },
        { label: "What to do next", hint: "*Please bring… or reply and we can collect it…*" },
        { label: "How long, and close", hint: "*A refund goes back to… within…*" },
      ],
      parts: [
        { label: "An apology", pattern: /\b(?:sorry|apologise)\b/i, missing: "Say you're sorry it stopped working." },
        { label: "Replacement or refund", pattern: /\breplace/i, missing: "Offer both options: a replacement or a full refund." },
        { label: "The receipt", pattern: /\b(?:receipt|bill|invoice)\b/i, missing: "Ask her to bring the receipt." },
        { label: "How long a refund takes", pattern: /\bworking days\b/i, missing: "Say how long a refund takes: five to seven working days." },
      ],
      checklist: ["Thanks and an apology.", "Both options, from the policy.", "What to bring, or the collection option.", "How long the refund takes.", "No blame, and a polite close."],
      model: [
        "Dear Ms Iyer,",
        "Thank you for your email, and I'm sorry your mixer grinder stopped working after only a week.",
        "As it's within 30 days of purchase, you can choose either a replacement or a full refund.",
        "Please bring the mixer grinder and your receipt to our store at any time between 10 am and 9 pm. If that's difficult, just reply to this email and we'll arrange to collect it from your home.",
        "A refund goes back to your original payment method within five to seven working days.",
        "Kind regards,\nRahul Pillai\nCustomer Care, Brightway Stores",
      ],
    },
    teach: {
      prompt: "Teach it: how do you handle returns and faulty items?",
      model: "Know your shop's return policy and explain it simply, like within 14 days with the receipt. When a customer brings something back, ask for the receipt, listen to the problem and ask whether they'd like an exchange or a refund, then say how long a refund takes. If something is faulty and under warranty, say sorry and offer a repair or replacement, and never suggest they broke it. If you have to say no, say what you can do instead, or ask your manager.",
    },
    exam: {
      sort: { question: "Good returns English or not?", columns: ["good", "not good"], rows: [["Do you have the receipt?", 0], ["You must have broken it.", 1], ["We can exchange it.", 0], ["No receipt, no return.", 1]], why: "Calm and helpful." },
      tap: { question: "Tap the accusation.", text: "Customer: The zip broke after two days. Assistant: [You must have pulled it too hard.]", why: "*I'm sorry about that. We can exchange it.*" },
      fix: { question: "Make it helpful and type it: *Refund is not possible.* (start *I'm afraid we can't refund it, but*)", answers: ["I'm afraid we can't refund it, but we can offer an exchange.", "I'm afraid we can't refund it, but we can exchange it.", "I'm afraid we can't refund it, but we can offer you an exchange."], why: "No, plus an option." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "returns-exchanges.p-first",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A customer brings something back. First question?",
      "options": [
        {
          "text": "Do you have the receipt?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Why did you buy it?",
          "feedback": "Odd."
        },
        {
          "text": "Did you break it?",
          "feedback": "Accusing."
        },
        {
          "text": "No returns.",
          "feedback": "Check the policy."
        }
      ]
    },
    {
      "id": "returns-exchanges.p-choice",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "After checking the receipt, ask:",
      "options": [
        {
          "text": "Would you like an exchange or a refund?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Are you sure?",
          "feedback": "Not helpful."
        },
        {
          "text": "Do you want nothing?",
          "feedback": "No."
        },
        {
          "text": "Go to another shop.",
          "feedback": "Rude."
        }
      ]
    },
    {
      "id": "returns-exchanges.p-warranty",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A *warranty* is:",
      "options": [
        {
          "text": "a return policy for any reason",
          "feedback": "Not quite."
        },
        {
          "text": "a discount",
          "feedback": "No."
        },
        {
          "text": "a promise to repair or replace a faulty product for a time",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a receipt",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "returns-exchanges.p-faulty",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A faulty item under warranty. You offer:",
      "options": [
        {
          "text": "a new one at full price",
          "feedback": "Covered."
        },
        {
          "text": "a repair or a replacement",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "nothing",
          "feedback": "It's covered."
        },
        {
          "text": "blame",
          "feedback": "Never."
        }
      ]
    },
    {
      "id": "returns-exchanges.p-time",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "How long a refund takes should be said:",
      "options": [
        {
          "text": "clearly, like five to seven working days",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "never",
          "feedback": "Say it."
        },
        {
          "text": "only if asked twice",
          "feedback": "Say it."
        },
        {
          "text": "vaguely: *some days*",
          "feedback": "Be exact."
        }
      ]
    },
    {
      "id": "returns-exchanges.p-faulty-word",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*Faulty* means:",
      "options": [
        {
          "text": "expensive",
          "feedback": "No."
        },
        {
          "text": "not working properly",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "new",
          "feedback": "No."
        },
        {
          "text": "on sale",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "returns-exchanges.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the first question.",
      "text": "[Do you have the receipt?] What's the problem with it?",
      "explanation": "First.",
      "form": "tap"
    },
    {
      "id": "returns-exchanges.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the choice.",
      "text": "[Would you like an exchange or a refund?]",
      "explanation": "Choice.",
      "form": "tap"
    },
    {
      "id": "returns-exchanges.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the accusation.",
      "text": "Customer: It broke. Assistant: [You must have dropped it.]",
      "explanation": "Never accuse.",
      "form": "tap"
    },
    {
      "id": "returns-exchanges.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the option after the no.",
      "text": "I'm afraid we can't refund it, [but we can offer an exchange].",
      "explanation": "Option.",
      "form": "tap"
    },
    {
      "id": "returns-exchanges.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the blunt rule.",
      "text": "Customer: I've lost the receipt. Assistant: [No receipt, no return.]",
      "explanation": "*I'm afraid…, but…*",
      "form": "tap"
    },
    {
      "id": "returns-exchanges.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the time.",
      "text": "The refund will go back to your card [within five to seven working days].",
      "explanation": "Time.",
      "form": "tap"
    },
    {
      "id": "returns-exchanges.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Good returns English or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "Do you have the receipt?",
          "answer": [
            0
          ]
        },
        {
          "label": "You must have broken it.",
          "answer": [
            1
          ]
        },
        {
          "label": "We can exchange it.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Calm.",
      "form": "table"
    },
    {
      "id": "returns-exchanges.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Exchange, refund or repair?",
      "columns": [
        "exchange",
        "refund",
        "repair"
      ],
      "rows": [
        {
          "label": "a different size",
          "answer": [
            0
          ]
        },
        {
          "label": "money back",
          "answer": [
            1
          ]
        },
        {
          "label": "fixed and returned",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Options.",
      "form": "table"
    },
    {
      "id": "returns-exchanges.p-sort-d",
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
          "label": "explaining the policy simply",
          "answer": [
            0
          ]
        },
        {
          "label": "No receipt, no return.",
          "answer": [
            1
          ]
        },
        {
          "label": "asking a manager",
          "answer": [
            0
          ]
        },
        {
          "label": "Return back.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "returns-exchanges.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word: swap an item for another one.",
      "fields": [
        {
          "answers": [
            "exchange"
          ],
          "format": "text"
        }
      ],
      "explanation": "*exchange*.",
      "form": "fix"
    },
    {
      "id": "returns-exchanges.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Do you have the receipt?"
      ],
      "explanation": "First.",
      "form": "fix"
    },
    {
      "id": "returns-exchanges.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *I want to return back this.* (start *I'd like to return*)",
      "fields": [
        {
          "answers": [
            "I'd like to return this.",
            "I'd like to return this, please."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*return*, not *return back*.",
      "form": "fix"
    },
    {
      "id": "returns-exchanges.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it helpful and type it: *No receipt, no return.* (start *I'm afraid*)",
      "fields": [
        {
          "answers": [
            "I'm afraid we can't refund it without a receipt, but we can offer an exchange.",
            "I'm afraid we can't refund it without a receipt.",
            "I'm afraid we can't refund it without a receipt, but we can exchange it."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Helpful.",
      "form": "fix"
    },
    {
      "id": "returns-exchanges.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "We can exchange it for you."
      ],
      "explanation": "Option.",
      "form": "fix"
    },
    {
      "id": "returns-exchanges.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Offer the warranty and type it: (start *It's under warranty, so*)",
      "fields": [
        {
          "answers": [
            "It's under warranty, so we can repair it or replace it.",
            "It's under warranty, so we can repair or replace it.",
            "It's under warranty, so we can replace it."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Warranty.",
      "form": "fix"
    },
    {
      "id": "returns-exchanges.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What should you ask when a customer returns something? [2]",
      "modelAnswer": "Whether they have the receipt and what the problem is.\nWhether they'd like an exchange or a refund.",
      "form": "short"
    },
    {
      "id": "returns-exchanges.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How do you say no to a return politely? [2]",
      "modelAnswer": "Say I'm afraid we can't, with the reason.\nSay what you can do, or ask your manager.",
      "form": "short"
    },
    {
      "id": "returns-exchanges.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "How should you reply to an email about a faulty item? [3]",
      "modelAnswer": "Thank the customer and say you're sorry it's faulty.\nGive the options your policy allows, like a replacement.\nSay what to bring and how long a refund takes.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

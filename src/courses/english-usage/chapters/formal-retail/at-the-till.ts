import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 43 (Work pack: shops and retail). Payments at the till.

export const atTheTill: Topic = {
  id: "at-the-till",
  ...usageLesson("at-the-till", {
    title: "At the till: payments, change and receipts",
    summary: "The English of the cash counter in a shop, a supermarket or a pharmacy: giving the total (That's ₹1,240, please), asking how the customer will pay (cash, card or UPI), bags and loyalty cards, counting change back, having no change, a payment that hasn't gone through (said quietly and politely, never Card declined! No balance?), a UPI payment that shows pending, explaining offers (buy one, get one free; 20% off this week) and the receipt, with slips like Change is not there, Give exact amount, Card is not working, give another and throwing change on the counter.",
    workshop: "Choose the best till lines, then deal with a payment that hasn't gone through, with the coach.",
    notes: [
      {
        heading: "The total, and how they'll pay",
        text: "- **That's ₹1,240, please.**\n- **How would you like to pay: cash, card or UPI?**\n- **Would you like a bag?**\n- **Do you have a loyalty card?** (a card that collects points for discounts)",
      },
      {
        heading: "Cash and change",
        text: "- **Out of ₹2,000? Here's your change: ₹760.** Count it back into their hand, not onto the counter.\n- No change: **I'm sorry, I don't have change for ₹2,000. Do you have anything smaller, or would you like to pay by UPI?**\nNot *Change is not there, give exact amount.*",
      },
      {
        heading: "When a payment doesn't go through",
        text: "Say it **quietly and politely**; other customers are listening:\n- **I'm sorry, the payment hasn't gone through. Would you like to try again, or pay another way?**\n- It sometimes happens with the network, so don't suggest it's the customer's fault.\n- UPI showing *pending*: **Let's wait a minute before you pay again, so you aren't charged twice.**\nNever *Card declined! No balance?*",
      },
      {
        heading: "Offers and the receipt",
        text: "- **This one is buy one, get one free.**\n- **There's 20% off this week, so it's ₹800 instead of ₹1,000.**\n- **Here's your receipt. Please keep it in case you need to return anything.**\n- **Thank you. Have a good day!**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Change is not there* → **I'm sorry, I don't have change for…**\n- *Give exact amount* → **Do you have anything smaller?**\n- *Card is not working, give another* → **The payment hasn't gone through. Would you like to try again, or pay another way?**\n- *No balance?* (never comment on someone's money)\n- Throwing change on the counter, or not counting it back",
      },
    ],
    sheet: {
      definitions: [
        { term: "loyalty card", meaning: "A shop card that collects points for discounts." },
        { term: "go through", meaning: "Be accepted: *The payment didn't go through.*" },
        { term: "change", meaning: "Money you give back when someone pays too much." },
      ],
      points: ["The total, then cash, card or UPI?", "Count the change back into their hand.", "A failed payment: quietly, politely, with options."],
      mistakes: ["Change is not there.", "Give exact amount.", "No balance?"],
      tip: "A failed payment is often the network: never blame the customer.",
    },
    choose: [
      { name: "pay", question: "Best way to ask how a customer will pay?", right: ["How would you like to pay: cash, card or UPI?", "Yes."], wrong: [["Cash or what?", "Rough."], ["Pay.", "Rude."], ["Only cash, no?", "Unclear."]] },
      { name: "nochange", question: "A customer gives you ₹2,000 for a ₹240 item, and you have no change. Best reply?", right: ["I'm sorry, I don't have change for ₹2,000. Do you have anything smaller, or would you like to pay by UPI?", "Yes: sorry and options."], wrong: [["Change is not there.", "No options."], ["Give exact amount.", "Rough."], ["Go and get change.", "Rude."]] },
      { name: "pending", question: "A UPI payment shows *pending*. The customer wants to pay again. What do you say?", right: ["Let's wait a minute before you pay again, so you aren't charged twice.", "Yes."], wrong: [["Pay again quickly.", "They might pay twice."], ["Your phone is the problem.", "Blaming."], ["Cancel everything.", "Wait first."]] },
    ],
    talk: {
      task: "You're at the till. A customer's card payment for ₹2,340 hasn't gone through. Listen, then answer politely and quietly: say what's happened, offer to try again or another way to pay, and mention the receipt.",
      seconds: [20, 50],
      ask: [
        "Customer: Is something wrong? It's taking a long time.",
      ],
      cues: [
        { label: "What happened", hint: "*I'm sorry, the payment hasn't gone through…*" },
        { label: "No blame", hint: "*It sometimes happens with the network.*" },
        { label: "Options", hint: "*Would you like to try again, or pay by UPI or cash?*" },
        { label: "The receipt", hint: "*Once it's done, I'll give you your receipt.*" },
      ],
      parts: [
        { label: "Saying what happened", pattern: /\b(?:hasn't gone through|didn't go through|has not gone through|hasn't been accepted)\b/i, missing: "Say what happened politely: *the payment hasn't gone through*." },
        { label: "Options", pattern: /\b(?:try (?:it |the card )?again|another way|UPI|cash)\b/i, missing: "Offer options: try again, or pay by UPI or cash." },
        { label: "The receipt", pattern: /\breceipt\b/i, missing: "Mention the receipt." },
      ],
      checklist: ["I spoke quietly and politely.", "I didn't blame the customer.", "I offered to try again or another way to pay.", "I mentioned the receipt."],
      model: [
        "I'm sorry, the payment hasn't gone through this time. It sometimes happens with the network.",
        "Would you like to try the card again, or would you prefer to pay by UPI or cash?",
        "Once it's done, I'll give you your receipt. Please keep it in case you need to return anything.",
      ],
    },
    teach: {
      prompt: "Teach it: how do you take payments politely at the till?",
      model: "Give the total clearly and ask how they'd like to pay: cash, card or UPI. Count change back into the customer's hand. If you don't have change, say sorry and ask if they have anything smaller or would like to pay by UPI. If a payment doesn't go through, say so quietly and politely, don't blame them, and offer to try again or another way to pay. If UPI shows pending, wait before paying again. Explain any offer clearly and give the receipt.",
    },
    exam: {
      sort: { question: "Good till English or not?", columns: ["good", "not good"], rows: [["How would you like to pay?", 0], ["Change is not there.", 1], ["Here's your change: ₹760.", 0], ["Card declined! No balance?", 1]], why: "Clear and polite." },
      tap: { question: "Tap the line that embarrasses the customer.", text: "Cashier: [No balance in your card?] Please try another.", why: "*The payment hasn't gone through. Would you like to try again?*" },
      fix: { question: "Make it polite and type it: *Change is not there.* (start *I'm sorry, I don't have change*)", answers: ["I'm sorry, I don't have change.", "I'm sorry, I don't have change for ₹2,000.", "I'm sorry, I don't have change for that.", "I'm sorry, I don't have change for 2,000."], why: "Polite." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "at-the-till.p-pay",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best way to ask how someone will pay?",
      "options": [
        {
          "text": "Cash or what?",
          "feedback": "Rough."
        },
        {
          "text": "Only cash?",
          "feedback": "Unclear."
        },
        {
          "text": "How would you like to pay: cash, card or UPI?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Pay.",
          "feedback": "Rude."
        }
      ]
    },
    {
      "id": "at-the-till.p-change",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best way to give change?",
      "options": [
        {
          "text": "Keep it.",
          "feedback": "No."
        },
        {
          "text": "Count it back into their hand.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Throw it on the counter.",
          "feedback": "Rude."
        },
        {
          "text": "Say nothing.",
          "feedback": "Count it."
        }
      ]
    },
    {
      "id": "at-the-till.p-nochange",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "You have no change for ₹2,000. You say:",
      "options": [
        {
          "text": "Change is not there.",
          "feedback": "No option."
        },
        {
          "text": "Give exact amount.",
          "feedback": "Rough."
        },
        {
          "text": "I'm sorry, I don't have change. Do you have anything smaller?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Go away.",
          "feedback": "Rude."
        }
      ]
    },
    {
      "id": "at-the-till.p-failed",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A card payment fails. Best reply?",
      "options": [
        {
          "text": "Give another card fast.",
          "feedback": "Rough."
        },
        {
          "text": "I'm sorry, the payment hasn't gone through. Would you like to try again?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Card declined! No balance?",
          "feedback": "Embarrassing."
        },
        {
          "text": "Your card is bad.",
          "feedback": "Blaming."
        }
      ]
    },
    {
      "id": "at-the-till.p-pending",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "UPI shows *pending*. You say:",
      "options": [
        {
          "text": "Your bank is useless.",
          "feedback": "Rude."
        },
        {
          "text": "Pay again now.",
          "feedback": "Charged twice?"
        },
        {
          "text": "Let's wait a minute before you pay again.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It failed, pay cash.",
          "feedback": "Wait first."
        }
      ]
    },
    {
      "id": "at-the-till.p-bogof",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*Buy one, get one free* means:",
      "options": [
        {
          "text": "you must buy two",
          "feedback": "Not quite."
        },
        {
          "text": "half price on one",
          "feedback": "No."
        },
        {
          "text": "everything is free",
          "feedback": "No."
        },
        {
          "text": "you pay for one and get two",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "at-the-till.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the total.",
      "text": "[That's ₹1,240, please.] How would you like to pay?",
      "explanation": "Total.",
      "form": "tap"
    },
    {
      "id": "at-the-till.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the question about paying.",
      "text": "That's ₹500. [How would you like to pay?]",
      "explanation": "Payment.",
      "form": "tap"
    },
    {
      "id": "at-the-till.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the line that needs changing.",
      "text": "Customer: Here's ₹2,000. Cashier: [Change is not there.]",
      "explanation": "*I'm sorry, I don't have change for ₹2,000.*",
      "form": "tap"
    },
    {
      "id": "at-the-till.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the comment you must never make.",
      "text": "The card hasn't worked. [No balance?]",
      "explanation": "Never comment on someone's money.",
      "form": "tap"
    },
    {
      "id": "at-the-till.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the reason not to pay again yet.",
      "text": "Let's wait a minute, [so you aren't charged twice].",
      "explanation": "Reason.",
      "form": "tap"
    },
    {
      "id": "at-the-till.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the reason to keep the receipt.",
      "text": "Here's your receipt. [Keep it in case you need to return anything.]",
      "explanation": "Reason.",
      "form": "tap"
    },
    {
      "id": "at-the-till.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Good till English or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "How would you like to pay?",
          "answer": [
            0
          ]
        },
        {
          "label": "Give exact amount.",
          "answer": [
            1
          ]
        },
        {
          "label": "Here's your change.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Polite.",
      "form": "table"
    },
    {
      "id": "at-the-till.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which part?",
      "columns": [
        "total",
        "payment",
        "after"
      ],
      "rows": [
        {
          "label": "That's ₹1,240, please.",
          "answer": [
            0
          ]
        },
        {
          "label": "Cash, card or UPI?",
          "answer": [
            1
          ]
        },
        {
          "label": "Here's your receipt.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Order.",
      "form": "table"
    },
    {
      "id": "at-the-till.p-sort-d",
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
          "label": "saying a failed payment quietly",
          "answer": [
            0
          ]
        },
        {
          "label": "Card declined! No balance?",
          "answer": [
            1
          ]
        },
        {
          "label": "counting change back",
          "answer": [
            0
          ]
        },
        {
          "label": "throwing change on the counter",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "at-the-till.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word: a shop card that collects points. *a ___ card*",
      "fields": [
        {
          "answers": [
            "loyalty"
          ],
          "format": "text"
        }
      ],
      "explanation": "*loyalty card*.",
      "form": "fix"
    },
    {
      "id": "at-the-till.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "How would you like to pay?"
      ],
      "explanation": "Payment.",
      "form": "fix"
    },
    {
      "id": "at-the-till.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it polite and type it: *Give exact amount.* (start *Do you have*)",
      "fields": [
        {
          "answers": [
            "Do you have anything smaller?",
            "Do you have anything smaller, please?",
            "Do you have the exact amount?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Polite.",
      "form": "fix"
    },
    {
      "id": "at-the-till.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it kind and type it: *Card is not working, give another.* (start *I'm sorry, the payment*)",
      "fields": [
        {
          "answers": [
            "I'm sorry, the payment hasn't gone through. Would you like to try again?",
            "I'm sorry, the payment hasn't gone through.",
            "I'm sorry, the payment didn't go through. Would you like to try again?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Kind.",
      "form": "fix"
    },
    {
      "id": "at-the-till.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Here's your receipt."
      ],
      "explanation": "Receipt.",
      "form": "fix"
    },
    {
      "id": "at-the-till.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Explain the offer and type it: (20% off ₹1,000; start *There's 20% off*)",
      "fields": [
        {
          "answers": [
            "There's 20% off this week, so it's ₹800 instead of ₹1,000.",
            "There's 20% off, so it's ₹800.",
            "There's 20% off this week, so it's ₹800."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Clear.",
      "form": "fix"
    },
    {
      "id": "at-the-till.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What should you say when a card payment fails? [2]",
      "modelAnswer": "Say quietly that it hasn't gone through.\nOffer to try again or another way to pay.",
      "form": "short"
    },
    {
      "id": "at-the-till.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why wait when UPI shows pending? [2]",
      "modelAnswer": "The money may still go through in a minute.\nPaying again could charge the customer twice.",
      "form": "short"
    },
    {
      "id": "at-the-till.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three habits of a good cashier. [3]",
      "modelAnswer": "Give the total clearly and ask how they'll pay.\nCount change back into the customer's hand.\nNever comment on a customer's money or card.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 40 (Formal: everyday work). Serving and calming customers.

export const customerService: Topic = {
  id: "customer-service",
  ...usageLesson("customer-service", {
    title: "Serving customers, and calming upset ones",
    summary: "The English of good service in a shop, an office, a bank, a clinic, a hotel or a call centre: greeting and offering help (Good morning. How can I help you today?), checking what they need, explaining clearly, saying no politely with an alternative (I'm afraid we don't have it in blue, but we can order it by Friday), and calming an upset customer step by step (listen without interrupting, apologise for the experience, repeat the problem, say what you'll do and when, follow through), with slips like Tell me, What do you want?, It's not my department, That's the policy, and arguing back.",
    workshop: "Choose service lines, then calm an upset customer with the coach.",
    notes: [
      {
        heading: "Greet and offer help",
        text: "- **Good morning. How can I help you today?**\n- **Of course. Let me check that for you.**\n- **Is there anything else I can help with?**\nNot *Tell me* or *What do you want?*: both sound rough in English.",
      },
      {
        heading: "Saying no, with an alternative",
        text: "- **I'm afraid we don't have it in blue, but we can order it by Friday.**\n- **I'm sorry, we can't refund it without the receipt, but we can exchange it.**\nNot *Not possible* or *That's the policy* on its own: always add what you **can** do.",
      },
      {
        heading: "Calming an upset customer",
        text: "1. **Listen** without interrupting.\n2. **Apologise for the experience**: *I'm sorry you've had to wait so long.* (You can apologise without blaming anyone.)\n3. **Repeat the problem**: *So your order arrived damaged, and this is the second time.*\n4. **Say what you'll do, and when**: *I'll arrange a replacement today, and you'll have it by Thursday.*\n5. **Follow through.**",
      },
      {
        heading: "When it's not yours to fix",
        text: "Don't say *It's not my department.* Take ownership of the next step:\n- **That's handled by our billing team. I'll put you through now, and I'll stay on the line until they answer.**\n- **Let me find someone who can help.**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Tell me* / *What do you want?* → **How can I help you?**\n- *Not possible* → **I'm afraid…, but we can…**\n- *It's not my department* → **Let me find someone who can help.**\n- *That's the policy* (alone) → explain, then offer an alternative\n- Arguing with an upset customer",
      },
    ],
    sheet: {
      definitions: [
        { term: "alternative", meaning: "Another option you can offer." },
        { term: "follow through", meaning: "Do what you said you would." },
      ],
      points: ["How can I help you today?", "No + an alternative.", "Listen, apologise, repeat, say what and when, follow through."],
      mistakes: ["What do you want?", "Not possible", "It's not my department"],
      tip: "Always say what you *can* do.",
    },
    choose: [
      { name: "greet", question: "Best greeting at a service desk?", right: ["Good morning. How can I help you today?", "Yes."], wrong: [["Tell me.", "Rough."], ["What do you want?", "Rude."], ["Yes?", "Abrupt."]] },
      { name: "no", question: "You don't have the item in stock. Best reply?", right: ["I'm afraid we don't have it in blue, but we can order it by Friday.", "Yes: no + alternative."], wrong: [["Not possible.", "Blunt."], ["Go somewhere else.", "Rude."], ["That's the policy.", "No alternative."]] },
      { name: "upset", question: "A customer is angry about a second damaged order. First step?", right: ["listen without interrupting", "Yes."], wrong: [["explain the policy at once", "Listen first."], ["say it's not your fault", "Defensive."], ["transfer the call immediately", "Listen first."]] },
    ],
    talk: {
      task: "A customer calls, upset. Listen, then calm them down: apologise for the experience, repeat the problem, and say what you'll do and by when.",
      seconds: [25, 60],
      ask: [
        "Customer: This is the second time my order has arrived damaged! I've been waiting a week, and nobody has called me back!",
      ],
      cues: [
        { label: "Apologise", hint: "*I'm really sorry you've had…*" },
        { label: "Repeat the problem", hint: "*So your order…, and…*" },
        { label: "What you'll do, and when", hint: "*I'll… today, and you'll… by…*" },
        { label: "Follow-up", hint: "*I'll call you…*" },
      ],
      parts: [
        { label: "An apology", pattern: /\b(?:I'm sorry|I am sorry|I'm really sorry|apologise)\b/i, missing: "Apologise for the experience." },
        { label: "Repeating the problem", pattern: /\bso your\b|\bso you(?:'ve| have)\b/i, missing: "Repeat the problem: *So your order…*" },
        { label: "What and when", pattern: /\bI'll\b[^.]*\b(?:today|tomorrow|by|within)\b/i, missing: "Say what you'll do and when." },
      ],
      checklist: ["I didn't argue or blame.", "I apologised for the experience.", "I repeated the problem.", "I said what I'll do and when.", "I offered a follow-up."],
      model: ["I'm really sorry you've had this experience, and that nobody called you back.", "So your order has arrived damaged, and this is the second time.", "I'll arrange a replacement today, and you'll have it by Thursday. I'll also make sure it's packed more carefully.", "I'll call you on Thursday afternoon to check it has arrived safely."],
    },
    teach: {
      prompt: "Teach it: how do you serve customers well, and calm an upset one?",
      model: "Greet people with How can I help you today?, not Tell me or What do you want? When you have to say no, add an alternative: I'm afraid we don't have it, but we can order it by Friday. With an upset customer, listen without interrupting, apologise for their experience, repeat the problem so they know you understand, say what you'll do and when, and then follow through. If it isn't yours to fix, don't say It's not my department: find someone who can help.",
    },
    exam: {
      sort: { question: "Good service or not?", columns: ["good", "not good"], rows: [["How can I help you today?", 0], ["What do you want?", 1], ["I'm afraid not, but we can…", 0], ["It's not my department.", 1]], why: "Helpful and polite." },
      tap: { question: "Tap the line missing an alternative.", text: "Can I get a refund? — [Not possible. That's the policy.]", why: "*I'm sorry, we can't refund it, but we can exchange it.*" },
      fix: { question: "Type the missing word: do what you said you would. *follow ___*", answers: ["through"], why: "*follow through*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "customer-service.p-greet",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best greeting?",
      "options": [
        {
          "text": "Good morning. How can I help you today?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Tell me.",
          "feedback": "Rough."
        },
        {
          "text": "Yes?",
          "feedback": "Abrupt."
        },
        {
          "text": "What do you want?",
          "feedback": "Rude."
        }
      ]
    },
    {
      "id": "customer-service.p-no",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Out of stock. Best reply?",
      "options": [
        {
          "text": "That's the policy.",
          "feedback": "No alternative."
        },
        {
          "text": "Not possible.",
          "feedback": "Blunt."
        },
        {
          "text": "I'm afraid we don't have it, but we can order it by Friday.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Go elsewhere.",
          "feedback": "Rude."
        }
      ]
    },
    {
      "id": "customer-service.p-first",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "An upset customer: first step?",
      "options": [
        {
          "text": "listen without interrupting",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "transfer at once",
          "feedback": "Listen first."
        },
        {
          "text": "say it's not your fault",
          "feedback": "Defensive."
        },
        {
          "text": "explain the policy",
          "feedback": "Listen first."
        }
      ]
    },
    {
      "id": "customer-service.p-repeat",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why repeat the problem back?",
      "options": [
        {
          "text": "It shows you've understood.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's a rule.",
          "feedback": "Not the reason."
        },
        {
          "text": "To argue.",
          "feedback": "No."
        },
        {
          "text": "To waste time.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "customer-service.p-notmine",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "It's another team's job. Best line?",
      "options": [
        {
          "text": "Call someone else.",
          "feedback": "Unhelpful."
        },
        {
          "text": "Let me find someone who can help.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's not my department.",
          "feedback": "Unhelpful."
        },
        {
          "text": "Not my problem.",
          "feedback": "Rude."
        }
      ]
    },
    {
      "id": "customer-service.p-follow",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*Follow through* means:",
      "options": [
        {
          "text": "do what you said you would",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "follow the customer",
          "feedback": "No."
        },
        {
          "text": "forget it",
          "feedback": "Opposite."
        },
        {
          "text": "transfer the call",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "customer-service.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the rude greeting.",
      "text": "[What do you want?] We're closing soon.",
      "explanation": "*How can I help you?*",
      "form": "tap"
    },
    {
      "id": "customer-service.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the alternative.",
      "text": "We're out of blue, [but we can order it by Friday].",
      "explanation": "Alternative.",
      "form": "tap"
    },
    {
      "id": "customer-service.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the apology for the experience.",
      "text": "[I'm sorry you've had to wait so long.] Let me check.",
      "explanation": "Apology.",
      "form": "tap"
    },
    {
      "id": "customer-service.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the unhelpful line.",
      "text": "Billing? [It's not my department.]",
      "explanation": "*Let me find someone who can help.*",
      "form": "tap"
    },
    {
      "id": "customer-service.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap what you'll do and when.",
      "text": "[I'll arrange a replacement today, and you'll have it by Thursday.]",
      "explanation": "What and when.",
      "form": "tap"
    },
    {
      "id": "customer-service.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the repeat-back.",
      "text": "[So your order arrived damaged, and this is the second time.]",
      "explanation": "Repeating.",
      "form": "tap"
    },
    {
      "id": "customer-service.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Good service or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "How can I help you today?",
          "answer": [
            0
          ]
        },
        {
          "label": "Tell me.",
          "answer": [
            1
          ]
        },
        {
          "label": "Let me check that for you.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Service.",
      "form": "table"
    },
    {
      "id": "customer-service.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which step with an upset customer?",
      "columns": [
        "apologise",
        "repeat",
        "act"
      ],
      "rows": [
        {
          "label": "I'm sorry you've had this experience.",
          "answer": [
            0
          ]
        },
        {
          "label": "So your order arrived damaged.",
          "answer": [
            1
          ]
        },
        {
          "label": "I'll send a replacement today.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Steps.",
      "form": "table"
    },
    {
      "id": "customer-service.p-sort-d",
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
          "label": "no + an alternative",
          "answer": [
            0
          ]
        },
        {
          "label": "That's the policy. (alone)",
          "answer": [
            1
          ]
        },
        {
          "label": "following through",
          "answer": [
            0
          ]
        },
        {
          "label": "arguing back",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Service.",
      "form": "table"
    },
    {
      "id": "customer-service.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the missing word: *follow ___* (do what you said).",
      "fields": [
        {
          "answers": [
            "through"
          ],
          "format": "text"
        }
      ],
      "explanation": "*through*.",
      "form": "fix"
    },
    {
      "id": "customer-service.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "How can I help you today?"
      ],
      "explanation": "Greeting.",
      "form": "fix"
    },
    {
      "id": "customer-service.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it polite and type it: *What do you want?* (start *How can I*)",
      "fields": [
        {
          "answers": [
            "How can I help you?",
            "How can I help you today?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Polite.",
      "form": "fix"
    },
    {
      "id": "customer-service.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Add an alternative and type it: *Not possible.* (start *I'm afraid*)",
      "fields": [
        {
          "answers": [
            "I'm afraid we can't do that, but we can order it for you.",
            "I'm afraid we don't have it, but we can order it by Friday.",
            "I'm afraid not, but we can exchange it."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Alternative.",
      "form": "fix"
    },
    {
      "id": "customer-service.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Let me find someone who can help."
      ],
      "explanation": "Ownership.",
      "form": "fix"
    },
    {
      "id": "customer-service.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Take ownership and type it: *It's not my department.* (start *Let me find*)",
      "fields": [
        {
          "answers": [
            "Let me find someone who can help.",
            "Let me find someone who can help you."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Ownership.",
      "form": "fix"
    },
    {
      "id": "customer-service.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How should you say no to a customer? [2]",
      "modelAnswer": "Say it politely: I'm afraid we can't…\nOffer an alternative: but we can…",
      "form": "short"
    },
    {
      "id": "customer-service.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why apologise for the experience even if it isn't your fault? [2]",
      "modelAnswer": "It shows you understand how they feel.\nIt calms them without blaming anyone.",
      "form": "short"
    },
    {
      "id": "customer-service.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What are the steps for calming an upset customer? [3]",
      "modelAnswer": "Listen without interrupting, then apologise for the experience.\nRepeat the problem back.\nSay what you'll do and when, then follow through.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 34 (Formal: moving and travelling). Settling in: bank, phone, doctor.

export const settlingIn: Topic = {
  id: "settling-in",
  ...usageLesson("settling-in", {
    title: "Settling in: bank, phone and doctor",
    summary: "The first jobs in a new country, and the English for each: getting a local SIM (a pay-as-you-go or monthly plan; unlocked phone; top up), opening a bank account (proof of address, an appointment, a debit card, online banking), registering with a doctor or clinic (registration form, appointments, an emergency versus a regular visit, a prescription and a pharmacy), useful questions (What documents do I need? How long does it take? Is there a fee?), and words that differ from India (a chemist or pharmacy, a GP, a postcode, a flat), with slips like I want to open account, Give me SIM and What is the procedure?",
    workshop: "Listen to a bank appointment, then choose the right questions for each first job.",
    notes: [
      {
        heading: "A phone",
        text: "- **I'd like a SIM card, please. Is there a pay-as-you-go option?** (pay first, no contract)\n- **Is my phone unlocked?** (works with any network)\n- **How much data is included per month?**\n- **How do I top up?**",
      },
      {
        heading: "A bank account",
        text: "- **I'd like to open a current account, please.** (an everyday account)\n- **What documents do I need?** → *Your passport, your visa and proof of address, like a tenancy agreement or a utility bill.*\n- **Do I need an appointment?** / **How long does it take to get the card?**\n- **Can I set up online banking?**",
      },
      {
        heading: "A doctor",
        text: "In many countries you **register** with a local doctor or clinic first (in the UK, a **GP**: a general practitioner).\n- **I've just moved here. How do I register with the clinic?**\n- **I'd like to make an appointment.** / **Is there anything sooner?**\n- An emergency → the emergency number or the hospital's **A&E / emergency department**, not the clinic.\n- Medicines from a **pharmacy** (UK: also **chemist**) with a **prescription**.",
      },
      {
        heading: "Useful questions anywhere",
        text: "- **What documents do I need?**\n- **How long does it take?**\n- **Is there a fee?**\n- **Could you write that down for me, please?**\nNot *What is the procedure?* every time: it can sound stiff. **What do I need to do?** is more natural.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *I want to open account* → **I'd like to open an account, please.**\n- *Give me SIM* → **I'd like a SIM card, please.**\n- *What is the procedure?* → **What do I need to do?**\n- Going to a regular clinic in an emergency\n- Not asking for things in writing",
      },
    ],
    sheet: {
      definitions: [
        { term: "pay-as-you-go", meaning: "Pay before you use, with no long contract." },
        { term: "proof of address", meaning: "A document showing where you live: a tenancy agreement, a bill." },
        { term: "GP", meaning: "General practitioner: the local family doctor (UK)." },
      ],
      points: ["Phone: SIM, pay-as-you-go, unlocked, top up.", "Bank: documents, proof of address, appointment.", "Doctor: register first; emergencies elsewhere; prescription and pharmacy."],
      mistakes: ["I want to open account", "Give me SIM", "What is the procedure?"],
      tip: "*What do I need to do?* works everywhere.",
    },
    listen: {
      title: "At the bank",
      intro: "Play the conversation. Listen for the documents Meera needs and when she'll get her card.",
      rate: 0.9,
      lines: [
        "Adviser: Good morning. How can I help?",
        "Meera: Hi. I've just moved here, and I'd like to open a current account, please.",
        "Adviser: Of course. Do you have your passport, your visa and proof of address?",
        "Meera: I have my passport and visa. For proof of address, I have my tenancy agreement. Is that enough?",
        "Adviser: Yes, a tenancy agreement is fine.",
        "Meera: Great. How long does it take to get the card?",
        "Adviser: About five working days. It'll be posted to your address. You can set up online banking today.",
      ],
    },
    choose: [
      { name: "docs", question: "Which documents does Meera need?", right: ["passport, visa and proof of address", "Yes."], wrong: [["only her passport", "Not enough."], ["her school certificates", "Not mentioned."], ["a letter from her employer only", "Not mentioned."]] },
      { name: "proof", question: "What did Meera use as proof of address?", right: ["her tenancy agreement", "Yes."], wrong: [["her passport", "That's ID."], ["a phone bill from India", "No."], ["nothing", "She had one."]] },
      { name: "card", question: "When will Meera get her card?", right: ["in about five working days, by post", "Yes."], wrong: [["today", "Online banking is today."], ["in a month", "No."], ["she must collect it", "It'll be posted."]] },
    ],
    fixes: [
      { name: "account", question: "Make it polite and type it: *I want to open account.*", answers: ["I'd like to open an account, please.", "I'd like to open an account.", "I'd like to open a current account, please."], why: "Polite, with *an*." },
      { name: "procedure", question: "Make it more natural and type it: *What is the procedure?* (start *What do I*)", answers: ["What do I need to do?"], why: "Natural." },
    ],
    teach: {
      prompt: "Teach it: what English do you need when you settle in a new country?",
      model: "For a phone, ask for a SIM card and a pay-as-you-go plan, check your phone is unlocked, and learn how to top up. For a bank, ask what documents you need: usually your passport, visa and proof of address, like a tenancy agreement. Register with a local doctor or clinic early, and know that emergencies go to the emergency number or the hospital. Useful questions anywhere are What documents do I need? How long does it take? Is there a fee? and Could you write that down?",
    },
    exam: {
      sort: { question: "Phone, bank or doctor?", columns: ["phone", "bank", "doctor"], rows: [["pay-as-you-go", 0], ["proof of address", 1], ["register with a GP", 2], ["top up", 0]], why: "First jobs." },
      tap: { question: "Tap the blunt request.", text: "Hi, [give me SIM].", why: "*I'd like a SIM card, please.*" },
      fix: { question: "Type the abbreviation for the local family doctor in the UK.", answers: ["GP"], why: "*GP*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "settling-in.p-payg",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*Pay-as-you-go* means:",
      "options": [
        {
          "text": "you pay double",
          "feedback": "No."
        },
        {
          "text": "you pay before you use, with no long contract",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "it's free",
          "feedback": "No."
        },
        {
          "text": "you pay after a year",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "settling-in.p-proof",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is proof of address?",
      "options": [
        {
          "text": "a tenancy agreement or a utility bill",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "your ticket",
          "feedback": "No."
        },
        {
          "text": "your passport",
          "feedback": "That's ID."
        },
        {
          "text": "a photo of your house",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "settling-in.p-gp",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In the UK, a GP is:",
      "options": [
        {
          "text": "a police officer",
          "feedback": "No."
        },
        {
          "text": "a hospital specialist",
          "feedback": "No."
        },
        {
          "text": "a pharmacy",
          "feedback": "No."
        },
        {
          "text": "the local family doctor",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "settling-in.p-emergency",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A real emergency. Where do you go?",
      "options": [
        {
          "text": "the bank",
          "feedback": "No."
        },
        {
          "text": "call the emergency number or go to the hospital's emergency department",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "the pharmacy",
          "feedback": "Not for emergencies."
        },
        {
          "text": "wait for a GP appointment next week",
          "feedback": "Too slow."
        }
      ]
    },
    {
      "id": "settling-in.p-natural",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "More natural than *What is the procedure?*:",
      "options": [
        {
          "text": "What procedure is there?",
          "feedback": "Still stiff."
        },
        {
          "text": "Procedure tell.",
          "feedback": "No."
        },
        {
          "text": "What do I need to do?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Give procedure.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "settling-in.p-unlocked",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*Is my phone unlocked?* asks:",
      "options": [
        {
          "text": "whether it's charged",
          "feedback": "No."
        },
        {
          "text": "whether it has a password",
          "feedback": "Not here."
        },
        {
          "text": "whether it's stolen",
          "feedback": "No."
        },
        {
          "text": "whether it works with any network",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "settling-in.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the blunt request.",
      "text": "Hi, [give me SIM].",
      "explanation": "*I'd like a SIM card, please.*",
      "form": "tap"
    },
    {
      "id": "settling-in.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the proof of address.",
      "text": "I have my passport, my visa and [my tenancy agreement].",
      "explanation": "Proof of address.",
      "form": "tap"
    },
    {
      "id": "settling-in.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the mistake.",
      "text": "[I want to open account.]",
      "explanation": "*I'd like to open an account.*",
      "form": "tap"
    },
    {
      "id": "settling-in.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the stiff question.",
      "text": "Thanks. [What is the procedure?]",
      "explanation": "*What do I need to do?*",
      "form": "tap"
    },
    {
      "id": "settling-in.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap where to register.",
      "text": "I've just moved here. [How do I register with the clinic?]",
      "explanation": "Register.",
      "form": "tap"
    },
    {
      "id": "settling-in.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the request in writing.",
      "text": "[Could you write that down for me, please?]",
      "explanation": "In writing.",
      "form": "tap"
    },
    {
      "id": "settling-in.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Phone, bank or doctor?",
      "columns": [
        "phone",
        "bank",
        "doctor"
      ],
      "rows": [
        {
          "label": "top up",
          "answer": [
            0
          ]
        },
        {
          "label": "current account",
          "answer": [
            1
          ]
        },
        {
          "label": "prescription",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "First jobs.",
      "form": "table"
    },
    {
      "id": "settling-in.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Natural or stiff?",
      "columns": [
        "natural",
        "stiff"
      ],
      "rows": [
        {
          "label": "What do I need to do?",
          "answer": [
            0
          ]
        },
        {
          "label": "What is the procedure?",
          "answer": [
            1
          ]
        },
        {
          "label": "How long does it take?",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Questions.",
      "form": "table"
    },
    {
      "id": "settling-in.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Emergency department or GP?",
      "columns": [
        "emergency",
        "GP / clinic"
      ],
      "rows": [
        {
          "label": "chest pain and difficulty breathing",
          "answer": [
            0
          ]
        },
        {
          "label": "a repeat prescription",
          "answer": [
            1
          ]
        },
        {
          "label": "a serious accident",
          "answer": [
            0
          ]
        },
        {
          "label": "a mild cough for a week",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Where to go.",
      "form": "table"
    },
    {
      "id": "settling-in.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the abbreviation for the local family doctor in the UK.",
      "fields": [
        {
          "answers": [
            "GP"
          ],
          "format": "text"
        }
      ],
      "explanation": "*GP*.",
      "form": "fix"
    },
    {
      "id": "settling-in.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "What documents do I need?"
      ],
      "explanation": "A useful question.",
      "form": "fix"
    },
    {
      "id": "settling-in.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it polite and type it: *I want to open account.*",
      "fields": [
        {
          "answers": [
            "I'd like to open an account, please.",
            "I'd like to open an account.",
            "I'd like to open a current account, please."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Polite.",
      "form": "fix"
    },
    {
      "id": "settling-in.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it natural and type it: *What is the procedure?* (start *What do I*)",
      "fields": [
        {
          "answers": [
            "What do I need to do?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Natural.",
      "form": "fix"
    },
    {
      "id": "settling-in.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "I'd like to open a current account, please."
      ],
      "explanation": "Bank.",
      "form": "fix"
    },
    {
      "id": "settling-in.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it polite and type it: *Give me SIM.* (start *I'd like*)",
      "fields": [
        {
          "answers": [
            "I'd like a SIM card, please.",
            "I'd like a SIM card."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Polite.",
      "form": "fix"
    },
    {
      "id": "settling-in.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What do you usually need to open a bank account abroad? [2]",
      "modelAnswer": "Your passport and visa.\nProof of address, like a tenancy agreement or a utility bill.",
      "form": "short"
    },
    {
      "id": "settling-in.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give three useful questions for any office abroad. [2]",
      "modelAnswer": "What documents do I need, and how long does it take?\nIs there a fee, and could you write that down?",
      "form": "short"
    },
    {
      "id": "settling-in.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What should you know about seeing a doctor in a new country? [3]",
      "modelAnswer": "Register with a local doctor or clinic early.\nEmergencies go to the emergency number or hospital.\nMedicines come from a pharmacy, often with a prescription.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

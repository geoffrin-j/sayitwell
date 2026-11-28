import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 34 (Formal: moving and travelling). Renting a home abroad.

export const rentingAbroad: Topic = {
  id: "renting-abroad",
  ...usageLesson("renting-abroad", {
    title: "Renting a home abroad",
    summary: "Finding and renting a room or flat in another country, beyond Unit 28's renting lesson: words in adverts (furnished, bills included, deposit, references, a viewing, a letting agent, a lease of 12 months), questions to ask at a viewing (Are bills included? How much is the deposit, and is it protected? Is there a minimum stay?), the inventory (a list of the flat's condition and contents: check it and photograph everything), reporting problems in writing, avoiding scams (never pay before seeing the place or signing a contract), and slips like I want to see room, Is current bill included?, and sending a deposit to a stranger online.",
    workshop: "Read a room advert, then email a letting agent to arrange a viewing.",
    notes: [
      {
        heading: "Words in adverts",
        text: "- **furnished / unfurnished**\n- **bills included** (electricity, water, internet in the rent) / **bills extra**\n- **deposit** (often four or five weeks' rent), **references** (letters from an employer or past landlord)\n- **a letting agent** (a company that rents homes for owners)\n- **a viewing** (a visit to see the place)\n- **a 12-month lease / minimum stay of 6 months**",
      },
      {
        heading: "At a viewing, ask",
        text: "- **Are bills included? If not, roughly how much are they?**\n- **How much is the deposit, and how is it protected?**\n- **Is there a minimum stay? How much notice do I give?**\n- **Who do I contact if something breaks?**\n- **How do I get to the station / my workplace from here?**",
      },
      {
        heading: "The inventory",
        text: "When you move in, you'll get an **inventory**: a list of everything in the flat and its condition. **Check every line, take dated photos, and report anything wrong in writing within the first few days.** It protects your deposit when you leave.",
      },
      {
        heading: "Avoid scams",
        tone: "mistake",
        text: "- **Never pay a deposit before you've seen the place** (or a trusted person has) **and signed a contract.**\n- Be careful if the rent is far below others, or the owner is *abroad and will post the keys*.\n- Pay through traceable methods (a bank transfer to a company, not cash to a stranger), and keep receipts.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *I want to see room* → **I'd like to arrange a viewing, please.**\n- *Is current bill included?* → **Is electricity included?**\n- Not checking the inventory\n- Paying before seeing or signing\n- Agreeing to things only by phone",
      },
    ],
    sheet: {
      definitions: [
        { term: "viewing", meaning: "A visit to see a room or flat before renting." },
        { term: "bills included", meaning: "Electricity, water and internet are part of the rent." },
        { term: "inventory", meaning: "A list of a flat's contents and their condition." },
      ],
      points: ["Know the advert words.", "Ask about bills, deposit, minimum stay, repairs.", "Check the inventory; never pay before seeing and signing."],
      mistakes: ["I want to see room", "current bill", "paying a stranger first"],
      tip: "Photograph everything on the day you move in.",
    },
    read: {
      label: "A room advert",
      title: "Double room in a shared flat, Leicester",
      intro: "Read the advert. What's included, and what will you need?",
      text: "Large furnished double room in a three-bedroom flat, ten minutes' walk from the train station.\n\nRent: £650 per month, bills included (electricity, water, gas and internet).\n\nDeposit: five weeks' rent, protected in a government-approved deposit scheme.\n\nMinimum stay: six months. One month's notice after that.\n\nShared kitchen and bathroom with two working professionals.\n\nReferences required from an employer or a previous landlord.\n\nViewings: weekday evenings and Saturdays. Contact Northgate Lettings to arrange a viewing.",
    },
    choose: [
      { name: "bills", question: "Is electricity included in the rent?", right: ["Yes: bills are included.", "Yes."], wrong: [["No, it's extra.", "Read *bills included*."], ["Only internet.", "All bills."], ["The advert doesn't say.", "It does."]] },
      { name: "stay", question: "What's the minimum stay?", right: ["six months", "Yes."], wrong: [["one month", "That's the notice."], ["five weeks", "That's the deposit."], ["no minimum", "There is one."]] },
      { name: "need", question: "What will you need to give?", right: ["references from an employer or a previous landlord", "Yes."], wrong: [["your school marks", "No."], ["a car", "No."], ["nothing", "References."]] },
    ],
    write: {
      ideas: "request",
      task: "Write an email (60–110 words) to **Northgate Lettings** about the room in the advert. Say who you are (you're starting a job in Leicester next month), ask to **arrange a viewing** (you're free **Saturday** or a weekday after 6 pm), and ask **one or two questions** (for example, about the deposit or the notice period).",
      target: [60, 110],
      work: true,
      frame: [
        { label: "Who you are", hint: "*I'm moving to Leicester next month for a job…*" },
        { label: "The viewing", hint: "*Could I arrange a viewing? I'm free…*" },
        { label: "Questions", hint: "*Could you also tell me…?*" },
        { label: "Close", hint: "*I look forward to hearing from you.*" },
      ],
      parts: [
        { label: "A viewing", pattern: /\bviewing\b/i, missing: "Ask to arrange a viewing." },
        { label: "When you're free", pattern: /\bSaturday\b|\bafter 6\b/i, missing: "Say when you're free: Saturday, or a weekday after 6 pm." },
        { label: "A question", pattern: /\?/, missing: "Ask at least one question." },
      ],
      checklist: ["Who I am and why I'm moving.", "A clear request for a viewing.", "When I'm free.", "One or two useful questions.", "A polite close."],
      model: ["Dear Northgate Lettings,", "I'm interested in the double room near the train station. I'm moving to Leicester next month because I'm starting a job as a staff nurse at the city hospital.", "Could I arrange a viewing? I'm free this Saturday, or any weekday after 6 pm.", "Could you also tell me whether the room is available from 1 March, and how much notice I would need to give after the first six months?", "I can provide a reference from my current employer.", "I look forward to hearing from you.", "Best regards,\nAnitha Varghese"],
    },
    teach: {
      prompt: "Teach it: what should you know about renting a home abroad?",
      model: "Learn the advert words: furnished, bills included, deposit, references, a viewing, a letting agent and a minimum stay. At a viewing, ask whether bills are included, how much the deposit is and how it's protected, the minimum stay and notice, and who to contact for repairs. When you move in, check the inventory, photograph everything and report problems in writing. Never pay a deposit before you've seen the place and signed a contract, and pay in a way you can trace.",
    },
    exam: {
      sort: { question: "Match the word.", columns: ["a visit to see the place", "a list of contents and condition", "letters about you"], rows: [["viewing", 0], ["inventory", 1], ["references", 2]], why: "Renting words." },
      tap: { question: "Tap the scam warning sign.", text: "Lovely flat, very cheap. [The owner is abroad and will post the keys after you pay the deposit.]", why: "Never pay before seeing and signing." },
      fix: { question: "Make it polite and type it: *I want to see room.* (start *I'd like to arrange*)", answers: ["I'd like to arrange a viewing, please.", "I'd like to arrange a viewing.", "I'd like to arrange a viewing of the room."], why: "*arrange a viewing*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "renting-abroad.p-bills",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*Bills included* means:",
      "options": [
        {
          "text": "bills are extra",
          "feedback": "Opposite."
        },
        {
          "text": "you pay all bills twice",
          "feedback": "No."
        },
        {
          "text": "there are no bills",
          "feedback": "No."
        },
        {
          "text": "electricity, water and internet are part of the rent",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "renting-abroad.p-viewing",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A *viewing* is:",
      "options": [
        {
          "text": "a visit to see the place before renting",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a contract",
          "feedback": "No."
        },
        {
          "text": "a TV show",
          "feedback": "No."
        },
        {
          "text": "a payment",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "renting-abroad.p-inventory",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why check the inventory carefully?",
      "options": [
        {
          "text": "It protects your deposit when you leave.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It isn't important.",
          "feedback": "It is."
        },
        {
          "text": "It's decoration.",
          "feedback": "No."
        },
        {
          "text": "It changes the rent.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "renting-abroad.p-scam",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is a warning sign of a scam?",
      "options": [
        {
          "text": "The owner is abroad and will post the keys after you pay.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A written contract.",
          "feedback": "Normal."
        },
        {
          "text": "A viewing on Saturday.",
          "feedback": "Normal."
        },
        {
          "text": "A deposit protected in a scheme.",
          "feedback": "Good sign."
        }
      ]
    },
    {
      "id": "renting-abroad.p-pay",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "When should you pay a deposit?",
      "options": [
        {
          "text": "before seeing it, to secure it",
          "feedback": "Risky."
        },
        {
          "text": "after seeing the place and signing a contract",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "never",
          "feedback": "You usually pay one."
        },
        {
          "text": "to a stranger in cash",
          "feedback": "Risky."
        }
      ]
    },
    {
      "id": "renting-abroad.p-references",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*References required* means:",
      "options": [
        {
          "text": "books",
          "feedback": "No."
        },
        {
          "text": "letters about you from an employer or past landlord",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "photos",
          "feedback": "No."
        },
        {
          "text": "you must refer friends",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "renting-abroad.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the blunt request.",
      "text": "Hello, [I want to see room].",
      "explanation": "*I'd like to arrange a viewing.*",
      "form": "tap"
    },
    {
      "id": "renting-abroad.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the unnatural phrase.",
      "text": "[Is current bill included?]",
      "explanation": "*Is electricity included?*",
      "form": "tap"
    },
    {
      "id": "renting-abroad.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the scam sign.",
      "text": "Very cheap flat! [Send the deposit now and I'll post the keys.]",
      "explanation": "Never pay before seeing.",
      "form": "tap"
    },
    {
      "id": "renting-abroad.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the question about notice.",
      "text": "[How much notice do I give after the first six months?]",
      "explanation": "Notice.",
      "form": "tap"
    },
    {
      "id": "renting-abroad.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the inventory step.",
      "text": "On moving day, [I checked every line and took dated photos].",
      "explanation": "Protecting the deposit.",
      "form": "tap"
    },
    {
      "id": "renting-abroad.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the safe payment.",
      "text": "I paid [by bank transfer to the letting agency], not cash.",
      "explanation": "Traceable.",
      "form": "tap"
    },
    {
      "id": "renting-abroad.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Match the word.",
      "columns": [
        "viewing",
        "deposit",
        "inventory"
      ],
      "rows": [
        {
          "label": "a visit to see the place",
          "answer": [
            0
          ]
        },
        {
          "label": "money held against damage",
          "answer": [
            1
          ]
        },
        {
          "label": "a list of contents",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Words.",
      "form": "table"
    },
    {
      "id": "renting-abroad.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Safe or risky?",
      "columns": [
        "safe",
        "risky"
      ],
      "rows": [
        {
          "label": "paying after signing a contract",
          "answer": [
            0
          ]
        },
        {
          "label": "sending money to a stranger online",
          "answer": [
            1
          ]
        },
        {
          "label": "a deposit protection scheme",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Scams.",
      "form": "table"
    },
    {
      "id": "renting-abroad.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good question at a viewing?",
      "columns": [
        "good",
        "not useful"
      ],
      "rows": [
        {
          "label": "Are bills included?",
          "answer": [
            0
          ]
        },
        {
          "label": "What colour is the sofa?",
          "answer": [
            1
          ]
        },
        {
          "label": "Who do I contact if something breaks?",
          "answer": [
            0
          ]
        },
        {
          "label": "Is the owner rich?",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Questions.",
      "form": "table"
    },
    {
      "id": "renting-abroad.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for a list of a flat's contents and their condition.",
      "fields": [
        {
          "answers": [
            "inventory"
          ],
          "format": "text"
        }
      ],
      "explanation": "*inventory*.",
      "form": "fix"
    },
    {
      "id": "renting-abroad.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Are bills included in the rent?"
      ],
      "explanation": "A question.",
      "form": "fix"
    },
    {
      "id": "renting-abroad.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it polite and type it: *I want to see room.* (start *I'd like to arrange*)",
      "fields": [
        {
          "answers": [
            "I'd like to arrange a viewing, please.",
            "I'd like to arrange a viewing.",
            "I'd like to arrange a viewing of the room."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Polite.",
      "form": "fix"
    },
    {
      "id": "renting-abroad.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it natural and type it: *Is current bill included?* (start *Is electricity*)",
      "fields": [
        {
          "answers": [
            "Is electricity included?",
            "Is electricity included in the rent?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Natural.",
      "form": "fix"
    },
    {
      "id": "renting-abroad.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "I'd like to arrange a viewing, please."
      ],
      "explanation": "Arranging a viewing.",
      "form": "fix"
    },
    {
      "id": "renting-abroad.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Ask about the deposit and type it: (start *How much is the deposit*)",
      "fields": [
        {
          "answers": [
            "How much is the deposit, and how is it protected?",
            "How much is the deposit?",
            "How much is the deposit, and is it protected?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "A good question.",
      "form": "fix"
    },
    {
      "id": "renting-abroad.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What do furnished and bills included mean? [2]",
      "modelAnswer": "Furnished: the flat has furniture.\nBills included: electricity, water and internet are in the rent.",
      "form": "short"
    },
    {
      "id": "renting-abroad.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two questions to ask at a viewing. [2]",
      "modelAnswer": "Are bills included, and how much is the deposit?\nIs there a minimum stay, and who do I contact for repairs?",
      "form": "short"
    },
    {
      "id": "renting-abroad.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "How can you avoid a rental scam abroad? [3]",
      "modelAnswer": "Never pay before seeing the place and signing a contract.\nBe careful if the rent is very low or the owner is far away.\nPay in a traceable way, and keep receipts.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

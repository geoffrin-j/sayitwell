import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 28 (Formal: running a life). Reporting to the police; insurance claims.
// Communication only: never legal advice.

export const policeInsurance: Topic = {
  id: "police-insurance",
  ...usageLesson("police-insurance", {
    title: "Reporting to the police and making an insurance claim",
    summary: "Reporting a loss or a theft clearly and factually: what happened, when, where, what was taken and how to identify it (the make, model, colour and IMEI number of a phone), keeping facts separate from guesses (I think, I'm not sure), asking for a copy of the complaint or an acknowledgement, and using it for an insurance claim (policy number, claim form, documents, claim reference, following up). This lesson teaches the English only; it never gives legal advice.",
    workshop: "Separate facts from guesses, fix the slips, then write a short written complaint about a lost phone.",
    notes: [
      {
        heading: "Facts, in order",
        text: "Police and insurers need **facts**, in this order:\n1. **When**: *on Saturday, 9 November, at about 7:30 pm*\n2. **Where**: *at the bus stand in Kottayam, near platform 3*\n3. **What happened**: *my phone was taken from my bag*\n4. **What was lost**, and **how to identify it**: *a black Nova X5, IMEI number 35…*\n5. **What you've done**: *I blocked the SIM and called the bank.*",
      },
      {
        heading: "Facts or guesses",
        text: "Say clearly what you **saw** and what you **think**:\n- Fact: **I saw a man in a red shirt standing close to me.**\n- Guess: **I think he may have taken it, but I'm not sure.**\nNever add details you aren't sure of. *I don't know* and *I don't remember exactly* are fine answers.",
      },
      {
        heading: "Ask for proof",
        text: "- **Could I have a copy of the complaint, please?**\n- **Is there a complaint or acknowledgement number?**\n- **Can I report this online?** (many states have online portals for lost items)\nYou'll need this for the insurer, the phone company or the bank.",
      },
      {
        heading: "The insurance claim",
        text: "- **I'd like to make a claim under my policy, number HP-55019.**\n- **What documents do you need?** (the claim form, the bill, a copy of the police complaint, photos)\n- **Is there a deadline for the claim?**\n- **Could I have a claim reference number?**\nFollow up in writing with the reference number if you don't hear back.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Somebody stole my mobile yesterday night* → **My phone was stolen last night.**\n- *I lost my purse in the bus* → **I lost my purse on the bus.**\n- Guesses told as facts: *That man stole it.* → **I think he may have taken it.**\n- No time, place or description\n- Not asking for a copy or number",
      },
    ],
    sheet: {
      definitions: [
        { term: "IMEI number", meaning: "A phone's unique number, on the box or by dialling *#06#." },
        { term: "claim", meaning: "A request to an insurer to pay for a loss." },
        { term: "policy number", meaning: "The number of your insurance agreement." },
      ],
      points: ["When, where, what happened, what was lost, what you've done.", "Facts and guesses kept separate.", "Ask for a copy, a number, and the insurer's documents list."],
      mistakes: ["*yesterday night*", "*in the bus*", "guesses as facts"],
      tip: "Note the IMEI number of your phone today.",
    },
    choose: [
      { name: "fact", question: "Which is a fact, not a guess?", right: ["I saw a man in a red shirt standing close to me.", "Yes: what you saw."], wrong: [["That man stole it.", "You didn't see it."], ["He was definitely a thief.", "A guess."], ["Everyone there was suspicious.", "A guess."]] },
      { name: "identify", question: "Which detail best identifies a lost phone?", right: ["its IMEI number", "Yes: unique to that phone."], wrong: [["that it was expensive", "Not unique."], ["that you liked it", "Not useful."], ["the colour of the case only", "Not unique."]] },
      { name: "proof", question: "After reporting, what should you ask the police for?", right: ["a copy of the complaint or an acknowledgement number", "Yes: you'll need it for the claim."], wrong: [["their personal phone numbers", "Not needed."], ["a new phone", "No."], ["nothing", "Get proof."]] },
    ],
    fixes: [
      { name: "night", question: "Correct it and type it: *Somebody stole my mobile yesterday night.*", answers: ["My phone was stolen last night.", "Somebody stole my phone last night.", "Someone stole my phone last night.", "Somebody stole my mobile last night.", "My mobile was stolen last night."], why: "*last night*." },
      { name: "on-bus", question: "Correct it and type it: *I lost my purse in the bus.*", answers: ["I lost my purse on the bus."], why: "*on the bus*." },
    ],
    write: {
      ideas: "request",
      task: "Write a short complaint (80–140 words) to the **Station House Officer, Kottayam East Police Station**, about your phone, lost or stolen at **Kottayam bus stand** on **Saturday, 9 November, at about 7:30 pm**. Describe the phone (make one up), say what you've done, and ask for an acknowledgement for your insurance claim.",
      target: [80, 140],
      work: true,
      frame: [
        { label: "Purpose", hint: "*I am writing to report…*" },
        { label: "When and where", hint: "9 November, about 7:30 pm, the bus stand" },
        { label: "The phone", hint: "make, model, colour, IMEI" },
        { label: "What you've done", hint: "*I have blocked the SIM…*" },
        { label: "Request", hint: "*Could you please register… and provide an acknowledgement…?*" },
      ],
      parts: [
        { label: "Date and time", pattern: /\b9\s+November\b[^.]*\b7[:.]30\b|\b7[:.]30\b[^.]*\b9\s+November\b/i, missing: "Give the date and time: 9 November, about 7:30 pm." },
        { label: "IMEI", pattern: /\bIMEI\b/i, missing: "Give the IMEI number to identify the phone." },
        { label: "Acknowledgement", pattern: /\backnowledge?ment\b|\bcopy of the complaint\b/i, missing: "Ask for an acknowledgement or a copy for your insurance claim." },
      ],
      checklist: ["The purpose first.", "When, where and what happened.", "A clear description, with the IMEI number.", "Facts, not guesses.", "A clear request for an acknowledgement."],
      model: ["Dear Sir or Madam,", "I am writing to report the loss of my mobile phone, which I believe was stolen at Kottayam bus stand on Saturday, 9 November, at about 7:30 pm.", "I was waiting near platform 3 for the bus to Pala. When I opened my bag, the phone was missing. I did not see who took it.", "The phone is a black Nova X5 in a grey case, IMEI number 352094117730581. I have blocked the SIM card.", "Could you please register this complaint and provide an acknowledgement? I need it because I am making an insurance claim for the phone.", "I look forward to hearing from you.", "Yours faithfully,\nArun Joseph"],
    },
    teach: {
      prompt: "Teach it: how do you report a loss to the police and make an insurance claim?",
      model: "Give facts in order: when, where, what happened, what was lost and how to identify it, like the make, model, colour and IMEI number of a phone, and what you've already done. Keep facts and guesses separate: say I saw, and I think, but I'm not sure. Ask for a copy of the complaint or an acknowledgement number. For the insurance claim, give your policy number, ask which documents they need and whether there's a deadline, and get a claim reference number. This lesson is about the English, not legal advice.",
    },
    exam: {
      sort: { question: "Fact or guess?", columns: ["fact", "guess"], rows: [["My bag was open when I reached home.", 0], ["The driver must have taken it.", 1], ["I last used the phone at 7:15 pm.", 0], ["I'm sure it was a gang.", 1]], why: "Say what you saw; mark guesses." },
      tap: { question: "Tap the mistake.", text: "My phone was stolen [yesterday night] at the bus stand.", why: "*last night*." },
      fix: { question: "Type the word: a request to an insurer to pay for a loss.", answers: ["claim", "Claim"], why: "*claim*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "police-insurance.p-order",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which order do the police and insurers need?",
      "options": [
        {
          "text": "what was lost only",
          "feedback": "Not enough."
        },
        {
          "text": "how you feel, then the rest",
          "feedback": "Facts first."
        },
        {
          "text": "your opinion of the thief",
          "feedback": "No."
        },
        {
          "text": "when, where, what happened, what was lost, what you've done",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "police-insurance.p-fact",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is a fact, not a guess?",
      "options": [
        {
          "text": "The driver must have taken it.",
          "feedback": "A guess."
        },
        {
          "text": "Everyone looked suspicious.",
          "feedback": "A guess."
        },
        {
          "text": "I last used the phone at 7:15 pm.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It was definitely a gang.",
          "feedback": "A guess."
        }
      ]
    },
    {
      "id": "police-insurance.p-imei",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which detail identifies one particular phone?",
      "options": [
        {
          "text": "that it was new",
          "feedback": "Not unique."
        },
        {
          "text": "its price",
          "feedback": "Not unique."
        },
        {
          "text": "the colour of the case only",
          "feedback": "Not unique."
        },
        {
          "text": "its IMEI number",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "police-insurance.p-unsure",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The officer asks a question you can't answer. What do you say?",
      "options": [
        {
          "text": "guess and say it's certain",
          "feedback": "Never."
        },
        {
          "text": "say nothing at all",
          "feedback": "Say you don't know."
        },
        {
          "text": "make up an answer",
          "feedback": "Never."
        },
        {
          "text": "I don't remember exactly.",
          "correct": true,
          "feedback": "Yes: honest."
        }
      ]
    },
    {
      "id": "police-insurance.p-proof",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "After reporting, what should you ask for?",
      "options": [
        {
          "text": "a lift home",
          "feedback": "Not needed."
        },
        {
          "text": "a copy of the complaint or an acknowledgement number",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "nothing",
          "feedback": "Get proof."
        },
        {
          "text": "the officer's personal number",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "police-insurance.p-claim",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which line starts an insurance claim clearly?",
      "options": [
        {
          "text": "Give me money.",
          "feedback": "Rude and vague."
        },
        {
          "text": "I want insurance.",
          "feedback": "That's buying a policy."
        },
        {
          "text": "I'd like to make a claim under my policy, number HP-55019.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "My phone is gone, do something.",
          "feedback": "Vague."
        }
      ]
    },
    {
      "id": "police-insurance.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "My phone was stolen [yesterday night].",
      "explanation": "*last night*.",
      "form": "tap"
    },
    {
      "id": "police-insurance.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong preposition.",
      "text": "I lost my purse [in] the bus.",
      "explanation": "*on the bus*.",
      "form": "tap"
    },
    {
      "id": "police-insurance.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the guess told as a fact.",
      "text": "I was at platform 3. [That man in red stole it.]",
      "explanation": "*I think he may have taken it.*",
      "form": "tap"
    },
    {
      "id": "police-insurance.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the identifying detail.",
      "text": "It's a black phone, [IMEI number 352094117730581].",
      "explanation": "Unique to the phone.",
      "form": "tap"
    },
    {
      "id": "police-insurance.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap what you've already done.",
      "text": "It was taken at 7:30 pm, and [I've blocked the SIM card].",
      "explanation": "Step 5.",
      "form": "tap"
    },
    {
      "id": "police-insurance.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the request for proof.",
      "text": "Thank you, officer. [Could I have a copy of the complaint, please?]",
      "explanation": "You'll need it.",
      "form": "tap"
    },
    {
      "id": "police-insurance.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Fact or guess?",
      "columns": [
        "fact",
        "guess"
      ],
      "rows": [
        {
          "label": "My bag was open when I got home.",
          "answer": [
            0
          ]
        },
        {
          "label": "Someone on the bus must have taken it.",
          "answer": [
            1
          ]
        },
        {
          "label": "I had it at 7 pm.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Say what you saw.",
      "form": "table"
    },
    {
      "id": "police-insurance.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which part of the report?",
      "columns": [
        "when",
        "where",
        "what was lost"
      ],
      "rows": [
        {
          "label": "on Saturday, 9 November, at about 7:30 pm",
          "answer": [
            0
          ]
        },
        {
          "label": "at Kottayam bus stand",
          "answer": [
            1
          ]
        },
        {
          "label": "a black Nova X5",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Facts in order.",
      "form": "table"
    },
    {
      "id": "police-insurance.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Police complaint or insurance claim?",
      "columns": [
        "police complaint",
        "insurance claim"
      ],
      "rows": [
        {
          "label": "Could I have a copy of the complaint?",
          "answer": [
            0
          ]
        },
        {
          "label": "Here is my policy number.",
          "answer": [
            1
          ]
        },
        {
          "label": "I'd like to report a theft.",
          "answer": [
            0
          ]
        },
        {
          "label": "Could I have a claim reference number?",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Two steps.",
      "form": "table"
    },
    {
      "id": "police-insurance.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word: a request to an insurer to pay for a loss.",
      "fields": [
        {
          "answers": [
            "claim"
          ],
          "format": "text"
        }
      ],
      "explanation": "*claim*.",
      "form": "fix"
    },
    {
      "id": "police-insurance.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I'd like to report a stolen phone."
      ],
      "explanation": "Starting a report.",
      "form": "fix"
    },
    {
      "id": "police-insurance.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *Somebody stole my mobile yesterday night.*",
      "fields": [
        {
          "answers": [
            "My phone was stolen last night.",
            "Somebody stole my phone last night.",
            "Someone stole my phone last night.",
            "Somebody stole my mobile last night.",
            "My mobile was stolen last night."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*last night*.",
      "form": "fix"
    },
    {
      "id": "police-insurance.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *I lost my purse in the bus.*",
      "fields": [
        {
          "answers": [
            "I lost my purse on the bus."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*on the bus*.",
      "form": "fix"
    },
    {
      "id": "police-insurance.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "I'd like to make a claim under my policy."
      ],
      "explanation": "Starting a claim.",
      "form": "fix"
    },
    {
      "id": "police-insurance.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it a guess, not a fact, and type it: *That man took it.* (start *I think*)",
      "fields": [
        {
          "answers": [
            "I think that man may have taken it.",
            "I think that man took it.",
            "I think he may have taken it.",
            "I think that man might have taken it."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Mark guesses.",
      "form": "fix"
    },
    {
      "id": "police-insurance.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "In what order should you give facts about a loss? [2]",
      "modelAnswer": "When, where and what happened.\nWhat was lost, and what you've already done.",
      "form": "short"
    },
    {
      "id": "police-insurance.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How do you keep facts and guesses separate? Give an example. [2]",
      "modelAnswer": "Say what you saw as fact, and mark guesses.\nI saw a man close to me; I think he may have taken it, but I'm not sure.",
      "form": "short"
    },
    {
      "id": "police-insurance.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What do you need to ask the insurer when you make a claim? [3]",
      "modelAnswer": "Give your policy number and say you'd like to make a claim.\nAsk which documents they need and whether there's a deadline.\nAsk for a claim reference number.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

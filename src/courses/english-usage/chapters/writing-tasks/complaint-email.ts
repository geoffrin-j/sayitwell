import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 23 (Writing for real life). A complaint email that gets results.

export const complaintEmail: Topic = {
  id: "complaint-email",
  ...usageLesson("complaint-email", {
    title: "A complaint email that gets results",
    summary: "Writing a complaint that gets a problem fixed: the facts first (what you bought or booked, when, the order or reference number); what went wrong, with specific details; what you want them to do (a refund, a replacement, a repair) and by when; a calm, firm tone with no shouting or insults; attaching proof; and following up if there's no reply; then writing your own complaint about a faulty product.",
    workshop: "Read a model complaint, then write your own.",
    notes: [
      {
        heading: "Four things every complaint needs",
        text: "1. **The facts:** what, when, and the reference (order number, booking ID, bill number).\n2. **The problem:** exactly what went wrong. *The mixer stopped working after four days* is better than *Your product is useless.*\n3. **What you want:** a refund, a replacement, a repair, an apology, a visit.\n4. **By when:** *within seven days* / *by Friday, 13 December*.",
      },
      {
        heading: "Calm and firm",
        text: "Angry emails are easy to ignore; clear ones aren't. Be firm without shouting:\n- *THIS IS UNACCEPTABLE!!!* → **I'm disappointed with the service.**\n- *You people are cheating customers.* → **The product doesn't match its description.**\n- *Do the needful immediately.* → **Please arrange a replacement within seven days.**\nNo ALL CAPS, no rows of !!! (the checker will point these out).",
      },
      {
        heading: "Useful phrases",
        text: "- *I'm writing about my order (No. 48213), which arrived on 2 December.*\n- *Unfortunately, …* (introduces the problem politely)\n- *I'd like a full refund / a replacement.*\n- *I've attached a photo of the damage and a copy of the bill.*\n- *I look forward to hearing from you by…*",
      },
      {
        heading: "If nobody replies",
        tone: "tip",
        text: "Reply to your own email (so the history stays together): *I wrote on 3 December about order No. 48213 and haven't had a reply. Could you let me know what is being done by Monday?* Keep a copy of everything.",
      },
    ],
    sheet: {
      definitions: [
        { term: "the facts", meaning: "What, when, the reference number." },
        { term: "Unfortunately, …", meaning: "Introduces the problem politely." },
        { term: "I'd like a refund / replacement.", meaning: "What you want." },
      ],
      points: ["Facts, problem, what you want, by when.", "Specific details, not insults.", "Attach proof; keep copies."],
      mistakes: ["ALL CAPS and !!!", "Do the needful", "no reference number", "not saying what you want"],
      tip: "A calm, specific complaint gets fixed faster than an angry one.",
    },
    read: {
      label: "Model email",
      title: "Subject: Faulty water purifier, order No. 77105",
      intro: "Read the complaint. Find the facts, the problem, what she wants and by when.",
      text: "Dear Customer Care team,\n\nI'm writing about a water purifier (model AquaPure 7) I bought from your website on 20 November. The order number is 77105, and it was installed on 23 November.\n\nUnfortunately, the purifier has stopped working. Since 1 December, the red light stays on and no water comes out. I have checked the power supply and the tap, and both are fine. Your technician was booked for 3 December but did not come.\n\nI'd like the purifier repaired or replaced within seven days, by Friday, 13 December. I've attached a photo of the error light and a copy of the bill.\n\nI look forward to hearing from you.\n\nYours sincerely,\nLakshmi Varma\n98470 22516",
    },
    choose: [
      { name: "facts", question: "Which part gives the facts?", right: ["the model, the date bought and the order number", "Yes."], wrong: [["the photo", "That's proof."], ["Yours sincerely", "The close."], ["the red light", "That's the problem."]] },
      { name: "want", question: "What does she ask for?", right: ["a repair or replacement by Friday, 13 December", "Yes: what and by when."], wrong: [["a refund", "She asks for a repair or replacement."], ["an apology only", "No."], ["a technician visit some time", "She gives a deadline."]] },
      { name: "tone", question: "Which sentence would make the email weaker?", right: ["You people are useless and cheating customers!!!", "Yes: insults get ignored."], wrong: [["Unfortunately, the purifier has stopped working.", "Calm and clear."], ["I've attached a photo of the error light.", "Proof helps."], ["The order number is 77105.", "Facts help."]] },
    ],
    write: {
      ideas: "request",
      task: "Write a complaint email (80–140 words). You ordered a **pair of shoes (order No. 30418)** online on **5 January**. They arrived on **9 January**, but the left sole came off after **two days**. Say what you want and by when. Stay calm and firm.",
      target: [80, 140],
      work: true,
      frame: [
        { label: "Facts", hint: "what, when, the order number" },
        { label: "Problem", hint: "*Unfortunately, …* with exact details" },
        { label: "What you want", hint: "a refund or a replacement" },
        { label: "By when + proof", hint: "*within seven days*; *I've attached a photo…*" },
        { label: "Close", hint: "*I look forward to hearing from you.*" },
      ],
      parts: [
        { label: "Order number", pattern: /30418/, missing: "No order number found: give it (No. 30418) so they can find your order." },
        { label: "What you want", pattern: /\b(?:refund|replace(?:ment)?|repair|exchange)\b/i, missing: "You haven't said what you want: a refund, a replacement or a repair?" },
        { label: "By when", pattern: /\b(?:by|within)\b[^.]*\b(?:days?|week|monday|tuesday|wednesday|thursday|friday|saturday|sunday|\d{1,2}\s+(?:january|february))/i, missing: "No deadline found: try *within seven days* or *by Friday, 17 January*." },
      ],
      checklist: ["The facts: what, when, the order number.", "The problem, with specific details.", "What I want, and by when.", "Calm: no caps, no !!!, no insults.", "I mentioned proof (a photo, the bill)."],
      model: ["Dear Customer Care team,", "I'm writing about a pair of shoes I ordered from your website on 5 January (order No. 30418). They arrived on 9 January.", "Unfortunately, the sole of the left shoe came off after only two days of normal wear. I've attached two photos of the damage.", "I'd like a replacement pair in the same size, or a full refund, within seven days. Please let me know how to return the faulty pair.", "I look forward to hearing from you.", "Yours sincerely,\nNikhil Das"],
    },
    teach: {
      prompt: "Teach it: how do you write a complaint that gets the problem fixed?",
      model: "Start with the facts: what you bought or booked, when, and the order or reference number. Then say exactly what went wrong, with details, introduced politely with Unfortunately. Say what you want, such as a refund, a replacement or a repair, and by when. Attach proof like a photo or the bill. Stay calm and firm: no capitals, rows of exclamation marks or insults, because clear complaints are harder to ignore.",
    },
    exam: {
      sort: { question: "Which part of a complaint?", columns: ["facts", "problem", "what you want"], rows: [["Order No. 55210, delivered on 4 March.", 0], ["The screen is cracked.", 1], ["I'd like a replacement within a week.", 2], ["Unfortunately, the lid doesn't close.", 1]], why: "Facts, problem, request." },
      tap: { question: "Tap the part that would make the complaint easier to ignore.", text: "My order No. 61200 arrived damaged. [YOU PEOPLE ARE USELESS!!!] I'd like a refund by Friday.", why: "Shouting weakens a complaint." },
      fix: { question: "Make it calm and specific, and type it: *Do the needful immediately.* (ask for a replacement within seven days)", answers: ["Please arrange a replacement within seven days.", "Please send a replacement within seven days.", "I'd like a replacement within seven days.", "I would like a replacement within seven days.", "Please arrange a replacement within 7 days.", "Please could you arrange a replacement within seven days?", "Could you please arrange a replacement within seven days?", "Could you arrange a replacement within seven days?"], why: "Say what and by when.", format: "sentence" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "complaint-email.p-needs",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What four things does a complaint need?",
      "options": [
        {
          "text": "the facts, the problem, what you want, and by when",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a long story",
          "feedback": "Keep it clear."
        },
        {
          "text": "only the problem",
          "feedback": "Also what you want."
        },
        {
          "text": "anger, insults, caps and threats",
          "feedback": "These get ignored."
        }
      ]
    },
    {
      "id": "complaint-email.p-ref",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why give the order or booking number?",
      "options": [
        {
          "text": "it's the law",
          "feedback": "No."
        },
        {
          "text": "to sound formal",
          "feedback": "No: it's practical."
        },
        {
          "text": "to fill space",
          "feedback": "No."
        },
        {
          "text": "so they can find your order quickly",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "complaint-email.p-unfortunately",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which word introduces the problem politely?",
      "options": [
        {
          "text": "Honestly",
          "feedback": "Not needed."
        },
        {
          "text": "Shockingly",
          "feedback": "Too strong."
        },
        {
          "text": "Unfortunately",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Obviously",
          "feedback": "Sounds rude."
        }
      ]
    },
    {
      "id": "complaint-email.p-specific",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which description of the problem is best?",
      "options": [
        {
          "text": "Very bad product.",
          "feedback": "Vague."
        },
        {
          "text": "Your fridge is useless.",
          "feedback": "Vague and rude."
        },
        {
          "text": "Big problem with fridge.",
          "feedback": "Vague."
        },
        {
          "text": "The fridge stopped cooling on 3 May, five days after delivery.",
          "correct": true,
          "feedback": "Yes: specific."
        }
      ]
    },
    {
      "id": "complaint-email.p-deadline",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which gives a clear deadline?",
      "options": [
        {
          "text": "Repair it whenever.",
          "feedback": "No deadline."
        },
        {
          "text": "Do the needful.",
          "feedback": "What, and when?"
        },
        {
          "text": "Please arrange a repair by Friday, 9 May.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Please do it soon.",
          "feedback": "When?"
        }
      ]
    },
    {
      "id": "complaint-email.p-noreply",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "No reply after a week. What should you do?",
      "options": [
        {
          "text": "write a new angry email in capitals",
          "feedback": "Calm is stronger."
        },
        {
          "text": "post insults online",
          "feedback": "Not helpful."
        },
        {
          "text": "reply to your own email, give the reference and ask again with a date",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "give up",
          "feedback": "Follow up."
        }
      ]
    },
    {
      "id": "complaint-email.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the order number.",
      "text": "I'm writing about my order [No. 52310], which arrived on 4 May.",
      "explanation": "The reference.",
      "form": "tap"
    },
    {
      "id": "complaint-email.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap what the customer wants.",
      "text": "The kettle leaks. [I'd like a replacement] within a week.",
      "explanation": "What you want.",
      "form": "tap"
    },
    {
      "id": "complaint-email.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the deadline.",
      "text": "Please refund the amount [by Friday, 16 May].",
      "explanation": "By when.",
      "form": "tap"
    },
    {
      "id": "complaint-email.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the proof.",
      "text": "The box was crushed. [I've attached two photos.]",
      "explanation": "Proof helps.",
      "form": "tap"
    },
    {
      "id": "complaint-email.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap what weakens the complaint.",
      "text": "The fan is noisy. [THIS IS A FRAUD COMPANY!!!] Please send a technician.",
      "explanation": "Shouting weakens it.",
      "form": "tap"
    },
    {
      "id": "complaint-email.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the vague request.",
      "text": "My bill is wrong by ₹600. [Do the needful.]",
      "explanation": "Say what you want: *Please correct the bill.*",
      "form": "tap"
    },
    {
      "id": "complaint-email.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Calm or angry?",
      "columns": [
        "calm and firm",
        "angry"
      ],
      "rows": [
        {
          "label": "I'm disappointed with the service.",
          "answer": [
            0
          ]
        },
        {
          "label": "YOU ARE CHEATERS!!!",
          "answer": [
            1
          ]
        },
        {
          "label": "Please reply by Monday.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Calm gets results.",
      "form": "table"
    },
    {
      "id": "complaint-email.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which part of a complaint?",
      "columns": [
        "facts",
        "problem",
        "what you want"
      ],
      "rows": [
        {
          "label": "Booking ID 88120, 12 April",
          "answer": [
            0
          ]
        },
        {
          "label": "The room had no hot water.",
          "answer": [
            1
          ]
        },
        {
          "label": "I'd like a partial refund.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Facts, problem, request.",
      "form": "table"
    },
    {
      "id": "complaint-email.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Specific or vague?",
      "columns": [
        "specific",
        "vague"
      ],
      "rows": [
        {
          "label": "The screen went black after 3 days.",
          "answer": [
            0
          ]
        },
        {
          "label": "It's a very bad product.",
          "answer": [
            1
          ]
        },
        {
          "label": "I was charged ₹1,200 twice on 6 May.",
          "answer": [
            0
          ]
        },
        {
          "label": "Your service is pathetic.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Details get problems fixed.",
      "form": "table"
    },
    {
      "id": "complaint-email.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the polite word that introduces a problem: ___, the parcel was damaged.",
      "fields": [
        {
          "answers": [
            "Unfortunately"
          ],
          "format": "text"
        }
      ],
      "explanation": "*Unfortunately*.",
      "form": "fix"
    },
    {
      "id": "complaint-email.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I'd like a replacement within seven days."
      ],
      "explanation": "What you want, by when.",
      "form": "fix"
    },
    {
      "id": "complaint-email.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it calm and type it: *THIS IS UNACCEPTABLE!!!*",
      "fields": [
        {
          "answers": [
            "This is not acceptable.",
            "This isn't acceptable.",
            "I'm disappointed with the service.",
            "I am disappointed with the service.",
            "This is unacceptable."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No caps, no !!!",
      "form": "fix"
    },
    {
      "id": "complaint-email.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it specific and type it: *Your product is useless.* (the mixer stopped working after four days)",
      "fields": [
        {
          "answers": [
            "The mixer stopped working after four days.",
            "The mixer stopped working after 4 days.",
            "Unfortunately, the mixer stopped working after four days."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Say exactly what went wrong.",
      "form": "fix"
    },
    {
      "id": "complaint-email.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "I've attached a photo of the damage."
      ],
      "explanation": "Proof.",
      "form": "fix"
    },
    {
      "id": "complaint-email.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Write a request with a deadline and type it (a refund, within seven days).",
      "fields": [
        {
          "answers": [
            "I'd like a full refund within seven days.",
            "I would like a full refund within seven days.",
            "I'd like a refund within seven days.",
            "I would like a refund within seven days.",
            "Please refund the amount within seven days.",
            "Please arrange a refund within seven days.",
            "Please refund me within seven days.",
            "I'd like a full refund within 7 days.",
            "I'd like a refund within 7 days.",
            "Please arrange a refund within 7 days."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "What, and by when.",
      "form": "fix"
    },
    {
      "id": "complaint-email.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why is a calm complaint better than an angry one? [2]",
      "modelAnswer": "Angry emails with caps and insults are easy to ignore.\nClear, calm facts make the company act.",
      "form": "short"
    },
    {
      "id": "complaint-email.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What facts should the first paragraph of a complaint give? [2]",
      "modelAnswer": "What you bought or booked, and when.\nThe order, booking or bill number.",
      "form": "short"
    },
    {
      "id": "complaint-email.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Rewrite this complaint idea clearly: *Do the needful for my damaged TV.* Explain what's missing. [3]",
      "modelAnswer": "It doesn't say what the problem is or what you want.\nIt has no deadline and no reference number.\nSay: the TV screen is cracked; please replace it within seven days.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

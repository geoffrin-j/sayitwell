import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 38 (Formal: work pack: nursing and care). Words you hear on a ward.
// Communication only: never clinical advice.

export const wardWords: Topic = {
  id: "ward-words",
  ...usageLesson("ward-words", {
    title: "Words you'll hear on the ward",
    summary: "Common short forms and phrases nurses hear on wards in English-speaking hospitals, so you can follow them and check when unsure: obs (observations: temperature, pulse, blood pressure, breathing, oxygen), nil by mouth (no food or drink), PRN (as needed), bed bath, mobilise (help to walk), fluid balance (what goes in and out), on the drip, discharge (going home), escalate (tell a senior), and phrases like Can you do Bay 3's obs?, She's for discharge, Keep him nil by mouth from midnight; with the rule: if you're not sure what a short form means, ask before acting. Local terms differ between countries and hospitals.",
    workshop: "Listen to a quick ward conversation, then match the words to their meanings.",
    notes: [
      {
        heading: "Checks and charts",
        text: "- **obs** (observations): temperature, pulse, blood pressure, breathing rate, oxygen level\n- **Can you do Bay 3's obs?** = take the observations for the patients in Bay 3\n- **fluid balance chart**: a record of drinks and drips in, and urine out",
      },
      {
        heading: "Food, medicines, movement",
        text: "- **nil by mouth** (sometimes written NBM): nothing to eat or drink, often before surgery\n- **PRN**: *as needed*, for medicines given only when necessary\n- **on the drip** / **IV fluids**: fluids through a tube in a vein\n- **mobilise**: help someone get up and walk\n- **bed bath**: washing a patient who can't get up",
      },
      {
        heading: "Moving through the hospital",
        text: "- **admit / admission**: come into hospital\n- **She's for discharge** = she's expected to go home\n- **transfer** to another ward\n- **escalate** = tell a senior nurse or doctor about a concern",
      },
      {
        heading: "When you're not sure",
        text: "Short forms differ between countries and hospitals. If you're not sure, **ask before you act**:\n- **Sorry, what does PRN mean on this chart?**\n- **Just to check: nil by mouth from midnight, so no water either?**\nAsking is safe and professional; guessing is not.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- Guessing a short form instead of asking\n- Thinking *nil by mouth* allows water\n- Saying *I will escalate* without knowing who to tell: learn your ward's chain\n- Using short forms with patients: say **checks**, **as needed**, **going home**",
      },
    ],
    sheet: {
      definitions: [
        { term: "obs", meaning: "Observations: temperature, pulse, blood pressure, breathing, oxygen." },
        { term: "nil by mouth", meaning: "Nothing to eat or drink." },
        { term: "PRN", meaning: "As needed (for medicines)." },
        { term: "discharge", meaning: "Going home from hospital." },
      ],
      points: ["obs, fluid balance, nil by mouth, PRN, on the drip.", "admit, discharge, transfer, escalate.", "Not sure? Ask before acting."],
      mistakes: ["guessing", "water when nil by mouth", "short forms with patients"],
      tip: "Asking is safe; guessing is not.",
    },
    listen: {
      title: "Start of a shift",
      intro: "Play the conversation. Listen for the ward words.",
      rate: 0.95,
      lines: [
        "Senior nurse: Morning, Anu. Can you do Bay 3's obs first?",
        "Anu: Sure. Anything I should know?",
        "Senior nurse: Mr Joseph in bed 2 is nil by mouth from midnight. He's going to theatre tomorrow.",
        "Anu: Just to check, nil by mouth, so no water either?",
        "Senior nurse: That's right, nothing at all. And Mrs Pillai in bed 4 is for discharge this afternoon.",
        "Anu: Got it. And bed 5 has pain relief PRN?",
        "Senior nurse: Yes, as needed. If his pain score goes above 7, escalate to me.",
      ],
    },
    choose: [
      { name: "nbm", question: "What does *nil by mouth* mean for Mr Joseph?", right: ["nothing to eat or drink, not even water", "Yes."], wrong: [["only water", "Nothing at all."], ["soft food only", "Nothing."], ["eat in his bed", "No."]] },
      { name: "discharge", question: "*Mrs Pillai is for discharge* means:", right: ["she's expected to go home", "Yes."], wrong: [["she's moving to another ward", "That's a transfer."], ["she's going to surgery", "That's theatre."], ["she needs a drip", "No."]] },
      { name: "escalate", question: "What should Anu do if bed 5's pain score goes above 7?", right: ["tell the senior nurse", "Yes: escalate."], wrong: [["give double medicine", "Never decide alone."], ["ignore it", "No."], ["wait until the next shift", "No."]] },
    ],
    fixes: [
      { name: "check", question: "Check before acting and type it: *(you don't know what PRN means)* (start *Sorry, what does*)", answers: ["Sorry, what does PRN mean?", "Sorry, what does PRN mean on this chart?"], why: "Ask." },
      { name: "patient", question: "Say it in plain words to a patient and type it: *You're for discharge.* (start *You're going*)", answers: ["You're going home today.", "You're going home this afternoon.", "You're going home."], why: "No ward jargon with patients." },
    ],
    teach: {
      prompt: "Teach it: what ward words should a nurse know, and what if you don't know one?",
      model: "Common ward words include obs for observations like temperature, pulse and blood pressure; nil by mouth for nothing to eat or drink, not even water; PRN for medicines given as needed; on the drip; mobilise for helping someone walk; discharge for going home; and escalate for telling a senior about a concern. Short forms differ between hospitals, so if you're not sure, ask before you act. With patients, use plain words instead.",
    },
    exam: {
      sort: { question: "Match the word.", columns: ["nothing to eat or drink", "as needed", "going home"], rows: [["nil by mouth", 0], ["PRN", 1], ["discharge", 2]], why: "Ward words." },
      tap: { question: "Tap the word that means *tell a senior about a concern*.", text: "If the score goes above 7, [escalate] to me.", why: "*escalate*." },
      fix: { question: "Type the short word for observations.", answers: ["obs"], why: "*obs*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "ward-words.p-obs",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*obs* are:",
      "options": [
        {
          "text": "objects",
          "feedback": "No."
        },
        {
          "text": "obstacles",
          "feedback": "No."
        },
        {
          "text": "operations",
          "feedback": "No."
        },
        {
          "text": "observations: temperature, pulse, blood pressure, breathing, oxygen",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "ward-words.p-nbm",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*Nil by mouth* means:",
      "options": [
        {
          "text": "soft food",
          "feedback": "No."
        },
        {
          "text": "only water",
          "feedback": "Nothing at all."
        },
        {
          "text": "nothing to eat or drink",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "medicine by mouth",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "ward-words.p-prn",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*PRN* means:",
      "options": [
        {
          "text": "every hour",
          "feedback": "No."
        },
        {
          "text": "before meals",
          "feedback": "No."
        },
        {
          "text": "never",
          "feedback": "No."
        },
        {
          "text": "as needed",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "ward-words.p-discharge",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*She's for discharge* means:",
      "options": [
        {
          "text": "she's going to theatre",
          "feedback": "No."
        },
        {
          "text": "she needs fluids",
          "feedback": "No."
        },
        {
          "text": "she's expected to go home",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "she's moving wards",
          "feedback": "Transfer."
        }
      ]
    },
    {
      "id": "ward-words.p-escalate",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*Escalate* means:",
      "options": [
        {
          "text": "give more medicine",
          "feedback": "Never decide alone."
        },
        {
          "text": "tell a senior about a concern",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "go upstairs",
          "feedback": "No."
        },
        {
          "text": "discharge",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "ward-words.p-unsure",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "You don't know a short form on a chart. What do you do?",
      "options": [
        {
          "text": "ask the patient",
          "feedback": "Ask a colleague."
        },
        {
          "text": "ask before you act",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "guess",
          "feedback": "Never."
        },
        {
          "text": "skip it",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "ward-words.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the ward word for checks.",
      "text": "Can you do Bay 3's [obs]?",
      "explanation": "Observations.",
      "form": "tap"
    },
    {
      "id": "ward-words.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word for going home.",
      "text": "Mrs Pillai is for [discharge] this afternoon.",
      "explanation": "Going home.",
      "form": "tap"
    },
    {
      "id": "ward-words.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the instruction about food.",
      "text": "Mr Joseph is [nil by mouth] from midnight.",
      "explanation": "Nothing to eat or drink.",
      "form": "tap"
    },
    {
      "id": "ward-words.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word for *as needed*.",
      "text": "Pain relief [PRN].",
      "explanation": "As needed.",
      "form": "tap"
    },
    {
      "id": "ward-words.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the safe question.",
      "text": "[Just to check, nil by mouth, so no water either?]",
      "explanation": "Asking.",
      "form": "tap"
    },
    {
      "id": "ward-words.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the jargon to avoid with a patient.",
      "text": "Mrs Pillai, [you're for discharge] today.",
      "explanation": "*You're going home today.*",
      "form": "tap"
    },
    {
      "id": "ward-words.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Match the word.",
      "columns": [
        "observations",
        "as needed",
        "going home"
      ],
      "rows": [
        {
          "label": "obs",
          "answer": [
            0
          ]
        },
        {
          "label": "PRN",
          "answer": [
            1
          ]
        },
        {
          "label": "discharge",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Ward words.",
      "form": "table"
    },
    {
      "id": "ward-words.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Match the word.",
      "columns": [
        "nothing to eat or drink",
        "tell a senior",
        "help to walk"
      ],
      "rows": [
        {
          "label": "nil by mouth",
          "answer": [
            0
          ]
        },
        {
          "label": "escalate",
          "answer": [
            1
          ]
        },
        {
          "label": "mobilise",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Ward words.",
      "form": "table"
    },
    {
      "id": "ward-words.p-sort-d",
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
          "label": "asking what a short form means",
          "answer": [
            0
          ]
        },
        {
          "label": "guessing a short form",
          "answer": [
            1
          ]
        },
        {
          "label": "checking NBM includes water",
          "answer": [
            0
          ]
        },
        {
          "label": "using ward jargon with patients",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Safety.",
      "form": "table"
    },
    {
      "id": "ward-words.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the short word for observations.",
      "fields": [
        {
          "answers": [
            "obs"
          ],
          "format": "text"
        }
      ],
      "explanation": "*obs*.",
      "form": "fix"
    },
    {
      "id": "ward-words.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Can you do Bay 3's obs?"
      ],
      "explanation": "Ward talk.",
      "form": "fix"
    },
    {
      "id": "ward-words.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Ask before acting and type it: (you don't know PRN; start *Sorry, what does*)",
      "fields": [
        {
          "answers": [
            "Sorry, what does PRN mean?",
            "Sorry, what does PRN mean on this chart?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Ask.",
      "form": "fix"
    },
    {
      "id": "ward-words.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Say it in plain words and type it: *You're for discharge.* (start *You're going*)",
      "fields": [
        {
          "answers": [
            "You're going home today.",
            "You're going home this afternoon.",
            "You're going home."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Plain.",
      "form": "fix"
    },
    {
      "id": "ward-words.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Sorry, what does PRN mean on this chart?"
      ],
      "explanation": "Asking.",
      "form": "fix"
    },
    {
      "id": "ward-words.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Check and type it: (nil by mouth; water too? start *Just to check*)",
      "fields": [
        {
          "answers": [
            "Just to check, nil by mouth, so no water either?",
            "Just to check, no water either?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Checking.",
      "form": "fix"
    },
    {
      "id": "ward-words.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What are obs, and what does PRN mean? [2]",
      "modelAnswer": "Obs are observations: temperature, pulse, blood pressure and more.\nPRN means a medicine is given as needed.",
      "form": "short"
    },
    {
      "id": "ward-words.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What does nil by mouth mean? [2]",
      "modelAnswer": "The patient has nothing to eat or drink.\nNot even water, often before surgery.",
      "form": "short"
    },
    {
      "id": "ward-words.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What should you do if you don't know a short form on a ward? [3]",
      "modelAnswer": "Never guess what a short form means.\nAsk a colleague before you act.\nRemember that short forms differ between hospitals and countries.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

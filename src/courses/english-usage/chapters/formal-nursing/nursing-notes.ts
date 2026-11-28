import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 38 (Formal: work pack: nursing and care). Writing nursing notes.
// Communication only: follow your employer's documentation policy.

export const nursingNotes: Topic = {
  id: "nursing-notes",
  ...usageLesson("nursing-notes", {
    title: "Writing clear nursing notes",
    summary: "Writing patient notes that another nurse can rely on: the date and time, what you saw and measured (facts, not opinions: Patient said \"I feel sick\" and vomited once, about 200 ml), what you did, how the patient responded, who you told and when, and what's planned next; objective words instead of labels (refused lunch, not was difficult), the patient's own words in quotation marks, only approved short forms, past tense, and slips like Patient was fine, Patient uncooperative, Doctor informed (no name or time), and notes written hours later from memory. Always follow your hospital's documentation policy.",
    workshop: "Sort objective from vague notes, then write a short entry from a situation.",
    notes: [
      {
        heading: "What a good note includes",
        text: "- **Date and time**\n- **What you saw and measured**: *BP 150/95, pulse 96.*\n- **What you did**: *Paracetamol 1 g given orally as prescribed.*\n- **How the patient responded**: *Pain score down from 7 to 3 after 45 minutes.*\n- **Who you told, and when**: *Dr Menon informed at 14:20.*\n- **The plan**: *Repeat obs in 1 hour.*",
      },
      {
        heading: "Facts, not labels",
        text: "- ✗ *Patient was difficult.* ✓ **Patient declined to have obs taken at 10:00; said \"I want to sleep.\" Obs taken at 10:30.**\n- ✗ *Patient was fine.* ✓ **Patient sitting out in chair, eating lunch, no pain reported.**\n- Use the patient's **own words** in quotation marks.",
      },
      {
        heading: "Clear and safe",
        text: "- Write **as soon as possible**, not hours later from memory.\n- **Past tense**, short sentences.\n- Only **approved short forms** for your hospital.\n- Never change an old entry silently: follow your hospital's rule for corrections.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Patient was fine* → what you actually saw\n- *Patient uncooperative* → what happened, with their words\n- *Doctor informed* → **Dr Menon informed at 14:20**\n- Writing hours later from memory\n- Unapproved short forms",
      },
    ],
    sheet: {
      definitions: [
        { term: "objective", meaning: "Based on what you saw or measured, not on opinion." },
        { term: "documentation", meaning: "Written records of care." },
      ],
      points: ["Time, what you saw and measured, what you did, response, who you told, plan.", "Facts and the patient's words, not labels.", "Write soon; past tense; approved short forms only."],
      mistakes: ["Patient was fine", "uncooperative", "Doctor informed (no name or time)"],
      tip: "Could another nurse act on this note alone?",
    },
    choose: [
      { name: "objective", question: "Which note is objective?", right: ["Declined lunch at 13:00; said \"I'm not hungry.\"", "Yes: what happened, in their words."], wrong: [["Patient was difficult.", "A label."], ["Patient was in a bad mood.", "Opinion."], ["Patient fine.", "Says nothing."]] },
      { name: "informed", question: "Which line about telling a doctor is best?", right: ["Dr Menon informed at 14:20; to review within 1 hour.", "Yes: who, when, plan."], wrong: [["Doctor informed.", "Who? When?"], ["Told someone.", "Vague."], ["Informed.", "Vague."]] },
      { name: "when", question: "When should you write notes?", right: ["as soon as possible after the care", "Yes."], wrong: [["at the end of the week", "Too late."], ["only if something goes wrong", "Always."], ["from memory the next day", "Not safe."]] },
    ],
    write: {
      task: "Write a short nursing note (40–80 words). Situation: at **14:00**, **Mrs Mary Joseph (bed 4)** said *\"My stomach hurts\"*; pain score **7/10**; you gave her **prescribed paracetamol 1 g** at **14:10**; at **14:55** her pain score was **3/10**; you informed **Dr Menon at 14:15**; plan: **review pain in 2 hours**.",
      target: [40, 80],
      work: true,
      frame: [
        { label: "Time and what she said", hint: "*14:00: Patient said \"…\"*" },
        { label: "What you measured", hint: "*Pain score 7/10.*" },
        { label: "What you did, who you told", hint: "*Paracetamol 1 g given… Dr Menon informed…*" },
        { label: "Response and plan", hint: "*14:55: pain score 3/10. Plan: …*" },
      ],
      parts: [
        { label: "Times", pattern: /14[:.]00[\s\S]*14[:.]55/, missing: "Include the times: 14:00 and 14:55." },
        { label: "Her words", pattern: /["“][^"”]*stomach hurts[^"”]*["”]/i, missing: "Quote her words: \"My stomach hurts.\"" },
        { label: "Who you told", pattern: /\bDr Menon\b[^.]*\b14[:.]15\b/i, missing: "Say who you told and when: Dr Menon, 14:15." },
        { label: "The plan", pattern: /\b(?:plan|review)\b/i, missing: "Give the plan: review pain in 2 hours." },
      ],
      checklist: ["Times for each event.", "Her own words.", "Pain scores before and after.", "What I gave, and who I told, when.", "The plan; no labels."],
      model: ["14:00: Patient said \"My stomach hurts.\" Pain score 7/10, lower abdomen.", "Dr Menon informed at 14:15. Paracetamol 1 g given orally at 14:10 as prescribed.", "14:55: pain score 3/10. Patient resting in bed, no vomiting.", "Plan: review pain at 17:00."],
    },
    teach: {
      prompt: "Teach it: how do you write clear nursing notes?",
      model: "Include the date and time, what you saw and measured, what you did, how the patient responded, who you told and when, and the plan. Write facts, not labels: instead of uncooperative, say what happened and quote the patient's own words. Instead of Doctor informed, write the doctor's name and the time. Write as soon as possible, in the past tense, with only approved short forms, and always follow your hospital's documentation policy.",
    },
    exam: {
      sort: { question: "Objective or vague?", columns: ["objective", "vague"], rows: [["Pain score 7/10 at 14:00.", 0], ["Patient was fine.", 1], ["Dr Menon informed at 14:15.", 0], ["Patient uncooperative.", 1]], why: "Facts, names, times." },
      tap: { question: "Tap the label.", text: "10:00: [Patient was difficult] and refused obs.", why: "Say what happened, with their words." },
      fix: { question: "Type the word for notes based on what you saw or measured, not opinion.", answers: ["objective"], why: "*objective*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "nursing-notes.p-include",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A good nursing note includes:",
      "options": [
        {
          "text": "time, what you saw and did, response, who you told, plan",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "only your opinion",
          "feedback": "No."
        },
        {
          "text": "the weather",
          "feedback": "No."
        },
        {
          "text": "nothing specific",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "nursing-notes.p-objective",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which note is objective?",
      "options": [
        {
          "text": "Declined lunch at 13:00; said \"I'm not hungry.\"",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Patient in a bad mood.",
          "feedback": "Opinion."
        },
        {
          "text": "Patient fine.",
          "feedback": "Vague."
        },
        {
          "text": "Patient was difficult.",
          "feedback": "Label."
        }
      ]
    },
    {
      "id": "nursing-notes.p-informed",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Best line about telling a doctor?",
      "options": [
        {
          "text": "Informed.",
          "feedback": "Vague."
        },
        {
          "text": "Dr Menon informed at 14:20.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Doctor informed.",
          "feedback": "Who? When?"
        },
        {
          "text": "Told someone.",
          "feedback": "Vague."
        }
      ]
    },
    {
      "id": "nursing-notes.p-when",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "When should you write notes?",
      "options": [
        {
          "text": "from memory tomorrow",
          "feedback": "No."
        },
        {
          "text": "only if something goes wrong",
          "feedback": "Always."
        },
        {
          "text": "next week",
          "feedback": "No."
        },
        {
          "text": "as soon as possible",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "nursing-notes.p-words",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why quote the patient's words?",
      "options": [
        {
          "text": "To fill space.",
          "feedback": "No."
        },
        {
          "text": "They're facts, not your interpretation.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "To embarrass them.",
          "feedback": "No."
        },
        {
          "text": "It's not allowed.",
          "feedback": "It's good practice."
        }
      ]
    },
    {
      "id": "nursing-notes.p-tense",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which tense do nursing notes usually use?",
      "options": [
        {
          "text": "future",
          "feedback": "No."
        },
        {
          "text": "any",
          "feedback": "Past."
        },
        {
          "text": "conditional",
          "feedback": "No."
        },
        {
          "text": "past",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "nursing-notes.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the label.",
      "text": "10:00: [Patient was difficult] and refused obs.",
      "explanation": "Describe what happened.",
      "form": "tap"
    },
    {
      "id": "nursing-notes.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the patient's own words.",
      "text": "14:00: Patient said [\"My stomach hurts.\"]",
      "explanation": "Their words.",
      "form": "tap"
    },
    {
      "id": "nursing-notes.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the vague line.",
      "text": "Pain 7/10. [Doctor informed.]",
      "explanation": "Name and time.",
      "form": "tap"
    },
    {
      "id": "nursing-notes.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the response to treatment.",
      "text": "Paracetamol given at 14:10. [14:55: pain score 3/10.]",
      "explanation": "Response.",
      "form": "tap"
    },
    {
      "id": "nursing-notes.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the plan.",
      "text": "Pain 3/10, resting. [Plan: review pain at 17:00.]",
      "explanation": "Plan.",
      "form": "tap"
    },
    {
      "id": "nursing-notes.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the vague note.",
      "text": "18:00: [Patient was fine.]",
      "explanation": "What did you see?",
      "form": "tap"
    },
    {
      "id": "nursing-notes.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Objective or vague?",
      "columns": [
        "objective",
        "vague"
      ],
      "rows": [
        {
          "label": "Pain score 7/10 at 14:00.",
          "answer": [
            0
          ]
        },
        {
          "label": "Patient was fine.",
          "answer": [
            1
          ]
        },
        {
          "label": "BP 150/95.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Facts.",
      "form": "table"
    },
    {
      "id": "nursing-notes.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which part of the note?",
      "columns": [
        "what you saw",
        "what you did",
        "plan"
      ],
      "rows": [
        {
          "label": "Pain score 7/10.",
          "answer": [
            0
          ]
        },
        {
          "label": "Paracetamol 1 g given.",
          "answer": [
            1
          ]
        },
        {
          "label": "Review at 17:00.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Parts.",
      "form": "table"
    },
    {
      "id": "nursing-notes.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Objective or label?",
      "columns": [
        "objective",
        "label"
      ],
      "rows": [
        {
          "label": "Declined obs at 10:00; said \"I want to sleep.\"",
          "answer": [
            0
          ]
        },
        {
          "label": "Uncooperative patient.",
          "answer": [
            1
          ]
        },
        {
          "label": "Sitting out in chair, eating lunch.",
          "answer": [
            0
          ]
        },
        {
          "label": "Patient was rude.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Facts.",
      "form": "table"
    },
    {
      "id": "nursing-notes.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word: based on what you saw or measured.",
      "fields": [
        {
          "answers": [
            "objective"
          ],
          "format": "text"
        }
      ],
      "explanation": "*objective*.",
      "form": "fix"
    },
    {
      "id": "nursing-notes.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Dr Menon informed at 14:20."
      ],
      "explanation": "Who and when.",
      "form": "fix"
    },
    {
      "id": "nursing-notes.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it specific and type it: *Doctor informed.* (Dr Menon, 14:20)",
      "fields": [
        {
          "answers": [
            "Dr Menon informed at 14:20."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Who and when.",
      "form": "fix"
    },
    {
      "id": "nursing-notes.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it objective and type it: *Patient was difficult.* (declined obs at 10:00)",
      "fields": [
        {
          "answers": [
            "Patient declined obs at 10:00.",
            "Patient declined to have obs taken at 10:00."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Facts.",
      "form": "fix"
    },
    {
      "id": "nursing-notes.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Pain score down from seven to three."
      ],
      "explanation": "Response.",
      "form": "fix"
    },
    {
      "id": "nursing-notes.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Write the response and type it: (14:55, pain 3/10; start *14:55:*)",
      "fields": [
        {
          "answers": [
            "14:55: pain score 3/10.",
            "14:55: pain score 3/10, resting in bed."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Response.",
      "form": "fix"
    },
    {
      "id": "nursing-notes.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What should a nursing note include? [2]",
      "modelAnswer": "The time, what you saw and measured, and what you did.\nThe patient's response, who you told, and the plan.",
      "form": "short"
    },
    {
      "id": "nursing-notes.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why write facts instead of labels like uncooperative? [2]",
      "modelAnswer": "Facts can be checked and acted on.\nLabels are opinions and can be unfair.",
      "form": "short"
    },
    {
      "id": "nursing-notes.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Rewrite this note objectively: Patient difficult. Doctor informed. [3]",
      "modelAnswer": "Patient declined obs at 10:00; said \"I want to sleep.\"\nObs taken at 10:30.\nDr Menon informed at 10:40.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 38 (Formal: work pack: nursing and care). Handover and raising a concern (SBAR).
// Communication only: never clinical advice.

export const handover: Topic = {
  id: "handover",
  ...usageLesson("handover", {
    title: "Handover and raising a concern: SBAR",
    summary: "Passing on information clearly at shift handover or when calling a senior about a patient, using the widely taught SBAR order: Situation (who you are, which patient, what's happening now), Background (why they're here, relevant history), Assessment (what you've found and what you think), Recommendation (what you need: Could you come and review her within 15 minutes?); stating numbers exactly, saying I'm concerned clearly, repeating back instructions, and slips like starting with a long history, vague words (She's not looking good), and not saying what you want.",
    workshop: "Put SBAR parts in order, then call a senior about a patient with the coach.",
    notes: [
      {
        heading: "S: Situation",
        text: "**Who you are, which patient, what's happening now**, in one or two sentences:\n- **Hello, it's Anu, staff nurse on Ward 7. I'm calling about Mrs Mary Joseph in bed 4. I'm concerned because her breathing has got faster in the last hour.**",
      },
      {
        heading: "B: Background",
        text: "Only what's relevant:\n- **She's 78 and was admitted yesterday with a chest infection. She's on IV antibiotics.**",
      },
      {
        heading: "A: Assessment",
        text: "What you've found, with **exact numbers**, and what you think:\n- **Her breathing rate is 28, oxygen saturation 90% on room air, temperature 38.6, pulse 112. She's more drowsy than this morning. I think she's getting worse.**",
      },
      {
        heading: "R: Recommendation",
        text: "Say clearly what you need:\n- **Could you come and review her within 15 minutes?**\n- **Is there anything you'd like me to do in the meantime?**\nThen **repeat back** any instruction: **So that's oxygen at 2 litres and repeat obs in 30 minutes. I'll call you if anything changes.**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- Starting with a long history → **Situation first**\n- *She's not looking good* → exact numbers and what you see\n- Not saying what you want → **Could you come and review her?**\n- Being too polite to say *I'm concerned*\n- Not repeating instructions back",
      },
    ],
    sheet: {
      definitions: [
        { term: "SBAR", meaning: "Situation, Background, Assessment, Recommendation: an order for clear handovers." },
        { term: "review (a patient)", meaning: "Come and examine the patient." },
      ],
      points: ["S: who, which patient, what's happening.", "B: relevant background; A: exact numbers and what you think.", "R: what you need; repeat back instructions."],
      mistakes: ["long history first", "She's not looking good", "no clear request"],
      tip: "Say *I'm concerned* clearly.",
    },
    choose: [
      { name: "s", question: "Which is a good Situation?", right: ["It's Anu on Ward 7, calling about Mrs Joseph in bed 4. I'm concerned because her breathing has got faster.", "Yes."], wrong: [["So, she came in yesterday and, well, her family…", "History first."], ["She's not looking good.", "Vague."], ["Can you come?", "Who? Why?"]] },
      { name: "a", question: "Which is a good Assessment?", right: ["Breathing rate 28, oxygen 90%, temperature 38.6. She's more drowsy. I think she's getting worse.", "Yes: exact."], wrong: [["She's a bit off.", "Vague."], ["Not good numbers.", "Vague."], ["I don't know.", "Give what you found."]] },
      { name: "r", question: "Which is a clear Recommendation?", right: ["Could you come and review her within 15 minutes?", "Yes."], wrong: [["Just letting you know.", "No request."], ["Do the needful.", "Vague."], ["Whatever you think.", "Say what you need."]] },
    ],
    talk: {
      task: "Call the on-call doctor about **Mr Ravi Kumar, bed 6**, admitted **two days ago after a fall**. His **blood pressure has dropped to 88/50** (it was 130/80 this morning), **pulse 118**, and he's **pale and dizzy**. Use SBAR and ask the doctor to come.",
      seconds: [40, 90],
      cues: [
        { label: "S", hint: "*It's…, Ward…, calling about Mr Ravi Kumar, bed 6. I'm concerned because…*" },
        { label: "B", hint: "*He was admitted two days ago after a fall.*" },
        { label: "A", hint: "*His BP is 88 over 50… pulse 118… I think…*" },
        { label: "R", hint: "*Could you come and review him…?*" },
      ],
      parts: [
        { label: "Situation", pattern: /\b(?:I'm concerned|I am concerned|calling about)\b/i, missing: "Start with the Situation: *I'm calling about… I'm concerned because…*" },
        { label: "Exact numbers", pattern: /\b88\b|\b118\b/, missing: "Give exact numbers: BP 88 over 50, pulse 118." },
        { label: "A clear request", pattern: /\b(?:could you come|can you come|review him|come and see)\b/i, missing: "Make a clear request: *Could you come and review him?*" },
      ],
      checklist: ["Situation first, with *I'm concerned*.", "Only relevant background.", "Exact numbers, and what I think.", "A clear request with a time.", "Calm and short."],
      model: ["Hello, it's Anu, staff nurse on Ward 7. I'm calling about Mr Ravi Kumar in bed 6. I'm concerned because his blood pressure has dropped.", "He's 64 and was admitted two days ago after a fall at home.", "His blood pressure is now 88 over 50; it was 130 over 80 this morning. His pulse is 118, and he's pale and says he feels dizzy. I think he's getting worse.", "Could you come and review him within the next fifteen minutes? Is there anything you'd like me to do in the meantime?"],
    },
    teach: {
      prompt: "Teach it: how do you hand over or raise a concern clearly?",
      model: "Use SBAR. Situation: who you are, which patient, and what's happening now, including I'm concerned if you are. Background: only what's relevant, like why they were admitted. Assessment: what you've found, with exact numbers, and what you think. Recommendation: what you need, like Could you come and review her within 15 minutes? Then repeat back any instructions. Avoid long histories first, vague words like not looking good, and calls that don't ask for anything.",
    },
    exam: {
      sort: { question: "Which part of SBAR?", columns: ["Situation", "Background", "Assessment", "Recommendation"], rows: [["I'm calling about Mrs Joseph in bed 4.", 0], ["She was admitted yesterday with a chest infection.", 1], ["Her oxygen is 90% on room air.", 2], ["Could you come and review her?", 3]], why: "SBAR order." },
      tap: { question: "Tap the vague assessment.", text: "Her temperature is 38.6, and [she's not looking good].", why: "Say exactly what you see." },
      fix: { question: "Type what the B in SBAR stands for.", answers: ["Background"], why: "*Background*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "handover.p-sbar",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "SBAR stands for:",
      "options": [
        {
          "text": "Situation, Background, Assessment, Recommendation",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Situation, Bed, Age, Room",
          "feedback": "No."
        },
        {
          "text": "Start, Begin, Act, Rest",
          "feedback": "No."
        },
        {
          "text": "Summary, Body, Answer, Reply",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "handover.p-first",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What comes first?",
      "options": [
        {
          "text": "the long history",
          "feedback": "Background, briefly, comes second."
        },
        {
          "text": "the request",
          "feedback": "Last."
        },
        {
          "text": "the Situation: who, which patient, what's happening",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "your opinion",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "handover.p-numbers",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In the Assessment, give:",
      "options": [
        {
          "text": "exact numbers and what you think",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "She's not looking good.",
          "feedback": "Vague."
        },
        {
          "text": "nothing",
          "feedback": "Give findings."
        },
        {
          "text": "Roughly fine.",
          "feedback": "Vague."
        }
      ]
    },
    {
      "id": "handover.p-r",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A clear Recommendation:",
      "options": [
        {
          "text": "Do the needful.",
          "feedback": "Vague."
        },
        {
          "text": "Whatever.",
          "feedback": "No."
        },
        {
          "text": "Could you come and review her within 15 minutes?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Just letting you know.",
          "feedback": "No request."
        }
      ]
    },
    {
      "id": "handover.p-repeat",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "After the doctor gives instructions, you:",
      "options": [
        {
          "text": "hang up at once",
          "feedback": "Repeat back."
        },
        {
          "text": "guess them later",
          "feedback": "No."
        },
        {
          "text": "ignore them",
          "feedback": "No."
        },
        {
          "text": "repeat them back",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "handover.p-concern",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why say *I'm concerned* clearly?",
      "options": [
        {
          "text": "It's rude.",
          "feedback": "No."
        },
        {
          "text": "It wastes time.",
          "feedback": "No."
        },
        {
          "text": "It's not allowed.",
          "feedback": "No."
        },
        {
          "text": "It tells the listener this needs attention.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "handover.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the Situation.",
      "text": "[It's Anu on Ward 7, calling about Mrs Joseph in bed 4.] She was admitted yesterday.",
      "explanation": "Situation.",
      "form": "tap"
    },
    {
      "id": "handover.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the vague assessment.",
      "text": "Her temperature is 38.6, and [she's not looking good].",
      "explanation": "Be exact.",
      "form": "tap"
    },
    {
      "id": "handover.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the Background.",
      "text": "I'm concerned about her breathing. [She was admitted yesterday with a chest infection.]",
      "explanation": "Background.",
      "form": "tap"
    },
    {
      "id": "handover.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the Recommendation.",
      "text": "Her oxygen is 90%. [Could you come and review her?]",
      "explanation": "Recommendation.",
      "form": "tap"
    },
    {
      "id": "handover.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the repeat-back.",
      "text": "[So that's oxygen at 2 litres and repeat obs in 30 minutes.]",
      "explanation": "Repeating.",
      "form": "tap"
    },
    {
      "id": "handover.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the call with no request.",
      "text": "Her BP is 88 over 50. [Just letting you know.]",
      "explanation": "Say what you need.",
      "form": "tap"
    },
    {
      "id": "handover.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which part of SBAR?",
      "columns": [
        "Situation",
        "Recommendation"
      ],
      "rows": [
        {
          "label": "I'm calling about Mr Kumar in bed 6.",
          "answer": [
            0
          ]
        },
        {
          "label": "Could you come and review him?",
          "answer": [
            1
          ]
        },
        {
          "label": "I'm concerned because his BP has dropped.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "SBAR.",
      "form": "table"
    },
    {
      "id": "handover.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Exact or vague?",
      "columns": [
        "exact",
        "vague"
      ],
      "rows": [
        {
          "label": "Breathing rate 28.",
          "answer": [
            0
          ]
        },
        {
          "label": "She's a bit off.",
          "answer": [
            1
          ]
        },
        {
          "label": "Oxygen 90% on room air.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Numbers.",
      "form": "table"
    },
    {
      "id": "handover.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Which part of SBAR?",
      "columns": [
        "Background",
        "Assessment"
      ],
      "rows": [
        {
          "label": "Admitted two days ago after a fall.",
          "answer": [
            0
          ]
        },
        {
          "label": "BP 88/50, pulse 118, pale and dizzy.",
          "answer": [
            1
          ]
        },
        {
          "label": "He's 64.",
          "answer": [
            0
          ]
        },
        {
          "label": "I think he's getting worse.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "SBAR.",
      "form": "table"
    },
    {
      "id": "handover.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type what the B in SBAR stands for.",
      "fields": [
        {
          "answers": [
            "Background"
          ],
          "format": "text"
        }
      ],
      "explanation": "*Background*.",
      "form": "fix"
    },
    {
      "id": "handover.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I'm concerned about her breathing."
      ],
      "explanation": "Concern.",
      "form": "fix"
    },
    {
      "id": "handover.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it exact and type it: *She's not looking good.* (oxygen 90%; start *Her oxygen*)",
      "fields": [
        {
          "answers": [
            "Her oxygen saturation is 90%.",
            "Her oxygen is 90%.",
            "Her oxygen saturation is 90% on room air."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Exact.",
      "form": "fix"
    },
    {
      "id": "handover.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make a clear request and type it: *Just letting you know.* (start *Could you come*)",
      "fields": [
        {
          "answers": [
            "Could you come and review her?",
            "Could you come and review her within 15 minutes?",
            "Could you come and see her?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Request.",
      "form": "fix"
    },
    {
      "id": "handover.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Could you come and review her within fifteen minutes?"
      ],
      "explanation": "Recommendation.",
      "form": "fix"
    },
    {
      "id": "handover.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Repeat back and type it: (oxygen 2 litres; obs in 30 minutes; start *So that's*)",
      "fields": [
        {
          "answers": [
            "So that's oxygen at 2 litres and repeat obs in 30 minutes.",
            "So that's oxygen at 2 litres and obs in 30 minutes."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Repeat back.",
      "form": "fix"
    },
    {
      "id": "handover.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What does SBAR stand for? [2]",
      "modelAnswer": "Situation and Background.\nAssessment and Recommendation.",
      "form": "short"
    },
    {
      "id": "handover.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What should the Assessment include? [2]",
      "modelAnswer": "What you've found, with exact numbers.\nWhat you think is happening.",
      "form": "short"
    },
    {
      "id": "handover.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three common mistakes when raising a concern. [3]",
      "modelAnswer": "Starting with a long history instead of the Situation.\nVague words like not looking good instead of numbers.\nNot saying what you need from the senior.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

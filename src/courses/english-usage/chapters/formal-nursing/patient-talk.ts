import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 38 (Formal: work pack: nursing and care). Talking with patients.
// Communication only: never clinical advice.

export const patientTalk: Topic = {
  id: "patient-talk",
  ...usageLesson("patient-talk", {
    title: "Talking with patients",
    summary: "The everyday English of nursing and care with patients: introducing yourself and your role (Hello, I'm Anu, I'm your nurse today), checking identity (Can you tell me your full name and date of birth?), explaining what you're going to do before you do it and asking permission (I'm going to take your blood pressure. Is that OK?), asking about pain (Where does it hurt? On a scale of 0 to 10?), plain words instead of jargon, reassuring honestly (I'll check with the doctor and come back to you), checking understanding, and slips like Give your hand, Don't worry, nothing will happen, and talking about the patient to a colleague as if they weren't there.",
    workshop: "Choose patient-friendly lines, then introduce yourself and explain a procedure with the coach.",
    notes: [
      {
        heading: "Introduce yourself and check identity",
        text: "- **Hello, I'm Anu. I'm your nurse today, until 8 pm.**\n- **Can you tell me your full name and date of birth, please?** (always, before medicines or procedures)\n- **What would you like me to call you?**",
      },
      {
        heading: "Explain, then ask",
        text: "Before you touch or do anything:\n- **I'm going to take your blood pressure. It'll squeeze your arm for a few seconds. Is that OK?**\n- **I need to check your dressing. I'll be as gentle as I can.**\n- **Could you roll onto your side for me, please?** (not *Turn!* or *Give your hand*)",
      },
      {
        heading: "Asking about pain",
        text: "- **Are you in any pain?** / **Where does it hurt?**\n- **On a scale of 0 to 10, where 0 is no pain and 10 is the worst pain you can imagine, how bad is it?**\n- **What does it feel like: sharp, dull, burning?** / **Is it worse when you move?**",
      },
      {
        heading: "Plain words, honest reassurance",
        text: "- Plain words: **high blood pressure**, not *hypertension*; **a small tube in your vein**, not *a cannula*, unless you explain it.\n- Honest reassurance: **I'll check with the doctor and come back to you within half an hour.** Not *Don't worry, nothing will happen.*\n- Check: **Is there anything you'd like me to explain again?**\n- Talk **to** the patient, not **about** them over their bed.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Give your hand* → **Could I see your arm, please?**\n- Starting a procedure without explaining or asking\n- *Don't worry, nothing will happen* (a promise you can't keep)\n- Jargon without explanation\n- Talking about the patient to a colleague in front of them",
      },
    ],
    sheet: {
      definitions: [
        { term: "procedure", meaning: "Something done to or for a patient: taking blood, a dressing." },
        { term: "pain scale", meaning: "Asking pain from 0 (none) to 10 (worst)." },
      ],
      points: ["Introduce yourself; check name and date of birth.", "Explain, then ask permission.", "Pain scale; plain words; honest reassurance."],
      mistakes: ["Give your hand", "no explanation first", "promises you can't keep"],
      tip: "Explain before you touch.",
    },
    choose: [
      { name: "intro", question: "Best way to start with a new patient?", right: ["Hello, I'm Anu. I'm your nurse today. Can you tell me your full name and date of birth, please?", "Yes."], wrong: [["Name?", "Too blunt."], ["Give your hand.", "No introduction."], ["start the procedure", "Introduce and check first."]] },
      { name: "explain", question: "Before taking blood pressure, you say:", right: ["I'm going to take your blood pressure. It'll squeeze your arm for a few seconds. Is that OK?", "Yes: explain, then ask."], wrong: [["Arm.", "Too blunt."], ["Sit still.", "No explanation."], ["say nothing and start", "Explain first."]] },
      { name: "reassure", question: "A worried patient asks if they'll be OK. You don't know yet. Best answer?", right: ["I'll check with the doctor and come back to you within half an hour.", "Yes: honest."], wrong: [["Don't worry, nothing will happen.", "Can't promise."], ["I don't know, ask someone else.", "Unhelpful."], ["Stop worrying.", "Dismissive."]] },
    ],
    talk: {
      task: "You're starting a shift. Introduce yourself to **Mr Thomas**, check his identity, explain that you're going to **check his temperature and blood pressure**, ask permission, and ask about pain using the 0 to 10 scale.",
      seconds: [30, 70],
      cues: [
        { label: "Introduce", hint: "*Hello, I'm…, your nurse today.*" },
        { label: "Identity", hint: "*Can you tell me your full name and date of birth?*" },
        { label: "Explain + ask", hint: "*I'm going to… Is that OK?*" },
        { label: "Pain", hint: "*On a scale of 0 to 10…*" },
      ],
      parts: [
        { label: "Your role", pattern: /\byour nurse\b/i, missing: "Introduce your role: *I'm your nurse today.*" },
        { label: "Identity check", pattern: /\bdate of birth\b/i, missing: "Check identity: full name and date of birth." },
        { label: "Permission", pattern: /\bis that (?:OK|okay|all right|alright)\b/i, missing: "Ask permission: *Is that OK?*" },
        { label: "Pain scale", pattern: /\b(?:0|zero) to (?:10|ten)\b/i, missing: "Use the pain scale: 0 to 10." },
      ],
      checklist: ["I introduced myself and my role.", "I checked name and date of birth.", "I explained before doing anything, and asked permission.", "I asked about pain with the 0 to 10 scale.", "Calm, clear and kind."],
      model: ["Good morning, Mr Thomas. I'm Anu, and I'm your nurse today, until eight this evening.", "Can you tell me your full name and date of birth, please?", "Thank you. I'm going to check your temperature and your blood pressure. The cuff will squeeze your arm for a few seconds. Is that OK?", "Are you in any pain at the moment? On a scale of 0 to 10, where 0 is no pain and 10 is the worst, how bad is it?"],
    },
    teach: {
      prompt: "Teach it: how should a nurse talk with patients?",
      model: "Introduce yourself and your role, and check the patient's full name and date of birth before medicines or procedures. Explain what you're going to do before you do it, and ask permission: Is that OK? Ask about pain with the 0 to 10 scale and questions about where and what it feels like. Use plain words instead of jargon, or explain the jargon. Reassure honestly, like I'll check with the doctor and come back to you, never with promises you can't keep, and talk to the patient, not about them.",
    },
    exam: {
      sort: { question: "Patient-friendly or not?", columns: ["patient-friendly", "not"], rows: [["Could I see your arm, please?", 0], ["Give your hand.", 1], ["I'll check with the doctor and come back.", 0], ["Don't worry, nothing will happen.", 1]], why: "Kind, clear, honest." },
      tap: { question: "Tap the blunt instruction.", text: "Good morning. [Turn!] I need to check your back.", why: "*Could you roll onto your side for me, please?*" },
      fix: { question: "Type the identity check: *Can you tell me your full name and date of ___?*", answers: ["birth"], why: "*date of birth*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "patient-talk.p-intro",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best way to start with a new patient?",
      "options": [
        {
          "text": "start the procedure",
          "feedback": "Introduce first."
        },
        {
          "text": "Hello, I'm Anu, your nurse today. Can you tell me your full name and date of birth?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Give your hand.",
          "feedback": "No introduction."
        },
        {
          "text": "Name?",
          "feedback": "Blunt."
        }
      ]
    },
    {
      "id": "patient-talk.p-explain",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Before a procedure, you should:",
      "options": [
        {
          "text": "explain it and ask permission",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "just start",
          "feedback": "Explain first."
        },
        {
          "text": "ask the relative only",
          "feedback": "Ask the patient."
        },
        {
          "text": "tell them to be quiet",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "patient-talk.p-pain",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The pain scale usually goes from:",
      "options": [
        {
          "text": "A to E",
          "feedback": "No."
        },
        {
          "text": "1 to 100",
          "feedback": "No."
        },
        {
          "text": "0 (no pain) to 10 (worst)",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "good to bad",
          "feedback": "Use numbers."
        }
      ]
    },
    {
      "id": "patient-talk.p-jargon",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Plain words for *hypertension*:",
      "options": [
        {
          "text": "a headache",
          "feedback": "No."
        },
        {
          "text": "high blood pressure",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "low sugar",
          "feedback": "No."
        },
        {
          "text": "fast heart",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "patient-talk.p-reassure",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Honest reassurance when you don't know yet:",
      "options": [
        {
          "text": "Stop worrying.",
          "feedback": "Dismissive."
        },
        {
          "text": "I'll check with the doctor and come back within half an hour.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Don't worry, nothing will happen.",
          "feedback": "Can't promise."
        },
        {
          "text": "No idea.",
          "feedback": "Unhelpful."
        }
      ]
    },
    {
      "id": "patient-talk.p-about",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "What should you avoid at the bedside?",
      "options": [
        {
          "text": "asking about pain",
          "feedback": "Good."
        },
        {
          "text": "introducing yourself",
          "feedback": "Good."
        },
        {
          "text": "explaining procedures",
          "feedback": "Good."
        },
        {
          "text": "talking about the patient to a colleague as if they weren't there",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "patient-talk.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the blunt instruction.",
      "text": "Good morning. [Give your hand.] I need your blood pressure.",
      "explanation": "*Could I see your arm, please?*",
      "form": "tap"
    },
    {
      "id": "patient-talk.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the identity check.",
      "text": "Hello, I'm Anu. [Can you tell me your full name and date of birth?]",
      "explanation": "Identity.",
      "form": "tap"
    },
    {
      "id": "patient-talk.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the permission question.",
      "text": "I'm going to check your dressing. [Is that OK?]",
      "explanation": "Permission.",
      "form": "tap"
    },
    {
      "id": "patient-talk.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the promise you can't keep.",
      "text": "[Don't worry, nothing will happen.] The doctor will see you soon.",
      "explanation": "Be honest.",
      "form": "tap"
    },
    {
      "id": "patient-talk.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the pain scale question.",
      "text": "[On a scale of 0 to 10, how bad is the pain?]",
      "explanation": "Pain scale.",
      "form": "tap"
    },
    {
      "id": "patient-talk.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the jargon to explain.",
      "text": "We'll put [a cannula] in your arm.",
      "explanation": "*a small tube in your vein*.",
      "form": "tap"
    },
    {
      "id": "patient-talk.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Patient-friendly or not?",
      "columns": [
        "patient-friendly",
        "not"
      ],
      "rows": [
        {
          "label": "Could I see your arm, please?",
          "answer": [
            0
          ]
        },
        {
          "label": "Give your hand.",
          "answer": [
            1
          ]
        },
        {
          "label": "Is that OK?",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Kind and clear.",
      "form": "table"
    },
    {
      "id": "patient-talk.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which step?",
      "columns": [
        "introduce",
        "explain and ask",
        "pain"
      ],
      "rows": [
        {
          "label": "I'm Anu, your nurse today.",
          "answer": [
            0
          ]
        },
        {
          "label": "I'm going to take your temperature. Is that OK?",
          "answer": [
            1
          ]
        },
        {
          "label": "Where does it hurt?",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Steps.",
      "form": "table"
    },
    {
      "id": "patient-talk.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Plain or jargon?",
      "columns": [
        "plain",
        "jargon"
      ],
      "rows": [
        {
          "label": "high blood pressure",
          "answer": [
            0
          ]
        },
        {
          "label": "hypertension",
          "answer": [
            1
          ]
        },
        {
          "label": "a small tube in your vein",
          "answer": [
            0
          ]
        },
        {
          "label": "cannula",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Plain words.",
      "form": "table"
    },
    {
      "id": "patient-talk.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the missing word: *your full name and date of ___*.",
      "fields": [
        {
          "answers": [
            "birth"
          ],
          "format": "text"
        }
      ],
      "explanation": "*birth*.",
      "form": "fix"
    },
    {
      "id": "patient-talk.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I'm Anu, your nurse today."
      ],
      "explanation": "Introduction.",
      "form": "fix"
    },
    {
      "id": "patient-talk.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it polite and type it: *Give your hand.* (start *Could I see*)",
      "fields": [
        {
          "answers": [
            "Could I see your arm, please?",
            "Could I see your hand, please?",
            "Could I see your arm?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Polite.",
      "form": "fix"
    },
    {
      "id": "patient-talk.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it honest and type it: *Don't worry, nothing will happen.* (start *I'll check with*)",
      "fields": [
        {
          "answers": [
            "I'll check with the doctor and come back to you.",
            "I'll check with the doctor and come back within half an hour.",
            "I'll check with the doctor."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Honest.",
      "form": "fix"
    },
    {
      "id": "patient-talk.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "I'm going to take your blood pressure."
      ],
      "explanation": "Explaining.",
      "form": "fix"
    },
    {
      "id": "patient-talk.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Ask about pain and type it: (start *On a scale of*)",
      "fields": [
        {
          "answers": [
            "On a scale of 0 to 10, how bad is the pain?",
            "On a scale of 0 to 10, how bad is your pain?",
            "On a scale of zero to ten, how bad is the pain?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Pain scale.",
      "form": "fix"
    },
    {
      "id": "patient-talk.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What should you say when you first meet a patient? [2]",
      "modelAnswer": "Your name and role: I'm Anu, your nurse today.\nCheck their full name and date of birth.",
      "form": "short"
    },
    {
      "id": "patient-talk.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What should you do before any procedure? [2]",
      "modelAnswer": "Explain what you're going to do.\nAsk permission: Is that OK?",
      "form": "short"
    },
    {
      "id": "patient-talk.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "How should you reassure a worried patient honestly? [3]",
      "modelAnswer": "Don't promise what you can't control.\nSay what you'll do and when: I'll check with the doctor.\nCome back when you said you would.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

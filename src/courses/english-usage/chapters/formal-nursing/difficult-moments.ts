import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 38 (Formal: work pack: nursing and care). Difficult moments with patients and families.
// Communication only: follow your hospital's policies.

export const difficultMoments: Topic = {
  id: "difficult-moments",
  ...usageLesson("difficult-moments", {
    title: "Difficult moments: worried families and refusals",
    summary: "Staying calm and kind when it's hard: an angry or worried relative (listen first, name the feeling: I can see you're really worried about your mother; say what you can do and when), a patient who refuses care (find out why, explain simply, respect their choice, and tell the nurse in charge), questions you can't answer (That's a question for the doctor; I'll ask her to speak to you this afternoon), keeping private information private (I'm sorry, I can only share that with the patient's permission), asking for an interpreter instead of using family members for important conversations, and slips like Calm down!, It's not my fault, and promising things you can't control.",
    workshop: "Choose calm, kind replies, then respond to a worried relative with the coach.",
    notes: [
      {
        heading: "A worried or angry relative",
        text: "1. **Listen** without interrupting.\n2. **Name the feeling**: **I can see you're really worried about your mother.**\n3. **Say what you can do, and when**: **I'll ask the doctor to speak to you before 4 pm, and I'll check on her every hour.**\nNot *Calm down!* (it makes people angrier) or *It's not my fault.*",
      },
      {
        heading: "A patient who refuses care",
        text: "- Find out why: **Can you tell me what's worrying you about it?**\n- Explain simply what it's for, and what might happen without it.\n- **Respect their choice** if they understand and still say no, **record it**, and **tell the nurse in charge**.\n- Never force or trick.",
      },
      {
        heading: "Questions you can't answer",
        text: "- **That's a really important question, and the doctor is the best person to answer it. I'll ask her to speak to you this afternoon.**\n- **I don't know yet, but I'll find out and come back to you by 3.**\nThen keep the promise.",
      },
      {
        heading: "Privacy and interpreters",
        text: "- Information about a patient belongs to the patient: **I'm sorry, I can only share that with Mr Thomas's permission. Shall I ask him?**\n- For important conversations with a patient who doesn't speak English well, ask for a **professional interpreter**, not a child or another relative, if your hospital provides one.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Calm down!* → **I can see you're worried.**\n- *It's not my fault* → **I understand. Here's what I can do.**\n- Promising things you can't control: *She'll be home tomorrow*\n- Sharing a patient's details with relatives without permission\n- Using a child to interpret important news",
      },
    ],
    sheet: {
      definitions: [
        { term: "nurse in charge", meaning: "The senior nurse responsible for the ward on a shift." },
        { term: "interpreter", meaning: "A person who translates speech between languages." },
      ],
      points: ["Listen, name the feeling, say what you can do and when.", "Refusal: ask why, explain, respect, record, tell the nurse in charge.", "Privacy first; professional interpreters for important talks."],
      mistakes: ["Calm down!", "It's not my fault", "sharing without permission"],
      tip: "*I can see you're worried* calms more than *Calm down*.",
    },
    choose: [
      { name: "angry", question: "A relative shouts that nobody has told her anything. Best first words?", right: ["I can see you're really worried about your mother. Let me find out what I can.", "Yes: name the feeling."], wrong: [["Calm down!", "Makes it worse."], ["It's not my fault.", "Defensive."], ["Go and ask the doctor.", "Unhelpful."]] },
      { name: "privacy", question: "A neighbour of a patient asks about his diagnosis. You say:", right: ["I'm sorry, I can only share that with Mr Thomas's permission.", "Yes."], wrong: [["tell them everything", "Never without permission."], ["It's cancer, but don't tell anyone.", "Never."], ["Ask his wife, she'll tell you.", "Not your role."]] },
      { name: "refuse", question: "A patient refuses his evening tablets. First step?", right: ["Can you tell me what's worrying you about them?", "Yes: find out why."], wrong: [["hide the tablets in his food", "Never."], ["You must take them now!", "Forcing."], ["ignore it and leave", "Record and tell the nurse in charge."]] },
    ],
    talk: {
      task: "Mrs Joseph's **son** is upset: *\"My mother has been waiting all day and nobody has told us anything!\"* Respond calmly: listen, name the feeling, say what you'll do and by when, and offer something now.",
      seconds: [25, 60],
      ask: [
        "Son: My mother has been waiting all day and nobody has told us anything! This is ridiculous!",
      ],
      cues: [
        { label: "Name the feeling", hint: "*I can see you're…*" },
        { label: "Acknowledge", hint: "*You're right that…*" },
        { label: "What you'll do, by when", hint: "*I'll ask the doctor… before…*" },
        { label: "Something now", hint: "*In the meantime, …*" },
      ],
      parts: [
        { label: "Naming the feeling", pattern: /\bI can see you(?:'re| are)\b|\bI understand you(?:'re| are)\b/i, missing: "Name the feeling: *I can see you're really worried.*" },
        { label: "What you'll do, by when", pattern: /\bI'll\b[^.]*\b(?:by|before|within)\b/i, missing: "Say what you'll do and by when: *I'll… before 4 pm.*" },
      ],
      checklist: ["I didn't say *Calm down* or *It's not my fault*.", "I named the feeling.", "I said what I'll do, and by when.", "I offered something now.", "Calm and kind."],
      model: ["I can see you're really worried about your mother, and you've been waiting a long time. I'm sorry nobody has explained what's happening.", "I'll speak to the doctor now and ask her to come and talk to you both before four o'clock.", "In the meantime, I'll check your mother's pain and bring her some water. Is there anything else she needs right now?"],
    },
    teach: {
      prompt: "Teach it: how do you handle difficult moments with patients and families?",
      model: "With a worried or angry relative, listen first, name the feeling, like I can see you're really worried, and say what you'll do and by when; never say Calm down or It's not my fault. If a patient refuses care, ask why, explain simply, respect their choice, record it and tell the nurse in charge. If you can't answer a question, say who can and when you'll come back. Keep patient information private unless the patient agrees, and use a professional interpreter for important conversations.",
    },
    exam: {
      sort: { question: "Calming or not?", columns: ["calming", "not calming"], rows: [["I can see you're really worried.", 0], ["Calm down!", 1], ["I'll ask the doctor to see you before 4.", 0], ["It's not my fault.", 1]], why: "Name the feeling, say what you'll do." },
      tap: { question: "Tap the privacy mistake.", text: "Neighbour: *What's wrong with him?* Nurse: [He has a heart problem; he's quite serious.]", why: "Only with the patient's permission." },
      fix: { question: "Type the word for a person who translates speech between languages.", answers: ["interpreter"], why: "*interpreter*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "difficult-moments.p-angry",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "An angry relative shouts. Best first words?",
      "options": [
        {
          "text": "Calm down!",
          "feedback": "Makes it worse."
        },
        {
          "text": "Go away.",
          "feedback": "Never."
        },
        {
          "text": "I can see you're really worried about your mother.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's not my fault.",
          "feedback": "Defensive."
        }
      ]
    },
    {
      "id": "difficult-moments.p-cando",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "After naming the feeling, you should:",
      "options": [
        {
          "text": "leave",
          "feedback": "No."
        },
        {
          "text": "promise everything",
          "feedback": "Can't."
        },
        {
          "text": "argue",
          "feedback": "No."
        },
        {
          "text": "say what you can do and by when",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "difficult-moments.p-refuse",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A patient refuses his tablets. First step?",
      "options": [
        {
          "text": "force him",
          "feedback": "Never."
        },
        {
          "text": "ask what's worrying him",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "ignore it",
          "feedback": "Record and tell the nurse in charge."
        },
        {
          "text": "hide them in food",
          "feedback": "Never."
        }
      ]
    },
    {
      "id": "difficult-moments.p-privacy",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A neighbour asks about a patient's diagnosis. You:",
      "options": [
        {
          "text": "guess",
          "feedback": "No."
        },
        {
          "text": "ask the neighbour to read the notes",
          "feedback": "Never."
        },
        {
          "text": "say you can only share it with the patient's permission",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "tell them",
          "feedback": "Never without permission."
        }
      ]
    },
    {
      "id": "difficult-moments.p-interpreter",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "For important news to a patient with little English, use:",
      "options": [
        {
          "text": "louder English",
          "feedback": "No."
        },
        {
          "text": "guessing",
          "feedback": "No."
        },
        {
          "text": "their young child",
          "feedback": "Not for important news."
        },
        {
          "text": "a professional interpreter, if available",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "difficult-moments.p-unknown",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A relative asks a question only the doctor can answer. You say:",
      "options": [
        {
          "text": "I don't know.",
          "feedback": "Unhelpful alone."
        },
        {
          "text": "That's a question for the doctor; I'll ask her to speak to you this afternoon.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "guess an answer",
          "feedback": "Never."
        },
        {
          "text": "Don't ask me.",
          "feedback": "Rude."
        }
      ]
    },
    {
      "id": "difficult-moments.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the line that makes anger worse.",
      "text": "Relative: *Nobody tells us anything!* Nurse: [Calm down!]",
      "explanation": "*I can see you're worried.*",
      "form": "tap"
    },
    {
      "id": "difficult-moments.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the feeling named.",
      "text": "[I can see you're really worried.] I'll find the doctor.",
      "explanation": "Naming the feeling.",
      "form": "tap"
    },
    {
      "id": "difficult-moments.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the promise you can't keep.",
      "text": "[She'll definitely be home tomorrow.] Don't worry.",
      "explanation": "Don't promise.",
      "form": "tap"
    },
    {
      "id": "difficult-moments.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the privacy mistake.",
      "text": "Neighbour: *What's wrong with him?* Nurse: [He has a heart problem.]",
      "explanation": "Permission first.",
      "form": "tap"
    },
    {
      "id": "difficult-moments.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap what you'll do and when.",
      "text": "I'm sorry for the wait. [I'll ask the doctor to see you before 4 pm.]",
      "explanation": "What and when.",
      "form": "tap"
    },
    {
      "id": "difficult-moments.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the defensive line.",
      "text": "I understand you're upset, but [it's not my fault].",
      "explanation": "*Here's what I can do.*",
      "form": "tap"
    },
    {
      "id": "difficult-moments.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Calming or not?",
      "columns": [
        "calming",
        "not calming"
      ],
      "rows": [
        {
          "label": "I can see you're worried.",
          "answer": [
            0
          ]
        },
        {
          "label": "Calm down!",
          "answer": [
            1
          ]
        },
        {
          "label": "I'll ask the doctor before 4.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Calm.",
      "form": "table"
    },
    {
      "id": "difficult-moments.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Right or wrong with a refusal?",
      "columns": [
        "right",
        "wrong"
      ],
      "rows": [
        {
          "label": "asking why",
          "answer": [
            0
          ]
        },
        {
          "label": "hiding tablets in food",
          "answer": [
            1
          ]
        },
        {
          "label": "telling the nurse in charge",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Refusal.",
      "form": "table"
    },
    {
      "id": "difficult-moments.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Right or wrong?",
      "columns": [
        "right",
        "wrong"
      ],
      "rows": [
        {
          "label": "asking for a professional interpreter",
          "answer": [
            0
          ]
        },
        {
          "label": "using a child to interpret bad news",
          "answer": [
            1
          ]
        },
        {
          "label": "sharing details with the patient's permission",
          "answer": [
            0
          ]
        },
        {
          "label": "telling a neighbour the diagnosis",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Privacy and interpreting.",
      "form": "table"
    },
    {
      "id": "difficult-moments.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for a person who translates speech between languages.",
      "fields": [
        {
          "answers": [
            "interpreter"
          ],
          "format": "text"
        }
      ],
      "explanation": "*interpreter*.",
      "form": "fix"
    },
    {
      "id": "difficult-moments.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I can see you're really worried."
      ],
      "explanation": "Naming the feeling.",
      "form": "fix"
    },
    {
      "id": "difficult-moments.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it calming and type it: *Calm down!* (start *I can see you're*)",
      "fields": [
        {
          "answers": [
            "I can see you're really worried.",
            "I can see you're worried.",
            "I can see you're upset."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Name the feeling.",
      "form": "fix"
    },
    {
      "id": "difficult-moments.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Protect privacy and type it: (a neighbour asks; start *I'm sorry, I can only*)",
      "fields": [
        {
          "answers": [
            "I'm sorry, I can only share that with the patient's permission.",
            "I'm sorry, I can only share that with his permission."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Privacy.",
      "form": "fix"
    },
    {
      "id": "difficult-moments.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "I'll ask the doctor to speak to you this afternoon."
      ],
      "explanation": "What you'll do.",
      "form": "fix"
    },
    {
      "id": "difficult-moments.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Say what you'll do and type it: (doctor will see them before 4 pm; start *I'll ask*)",
      "fields": [
        {
          "answers": [
            "I'll ask the doctor to see you before 4 pm.",
            "I'll ask the doctor to speak to you before 4 pm.",
            "I'll ask the doctor to come before 4 pm."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "What and when.",
      "form": "fix"
    },
    {
      "id": "difficult-moments.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How should you respond to a worried, angry relative? [2]",
      "modelAnswer": "Listen first and name the feeling: I can see you're worried.\nSay what you'll do, and by when.",
      "form": "short"
    },
    {
      "id": "difficult-moments.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What should you do if a patient refuses care? [2]",
      "modelAnswer": "Ask why, explain simply, and respect their choice.\nRecord it and tell the nurse in charge.",
      "form": "short"
    },
    {
      "id": "difficult-moments.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three rules for difficult conversations on a ward. [3]",
      "modelAnswer": "Never say Calm down or It's not my fault.\nDon't promise what you can't control.\nKeep information private, and use a professional interpreter for important talks.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

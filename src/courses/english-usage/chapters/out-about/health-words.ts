import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 1 (Everyday words and phrases). At the doctor and the pharmacy.

export const healthWords: Topic = {
  id: "health-words",
  ...usageLesson("health-words", {
    title: "At the doctor: I have a fever, it hurts here",
    summary: "Five phrases for the doctor and the pharmacy: I have a fever / a headache / a cough, It hurts here, I've had it for two days, Do I need a prescription? and How often should I take it?; instructions like one tablet twice a day after food; and slips that come from translating word by word: I am having fever, eat the tablet, my stomach is paining and since two days.",
    notes: [
      {
        heading: "Five key phrases",
        text: "1. **I have a fever / a headache / a cough / a cold.**\n2. **It hurts here.** (point to the place)\n3. **I've had it for two days.**\n4. **Do I need a prescription?** (at the pharmacy)\n5. **How often should I take it?**",
      },
      {
        heading: "At the doctor",
        tone: "example",
        text: "**Doctor:** What's the problem?\n**Ravi:** I have a fever and a bad cough.\n**Doctor:** How long have you had it?\n**Ravi:** I've had it for three days. And my throat hurts.\n**Doctor:** Take one tablet twice a day, after food.\n**Ravi:** Thank you, Doctor.",
      },
      {
        heading: "Body and medicine words",
        text: "- **a stomach ache**, **a toothache**, **a sore throat**, **back pain**\n- **I feel dizzy** (the room is moving) / **I feel sick** (I may vomit)\n- **take** a tablet, medicine, syrup (not *eat* or *drink*)\n- **once / twice / three times a day**, **before / after food**",
      },
      {
        heading: "Don't translate word by word",
        tone: "tip",
        text: "- *I am having fever* → **I have a fever.** (no *-ing*; add *a*)\n- *eat the tablet* → **take the tablet**\n- *My stomach is paining* → **My stomach hurts.** / **I have a stomach ache.**\n- *since two days* → **for two days** (see Unit 4)\n- *body pain* → **My whole body aches.**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *I am having fever since two days.* → **I've had a fever for two days.**\n- *Eat this tablet after food.* → **Take this tablet after food.**\n- *My leg is paining.* → **My leg hurts.**\n- *Give medicine for cold.* → **Could I have something for a cold, please?**",
      },
    ],
    sheet: {
      definitions: [
        { term: "I have a fever / a cough", meaning: "Say what's wrong (with a)." },
        { term: "It hurts here.", meaning: "Show where the pain is." },
        { term: "I've had it for two days.", meaning: "Say how long." },
        { term: "take a tablet", meaning: "Not eat or drink." },
      ],
      points: ["I have a fever (not I am having fever).", "take medicine.", "for two days (not since)."],
      mistakes: ["I am having fever", "eat the tablet", "my stomach is paining", "since two days"],
      tip: "Practise phrases 1–3: you may need them when you feel too ill to think.",
    },
    choose: [
      { name: "fever", question: "Which is correct?", right: ["I have a fever.", "Yes."], wrong: [["I am having fever.", "No *-ing*, and needs *a*."], ["I have fever pain.", "Not natural."], ["Fever is coming for me.", "Not natural."]] },
      { name: "take", question: "The pharmacist explains your medicine. Which is natural?", right: ["Take one tablet twice a day.", "Yes."], wrong: [["Eat one tablet twice a day.", "Tablets are *taken*."], ["Drink one tablet twice a day.", "*take*."], ["Have one tablet two times daily eat.", "Not natural."]] },
      { name: "hurts", question: "Your stomach has a pain. Which is correct?", right: ["My stomach hurts.", "Yes."], wrong: [["My stomach is paining.", "*hurts* / *I have a stomach ache*."], ["My stomach is hurting pain.", "Not natural."], ["My stomach pains me badly paining.", "Not natural."]] },
    ],
    speak: {
      prompt: "Listen, then say each line. Point to the place when you say It hurts here.",
      lines: ["I have a fever and a bad cough.", "It hurts here.", "I've had it for two days.", "Do I need a prescription?", "How often should I take it?"],
    },
    orders: [
      { name: "ord1", question: "Put the words in order.", answers: ["I've had it for two days."], why: "*for* + a length of time." },
      { name: "ord2", question: "Put the words in order.", answers: ["How often should I take it?"], why: "*take* medicine." },
    ],
    message: {
      prompt: "A message to a manager about being ill. Tap every sentence with a **mistake**. There are 4.",
      segments: [
        ok("Good morning, Sir.", "Correct.", true),
        err(1, "I am having fever since yesterday.", "**I've had a fever since yesterday.**"),
        err(2, "My head is also paining a lot.", "**I also have a bad headache.**"),
        err(3, "The doctor said to eat these tablets for three days.", "**take these tablets**."),
        err(4, "So I can't able to come today.", "**So I can't come today.** / **I won't be able to come today.**"),
        ok("I'll keep you updated.", "Correct.", true),
      ],
      ideas: ["I am having fever → I've had a fever", "head is paining → I have a headache", "eat these tablets → take", "can't able to → can't / won't be able to"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *I am having fever.*", answers: ["I have a fever.", "I've got a fever."], why: "*I have a fever*." },
      { name: "fix2", question: "Correct the sentence and type it: *My back is paining since two days.*", answers: ["My back has been hurting for two days.", "My back has hurt for two days.", "I've had back pain for two days.", "I have had back pain for two days."], why: "*hurting* / *back pain*; *for two days*." },
    ],
    teach: {
      prompt: "Teach it: what can you say at the doctor or the pharmacy?",
      model: "Say what's wrong with I have a fever, a headache or a cough, not I am having fever. Show the place with It hurts here, and say My stomach hurts, not my stomach is paining. Say how long with I've had it for two days, using for, not since, with a length of time. At the pharmacy ask Do I need a prescription? and How often should I take it? Medicine is taken, not eaten or drunk: take one tablet twice a day after food.",
    },
    exam: {
      sort: { question: "Correct or wrong?", columns: ["Correct", "Wrong"], rows: [["I have a cough.", 0], ["I am having cough.", 1], ["Take the syrup at night.", 0], ["Drink the tablet at night.", 1]], why: "I have a…; take medicine." },
      tap: { question: "Tap the wrong word.", text: "[Eat] two tablets after dinner.", why: "*Take*." },
      fix: { question: "Correct the sentence and type it: *My tooth is paining.*", answers: ["My tooth hurts.", "I have a toothache.", "I've got a toothache.", "My tooth is hurting."], why: "*hurts* / *a toothache*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "health-words.p-cough",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I have cough pain.",
          "feedback": "Not natural."
        },
        {
          "text": "I have a bad cough.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Cough is coming.",
          "feedback": "Not natural."
        },
        {
          "text": "I am having bad cough.",
          "feedback": "No *-ing*; needs *a*."
        }
      ]
    },
    {
      "id": "health-words.p-tablet",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What do you do with a tablet?",
      "options": [
        {
          "text": "do it",
          "feedback": "Not natural."
        },
        {
          "text": "eat it",
          "feedback": "Tablets are *taken*."
        },
        {
          "text": "drink it",
          "feedback": "*take*."
        },
        {
          "text": "take it",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "health-words.p-for",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I've had a headache since two hours.",
          "feedback": "*since* + a starting point."
        },
        {
          "text": "I've had a headache for two hours.",
          "correct": true,
          "feedback": "Yes: *for* + a length of time."
        },
        {
          "text": "I am having headache from two hours.",
          "feedback": "Not correct."
        },
        {
          "text": "I have headache since two hours.",
          "feedback": "Not correct."
        }
      ]
    },
    {
      "id": "health-words.p-dizzy",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The room seems to move and you might fall. You feel:",
      "options": [
        {
          "text": "sore",
          "feedback": "That's a pain."
        },
        {
          "text": "hungry",
          "feedback": "That's needing food."
        },
        {
          "text": "dizzy",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "sleepy",
          "feedback": "That's tired."
        }
      ]
    },
    {
      "id": "health-words.p-prescription",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "At the pharmacy, you want to know if you need a doctor's note. Best question?",
      "options": [
        {
          "text": "Do I need a prescription?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Prescription is needed or not?",
          "feedback": "Not natural."
        },
        {
          "text": "Is it prescription?",
          "feedback": "Not clear."
        },
        {
          "text": "Need prescription?",
          "feedback": "Not a full question."
        }
      ]
    },
    {
      "id": "health-words.p-hurts",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Your knee has a pain. Which is natural?",
      "options": [
        {
          "text": "My knee is hurting me paining.",
          "feedback": "Not natural."
        },
        {
          "text": "My knee is paining.",
          "feedback": "Say *hurts*."
        },
        {
          "text": "Knee pain is coming.",
          "feedback": "Not natural."
        },
        {
          "text": "My knee hurts.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "health-words.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "[Eat] this tablet after lunch.",
      "explanation": "*Take*.",
      "form": "tap"
    },
    {
      "id": "health-words.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word to change.",
      "text": "I am [having] fever.",
      "explanation": "*I have a fever*.",
      "form": "tap"
    },
    {
      "id": "health-words.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "I've had this cough [since] three days.",
      "explanation": "*for* three days.",
      "form": "tap"
    },
    {
      "id": "health-words.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word to change.",
      "text": "My back is [paining] a lot.",
      "explanation": "*My back hurts a lot.*",
      "form": "tap"
    },
    {
      "id": "health-words.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "[Drink] one tablet twice a day.",
      "explanation": "*Take*.",
      "form": "tap"
    },
    {
      "id": "health-words.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word to change.",
      "text": "Doctor, my whole [body] is paining.",
      "explanation": "*My whole body aches.*",
      "form": "tap"
    },
    {
      "id": "health-words.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Correct or wrong?",
      "columns": [
        "Correct",
        "Wrong"
      ],
      "rows": [
        {
          "label": "I have a cold.",
          "answer": [
            0
          ]
        },
        {
          "label": "I am having cold.",
          "answer": [
            1
          ]
        },
        {
          "label": "It hurts here.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "I have a…; it hurts.",
      "form": "table"
    },
    {
      "id": "health-words.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "for or since?",
      "columns": [
        "for",
        "since"
      ],
      "rows": [
        {
          "label": "___ two days",
          "answer": [
            0
          ]
        },
        {
          "label": "___ Monday",
          "answer": [
            1
          ]
        },
        {
          "label": "___ a week",
          "answer": [
            0
          ]
        },
        {
          "label": "___ yesterday",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "for a length of time; since a starting point.",
      "form": "table"
    },
    {
      "id": "health-words.p-sort-d",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Which word fits?",
      "columns": [
        "a sore throat",
        "dizzy",
        "a prescription"
      ],
      "rows": [
        {
          "label": "it hurts to swallow",
          "answer": [
            0
          ]
        },
        {
          "label": "the room is moving",
          "answer": [
            1
          ]
        },
        {
          "label": "the doctor's note for medicine",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Health words.",
      "form": "table"
    },
    {
      "id": "health-words.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *I am having cold.*",
      "fields": [
        {
          "answers": [
            "I have a cold.",
            "I've got a cold."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*I have a cold*.",
      "form": "fix"
    },
    {
      "id": "health-words.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "It hurts here."
      ],
      "explanation": "*It hurts here.* Point to the place.",
      "form": "fix"
    },
    {
      "id": "health-words.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *Eat these tablets after food.*",
      "fields": [
        {
          "answers": [
            "Take these tablets after food."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Take*.",
      "form": "fix"
    },
    {
      "id": "health-words.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *My leg is paining.*",
      "fields": [
        {
          "answers": [
            "My leg hurts.",
            "My leg is hurting.",
            "I have a pain in my leg."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*hurts*.",
      "form": "fix"
    },
    {
      "id": "health-words.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Take one tablet twice a day."
      ],
      "explanation": "*Take* medicine; *twice a day*.",
      "form": "fix"
    },
    {
      "id": "health-words.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *I am having fever since three days.*",
      "fields": [
        {
          "answers": [
            "I've had a fever for three days.",
            "I have had a fever for three days."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*I've had a fever for three days*.",
      "form": "fix"
    },
    {
      "id": "health-words.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two sentences you could say to a doctor. [2]",
      "modelAnswer": "I have a fever and a cough.\nIt hurts here (or I've had it for two days).",
      "form": "short"
    },
    {
      "id": "health-words.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is *eat the tablet* wrong in English? [2]",
      "modelAnswer": "In English, medicine is taken, not eaten or drunk.\nSay take the tablet.",
      "form": "short"
    },
    {
      "id": "health-words.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Correct three sentences: *I am having fever*, *my stomach is paining*, *since two days*. [3]",
      "modelAnswer": "I am having fever becomes I have a fever.\nMy stomach is paining becomes My stomach hurts (or I have a stomach ache).\nSince two days becomes for two days.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

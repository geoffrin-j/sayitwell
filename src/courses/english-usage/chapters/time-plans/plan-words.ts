import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 1 (Everyday words and phrases). Making, changing and cancelling plans.

export const planWords: Topic = {
  id: "plan-words",
  ...usageLesson("plan-words", {
    title: "Making plans: Are you free on Saturday?",
    summary: "Five phrases for making and changing plans: Are you free on Saturday?, How about 6 pm?, Let's meet at the bus stand, Sorry, I can't make it and Can we make it Sunday instead?; saying yes and no kindly; and slips like I can't able to come, I will come sure, 6 o'clock evening and Let us meet at bus stand.",
    notes: [
      {
        heading: "Five key phrases",
        text: "1. **Are you free on** Saturday? = can you meet?\n2. **How about** 6 pm? = I suggest 6 pm\n3. **Let's meet at** the bus stand.\n4. **Sorry, I can't make it.** = I can't come\n5. **Can we make it** Sunday **instead?** = change the day",
      },
      {
        heading: "Making a plan",
        tone: "example",
        text: "**Sana:** Are you free on Saturday?\n**Anu:** Yes! What do you have in mind?\n**Sana:** A film. How about the 6 pm show?\n**Anu:** Sounds good. Let's meet at the bus stand at 5:30.\n*(Friday night)*\n**Anu:** Sorry, I can't make it tomorrow. Can we make it Sunday instead?\n**Sana:** No problem. Sunday works.",
      },
      {
        heading: "Saying yes and no kindly",
        text: "- Yes: **Sounds good.** / **Sure, I'd love to.** / **That works for me.**\n- Maybe: **Let me check and get back to you.**\n- No: **Sorry, I can't make it.** / **I'd love to, but I'm busy that day.** (a reason helps)\n- Times: **at 6 pm** / **at six in the evening** (not *6 o'clock evening*)",
      },
      {
        heading: "Can't or not able to",
        tone: "tip",
        text: "Use **can't** or **not able to**, not both:\n- *I can't able to come.* ✗\n- **I can't come.** ✓ / **I'm not able to come.** ✓ / **I won't be able to come.** ✓\nAnd *sure* goes before the verb: **I'll definitely come.** / **I'll be there for sure.**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *I can't able to come.* → **I can't come.** / **I won't be able to come.**\n- *I will come sure.* → **I'll definitely come.**\n- *Let us meet at 6 o'clock evening.* → **Let's meet at 6 pm.** / **at six in the evening**\n- *Can we prepone to Friday?* → **Can we make it Friday instead?** / **bring it forward** (see Unit 20)",
      },
    ],
    sheet: {
      definitions: [
        { term: "Are you free on…?", meaning: "Can you meet then?" },
        { term: "How about…?", meaning: "Suggest a time or place." },
        { term: "I can't make it.", meaning: "I can't come." },
        { term: "Can we make it … instead?", meaning: "Change the day or time." },
      ],
      points: ["can't OR not able to, never both.", "at 6 pm / at six in the evening.", "Give a short reason when you say no."],
      mistakes: ["I can't able to come", "I will come sure", "6 o'clock evening"],
      tip: "Plan your next meeting with a friend in English, by message.",
    },
    choose: [
      { name: "free", question: "You want to meet a friend this weekend. Best question?", right: ["Are you free on Saturday?", "Yes."], wrong: [["Are you free in Saturday?", "*on* Saturday."], ["You are free Saturday?", "Not a proper question."], ["Saturday free you?", "Not natural."]] },
      { name: "able", question: "Which is correct?", right: ["Sorry, I won't be able to come.", "Yes."], wrong: [["Sorry, I can't able to come.", "Use *can't* or *able to*, not both."], ["Sorry, I not able to come.", "Needs *am*: *I'm not able to*."], ["Sorry, I can't able come.", "Not correct."]] },
      { name: "change", question: "You can't meet on Friday. Best way to change it?", right: ["Can we make it Saturday instead?", "Yes."], wrong: [["Can we prepone to Thursday instead Saturday?", "Not natural."], ["Friday cancel, Saturday ok?", "Too blunt."], ["We will do Saturday sure.", "Not natural."]] },
    ],
    speak: {
      prompt: "Listen, then say each line. Then plan a real meeting with a friend, out loud.",
      lines: ["Are you free on Saturday?", "How about six in the evening?", "Let's meet at the bus stand.", "Sorry, I can't make it.", "Can we make it Sunday instead?"],
    },
    orders: [
      { name: "ord1", question: "Put the words in order.", answers: ["Are you free on Saturday?"], why: "*Are you free on…?*" },
      { name: "ord2", question: "Put the words in order.", answers: ["Can we make it Sunday instead?"], why: "*Can we make it … instead?*" },
    ],
    message: {
      prompt: "Messages about a weekend plan. Tap every message with a **mistake**. There are 4.",
      segments: [
        ok("Arun: Are you free on Sunday? Let's play badminton.", "Correct.", true),
        err(1, "Vinod: Yes, I will come sure!", "**Yes, I'll definitely come!**", true),
        err(2, "Arun: Let us meet at 7 o'clock morning.", "**Let's meet at 7 am.** / **at seven in the morning**", true),
        ok("Vinod: Sounds good.", "Correct.", true),
        err(3, "Vinod (Saturday night): Sorry, I can't able to come tomorrow.", "**Sorry, I can't come tomorrow.**", true),
        err(4, "Vinod: Can we prepone to today evening?", "**Can we make it this evening instead?**", true),
      ],
      ideas: ["I will come sure → I'll definitely come", "7 o'clock morning → 7 am", "can't able to → can't", "prepone to today evening → make it this evening instead"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *I can't able to come.*", answers: ["I can't come.", "I cannot come.", "I'm not able to come.", "I am not able to come.", "I won't be able to come."], why: "*can't* or *not able to*." },
      { name: "fix2", question: "Correct the sentence and type it: *Let us meet at 6 o'clock evening.*", answers: ["Let's meet at 6 pm.", "Let's meet at six in the evening.", "Let's meet at 6 in the evening.", "Let us meet at 6 pm.", "Let us meet at six in the evening."], why: "*at 6 pm* / *at six in the evening*." },
    ],
    talk: {
      task: "Your friend invites you to the cinema on **Saturday**. You can't go. Listen, then say sorry, give a short reason, and suggest **Sunday** with a time and a place.",
      seconds: [15, 40],
      ask: [
        "Meera: Hi! Are you free on Saturday evening? There's a new film at the cinema in town.",
      ],
      cues: [
        { label: "Thanks + sorry", hint: "*Thanks! Sorry, I can't make it on Saturday.*" },
        { label: "Reason", hint: "*I have a family function.*" },
        { label: "Another day", hint: "*Can we make it Sunday instead?*" },
        { label: "Time and place", hint: "*How about 6 pm? Let's meet at the bus stand.*" },
      ],
      parts: [
        { label: "Sorry", pattern: /\b(?:sorry|can't make it)\b/i, missing: "Say sorry: *Sorry, I can't make it.*" },
        { label: "Sunday", pattern: /\bSunday\b/i, missing: "Suggest Sunday instead." },
        { label: "A time", pattern: /\b(?:\d{1,2}(?:[:.]\d{2})?\s*(?:pm|am|o'clock)|(?:five|six|seven|eight)\s*(?:pm|o'clock|thirty))\b/i, missing: "Suggest a time: *How about 6 pm?*" },
      ],
      checklist: ["I thanked her and said sorry.", "A short reason.", "I suggested Sunday, a time and a place.", "No *I can't able to*."],
      model: ["Thanks for asking! Sorry, I can't make it on Saturday. I have a family function.", "Can we make it Sunday instead?", "How about 6 pm? Let's meet at the bus stand."],
    },
    teach: {
      prompt: "Teach it: how do you make and change plans in English?",
      model: "Ask Are you free on Saturday? Suggest a time with How about 6 pm? and a place with Let's meet at the bus stand. Say yes with Sounds good. If you can't come, say Sorry, I can't make it, and change the plan with Can we make it Sunday instead? Use can't or not able to, never both: I can't come or I won't be able to come. Say at 6 pm or at six in the evening, and I'll definitely come, not I will come sure.",
    },
    exam: {
      sort: { question: "Yes or no?", columns: ["yes", "no"], rows: [["Sounds good.", 0], ["Sorry, I can't make it.", 1], ["That works for me.", 0], ["I'd love to, but I'm busy.", 1]], why: "Accepting or saying no kindly." },
      tap: { question: "Tap the extra word.", text: "Sorry, I can't [able] to join you tonight.", why: "*I can't join you tonight.*" },
      fix: { question: "Correct the sentence and type it: *I will come sure.*", answers: ["I'll definitely come.", "I will definitely come.", "I'll be there for sure.", "I'll come for sure.", "I will come for sure.", "I'll definitely be there."], why: "*definitely* / *for sure*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "plan-words.p-free",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Are you free on Friday?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Friday you free?",
          "feedback": "Not natural."
        },
        {
          "text": "Are you free in Friday?",
          "feedback": "*on* Friday."
        },
        {
          "text": "You are free Friday?",
          "feedback": "Not a proper question."
        }
      ]
    },
    {
      "id": "plan-words.p-make",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*I can't make it* means:",
      "options": [
        {
          "text": "I can't build it.",
          "feedback": "Not here."
        },
        {
          "text": "I can't come.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I can't cook it.",
          "feedback": "Not here."
        },
        {
          "text": "I don't understand.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "plan-words.p-able",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I can't able to come tomorrow.",
          "feedback": "Not both."
        },
        {
          "text": "I not able come tomorrow.",
          "feedback": "Not correct."
        },
        {
          "text": "I can't be able come tomorrow.",
          "feedback": "Not correct."
        },
        {
          "text": "I won't be able to come tomorrow.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "plan-words.p-time",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Let's meet at six in the evening.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Let's meet on 6 pm.",
          "feedback": "*at* 6 pm."
        },
        {
          "text": "Let's meet at 6 o'clock evening.",
          "feedback": "*at six in the evening* / *6 pm*."
        },
        {
          "text": "Let's meet at evening 6.",
          "feedback": "Not natural."
        }
      ]
    },
    {
      "id": "plan-words.p-instead",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "You can't meet on Tuesday. Best message?",
      "options": [
        {
          "text": "Can we prepone to Monday instead Tuesday?",
          "feedback": "Not natural."
        },
        {
          "text": "Sorry, can we make it Wednesday instead?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Tuesday cancel.",
          "feedback": "Too blunt."
        },
        {
          "text": "I will come sure Wednesday.",
          "feedback": "Not natural."
        }
      ]
    },
    {
      "id": "plan-words.p-sure",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I will come sure.",
          "feedback": "*definitely* / *for sure*."
        },
        {
          "text": "I'll definitely be there.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Sure I will come sure.",
          "feedback": "Not natural."
        },
        {
          "text": "I will sure come definitely.",
          "feedback": "Not natural."
        }
      ]
    },
    {
      "id": "plan-words.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "Are you free [in] Sunday?",
      "explanation": "*on* Sunday.",
      "form": "tap"
    },
    {
      "id": "plan-words.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the extra word.",
      "text": "I can't [able] to come.",
      "explanation": "*I can't come.*",
      "form": "tap"
    },
    {
      "id": "plan-words.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word to change.",
      "text": "I will come [sure].",
      "explanation": "*I'll definitely come.*",
      "form": "tap"
    },
    {
      "id": "plan-words.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word to change.",
      "text": "Let's meet at 7 o'clock [evening].",
      "explanation": "*7 pm* / *seven in the evening*.",
      "form": "tap"
    },
    {
      "id": "plan-words.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word to change for an international friend.",
      "text": "Can we [prepone] lunch to 12?",
      "explanation": "*make it 12 instead* / *bring it forward*.",
      "form": "tap"
    },
    {
      "id": "plan-words.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "Sorry, I can't [do] it tomorrow; can we meet Friday?",
      "explanation": "*make it*.",
      "form": "tap"
    },
    {
      "id": "plan-words.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Yes or no?",
      "columns": [
        "yes",
        "no"
      ],
      "rows": [
        {
          "label": "Sounds good.",
          "answer": [
            0
          ]
        },
        {
          "label": "Sorry, I can't make it.",
          "answer": [
            1
          ]
        },
        {
          "label": "That works for me.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Accepting or saying no.",
      "form": "table"
    },
    {
      "id": "plan-words.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Correct or wrong?",
      "columns": [
        "Correct",
        "Wrong"
      ],
      "rows": [
        {
          "label": "I can't come.",
          "answer": [
            0
          ]
        },
        {
          "label": "I can't able to come.",
          "answer": [
            1
          ]
        },
        {
          "label": "I won't be able to come.",
          "answer": [
            0
          ]
        },
        {
          "label": "I not able to come.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "can't or not able to.",
      "form": "table"
    },
    {
      "id": "plan-words.p-sort-d",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Which phrase fits?",
      "columns": [
        "How about…?",
        "Can we make it … instead?",
        "Let me get back to you."
      ],
      "rows": [
        {
          "label": "suggest a time",
          "answer": [
            0
          ]
        },
        {
          "label": "change the day",
          "answer": [
            1
          ]
        },
        {
          "label": "you need to check first",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Plan phrases.",
      "form": "table"
    },
    {
      "id": "plan-words.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *I can't able to come.*",
      "fields": [
        {
          "answers": [
            "I can't come.",
            "I cannot come.",
            "I'm not able to come.",
            "I am not able to come.",
            "I won't be able to come."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Not both.",
      "form": "fix"
    },
    {
      "id": "plan-words.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "How about six in the evening?"
      ],
      "explanation": "*How about…?* suggests a time.",
      "form": "fix"
    },
    {
      "id": "plan-words.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *Let us meet at 5 o'clock evening.*",
      "fields": [
        {
          "answers": [
            "Let's meet at 5 pm.",
            "Let's meet at five in the evening.",
            "Let's meet at 5 in the evening.",
            "Let us meet at 5 pm.",
            "Let us meet at five in the evening."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*5 pm* / *five in the evening*.",
      "form": "fix"
    },
    {
      "id": "plan-words.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *I will come sure.*",
      "fields": [
        {
          "answers": [
            "I'll definitely come.",
            "I will definitely come.",
            "I'll come for sure.",
            "I will come for sure.",
            "I'll be there for sure.",
            "I'll definitely be there."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*definitely* / *for sure*.",
      "form": "fix"
    },
    {
      "id": "plan-words.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Sorry, I can't make it tomorrow."
      ],
      "explanation": "*I can't make it* = I can't come.",
      "form": "fix"
    },
    {
      "id": "plan-words.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Write a kind no and a new day, and type it: (you can't come on Saturday; suggest Sunday)",
      "fields": [
        {
          "answers": [
            "Sorry, I can't make it on Saturday. Can we make it Sunday instead?",
            "Sorry, I can't make it. Can we make it Sunday instead?",
            "Sorry, I can't come on Saturday. Can we make it Sunday instead?",
            "Sorry, I can't make it on Saturday. How about Sunday?",
            "Sorry, I can't make it. How about Sunday?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Say sorry, then suggest a new day.",
      "form": "fix"
    },
    {
      "id": "plan-words.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give a phrase to ask if someone can meet, and one to suggest a time. [2]",
      "modelAnswer": "To ask: Are you free on Saturday?\nTo suggest a time: How about 6 pm?",
      "form": "short"
    },
    {
      "id": "plan-words.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is *I can't able to come* wrong? Give two correct versions. [2]",
      "modelAnswer": "Can't and able to mean the same, so you use only one.\nI can't come, or I won't be able to come.",
      "form": "short"
    },
    {
      "id": "plan-words.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Write a short message that cancels a plan kindly and suggests another day. [3]",
      "modelAnswer": "Sorry, I can't make it on Saturday.\nSomething has come up at work (a short reason).\nCan we make it Sunday instead?",
      "form": "short"
    },
  ],
  // practice-bank:end
};

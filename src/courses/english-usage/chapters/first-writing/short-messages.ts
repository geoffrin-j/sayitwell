import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 8 (Longer sentences and stories), gap check 4. First writing: short messages and notes.

export const shortMessages: Topic = {
  id: "short-messages",
  ...usageLesson("short-messages", {
    title: "Short messages: running late, thanks, a quick note",
    summary: "Writing the short messages people send every day, clearly and politely: say the main thing first (Running 10 minutes late, sorry!), add one detail or reason, ask or say what happens next, and sign off (See you soon / Thanks!); a note to a neighbour or a family member; full words, not text-speak, when you don't know the person well (pls, u, k), one question mark, not ???, and slips like I am coming late, Kindly revert and Ok k.",
    workshop: "Choose clear messages, fix the slips, then write your own message.",
    notes: [
      {
        heading: "Main thing first",
        text: "People read messages on a small screen, fast. Put the main point in the **first line**:\n- **Running 10 minutes late, sorry!** The bus is stuck in traffic. See you at 6:10.\n- **Can you buy milk on the way home?** We've run out.\n- **Thanks so much for the lift today!** You saved me a long walk.",
      },
      {
        heading: "Four small parts",
        text: "1. **The main thing**: *I'll be late.* / *Can you…?* / *Thank you for…*\n2. **One detail or reason**: *The bus broke down.*\n3. **What happens next**: *I'll be there by 6:30.* / *Let me know.*\n4. **A friendly close**: *See you soon!* / *Thanks!* / your name on a note",
      },
      {
        heading: "A note to a neighbour or family",
        text: "A paper note or a message to someone you don't know well is a little more careful:\n*Hello, I'm Anu from flat 4B. A parcel for you was left with me today. I'm home after 6 pm. Thanks, Anu*\nUse full words: **please**, **you**, **thanks**, not *pls*, *u*, *thx*.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *I am coming late* → **I'll be late.** / **Running late, sorry!**\n- *Kindly revert* → **Let me know.** / **Could you reply when you can?**\n- *Ok k* / *K* (can sound cold) → **Okay, thanks!**\n- *Where are you???* → **Where are you?**\n- *pls send asap* to a neighbour → **Could you send it when you can, please?**",
      },
    ],
    sheet: {
      definitions: [{ term: "text-speak", meaning: "Short forms like pls, u, thx: fine with close friends only." }],
      points: ["Main thing first.", "Detail, next step, friendly close.", "Full words with people you don't know well."],
      mistakes: ["I am coming late", "Kindly revert", "???"],
      tip: "Read it once before you send it.",
    },
    choose: [
      { name: "first", question: "You'll be 15 minutes late to meet a friend. Best first line?", right: ["Running 15 minutes late, sorry!", "Yes: the main thing first."], wrong: [["Hi, so today I left home and then…", "The main point is buried."], ["I am coming late.", "Not natural."], ["???", "Says nothing."]] },
      { name: "neighbour", question: "Which note to a new neighbour is best?", right: ["Hello, I'm Anu from 4B. Your parcel is with me. I'm home after 6 pm. Thanks, Anu", "Yes: clear and polite."], wrong: [["Parcel with me. Come.", "Too short and rude."], ["hi pls collect ur parcel thx", "Text-speak with someone new."], ["Kindly revert regarding parcel.", "Stiff and unclear."]] },
      { name: "reply", question: "Your friend asks you to bring snacks. Warm reply?", right: ["Sure, I'll bring some chips!", "Yes."], wrong: [["K", "Can sound cold."], ["Ok k.", "Can sound cold."], ["Noted.", "Too formal for a friend."]] },
    ],
    write: {
      task: "Write a message (20–50 words) to your friend **Ravi**. You're meeting at the **cinema at 6 pm**, but you'll be **20 minutes late** because your **bus broke down**. Say when you'll get there and suggest what he can do.",
      target: [20, 50],
      frame: [
        { label: "Main thing", hint: "*Running 20 minutes late, sorry!*" },
        { label: "Reason", hint: "*My bus broke down.*" },
        { label: "Next", hint: "*I'll be there by 6:20.* *Go in…*" },
        { label: "Close", hint: "*See you soon!*" },
      ],
      parts: [
        { label: "Late", pattern: /\blate\b/i, missing: "Say you'll be late in the first line." },
        { label: "Reason", pattern: /\b(?:bus|broke|broken)\b/i, missing: "Give the reason: the bus broke down." },
        { label: "When", pattern: /\b(?:6[:.]20|twenty past six|by 6)/i, missing: "Say when you'll get there: by 6:20." },
      ],
      checklist: ["The main thing is in the first line.", "One reason.", "When I'll arrive, and a suggestion.", "A friendly close.", "No ??? or !!!"],
      model: ["Hi Ravi, running 20 minutes late, sorry! My bus broke down near the market. I'll be there by 6:20. Could you get the tickets and wait inside? See you soon!"],
    },
    teach: {
      prompt: "Teach it: how do you write a good short message?",
      model: "Put the main thing in the first line, because people read messages fast: Running late, sorry! or Can you buy milk? Then give one detail or reason, say what happens next, and close in a friendly way: See you soon, or Thanks. With people you don't know well, like a new neighbour, use full words such as please and you, not pls and u. Avoid I am coming late, Kindly revert, K, and ???.",
    },
    exam: {
      sort: { question: "Fine for a message to a new neighbour, or not?", columns: ["fine", "not fine"], rows: [["Could you call me when you're free?", 0], ["pls call asap", 1], ["Thanks so much!", 0], ["Kindly revert.", 1]], why: "Clear, polite, full words." },
      tap: { question: "Tap the unnatural part.", text: "Hi Meera, [I am coming late] for the meeting.", why: "*I'll be late*." },
      fix: { question: "Make it warm and type it: *K.* (reply to a friend's invitation; start *Okay*)", answers: ["Okay, thanks!", "Okay, see you there!", "Okay, sounds good!", "Okay, great!"], why: "Warmer than *K*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "short-messages.p-first",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What goes in the first line of a short message?",
      "options": [
        {
          "text": "a long greeting",
          "feedback": "Main thing first."
        },
        {
          "text": "the weather",
          "feedback": "No."
        },
        {
          "text": "your full name and address",
          "feedback": "No."
        },
        {
          "text": "the main thing",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "short-messages.p-late",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "You'll be late. Best message?",
      "options": [
        {
          "text": "Hi, so this morning I woke up and…",
          "feedback": "Point buried."
        },
        {
          "text": "Running 10 minutes late, sorry! See you at 6:10.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Late.",
          "feedback": "Too short."
        },
        {
          "text": "I am coming late.",
          "feedback": "Not natural."
        }
      ]
    },
    {
      "id": "short-messages.p-neighbour",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Writing to a new neighbour, which is best?",
      "options": [
        {
          "text": "Could you call me when you're free, please?",
          "correct": true,
          "feedback": "Yes: full words."
        },
        {
          "text": "Kindly revert.",
          "feedback": "Stiff."
        },
        {
          "text": "Call me.",
          "feedback": "Too direct."
        },
        {
          "text": "pls call asap",
          "feedback": "Text-speak."
        }
      ]
    },
    {
      "id": "short-messages.p-k",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why can *K* be a bad reply?",
      "options": [
        {
          "text": "It's too long.",
          "feedback": "No."
        },
        {
          "text": "It's too formal.",
          "feedback": "No."
        },
        {
          "text": "It's a spelling mistake.",
          "feedback": "Not the point."
        },
        {
          "text": "It can sound cold or annoyed.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "short-messages.p-parts",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is NOT one of the four parts of a short message?",
      "options": [
        {
          "text": "a friendly close",
          "feedback": "It is a part."
        },
        {
          "text": "your whole life story",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "the main thing",
          "feedback": "It is a part."
        },
        {
          "text": "one detail or reason",
          "feedback": "It is a part."
        }
      ]
    },
    {
      "id": "short-messages.p-question",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Where are you?",
          "correct": true,
          "feedback": "Yes: one question mark."
        },
        {
          "text": "Where you are?",
          "feedback": "Order."
        },
        {
          "text": "Where are you!!!",
          "feedback": "No."
        },
        {
          "text": "Where are you???",
          "feedback": "One is enough."
        }
      ]
    },
    {
      "id": "short-messages.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the unnatural part.",
      "text": "Hi, [I am coming late] today.",
      "explanation": "*I'll be late*.",
      "form": "tap"
    },
    {
      "id": "short-messages.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the text-speak.",
      "text": "Hello, I'm your new neighbour. [pls] call me.",
      "explanation": "*please*.",
      "form": "tap"
    },
    {
      "id": "short-messages.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the office phrase that doesn't fit a friend.",
      "text": "Hi Ravi, about the party, [kindly revert].",
      "explanation": "*Let me know!*",
      "form": "tap"
    },
    {
      "id": "short-messages.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the main thing.",
      "text": "Hi! [Can you buy milk on the way home?] We've run out. Thanks!",
      "explanation": "Main thing first.",
      "form": "tap"
    },
    {
      "id": "short-messages.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the part to fix.",
      "text": "Where are you[???]",
      "explanation": "One question mark.",
      "form": "tap"
    },
    {
      "id": "short-messages.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the friendly close.",
      "text": "Running late, sorry! The bus broke down. [See you soon!]",
      "explanation": "A friendly close.",
      "form": "tap"
    },
    {
      "id": "short-messages.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Good message habit or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "main thing first",
          "answer": [
            0
          ]
        },
        {
          "label": "text-speak to a stranger",
          "answer": [
            1
          ]
        },
        {
          "label": "a friendly close",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "short-messages.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which part of the message?",
      "columns": [
        "main thing",
        "reason",
        "next step"
      ],
      "rows": [
        {
          "label": "Running late, sorry!",
          "answer": [
            0
          ]
        },
        {
          "label": "The bus broke down.",
          "answer": [
            1
          ]
        },
        {
          "label": "I'll be there by 6:20.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Four parts.",
      "form": "table"
    },
    {
      "id": "short-messages.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Fine to a new neighbour, or not?",
      "columns": [
        "fine",
        "not fine"
      ],
      "rows": [
        {
          "label": "Thanks so much!",
          "answer": [
            0
          ]
        },
        {
          "label": "thx",
          "answer": [
            1
          ]
        },
        {
          "label": "Could you let me know?",
          "answer": [
            0
          ]
        },
        {
          "label": "Kindly revert.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Full words, plain and polite.",
      "form": "table"
    },
    {
      "id": "short-messages.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct it and type it: *I am coming late.* (start *I'll*)",
      "fields": [
        {
          "answers": [
            "I'll be late.",
            "I'll be a bit late."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*I'll be late*.",
      "form": "fix"
    },
    {
      "id": "short-messages.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Running ten minutes late, sorry!"
      ],
      "explanation": "Main thing first.",
      "form": "fix"
    },
    {
      "id": "short-messages.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it plain and type it: *Kindly revert.* (start *Let me*)",
      "fields": [
        {
          "answers": [
            "Let me know.",
            "Let me know, please.",
            "Let me know when you can."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Let me know.*",
      "form": "fix"
    },
    {
      "id": "short-messages.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it polite and type it: *pls send asap* (to a neighbour; start *Could you*)",
      "fields": [
        {
          "answers": [
            "Could you send it when you can, please?",
            "Could you send it soon, please?",
            "Could you please send it when you can?",
            "Could you send it as soon as possible, please?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Full words, polite.",
      "form": "fix"
    },
    {
      "id": "short-messages.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Could you buy some milk on the way home?"
      ],
      "explanation": "A request.",
      "form": "fix"
    },
    {
      "id": "short-messages.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it warm and type it: *K.* (reply to a friend's invitation; start *Okay*)",
      "fields": [
        {
          "answers": [
            "Okay, thanks!",
            "Okay, see you there!",
            "Okay, sounds good!",
            "Okay, great!"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Warmer.",
      "form": "fix"
    },
    {
      "id": "short-messages.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What are the four parts of a short message? [2]",
      "modelAnswer": "The main thing, then one detail or reason.\nWhat happens next, then a friendly close.",
      "form": "short"
    },
    {
      "id": "short-messages.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why put the main thing first? [2]",
      "modelAnswer": "People read messages fast on a small screen.\nThey should know what you want from the first line.",
      "form": "short"
    },
    {
      "id": "short-messages.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Write a message to a friend: you'll be late for lunch because of traffic. [3]",
      "modelAnswer": "Running about 15 minutes late, sorry!\nThe traffic near the bridge is terrible.\nI'll be there by 1:15. See you soon!",
      "form": "short"
    },
  ],
  // practice-bank:end
};

import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 1 (Everyday words and phrases). Greetings and small replies, learnt as whole chunks.

export const everydayChunks: Topic = {
  id: "everyday-chunks",
  ...usageLesson("everyday-chunks", {
    title: "Hello, how's it going? Small everyday phrases",
    summary: "Five short phrases people use every day, learnt as whole pieces: How's it going?, Not bad, thanks. And you?, No problem, I'm on my way and See you later; plus good morning, good evening and good night used at the right time, and slips like saying Good night when you arrive, Mention not and Nice to meet you to someone you know.",
    notes: [
      {
        heading: "Five key phrases",
        text: "Learn each one as a whole piece, like one long word:\n1. **How's it going?** = How are you? (friendly)\n2. **Not bad, thanks. And you?** = a reply, then ask back\n3. **No problem.** = after *thank you* or *sorry*\n4. **I'm on my way.** = I'm coming now\n5. **See you later.** = goodbye, for today",
      },
      {
        heading: "A short conversation",
        tone: "example",
        text: "**Ravi:** Hi Anu! How's it going?\n**Anu:** Not bad, thanks. And you?\n**Ravi:** Good, thanks. Sorry I'm late.\n**Anu:** No problem.\n**Ravi:** See you later!",
      },
      {
        heading: "Good morning, good evening, good night",
        text: "- **Good morning**: until about 12 noon\n- **Good afternoon**: from 12 to about 5 pm\n- **Good evening**: when you **meet** someone after about 5 pm\n- **Good night**: only when you **leave** at night or go to bed\nArriving at 8 pm? Say **Good evening**, not *Good night*.",
      },
      {
        heading: "Small replies",
        tone: "tip",
        text: "- Someone says *Thank you*: **No problem.** / **You're welcome.**\n- Someone says *Sorry*: **No problem.** / **That's all right.**\n- Someone you know: **Nice to see you.** (*Nice to meet you* is only for the first time.)",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- Arriving at night: *Good night!* → **Good evening!**\n- After *Thank you*: *Mention not.* → **No problem.** / **You're welcome.**\n- To an old friend: *Nice to meet you.* → **Nice to see you.**\n- *How's it going?* — *Going.* → **Not bad, thanks. And you?**",
      },
      {
        heading: "On your own",
        tone: "tip",
        text: "Start a small notebook (paper or phone). Write each useful phrase with the situation where you'd use it: *I'm on my way: when someone asks where you are.* Read it again after one, three and seven days.",
      },
    ],
    sheet: {
      definitions: [
        { term: "How's it going?", meaning: "How are you? (friendly)" },
        { term: "No problem.", meaning: "After thank you or sorry." },
        { term: "I'm on my way.", meaning: "I'm coming now." },
        { term: "Good evening / Good night", meaning: "Meeting / leaving, at night." },
      ],
      points: ["Learn phrases as whole pieces.", "Reply, then ask back: And you?", "Good night is only for leaving."],
      mistakes: ["Good night when you arrive", "Mention not", "Nice to meet you (to someone you know)"],
      tip: "Say each phrase aloud five times today.",
    },
    choose: [
      { name: "going", question: "Your friend says *How's it going?* Best reply?", right: ["Not bad, thanks. And you?", "Yes: reply, then ask back."], wrong: [["Going.", "Not a reply in English."], ["It is going to the market.", "*How's it going?* means *How are you?*"], ["Yes, going.", "Not a reply."]], say: "How's it going?" },
      { name: "evening", question: "You arrive at a friend's house at 7 pm. What do you say?", right: ["Good evening!", "Yes: meeting someone after about 5 pm."], wrong: [["Good night!", "*Good night* is for leaving."], ["Good morning!", "That's before noon."], ["Good afternoon!", "That's 12 to about 5 pm."]] },
      { name: "thanks", question: "Your colleague says *Thanks for your help!* Best reply?", right: ["No problem.", "Yes."], wrong: [["Mention not.", "Old-fashioned: *No problem* / *You're welcome*."], ["Ok.", "Sounds cold."], ["Same to you.", "That's for wishes, like *Have a good day*."]], say: "Thanks for your help!" },
    ],
    speak: {
      prompt: "Listen, then say each phrase. Say it as one piece, smoothly, not word by word.",
      lines: ["How's it going?", "Not bad, thanks. And you?", "No problem.", "I'm on my way.", "See you later!"],
    },
    orders: [
      { name: "ord1", question: "Put the words in order.", answers: ["I'm on my way."], why: "*I'm on my way* = I'm coming now." },
      { name: "ord2", question: "Put the words in order.", answers: ["Not bad, thanks."], why: "A reply to *How's it going?*" },
    ],
    message: {
      prompt: "Messages between two friends. Tap every message with a **mistake**. There are 4.",
      segments: [
        ok("Meera: Hi Sana! How's it going?", "Correct.", true),
        err(1, "Sana: Going. And you?", "**Not bad, thanks. And you?**", true),
        ok("Meera: Good! Are you coming to the party at 7?", "Correct.", true),
        err(2, "Sana: Yes, I'm on the my way now.", "**I'm on my way now.**", true),
        ok("Meera: Great. Thanks for bringing the cake!", "Correct.", true),
        err(3, "Sana: Mention not.", "**No problem!** / **You're welcome!**", true),
        err(4, "Sana (arriving at 7:30): Good night, everyone!", "Arriving: **Good evening, everyone!**", true),
      ],
      ideas: ["Going → Not bad, thanks", "on the my way → on my way", "Mention not → No problem", "Good night (arriving) → Good evening"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *Good night, Madam!* (you've just arrived at 8 pm)", answers: ["Good evening, Madam!", "Good evening, Madam.", "Good evening!", "Good evening."], why: "Arriving at night: *Good evening*." },
      { name: "fix2", question: "Correct the sentence and type it: *Nice to meet you again.* (an old friend)", answers: ["Nice to see you again.", "It's nice to see you again.", "Nice to see you."], why: "*Nice to meet you* is for the first time." },
    ],
    listen: {
      title: "Two neighbours meet",
      intro: "Play the conversation. Listen for the everyday phrases from the notes.",
      rate: 0.88,
      lines: [
        "Ravi: Good morning, Anu! How's it going?",
        "Anu: Not bad, thanks. And you?",
        "Ravi: Good, thanks. Are you coming to the meeting tonight?",
        "Anu: Yes, I'm on my way to the market now, but I'll be there at seven.",
        "Ravi: No problem. See you later!",
      ],
    },
    teach: {
      prompt: "Teach it: which small phrases help you every day?",
      model: "Learn short phrases as whole pieces. How's it going? means how are you. Reply Not bad, thanks. And you? No problem is a reply to thank you or sorry. I'm on my way means I'm coming now. See you later means goodbye for today. Say good evening when you meet someone at night, and good night only when you leave. Say Nice to meet you only the first time; after that, Nice to see you.",
    },
    exam: {
      sort: { question: "Meeting or leaving?", columns: ["meeting", "leaving"], rows: [["Good evening!", 0], ["Good night!", 1], ["How's it going?", 0], ["See you later!", 1]], why: "Good night and See you later are for leaving." },
      tap: { question: "Tap the word that's wrong: you are arriving at 9 pm.", text: "Good [night], everyone! Sorry I'm late.", why: "*Good evening*." },
      fix: { question: "Reply to *Thank you so much!* and type it.", answers: ["No problem.", "No problem!", "You're welcome.", "You're welcome!", "That's all right.", "My pleasure."], why: "*No problem* / *You're welcome*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "everyday-chunks.p-going",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*How's it going?* means:",
      "options": [
        {
          "text": "How are you?",
          "correct": true,
          "feedback": "Yes: a friendly greeting."
        },
        {
          "text": "Is it working?",
          "feedback": "No."
        },
        {
          "text": "Where are you going?",
          "feedback": "No: it's a greeting."
        },
        {
          "text": "Are you leaving?",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "everyday-chunks.p-evening",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "You meet your manager at 6:30 pm. What do you say?",
      "options": [
        {
          "text": "Good morning.",
          "feedback": "Before noon."
        },
        {
          "text": "Good noon.",
          "feedback": "Not used."
        },
        {
          "text": "Good night.",
          "feedback": "*Good night* is for leaving."
        },
        {
          "text": "Good evening.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "everyday-chunks.p-sorry",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Someone says *Sorry I'm late.* Kind reply?",
      "options": [
        {
          "text": "Ok, sorry.",
          "feedback": "Not natural."
        },
        {
          "text": "Same to you.",
          "feedback": "For wishes."
        },
        {
          "text": "Mention not.",
          "feedback": "Old-fashioned, and for *thanks*."
        },
        {
          "text": "No problem.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "everyday-chunks.p-way",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Your friend asks *Where are you?* You've just left home. Best reply?",
      "options": [
        {
          "text": "I'm on way.",
          "feedback": "Needs *my*."
        },
        {
          "text": "I'm on the my way.",
          "feedback": "No *the*."
        },
        {
          "text": "I'm on my way.",
          "correct": true,
          "feedback": "Yes: I'm coming now."
        },
        {
          "text": "I'm in my way.",
          "feedback": "*on my way*."
        }
      ]
    },
    {
      "id": "everyday-chunks.p-see",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Your colleague who you met last week says hello. Best reply?",
      "options": [
        {
          "text": "Hi! Nice to meet you.",
          "feedback": "Only for the first time."
        },
        {
          "text": "Hi! Meeting nice.",
          "feedback": "Not natural."
        },
        {
          "text": "Hi! Nice to see you.",
          "correct": true,
          "feedback": "Yes: not the first meeting."
        },
        {
          "text": "Hi! Nice to meet you first time.",
          "feedback": "Not natural."
        }
      ]
    },
    {
      "id": "everyday-chunks.p-night",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "When is *Good night* right?",
      "options": [
        {
          "text": "In the afternoon.",
          "feedback": "No."
        },
        {
          "text": "When you start a phone call at 9 pm.",
          "feedback": "Say *Good evening* / *Hi*."
        },
        {
          "text": "When you leave at night or go to bed.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "When you arrive at a party at 8 pm.",
          "feedback": "Say *Good evening*."
        }
      ]
    },
    {
      "id": "everyday-chunks.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word: you're arriving.",
      "text": "Good [night], everyone!",
      "explanation": "*Good evening*.",
      "form": "tap"
    },
    {
      "id": "everyday-chunks.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the extra word.",
      "text": "I'm on [the] my way.",
      "explanation": "*I'm on my way*.",
      "form": "tap"
    },
    {
      "id": "everyday-chunks.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the old-fashioned reply.",
      "text": "Thanks a lot! — [Mention not].",
      "explanation": "*No problem* / *You're welcome*.",
      "form": "tap"
    },
    {
      "id": "everyday-chunks.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that doesn't fit: you know her already.",
      "text": "Hi Priya, nice to [meet] you again!",
      "explanation": "*see*.",
      "form": "tap"
    },
    {
      "id": "everyday-chunks.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the reply that doesn't fit.",
      "text": "How's it going? — [Going].",
      "explanation": "*Not bad, thanks. And you?*",
      "form": "tap"
    },
    {
      "id": "everyday-chunks.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "Have a good day! — [Mention] not.",
      "explanation": "*Thanks, you too!*",
      "form": "tap"
    },
    {
      "id": "everyday-chunks.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Meeting or leaving?",
      "columns": [
        "meeting",
        "leaving"
      ],
      "rows": [
        {
          "label": "Hello!",
          "answer": [
            0
          ]
        },
        {
          "label": "See you later!",
          "answer": [
            1
          ]
        },
        {
          "label": "Good night!",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "See you later and Good night are for leaving.",
      "form": "table"
    },
    {
      "id": "everyday-chunks.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which reply fits?",
      "columns": [
        "No problem.",
        "Not bad, thanks."
      ],
      "rows": [
        {
          "label": "Thank you!",
          "answer": [
            0
          ]
        },
        {
          "label": "How's it going?",
          "answer": [
            1
          ]
        },
        {
          "label": "Sorry I'm late.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "No problem after thanks or sorry.",
      "form": "table"
    },
    {
      "id": "everyday-chunks.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Natural or not?",
      "columns": [
        "natural",
        "not natural"
      ],
      "rows": [
        {
          "label": "Nice to see you again.",
          "answer": [
            0
          ]
        },
        {
          "label": "Nice to meet you again.",
          "answer": [
            1
          ]
        },
        {
          "label": "Good evening!",
          "answer": [
            0
          ]
        },
        {
          "label": "Good night! (arriving)",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Meet = first time; good night = leaving.",
      "form": "table"
    },
    {
      "id": "everyday-chunks.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *I'm on the my way.*",
      "fields": [
        {
          "answers": [
            "I'm on my way."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*on my way*.",
      "form": "fix"
    },
    {
      "id": "everyday-chunks.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *Good night, Sir!* (you've just arrived at 7 pm)",
      "fields": [
        {
          "answers": [
            "Good evening, Sir!",
            "Good evening, Sir."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Good evening*.",
      "form": "fix"
    },
    {
      "id": "everyday-chunks.p-ord-a1",
      "kind": "order",
      "marks": 1,
      "level": "average",
      "question": "Put the words in order.",
      "answers": [
        "See you later."
      ],
      "explanation": "*See you later* = goodbye for today.",
      "form": "fix"
    },
    {
      "id": "everyday-chunks.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Reply to *Sorry, I'm late!* and type it.",
      "fields": [
        {
          "answers": [
            "No problem.",
            "No problem!",
            "That's all right.",
            "That's OK.",
            "Don't worry."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*No problem*.",
      "form": "fix"
    },
    {
      "id": "everyday-chunks.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "How's it going?"
      ],
      "explanation": "A friendly *How are you?*",
      "form": "fix"
    },
    {
      "id": "everyday-chunks.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Reply to *How's it going?* and ask back. Type it.",
      "fields": [
        {
          "answers": [
            "Not bad, thanks. And you?",
            "Good, thanks. And you?",
            "Fine, thanks. And you?",
            "Not bad, thanks. How about you?",
            "Good, thanks. How about you?",
            "Fine, thanks. How about you?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Reply, then ask back.",
      "form": "fix"
    },
    {
      "id": "everyday-chunks.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two phrases for meeting someone and one for leaving. [2]",
      "modelAnswer": "Meeting: Hello, How's it going?, Good evening.\nLeaving: See you later or Good night.",
      "form": "short"
    },
    {
      "id": "everyday-chunks.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "When do you say *Good evening* and when *Good night*? [2]",
      "modelAnswer": "Good evening is for meeting someone after about 5 pm.\nGood night is for leaving at night or going to bed.",
      "form": "short"
    },
    {
      "id": "everyday-chunks.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Write a four-line chat: a greeting, a reply that asks back, a thank-you and a reply to it. [3]",
      "modelAnswer": "A greeting and a reply that asks back: A: Hi! How's it going? B: Not bad, thanks. And you?\nA thank-you: A: Good. Thanks for the lift yesterday!\nA reply to the thanks: B: No problem, any time.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

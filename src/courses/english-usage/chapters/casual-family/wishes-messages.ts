import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 31 (Casual: family and friends). Wishes and congratulations.

export const wishesMessages: Topic = {
  id: "wishes-messages",
  ...usageLesson("wishes-messages", {
    title: "Wishes and congratulations that sound personal",
    summary: "Messages for the happy moments in people's lives, written so they sound like you and not like a forwarded card: birthdays, weddings and anniversaries, a new baby, exam results and new jobs, festivals, and get-well wishes; the pattern of name + the occasion + something personal + a wish for the future (Happy birthday, Appu! Ten already! I hope this year brings lots of cricket and cake); the right prepositions (congratulations on, wishing you a…, happy birthday to); and slips like Many, many happy returns of the day, Congrats for your marriage, Wish you happy married life and copied long messages.",
    workshop: "Choose personal wishes over copied ones, fix the slips, then write a wedding message.",
    notes: [
      {
        heading: "Four parts make it personal",
        text: "1. **The name**: *Dear Meera,* / *Appu!*\n2. **The occasion**: *Happy birthday! / Congratulations on your wedding!*\n3. **Something personal**: a memory, a detail, what you admire\n4. **A wish for the future**: *I hope… / Wishing you…*\n*Happy birthday, Appu! Ten already! I still remember you learning to ride your bike. Hope this year brings lots of cricket and cake.*",
      },
      {
        heading: "The right words for each occasion",
        text: "- **Birthday**: *Happy birthday! Have a wonderful day.*\n- **Wedding / anniversary**: *Congratulations on your wedding! Wishing you both a lifetime of happiness.* / *Happy anniversary!*\n- **New baby**: *Congratulations on the arrival of your little girl! She's beautiful.*\n- **Results / new job**: *Congratulations on your results! All that hard work paid off.*\n- **Festival**: *Happy Onam to you and your family!*\n- **Get well**: *Get well soon. Thinking of you.*",
      },
      {
        heading: "Small grammar that matters",
        text: "- **Congratulations on** your new job (not *for*)\n- **Wishing you** a happy married life / **I wish you** a happy married life (not *Wish you happy married life* in writing)\n- **Happy birthday to** your mother (not *Happy birthday for*)\n- *Many happy returns* is fine but old-fashioned; *Many, many happy returns of the day* sounds like a card.",
      },
      {
        heading: "Copied messages",
        text: "Long forwarded messages full of flowers and poems are easy to send and easy to ignore. **Two personal sentences** mean more than twenty copied ones. Use the person's name, and one real detail.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Congrats for your marriage* → **Congratulations on your wedding!**\n- *Wish you happy married life* → **Wishing you a happy married life.**\n- *Many, many happy returns of the day* → **Happy birthday! Have a great day.**\n- *Happy birthday for your son* → **Happy birthday to your son!**\n- A forwarded poem with no name",
      },
    ],
    sheet: {
      definitions: [{ term: "congratulations on", meaning: "The pattern for good news: *congratulations on your wedding*." }],
      points: ["Name, occasion, something personal, a wish.", "congratulations on; wishing you a…; happy birthday to.", "Two personal sentences beat a copied poem."],
      mistakes: ["congrats for", "Wish you happy married life", "Many, many happy returns"],
      tip: "One real detail makes it yours.",
    },
    choose: [
      { name: "personal", question: "Which birthday message is most personal?", right: ["Happy birthday, Appu! Ten already! Hope this year brings lots of cricket and cake.", "Yes: name, detail, wish."], wrong: [["Many, many happy returns of the day.", "Card-like, no name."], ["HBD", "Too short."], ["a forwarded poem with flowers", "Not personal."]] },
      { name: "on", question: "Which is correct?", right: ["Congratulations on your new job!", "Yes."], wrong: [["Congrats for your new job!", "*on*."], ["Congratulation for new job!", "*Congratulations on*."], ["Congratulations to your new job!", "*on*."]] },
      { name: "wedding", question: "Best wedding wish?", right: ["Wishing you both a lifetime of happiness!", "Yes."], wrong: [["Wish you happy married life.", "Needs *a*, and *Wishing*."], ["Happy marriage day.", "Odd."], ["Best of luck for marriage.", "Not natural."]] },
    ],
    write: {
      task: "Your friend **Arun** from college is getting married to **Divya** this Sunday, and you can't go. Write a message (40–80 words): congratulate them, say something personal about Arun (a memory or a quality), say sorry you can't be there, and wish them well.",
      target: [40, 80],
      frame: [
        { label: "Name + occasion", hint: "*Congratulations, Arun and Divya!*" },
        { label: "Something personal", hint: "a memory or a quality" },
        { label: "Sorry you can't come", hint: "*I'm so sorry I can't be there…*" },
        { label: "A wish", hint: "*Wishing you both…*" },
      ],
      parts: [
        { label: "Congratulations", pattern: /\bcongratulations\b/i, missing: "Start with congratulations." },
        { label: "A wish", pattern: /\b(?:wishing you|I wish you|I hope)\b/i, missing: "End with a wish: *Wishing you both…*" },
      ],
      checklist: ["Their names and the occasion.", "Something personal.", "Sorry I can't come.", "A warm wish.", "No *congrats for* or *Wish you happy married life*."],
      model: ["Congratulations, Arun and Divya!", "Arun, I still remember you helping me carry my bags up three floors on our first day at college. Divya is lucky to have someone so kind.", "I'm so sorry I can't be there on Sunday, but I'll be thinking of you both.", "Wishing you a lifetime of happiness, and lots of good food at the reception!", "Love,\nMeera"],
    },
    teach: {
      prompt: "Teach it: how do you write a wish that sounds personal?",
      model: "Use four parts: the person's name, the occasion, something personal like a memory or a detail, and a wish for the future, like Wishing you both a lifetime of happiness. Get the small words right: congratulations on, wishing you a happy married life, happy birthday to your son. Two personal sentences mean more than a long forwarded poem. Avoid congrats for, Wish you happy married life and Many, many happy returns of the day.",
    },
    exam: {
      sort: { question: "Personal or copied?", columns: ["personal", "copied"], rows: [["Congratulations, Anu! All those evening classes paid off.", 0], ["Many, many happy returns of the day.", 1], ["Happy Onam, Ravi! Save me some payasam.", 0], ["a long forwarded poem with flowers", 1]], why: "Name and one real detail." },
      tap: { question: "Tap the mistake.", text: "[Congrats for] your exam results, Meera!", why: "*Congratulations on*." },
      fix: { question: "Correct it and type it: *Wish you happy married life.*", answers: ["Wishing you a happy married life.", "I wish you a happy married life.", "Wishing you both a happy married life."], why: "*Wishing you a…*" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "wishes-messages.p-parts",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which makes a wish personal?",
      "options": [
        {
          "text": "a long forwarded poem",
          "feedback": "Not personal."
        },
        {
          "text": "lots of emoji",
          "feedback": "Not personal."
        },
        {
          "text": "the name and one real detail",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "capital letters",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "wishes-messages.p-on",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Congratulations to your job!",
          "feedback": "*on*."
        },
        {
          "text": "Congrats for your new job!",
          "feedback": "*on*."
        },
        {
          "text": "Congratulation for job!",
          "feedback": "No."
        },
        {
          "text": "Congratulations on your new job!",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "wishes-messages.p-wedding",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Best wedding wish?",
      "options": [
        {
          "text": "Wish you happy married life.",
          "feedback": "*Wishing you a…*"
        },
        {
          "text": "Best of luck for marriage.",
          "feedback": "Not natural."
        },
        {
          "text": "Wishing you both a lifetime of happiness!",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Happy marriage day.",
          "feedback": "Odd."
        }
      ]
    },
    {
      "id": "wishes-messages.p-baby",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A friend has a new baby girl. Best message?",
      "options": [
        {
          "text": "Congrats for baby.",
          "feedback": "Not natural."
        },
        {
          "text": "Good luck.",
          "feedback": "Odd."
        },
        {
          "text": "Congratulations on the arrival of your little girl! She's beautiful.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Many, many happy returns.",
          "feedback": "Wrong occasion."
        }
      ]
    },
    {
      "id": "wishes-messages.p-ill",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A colleague is in hospital. Best message?",
      "options": [
        {
          "text": "Happy recovery day.",
          "feedback": "Odd."
        },
        {
          "text": "RIP",
          "feedback": "Never."
        },
        {
          "text": "Congrats on the hospital.",
          "feedback": "No."
        },
        {
          "text": "Get well soon. Thinking of you.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "wishes-messages.p-to",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Happy birthday for your son!",
          "feedback": "*to*."
        },
        {
          "text": "Happy birthday of your son!",
          "feedback": "*to*."
        },
        {
          "text": "Birthday happy son!",
          "feedback": "No."
        },
        {
          "text": "Happy birthday to your son!",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "wishes-messages.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "[Congrats for] your exam results, Meera!",
      "explanation": "*Congratulations on*.",
      "form": "tap"
    },
    {
      "id": "wishes-messages.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the personal detail.",
      "text": "Happy birthday, Appu! [Ten already!] Have a great day.",
      "explanation": "A real detail.",
      "form": "tap"
    },
    {
      "id": "wishes-messages.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the mistake.",
      "text": "[Wish you happy married life], Arun and Divya.",
      "explanation": "*Wishing you a happy married life*.",
      "form": "tap"
    },
    {
      "id": "wishes-messages.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the old-fashioned card phrase.",
      "text": "[Many, many happy returns of the day.]",
      "explanation": "*Happy birthday! Have a great day.*",
      "form": "tap"
    },
    {
      "id": "wishes-messages.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the mistake.",
      "text": "Happy birthday [for] your mother!",
      "explanation": "*to*.",
      "form": "tap"
    },
    {
      "id": "wishes-messages.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wish for the future.",
      "text": "Congratulations, Anu! [I hope the new job brings you lots of happiness.]",
      "explanation": "A wish.",
      "form": "tap"
    },
    {
      "id": "wishes-messages.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Personal or copied?",
      "columns": [
        "personal",
        "copied"
      ],
      "rows": [
        {
          "label": "Happy Onam, Ravi! Save me some payasam.",
          "answer": [
            0
          ]
        },
        {
          "label": "a forwarded poem with no name",
          "answer": [
            1
          ]
        },
        {
          "label": "Congratulations, Divya! All that hard work paid off.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Personal.",
      "form": "table"
    },
    {
      "id": "wishes-messages.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which occasion?",
      "columns": [
        "birthday",
        "wedding",
        "illness"
      ],
      "rows": [
        {
          "label": "Have a wonderful day!",
          "answer": [
            0
          ]
        },
        {
          "label": "Wishing you both a lifetime of happiness.",
          "answer": [
            1
          ]
        },
        {
          "label": "Get well soon.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Occasions.",
      "form": "table"
    },
    {
      "id": "wishes-messages.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Correct or wrong?",
      "columns": [
        "correct",
        "wrong"
      ],
      "rows": [
        {
          "label": "Congratulations on your results!",
          "answer": [
            0
          ]
        },
        {
          "label": "Congrats for your results!",
          "answer": [
            1
          ]
        },
        {
          "label": "Wishing you a happy married life.",
          "answer": [
            0
          ]
        },
        {
          "label": "Wish you happy married life.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Small words.",
      "form": "table"
    },
    {
      "id": "wishes-messages.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct it and type it: *Congrats for your new job!* (start *Congratulations*)",
      "fields": [
        {
          "answers": [
            "Congratulations on your new job!"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*on*.",
      "form": "fix"
    },
    {
      "id": "wishes-messages.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Congratulations on your new job!"
      ],
      "explanation": "Congratulations on.",
      "form": "fix"
    },
    {
      "id": "wishes-messages.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *Wish you happy married life.*",
      "fields": [
        {
          "answers": [
            "Wishing you a happy married life.",
            "I wish you a happy married life.",
            "Wishing you both a happy married life."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Wishing you a…*",
      "form": "fix"
    },
    {
      "id": "wishes-messages.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *Happy birthday for your son!*",
      "fields": [
        {
          "answers": [
            "Happy birthday to your son!"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*to*.",
      "form": "fix"
    },
    {
      "id": "wishes-messages.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Wishing you both a lifetime of happiness!"
      ],
      "explanation": "A wedding wish.",
      "form": "fix"
    },
    {
      "id": "wishes-messages.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it personal and type it: *Many, many happy returns of the day.* (to Appu, who is ten; start *Happy birthday, Appu!*)",
      "fields": [
        {
          "answers": [
            "Happy birthday, Appu! Ten already!",
            "Happy birthday, Appu! Ten already! Have a great day.",
            "Happy birthday, Appu! Have a great day."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Personal.",
      "form": "fix"
    },
    {
      "id": "wishes-messages.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What are the four parts of a personal wish? [2]",
      "modelAnswer": "The name and the occasion.\nSomething personal, and a wish for the future.",
      "form": "short"
    },
    {
      "id": "wishes-messages.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Correct these: congrats for your job; Wish you happy married life. [2]",
      "modelAnswer": "Congratulations on your job.\nWishing you a happy married life.",
      "form": "short"
    },
    {
      "id": "wishes-messages.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why is a short personal message better than a forwarded poem? [3]",
      "modelAnswer": "It shows you really thought about the person.\nIt uses their name and a real detail.\nForwarded messages are easy to send and easy to ignore.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

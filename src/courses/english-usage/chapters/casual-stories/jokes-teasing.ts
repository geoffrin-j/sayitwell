import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 27 (Casual: conversation skills). Humour, friendly teasing and taking a joke.

export const jokesTeasing: Topic = {
  id: "jokes-teasing",
  ...usageLesson("jokes-teasing", {
    title: "Jokes, teasing and taking a joke",
    summary: "Everyday humour in English and how to handle it: understatement and dry humour (It was a bit warm, said in a heatwave), laughing at yourself (I'm a terrible cook, so we ordered in), friendly teasing between friends, how to show you're joking (Just kidding! I'm only joking), taking a joke well (Ha, fair enough. Guilty!), saying kindly when a joke hurts (I know you're joking, but that one bothers me), and what never to joke about: someone's body, skin colour, caste, religion, accent or money.",
    workshop: "Spot the joke, pick a good reply, and decide which jokes are fine and which hurt.",
    notes: [
      {
        heading: "Humour in English is often quiet",
        text: "A lot of English humour is **understatement**: saying much less than the truth.\n- In a 40-degree heatwave: **It's a bit warm today.**\n- After a terrible exam: **Well, that went well.** (it didn't)\nThis is **sarcasm** or **dry humour**: the words say one thing, the tone and the situation say the opposite. If you're not sure, smile and check: *You mean it went badly?*",
      },
      {
        heading: "Laugh at yourself",
        text: "The safest joke is about **yourself**: *My cooking is so bad the smoke alarm cheers me on.* / *I'm great with directions: I've only got lost twice today.* It shows confidence and makes people relaxed. It never hurts anyone else.",
      },
      {
        heading: "Friendly teasing, and taking a joke",
        text: "Close friends tease each other lightly, about small, changeable things: lateness, a love of tea, a terrible singing voice.\n- *Oh, you're on time! Is everything okay?*\nTo show you're joking: a smile, and if needed **Just kidding! / I'm only joking.**\nTo take a joke well: **Ha, fair enough. / Guilty! / You got me there.** Laughing at yourself when teased is a social skill.",
      },
      {
        heading: "Never joke about…",
        text: "Someone's **body, weight, skin colour, caste, religion, accent, money, family problems** or anything they can't change. Also avoid jokes about these with people you don't know well, and at work. A joke is only a joke if **both** people laugh.",
      },
      {
        heading: "When a joke hurts",
        tone: "mistake",
        text: "If someone's joke hurts you, you can say so calmly:\n- **I know you're joking, but that one bothers me.**\n- **Can we not joke about that, please?**\nIf someone says that to you: **Sorry, I didn't mean to upset you. I won't say that again.** Not *It's only a joke, relax!*",
      },
    ],
    sheet: {
      definitions: [
        { term: "understatement", meaning: "Saying much less than the truth, for humour: *It's a bit warm* in a heatwave." },
        { term: "sarcasm", meaning: "Saying the opposite of what you mean, usually with a dry tone." },
        { term: "take a joke", meaning: "Laugh when someone teases you lightly, without getting upset." },
      ],
      points: ["English humour is often quiet: understatement and sarcasm.", "Joke about yourself: it's safest.", "Tease lightly, only close friends, only small things."],
      mistakes: ["joking about bodies, caste, religion, accent or money", "*It's only a joke, relax!* when someone is hurt", "taking every sarcastic line literally"],
      tip: "A joke only works if both people laugh.",
    },
    choose: [
      { name: "sarcasm", question: "After a two-hour traffic jam, your friend says *Well, that was fun.* What do they mean?", right: ["It was not fun at all.", "Yes: sarcasm."], wrong: [["They enjoyed it.", "The words say the opposite."], ["They want to do it again.", "No."], ["They're angry with you.", "Just with the traffic."]] },
      { name: "take", question: "Your friend teases you: *Oh, you're on time! Is everything okay?* (You're always late.) Best reply?", right: ["Ha, guilty! I set three alarms.", "Yes: you take the joke."], wrong: [["How dare you!", "It was a light tease."], ["I am never late.", "You are, and they're joking."], ["silence for the rest of the day", "Too strong a reaction."]] },
      { name: "hurt", question: "You made a joke, and your colleague says *Can we not joke about that, please?* What do you say?", right: ["Sorry, I didn't mean to upset you. I won't say that again.", "Yes."], wrong: [["It's only a joke, relax!", "That makes it worse."], ["You can't take a joke.", "Blames them."], ["Say it again louder.", "Never."]] },
    ],
    fixes: [
      { name: "joking", question: "Correct it and type it: *I am only joke.*", answers: ["I'm only joking.", "I am only joking."], why: "*I'm only joking*." },
    ],
    teach: {
      prompt: "Teach it: how does humour work in casual English?",
      model: "English humour is often quiet: understatement, like saying It's a bit warm in a heatwave, and sarcasm, saying the opposite of what you mean. The safest joke is about yourself. Close friends tease each other lightly about small things, like being late; show you're joking with a smile or Just kidding, and take a joke with Ha, guilty! Never joke about someone's body, skin colour, caste, religion, accent or money. If a joke hurts, say so calmly; if you hurt someone, apologise.",
    },
    exam: {
      sort: { question: "Fine between friends, or never?", columns: ["fine", "never"], rows: [["teasing a friend who loves tea", 0], ["a joke about someone's skin colour", 1], ["laughing at your own bad cooking", 0], ["copying someone's accent to laugh at it", 1]], why: "Only small, changeable things." },
      tap: { question: "Tap the reply that makes things worse.", text: "A: *That joke upset me.* B: [It's only a joke, relax!]", why: "Say sorry instead." },
      fix: { question: "Type the two words you can add to show a line was a joke: *___ ___!*", answers: ["Just kidding!", "Only joking!"], why: "*Just kidding!*" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "jokes-teasing.p-under",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In a 40-degree heatwave, someone says *It's a bit warm today.* This is:",
      "options": [
        {
          "text": "a mistake",
          "feedback": "It's on purpose."
        },
        {
          "text": "a complaint about you",
          "feedback": "No."
        },
        {
          "text": "understatement, for humour",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a weather report",
          "feedback": "It's a joke."
        }
      ]
    },
    {
      "id": "jokes-teasing.p-safe",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is the safest kind of joke?",
      "options": [
        {
          "text": "a joke about someone's religion",
          "feedback": "Never."
        },
        {
          "text": "a joke about someone's accent",
          "feedback": "Never."
        },
        {
          "text": "a joke about yourself",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a joke about someone's weight",
          "feedback": "Never."
        }
      ]
    },
    {
      "id": "jokes-teasing.p-sarcasm",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "After a terrible exam, your friend says *Well, that went well.* What do they mean?",
      "options": [
        {
          "text": "They're angry with you.",
          "feedback": "No."
        },
        {
          "text": "They want to take it again.",
          "feedback": "No."
        },
        {
          "text": "It went badly.",
          "correct": true,
          "feedback": "Yes: sarcasm."
        },
        {
          "text": "It went well.",
          "feedback": "The opposite."
        }
      ]
    },
    {
      "id": "jokes-teasing.p-show",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "How can you show a line was a joke?",
      "options": [
        {
          "text": "look serious",
          "feedback": "Confusing."
        },
        {
          "text": "say it louder",
          "feedback": "No."
        },
        {
          "text": "smile, and add *Just kidding!* if needed",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "repeat it",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "jokes-teasing.p-take",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A friend teases: *You and your tea! Is there any tea left in Kerala?* Best reply?",
      "options": [
        {
          "text": "silence",
          "feedback": "Too strong."
        },
        {
          "text": "How dare you!",
          "feedback": "It was light."
        },
        {
          "text": "I don't drink much tea.",
          "feedback": "Missing the joke."
        },
        {
          "text": "Ha, guilty! It's my fourth cup.",
          "correct": true,
          "feedback": "Yes: you take the joke."
        }
      ]
    },
    {
      "id": "jokes-teasing.p-hurt",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A joke someone made upset you. Calm way to say so?",
      "options": [
        {
          "text": "You're a horrible person.",
          "feedback": "Too strong."
        },
        {
          "text": "say nothing and stay upset for a month",
          "feedback": "Say it calmly."
        },
        {
          "text": "make a worse joke about them",
          "feedback": "Never."
        },
        {
          "text": "I know you're joking, but that one bothers me.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "jokes-teasing.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the joke about yourself.",
      "text": "[My cooking is so bad that even the dog says no thanks.] Shall we order in?",
      "explanation": "Self-deprecating humour is safest.",
      "form": "tap"
    },
    {
      "id": "jokes-teasing.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the phrase that shows it was a joke.",
      "text": "You're late again! [Just kidding], come in.",
      "explanation": "*Just kidding*.",
      "form": "tap"
    },
    {
      "id": "jokes-teasing.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the joke that should never be made.",
      "text": "We laughed about his love of tea and [about the colour of his skin].",
      "explanation": "Never joke about skin colour.",
      "form": "tap"
    },
    {
      "id": "jokes-teasing.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the reply that makes things worse.",
      "text": "A: *Can we not joke about that?* B: [Relax, it's only a joke!]",
      "explanation": "Say sorry instead.",
      "form": "tap"
    },
    {
      "id": "jokes-teasing.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the understatement.",
      "text": "The road was flooded up to our knees. [It was a bit wet], to be honest.",
      "explanation": "Saying much less than the truth.",
      "form": "tap"
    },
    {
      "id": "jokes-teasing.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the mistake.",
      "text": "Don't worry, I am only [joke].",
      "explanation": "*I'm only joking*.",
      "form": "tap"
    },
    {
      "id": "jokes-teasing.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Fine between friends, or never?",
      "columns": [
        "fine",
        "never"
      ],
      "rows": [
        {
          "label": "teasing a friend who's always late",
          "answer": [
            0
          ]
        },
        {
          "label": "a joke about someone's caste",
          "answer": [
            1
          ]
        },
        {
          "label": "laughing at your own singing",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Only small, changeable things.",
      "form": "table"
    },
    {
      "id": "jokes-teasing.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Understatement, sarcasm, or laughing at yourself?",
      "columns": [
        "understatement",
        "sarcasm",
        "laughing at yourself"
      ],
      "rows": [
        {
          "label": "*It's a bit warm* in a heatwave.",
          "answer": [
            0
          ]
        },
        {
          "label": "*Great, another traffic jam.*",
          "answer": [
            1
          ]
        },
        {
          "label": "*I'm great with directions: I only got lost twice today.*",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Kinds of humour.",
      "form": "table"
    },
    {
      "id": "jokes-teasing.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good response to a joke that hurt someone, or not?",
      "columns": [
        "good response",
        "bad response"
      ],
      "rows": [
        {
          "label": "Sorry, I didn't mean to upset you.",
          "answer": [
            0
          ]
        },
        {
          "label": "You can't take a joke.",
          "answer": [
            1
          ]
        },
        {
          "label": "I won't say that again.",
          "answer": [
            0
          ]
        },
        {
          "label": "Everyone else laughed.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Apologise; don't blame.",
      "form": "table"
    },
    {
      "id": "jokes-teasing.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct it and type it: *I am only joke.*",
      "fields": [
        {
          "answers": [
            "I'm only joking.",
            "I am only joking."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*I'm only joking*.",
      "form": "fix"
    },
    {
      "id": "jokes-teasing.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I'm only joking, don't worry."
      ],
      "explanation": "Showing it was a joke.",
      "form": "fix"
    },
    {
      "id": "jokes-teasing.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the word for saying the opposite of what you mean, as a joke.",
      "fields": [
        {
          "answers": [
            "sarcasm"
          ],
          "format": "text"
        }
      ],
      "explanation": "*sarcasm*.",
      "form": "fix"
    },
    {
      "id": "jokes-teasing.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *He can't take joke.*",
      "fields": [
        {
          "answers": [
            "He can't take a joke.",
            "He cannot take a joke."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*take a joke*.",
      "form": "fix"
    },
    {
      "id": "jokes-teasing.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "I know you're joking, but that bothers me."
      ],
      "explanation": "Saying a joke hurt.",
      "form": "fix"
    },
    {
      "id": "jokes-teasing.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it a kind apology and type it: *Relax, it was only a joke.* (start *Sorry, I didn't mean*)",
      "fields": [
        {
          "answers": [
            "Sorry, I didn't mean to upset you.",
            "Sorry, I didn't mean to hurt you.",
            "Sorry, I didn't mean to upset you. I won't say that again."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Apologise; don't blame.",
      "form": "fix"
    },
    {
      "id": "jokes-teasing.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why is a joke about yourself the safest kind? [2]",
      "modelAnswer": "It doesn't hurt anyone else.\nIt shows confidence and relaxes people.",
      "form": "short"
    },
    {
      "id": "jokes-teasing.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Name four things you should never joke about. [2]",
      "modelAnswer": "Someone's body or weight, skin colour.\nCaste, religion, accent or money.",
      "form": "short"
    },
    {
      "id": "jokes-teasing.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What can you say if a joke hurts you, and what should the other person say? [3]",
      "modelAnswer": "I know you're joking, but that one bothers me.\nOr: Can we not joke about that, please?\nThey should say: Sorry, I didn't mean to upset you. I won't say that again.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 0 (Start here: the basics), gap check 2. Happening now: am/is/are + -ing.

export const happeningNow: Topic = {
  id: "happening-now",
  ...usageLesson("happening-now", {
    title: "Happening now: I'm waiting, What are you doing?",
    summary: "Talking about what is happening right now: am/is/are + verb-ing (I'm waiting at the gate. She's cooking. They're coming.), questions (What are you doing? Are you coming?) and negatives (I'm not working today), spelling the -ing form (make → making, sit → sitting), and slips like I waiting, I am wait and She is cook.",
    notes: [
      {
        heading: "Now: am / is / are + -ing",
        text: "For something happening **now**, at this moment:\n- **I'm waiting** at the gate.\n- **She's cooking** dinner.\n- **We're coming.** / **They're sleeping.**\nYou need **both** parts: *am/is/are* **and** the *-ing* verb.",
      },
      {
        heading: "Questions and negatives",
        text: "- **What are you doing?** → *I'm watching the match.*\n- **Are you coming?** → *Yes, I'm on my way.*\n- **Is it raining?** → *No, it isn't.*\n- **I'm not working** today. **He isn't listening.**",
      },
      {
        heading: "Spelling the -ing form",
        text: "- Most verbs: add -ing: **go → going, eat → eating, wait → waiting**\n- Ending in -e: drop the e: **make → making, come → coming**\n- Short verb, one vowel, one consonant: double it: **sit → sitting, run → running, stop → stopping**",
      },
      {
        heading: "Now, or every day?",
        tone: "tip",
        text: "- Every day: **I work** at a bank. (habit)\n- Now: **I'm working** from home today. (this moment, this week)\nPhone messages often use the *now* form: **I'm coming. I'm on the bus. I'm reaching in five minutes** → better: **I'll be there in five minutes.**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *I waiting* → **I'm waiting** (add am)\n- *I am wait* → **I'm waiting** (add -ing)\n- *She is cook* → **She's cooking**\n- *What you are doing?* → **What are you doing?**\n- *I am knowing him* → **I know him** (know, like, want don't usually take -ing)",
      },
    ],
    sheet: {
      definitions: [{ term: "-ing form", meaning: "The verb + ing: waiting, making, sitting." }],
      points: ["Now: am/is/are + -ing.", "Question: Are you…ing? What are you…ing?", "Know, like, want: no -ing."],
      mistakes: ["I waiting", "I am wait", "What you are doing?", "I am knowing"],
      tip: "Two parts: am/is/are and -ing.",
    },
    choose: [
      { name: "now", question: "Your friend calls. You're on the bus now. What do you say?", right: ["I'm on the bus. I'm coming.", "Yes."], wrong: [["I coming.", "Needs *am*: I'm coming."], ["I am come.", "Needs -ing."], ["I come every bus.", "Not natural."]] },
      { name: "question", question: "Which question is correct?", right: ["What are you doing?", "Yes: *are* before *you*."], wrong: [["What you are doing?", "Order: What are you…?"], ["What you doing?", "Needs *are*."], ["What are you do?", "Needs -ing."]] },
      { name: "know", question: "Which is correct?", right: ["I know him.", "Yes: *know* doesn't take -ing."], wrong: [["I am knowing him.", "No -ing with know."], ["I knowing him.", "No."], ["I am know him.", "No."]] },
    ],
    fixes: [
      { name: "waiting", question: "Correct it and type it: *I waiting near the gate.*", answers: ["I'm waiting near the gate.", "I am waiting near the gate."], why: "*am* + -ing." },
      { name: "sitting", question: "Correct it and type it: *He is sit near the window.*", answers: ["He is sitting near the window.", "He's sitting near the window."], why: "*sitting*: double the t." },
    ],
    teach: {
      prompt: "Teach it: how do you talk about something happening now?",
      model: "Use am, is or are and the verb with -ing: I'm waiting, she's cooking, they're coming. For a question, put am, is or are first: Are you coming? What are you doing? For a negative, add not: I'm not working today. You need both parts, so I waiting and I am wait are wrong. Some verbs, like know, like and want, don't usually take -ing: I know him, not I am knowing him.",
    },
    exam: {
      sort: { question: "Correct or wrong?", columns: ["correct", "wrong"], rows: [["She's cooking.", 0], ["She cooking.", 1], ["Are you coming?", 0], ["I am know her.", 1]], why: "am/is/are + -ing; no -ing with know." },
      tap: { question: "Tap the mistake.", text: "Hi, [I coming] in ten minutes.", why: "*I'm coming*." },
      fix: { question: "Type the -ing form of *make*.", answers: ["making"], why: "Drop the e.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "happening-now.p-on-bus",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "You're on the bus now. Your friend calls. What do you say?",
      "options": [
        {
          "text": "I bus.",
          "feedback": "No."
        },
        {
          "text": "I am go on the bus.",
          "feedback": "No."
        },
        {
          "text": "I'm on the bus.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I on the bus.",
          "feedback": "Needs *am*."
        }
      ]
    },
    {
      "id": "happening-now.p-doing",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which question is correct?",
      "options": [
        {
          "text": "What are you do?",
          "feedback": "Needs -ing."
        },
        {
          "text": "What are you doing?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "What you are doing?",
          "feedback": "*are* before *you*."
        },
        {
          "text": "What you doing?",
          "feedback": "Needs *are*."
        }
      ]
    },
    {
      "id": "happening-now.p-cooking",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Your mother is in the kitchen now. Which is correct?",
      "options": [
        {
          "text": "She cooking.",
          "feedback": "Needs *is*."
        },
        {
          "text": "She's cooking.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "She is cook.",
          "feedback": "Needs -ing."
        },
        {
          "text": "She cooks now.",
          "feedback": "For now: *is cooking*."
        }
      ]
    },
    {
      "id": "happening-now.p-spell",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The -ing form of *come* is:",
      "options": [
        {
          "text": "coming",
          "correct": true,
          "feedback": "Yes: drop the e."
        },
        {
          "text": "comeing",
          "feedback": "Drop the e."
        },
        {
          "text": "caming",
          "feedback": "No."
        },
        {
          "text": "comming",
          "feedback": "One m."
        }
      ]
    },
    {
      "id": "happening-now.p-habit",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which sentence is about a habit, not now?",
      "options": [
        {
          "text": "I work at a bank.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I'm working from home today.",
          "feedback": "That's now."
        },
        {
          "text": "They're coming.",
          "feedback": "That's now."
        },
        {
          "text": "She's waiting outside.",
          "feedback": "That's now."
        }
      ]
    },
    {
      "id": "happening-now.p-know",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I wanting a tea.",
          "feedback": "No."
        },
        {
          "text": "I want a tea.",
          "correct": true,
          "feedback": "Yes: *want* doesn't usually take -ing."
        },
        {
          "text": "I am want a tea.",
          "feedback": "No."
        },
        {
          "text": "I am wanting a tea.",
          "feedback": "No -ing."
        }
      ]
    },
    {
      "id": "happening-now.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "Wait, [I coming] now.",
      "explanation": "*I'm coming*.",
      "form": "tap"
    },
    {
      "id": "happening-now.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "She [is cook] dinner.",
      "explanation": "*is cooking*.",
      "form": "tap"
    },
    {
      "id": "happening-now.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong order.",
      "text": "Hi! [What you are doing] this evening?",
      "explanation": "*What are you doing*.",
      "form": "tap"
    },
    {
      "id": "happening-now.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong spelling.",
      "text": "We are [siting] near the door.",
      "explanation": "*sitting*.",
      "form": "tap"
    },
    {
      "id": "happening-now.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the verb that shouldn't take -ing.",
      "text": "I [am knowing] your brother.",
      "explanation": "*I know*.",
      "form": "tap"
    },
    {
      "id": "happening-now.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the mistake.",
      "text": "They [is waiting] at the gate.",
      "explanation": "*They're / They are*.",
      "form": "tap"
    },
    {
      "id": "happening-now.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Correct or wrong?",
      "columns": [
        "correct",
        "wrong"
      ],
      "rows": [
        {
          "label": "I'm waiting.",
          "answer": [
            0
          ]
        },
        {
          "label": "I waiting.",
          "answer": [
            1
          ]
        },
        {
          "label": "We're coming.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "am/is/are + -ing.",
      "form": "table"
    },
    {
      "id": "happening-now.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Now or habit?",
      "columns": [
        "now",
        "habit"
      ],
      "rows": [
        {
          "label": "I'm watching the match.",
          "answer": [
            0
          ]
        },
        {
          "label": "I watch cricket on Sundays.",
          "answer": [
            1
          ]
        },
        {
          "label": "It's raining.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "-ing for now.",
      "form": "table"
    },
    {
      "id": "happening-now.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Spell the -ing form: which rule?",
      "columns": [
        "just add -ing",
        "drop the e",
        "double the letter"
      ],
      "rows": [
        {
          "label": "wait → waiting",
          "answer": [
            0
          ]
        },
        {
          "label": "make → making",
          "answer": [
            1
          ]
        },
        {
          "label": "run → running",
          "answer": [
            2
          ]
        },
        {
          "label": "go → going",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Three rules.",
      "form": "table"
    },
    {
      "id": "happening-now.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct it and type it: *I waiting near the gate.*",
      "fields": [
        {
          "answers": [
            "I'm waiting near the gate.",
            "I am waiting near the gate."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*am* + -ing.",
      "form": "fix"
    },
    {
      "id": "happening-now.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I'm waiting at the bus stop."
      ],
      "explanation": "Now.",
      "form": "fix"
    },
    {
      "id": "happening-now.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it a question and type it: *You are coming.*",
      "fields": [
        {
          "answers": [
            "Are you coming?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Are* first.",
      "form": "fix"
    },
    {
      "id": "happening-now.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it negative and type it: *I'm working today.*",
      "fields": [
        {
          "answers": [
            "I'm not working today.",
            "I am not working today."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*not*.",
      "form": "fix"
    },
    {
      "id": "happening-now.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "What are you doing this evening?"
      ],
      "explanation": "A question about now.",
      "form": "fix"
    },
    {
      "id": "happening-now.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct it and type it: *I am knowing the answer.*",
      "fields": [
        {
          "answers": [
            "I know the answer."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*know*: no -ing.",
      "form": "fix"
    },
    {
      "id": "happening-now.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How do you make a sentence about now? Give an example. [2]",
      "modelAnswer": "Use am, is or are and the verb with -ing.\nFor example: I'm waiting at the gate.",
      "form": "short"
    },
    {
      "id": "happening-now.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How do you ask what someone is doing now? [2]",
      "modelAnswer": "Put are before you: What are you doing?\nNot: What you are doing?",
      "form": "short"
    },
    {
      "id": "happening-now.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give the -ing form of make, sit and wait, and the rule for each. [3]",
      "modelAnswer": "make → making: drop the e.\nsit → sitting: double the t.\nwait → waiting: just add -ing.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

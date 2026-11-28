import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 17 (Say it better: everyday upgrades). Precise words for problems and complaints instead of "bad".

export const problemWords: Topic = {
  id: "problem-words",
  ...usageLesson("problem-words", {
    title: "Problems and complaints: better than “bad”",
    summary: "Saying exactly what's wrong instead of bad: disappointing, frustrating, inconvenient, unreliable, faulty, damaged, overpriced, poor (poor service), rude, careless and unacceptable; a polite complaint ladder (a bit disappointing → frustrating → unacceptable); where plain bad is still right (bad luck, a bad cold); and slips like the product is defect and the service is very worst.",
    notes: [
      {
        heading: "Say what's wrong",
        text: "*The service was bad* doesn't help anyone fix it. Say what kind of bad:\n- The delivery was **late** and the box was **damaged**.\n- The charger is **faulty**: it stops working after ten minutes.\n- The Wi-Fi is **unreliable**: it drops every hour.",
      },
      {
        heading: "Words for problems",
        text: "**Everyday** (safe anywhere):\n- **poor**: low quality, before a noun (poor service, a poor network)\n- **broken**, **late**, **slow**, **rude**\n**Upgrade** (adds detail):\n- **disappointing**: worse than you hoped\n- **frustrating**: annoying because you can't fix it\n- **inconvenient**: causes you trouble\n- **unreliable**: doesn't work every time\n- **faulty**: a machine or product that doesn't work properly\n- **damaged**: broken or harmed, often in delivery\n- **overpriced**: costs too much for what it is\n- **careless**: done without enough care\n**Advanced** (for formal complaints):\n- **unacceptable**: so bad it must not continue\n- **unsatisfactory**: not good enough (official letters)",
      },
      {
        heading: "The complaint ladder",
        text: "Start polite and climb only if nothing changes. Three messages about the same broadband:\n1. Day 1: The connection has been **a bit unreliable** this week.\n2. Day 3: It's **frustrating**: it dropped five times today.\n3. Day 5: Five days without stable internet is **unacceptable**. Please send an engineer by Friday.\nJumping straight to *unacceptable* on day 1 makes people defensive.",
      },
      {
        heading: "Make the word fit",
        tone: "tip",
        text: "- **faulty** for products and machines: *a faulty charger*.\n- **damaged** for something broken on the way: **The parcel arrived damaged.**\n- **poor** goes before a noun: **poor service**, **poor quality**. *The service was poor* also works.\n- Plain **bad** is still right in fixed phrases: **bad luck**, **a bad cold**, **bad weather**, **bad news**.",
      },
      {
        heading: "Does this sound natural?",
        tone: "example",
        text: "- *The delivery was late, which was frustrating.* Natural.\n- *The parcel arrived damaged.* Natural.\n- *Your service is an atrocity.* A bit much: say **unacceptable**.\n- *My cold is very unacceptable.* Odd: just **a bad cold**.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *The product is defect* → **The product is faulty.** / **defective** (*defect* is a noun)\n- *The service is very worst* → **The service is terrible.** / **This is the worst service I've had.**\n- *The parcel came in damaged condition* → **The parcel arrived damaged.**\n- *Your service is too bad* → **Your service is really poor.** (*too* = more than you want)",
      },
    ],
    sheet: {
      definitions: [
        { term: "frustrating", meaning: "Annoying because you can't fix it." },
        { term: "unreliable", meaning: "Doesn't work every time." },
        { term: "faulty / damaged", meaning: "Doesn't work properly / broken, often in delivery." },
        { term: "unacceptable", meaning: "So bad it must not continue: the top of the ladder." },
      ],
      points: ["Say what kind of bad: late, damaged, faulty.", "Climb the ladder: a bit disappointing → frustrating → unacceptable.", "Bad is still right in bad luck, a bad cold."],
      mistakes: ["is defect", "very worst", "came in damaged condition"],
      tip: "A clear complaint says what's wrong and what you want done.",
    },
    choose: [
      { name: "charger", question: "Your new charger stops working after ten minutes. Best word?", right: ["faulty", "Yes: a product that doesn't work properly."], wrong: [["overpriced", "That's about cost."], ["rude", "That's about people."], ["damaged", "*Damaged* suggests broken in delivery; it may look fine."]] },
      { name: "first", question: "First message about Wi-Fi that drops now and then. Best tone?", right: ["The Wi-Fi has been a bit unreliable this week.", "Yes: polite, the bottom of the ladder."], wrong: [["Your Wi-Fi is totally unacceptable!", "Too strong for a first message."], ["The Wi-Fi is very worst.", "Not correct English."], ["Your Wi-Fi is not nice.", "Vague: say what is wrong."]] },
      { name: "defect", question: "Which is correct?", right: ["The washing machine is faulty.", "Yes."], wrong: [["The washing machine is defect.", "*Defect* is a noun: *faulty* / *defective*."], ["The washing machine is very worst.", "Not correct English."], ["The washing machine is in damaged condition.", "Wordy: *is damaged*."]] },
    ],
    speak: {
      prompt: "Listen, then say each line calmly. A clear complaint sounds firm, not angry.",
      lines: ["The parcel arrived damaged.", "The connection has been a bit unreliable this week.", "It's frustrating: it dropped five times today.", "I'm afraid this is unacceptable.", "Could you send a replacement by Friday?"],
    },
    message: {
      prompt: "A complaint email to an online shop. Tap every sentence with a **mistake** or a word that **doesn't fit**. There are 4.",
      segments: [
        ok("Dear Customer Care,", "Correct.", true),
        ok("I ordered a mixer grinder on 3 June (order 48213).", "Correct."),
        err(1, "It came in damaged condition.", "Wordy: **It arrived damaged.**"),
        err(2, "Also, the motor is defect.", "*Defect* is a noun: **the motor is faulty**."),
        err(3, "Your service is very worst.", "**This is very poor service.** / **The service has been terrible.**"),
        ok("Could you send a replacement or a refund by Friday?", "Correct: says what you want.", true),
        err(4, "Thanking you, bad regards,", "*Bad regards* isn't a phrase: **Kind regards,**"),
      ],
      ideas: ["came in damaged condition → arrived damaged", "is defect → is faulty", "very worst → very poor / terrible", "bad regards → Kind regards"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *The phone is defect.*", answers: ["The phone is faulty.", "The phone is defective."], why: "*Defect* is a noun." },
      { name: "fix2", question: "Make it shorter and type it: *The parcel came in damaged condition.*", answers: ["The parcel arrived damaged.", "The parcel came damaged.", "The parcel was damaged."], why: "*arrived damaged*." },
    ],
    teach: {
      prompt: "Teach it: how do you complain clearly, and better than “bad”?",
      model: "Say what kind of bad: late, damaged, faulty, unreliable, overpriced or rude. Faulty is for products that don't work; damaged is for things broken in delivery; poor goes before a noun, like poor service. Start polite and climb a ladder only if nothing changes: a bit disappointing, then frustrating, then unacceptable. Say what you want done, like a refund by Friday. Bad is still right in bad luck and a bad cold. Avoid is defect (say faulty) and very worst.",
    },
    exam: {
      sort: { question: "Put the complaint words on the ladder.", columns: ["mild", "middle", "strong"], rows: [["a bit disappointing", 0], ["frustrating", 1], ["unacceptable", 2], ["slightly inconvenient", 0]], why: "Start mild; climb only if nothing changes." },
      tap: { question: "Tap the wrong word.", text: "The headphones I bought are [defect].", why: "*faulty* / *defective*." },
      fix: { question: "Correct the sentence and type it: *The food was very worst.*", answers: ["The food was terrible.", "The food was really bad.", "The food was very bad.", "The food was awful.", "The food was very poor.", "The food was really poor."], why: "*Worst* needs *the*: or say *terrible*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "problem-words.p-damaged",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The parcel was broken when it reached you. Which is best?",
      "options": [
        {
          "text": "The parcel was very worst.",
          "feedback": "Not correct English."
        },
        {
          "text": "The parcel is defect.",
          "feedback": "*Defect* is a noun."
        },
        {
          "text": "The parcel arrived damaged.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The parcel came in damaged condition.",
          "feedback": "Wordy."
        }
      ]
    },
    {
      "id": "problem-words.p-late",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The train is often late; you can never be sure of it. It's:",
      "options": [
        {
          "text": "overpriced",
          "feedback": "That's about cost."
        },
        {
          "text": "faulty",
          "feedback": "That's for machines."
        },
        {
          "text": "unreliable",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "creative",
          "feedback": "That's praise for ideas."
        }
      ]
    },
    {
      "id": "problem-words.p-cost",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The café charges ₹400 for a small coffee. It's:",
      "options": [
        {
          "text": "rude",
          "feedback": "That's about people."
        },
        {
          "text": "damaged",
          "feedback": "That means broken."
        },
        {
          "text": "faulty",
          "feedback": "That's for machines."
        },
        {
          "text": "overpriced",
          "correct": true,
          "feedback": "Yes: costs too much for what it is."
        }
      ]
    },
    {
      "id": "problem-words.p-ladder",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is the strongest complaint word?",
      "options": [
        {
          "text": "a bit disappointing",
          "feedback": "Mild."
        },
        {
          "text": "frustrating",
          "feedback": "Middle."
        },
        {
          "text": "unacceptable",
          "correct": true,
          "feedback": "Yes: the top of the ladder."
        },
        {
          "text": "slightly inconvenient",
          "feedback": "Mild."
        }
      ]
    },
    {
      "id": "problem-words.p-luck",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Where is plain *bad* still the right word?",
      "options": [
        {
          "text": "I've had bad luck all week.",
          "correct": true,
          "feedback": "Yes: *bad luck* is a fixed phrase."
        },
        {
          "text": "The bad charger stopped working.",
          "feedback": "Say *faulty charger*."
        },
        {
          "text": "The service is very worst.",
          "feedback": "Say *terrible* or *very poor*."
        },
        {
          "text": "The parcel arrived bad.",
          "feedback": "Say *damaged*."
        }
      ]
    },
    {
      "id": "problem-words.p-first",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "First email about a broadband problem. Best opening line?",
      "options": [
        {
          "text": "Your broadband is defect.",
          "feedback": "Not correct English."
        },
        {
          "text": "The connection has been a bit unreliable this week.",
          "correct": true,
          "feedback": "Yes: polite to start."
        },
        {
          "text": "Your broadband is not nice.",
          "feedback": "Vague: say what is wrong."
        },
        {
          "text": "Your broadband is totally unacceptable!",
          "feedback": "Too strong for a first message."
        }
      ]
    },
    {
      "id": "problem-words.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "My new kettle is [defect].",
      "explanation": "*faulty* / *defective*.",
      "form": "tap"
    },
    {
      "id": "problem-words.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that should change.",
      "text": "The service at the bank was very [worst].",
      "explanation": "*very poor* / *terrible*.",
      "form": "tap"
    },
    {
      "id": "problem-words.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that is too strong for a first, polite message.",
      "text": "Hello, the Wi-Fi in room 204 is [unacceptable].",
      "explanation": "Start mild: *a bit unreliable*.",
      "form": "tap"
    },
    {
      "id": "problem-words.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wordy phrase.",
      "text": "The order came [in damaged condition].",
      "explanation": "*arrived damaged*.",
      "form": "tap"
    },
    {
      "id": "problem-words.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that doesn't fit: the courier was impolite.",
      "text": "The courier was very [faulty] on the phone.",
      "explanation": "*rude*.",
      "form": "tap"
    },
    {
      "id": "problem-words.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "Your customer care is [too] bad; nobody replies.",
      "explanation": "*really poor* (too = more than you want).",
      "form": "tap"
    },
    {
      "id": "problem-words.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which word fits?",
      "columns": [
        "faulty",
        "damaged",
        "overpriced"
      ],
      "rows": [
        {
          "label": "a charger that stops working",
          "answer": [
            0
          ]
        },
        {
          "label": "a box crushed in delivery",
          "answer": [
            1
          ]
        },
        {
          "label": "₹400 for a small coffee",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Matching problems.",
      "form": "table"
    },
    {
      "id": "problem-words.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Mild or strong?",
      "columns": [
        "mild",
        "strong"
      ],
      "rows": [
        {
          "label": "a bit disappointing",
          "answer": [
            0
          ]
        },
        {
          "label": "unacceptable",
          "answer": [
            1
          ]
        },
        {
          "label": "slightly inconvenient",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Start mild; climb if needed.",
      "form": "table"
    },
    {
      "id": "problem-words.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Correct or wrong?",
      "columns": [
        "Correct",
        "Wrong"
      ],
      "rows": [
        {
          "label": "The parcel arrived damaged.",
          "answer": [
            0
          ]
        },
        {
          "label": "The parcel is defect.",
          "answer": [
            1
          ]
        },
        {
          "label": "I've had bad luck.",
          "answer": [
            0
          ]
        },
        {
          "label": "The service is very worst.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Faulty, not defect; terrible, not very worst.",
      "form": "table"
    },
    {
      "id": "problem-words.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *The fan is defect.*",
      "fields": [
        {
          "answers": [
            "The fan is faulty.",
            "The fan is defective."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Defect* is a noun.",
      "form": "fix"
    },
    {
      "id": "problem-words.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Make it shorter and type it: *The books came in damaged condition.*",
      "fields": [
        {
          "answers": [
            "The books arrived damaged.",
            "The books came damaged.",
            "The books were damaged."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*arrived damaged*.",
      "form": "fix"
    },
    {
      "id": "problem-words.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *The hotel service was very worst.*",
      "fields": [
        {
          "answers": [
            "The hotel service was terrible.",
            "The hotel service was very poor.",
            "The hotel service was really poor.",
            "The hotel service was very bad.",
            "The hotel service was awful."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*terrible* / *very poor*.",
      "form": "fix"
    },
    {
      "id": "problem-words.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it polite for a first message and type it: *Your app is unacceptable.* (it crashes sometimes)",
      "fields": [
        {
          "answers": [
            "Your app has been a bit unreliable.",
            "The app has been a bit unreliable.",
            "Your app is a bit unreliable.",
            "The app is a bit unreliable.",
            "Your app has been crashing sometimes.",
            "The app has been crashing sometimes."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Start mild.",
      "form": "fix"
    },
    {
      "id": "problem-words.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *Your customer care is too bad.*",
      "fields": [
        {
          "answers": [
            "Your customer care is really poor.",
            "Your customer care is very poor.",
            "Your customer care is terrible.",
            "Your customer care is really bad.",
            "Your customer care is very bad."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Too* = more than you want.",
      "form": "fix"
    },
    {
      "id": "problem-words.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Use one word for *costs too much for what it is* and type the sentence: *The hotel costs too much for what it is.*",
      "fields": [
        {
          "answers": [
            "The hotel is overpriced.",
            "The hotel is very overpriced.",
            "The hotel is really overpriced.",
            "The hotel is a bit overpriced."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Overpriced*.",
      "form": "fix"
    },
    {
      "id": "problem-words.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is the difference between *faulty* and *damaged*? [2]",
      "modelAnswer": "Faulty means a product doesn't work properly, e.g. a faulty charger.\nDamaged means broken or harmed, often in delivery.",
      "form": "short"
    },
    {
      "id": "problem-words.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why should a first complaint start with a mild word? [2]",
      "modelAnswer": "A strong word like unacceptable straight away makes people defensive.\nStart with a bit disappointing or unreliable, and climb only if nothing changes.",
      "form": "short"
    },
    {
      "id": "problem-words.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Write the three steps of a complaint ladder about a late delivery. [3]",
      "modelAnswer": "Day 1: The delivery is a bit late; could you check?\nDay 3: It's frustrating: it's three days late now.\nDay 5: A week's delay is unacceptable; please refund me by Friday.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// General English, notes then a workshop (docs/english.md). Used to / be used to / get used to.

export const usedTo: Topic = {
  id: "used-to",
  ...usageLesson("used-to", {
    title: "Used to",
    summary: "Using used to + verb for past habits and states that are no longer true (I used to live in Lagos), its negative and question forms (didn't use to, Did you use to…?), and the different meaning of be used to / get used to + -ing (accustomed to).",
    notes: [
      {
        heading: "used to + verb: the past, not now",
        text: "**used to** + base verb = a past **habit** or **state** that is **no longer true**:\n- I **used to play** football every day. (I don't now) ✓\n- We **used to live** in Cairo. ✓\nThere is no present form: for now, use the present simple: I **play** football every day. (✗ *I use to play*)",
      },
      {
        heading: "Negatives and questions: use, not used",
        text: "After **did / didn't**, drop the **d**:\n- I **didn't use to** like coffee. ✓ (✗ *didn't used to*)\n- **Did** you **use to** walk to school? ✓ (✗ *Did you used to*)",
      },
      {
        heading: "be used to / get used to + -ing: accustomed",
        text: "A different meaning: **familiar with**, so it's no longer strange:\n- I**'m used to getting** up early. (it's normal for me) ✓\n- She's **getting used to living** in a big city. (it's becoming normal) ✓\nAfter *be/get used to*, use a **noun** or **-ing**, not the base verb: ✗ *I'm used to get up early.*",
      },
      {
        heading: "Which meaning?",
        tone: "example",
        text: "*I ___ (live) in a village, but now I live in a city.* → past, not now → **used to live**.\n*Now I ___ (live) in the city; it doesn't feel strange any more.* → accustomed → **am used to living**.",
      },
      { heading: "Common mistakes", tone: "mistake", text: "- *I use to play* (past) → **used to play**\n- *Did you used to…?* → **Did you use to…?**\n- *I'm used to wake up early* → **I'm used to waking up**\n- *I used to living there* → **I used to live there**" },
    ],
    sheet: {
      definitions: [
        { term: "used to + verb", meaning: "Past habits or states, no longer true: I used to live there." },
        { term: "be / get used to + -ing", meaning: "Accustomed to: I'm used to waking up early." },
      ],
      points: ["didn't use to; Did you use to…? (no d).", "No present form: use the present simple."],
      mistakes: ["I use to (past)", "Did you used to", "I'm used to wake", "used to living (past habit)"],
      tip: "Not true now? used to + verb. No longer strange? be used to + -ing.",
    },
    choose: [
      { name: "past", question: "When I was a child, I ___ afraid of the dark.", right: ["used to be", "Yes. A past state, no longer true."], wrong: [["use to be", "Past: *used to*."], ["was used to be", "Wrong."], ["am used to being", "That means *accustomed* now."]] },
      { name: "question", question: "___ you use to play an instrument?", right: ["Did", "Yes. *Did you use to…?*"], wrong: [["Do", "Past: *Did*."], ["Used", "*Did you use to…?*"], ["Were", "Wrong."]] },
    ],
    message: {
      prompt: "Here's a message. Tap every sentence with a **used to** mistake. There are 4.",
      segments: [
        ok("I used to hate running.", "Correct: past state, no longer true.", true),
        err(1, "I didn't used to run at all.", "Mistake: after *didn't*: **didn't use to**."),
        err(2, "Now I'm used to run five kilometres before breakfast.", "Mistake: accustomed: **I'm used to running**."),
        err(3, "My dad use to say I'd never stick with it.", "Mistake: past: **used to say**.", true),
        err(4, "Did you used to do any sport at school?", "Mistake: question: **Did you use to**…?"),
        ok("I'm slowly getting used to waking up early.", "Correct: *get used to* + -ing."),
      ],
      ideas: ["didn't used to → didn't use to", "I'm used to run → running", "use to say (past) → used to say", "Did you used to → use to"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *I use to live in Delhi, but now I live in Pune.*", answers: ["I used to live in Delhi, but now I live in Pune."], why: "Past: *used to*." },
      { name: "fix2", question: "Correct the sentence and type it: *She isn't used to drive on the left.*", answers: ["She isn't used to driving on the left.", "She is not used to driving on the left."], why: "*be used to* + -ing." },
    ],
    teach: {
      prompt: "Teach it: how do you use used to, and how is it different from be used to?",
      model: "Used to plus a base verb describes past habits or states that are no longer true, as in 'I used to live in Cairo'. After did or didn't, drop the d: 'Did you use to…?', 'I didn't use to'. Be used to or get used to plus a noun or -ing means being accustomed to something, as in 'I'm used to getting up early', so it is no longer strange.",
    },
    exam: {
      sort: { question: "Which form fits?", columns: ["used to + verb", "be used to + -ing"], rows: [["I ___ (have) long hair, but I cut it.", 0], ["He ___ (work) at night, so he isn't tired.", 1], ["We ___ (go) camping every summer as kids.", 0], ["I'm ___ (wait) for buses; they're always late.", 1]], why: "Past habit: used to + verb. Accustomed: be used to + -ing." },
      tap: { question: "Tap the wrong word.", text: "Did your grandparents [used] to live in a village?", why: "*Did… use to*." },
      fix: { question: "Correct the sentence and type it: *I am used to eat spicy food.*", answers: ["I am used to eating spicy food.", "I'm used to eating spicy food."], why: "*be used to* + -ing." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "used-to.p-past",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "I ___ live in Kolkata, but now I live in Chennai.",
      "options": [
        {
          "text": "was used to",
          "feedback": "Wrong meaning."
        },
        {
          "text": "used to",
          "correct": true,
          "feedback": "Yes. Past, not now."
        },
        {
          "text": "am used to",
          "feedback": "Means *accustomed*."
        },
        {
          "text": "use to",
          "feedback": "Past: *used to*."
        }
      ]
    },
    {
      "id": "used-to.p-neg",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "She ___ like vegetables as a child.",
      "options": [
        {
          "text": "didn't used to",
          "feedback": "After *didn't*: *use to*."
        },
        {
          "text": "usedn't",
          "feedback": "Wrong."
        },
        {
          "text": "not used to",
          "feedback": "Missing *didn't*."
        },
        {
          "text": "didn't use to",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "used-to.p-q",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "___ you use to have long hair?",
      "options": [
        {
          "text": "Did",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Were",
          "feedback": "Wrong."
        },
        {
          "text": "Used",
          "feedback": "Wrong."
        },
        {
          "text": "Do",
          "feedback": "Past: *Did*."
        }
      ]
    },
    {
      "id": "used-to.p-accustomed",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "I'm used to ___ early.",
      "options": [
        {
          "text": "gets up",
          "feedback": "Wrong."
        },
        {
          "text": "get up",
          "feedback": "After *be used to*: -ing."
        },
        {
          "text": "got up",
          "feedback": "Wrong."
        },
        {
          "text": "getting up",
          "correct": true,
          "feedback": "Yes. *be used to* + -ing."
        }
      ]
    },
    {
      "id": "used-to.p-getting",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "She's slowly getting used to ___ in a big city.",
      "options": [
        {
          "text": "lives",
          "feedback": "Wrong."
        },
        {
          "text": "living",
          "correct": true,
          "feedback": "Yes. *get used to* + -ing."
        },
        {
          "text": "live",
          "feedback": "Needs -ing."
        },
        {
          "text": "lived",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "used-to.p-which",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I'm used to hate maths before.",
          "feedback": "Wrong meaning and form."
        },
        {
          "text": "I used to hate maths, but now I'm used to doing it every day.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I used to hating maths.",
          "feedback": "*used to hate*."
        },
        {
          "text": "I use to hate maths, but now I'm used to do it every day.",
          "feedback": "*used to hate*; *used to doing*."
        }
      ]
    },
    {
      "id": "used-to.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "When I was young, I [use] to climb trees.",
      "explanation": "*used*.",
      "form": "tap"
    },
    {
      "id": "used-to.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "Did you [used] to play cricket?",
      "explanation": "*use*.",
      "form": "tap"
    },
    {
      "id": "used-to.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "I'm used to [drive] on busy roads.",
      "explanation": "*driving*.",
      "form": "tap"
    },
    {
      "id": "used-to.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "He didn't [used] to wear glasses.",
      "explanation": "*use*.",
      "form": "tap"
    },
    {
      "id": "used-to.p-tap-d1",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two wrong words.",
      "text": "I [use] to sleep late, but now I'm used to [wake] up early.",
      "explanation": "*used*; *waking*.",
      "form": "tap"
    },
    {
      "id": "used-to.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "They [are] used to live next door to us.",
      "explanation": "*used to live* (past habit): no *are*.",
      "form": "tap"
    },
    {
      "id": "used-to.p-sort-e",
      "kind": "grid",
      "marks": 2,
      "level": "easy",
      "question": "used to or be used to?",
      "columns": [
        "used to + verb",
        "be used to + -ing"
      ],
      "rows": [
        {
          "label": "I ___ ride a bike to school. (not now)",
          "answer": [
            0
          ]
        },
        {
          "label": "I ___ cycling in the rain. (it's normal)",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Past habit vs accustomed.",
      "form": "table"
    },
    {
      "id": "used-to.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "use or used?",
      "columns": [
        "use",
        "used"
      ],
      "rows": [
        {
          "label": "I ___ to swim a lot.",
          "answer": [
            1
          ]
        },
        {
          "label": "Did you ___ to swim?",
          "answer": [
            0
          ]
        },
        {
          "label": "I didn't ___ to swim.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "After did / didn't: use.",
      "form": "table"
    },
    {
      "id": "used-to.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Correct or not?",
      "columns": [
        "Correct",
        "Wrong"
      ],
      "rows": [
        {
          "label": "We used to live in a flat.",
          "answer": [
            0
          ]
        },
        {
          "label": "I'm used to cook for myself.",
          "answer": [
            1
          ]
        },
        {
          "label": "She's getting used to the noise.",
          "answer": [
            0
          ]
        },
        {
          "label": "Did he used to work here?",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "*used to cooking*; *Did he use to*.",
      "form": "table"
    },
    {
      "id": "used-to.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *I use to play the piano.* (past)",
      "fields": [
        {
          "answers": [
            "I used to play the piano."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*used to*.",
      "form": "fix"
    },
    {
      "id": "used-to.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *Did you used to live here?*",
      "fields": [
        {
          "answers": [
            "Did you use to live here?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*use*.",
      "form": "fix"
    },
    {
      "id": "used-to.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *I am used to eat late.*",
      "fields": [
        {
          "answers": [
            "I am used to eating late."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "-ing.",
      "form": "fix"
    },
    {
      "id": "used-to.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *She didn't used to like dogs.*",
      "fields": [
        {
          "answers": [
            "She didn't use to like dogs."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*use*.",
      "form": "fix"
    },
    {
      "id": "used-to.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *I use to walk to school, but now I'm used to take the bus.*",
      "fields": [
        {
          "answers": [
            "I used to walk to school, but now I'm used to taking the bus."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*used to walk*; *used to taking*.",
      "form": "fix"
    },
    {
      "id": "used-to.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *He is getting used to live alone.*",
      "fields": [
        {
          "answers": [
            "He is getting used to living alone."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "-ing.",
      "form": "fix"
    },
    {
      "id": "used-to.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What does *used to* + verb mean? Give an example. [2]",
      "modelAnswer": "It describes a past habit or state that is no longer true.\nFor example: I used to live in Cairo.",
      "form": "short"
    },
    {
      "id": "used-to.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why do we write *Did you use to…?* and not *Did you used to…?* [2]",
      "modelAnswer": "After did or didn't, the verb is in its base form.\nSo used loses its d: Did you use to…?",
      "form": "short"
    },
    {
      "id": "used-to.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain the difference between *I used to drive* and *I'm used to driving*. [3]",
      "modelAnswer": "I used to drive means I drove regularly in the past but don't now.\nI'm used to driving means driving is normal and familiar for me.\nThe first takes a base verb, the second takes -ing.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

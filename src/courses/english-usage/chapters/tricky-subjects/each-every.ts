import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// General English, notes then a workshop (docs/english.md). Each / every / everyone and other singular subjects.

export const eachEvery: Topic = {
  id: "each-every",
  ...usageLesson("each-every", {
    title: "Each, every and everyone",
    summary: "Using a singular verb after each, every, everyone, everybody, someone, nobody and anyone, even though they seem to mean many people; each of + plural noun + singular verb; and the difference between every day and everyday.",
    notes: [
      {
        heading: "Singular, even though they mean many",
        text: "These words take a **singular** verb (*is, has, was, does, -s*):\n- **every** + singular noun: **Every student has** a locker. ✓\n- **each** + singular noun: **Each room has** a balcony. ✓\n- **everyone, everybody, everything**: **Everyone is** here. ✓\n- **someone, somebody, anyone, nobody, no one**: **Nobody knows** the answer. ✓",
      },
      {
        heading: "Each of + plural",
        text: "**each of** + plural noun still takes a **singular** verb, because the subject is **each**:\n- **Each of** the boys **was** given a medal. ✓ (✗ *were*)\nBut **every** can't be followed by *of*: say **every one of** the boys or **each of** the boys.",
      },
      {
        heading: "Their after everyone",
        text: "*Everyone* takes a singular **verb**, but **their** is normal and correct for the pronoun:\n- **Everyone has** brought **their** lunch. ✓\nOnly the verb needs to be singular.",
      },
      {
        heading: "every day or everyday?",
        tone: "example",
        text: "- **every day** (two words) = each day: I walk **every day**. ✓\n- **everyday** (one word) = ordinary, before a noun: **everyday** clothes, **everyday** life. ✓\nTest: can you say *each day*? Then it's two words.",
      },
      { heading: "Common mistakes", tone: "mistake", text: "- *Every student have* → **has**\n- *Everyone are* → **is**\n- *Each of the girls were* → **was**\n- *Nobody know* → **knows**\n- *I go there everyday* → **every day**" },
    ],
    sheet: {
      definitions: [
        { term: "each, every, everyone, nobody…", meaning: "Take a singular verb: everyone is, nobody knows." },
        { term: "each of + plural", meaning: "Still singular: each of the boys was…" },
      ],
      points: ["Everyone… their is fine; only the verb is singular.", "every day = each day; everyday = ordinary."],
      mistakes: ["every student have", "everyone are", "each of them were", "nobody know"],
      tip: "Read *everyone* as *every one person*: singular.",
    },
    choose: [
      { name: "everyone", question: "Everyone in my class ___ a phone.", right: ["has", "Yes. *Everyone* is singular."], wrong: [["have", "Singular verb needed."], ["are having", "Wrong form."], ["haves", "Not a word."]] },
      { name: "each-of", question: "Each of the players ___ a new shirt.", right: ["was given", "Yes. The subject is *each*."], wrong: [["were given", "*Each* is singular."], ["are given", "Plural."], ["have been gave", "Wrong form."]] },
    ],
    message: {
      prompt: "Here's a message from a club leader. Tap every sentence with an agreement mistake. There are 4.",
      segments: [
        err(1, "Every member have to bring a water bottle on Saturday.", "Mistake: **every member has**.", true),
        ok("Everyone should bring their own snacks too.", "Correct: singular verb idea, and *their* is fine."),
        err(2, "Each of the teams are meeting at nine.", "Mistake: the subject is *each*, so **is meeting**."),
        err(3, "Nobody know the new route yet, so I'll send a map.", "Mistake: **Nobody knows**.", true),
        err(4, "Everybody were brilliant at last week's event.", "Mistake: **Everybody was**."),
        ok("Each player will get a certificate.", "Correct: *each* + singular noun."),
      ],
      ideas: ["Every member have → has", "Each of the teams are → is", "Nobody know → knows", "Everybody were → was"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *Everyone are welcome.*", answers: ["Everyone is welcome."], why: "*Everyone is*." },
      { name: "fix2", question: "Correct the sentence and type it: *Each of the rooms have a desk.*", answers: ["Each of the rooms has a desk."], why: "Subject *each*: *has*." },
    ],
    teach: {
      prompt: "Teach it: what verb do you use after each, every and everyone?",
      model: "Each, every, everyone, everybody, someone, nobody and anyone all take a singular verb, as in 'everyone is here' or 'nobody knows', even though they seem to mean many people. Each of followed by a plural noun is still singular, as in 'each of the boys was'. Their is fine after everyone, as in 'everyone brought their lunch'. Every day as two words means each day; everyday as one word means ordinary.",
    },
    exam: {
      sort: { question: "Which verb fits?", columns: ["is / has", "are / have"], rows: [["Everybody ___ ready.", 0], ["All the students ___ ready.", 1], ["Each of us ___ a key.", 0], ["Both of us ___ a key.", 1]], why: "each / every / everybody: singular. all / both: plural." },
      tap: { question: "Tap the wrong word.", text: "Nobody [want] to go first.", why: "*Nobody wants*." },
      fix: { question: "Correct the sentence and type it: *Every child need a warm coat.*", answers: ["Every child needs a warm coat."], why: "*Every child needs*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "each-every.p-everyone",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Everyone ___ invited.",
      "options": [
        {
          "text": "is",
          "correct": true,
          "feedback": "Yes. Singular."
        },
        {
          "text": "are",
          "feedback": "*Everyone* takes a singular verb."
        },
        {
          "text": "be",
          "feedback": "Wrong."
        },
        {
          "text": "were",
          "feedback": "Plural."
        }
      ]
    },
    {
      "id": "each-every.p-every",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Every room ___ a window.",
      "options": [
        {
          "text": "has",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "have",
          "feedback": "*every* + singular."
        },
        {
          "text": "having",
          "feedback": "Wrong."
        },
        {
          "text": "are having",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "each-every.p-nobody",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Nobody ___ the answer.",
      "options": [
        {
          "text": "knowing",
          "feedback": "Wrong."
        },
        {
          "text": "are knowing",
          "feedback": "Wrong."
        },
        {
          "text": "know",
          "feedback": "Singular verb."
        },
        {
          "text": "knows",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "each-every.p-each-of",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Each of the students ___ a certificate.",
      "options": [
        {
          "text": "are receiving",
          "feedback": "Plural."
        },
        {
          "text": "receives",
          "correct": true,
          "feedback": "Yes. Subject *each*."
        },
        {
          "text": "receive",
          "feedback": "Singular verb needed."
        },
        {
          "text": "have received",
          "feedback": "Plural."
        }
      ]
    },
    {
      "id": "each-every.p-their",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Everyone have brought their own lunch.",
          "feedback": "*has*."
        },
        {
          "text": "Everyone have brought his lunch.",
          "feedback": "*has*."
        },
        {
          "text": "Everyone has brought their own lunch.",
          "correct": true,
          "feedback": "Yes. Singular verb; *their* is fine."
        },
        {
          "text": "Everyone are bringing their own lunch.",
          "feedback": "*is*."
        }
      ]
    },
    {
      "id": "each-every.p-everyday",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I practise every days.",
          "feedback": "*every day*."
        },
        {
          "text": "I practise every day.",
          "correct": true,
          "feedback": "Yes. *every day* = each day."
        },
        {
          "text": "I practise everyday.",
          "feedback": "*everyday* means ordinary."
        },
        {
          "text": "I practise each days.",
          "feedback": "*each day*."
        }
      ]
    },
    {
      "id": "each-every.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "Every child [have] a book.",
      "explanation": "*has*.",
      "form": "tap"
    },
    {
      "id": "each-every.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "Everybody [are] waiting.",
      "explanation": "*is*.",
      "form": "tap"
    },
    {
      "id": "each-every.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "Each of the boxes [were] full.",
      "explanation": "*was*.",
      "form": "tap"
    },
    {
      "id": "each-every.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "Someone [have] taken my seat.",
      "explanation": "*has*.",
      "form": "tap"
    },
    {
      "id": "each-every.p-tap-d1",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two wrong words.",
      "text": "Nobody [know] why each of the lights [are] off.",
      "explanation": "*knows*; *is*.",
      "form": "tap"
    },
    {
      "id": "each-every.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "We go swimming [everyday].",
      "explanation": "*every day*.",
      "form": "tap"
    },
    {
      "id": "each-every.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "is or are?",
      "columns": [
        "is",
        "are"
      ],
      "rows": [
        {
          "label": "Everyone ___ happy.",
          "answer": [
            0
          ]
        },
        {
          "label": "All the students ___ happy.",
          "answer": [
            1
          ]
        },
        {
          "label": "Each student ___ happy.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "each/every/everyone: singular.",
      "form": "table"
    },
    {
      "id": "each-every.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "has or have?",
      "columns": [
        "has",
        "have"
      ],
      "rows": [
        {
          "label": "Nobody ___ called.",
          "answer": [
            0
          ]
        },
        {
          "label": "Both of them ___ called.",
          "answer": [
            1
          ]
        },
        {
          "label": "Each of them ___ called.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "both: plural.",
      "form": "table"
    },
    {
      "id": "each-every.p-sort-d",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "every day or everyday?",
      "columns": [
        "every day",
        "everyday"
      ],
      "rows": [
        {
          "label": "___ clothes",
          "answer": [
            1
          ]
        },
        {
          "label": "I run ___.",
          "answer": [
            0
          ]
        },
        {
          "label": "___ problems",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Before a noun: everyday.",
      "form": "table"
    },
    {
      "id": "each-every.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *Everyone are here.*",
      "fields": [
        {
          "answers": [
            "Everyone is here."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*is*.",
      "form": "fix"
    },
    {
      "id": "each-every.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *Every student need a pen.*",
      "fields": [
        {
          "answers": [
            "Every student needs a pen."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*needs*.",
      "form": "fix"
    },
    {
      "id": "each-every.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *Each of the cars were red.*",
      "fields": [
        {
          "answers": [
            "Each of the cars was red."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*was*.",
      "form": "fix"
    },
    {
      "id": "each-every.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *Nobody want to leave.*",
      "fields": [
        {
          "answers": [
            "Nobody wants to leave."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*wants*.",
      "form": "fix"
    },
    {
      "id": "each-every.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *Everybody have done their homework everyday.*",
      "fields": [
        {
          "answers": [
            "Everybody has done their homework every day."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*has*; *every day*.",
      "form": "fix"
    },
    {
      "id": "each-every.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *Each of the players have their own locker.*",
      "fields": [
        {
          "answers": [
            "Each of the players has their own locker."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*has*.",
      "form": "fix"
    },
    {
      "id": "each-every.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why do we say *Everyone is* and not *Everyone are*? [2]",
      "modelAnswer": "Everyone is grammatically singular, like every one person.\nSo it takes a singular verb: everyone is.",
      "form": "short"
    },
    {
      "id": "each-every.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Is *Everyone has their own book* correct? Explain. [2]",
      "modelAnswer": "Yes, it is correct.\nThe verb has is singular, and their is the normal pronoun after everyone.",
      "form": "short"
    },
    {
      "id": "each-every.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain the difference between *every day* and *everyday*, with an example of each. [3]",
      "modelAnswer": "Every day, two words, means each day.\nFor example: I walk to school every day.\nEveryday, one word, means ordinary and comes before a noun, e.g. everyday clothes.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// General English, notes then a workshop (docs/english.md). Learn / teach.

export const learnTeach: Topic = {
  id: "learn-teach",
  ...usageLesson("learn-teach", {
    title: "Learn or teach?",
    summary: "Choosing between learn (to get knowledge or a skill) and teach (to give knowledge or a skill to someone), with the patterns teach someone something, teach someone to do, learn from someone, and the past forms taught and learnt/learned.",
    notes: [
      {
        heading: "Getting or giving knowledge",
        text: "- **learn**: you **get** knowledge or a skill. I **learnt** to swim last summer. ✓\n- **teach**: you **give** knowledge or a skill to someone. My dad **taught** me to swim. ✓\nThe teacher **teaches**; the student **learns**.",
      },
      {
        heading: "Patterns and forms",
        text: "- **teach** someone something · **teach** someone **to** do / **how to** do: She **taught us** French. He **taught me to** drive. ✓\n- **learn** something · **learn to** do · **learn from** someone: I **learnt** a lot **from** her. ✓\n- Past: **teach → taught** (✗ *teached*); **learn → learnt** or **learned** (both fine in British English).",
      },
      {
        heading: "Same event, two ways",
        tone: "example",
        text: "Grandma shows Kofi how to cook rice.\n- **Grandma taught Kofi** to cook rice.\n- **Kofi learnt** to cook rice **from** Grandma.\n✗ *Grandma learnt Kofi to cook rice.*",
      },
      { heading: "Memory trick", tone: "tip", text: "- If a **person** comes straight after the verb (*___ me*), it's **teach**.\n- **Learn** never takes a person straight after it." },
      { heading: "Common mistakes", tone: "mistake", text: "- *She learnt me to swim* → **taught** me\n- *He teached us* → **taught**\n- *I want to learn him English* → **teach** him\n- *I learned it by my brother* → **from** my brother" },
    ],
    sheet: {
      definitions: [
        { term: "learn", meaning: "Get knowledge or a skill: learn French, learn to swim, learn from someone." },
        { term: "teach", meaning: "Give knowledge or a skill: teach me French, teach me to swim. Past: taught." },
      ],
      points: ["Person straight after the verb? teach.", "teach → taught; learn → learnt / learned."],
      mistakes: ["learnt me", "teached", "learn him English", "learned it by someone"],
      tip: "The teacher teaches; the learner learns.",
    },
    choose: [
      { name: "taught", question: "My older sister ___ me to ride a bike.", right: ["taught", "Yes. She gave me the skill."], wrong: [["learnt", "*learnt me* is wrong."], ["teached", "Not a word."], ["learned", "*learned me* is wrong."]] },
      { name: "from", question: "I learnt a lot ___ my grandfather.", right: ["from", "Yes. *learn from* someone."], wrong: [["by", "We learn *from* someone."], ["of", "Not the usual preposition."], ["to", "Doesn't fit."]] },
    ],
    message: {
      prompt: "Here's a message. Tap every sentence with a **learn / teach** mistake. There are 4.",
      segments: [
        ok("This summer I learnt to play the guitar.", "Correct: I got the skill.", true),
        err(1, "My cousin learnt me the first chords.", "Mistake: she gave me the skill, so **taught** me."),
        err(2, "She teached me for an hour every evening.", "Mistake: the past of teach is **taught**."),
        ok("I also learnt some songs from videos online.", "Correct: *learn from*."),
        err(3, "Now I want to learn my little brother to play too.", "Mistake: giving the skill to him, so **teach** my little brother.", true),
        err(4, "He says he'd prefer to learn it by our cousin, like I did.", "Mistake: we learn **from** someone: *learn it from our cousin*."),
      ],
      ideas: ["learnt me → taught me", "teached → taught", "learn my brother → teach", "learn it by our cousin → from"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *Who learned you to cook?*", answers: ["Who taught you to cook?", "Who taught you how to cook?"], why: "Giving the skill: *taught you*." },
      { name: "fix2", question: "Correct the sentence and type it: *Our coach teached us a new move.*", answers: ["Our coach taught us a new move."], why: "Past of teach: *taught*." },
    ],
    teach: {
      prompt: "Teach it: how do you choose between learn and teach?",
      model: "Learn means to get knowledge or a skill, as in 'I learnt to swim', and you learn from someone. Teach means to give knowledge or a skill to someone, so a person comes straight after it: 'she taught me to swim'. The past of teach is taught, never teached; learn becomes learnt or learned. If you can put me or him straight after the verb, it must be teach.",
    },
    exam: {
      sort: { question: "learn or teach?", columns: ["learn", "teach"], rows: [["Can you ___ me chess?", 1], ["I want to ___ Spanish.", 0], ["She'll ___ us to dance.", 1], ["We ___ from our mistakes.", 0]], why: "Person after the verb: teach." },
      tap: { question: "Tap the wrong word.", text: "My mother [learnt] me how to knit.", why: "*taught me*." },
      fix: { question: "Correct the sentence and type it: *I want to learn my dog some tricks.*", answers: ["I want to teach my dog some tricks."], why: "Giving the skill: *teach*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "learn-teach.p-taught",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Mr Ali ___ us history.",
      "options": [
        {
          "text": "teaches",
          "correct": true,
          "feedback": "Yes. He gives the knowledge."
        },
        {
          "text": "learns",
          "feedback": "*learns us* is wrong."
        },
        {
          "text": "teached",
          "feedback": "Not a word."
        },
        {
          "text": "learnt",
          "feedback": "Wrong verb."
        }
      ]
    },
    {
      "id": "learn-teach.p-learn",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "I'd love to ___ the piano.",
      "options": [
        {
          "text": "taught",
          "feedback": "Wrong form."
        },
        {
          "text": "learn",
          "correct": true,
          "feedback": "Yes. I get the skill."
        },
        {
          "text": "teach",
          "feedback": "I'd be giving the skill."
        },
        {
          "text": "learnt",
          "feedback": "Wrong form after *to*."
        }
      ]
    },
    {
      "id": "learn-teach.p-past",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Who ___ you to drive?",
      "options": [
        {
          "text": "learnt",
          "feedback": "*learnt you* is wrong."
        },
        {
          "text": "teached",
          "feedback": "Not a word."
        },
        {
          "text": "taught",
          "correct": true,
          "feedback": "Yes. Past of *teach*."
        },
        {
          "text": "teach",
          "feedback": "Needs the past."
        }
      ]
    },
    {
      "id": "learn-teach.p-from",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "She learnt Spanish ___ her grandmother.",
      "options": [
        {
          "text": "from",
          "correct": true,
          "feedback": "Yes. *learn from*."
        },
        {
          "text": "of",
          "feedback": "Not the usual preposition."
        },
        {
          "text": "by",
          "feedback": "We learn *from* someone."
        },
        {
          "text": "with",
          "feedback": "Changes the meaning."
        }
      ]
    },
    {
      "id": "learn-teach.p-how",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "He taught me how to swim.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "He teached me how to swim.",
          "feedback": "*taught*."
        },
        {
          "text": "He learnt me how to swim.",
          "feedback": "*taught me*."
        },
        {
          "text": "He taught to me how to swim.",
          "feedback": "No *to* before the person."
        }
      ]
    },
    {
      "id": "learn-teach.p-learned",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct in British English?",
      "options": [
        {
          "text": "Only *learnt* is correct.",
          "feedback": "*learned* is also fine."
        },
        {
          "text": "Only *learned* is correct.",
          "feedback": "*learnt* is common in British English."
        },
        {
          "text": "Neither: it's *taught*.",
          "feedback": "*taught* is the past of *teach*."
        },
        {
          "text": "Both *learnt* and *learned* are correct.",
          "correct": true,
          "feedback": "Yes. Both past forms are used."
        }
      ]
    },
    {
      "id": "learn-teach.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "My aunt [learnt] me to cook.",
      "explanation": "*taught* me.",
      "form": "tap"
    },
    {
      "id": "learn-teach.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "Our coach [teached] us a new game.",
      "explanation": "*taught*.",
      "form": "tap"
    },
    {
      "id": "learn-teach.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "I want to [learn] my brother to read.",
      "explanation": "*teach* my brother.",
      "form": "tap"
    },
    {
      "id": "learn-teach.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "I learnt a lot [by] my mistakes.",
      "explanation": "*from* my mistakes.",
      "form": "tap"
    },
    {
      "id": "learn-teach.p-tap-d1",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two wrong words.",
      "text": "She [learned] me French and I [teached] her Hindi.",
      "explanation": "*taught*; *taught*.",
      "form": "tap"
    },
    {
      "id": "learn-teach.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "Who [learned] you to play chess?",
      "explanation": "*taught*.",
      "form": "tap"
    },
    {
      "id": "learn-teach.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "learn or teach?",
      "columns": [
        "learn",
        "teach"
      ],
      "rows": [
        {
          "label": "___ me",
          "answer": [
            1
          ]
        },
        {
          "label": "___ to swim",
          "answer": [
            0
          ]
        },
        {
          "label": "___ from a book",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Person after it: teach.",
      "form": "table"
    },
    {
      "id": "learn-teach.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which past form?",
      "columns": [
        "learnt",
        "taught"
      ],
      "rows": [
        {
          "label": "She ___ me maths.",
          "answer": [
            1
          ]
        },
        {
          "label": "I ___ maths at school.",
          "answer": [
            0
          ]
        },
        {
          "label": "He ___ us to sing.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "teach → taught.",
      "form": "table"
    },
    {
      "id": "learn-teach.p-sort-d",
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
          "label": "She taught herself to code.",
          "answer": [
            0
          ]
        },
        {
          "label": "My dad learnt me to ride.",
          "answer": [
            1
          ]
        },
        {
          "label": "We learnt from our teacher.",
          "answer": [
            0
          ]
        },
        {
          "label": "He teached English for years.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "taught; learn from.",
      "form": "table"
    },
    {
      "id": "learn-teach.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *She learnt me to knit.*",
      "fields": [
        {
          "answers": [
            "She taught me to knit."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*taught me*.",
      "form": "fix"
    },
    {
      "id": "learn-teach.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *My father teached me to fish.*",
      "fields": [
        {
          "answers": [
            "My father taught me to fish."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*taught*.",
      "form": "fix"
    },
    {
      "id": "learn-teach.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *I'll learn you some words.*",
      "fields": [
        {
          "answers": [
            "I'll teach you some words."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*teach you*.",
      "form": "fix"
    },
    {
      "id": "learn-teach.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *I learnt it by my uncle.*",
      "fields": [
        {
          "answers": [
            "I learnt it from my uncle."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*from*.",
      "form": "fix"
    },
    {
      "id": "learn-teach.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *She learned me the song and I teached it to my sister.*",
      "fields": [
        {
          "answers": [
            "She taught me the song and I taught it to my sister."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*taught*; *taught*.",
      "form": "fix"
    },
    {
      "id": "learn-teach.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *Who learnt you all this?*",
      "fields": [
        {
          "answers": [
            "Who taught you all this?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*taught you*.",
      "form": "fix"
    },
    {
      "id": "learn-teach.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain the difference between *learn* and *teach*. [2]",
      "modelAnswer": "Learn means to get knowledge or a skill.\nTeach means to give knowledge or a skill to someone.",
      "form": "short"
    },
    {
      "id": "learn-teach.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What are the past forms of *teach* and *learn*? [2]",
      "modelAnswer": "Teach becomes taught, never teached.\nLearn becomes learnt or learned; both are used in British English.",
      "form": "short"
    },
    {
      "id": "learn-teach.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain why *She learnt me French* is wrong, and give two correct sentences about the same event. [3]",
      "modelAnswer": "Learn cannot have a person straight after it, because it means getting knowledge.\nShe taught me French.\nI learnt French from her.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

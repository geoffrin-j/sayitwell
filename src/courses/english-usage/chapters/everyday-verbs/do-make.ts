import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// General English, notes then a workshop (docs/english.md). Do / make.

export const doMake: Topic = {
  id: "do-make",
  ...usageLesson("do-make", {
    title: "Do or make?",
    summary: "Choosing between do (activities, work and jobs) and make (creating or producing something), and learning the common fixed phrases with each: do homework, do your best, make a mistake, make a decision.",
    notes: [
      {
        heading: "Do: activities, work and jobs",
        text: "Use **do** for tasks, work and general activity, where nothing new is created:\n- **do** homework, **do** the washing-up, **do** the shopping, **do** exercise\n- **do** your best, **do** well, **do** someone a favour, **do** business\n- **do** damage, **do** harm, **do** good\n- *What are you **doing**?* / *I've got nothing to **do**.*",
      },
      {
        heading: "Make: creating and producing",
        text: "Use **make** when something is **created** or **produced**:\n- **make** a cake, **make** tea, **make** a film, **make** a list\n- **make** a mistake, **make** a decision, **make** a plan, **make** a suggestion\n- **make** a noise, **make** money, **make** friends, **make** progress, **make** an effort\n- **make** a phone call, **make** an excuse, **make** the bed",
      },
      {
        heading: "Sort it out",
        tone: "example",
        text: "*I ___ my homework, then I ___ dinner.* → homework is a task → **did**; dinner is created → **made**.\n*Don't worry, everyone ___ mistakes.* → a fixed phrase → **makes**.",
      },
      { heading: "Memory trick", tone: "tip", text: "- **Make** → you **make** something that wasn't there before.\n- Not sure? Learn the phrase as a whole: *make a mistake*, *do your homework*." },
      { heading: "Common mistakes", tone: "mistake", text: "- *do a mistake* → **make a mistake**\n- *make my homework* → **do my homework**\n- *do a decision* → **make a decision**\n- *make exercise* → **do exercise**\n- *make me a favour* → **do me a favour**" },
    ],
    sheet: {
      definitions: [
        { term: "do", meaning: "Tasks, work, activities: do homework, do exercise, do your best, do a favour." },
        { term: "make", meaning: "Creating or producing: make a cake, make a mistake, make a decision, make money." },
      ],
      points: ["Created something? make.", "A task or activity? do.", "Learn the fixed phrases as wholes."],
      mistakes: ["do a mistake", "make homework", "do a decision", "make exercise", "make a favour"],
      tip: "*make* = something new exists afterwards.",
    },
    choose: [
      { name: "mistake", question: "I ___ three mistakes in the test.", right: ["made", "Yes. *make a mistake*."], wrong: [["did", "We *make* mistakes."], ["done", "Wrong form, and wrong verb."], ["had", "Doesn't fit the phrase."]] },
      { name: "favour", question: "Could you ___ me a favour?", right: ["do", "Yes. *do someone a favour*."], wrong: [["make", "We *do* favours."], ["give", "The phrase is *do a favour*."], ["take", "Doesn't fit."]] },
    ],
    message: {
      prompt: "Here's a message. Tap every sentence with a **do / make** mistake. There are 4.",
      segments: [
        ok("Sorry I couldn't call last night.", "Correct: no do/make here.", true),
        err(1, "I had to make all my maths homework.", "Mistake: homework is a task, so **do my homework**."),
        err(2, "Then I did a cake for my sister's birthday.", "Mistake: a cake is created, so **made a cake**."),
        ok("It looked strange, but I did my best.", "Correct: *do your best*."),
        err(3, "I think I did a mistake with the sugar.", "Mistake: **made a mistake**.", true),
        ok("Let's make a plan for the weekend.", "Correct: *make a plan*."),
        err(4, "Maybe we could make some exercise in the park?", "Mistake: **do some exercise**."),
      ],
      ideas: ["make homework → do", "did a cake → made", "did a mistake → made", "make exercise → do"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *We need to do a decision today.*", answers: ["We need to make a decision today."], why: "*make a decision*." },
      { name: "fix2", question: "Correct the sentence and type it: *Have you made the washing-up?*", answers: ["Have you done the washing-up?", "Have you done the washing up?"], why: "A household task: *do the washing-up*." },
    ],
    teach: {
      prompt: "Teach it: how do you choose between do and make?",
      model: "Use make when you create or produce something that wasn't there before, as in make a cake or make a list, and in fixed phrases like make a mistake, make a decision and make money. Use do for tasks, work and activities, as in do homework, do exercise, do the shopping, and in phrases like do your best and do someone a favour. When in doubt, learn the whole phrase.",
    },
    exam: {
      sort: { question: "do or make?", columns: ["do", "make"], rows: [["___ a noise", 1], ["___ the ironing", 0], ["___ friends", 1], ["___ well in a test", 0]], why: "Create or fixed *make* phrase; task or *do well*." },
      tap: { question: "Tap the wrong word.", text: "He [did] a lot of money last year.", why: "*made money*." },
      fix: { question: "Correct the sentence and type it: *I always make my best.*", answers: ["I always do my best."], why: "*do your best*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "do-make.p-hw",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Have you ___ your homework?",
      "options": [
        {
          "text": "done",
          "correct": true,
          "feedback": "Yes. *do homework*."
        },
        {
          "text": "did",
          "feedback": "Wrong form after *have*."
        },
        {
          "text": "make",
          "feedback": "Wrong verb."
        },
        {
          "text": "made",
          "feedback": "*make homework* is wrong."
        }
      ]
    },
    {
      "id": "do-make.p-cake",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "She ___ a cake for the party.",
      "options": [
        {
          "text": "done",
          "feedback": "Wrong form."
        },
        {
          "text": "made",
          "correct": true,
          "feedback": "Yes. Created something."
        },
        {
          "text": "did",
          "feedback": "We *make* cakes."
        },
        {
          "text": "do",
          "feedback": "Wrong verb."
        }
      ]
    },
    {
      "id": "do-make.p-decision",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "It's time to ___ a decision.",
      "options": [
        {
          "text": "make",
          "correct": true,
          "feedback": "Yes. *make a decision*."
        },
        {
          "text": "do",
          "feedback": "We *make* decisions."
        },
        {
          "text": "take on",
          "feedback": "Doesn't fit."
        },
        {
          "text": "have",
          "feedback": "Not the usual phrase."
        }
      ]
    },
    {
      "id": "do-make.p-best",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Don't worry about winning; just ___ your best.",
      "options": [
        {
          "text": "have",
          "feedback": "Doesn't fit."
        },
        {
          "text": "give",
          "feedback": "Not with *your best* here."
        },
        {
          "text": "make",
          "feedback": "We *do* our best."
        },
        {
          "text": "do",
          "correct": true,
          "feedback": "Yes. *do your best*."
        }
      ]
    },
    {
      "id": "do-make.p-noise",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Please don't ___ so much noise.",
      "options": [
        {
          "text": "give",
          "feedback": "Doesn't fit."
        },
        {
          "text": "have",
          "feedback": "Doesn't fit."
        },
        {
          "text": "do",
          "feedback": "We *make* noise."
        },
        {
          "text": "make",
          "correct": true,
          "feedback": "Yes. *make a noise*."
        }
      ]
    },
    {
      "id": "do-make.p-damage",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "The storm did a lot of noise.",
          "feedback": "*make noise*."
        },
        {
          "text": "The storm made a lot of damage.",
          "feedback": "We *do* damage."
        },
        {
          "text": "The storm made its best.",
          "feedback": "*do its best*."
        },
        {
          "text": "The storm did a lot of damage.",
          "correct": true,
          "feedback": "Yes. *do damage*."
        }
      ]
    },
    {
      "id": "do-make.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "I always [make] my homework after dinner.",
      "explanation": "*do my homework*.",
      "form": "tap"
    },
    {
      "id": "do-make.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "Everyone [does] mistakes.",
      "explanation": "*makes mistakes*.",
      "form": "tap"
    },
    {
      "id": "do-make.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "Could you [make] me a favour?",
      "explanation": "*do me a favour*.",
      "form": "tap"
    },
    {
      "id": "do-make.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "We need to [do] a plan.",
      "explanation": "*make a plan*.",
      "form": "tap"
    },
    {
      "id": "do-make.p-tap-d1",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two wrong words.",
      "text": "I [made] my best, but I still [did] two mistakes.",
      "explanation": "*did my best*; *made two mistakes*.",
      "form": "tap"
    },
    {
      "id": "do-make.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "He [does] a lot of money from his shop.",
      "explanation": "*makes money*.",
      "form": "tap"
    },
    {
      "id": "do-make.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "do or make?",
      "columns": [
        "do",
        "make"
      ],
      "rows": [
        {
          "label": "___ the shopping",
          "answer": [
            0
          ]
        },
        {
          "label": "___ tea",
          "answer": [
            1
          ]
        },
        {
          "label": "___ exercise",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Tasks: do; creating: make.",
      "form": "table"
    },
    {
      "id": "do-make.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "do or make?",
      "columns": [
        "do",
        "make"
      ],
      "rows": [
        {
          "label": "___ friends",
          "answer": [
            1
          ]
        },
        {
          "label": "___ the washing-up",
          "answer": [
            0
          ]
        },
        {
          "label": "___ an effort",
          "answer": [
            1
          ]
        },
        {
          "label": "___ well",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Fixed phrases.",
      "form": "table"
    },
    {
      "id": "do-make.p-sort-d",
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
          "label": "She made a phone call.",
          "answer": [
            0
          ]
        },
        {
          "label": "They did a lot of progress.",
          "answer": [
            1
          ]
        },
        {
          "label": "I did the ironing.",
          "answer": [
            0
          ]
        },
        {
          "label": "He made his homework.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "*make progress*; *do homework*.",
      "form": "table"
    },
    {
      "id": "do-make.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *I did a mistake.*",
      "fields": [
        {
          "answers": [
            "I made a mistake."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*make a mistake*.",
      "form": "fix"
    },
    {
      "id": "do-make.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *She makes her homework every evening.*",
      "fields": [
        {
          "answers": [
            "She does her homework every evening."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*do homework*.",
      "form": "fix"
    },
    {
      "id": "do-make.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *Can you make me a favour?*",
      "fields": [
        {
          "answers": [
            "Can you do me a favour?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*do a favour*.",
      "form": "fix"
    },
    {
      "id": "do-make.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *We did a decision.*",
      "fields": [
        {
          "answers": [
            "We made a decision."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*make a decision*.",
      "form": "fix"
    },
    {
      "id": "do-make.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *He made exercise and did a lot of progress.*",
      "fields": [
        {
          "answers": [
            "He did exercise and made a lot of progress."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*do exercise*; *make progress*.",
      "form": "fix"
    },
    {
      "id": "do-make.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *Don't do so much noise while I make my homework.*",
      "fields": [
        {
          "answers": [
            "Don't make so much noise while I do my homework."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*make noise*; *do homework*.",
      "form": "fix"
    },
    {
      "id": "do-make.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is the main difference between *do* and *make*? Give an example of each. [2]",
      "modelAnswer": "Make is for creating or producing something, e.g. make a cake.\nDo is for tasks, work and activities, e.g. do homework.",
      "form": "short"
    },
    {
      "id": "do-make.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two fixed phrases with *make* that don't seem to create anything, and use one in a sentence. [2]",
      "modelAnswer": "Make a mistake, make a decision (or make friends, make progress, make an effort).\nA sentence such as: I made a mistake in the test.",
      "form": "short"
    },
    {
      "id": "do-make.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why is *do* used in *do your best* and *do someone a favour*, and how should you learn such phrases? [3]",
      "modelAnswer": "These are activities, not things created, so they use do.\nMany do/make phrases are fixed and don't follow a simple rule.\nThe best way is to learn the whole phrase as one unit.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

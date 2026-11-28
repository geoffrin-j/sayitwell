import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// General English, notes then a workshop (docs/english.md). Must / have to / mustn't / don't have to.

export const mustHaveTo: Topic = {
  id: "must-have-to",
  ...usageLesson("must-have-to", {
    title: "Must or have to?",
    summary: "Choosing between must (the speaker's own sense of necessity, rules and notices) and have to (necessity from outside), the big difference between mustn't (not allowed) and don't have to (not necessary), and had to for the past.",
    notes: [
      {
        heading: "Must and have to",
        text: "Both mean something is **necessary**:\n- **must**: often the **speaker's own** feeling, or written rules and notices. I **must** call my grandmother. *Visitors **must** sign in.* ✓\n- **have to**: necessity from **outside**: a rule, a law, someone else. I **have to** wear a uniform at school. ✓\nIn everyday speech they often overlap.",
      },
      {
        heading: "The negatives are very different",
        text: "- **mustn't** = **not allowed**: You **mustn't** use your phone in the exam. ✓\n- **don't have to** = **not necessary** (you can if you want): You **don't have to** come; it's optional. ✓\nMixing these up changes the meaning completely.",
      },
      {
        heading: "Past, future and questions",
        text: "- Past: **had to** (there's no past of *must*). Yesterday I **had to** leave early. ✓ (✗ *musted*, ✗ *I must leave yesterday*)\n- Future: **will have to**. You**'ll have to** wait. ✓\n- Questions: **Do I have to…?** or **Must I…?** ✓ (✗ *Do I must…?*)\n- **must** also shows you're sure something is true: She **must** be tired after that journey.",
      },
      {
        heading: "Not allowed or not necessary?",
        tone: "example",
        text: "*It's a free concert. You ___ buy a ticket.* → not necessary → **don't have to**.\n*It's a hospital. You ___ make a noise.* → not allowed → **mustn't**.",
      },
      { heading: "Memory trick", tone: "tip", text: "- **mustn't** = **must not do it**.\n- **don't have to** = **no need**." },
      { heading: "Common mistakes", tone: "mistake", text: "- *You mustn't pay; it's free* → **don't have to**\n- *You don't have to smoke here* (a rule) → **mustn't**\n- *Yesterday I must work late* → **had to**\n- *Do I must sign?* → **Do I have to** / **Must I**" },
    ],
    sheet: {
      definitions: [
        { term: "must / have to", meaning: "Necessary: must (speaker's feeling, notices); have to (outside rules)." },
        { term: "mustn't", meaning: "Not allowed." },
        { term: "don't have to", meaning: "Not necessary; you can if you want." },
      ],
      points: ["Past: had to. Future: will have to.", "Questions: Do I have to…? / Must I…?", "must can also mean *I'm sure*: she must be tired."],
      mistakes: ["mustn't (when you mean not necessary)", "musted / must yesterday", "Do I must…?"],
      tip: "mustn't = don't do it. don't have to = no need.",
    },
    choose: [
      { name: "free", question: "Entry is free, so you ___ pay.", right: ["don't have to", "Yes. Not necessary."], wrong: [["mustn't", "That means you're not allowed to pay."], ["must", "The opposite."], ["have to", "It's free."]] },
      { name: "past", question: "The bus broke down, so we ___ walk home.", right: ["had to", "Yes. Past necessity."], wrong: [["must", "No past form."], ["musted", "Not a word."], ["have to", "Wrong tense."]] },
    ],
    message: {
      prompt: "Here's a message about a school trip. Tap every sentence with a **must / have to** mistake. There are 4.",
      segments: [
        ok("Hi everyone, here are the rules for Friday's trip.", "Correct.", true),
        err(1, "You don't have to leave the group without a teacher.", "Mistake: it's not allowed, so **mustn't** leave."),
        err(2, "Lunch is provided, so you mustn't bring food.", "Mistake: it's not necessary, so **don't have to** bring food."),
        ok("You must bring a coat, as it may rain.", "Correct: necessary."),
        err(3, "Last year some students must wait an hour for the coach.", "Mistake: past, so **had to** wait.", true),
        err(4, "Do we must wear uniform? Yes, please do.", "Mistake: question form, **Do we have to** wear (or **Must we** wear)."),
      ],
      ideas: ["don't have to leave (not allowed) → mustn't", "mustn't bring (not necessary) → don't have to", "must wait (past) → had to", "Do we must → Do we have to"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *Yesterday I must stay late at work.*", answers: ["Yesterday I had to stay late at work."], why: "Past: *had to*." },
      { name: "fix2", question: "Correct the sentence and type it: *It's Sunday, so you mustn't get up early.* (You can if you want.)", answers: ["It's Sunday, so you don't have to get up early.", "It is Sunday, so you don't have to get up early."], why: "Not necessary: *don't have to*." },
    ],
    teach: {
      prompt: "Teach it: how do you choose between must, have to, mustn't and don't have to?",
      model: "Must and have to both mean something is necessary: must often expresses the speaker's own feeling or a written rule, and have to a necessity from outside. In the negative they are very different: mustn't means not allowed, while don't have to means not necessary. Must has no past, so use had to, and for questions use 'Do I have to…?' or 'Must I…?'.",
    },
    exam: {
      sort: { question: "mustn't or don't have to?", columns: ["mustn't", "don't have to"], rows: [["You ___ touch the paintings.", 0], ["You ___ wear a tie; it's casual.", 1], ["You ___ cross on a red light.", 0], ["We ___ hurry; there's plenty of time.", 1]], why: "Not allowed: mustn't. Not necessary: don't have to." },
      tap: { question: "Tap the wrong word.", text: "Last night I [must] finish my project.", why: "Past: *had to*." },
      fix: { question: "Correct the sentence and type it: *Do I must show my passport?*", answers: ["Do I have to show my passport?", "Must I show my passport?"], why: "*Do I have to…?* / *Must I…?*" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "must-have-to.p-free",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "It's free, so you ___ pay.",
      "options": [
        {
          "text": "don't have to",
          "correct": true,
          "feedback": "Yes. Not necessary."
        },
        {
          "text": "mustn't",
          "feedback": "That means not allowed."
        },
        {
          "text": "must",
          "feedback": "Opposite."
        },
        {
          "text": "have to",
          "feedback": "Opposite."
        }
      ]
    },
    {
      "id": "must-have-to.p-rule",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "You ___ smoke in the building.",
      "options": [
        {
          "text": "must",
          "feedback": "Opposite."
        },
        {
          "text": "mustn't",
          "correct": true,
          "feedback": "Yes. Not allowed."
        },
        {
          "text": "haven't to",
          "feedback": "Not standard."
        },
        {
          "text": "don't have to",
          "feedback": "That means not necessary."
        }
      ]
    },
    {
      "id": "must-have-to.p-past",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "We ___ wait an hour at the airport.",
      "options": [
        {
          "text": "musted",
          "feedback": "Not a word."
        },
        {
          "text": "had to",
          "correct": true,
          "feedback": "Yes. Past."
        },
        {
          "text": "have to",
          "feedback": "Wrong tense."
        },
        {
          "text": "must",
          "feedback": "No past form."
        }
      ]
    },
    {
      "id": "must-have-to.p-question",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "___ wear a uniform at your school?",
      "options": [
        {
          "text": "Must you to",
          "feedback": "No *to*."
        },
        {
          "text": "Do you have to",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Do you must",
          "feedback": "Not a form."
        },
        {
          "text": "Have you to",
          "feedback": "Old-fashioned."
        }
      ]
    },
    {
      "id": "must-have-to.p-future",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "You ___ book in advance next time.",
      "options": [
        {
          "text": "musted",
          "feedback": "Not a word."
        },
        {
          "text": "will must",
          "feedback": "Two modals."
        },
        {
          "text": "will have to",
          "correct": true,
          "feedback": "Yes. Future necessity."
        },
        {
          "text": "must to",
          "feedback": "No *to*."
        }
      ]
    },
    {
      "id": "must-have-to.p-sure",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "\"She's been travelling all day.\" \"She ___ be exhausted.\"",
      "options": [
        {
          "text": "has to",
          "feedback": "Less natural for a guess."
        },
        {
          "text": "mustn't",
          "feedback": "Wrong meaning."
        },
        {
          "text": "doesn't have to",
          "feedback": "Wrong meaning."
        },
        {
          "text": "must",
          "correct": true,
          "feedback": "Yes. You're sure."
        }
      ]
    },
    {
      "id": "must-have-to.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "Yesterday I [must] get up at five.",
      "explanation": "*had to*.",
      "form": "tap"
    },
    {
      "id": "must-have-to.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong words.",
      "text": "Do we [must] bring our books?",
      "explanation": "*have to*.",
      "form": "tap"
    },
    {
      "id": "must-have-to.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong words.",
      "text": "It's optional, so you [mustn't] come.",
      "explanation": "*don't have to*.",
      "form": "tap"
    },
    {
      "id": "must-have-to.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong words.",
      "text": "Swimming is dangerous here: you [don't have to] swim.",
      "explanation": "Not allowed: *mustn't*.",
      "form": "tap"
    },
    {
      "id": "must-have-to.p-tap-d1",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two wrong words.",
      "text": "Last week we [must] work late, and next week we will [must] work late again.",
      "explanation": "*had to*; *have to*.",
      "form": "tap"
    },
    {
      "id": "must-have-to.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "You [musted] show your ticket.",
      "explanation": "*had to*.",
      "form": "tap"
    },
    {
      "id": "must-have-to.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "mustn't or don't have to?",
      "columns": [
        "mustn't",
        "don't have to"
      ],
      "rows": [
        {
          "label": "___ cheat in exams",
          "answer": [
            0
          ]
        },
        {
          "label": "___ hurry; there's time",
          "answer": [
            1
          ]
        },
        {
          "label": "___ touch the wires",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Not allowed / not necessary.",
      "form": "table"
    },
    {
      "id": "must-have-to.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which form fits?",
      "columns": [
        "must",
        "had to",
        "will have to"
      ],
      "rows": [
        {
          "label": "Yesterday I ___ walk home.",
          "answer": [
            1
          ]
        },
        {
          "label": "I ___ remember to call Mum.",
          "answer": [
            0
          ]
        },
        {
          "label": "Next week you ___ take a test.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Past: had to; future: will have to.",
      "form": "table"
    },
    {
      "id": "must-have-to.p-sort-d",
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
          "label": "You don't have to come if you're busy.",
          "answer": [
            0
          ]
        },
        {
          "label": "You mustn't to park here.",
          "answer": [
            1
          ]
        },
        {
          "label": "Did you have to wait long?",
          "answer": [
            0
          ]
        },
        {
          "label": "We must stay late yesterday.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "No *to* after *mustn't*; past *had to*.",
      "form": "table"
    },
    {
      "id": "must-have-to.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *Yesterday I must study.*",
      "fields": [
        {
          "answers": [
            "Yesterday I had to study."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*had to*.",
      "form": "fix"
    },
    {
      "id": "must-have-to.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *Do I must pay now?*",
      "fields": [
        {
          "answers": [
            "Do I have to pay now?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Do I have to*.",
      "form": "fix"
    },
    {
      "id": "must-have-to.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *It's a holiday, so we mustn't go to school.* (It isn't necessary.)",
      "fields": [
        {
          "answers": [
            "It's a holiday, so we don't have to go to school."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*don't have to*.",
      "form": "fix"
    },
    {
      "id": "must-have-to.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *You don't have to use your phone in the exam.* (It's against the rules.)",
      "fields": [
        {
          "answers": [
            "You mustn't use your phone in the exam."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*mustn't*.",
      "form": "fix"
    },
    {
      "id": "must-have-to.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *Next year you will must wear a uniform.*",
      "fields": [
        {
          "answers": [
            "Next year you will have to wear a uniform."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*will have to*.",
      "form": "fix"
    },
    {
      "id": "must-have-to.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *We musted leave early because the bus came.*",
      "fields": [
        {
          "answers": [
            "We had to leave early because the bus came."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*had to*.",
      "form": "fix"
    },
    {
      "id": "must-have-to.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is the difference between *mustn't* and *don't have to*? [2]",
      "modelAnswer": "Mustn't means something is not allowed.\nDon't have to means something is not necessary, but you can if you want.",
      "form": "short"
    },
    {
      "id": "must-have-to.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "*Must* has no past form. How do you talk about past necessity? Give an example. [2]",
      "modelAnswer": "Use had to for past necessity.\nFor example: Yesterday I had to leave early.",
      "form": "short"
    },
    {
      "id": "must-have-to.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain the difference between *I must call my grandmother* and *I have to wear a uniform*. [3]",
      "modelAnswer": "Must often shows the speaker's own feeling that something is necessary.\nHave to often shows a necessity from outside, such as a rule.\nSo the first is a personal decision, the second a school rule.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

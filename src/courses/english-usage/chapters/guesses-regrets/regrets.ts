import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 21 (Linking and structure), gap check 2. Regrets and wishes.

export const regrets: Topic = {
  id: "regrets",
  ...usageLesson("regrets", {
    title: "I should have, I wish, if only: regrets",
    summary: "Talking about things you'd like to be different: should have / shouldn't have + past participle for regrets and mild criticism (I should have left earlier; You shouldn't have shouted), I wish + past for now (I wish I had more time; I wish I could drive) and + had + past participle for the past (I wish I had listened), if only for strong feelings, and taking responsibility at work (I should have checked the figures), with slips like I should have went, I wish I have and I wish I would know.",
    notes: [
      {
        heading: "should have: regrets",
        text: "**should have + past participle** = it was a good idea, but I didn't do it:\n- I **should have left** earlier. (I left late, and I missed the bus.)\n- We **should have booked** the tickets last week.\n**shouldn't have** = it was a bad idea, but I did it:\n- I **shouldn't have eaten** so much.",
      },
      {
        heading: "should have: mild criticism",
        text: "To someone else, it can criticise, so use it carefully:\n- *You **should have told** me.* (I'm a bit hurt.)\n- *You **shouldn't have shouted** at him.*\nSofter: **It might have been better to tell me.**\nAt work, saying it about **yourself** shows responsibility: **I should have checked the figures. I'll fix it today.**",
      },
      {
        heading: "I wish: now and the past",
        text: "**Now** (I want this to be different now): *I wish* + **past**:\n- I **wish I had** more time. I **wish I could** drive. I **wish I lived** closer to work.\n**The past** (I regret it): *I wish* + **had + past participle**:\n- I **wish I had listened** to my teacher. I **wish I hadn't said** that.",
      },
      {
        heading: "if only: stronger",
        text: "**If only** is a stronger *I wish*, often with feeling:\n- **If only** I had more money!\n- **If only** we **had left** ten minutes earlier!\nUse it sparingly: once is powerful; often sounds dramatic.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *I should have went* → **I should have gone**\n- *I wish I have more time* → **I wish I had more time**\n- *I wish I would know* → **I wish I knew**\n- *I wish I listened* (past regret) → **I wish I had listened**\n- *You should have to tell me* → **You should have told me**",
      },
    ],
    sheet: {
      definitions: [{ term: "regret", meaning: "Feeling sorry about something you did or didn't do." }],
      points: ["should have / shouldn't have + past participle.", "I wish + past (now); I wish + had + past participle (past).", "If only: stronger."],
      mistakes: ["should have went", "I wish I have", "I wish I would know"],
      tip: "About yourself at work: *I should have checked. I'll fix it.*",
    },
    choose: [
      { name: "should", question: "You missed the train because you left home late. What do you say?", right: ["I should have left earlier.", "Yes."], wrong: [["I should left earlier.", "Needs *have*."], ["I should have leave earlier.", "*have left*."], ["I must have left earlier.", "That's a guess, not a regret."]] },
      { name: "wish-now", question: "You can't drive, and you'd like to. Which is correct?", right: ["I wish I could drive.", "Yes: now → past form."], wrong: [["I wish I can drive.", "*could*."], ["I wish I would drive.", "Not for yourself."], ["I wish I had driven.", "That's about the past."]] },
      { name: "wish-past", question: "You said something unkind yesterday and regret it. Which is correct?", right: ["I wish I hadn't said that.", "Yes: past regret."], wrong: [["I wish I didn't say that.", "*hadn't said*."], ["I wish I don't say that.", "No."], ["I wish I wouldn't say that.", "No."]] },
    ],
    fixes: [
      { name: "gone", question: "Correct it and type it: *We should have went to the doctor.*", answers: ["We should have gone to the doctor."], why: "*should have gone*." },
      { name: "had", question: "Correct it and type it: *I wish I have more time.*", answers: ["I wish I had more time."], why: "*I wish I had*." },
    ],
    teach: {
      prompt: "Teach it: how do you talk about regrets?",
      model: "Use should have with the past participle for something that was a good idea but you didn't do: I should have left earlier. Shouldn't have is for a bad idea you did. Said to someone else, should have can criticise, so be careful; about yourself at work, it shows responsibility. For now, use I wish with a past form: I wish I had more time, I wish I could drive. For the past, use I wish with had and the past participle: I wish I had listened. If only is stronger.",
    },
    exam: {
      sort: { question: "About now, or about the past?", columns: ["now", "the past"], rows: [["I wish I lived nearer.", 0], ["I wish I had studied harder.", 1], ["I wish I could swim.", 0], ["I should have called you.", 1]], why: "Past form = now; had + past participle / should have = past." },
      tap: { question: "Tap the mistake.", text: "You should [have tell] me about the change.", why: "*should have told*." },
      fix: { question: "Type the missing word: *I wish I ___ the answer.* (I don't know it now)", answers: ["knew"], why: "*I wish I knew*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "regrets.p-should",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "You missed the train because you left late. What do you say?",
      "options": [
        {
          "text": "I should left earlier.",
          "feedback": "Needs *have*."
        },
        {
          "text": "I should have left earlier.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I should have leave earlier.",
          "feedback": "*left*."
        },
        {
          "text": "I must have left earlier.",
          "feedback": "That's a guess."
        }
      ]
    },
    {
      "id": "regrets.p-shouldnt",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "You ate too much and feel ill. Which fits?",
      "options": [
        {
          "text": "I wish I eat less.",
          "feedback": "No."
        },
        {
          "text": "I shouldn't have eaten so much.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I should have not eat so much.",
          "feedback": "No."
        },
        {
          "text": "I shouldn't eat so much yesterday.",
          "feedback": "*shouldn't have eaten*."
        }
      ]
    },
    {
      "id": "regrets.p-wish-now",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "You can't drive. You'd like to. Which is correct?",
      "options": [
        {
          "text": "I wish I would drive.",
          "feedback": "No."
        },
        {
          "text": "I wish I had driven.",
          "feedback": "Past."
        },
        {
          "text": "I wish I can drive.",
          "feedback": "*could*."
        },
        {
          "text": "I wish I could drive.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "regrets.p-wish-past",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "You regret not listening to your teacher. Which is correct?",
      "options": [
        {
          "text": "I wish I had listened to my teacher.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I wish I would listen.",
          "feedback": "No."
        },
        {
          "text": "I wish I have listened.",
          "feedback": "No."
        },
        {
          "text": "I wish I listened to my teacher.",
          "feedback": "*had listened*."
        }
      ]
    },
    {
      "id": "regrets.p-work",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "At work you sent the wrong figures. Best way to take responsibility?",
      "options": [
        {
          "text": "I wish you checked.",
          "feedback": "No."
        },
        {
          "text": "I should have checked the figures. I'll correct them today.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "You should have checked them.",
          "feedback": "Blames someone else."
        },
        {
          "text": "It's not my fault.",
          "feedback": "Doesn't take responsibility."
        }
      ]
    },
    {
      "id": "regrets.p-criticise",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is a softer way to say *You should have told me*?",
      "options": [
        {
          "text": "Why you didn't tell?",
          "feedback": "Rude and wrong."
        },
        {
          "text": "You must tell me.",
          "feedback": "Different meaning."
        },
        {
          "text": "It might have been better to tell me.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "You should had told me.",
          "feedback": "Wrong form."
        }
      ]
    },
    {
      "id": "regrets.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "We [should have went] by train.",
      "explanation": "*should have gone*.",
      "form": "tap"
    },
    {
      "id": "regrets.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "I wish I [have] more time.",
      "explanation": "*had*.",
      "form": "tap"
    },
    {
      "id": "regrets.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the mistake.",
      "text": "I wish I [would know] his number.",
      "explanation": "*knew*.",
      "form": "tap"
    },
    {
      "id": "regrets.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the mistake.",
      "text": "You should [have tell] me.",
      "explanation": "*have told*.",
      "form": "tap"
    },
    {
      "id": "regrets.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the past regret that needs *had*.",
      "text": "I wish I [studied] harder for the exam last year.",
      "explanation": "*had studied*.",
      "form": "tap"
    },
    {
      "id": "regrets.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the part that takes responsibility.",
      "text": "The report was late. [I should have started earlier.]",
      "explanation": "Owning it.",
      "form": "tap"
    },
    {
      "id": "regrets.p-sort-e",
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
          "label": "I should have called.",
          "answer": [
            0
          ]
        },
        {
          "label": "I should called.",
          "answer": [
            1
          ]
        },
        {
          "label": "I wish I had more time.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Forms.",
      "form": "table"
    },
    {
      "id": "regrets.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Now or the past?",
      "columns": [
        "now",
        "the past"
      ],
      "rows": [
        {
          "label": "I wish I lived nearer.",
          "answer": [
            0
          ]
        },
        {
          "label": "I wish I had studied.",
          "answer": [
            1
          ]
        },
        {
          "label": "I wish I could sing.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Past form = now; had + past participle = past.",
      "form": "table"
    },
    {
      "id": "regrets.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Regret about yourself, or criticism of someone?",
      "columns": [
        "regret about yourself",
        "criticism"
      ],
      "rows": [
        {
          "label": "I should have checked.",
          "answer": [
            0
          ]
        },
        {
          "label": "You shouldn't have shouted.",
          "answer": [
            1
          ]
        },
        {
          "label": "I shouldn't have said that.",
          "answer": [
            0
          ]
        },
        {
          "label": "You should have asked me.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Careful with *you should have*.",
      "form": "table"
    },
    {
      "id": "regrets.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the missing word: *I wish I ___ the answer.* (I don't know it now)",
      "fields": [
        {
          "answers": [
            "knew"
          ],
          "format": "text"
        }
      ],
      "explanation": "*knew*.",
      "form": "fix"
    },
    {
      "id": "regrets.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I should have called you."
      ],
      "explanation": "A regret.",
      "form": "fix"
    },
    {
      "id": "regrets.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *We should have went to the doctor.*",
      "fields": [
        {
          "answers": [
            "We should have gone to the doctor."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*gone*.",
      "form": "fix"
    },
    {
      "id": "regrets.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *I wish I have more time.*",
      "fields": [
        {
          "answers": [
            "I wish I had more time."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*had*.",
      "form": "fix"
    },
    {
      "id": "regrets.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "I wish I had listened to you."
      ],
      "explanation": "A past regret.",
      "form": "fix"
    },
    {
      "id": "regrets.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct it and type it: *I wish I didn't say that yesterday.*",
      "fields": [
        {
          "answers": [
            "I wish I hadn't said that yesterday.",
            "I wish I had not said that yesterday."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*hadn't said*.",
      "form": "fix"
    },
    {
      "id": "regrets.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What does I should have left earlier mean? [2]",
      "modelAnswer": "Leaving earlier was a good idea.\nBut I didn't do it, and I regret it.",
      "form": "short"
    },
    {
      "id": "regrets.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How do you use I wish for now and for the past? [2]",
      "modelAnswer": "Now: I wish + past form: I wish I had more time.\nPast: I wish + had + past participle: I wish I had listened.",
      "form": "short"
    },
    {
      "id": "regrets.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why is I should have checked useful at work, and why be careful with You should have? [3]",
      "modelAnswer": "Saying it about yourself takes responsibility.\nSaid to someone else, it can sound like criticism.\nA softer option: It might have been better to…",
      "form": "short"
    },
  ],
  // practice-bank:end
};

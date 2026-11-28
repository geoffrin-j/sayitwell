import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// General English, notes then a workshop (docs/english.md). Past simple / present perfect (British usage).

export const pastPresentPerfect: Topic = {
  id: "past-present-perfect",
  ...usageLesson("past-present-perfect", {
    title: "Past simple or present perfect?",
    summary: "Choosing the past simple for a finished time (I saw it yesterday) and the present perfect for a link to now: life experience, recent news, unfinished time, and just, already, yet, ever and never (I have seen it), plus the correct past participles (gone, written, eaten).",
    notes: [
      {
        heading: "Past simple: a finished time",
        text: "Use the past simple when you say or know **when**, and that time is over:\n- I **saw** him **yesterday**. ✓ · We **moved** here **in 2019**. ✓ · She **left** **two hours ago**. ✓\nSignal words: *yesterday, last week, ago, in 2019, when I was young, When…?*",
      },
      {
        heading: "Present perfect: linked to now",
        text: "*have / has* + past participle, when **no finished time** is given:\n- **Experience**: I **have been** to Kenya. (some time in my life) ✓\n- **Recent news with a result now**: I**'ve lost** my keys! (I can't get in) ✓\n- **Unfinished time**: I**'ve drunk** three glasses of water **today**. ✓\n- With **just, already, yet, ever, never, so far**: Have you **ever** tried it? I **haven't** finished **yet**. ✓",
      },
      {
        heading: "Past participles to get right",
        text: "go → **gone**, write → **written**, eat → **eaten**, see → **seen**, take → **taken**, do → **done**, break → **broken**, speak → **spoken**\n- She **has gone** home. ✓ (✗ *has went*)",
      },
      {
        heading: "When or not?",
        tone: "example",
        text: "*I ___ (finish) my project.* → no time given, result now → **have finished**.\n*I ___ (finish) my project last night.* → finished time → **finished**.\n*When ___ you ___ (arrive)?* → asking *when* → **did** you **arrive**.",
      },
      { heading: "Common mistakes", tone: "mistake", text: "- *I have seen him yesterday* → **I saw**\n- *When have you arrived?* → **When did you arrive?**\n- *I didn't finish yet* → **I haven't finished yet** (British)\n- *She has went* → **has gone**\n- *I have finished it last week* → **finished**" },
    ],
    sheet: {
      definitions: [
        { term: "Past simple", meaning: "A finished time: yesterday, ago, in 2019, When…?" },
        { term: "Present perfect", meaning: "Linked to now: experience, recent news, today/this week, just/already/yet/ever/never." },
      ],
      points: ["Never present perfect with yesterday, ago, last…", "has gone, has written, has eaten."],
      mistakes: ["have seen… yesterday", "When have you…?", "didn't… yet", "has went"],
      tip: "A finished time word in the sentence? Past simple.",
    },
    choose: [
      { name: "ago", question: "I ___ the film two days ago.", right: ["saw", "Yes. *ago* = finished time."], wrong: [["have seen", "Not with *ago*."], ["have saw", "Wrong form."], ["seen", "Needs *have*."]] },
      { name: "yet", question: "___ you finished your homework yet?", right: ["Have", "Yes. *yet* → present perfect."], wrong: [["Did", "British English uses *Have… yet*."], ["Do", "Wrong tense."], ["Are", "Wrong."]] },
    ],
    message: {
      prompt: "Here's a message. Tap every sentence with a **past simple / present perfect** mistake. There are 4.",
      segments: [
        err(1, "Guess what? I have met a famous footballer yesterday!", "Mistake: *yesterday*: **I met**.", true),
        ok("I've never been so excited.", "Correct: *never* → present perfect."),
        err(2, "He has wrote his name on my football.", "Mistake: past participle: **has written**."),
        err(3, "When have you last seen a match live?", "Mistake: asking *when*: **When did you last see**…?", true),
        ok("I've already told everyone at school.", "Correct: *already* → present perfect."),
        err(4, "My brother didn't believe me yet.", "Mistake: *yet* → **hasn't believed** me yet (or *still doesn't believe me*)."),
      ],
      ideas: ["have met… yesterday → met", "has wrote → has written", "When have you seen → When did you see", "didn't believe… yet → hasn't believed… yet"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *I have visited Rome in 2019.*", answers: ["I visited Rome in 2019."], why: "*in 2019*: past simple." },
      { name: "fix2", question: "Correct the sentence and type it: *She has went to the shops.*", answers: ["She has gone to the shops.", "She's gone to the shops."], why: "*has gone*." },
    ],
    teach: {
      prompt: "Teach it: how do you choose between the past simple and the present perfect?",
      model: "Use the past simple for a finished time, when you say or know when it happened, with words like yesterday, ago, last week or in 2019, and in questions with when. Use the present perfect, have or has plus a past participle, when there is a link to now: life experience, recent news with a result, unfinished time like today, and with just, already, yet, ever and never. Learn past participles like gone, written and eaten.",
    },
    exam: {
      sort: { question: "Which form fits?", columns: ["Past simple", "Present perfect"], rows: [["I ___ (lose) my phone. Can you call it?", 1], ["We ___ (go) to the beach last Sunday.", 0], ["___ you ever ___ (eat) sushi?", 1], ["She ___ (call) an hour ago.", 0]], why: "Finished time: past simple. Linked to now: present perfect." },
      tap: { question: "Tap the wrong words.", text: "I [have bought] this jacket last month.", why: "*last month*: *bought*." },
      fix: { question: "Correct the sentence and type it: *Did you finish your essay yet?*", answers: ["Have you finished your essay yet?"], why: "British English: *Have you… yet?*" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "past-present-perfect.p-yesterday",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "I ___ to the dentist yesterday.",
      "options": [
        {
          "text": "have gone",
          "feedback": "Not with *yesterday*."
        },
        {
          "text": "went",
          "correct": true,
          "feedback": "Yes. Finished time."
        },
        {
          "text": "have been",
          "feedback": "Not with *yesterday*."
        },
        {
          "text": "go",
          "feedback": "Wrong tense."
        }
      ]
    },
    {
      "id": "past-present-perfect.p-ever",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "___ you ever tried mango juice?",
      "options": [
        {
          "text": "Have",
          "correct": true,
          "feedback": "Yes. *ever* → present perfect."
        },
        {
          "text": "Are",
          "feedback": "Wrong."
        },
        {
          "text": "Do",
          "feedback": "Wrong tense."
        },
        {
          "text": "Did",
          "feedback": "With *ever* in British English: *Have*."
        }
      ]
    },
    {
      "id": "past-present-perfect.p-just",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "I've just ___ my homework.",
      "options": [
        {
          "text": "finishes",
          "feedback": "Wrong."
        },
        {
          "text": "finish",
          "feedback": "Past participle needed."
        },
        {
          "text": "finished",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "finishing",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "past-present-perfect.p-when",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "When ___ you arrive?",
      "options": [
        {
          "text": "did",
          "correct": true,
          "feedback": "Yes. *When* → past simple."
        },
        {
          "text": "have",
          "feedback": "Not with *When*."
        },
        {
          "text": "has",
          "feedback": "Wrong."
        },
        {
          "text": "do",
          "feedback": "Wrong tense."
        }
      ]
    },
    {
      "id": "past-present-perfect.p-gone",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "She isn't here; she has ___ home.",
      "options": [
        {
          "text": "goed",
          "feedback": "Not a word."
        },
        {
          "text": "go",
          "feedback": "Wrong."
        },
        {
          "text": "went",
          "feedback": "Past simple, not past participle."
        },
        {
          "text": "gone",
          "correct": true,
          "feedback": "Yes. Past participle of *go*."
        }
      ]
    },
    {
      "id": "past-present-perfect.p-which",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I've lost my phone. I've lost it on the bus this morning.",
          "feedback": "*this morning* (finished): *lost*."
        },
        {
          "text": "I've lost my phone. I lost it on the bus this morning.",
          "correct": true,
          "feedback": "Yes. News now; then the finished time."
        },
        {
          "text": "I have lose my phone.",
          "feedback": "*have lost*."
        },
        {
          "text": "I lost my phone. I've lost it on the bus this morning.",
          "feedback": "Swapped."
        }
      ]
    },
    {
      "id": "past-present-perfect.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong words.",
      "text": "I [have seen] her last week.",
      "explanation": "*saw*.",
      "form": "tap"
    },
    {
      "id": "past-present-perfect.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "She has [went] to Delhi.",
      "explanation": "*gone*.",
      "form": "tap"
    },
    {
      "id": "past-present-perfect.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "When [have] you started this job?",
      "explanation": "*did you start*.",
      "form": "tap"
    },
    {
      "id": "past-present-perfect.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "I have [ate] too much.",
      "explanation": "*eaten*.",
      "form": "tap"
    },
    {
      "id": "past-present-perfect.p-tap-d1",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two wrong words.",
      "text": "I have [wrote] two emails, and my sister has [went] out.",
      "explanation": "*written*; *gone*.",
      "form": "tap"
    },
    {
      "id": "past-present-perfect.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "We [didn't] finish yet. (British)",
      "explanation": "*haven't finished yet*.",
      "form": "tap"
    },
    {
      "id": "past-present-perfect.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Past simple or present perfect?",
      "columns": [
        "Past simple",
        "Present perfect"
      ],
      "rows": [
        {
          "label": "___ (see) it in 2020",
          "answer": [
            0
          ]
        },
        {
          "label": "___ (never / see) it",
          "answer": [
            1
          ]
        },
        {
          "label": "___ (see) it last night",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Finished time: past simple.",
      "form": "table"
    },
    {
      "id": "past-present-perfect.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which past participle?",
      "columns": [
        "gone",
        "written",
        "eaten"
      ],
      "rows": [
        {
          "label": "She has ___ a book.",
          "answer": [
            1
          ]
        },
        {
          "label": "They've ___ already.",
          "answer": [
            2
          ]
        },
        {
          "label": "He's ___ out.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Learn the participles.",
      "form": "table"
    },
    {
      "id": "past-present-perfect.p-sort-d",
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
          "label": "I've already done it.",
          "answer": [
            0
          ]
        },
        {
          "label": "I've done it two days ago.",
          "answer": [
            1
          ]
        },
        {
          "label": "Have you ever met a celebrity?",
          "answer": [
            0
          ]
        },
        {
          "label": "She has broke her arm.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "*did it two days ago*; *has broken*.",
      "form": "table"
    },
    {
      "id": "past-present-perfect.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *I have met him yesterday.*",
      "fields": [
        {
          "answers": [
            "I met him yesterday."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*met*.",
      "form": "fix"
    },
    {
      "id": "past-present-perfect.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *She has went out.*",
      "fields": [
        {
          "answers": [
            "She has gone out."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*gone*.",
      "form": "fix"
    },
    {
      "id": "past-present-perfect.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *When have you seen it?*",
      "fields": [
        {
          "answers": [
            "When did you see it?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*When did*.",
      "form": "fix"
    },
    {
      "id": "past-present-perfect.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *I didn't eat yet.*",
      "fields": [
        {
          "answers": [
            "I haven't eaten yet."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*haven't eaten yet*.",
      "form": "fix"
    },
    {
      "id": "past-present-perfect.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *I have visited Kenya in 2018 and I have saw lions.*",
      "fields": [
        {
          "answers": [
            "I visited Kenya in 2018 and I saw lions."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Finished time: past simple.",
      "form": "fix"
    },
    {
      "id": "past-present-perfect.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *Have you ever ate sushi? I have tried it last year.*",
      "fields": [
        {
          "answers": [
            "Have you ever eaten sushi? I tried it last year."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*eaten*; *tried … last year*.",
      "form": "fix"
    },
    {
      "id": "past-present-perfect.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "When do we use the past simple and when the present perfect? [2]",
      "modelAnswer": "The past simple is for a finished time, e.g. I saw it yesterday.\nThe present perfect links the past to now, e.g. I have seen it.",
      "form": "short"
    },
    {
      "id": "past-present-perfect.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is *I have seen him yesterday* wrong? Correct it. [2]",
      "modelAnswer": "Yesterday is a finished time, which needs the past simple.\nCorrect: I saw him yesterday.",
      "form": "short"
    },
    {
      "id": "past-present-perfect.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three words that often go with the present perfect and use one in a sentence. [3]",
      "modelAnswer": "Just, already, yet (or ever, never, so far).\nThey link past actions to now.\nA sentence such as: I have already finished my homework.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

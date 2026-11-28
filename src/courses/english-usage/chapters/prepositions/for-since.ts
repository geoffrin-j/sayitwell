import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// General English, notes then a workshop (docs/english.md). For / since (and ago), with the present perfect.

export const forSince: Topic = {
  id: "for-since",
  ...usageLesson("for-since",
  {
    title: "For or since?",
    summary: "Choosing for (a length of time: for three years) or since (a starting point: since 2020), using them with the present perfect (I have lived here since…), and the difference from ago (three years ago).",
    notes: [
      {
        heading: "Length or starting point?",
        text: "- **for** + a **length** of time: **for** three years, **for** ten minutes, **for** ages, **for** a long time ✓\n- **since** + a **starting point**: **since** 2020, **since** Monday, **since** 9 o'clock, **since** I was a child ✓",
      },
      {
        heading: "With the present perfect",
        text: "When something started in the past and **is still true now**, use the **present perfect** (*have / has* + past participle):\n- I **have lived** here **for** five years. ✓ (✗ *I live here for five years*)\n- She **has known** him **since** school. ✓ (✗ *She knows him since school*)",
      },
      {
        heading: "Ago is different",
        text: "**ago** says **when** something happened, counting back from now, with the **past simple**:\n- I moved here **five years ago**. ✓ (✗ *since five years ago*, ✗ *before five years*)",
      },
      {
        heading: "Same fact, three ways",
        tone: "example",
        text: "Today is 2026. Ana started learning the guitar in 2023.\n- Ana **has played** the guitar **for** three years.\n- Ana **has played** the guitar **since** 2023.\n- Ana **started** playing the guitar three years **ago**.",
      },
      { heading: "Common mistakes", tone: "mistake", text: "- *since three years* → **for three years**\n- *for 2019* → **since 2019**\n- *I live here since 2020* → **I have lived here since 2020**\n- *I came here before two years* → **two years ago**" },
    ],
    sheet: {
      definitions: [
        { term: "for", meaning: "A length of time: for three years." },
        { term: "since", meaning: "A starting point: since 2020, since Monday." },
        { term: "ago", meaning: "When it happened, counting back: three years ago (past simple)." },
      ],
      points: ["Still true now? Present perfect: I have lived here for/since…"],
      mistakes: ["since three years", "for 2019", "I live here since…", "before two years"],
      tip: "Can you ask *how long?* → for. *From when?* → since.",
    },
    choose: [
      { name: "for", question: "I've been waiting ___ twenty minutes.", right: ["for", "Yes. A length of time."], wrong: [["since", "*since* needs a starting point."], ["ago", "Doesn't fit here."], ["from", "Not with the present perfect like this."]] },
      { name: "perfect", question: "Which is correct?", right: ["They have lived in Pune since 2018.", "Yes. Present perfect + since."], wrong: [["They live in Pune since 2018.", "Needs the present perfect."], ["They have lived in Pune for 2018.", "A starting point: *since*."], ["They are living in Pune since 2018.", "Needs *have lived*."]] },
    ],
    message: {
      prompt: "Here's a message. Tap every sentence with a **for / since / ago** mistake. There are 4.",
      segments: [
        err(1, "I'm so happy you're coming to visit, I haven't seen you since two years!", "Mistake: a length of time: **for two years**.", true),
        ok("I've been really busy since I started my new job.", "Correct: *since* + a starting point."),
        err(2, "I work at the bank for six months now.", "Mistake: still true now: **I have worked** at the bank **for** six months."),
        err(3, "My brother moved to Canada before three months.", "Mistake: counting back: **three months ago**.", true),
        ok("He's been there for a whole winter already.", "Correct: *for* + a length of time."),
        err(4, "We've had the same car for 2015.", "Mistake: a starting point: **since 2015**."),
      ],
      ideas: ["since two years → for two years", "I work… for six months → I have worked", "before three months → three months ago", "for 2015 → since 2015"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *I have known her since ten years.*", answers: ["I have known her for ten years.", "I've known her for ten years."], why: "A length: *for*." },
      { name: "fix2", question: "Correct the sentence and type it: *She lives here since 2020.*", answers: ["She has lived here since 2020.", "She's lived here since 2020.", "She has been living here since 2020."], why: "Present perfect: *has lived*." },
    ],
    teach: {
      prompt: "Teach it: how do you choose between for, since and ago?",
      model: "Use for with a length of time, like for three years, and since with a starting point, like since 2020 or since Monday. When something started in the past and is still true, use the present perfect: 'I have lived here for five years'. Use ago with the past simple to say when something happened, counting back from now: 'I moved here five years ago'.",
    },
    exam: {
      sort: { question: "for or since?", columns: ["for", "since"], rows: [["___ last summer", 1], ["___ a week", 0], ["___ I was born", 1], ["___ ages", 0]], why: "Length: for. Starting point: since." },
      tap: { question: "Tap the wrong word.", text: "We have been friends [since] five years.", why: "A length: *for*." },
      fix: { question: "Correct the sentence and type it: *I started this course before two weeks.*", answers: ["I started this course two weeks ago."], why: "*two weeks ago*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "for-since.p-for",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "I've lived here ___ ten years.",
      "options": [
        {
          "text": "from",
          "feedback": "Not with the present perfect."
        },
        {
          "text": "ago",
          "feedback": "Wrong here."
        },
        {
          "text": "since",
          "feedback": "*since* needs a starting point."
        },
        {
          "text": "for",
          "correct": true,
          "feedback": "Yes. A length of time."
        }
      ]
    },
    {
      "id": "for-since.p-since",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "She's worked here ___ 2019.",
      "options": [
        {
          "text": "for",
          "feedback": "*for* needs a length of time."
        },
        {
          "text": "ago",
          "feedback": "Wrong here."
        },
        {
          "text": "since",
          "correct": true,
          "feedback": "Yes. A starting point."
        },
        {
          "text": "from",
          "feedback": "Not with the present perfect."
        }
      ]
    },
    {
      "id": "for-since.p-ago",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "I met her three years ___.",
      "options": [
        {
          "text": "since",
          "feedback": "Wrong."
        },
        {
          "text": "before",
          "feedback": "*three years ago*."
        },
        {
          "text": "ago",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "for",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "for-since.p-perfect",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I am knowing him since school.",
          "feedback": "State verb, present perfect."
        },
        {
          "text": "I have known him for school.",
          "feedback": "*since school*."
        },
        {
          "text": "I have known him since school.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I know him since school.",
          "feedback": "Needs the present perfect."
        }
      ]
    },
    {
      "id": "for-since.p-ages",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "We haven't seen each other ___ ages!",
      "options": [
        {
          "text": "for",
          "correct": true,
          "feedback": "Yes. A length of time."
        },
        {
          "text": "since",
          "feedback": "*ages* is a length of time."
        },
        {
          "text": "from",
          "feedback": "Wrong."
        },
        {
          "text": "ago",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "for-since.p-child",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "She has played the piano since six years.",
          "feedback": "*for six years*."
        },
        {
          "text": "She has played the piano since she was six.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "She plays the piano since she was six.",
          "feedback": "Present perfect needed."
        },
        {
          "text": "She has played the piano for she was six.",
          "feedback": "*since* + a starting point."
        }
      ]
    },
    {
      "id": "for-since.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "I've waited here [since] an hour.",
      "explanation": "*for an hour*.",
      "form": "tap"
    },
    {
      "id": "for-since.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "He has lived in Accra [for] 2015.",
      "explanation": "*since 2015*.",
      "form": "tap"
    },
    {
      "id": "for-since.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "I moved here two years [before].",
      "explanation": "*ago*.",
      "form": "tap"
    },
    {
      "id": "for-since.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "We [know] each other since childhood.",
      "explanation": "*have known*.",
      "form": "tap"
    },
    {
      "id": "for-since.p-tap-d1",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two wrong words.",
      "text": "She [works] here [since] six months.",
      "explanation": "*has worked*; *for*.",
      "form": "tap"
    },
    {
      "id": "for-since.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "It hasn't rained [for] last July.",
      "explanation": "*since last July*.",
      "form": "tap"
    },
    {
      "id": "for-since.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "for or since?",
      "columns": [
        "for",
        "since",
        "ago"
      ],
      "rows": [
        {
          "label": "___ a month",
          "answer": [
            0
          ]
        },
        {
          "label": "___ Monday",
          "answer": [
            1
          ]
        },
        {
          "label": "two days ___",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Length: for; start: since; counting back: ago.",
      "form": "table"
    },
    {
      "id": "for-since.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "for or since?",
      "columns": [
        "for",
        "since"
      ],
      "rows": [
        {
          "label": "___ breakfast",
          "answer": [
            1
          ]
        },
        {
          "label": "___ a long time",
          "answer": [
            0
          ]
        },
        {
          "label": "___ I arrived",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Start: since.",
      "form": "table"
    },
    {
      "id": "for-since.p-sort-d",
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
          "label": "I've had this phone for two years.",
          "answer": [
            0
          ]
        },
        {
          "label": "She lives here since 2020.",
          "answer": [
            1
          ]
        },
        {
          "label": "They left an hour ago.",
          "answer": [
            0
          ]
        },
        {
          "label": "I haven't eaten since three hours.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Present perfect; *for three hours*.",
      "form": "table"
    },
    {
      "id": "for-since.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *I have been here since two hours.*",
      "fields": [
        {
          "answers": [
            "I have been here for two hours."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*for*.",
      "form": "fix"
    },
    {
      "id": "for-since.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *She has been ill for Monday.*",
      "fields": [
        {
          "answers": [
            "She has been ill since Monday."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*since*.",
      "form": "fix"
    },
    {
      "id": "for-since.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *I saw him before two days.*",
      "fields": [
        {
          "answers": [
            "I saw him two days ago."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*ago*.",
      "form": "fix"
    },
    {
      "id": "for-since.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *I work here since March.*",
      "fields": [
        {
          "answers": [
            "I have worked here since March."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*have worked*.",
      "form": "fix"
    },
    {
      "id": "for-since.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *We know each other for five years.*",
      "fields": [
        {
          "answers": [
            "We have known each other for five years."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*have known*.",
      "form": "fix"
    },
    {
      "id": "for-since.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *He has been learning English since three years.*",
      "fields": [
        {
          "answers": [
            "He has been learning English for three years."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*for three years*.",
      "form": "fix"
    },
    {
      "id": "for-since.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is the difference between *for* and *since*? Give an example of each. [2]",
      "modelAnswer": "For is used with a length of time, e.g. for three years.\nSince is used with a starting point, e.g. since 2020.",
      "form": "short"
    },
    {
      "id": "for-since.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is *I live here since 2020* wrong? Correct it. [2]",
      "modelAnswer": "Something that started in the past and is still true needs the present perfect.\nCorrect: I have lived here since 2020.",
      "form": "short"
    },
    {
      "id": "for-since.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Write one fact three ways, using *for*, *since* and *ago*. [3]",
      "modelAnswer": "I have studied French for two years.\nI have studied French since 2024.\nI started studying French two years ago.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

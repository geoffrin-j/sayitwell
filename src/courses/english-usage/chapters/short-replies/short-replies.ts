import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 14 (Habits from Indian languages), gap check 2. Short replies: So do I, Me neither.

export const shortReplies: Topic = {
  id: "short-replies",
  ...usageLesson("short-replies", {
    title: "So do I, Me neither: short replies",
    summary: "Short replies that make conversation flow: agreeing with a yes sentence (I love biryani. — So do I. / Me too.), with a not sentence (I don't eat meat. — Neither do I. / Me neither.), matching the helper (I'm tired. — So am I. I went. — So did I. I can swim. — So can I.), saying you're different (I do. / I don't.), short answers (Yes, I have. No, she isn't.), and the habit of Me also, Me too not and Same to same.",
    notes: [
      {
        heading: "Agreeing: So do I, Me too",
        text: "With a **yes** sentence:\n- *I love biryani.* → **So do I.** / **Me too.**\n- *I'm tired.* → **So am I.** / **Me too.**\n- *I went to the meeting.* → **So did I.**\n- *I can drive.* → **So can I.**\nThe helper matches: **am / is / are → am; work → do; went → did; can → can; have been → have.**",
      },
      {
        heading: "Agreeing with not: Neither do I, Me neither",
        text: "With a **not** sentence:\n- *I don't eat meat.* → **Neither do I.** / **Me neither.**\n- *I'm not hungry.* → **Neither am I.**\n- *I didn't sleep well.* → **Neither did I.**\nNot *Me too* here, and not *Me also not*.",
      },
      {
        heading: "Being different",
        text: "- *I love horror films.* → **Oh, I don't.** / **Really? I don't.**\n- *I don't like coffee.* → **Oh, I do!**\n- *I can't swim.* → **I can.**",
      },
      {
        heading: "Short answers",
        text: "Answer yes/no questions with the helper, not just *yes*:\n- *Have you eaten?* → **Yes, I have.** / **No, I haven't.**\n- *Is she coming?* → **Yes, she is.** / **No, she isn't.**\n- *Did you call him?* → **Yes, I did.**\nIt sounds friendlier and clearer than a single *yes*.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Me also.* → **Me too.** / **So do I.**\n- *Me too not.* / *Me also not.* → **Me neither.** / **Neither do I.**\n- *So I do.* → **So do I.**\n- *Same to same.* → **Same here.** / **Me too.**\n- *Yes, I did* to *Have you eaten?* → **Yes, I have.**",
      },
    ],
    sheet: {
      definitions: [{ term: "Me neither", meaning: "Me too, for a not sentence: *I don't like it. — Me neither.*" }],
      points: ["Yes sentence: So do I / Me too.", "Not sentence: Neither do I / Me neither.", "Match the helper: am, do, did, can, have."],
      mistakes: ["Me also", "Me too not", "So I do", "Same to same"],
      tip: "*So* + helper + I.",
    },
    choose: [
      { name: "do", question: "*I live near the station.* You do too. Reply:", right: ["So do I.", "Yes."], wrong: [["So am I.", "*live* → do."], ["So I do.", "Order: So do I."], ["Me also.", "Say *Me too*."]] },
      { name: "neither", question: "*I don't like spicy food.* You don't either. Reply:", right: ["Me neither.", "Yes."], wrong: [["Me too.", "For a not sentence: Me neither."], ["Me also not.", "Not natural."], ["So do I.", "That's for yes sentences."]] },
      { name: "did", question: "*I missed the bus this morning.* You did too. Reply:", right: ["So did I.", "Yes: past → did."], wrong: [["So do I.", "Past: did."], ["So was I.", "No."], ["So I missed.", "No."]] },
    ],
    fixes: [
      { name: "also", question: "Correct it and type it: *Me also.* (to *I'm hungry.*)", answers: ["Me too.", "So am I."], why: "*Me too* / *So am I*." },
      { name: "short", question: "Give a short yes answer and type it: *Have you finished the report?*", answers: ["Yes, I have."], why: "*have* → *Yes, I have.*" },
    ],
    teach: {
      prompt: "Teach it: how do you agree with someone in a short reply?",
      model: "If they say a yes sentence, reply So do I or Me too, matching the helper: I'm tired, so am I; I went, so did I; I can swim, so can I. If they say a not sentence, reply Neither do I or Me neither. If you're different, say Oh, I don't, or Oh, I do. Answer yes/no questions with the helper: Yes, I have. Don't say Me also or Me too not.",
    },
    exam: {
      sort: { question: "Reply to a yes sentence or a not sentence?", columns: ["yes sentence", "not sentence"], rows: [["So do I.", 0], ["Neither do I.", 1], ["Me too.", 0], ["Me neither.", 1]], why: "Too for yes; neither for not." },
      tap: { question: "Tap the mistake.", text: "A: *I can't come on Friday.* B: [Me too not.]", why: "*Me neither.* / *Neither can I.*" },
      fix: { question: "Type the missing word: *I'm from Kerala. — So ___ I.*", answers: ["am"], why: "*I'm* → *So am I*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "short-replies.p-do",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*I like dosa.* You do too. Reply:",
      "options": [
        {
          "text": "So am I.",
          "feedback": "*like* → do."
        },
        {
          "text": "So do I.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "So I do.",
          "feedback": "Order: So do I."
        },
        {
          "text": "Me also.",
          "feedback": "*Me too*."
        }
      ]
    },
    {
      "id": "short-replies.p-am",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*I'm hungry.* You are too. Reply:",
      "options": [
        {
          "text": "Me also.",
          "feedback": "*Me too*."
        },
        {
          "text": "So do I.",
          "feedback": "*am* → am."
        },
        {
          "text": "So I am.",
          "feedback": "Order: So am I."
        },
        {
          "text": "So am I.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "short-replies.p-neither",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*I don't drink coffee.* You don't either. Reply:",
      "options": [
        {
          "text": "Me also not.",
          "feedback": "*Me neither*."
        },
        {
          "text": "Neither do I.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "So do I.",
          "feedback": "For yes sentences."
        },
        {
          "text": "Me too not.",
          "feedback": "*Me neither*."
        }
      ]
    },
    {
      "id": "short-replies.p-did",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*I went to the wedding.* You did too. Reply:",
      "options": [
        {
          "text": "So went I.",
          "feedback": "No."
        },
        {
          "text": "So do I.",
          "feedback": "Past: did."
        },
        {
          "text": "Me also went.",
          "feedback": "No."
        },
        {
          "text": "So did I.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "short-replies.p-different",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*I love horror films.* You don't. Reply:",
      "options": [
        {
          "text": "Oh, I don't.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "So do I.",
          "feedback": "That agrees."
        },
        {
          "text": "Neither do I.",
          "feedback": "That agrees with a not sentence."
        },
        {
          "text": "Me neither.",
          "feedback": "That agrees with a not sentence."
        }
      ]
    },
    {
      "id": "short-replies.p-short-answer",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*Is your brother coming?* Yes, he is coming. Short answer:",
      "options": [
        {
          "text": "Yes, he is.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Yes, he coming.",
          "feedback": "No."
        },
        {
          "text": "Yes, is.",
          "feedback": "Needs *he*."
        },
        {
          "text": "Yes, he does.",
          "feedback": "*is* → is."
        }
      ]
    },
    {
      "id": "short-replies.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "A: *I'm tired.* B: [Me also.]",
      "explanation": "*Me too.* / *So am I.*",
      "form": "tap"
    },
    {
      "id": "short-replies.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "A: *I can't swim.* B: [Me too not.]",
      "explanation": "*Me neither.* / *Neither can I.*",
      "form": "tap"
    },
    {
      "id": "short-replies.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong order.",
      "text": "A: *I work in Kochi.* B: [So I do.]",
      "explanation": "*So do I.*",
      "form": "tap"
    },
    {
      "id": "short-replies.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong helper.",
      "text": "A: *I saw the match.* B: [So do I.]",
      "explanation": "*So did I.*",
      "form": "tap"
    },
    {
      "id": "short-replies.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong short answer.",
      "text": "A: *Have you eaten?* B: [Yes, I did.]",
      "explanation": "*Yes, I have.*",
      "form": "tap"
    },
    {
      "id": "short-replies.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the translated phrase.",
      "text": "A: *Happy Diwali!* B: [Same to same!]",
      "explanation": "*Same to you!* / *You too!*",
      "form": "tap"
    },
    {
      "id": "short-replies.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Agree with a yes sentence or a not sentence?",
      "columns": [
        "yes sentence",
        "not sentence"
      ],
      "rows": [
        {
          "label": "So do I.",
          "answer": [
            0
          ]
        },
        {
          "label": "Neither do I.",
          "answer": [
            1
          ]
        },
        {
          "label": "Me too.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "too / neither.",
      "form": "table"
    },
    {
      "id": "short-replies.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which helper? *So ___ I.*",
      "columns": [
        "am",
        "do",
        "did"
      ],
      "rows": [
        {
          "label": "I'm from Kerala.",
          "answer": [
            0
          ]
        },
        {
          "label": "I live here.",
          "answer": [
            1
          ]
        },
        {
          "label": "I called her.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Match the helper.",
      "form": "table"
    },
    {
      "id": "short-replies.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Correct or wrong?",
      "columns": [
        "correct",
        "wrong"
      ],
      "rows": [
        {
          "label": "Neither can I.",
          "answer": [
            0
          ]
        },
        {
          "label": "Me also.",
          "answer": [
            1
          ]
        },
        {
          "label": "So have I.",
          "answer": [
            0
          ]
        },
        {
          "label": "Me too not.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Natural replies.",
      "form": "table"
    },
    {
      "id": "short-replies.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the missing word: *I'm from Kerala. — So ___ I.*",
      "fields": [
        {
          "answers": [
            "am"
          ],
          "format": "text"
        }
      ],
      "explanation": "*So am I*.",
      "form": "fix"
    },
    {
      "id": "short-replies.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "So do I."
      ],
      "explanation": "Agreeing.",
      "form": "fix"
    },
    {
      "id": "short-replies.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *Me also.* (to *I'm hungry.*)",
      "fields": [
        {
          "answers": [
            "Me too.",
            "So am I."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Me too.*",
      "form": "fix"
    },
    {
      "id": "short-replies.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Agree and type it: *I didn't sleep well.* (start *Neither*)",
      "fields": [
        {
          "answers": [
            "Neither did I."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Neither did I.*",
      "form": "fix"
    },
    {
      "id": "short-replies.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Neither can I, to be honest."
      ],
      "explanation": "Agreeing with a not sentence.",
      "form": "fix"
    },
    {
      "id": "short-replies.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Give a short no answer and type it: *Is she coming to the party?*",
      "fields": [
        {
          "answers": [
            "No, she isn't.",
            "No, she is not.",
            "No, she's not."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*is* → *No, she isn't.*",
      "form": "fix"
    },
    {
      "id": "short-replies.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How do you agree with I love tea and with I don't like tea? [2]",
      "modelAnswer": "I love tea: So do I, or Me too.\nI don't like tea: Neither do I, or Me neither.",
      "form": "short"
    },
    {
      "id": "short-replies.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why say Yes, I have instead of just Yes? [2]",
      "modelAnswer": "It sounds friendlier and clearer.\nIt repeats the helper from the question.",
      "form": "short"
    },
    {
      "id": "short-replies.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Correct these: Me also. Me too not. So I do. [3]",
      "modelAnswer": "Me too, or So do I (not Me also).\nMe neither, or Neither do I (not Me too not).\nSo do I (not So I do).",
      "form": "short"
    },
  ],
  // practice-bank:end
};

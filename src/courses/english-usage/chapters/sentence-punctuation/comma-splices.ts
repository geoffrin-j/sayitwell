import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, notes then a workshop (docs/english.md). Comma splices and run-on sentences.

export const commaSplices: Topic = {
  id: "comma-splices",
  ...usageLesson("comma-splices", {
    title: "Comma splices and run-on sentences",
    summary: "Spotting two complete sentences joined only by a comma (a comma splice) or by nothing (a run-on), and fixing them four ways: a full stop, a joining word, a semicolon, or rewriting one part.",
    notes: [
      {
        heading: "The problem",
        text: "A **complete sentence** has a subject and a verb and makes sense alone: *The bus was late.*\n- **Comma splice**: two complete sentences joined by **just a comma**: *The bus was late, I missed the meeting.* ✗\n- **Run-on**: two complete sentences with **nothing** between them: *The bus was late I missed the meeting.* ✗\nThese are among the most common errors in emails and essays.",
      },
      {
        heading: "Four ways to fix it",
        text: "1. **Full stop**: The bus was late. I missed the meeting. ✓\n2. **Comma + joining word** (*and, but, so, or, yet*): The bus was late, **so** I missed the meeting. ✓\n3. **Semicolon** for two closely linked ideas: The bus was late; I missed the meeting. ✓\n4. **Rewrite** with *because, when, although*: **Because** the bus was late, I missed the meeting. ✓",
      },
      {
        heading: "Watch for these words",
        text: "*however, therefore, then, also* are **not** joining words. They can't join two sentences with just a comma:\n- *It rained, however we played.* ✗ → **It rained; however, we played.** ✓ or **It rained. However, we played.** ✓",
      },
      {
        heading: "Test it",
        tone: "example",
        text: "*I called the office, nobody answered.*\nCover each half: *I called the office* ✓ complete; *nobody answered* ✓ complete. Two sentences with only a comma → a splice.\nFix: **I called the office, but nobody answered.**",
      },
      { heading: "Common mistakes", tone: "mistake", text: "- *It's late, let's go.* → **It's late. Let's go.** / **It's late, so let's go.**\n- *I tried, however it failed.* → **I tried; however, it failed.**\n- *She smiled she waved.* → **She smiled and waved.**" },
    ],
    sheet: {
      definitions: [
        { term: "Comma splice", meaning: "Two complete sentences joined by only a comma." },
        { term: "Run-on", meaning: "Two complete sentences with nothing between them." },
      ],
      points: ["Fix: full stop · comma + and/but/so · semicolon · because/when/although.", "however / therefore can't join sentences with a comma."],
      mistakes: ["It's late, let's go.", "I tried, however it failed."],
      tip: "Can both halves stand alone? Then a comma isn't enough.",
    },
    choose: [
      { name: "fix", question: "Which sentence is correct?", right: ["The shop was closed, so we went home.", "Yes. Comma + *so*."], wrong: [["The shop was closed, we went home.", "A comma splice."], ["The shop was closed we went home.", "A run-on."], ["The shop was closed, however we went home.", "*however* can't join with a comma."]] },
      { name: "however", question: "Which is correct?", right: ["I studied hard; however, I failed.", "Yes. Semicolon before *however*, comma after."], wrong: [["I studied hard, however I failed.", "*however* isn't a joining word."], ["I studied hard however, I failed.", "Still a splice."], ["I studied hard, however, I failed.", "Commas alone can't join these."]] },
    ],
    message: {
      prompt: "An email. Tap every sentence that is a **comma splice or run-on**. There are 4.",
      segments: [
        err(1, "Thanks for your message, I'll reply properly tomorrow.", "Splice: **Thanks for your message. I'll reply properly tomorrow.**", true),
        ok("I'm travelling today, so I can't open the attachment.", "Correct: comma + *so*."),
        err(2, "The train is crowded the Wi-Fi keeps dropping.", "Run-on: **The train is crowded, and the Wi-Fi keeps dropping.**"),
        err(3, "I checked the figures, however one total looks wrong.", "*however* can't join: **I checked the figures; however, one total looks wrong.**", true),
        ok("Because the deadline is Friday, I'll start early.", "Correct: *Because…* makes one sentence."),
        err(4, "Please call me if it's urgent, my number is below.", "Splice: **Please call me if it's urgent. My number is below.**"),
      ],
      ideas: ["Thanks…, I'll reply → full stop", "crowded the Wi-Fi → , and", "figures, however → ; however,", "urgent, my number → full stop"],
    },
    fixes: [
      { name: "fix1", question: "Fix the comma splice with *but* and type it: *I like the job, the pay is low.*", answers: ["I like the job, but the pay is low."], why: "Comma + *but*." },
      { name: "fix2", question: "Fix the run-on with a full stop and type it: *We were tired we went to bed early.*", answers: ["We were tired. We went to bed early."], why: "Two sentences." },
    ],
    teach: {
      prompt: "Teach it: what is a comma splice, and how do you fix it?",
      model: "A comma splice joins two complete sentences, each of which could stand alone, with only a comma, as in 'it was late, we went home'; a run-on has nothing between them at all. Fix it with a full stop, with a comma plus a joining word like and, but or so, with a semicolon for closely linked ideas, or by rewriting with because, when or although. However and therefore are not joining words, so use a semicolon or full stop before them.",
    },
    exam: {
      sort: { question: "Correct or not?", columns: ["Correct", "Splice / run-on"], rows: [["It was dark, so we used a torch.", 0], ["It was dark, we used a torch.", 1], ["It was dark; we used a torch.", 0], ["It was dark we used a torch.", 1]], why: "A comma alone can't join two sentences." },
      tap: { question: "Tap the punctuation mark that causes the comma splice.", text: "My phone died[,] I couldn't call you.", why: "Use a full stop or *, so*." },
      fix: { question: "Fix the sentence with a full stop and type it: *The meeting is cancelled, please inform the team.*", answers: ["The meeting is cancelled. Please inform the team."], why: "Two sentences." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "comma-splices.p-fix",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "It was raining we stayed in.",
          "feedback": "Run-on."
        },
        {
          "text": "It was raining, we stayed in.",
          "feedback": "Comma splice."
        },
        {
          "text": "It was raining, so we stayed in.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It was raining, however we stayed in.",
          "feedback": "*however* can't join with a comma."
        }
      ]
    },
    {
      "id": "comma-splices.p-stop",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "The shop is closed, come back tomorrow.",
          "feedback": "Comma splice."
        },
        {
          "text": "The shop is closed. Come back tomorrow.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The shop is closed come back tomorrow.",
          "feedback": "Run-on."
        },
        {
          "text": "The shop is closed, and, come back tomorrow.",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "comma-splices.p-semi",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I called twice, nobody answered.",
          "feedback": "Comma splice."
        },
        {
          "text": "I called twice nobody answered.",
          "feedback": "Run-on."
        },
        {
          "text": "I called twice; nobody answered.",
          "correct": true,
          "feedback": "Yes. Semicolon."
        },
        {
          "text": "I called twice; and, nobody answered.",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "comma-splices.p-because",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "The road was closed we were late.",
          "feedback": "Run-on."
        },
        {
          "text": "Because the road was closed, we were late.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The road was closed, we were late.",
          "feedback": "Comma splice."
        },
        {
          "text": "Because the road was closed. We were late.",
          "feedback": "Fragment."
        }
      ]
    },
    {
      "id": "comma-splices.p-however",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "The plan was good, however, it was expensive.",
          "feedback": "Commas can't join these."
        },
        {
          "text": "The plan was good; however, it was expensive.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The plan was good, however it was expensive.",
          "feedback": "Splice."
        },
        {
          "text": "The plan was good however, it was expensive.",
          "feedback": "Splice."
        }
      ]
    },
    {
      "id": "comma-splices.p-which",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is NOT a comma splice?",
      "options": [
        {
          "text": "I was tired, I finished the work.",
          "feedback": "Splice."
        },
        {
          "text": "I was tired, therefore I rested.",
          "feedback": "Splice."
        },
        {
          "text": "I was tired, but I finished the work.",
          "correct": true,
          "feedback": "Yes. Comma + *but*."
        },
        {
          "text": "I was tired, then I slept.",
          "feedback": "Splice."
        }
      ]
    },
    {
      "id": "comma-splices.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the comma that causes the splice.",
      "text": "I'm busy now[,] I'll call you later.",
      "explanation": "Full stop, or *, so*.",
      "form": "tap"
    },
    {
      "id": "comma-splices.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the comma that causes the splice.",
      "text": "It's late[,] let's go home.",
      "explanation": "Full stop, or *, so*.",
      "form": "tap"
    },
    {
      "id": "comma-splices.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the comma that causes the splice.",
      "text": "The food was cold[,] the service was slow.",
      "explanation": "*, and* or a full stop.",
      "form": "tap"
    },
    {
      "id": "comma-splices.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the comma that causes the splice.",
      "text": "We tried hard[,] however we lost.",
      "explanation": "*; however,*",
      "form": "tap"
    },
    {
      "id": "comma-splices.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the comma that causes the splice.",
      "text": "Thanks for the update[,] I'll check it tomorrow.",
      "explanation": "Full stop.",
      "form": "tap"
    },
    {
      "id": "comma-splices.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the comma that causes the splice.",
      "text": "The meeting ran late[,] therefore I missed my bus.",
      "explanation": "*; therefore,*",
      "form": "tap"
    },
    {
      "id": "comma-splices.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Correct or splice?",
      "columns": [
        "Correct",
        "Splice"
      ],
      "rows": [
        {
          "label": "I was hungry, so I ate.",
          "answer": [
            0
          ]
        },
        {
          "label": "I was hungry, I ate.",
          "answer": [
            1
          ]
        },
        {
          "label": "I was hungry. I ate.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "A comma alone can't join.",
      "form": "table"
    },
    {
      "id": "comma-splices.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Correct or splice/run-on?",
      "columns": [
        "Correct",
        "Wrong"
      ],
      "rows": [
        {
          "label": "She smiled; he waved.",
          "answer": [
            0
          ]
        },
        {
          "label": "She smiled he waved.",
          "answer": [
            1
          ]
        },
        {
          "label": "She smiled, and he waved.",
          "answer": [
            0
          ]
        },
        {
          "label": "She smiled, he waved.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Four checks.",
      "form": "table"
    },
    {
      "id": "comma-splices.p-sort-d",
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
          "label": "It failed; however, we learned a lot.",
          "answer": [
            0
          ]
        },
        {
          "label": "It failed, however we learned a lot.",
          "answer": [
            1
          ]
        },
        {
          "label": "Although it failed, we learned a lot.",
          "answer": [
            0
          ]
        },
        {
          "label": "It failed, therefore we stopped.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "however/therefore need a semicolon or full stop.",
      "form": "table"
    },
    {
      "id": "comma-splices.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Fix with a full stop and type it: *I'm tired, I'm going to bed.*",
      "fields": [
        {
          "answers": [
            "I'm tired. I'm going to bed."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Two sentences.",
      "form": "fix"
    },
    {
      "id": "comma-splices.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Fix with *so* and type it: *It was cold, we lit a fire.*",
      "fields": [
        {
          "answers": [
            "It was cold, so we lit a fire."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Comma + *so*.",
      "form": "fix"
    },
    {
      "id": "comma-splices.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Fix with *but* and type it: *I called, nobody answered.*",
      "fields": [
        {
          "answers": [
            "I called, but nobody answered."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Comma + *but*.",
      "form": "fix"
    },
    {
      "id": "comma-splices.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Fix with a semicolon and type it: *The bus was full, we waited.*",
      "fields": [
        {
          "answers": [
            "The bus was full; we waited."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Semicolon.",
      "form": "fix"
    },
    {
      "id": "comma-splices.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Fix and type it (keep *however*): *The price is high, however the quality is good.*",
      "fields": [
        {
          "answers": [
            "The price is high; however, the quality is good."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*; however,*",
      "form": "fix"
    },
    {
      "id": "comma-splices.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Fix with *because* at the start and type it: *The road was flooded, we turned back.*",
      "fields": [
        {
          "answers": [
            "Because the road was flooded, we turned back."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Because…, …*",
      "form": "fix"
    },
    {
      "id": "comma-splices.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is a comma splice? Give an example. [2]",
      "modelAnswer": "Two complete sentences joined by only a comma.\nFor example: It was late, we went home.",
      "form": "short"
    },
    {
      "id": "comma-splices.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two ways to fix *I finished early, I went home*. [2]",
      "modelAnswer": "Use a full stop: I finished early. I went home.\nUse a joining word: I finished early, so I went home.",
      "form": "short"
    },
    {
      "id": "comma-splices.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why is *It rained, however we played* wrong, and how do you fix it? [3]",
      "modelAnswer": "However is not a joining word, so the comma joins two complete sentences.\nThis makes a comma splice.\nFix it with a semicolon: It rained; however, we played.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

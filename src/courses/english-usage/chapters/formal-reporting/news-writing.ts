import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 36 (Formal: public voice). Writing a short news report.

export const newsWriting: Topic = {
  id: "news-writing",
  ...usageLesson("news-writing", {
    title: "Writing a short news report",
    summary: "Writing news the way reporters do, for a newsletter, a local page, a college magazine or a community group: the most important facts first (the inverted pyramid), a first sentence that answers who, what, when and where; then why and how; quotes with attribution (\"It's the third time this month,\" said Anil Kumar, who runs the tea shop opposite); facts separated from opinion; the past tense; short paragraphs; a clear, honest headline; and slips like starting with background, I think in a news report, and quotes with no name.",
    workshop: "Order a report's paragraphs, then write a short news report from notes.",
    notes: [
      {
        heading: "The inverted pyramid",
        text: "Put the **most important facts first**, then details, then background. Readers can stop at any point and still have the main story.\n- **First sentence**: who, what, when, where.\n- **Next**: why and how, numbers, a quote.\n- **Last**: background, what happens next.",
      },
      {
        heading: "A strong first sentence",
        text: "- ✓ **Water supply to about 400 homes in Ward 12 was cut for 18 hours on Tuesday after a main pipe burst near the bus stand.**\n- ✗ *Water is very important for life, and our ward has a long history of…*\nThe first sentence should work on its own.",
      },
      {
        heading: "Quotes and attribution",
        text: "- Use real people's words, with **who they are**: *\"It's the third time this month,\" said Anil Kumar, who runs the tea shop opposite.*\n- **Attribution** for facts you didn't see: *according to the ward councillor*, *the water authority said*.\n- **said** is almost always the best verb.",
      },
      {
        heading: "Facts, not opinions",
        text: "- No *I think*, *shockingly*, *as usual the authorities…*\n- Let the facts and the quotes show feelings: *Residents queued at a tanker for two hours* says more than *Residents were badly treated.*\n- **Headline**: short, accurate, no exaggeration: *Burst pipe cuts water to 400 homes*.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- Starting with background\n- *I think* or *shockingly* in a news report\n- Quotes with no name or role\n- A headline that promises more than the story\n- Long paragraphs: news uses one to three sentences each",
      },
    ],
    sheet: {
      definitions: [
        { term: "inverted pyramid", meaning: "News order: most important facts first, background last." },
        { term: "attribution", meaning: "Saying who gave a fact or a quote." },
      ],
      points: ["First sentence: who, what, when, where.", "Then why and how, numbers, a named quote.", "Facts not opinion; short paragraphs; an honest headline."],
      mistakes: ["starting with background", "I think in news", "unnamed quotes"],
      tip: "Could the first sentence stand alone as the story?",
    },
    choose: [
      { name: "first", question: "Best first sentence for a news report?", right: ["About 400 homes in Ward 12 had no water for 18 hours on Tuesday after a main pipe burst.", "Yes: who, what, when, where."], wrong: [["Water is very important for life.", "Background."], ["Our ward has a long history.", "Background."], ["Shockingly, the authorities failed again.", "Opinion."]] },
      { name: "quote", question: "Which quote is correctly attributed?", right: ["\"It's the third time this month,\" said Anil Kumar, who runs the tea shop opposite.", "Yes."], wrong: [["\"It's the third time,\" said someone.", "Who?"], ["People say it happens a lot.", "No attribution."], ["\"Terrible,\" I think.", "Opinion, no source."]] },
      { name: "headline", question: "Best headline?", right: ["Burst pipe cuts water to 400 homes", "Yes: short and accurate."], wrong: [["DISASTER! Ward 12 in total crisis!", "Exaggerated."], ["Something happened on Tuesday", "Vague."], ["Our long history of water", "Not the news."]] },
    ],
    write: {
      task: "Write a short news report (90–140 words) from these notes. **Tuesday, 6 am**: main pipe burst near **Ward 12 bus stand**; about **400 homes** without water for **18 hours**; water authority says **old pipe, repairs finished 11 pm**; a **tanker** came at 2 pm, queue of about two hours; **Anil Kumar (tea shop owner)**: *\"It's the third time this month.\"* The authority says the **whole section will be replaced in March**. Add a headline.",
      target: [90, 140],
      frame: [
        { label: "Headline", hint: "short, accurate" },
        { label: "First sentence", hint: "who, what, when, where" },
        { label: "Why and how", hint: "*according to the water authority…*" },
        { label: "A quote", hint: "*\"…,\" said Anil Kumar, who…*" },
        { label: "What next", hint: "*The authority said…in March.*" },
      ],
      parts: [
        { label: "The numbers", pattern: /\b400\b[^.]*\b18\b|\b18\b[^.]*\b400\b/, missing: "Give the key numbers early: about 400 homes, 18 hours." },
        { label: "A named quote", pattern: /said Anil Kumar|Anil Kumar[^.]*said/i, missing: "Include the quote with his name: *said Anil Kumar…*" },
        { label: "Attribution", pattern: /\b(?:according to|the water authority said|said the water authority|the authority said)\b/i, missing: "Attribute the cause: *according to the water authority…*" },
        { label: "No opinion", pattern: /^(?![\s\S]*\b(?:I think|shockingly|as usual)\b)/i, missing: "Remove opinion words like *I think* or *shockingly*." },
      ],
      checklist: ["A short, accurate headline.", "Who, what, when, where in the first sentence.", "Why and how, with attribution.", "A named quote.", "No opinions; short paragraphs."],
      model: ["Burst pipe cuts water to 400 homes", "About 400 homes in Ward 12 were without water for 18 hours on Tuesday after a main pipe burst near the bus stand at 6 am.", "According to the water authority, the pipe was old. Repairs were finished at 11 pm.", "A water tanker arrived at 2 pm, and residents queued for about two hours.", "\"It's the third time this month,\" said Anil Kumar, who runs the tea shop opposite the bus stand.", "The authority said the whole section of pipe would be replaced in March."],
    },
    teach: {
      prompt: "Teach it: how do you write a short news report?",
      model: "Use the inverted pyramid: the most important facts first, then details, then background. The first sentence should answer who, what, when and where, and work on its own. Then give why and how, with numbers and attribution, like according to the water authority. Include a quote with the person's name and role, using said. Keep facts and opinions apart: no I think or shockingly. Use short paragraphs and a short, accurate headline.",
    },
    exam: {
      sort: { question: "News report or opinion?", columns: ["news report", "opinion"], rows: [["The pipe burst at 6 am on Tuesday.", 0], ["Shockingly, the authorities failed again.", 1], ["\"It's the third time,\" said Anil Kumar.", 0], ["I think the council is useless.", 1]], why: "Facts and attributed quotes." },
      tap: { question: "Tap the part that should come later.", text: "[Ward 12 was founded in 1962 and has grown steadily.] On Tuesday, 400 homes lost water.", why: "Background goes last." },
      fix: { question: "Type the word for saying who gave a fact or quote.", answers: ["attribution"], why: "*attribution*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "news-writing.p-pyramid",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The inverted pyramid means:",
      "options": [
        {
          "text": "the ending first",
          "feedback": "No."
        },
        {
          "text": "a triangle shape on the page",
          "feedback": "No."
        },
        {
          "text": "most important facts first, background last",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "background first",
          "feedback": "Opposite."
        }
      ]
    },
    {
      "id": "news-writing.p-first",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The first sentence should answer:",
      "options": [
        {
          "text": "the background",
          "feedback": "No."
        },
        {
          "text": "the writer's opinion",
          "feedback": "No."
        },
        {
          "text": "who, what, when and where",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "only the date",
          "feedback": "Not enough."
        }
      ]
    },
    {
      "id": "news-writing.p-said",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Best verb for quotes?",
      "options": [
        {
          "text": "exclaimed dramatically",
          "feedback": "Overdone."
        },
        {
          "text": "cried angrily",
          "feedback": "Overdone."
        },
        {
          "text": "said",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "informed us that",
          "feedback": "Stiff."
        }
      ]
    },
    {
      "id": "news-writing.p-opinion",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which doesn't belong in a news report?",
      "options": [
        {
          "text": "Shockingly, the authorities failed again.",
          "correct": true,
          "feedback": "Yes: opinion."
        },
        {
          "text": "\"It's the third time,\" said Anil Kumar.",
          "feedback": "Attributed quote."
        },
        {
          "text": "The pipe burst at 6 am.",
          "feedback": "Fact."
        },
        {
          "text": "According to the water authority, the pipe was old.",
          "feedback": "Attributed fact."
        }
      ]
    },
    {
      "id": "news-writing.p-headline",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Best headline?",
      "options": [
        {
          "text": "Water: a history",
          "feedback": "Not news."
        },
        {
          "text": "DISASTER IN WARD 12!!!",
          "feedback": "Exaggerated."
        },
        {
          "text": "Burst pipe cuts water to 400 homes",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Something happened",
          "feedback": "Vague."
        }
      ]
    },
    {
      "id": "news-writing.p-paras",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "News paragraphs are usually:",
      "options": [
        {
          "text": "one word",
          "feedback": "Too short."
        },
        {
          "text": "a full page",
          "feedback": "Too long."
        },
        {
          "text": "ten sentences",
          "feedback": "Too long."
        },
        {
          "text": "one to three sentences",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "news-writing.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the background that should come later.",
      "text": "[Ward 12 was founded in 1962.] On Tuesday, 400 homes lost water.",
      "explanation": "Background last.",
      "form": "tap"
    },
    {
      "id": "news-writing.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the attribution.",
      "text": "The pipe was old, [according to the water authority].",
      "explanation": "Attribution.",
      "form": "tap"
    },
    {
      "id": "news-writing.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the opinion.",
      "text": "Repairs finished at 11 pm. [Shockingly, nobody apologised.]",
      "explanation": "Opinion.",
      "form": "tap"
    },
    {
      "id": "news-writing.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the unnamed quote.",
      "text": "[\"It's the third time,\" said someone.]",
      "explanation": "Name and role.",
      "form": "tap"
    },
    {
      "id": "news-writing.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the exaggerated headline.",
      "text": "[TOTAL CHAOS! WARD 12 IN CRISIS!]",
      "explanation": "Short and accurate.",
      "form": "tap"
    },
    {
      "id": "news-writing.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the who-what-when-where sentence.",
      "text": "[About 400 homes in Ward 12 lost water on Tuesday.] Here's why.",
      "explanation": "First sentence.",
      "form": "tap"
    },
    {
      "id": "news-writing.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "News or opinion?",
      "columns": [
        "news",
        "opinion"
      ],
      "rows": [
        {
          "label": "The pipe burst at 6 am.",
          "answer": [
            0
          ]
        },
        {
          "label": "I think the council is useless.",
          "answer": [
            1
          ]
        },
        {
          "label": "A tanker came at 2 pm.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Facts.",
      "form": "table"
    },
    {
      "id": "news-writing.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Top, middle or end of the pyramid?",
      "columns": [
        "top",
        "middle",
        "end"
      ],
      "rows": [
        {
          "label": "400 homes lost water on Tuesday.",
          "answer": [
            0
          ]
        },
        {
          "label": "The pipe was old, the authority said.",
          "answer": [
            1
          ]
        },
        {
          "label": "The ward was founded in 1962.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Order.",
      "form": "table"
    },
    {
      "id": "news-writing.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good news writing or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "a named quote with the person's role",
          "answer": [
            0
          ]
        },
        {
          "label": "*I think* in the report",
          "answer": [
            1
          ]
        },
        {
          "label": "short paragraphs",
          "answer": [
            0
          ]
        },
        {
          "label": "starting with history",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "news-writing.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for saying who gave a fact or quote.",
      "fields": [
        {
          "answers": [
            "attribution"
          ],
          "format": "text"
        }
      ],
      "explanation": "*attribution*.",
      "form": "fix"
    },
    {
      "id": "news-writing.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "The pipe burst at six on Tuesday."
      ],
      "explanation": "A fact.",
      "form": "fix"
    },
    {
      "id": "news-writing.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Attribute it and type it: *\"It's the third time,\" said someone.* (Anil Kumar, who runs the tea shop opposite)",
      "fields": [
        {
          "answers": [
            "\"It's the third time,\" said Anil Kumar, who runs the tea shop opposite."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Name and role.",
      "form": "fix"
    },
    {
      "id": "news-writing.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Remove the opinion and type it: *Shockingly, the pipe burst at 6 am.*",
      "fields": [
        {
          "answers": [
            "The pipe burst at 6 am."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Facts only.",
      "form": "fix"
    },
    {
      "id": "news-writing.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "According to the water authority, the pipe was old."
      ],
      "explanation": "Attribution.",
      "form": "fix"
    },
    {
      "id": "news-writing.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Write a short headline and type it: (burst pipe; 400 homes without water)",
      "fields": [
        {
          "answers": [
            "Burst pipe cuts water to 400 homes",
            "Burst pipe leaves 400 homes without water"
          ],
          "format": "text"
        }
      ],
      "explanation": "Short, accurate.",
      "form": "fix"
    },
    {
      "id": "news-writing.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is the inverted pyramid? [2]",
      "modelAnswer": "The most important facts come first.\nDetails come next, and background last.",
      "form": "short"
    },
    {
      "id": "news-writing.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What should a news report's first sentence answer? [2]",
      "modelAnswer": "Who it's about and what happened.\nWhen and where it happened.",
      "form": "short"
    },
    {
      "id": "news-writing.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three rules for writing a news report. [3]",
      "modelAnswer": "Facts first, with who, what, when and where.\nNamed quotes and clear attribution.\nNo opinions, short paragraphs and an accurate headline.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

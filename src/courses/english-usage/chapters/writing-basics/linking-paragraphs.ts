import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 23 (Writing for real life). Linking paragraphs into a short piece.

export const linkingParagraphs: Topic = {
  id: "linking-paragraphs",
  ...usageLesson("linking-paragraphs", {
    title: "Linking paragraphs into a short piece",
    summary: "Writing three short paragraphs that read as one piece: an opening that says what the piece is about, a middle that develops it, and an ending that sums up; linking words at the start of paragraphs (First, Also, However, On the other hand, Finally, To sum up) and inside them (because, so, although, for example); one idea per paragraph; and writing your own short piece about online shopping, with the checker looking for linking words.",
    workshop: "Read the model, notice the linking words, then write your own three paragraphs.",
    notes: [
      {
        heading: "Three short paragraphs",
        text: "Many everyday pieces (a short article, a post, an opinion for a college magazine) work well in three paragraphs:\n1. **Opening:** what it's about, and your main point.\n2. **Middle:** the details, the other side, or the steps.\n3. **Ending:** sum up, or say what should happen.",
      },
      {
        heading: "Linking words between paragraphs",
        text: "Start a paragraph with a word that shows how it connects to the last one:\n- adding: **Also, …** / **In addition, …** / **Another reason is…**\n- the other side: **However, …** / **On the other hand, …**\n- order: **First, …** / **Then, …** / **Finally, …**\n- ending: **To sum up, …** / **Overall, …**\n(For linking inside sentences, see Units 8 and 21.)",
      },
      {
        heading: "Don't overdo it",
        tone: "tip",
        text: "One linking word at the start of a paragraph is enough. Starting every sentence with *Also* or *However* sounds mechanical, and *However* needs a full stop before it and a comma after it (Unit 21).",
      },
    ],
    sheet: {
      definitions: [
        { term: "opening", meaning: "What it's about, and the main point." },
        { term: "However, / On the other hand,", meaning: "The other side." },
        { term: "To sum up, / Overall,", meaning: "The ending." },
      ],
      points: ["Opening, middle, ending.", "A linking word at the start of a paragraph.", "One idea per paragraph."],
      mistakes: ["no linking words", "a linker on every sentence", ", however (comma splice)"],
      tip: "Plan one line for each paragraph before you write.",
    },
    read: {
      label: "Model",
      title: "Working from home: good and bad",
      intro: "Read the three paragraphs. Notice the word that starts each one.",
      text: "Since 2020, many office workers in our city have worked from home at least part of the week. For most of them, it has brought real benefits, but also some problems.\n\nOn the plus side, people save time and money on travel. A colleague of mine used to spend two hours a day on the bus; now she uses that time to exercise. Also, many people say they can concentrate better at home, without office noise.\n\nHowever, working from home can be lonely, and it's easy to keep working late into the evening. To sum up, a mix of home and office days seems to suit most people best.",
    },
    choose: [
      { name: "however", question: "Which word starts the paragraph about the problems?", right: ["However", "Yes: it shows the other side."], wrong: [["Also", "Also adds a similar point."], ["Since", "Starts the opening."], ["On the plus side", "Starts the benefits."]] },
      { name: "ending", question: "Which phrase begins the ending?", right: ["To sum up", "Yes."], wrong: [["On the plus side", "The middle."], ["Since 2020", "The opening."], ["Also", "Adding a point."]] },
      { name: "opening", question: "What does the opening paragraph do?", right: ["says what the piece is about and the main point", "Yes."], wrong: [["gives all the details", "That's the middle."], ["only tells a story", "No."], ["sums up", "That's the ending."]] },
    ],
    write: {
      task: "Write three short paragraphs (100–160 words) about **online shopping: good and bad**. Paragraph 1: what it's about and your main point. Paragraph 2: the good side. Paragraph 3: the other side, then sum up. Start paragraphs 2 and 3 with a linking word.",
      target: [100, 160],
      frame: [
        { label: "Paragraph 1", hint: "what it's about + your main point" },
        { label: "Paragraph 2", hint: "the good side, with an example (*On the plus side, …*)" },
        { label: "Paragraph 3", hint: "the other side + a summing-up line (*However, … To sum up, …*)" },
      ],
      parts: [
        { label: "Linking words", pattern: /\b(?:however|on the other hand|also|in addition|another|finally|to sum up|overall|on the plus side)\b/i, missing: "No linking words found: try *However*, *Also* or *To sum up* at the start of a paragraph." },
        { label: "Three paragraphs", pattern: /\S[\s\S]*\n\s*\n[\s\S]*\S[\s\S]*\n\s*\n[\s\S]*\S/, missing: "It looks like fewer than three paragraphs: leave an empty line between paragraphs." },
      ],
      checklist: ["Paragraph 1 says what the piece is about and the main point.", "Paragraphs 2 and 3 each start with a linking word.", "Each paragraph has one idea.", "The last paragraph sums up."],
      model: [
        "Online shopping has changed how many families in India buy things. For most people it is very convenient, but it also has some real downsides.",
        "On the plus side, you can compare prices quickly and shop at any time. My parents now order groceries on Sunday night and get them on Monday morning, which saves them a trip to the market.",
        "However, it's easy to spend more than you planned, and some products look better online than they really are. Small local shops also lose customers. To sum up, online shopping is useful, but it's worth checking reviews and setting a budget.",
      ],
    },
    teach: {
      prompt: "Teach it: how do you link paragraphs into one short piece?",
      model: "Plan three paragraphs: an opening that says what the piece is about and the main point, a middle with the details or the other side, and an ending that sums up. Start each paragraph with a linking word that shows how it connects: Also or In addition for more of the same, However or On the other hand for the other side, Finally or To sum up for the ending. One linking word per paragraph start is enough, and However needs a full stop before it and a comma after it.",
    },
    exam: {
      sort: { question: "What does the linking word do?", columns: ["adds a point", "the other side", "ends"], rows: [["Also, …", 0], ["However, …", 1], ["To sum up, …", 2], ["On the other hand, …", 1]], why: "Linking words show how paragraphs connect." },
      tap: { question: "Tap the word that should start a paragraph about the other side.", text: "Prices are low online. [However], delivery can be slow.", why: "*However* = the other side." },
      fix: { question: "Type a two-word phrase that starts an ending: To ___ up, …", answers: ["sum"], why: "*To sum up*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "linking-paragraphs.p-however",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which word starts a paragraph about the other side?",
      "options": [
        {
          "text": "First,",
          "feedback": "Starts a list."
        },
        {
          "text": "Also,",
          "feedback": "Adds a similar point."
        },
        {
          "text": "To sum up,",
          "feedback": "Ends the piece."
        },
        {
          "text": "However,",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "linking-paragraphs.p-also",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which word adds another point of the same kind?",
      "options": [
        {
          "text": "Also,",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "However,",
          "feedback": "The other side."
        },
        {
          "text": "On the other hand,",
          "feedback": "The other side."
        },
        {
          "text": "Overall,",
          "feedback": "Ends the piece."
        }
      ]
    },
    {
      "id": "linking-paragraphs.p-ending",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which phrase starts the ending?",
      "options": [
        {
          "text": "To sum up,",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "In addition,",
          "feedback": "Adds a point."
        },
        {
          "text": "First,",
          "feedback": "Starts a list."
        },
        {
          "text": "However,",
          "feedback": "The other side."
        }
      ]
    },
    {
      "id": "linking-paragraphs.p-opening",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What should the opening paragraph do?",
      "options": [
        {
          "text": "give every detail",
          "feedback": "That's the middle."
        },
        {
          "text": "say what the piece is about and the main point",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "sum everything up",
          "feedback": "That's the ending."
        },
        {
          "text": "start with an apology",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "linking-paragraphs.p-overdo",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A writer starts every sentence with *Also*. What's the problem?",
      "options": [
        {
          "text": "Nothing: more linkers are better.",
          "feedback": "Too many sound mechanical."
        },
        {
          "text": "Also is a rude word.",
          "feedback": "No."
        },
        {
          "text": "It sounds mechanical: one linker at the start of a paragraph is enough.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Also must come at the end.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "linking-paragraphs.p-splice",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is punctuated correctly?",
      "options": [
        {
          "text": "Prices are low, however delivery is slow.",
          "feedback": "A comma splice."
        },
        {
          "text": "Prices are low however, delivery is slow.",
          "feedback": "Full stop before, comma after."
        },
        {
          "text": "Prices are low however delivery is slow.",
          "feedback": "Needs a full stop and a comma."
        },
        {
          "text": "Prices are low. However, delivery is slow.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "linking-paragraphs.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the linking word that adds a point.",
      "text": "Trains are cheap. [Also], they are rarely late.",
      "explanation": "*Also* adds.",
      "form": "tap"
    },
    {
      "id": "linking-paragraphs.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the phrase that starts the ending.",
      "text": "[To sum up], the new road has helped everyone.",
      "explanation": "The ending.",
      "form": "tap"
    },
    {
      "id": "linking-paragraphs.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the linking word that shows the other side.",
      "text": "Hostels are cheap. [However], they can be noisy.",
      "explanation": "The other side.",
      "form": "tap"
    },
    {
      "id": "linking-paragraphs.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the linker that shows order.",
      "text": "[First], fill in the form. Then pay the fee.",
      "explanation": "Order.",
      "form": "tap"
    },
    {
      "id": "linking-paragraphs.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong linking word.",
      "text": "The phone has a great camera. [Also], the battery is weak.",
      "explanation": "The other side needs *However*.",
      "form": "tap"
    },
    {
      "id": "linking-paragraphs.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the comma that should be a full stop.",
      "text": "The flat is big[,] however, the rent is high.",
      "explanation": "*… is big. However, …*",
      "form": "tap"
    },
    {
      "id": "linking-paragraphs.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "What does the linker do?",
      "columns": [
        "adds",
        "the other side"
      ],
      "rows": [
        {
          "label": "Also,",
          "answer": [
            0
          ]
        },
        {
          "label": "However,",
          "answer": [
            1
          ]
        },
        {
          "label": "In addition,",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Adding or contrasting.",
      "form": "table"
    },
    {
      "id": "linking-paragraphs.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Which job?",
      "columns": [
        "adds",
        "the other side",
        "order",
        "ends"
      ],
      "rows": [
        {
          "label": "Another reason is…",
          "answer": [
            0
          ]
        },
        {
          "label": "On the other hand,",
          "answer": [
            1
          ]
        },
        {
          "label": "Finally,",
          "answer": [
            2
          ]
        },
        {
          "label": "Overall,",
          "answer": [
            3
          ]
        }
      ],
      "explanation": "Linking words show how paragraphs connect.",
      "form": "table"
    },
    {
      "id": "linking-paragraphs.p-sort-d",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Which paragraph?",
      "columns": [
        "opening",
        "middle",
        "ending"
      ],
      "rows": [
        {
          "label": "Many students now study online. It has clear benefits and some drawbacks.",
          "answer": [
            0
          ]
        },
        {
          "label": "On the plus side, recorded classes can be watched again.",
          "answer": [
            1
          ]
        },
        {
          "label": "To sum up, online classes work best alongside real ones.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Opening, middle, ending.",
      "form": "table"
    },
    {
      "id": "linking-paragraphs.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the linking word: ___, the hotel was far from the beach. (the other side)",
      "fields": [
        {
          "answers": [
            "However",
            "however"
          ],
          "format": "text"
        }
      ],
      "explanation": "*However*.",
      "form": "fix"
    },
    {
      "id": "linking-paragraphs.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "On the other hand, the rent is high."
      ],
      "explanation": "A linker that shows the other side.",
      "form": "fix"
    },
    {
      "id": "linking-paragraphs.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the punctuation and type it: *The food was good, however the service was slow.*",
      "fields": [
        {
          "answers": [
            "The food was good. However, the service was slow.",
            "The food was good; however, the service was slow."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Full stop (or semicolon) before, comma after.",
      "form": "fix"
    },
    {
      "id": "linking-paragraphs.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the two-word linker that adds a point: In ___, the park has free Wi-Fi.",
      "fields": [
        {
          "answers": [
            "addition"
          ],
          "format": "text"
        }
      ],
      "explanation": "*In addition*.",
      "form": "fix"
    },
    {
      "id": "linking-paragraphs.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "To sum up, the plan has more benefits than problems."
      ],
      "explanation": "The ending.",
      "form": "fix"
    },
    {
      "id": "linking-paragraphs.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Join these with a linker that shows the other side, and type the result: *The job pays well. The hours are long.*",
      "fields": [
        {
          "answers": [
            "The job pays well. However, the hours are long.",
            "The job pays well; however, the hours are long.",
            "The job pays well, but the hours are long.",
            "The job pays well. On the other hand, the hours are long.",
            "The job pays well, although the hours are long.",
            "Although the job pays well, the hours are long."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*However* or *but*.",
      "form": "fix"
    },
    {
      "id": "linking-paragraphs.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What does each of the three paragraphs do in a short piece? [2]",
      "modelAnswer": "The opening says what it is about and the main point.\nThe middle gives the details, and the ending sums up.",
      "form": "short"
    },
    {
      "id": "linking-paragraphs.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two linking words for the other side and one for the ending. [2]",
      "modelAnswer": "However and On the other hand show the other side.\nTo sum up or Overall starts the ending.",
      "form": "short"
    },
    {
      "id": "linking-paragraphs.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A learner writes: *Rent is high, however the flat is near work.* Explain the mistake and correct it. [3]",
      "modelAnswer": "However cannot join two sentences with just a comma.\nIt is a comma splice that needs a full stop or semicolon.\nWrite: Rent is high. However, the flat is near work.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

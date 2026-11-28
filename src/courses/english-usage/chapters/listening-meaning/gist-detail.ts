import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 12 (Listening). Listening for gist first, then for detail.

export const gistDetail: Topic = {
  id: "gist-detail",
  ...usageLesson("gist-detail", {
    title: "Listening for gist, then for detail",
    summary: "Two kinds of listening: for the gist (what is it about? listen to the whole, don't stop at words you miss) and for detail (one fact: a number, a name, a time; know what you're waiting for); the plan of listening twice (once for gist, once for detail); not panicking about missed words; with a short local radio news item to listen to.",
    workshop: "Play the news item once for the gist. Then play it again for the details.",
    notes: [
      {
        heading: "Two kinds of listening",
        text: "- **Gist**: *What is it about?* Listen to the whole thing. Don't stop at a word you don't know; keep going.\n- **Detail**: *What time? How much? Where?* Decide **what you're waiting for** before it plays, and listen only for that.\nThis is like skimming and scanning in reading (Unit 11).",
      },
      {
        heading: "Listen twice",
        tone: "tip",
        text: "1. **First play:** gist only. Say in one sentence what it's about.\n2. **Second play:** details. Note the numbers, names and times you need.\nIn real life you often get one chance, so practising this way trains you to catch the gist fast.",
      },
      {
        heading: "Don't panic about missed words",
        text: "Even fluent listeners miss words. The important ones are usually **stressed** (louder, longer; see Unit 18) and often **repeated**. If you understand the stressed words, you usually have the message.",
      },
      {
        heading: "On your own",
        tone: "tip",
        text: "Learner podcasts and short videos are free listening practice. Watch or listen once with English subtitles or the words, then once without.",
      },
    ],
    sheet: {
      definitions: [
        { term: "gist", meaning: "What it's about, overall." },
        { term: "detail", meaning: "One fact: a number, name, time." },
        { term: "listen twice", meaning: "Once for gist, once for detail." },
      ],
      points: ["Gist: keep going past missed words.", "Detail: know what you're waiting for.", "Stressed words carry the message."],
      mistakes: ["stopping at every unknown word", "trying to catch every word", "listening for details before the gist"],
      tip: "First play: say it in one sentence. Second play: write the numbers.",
    },
    listen: {
      title: "Local radio news",
      intro: "First play: what is it about? Second play: listen for the details.",
      rate: 0.95,
      lines: [
        "And now the local news.",
        "A new public library will open in Palarivattom next Monday, the city corporation said today.",
        "The two-storey building has space for twenty thousand books, a children's reading room and free wifi.",
        "It will be open from eight in the morning to eight at night, every day except Tuesday.",
        "Membership is free for students, and costs one hundred rupees a year for others.",
        "Officials say a mobile library van will also visit three nearby villages every week.",
      ],
    },
    choose: [
      { name: "gist", question: "What is the news item mainly about?", right: ["a new public library opening", "Yes: the gist."], wrong: [["free wifi in the city", "A detail."], ["the price of books", "Not the main point."], ["a children's festival", "Not mentioned."]] },
      { name: "closed", question: "Which day is the library closed?", right: ["Tuesday", "Yes: *every day except Tuesday*."], wrong: [["Monday", "That's when it opens."], ["Sunday", "It's open on Sunday."], ["Thursday", "No."]] },
      { name: "fee", question: "How much does membership cost for someone who isn't a student?", right: ["₹100 a year", "Yes."], wrong: [["free", "Free for students."], ["₹20,000", "That's the number of books."], ["₹100 a month", "A year."]] },
    ],
    teach: {
      prompt: "Teach it: how do you listen for gist and for detail?",
      model: "Listening for gist means understanding what something is about overall: listen to the whole thing and don't stop at words you miss. Listening for detail means catching one fact, like a time or a price: decide what you're waiting for before it starts and listen only for that. When you can, listen twice: once for the gist, once for the details. The important words are usually stressed and often repeated.",
    },
    exam: {
      sort: { question: "Gist or detail question?", columns: ["gist", "detail"], rows: [["What is it about?", 0], ["What time does it open?", 1], ["What's the main news?", 0], ["How much does it cost?", 1]], why: "Overall vs one fact." },
      tap: { question: "Tap the detail: how many villages?", text: "The van will visit [three] nearby villages every week.", why: "A number." },
      fix: { question: "From the news: what time does the library close? Type it.", answers: ["8 pm", "8pm", "eight at night", "8 at night", "20:00", "8 p.m.", "8"], why: "*eight at night*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "gist-detail.p-gist1",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Listen. What is it mainly about?",
      "options": [
        {
          "text": "a road being closed for repairs",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "parking fees",
          "feedback": "No."
        },
        {
          "text": "a new bus route",
          "feedback": "No."
        },
        {
          "text": "a traffic accident",
          "feedback": "No."
        }
      ],
      "say": "MG Road will be closed from Monday to Wednesday for repairs. Drivers should use Banerji Road instead."
    },
    {
      "id": "gist-detail.p-detail1",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Listen. How long will it be closed?",
      "options": [
        {
          "text": "three days, Monday to Wednesday",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "two days",
          "feedback": "Three."
        },
        {
          "text": "one day",
          "feedback": "Monday to Wednesday."
        },
        {
          "text": "a week",
          "feedback": "Three days."
        }
      ],
      "say": "MG Road will be closed from Monday to Wednesday for repairs. Drivers should use Banerji Road instead."
    },
    {
      "id": "gist-detail.p-gist2",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Listen. What's the gist?",
      "options": [
        {
          "text": "a new doctor joined",
          "feedback": "No."
        },
        {
          "text": "a hospital is closing",
          "feedback": "No."
        },
        {
          "text": "a free eye camp on Sunday",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "eye drops are expensive",
          "feedback": "No."
        }
      ],
      "say": "A free eye check-up camp will be held at the community hall on Sunday from nine to one. Glasses will be given free to those who need them."
    },
    {
      "id": "gist-detail.p-detail2",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Listen. Until what time is the camp?",
      "options": [
        {
          "text": "9 am",
          "feedback": "That's the start."
        },
        {
          "text": "noon",
          "feedback": "One."
        },
        {
          "text": "1 pm",
          "correct": true,
          "feedback": "Yes: *nine to one*."
        },
        {
          "text": "5 pm",
          "feedback": "No."
        }
      ],
      "say": "A free eye check-up camp will be held at the community hall on Sunday from nine to one."
    },
    {
      "id": "gist-detail.p-missed",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "You miss a word in the middle of a news item. What should you do?",
      "options": [
        {
          "text": "Stop and replay that one word.",
          "feedback": "You'll lose the rest."
        },
        {
          "text": "Give up.",
          "feedback": "No."
        },
        {
          "text": "Keep listening for the gist.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Guess the whole story.",
          "feedback": "Keep listening."
        }
      ]
    },
    {
      "id": "gist-detail.p-plan",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Best plan when you can listen twice?",
      "options": [
        {
          "text": "Both times for every word.",
          "feedback": "No."
        },
        {
          "text": "First for the gist, then for details.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "First for details, then the gist.",
          "feedback": "Gist first."
        },
        {
          "text": "Only once.",
          "feedback": "Use both plays."
        }
      ]
    },
    {
      "id": "gist-detail.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the gist sentence.",
      "text": "[The swimming pool will reopen next week.] Hours are 6 am to 8 pm. Entry is ₹50.",
      "explanation": "The main news.",
      "form": "tap"
    },
    {
      "id": "gist-detail.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the detail: the price.",
      "text": "The museum reopens on Friday. Entry is [₹30] for adults.",
      "explanation": "A detail.",
      "form": "tap"
    },
    {
      "id": "gist-detail.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the detail: the time.",
      "text": "The market opens at [5 am] every Sunday.",
      "explanation": "A detail.",
      "form": "tap"
    },
    {
      "id": "gist-detail.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the gist sentence.",
      "text": "Trains are running late. Some are cancelled. [Heavy fog has disrupted rail services across the state.]",
      "explanation": "The main news.",
      "form": "tap"
    },
    {
      "id": "gist-detail.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the detail: the place.",
      "text": "The job fair will be held at [Town Hall], with over 40 companies.",
      "explanation": "A detail.",
      "form": "tap"
    },
    {
      "id": "gist-detail.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the detail: how many.",
      "text": "Over [forty] companies will offer jobs at the fair.",
      "explanation": "A number.",
      "form": "tap"
    },
    {
      "id": "gist-detail.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Gist or detail?",
      "columns": [
        "gist",
        "detail"
      ],
      "rows": [
        {
          "label": "What's it about?",
          "answer": [
            0
          ]
        },
        {
          "label": "What time?",
          "answer": [
            1
          ]
        },
        {
          "label": "How much?",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Gist = overall.",
      "form": "table"
    },
    {
      "id": "gist-detail.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "First play or second play?",
      "columns": [
        "first play",
        "second play"
      ],
      "rows": [
        {
          "label": "What's the main news?",
          "answer": [
            0
          ]
        },
        {
          "label": "Note the phone number.",
          "answer": [
            1
          ]
        },
        {
          "label": "Say it in one sentence.",
          "answer": [
            0
          ]
        },
        {
          "label": "Write the times.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Gist first, details second.",
      "form": "table"
    },
    {
      "id": "gist-detail.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Helpful or not when listening?",
      "columns": [
        "helpful",
        "not helpful"
      ],
      "rows": [
        {
          "label": "keep going past missed words",
          "answer": [
            0
          ]
        },
        {
          "label": "stop at every unknown word",
          "answer": [
            1
          ]
        },
        {
          "label": "focus on stressed words",
          "answer": [
            0
          ]
        },
        {
          "label": "try to catch every word",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Listen for meaning.",
      "form": "table"
    },
    {
      "id": "gist-detail.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for the overall meaning of what you hear.",
      "fields": [
        {
          "answers": [
            "gist"
          ],
          "format": "text"
        }
      ],
      "explanation": "*gist*.",
      "form": "fix"
    },
    {
      "id": "gist-detail.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for one fact like a time or a price.",
      "fields": [
        {
          "answers": [
            "detail",
            "a detail"
          ],
          "format": "text"
        }
      ],
      "explanation": "*detail*.",
      "form": "fix"
    },
    {
      "id": "gist-detail.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "*The concert starts at 7 pm at the stadium. Tickets are ₹500.* Type the price.",
      "fields": [
        {
          "answers": [
            "₹500",
            "500",
            "Rs 500"
          ],
          "format": "text"
        }
      ],
      "explanation": "₹500.",
      "form": "fix"
    },
    {
      "id": "gist-detail.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "*The concert starts at 7 pm at the stadium.* Type the place.",
      "fields": [
        {
          "answers": [
            "stadium",
            "the stadium"
          ],
          "format": "text"
        }
      ],
      "explanation": "The stadium.",
      "form": "fix"
    },
    {
      "id": "gist-detail.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type which you should listen for first: gist or detail?",
      "fields": [
        {
          "answers": [
            "gist",
            "the gist"
          ],
          "format": "text"
        }
      ],
      "explanation": "Gist first.",
      "form": "fix"
    },
    {
      "id": "gist-detail.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "*Schools will reopen on 3 June after the summer break.* Type the gist in two words: schools ___.",
      "fields": [
        {
          "answers": [
            "reopen",
            "reopening"
          ],
          "format": "text"
        }
      ],
      "explanation": "Schools reopen.",
      "form": "fix"
    },
    {
      "id": "gist-detail.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is the difference between listening for gist and for detail? [2]",
      "modelAnswer": "Gist is the overall meaning: what it's about.\nDetail is one fact, like a time, price or name.",
      "form": "short"
    },
    {
      "id": "gist-detail.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What should you do when you miss a word? [2]",
      "modelAnswer": "Keep listening instead of stopping, so you don't lose the rest.\nThe stressed, repeated words usually carry the message.",
      "form": "short"
    },
    {
      "id": "gist-detail.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Describe a good plan for listening to a news item twice. [3]",
      "modelAnswer": "First play: listen for the gist and say it in one sentence.\nSecond play: listen for the details you need.\nWrite numbers, names and times as you hear them.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

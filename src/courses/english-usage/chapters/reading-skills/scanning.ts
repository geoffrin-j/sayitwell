import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 11 (Reading for real life). Scanning: finding one detail fast.

export const scanning: Topic = {
  id: "scanning",
  ...usageLesson("scanning", {
    title: "Scanning: find one detail fast",
    summary: "Finding one piece of information in a text without reading it all: decide what you're looking for and what it looks like (a time, a price, a name, a date), let your eyes run over the text for that shape, then read the sentence around it to check; scanning versus skimming; with a college fest page to scan for times, places and prices.",
    workshop: "Scan the page for each answer. Don't read it all: hunt for the shape of the answer.",
    notes: [
      {
        heading: "Know what you're looking for",
        text: "Before you look, decide **what the answer looks like**:\n- a **time**: digits with *am*, *pm* or a colon (*4:30 pm*)\n- a **price**: *₹* and digits\n- a **date**: a month or digits with slashes\n- a **name** or **place**: a capital letter\n- a **key word** from the question: *registration*, *parking*, *last date*",
      },
      {
        heading: "How to scan",
        text: "1. Let your eyes **run quickly** down the text; don't read every word.\n2. Stop when you see the **shape** or **key word**.\n3. Read the **whole sentence** around it to check it really answers the question.\nScanning is how you use a timetable, a menu, a contents page or a long email thread.",
      },
      {
        heading: "Skim or scan?",
        tone: "tip",
        text: "- **Skim** = What is it about? (the gist)\n- **Scan** = Where is the one thing I need? (a detail)\nOften you do both: skim to see if it's the right page, then scan for the detail.",
      },
    ],
    sheet: {
      definitions: [
        { term: "scan", meaning: "Hunt for one detail without reading everything." },
        { term: "shape", meaning: "What the answer looks like: ₹, am / pm, a capital letter." },
        { term: "check", meaning: "Read the whole sentence around it." },
      ],
      points: ["Decide what the answer looks like.", "Run your eyes over the text.", "Check the sentence around it."],
      mistakes: ["reading every word", "stopping at the first number you see", "not checking the sentence"],
      tip: "Say the shape to yourself: I'm looking for ₹ and a number.",
    },
    read: {
      label: "Event page",
      title: "Tarang 2026: Green Valley College Fest",
      intro: "Scan this event page to answer the questions. Don't read it all.",
      text: "Tarang 2026 is our three-day cultural fest, open to students from all colleges.\n\nDates: 12 to 14 February. Venue: Main Auditorium and Open Air Theatre, Green Valley College, Thrissur.\n\nEvents include music, dance, drama, a quiz and a short-film contest. The quiz final is on 13 February at 2 pm in Seminar Hall B.\n\nRegistration: ₹150 per person for one event, ₹300 for all events. Last date to register: 5 February. Register online on the college website or at the fest desk near Gate 1.\n\nParking is available behind the library. Food stalls will be open from 10 am to 8 pm.\n\nFor questions, contact the student council at tarang@greenvalley.example.",
    },
    choose: [
      { name: "quiz", question: "When is the quiz final?", right: ["13 February at 2 pm", "Yes: scan for *quiz*."], wrong: [["12 February at 10 am", "That's the start of the fest and the food stalls."], ["5 February", "That's the last date to register."], ["14 February at 8 pm", "Not the quiz."]] },
      { name: "price", question: "How much to register for all events?", right: ["₹300", "Yes: scan for ₹."], wrong: [["₹150", "That's for one event."], ["₹10", "Not on the page."], ["free", "There's a fee."]] },
      { name: "park", question: "Where can visitors park?", right: ["behind the library", "Yes: scan for *park*."], wrong: [["near Gate 1", "That's the fest desk."], ["Seminar Hall B", "That's the quiz."], ["the Open Air Theatre", "That's a venue."]] },
    ],
    teach: {
      prompt: "Teach it: how do you scan a text for one detail?",
      model: "First decide what the answer looks like: a time with am or pm, a price with the rupee sign, a date, a name with a capital letter, or a key word from the question. Then run your eyes quickly over the text without reading every word, and stop when you see that shape or word. Read the whole sentence around it to check it really answers the question. Skimming is for the gist; scanning is for one detail.",
    },
    exam: {
      sort: { question: "Skim or scan?", columns: ["skim", "scan"], rows: [["What is this email about?", 0], ["What time is the meeting?", 1], ["Is this article worth reading?", 0], ["What's the phone number?", 1]], why: "Gist: skim. One detail: scan." },
      tap: { question: "Scan: tap the last date to register.", text: "Fees: ₹200. Classes start on 1 July. Last date to register: [20 June].", why: "Scan for *last date*." },
      fix: { question: "From the Tarang page: in which city is the college? Type it.", answers: ["Thrissur"], why: "Scan for a place name: *Thrissur*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "scanning.p-shape",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "You need a price. What do you scan for?",
      "options": [
        {
          "text": "am or pm",
          "feedback": "That's for times."
        },
        {
          "text": "capital letters",
          "feedback": "That's for names."
        },
        {
          "text": "₹ and a number",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "long words",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "scanning.p-time",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*Doors open 6 pm. Show starts 7 pm. Ends 9:30 pm.* When does the show start?",
      "options": [
        {
          "text": "7 pm",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "9:30 pm",
          "feedback": "It ends."
        },
        {
          "text": "6 pm",
          "feedback": "Doors open."
        },
        {
          "text": "8 pm",
          "feedback": "Not given."
        }
      ]
    },
    {
      "id": "scanning.p-phone",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*Contact: Ms Rekha, 98470 12345, office hours 10–5.* What's the phone number?",
      "options": [
        {
          "text": "12345 only",
          "feedback": "The full number."
        },
        {
          "text": "Rekha",
          "feedback": "A name."
        },
        {
          "text": "98470 12345",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "10–5",
          "feedback": "Office hours."
        }
      ]
    },
    {
      "id": "scanning.p-check",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "After you find the detail, you should:",
      "options": [
        {
          "text": "stop at once",
          "feedback": "Check it first."
        },
        {
          "text": "read the sentence around it to check",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "read the whole text again",
          "feedback": "Not needed."
        },
        {
          "text": "skip to the end",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "scanning.p-which",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which task needs scanning?",
      "options": [
        {
          "text": "judging if a review is fair",
          "feedback": "Critical reading."
        },
        {
          "text": "finding the last date to apply",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "deciding what an article is about",
          "feedback": "That's skimming."
        },
        {
          "text": "enjoying a story",
          "feedback": "Normal reading."
        }
      ]
    },
    {
      "id": "scanning.p-menu",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*Masala dosa ₹80 · Idli (2) ₹50 · Coffee ₹30 · Tea ₹20.* How much is coffee?",
      "options": [
        {
          "text": "₹80",
          "feedback": "Dosa."
        },
        {
          "text": "₹50",
          "feedback": "Idli."
        },
        {
          "text": "₹30",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "₹20",
          "feedback": "That's tea."
        }
      ]
    },
    {
      "id": "scanning.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Scan: tap the time the shop opens.",
      "text": "Shop hours: [9 am] to 9 pm, all week.",
      "explanation": "A time.",
      "form": "tap"
    },
    {
      "id": "scanning.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Scan: tap the price.",
      "text": "Annual membership: [₹1,200]. Valid for 12 months.",
      "explanation": "₹ + digits.",
      "form": "tap"
    },
    {
      "id": "scanning.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Scan: tap the place.",
      "text": "The meeting will be held in [Conference Room 2] at 11 am.",
      "explanation": "Key word: room.",
      "form": "tap"
    },
    {
      "id": "scanning.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Scan: tap the last date.",
      "text": "Apply online. Last date: [30 September]. Fee: ₹500.",
      "explanation": "Key words: last date.",
      "form": "tap"
    },
    {
      "id": "scanning.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Scan: tap the email address.",
      "text": "For refunds, write to [support@shopease.example] within 7 days.",
      "explanation": "Look for @.",
      "form": "tap"
    },
    {
      "id": "scanning.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Scan: tap the number of seats.",
      "text": "The new hall has [450] seats, a stage and air conditioning.",
      "explanation": "Digits near *seats*.",
      "form": "tap"
    },
    {
      "id": "scanning.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Skim or scan?",
      "columns": [
        "skim",
        "scan"
      ],
      "rows": [
        {
          "label": "What is this about?",
          "answer": [
            0
          ]
        },
        {
          "label": "When does it start?",
          "answer": [
            1
          ]
        },
        {
          "label": "Is this worth reading?",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Detail = scan.",
      "form": "table"
    },
    {
      "id": "scanning.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "What shape do you scan for?",
      "columns": [
        "₹ + number",
        "am / pm",
        "@"
      ],
      "rows": [
        {
          "label": "a price",
          "answer": [
            0
          ]
        },
        {
          "label": "a time",
          "answer": [
            1
          ]
        },
        {
          "label": "an email",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Know the shape.",
      "form": "table"
    },
    {
      "id": "scanning.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "What shape do you scan for?",
      "columns": [
        "a capital letter",
        "a month or digits with /",
        "₹ + number"
      ],
      "rows": [
        {
          "label": "a person's name",
          "answer": [
            0
          ]
        },
        {
          "label": "a date",
          "answer": [
            1
          ]
        },
        {
          "label": "a fee",
          "answer": [
            2
          ]
        },
        {
          "label": "a city",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Know the shape.",
      "form": "table"
    },
    {
      "id": "scanning.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "*Bus fare: ₹45. Journey: 2 hours.* Type the fare.",
      "fields": [
        {
          "answers": [
            "₹45",
            "45",
            "Rs 45"
          ],
          "format": "text"
        }
      ],
      "explanation": "₹45.",
      "form": "fix"
    },
    {
      "id": "scanning.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "*Clinic open 8 am – 1 pm.* Type the closing time.",
      "fields": [
        {
          "answers": [
            "1 pm",
            "1pm",
            "1:00 pm",
            "1 p.m."
          ],
          "format": "text"
        }
      ],
      "explanation": "1 pm.",
      "form": "fix"
    },
    {
      "id": "scanning.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "*Seminar on 14 August in Hall C, 3 pm.* Type the hall.",
      "fields": [
        {
          "answers": [
            "Hall C",
            "C"
          ],
          "format": "text"
        }
      ],
      "explanation": "Hall C.",
      "form": "fix"
    },
    {
      "id": "scanning.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the word for hunting for one detail in a text.",
      "fields": [
        {
          "answers": [
            "scanning",
            "scan"
          ],
          "format": "text"
        }
      ],
      "explanation": "*scanning*.",
      "form": "fix"
    },
    {
      "id": "scanning.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "*Registration ₹200 (students ₹100). Closes 12 May.* You're a student. Type your fee.",
      "fields": [
        {
          "answers": [
            "₹100",
            "100",
            "Rs 100"
          ],
          "format": "text"
        }
      ],
      "explanation": "Students ₹100.",
      "form": "fix"
    },
    {
      "id": "scanning.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "*Train 12 678 leaves at 06:25 from platform 2; the 07:10 leaves from platform 5.* Type the platform for the 07:10.",
      "fields": [
        {
          "answers": [
            "5",
            "platform 5",
            "five"
          ],
          "format": "text"
        }
      ],
      "explanation": "Platform 5.",
      "form": "fix"
    },
    {
      "id": "scanning.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is the difference between skimming and scanning? [2]",
      "modelAnswer": "Skimming is fast reading for the gist, the main idea.\nScanning is hunting for one detail, like a time or a price.",
      "form": "short"
    },
    {
      "id": "scanning.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How do you scan for a price in a long text? [2]",
      "modelAnswer": "Decide that you're looking for the rupee sign and a number.\nRun your eyes over the text and stop when you see it, then check the sentence.",
      "form": "short"
    },
    {
      "id": "scanning.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three everyday texts you scan rather than read, and what you look for. [3]",
      "modelAnswer": "A timetable: the time of your bus.\nA menu: the price of a dish.\nA notice: the last date or the room number.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

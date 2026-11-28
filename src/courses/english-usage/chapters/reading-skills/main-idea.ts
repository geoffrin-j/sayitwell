import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 11 (Reading for real life). The main idea and the points that support it.

export const mainIdea: Topic = {
  id: "main-idea",
  ...usageLesson("main-idea", {
    title: "The main idea, and the points that support it",
    summary: "Understanding how an article is built: one main idea (often in the first or last paragraph), supporting points that explain or prove it (reasons, examples, numbers), and the details you don't need to remember; telling a main idea from a supporting point; and summing up an article in one or two sentences of your own, with a short article on people cycling to work.",
    workshop: "Read the article, then find the main idea and the points that support it.",
    notes: [
      {
        heading: "How articles are built",
        text: "Most articles have:\n- **one main idea**: what the writer wants you to understand (often in the first paragraph, and repeated at the end)\n- **supporting points**: reasons, examples, numbers, quotes that explain or prove it\n- **details**: names, places, small facts you don't need to remember\nAsk: *If I could keep only one sentence, which would it be?* That's the main idea.",
      },
      {
        heading: "Main idea or supporting point?",
        text: "- **Main idea**: general, covers the whole article. *More people in Kochi are cycling to work.*\n- **Supporting point**: specific, backs it up. *A new cycle lane opened on the main road.* / *Fuel prices have risen.*\nA supporting point answers *why?* or *how do you know?* about the main idea.",
      },
      {
        heading: "Sum it up in your own words",
        tone: "tip",
        text: "After reading, close the text and say: **This article says that… because…** One or two sentences, in your own words. If you can do that, you've understood it. (This is also how summaries work; see the writing track later.)",
      },
      {
        heading: "On your own",
        tone: "tip",
        text: "Choosing something to read? Count the words you don't know in the first hundred. Up to five is fine for study; more than five, choose something easier for now. The library on this site is a good start.",
      },
    ],
    sheet: {
      definitions: [
        { term: "main idea", meaning: "What the writer most wants you to understand." },
        { term: "supporting point", meaning: "A reason, example or number that backs it up." },
        { term: "detail", meaning: "A small fact you don't need to remember." },
      ],
      points: ["Look in the first and last paragraphs.", "Supporting points answer why? or how do you know?", "Sum it up: This article says that… because…"],
      mistakes: ["taking a detail for the main idea", "copying sentences instead of summing up", "remembering every number"],
      tip: "If you could keep only one sentence, which would it be?",
    },
    read: {
      label: "Article",
      title: "Why more people in Kochi are cycling to work",
      intro: "Read the article. Find the main idea and the points that support it.",
      text: "More office workers in Kochi are choosing to cycle to work, according to a survey by a city cycling group. The number of cyclists counted on the main roads at rush hour has nearly doubled in two years.\n\nThe biggest reason is cost. With fuel prices rising, many workers say a bicycle saves them over ₹2,000 a month. Others say they are tired of sitting in traffic: on a cycle, a ten-kilometre trip can be faster than by car at peak hours.\n\nThe city has also helped. A protected cycle lane opened last year along the main road to Infopark, and several companies now offer showers and safe parking for staff who cycle.\n\nThere are still problems. Cyclists complain about potholes, heavy rain in the monsoon, and drivers who ignore the lane. But for a growing number of people, the cycle has become the easiest way to get to work.",
    },
    choose: [
      { name: "main", question: "What is the main idea?", right: ["More people in Kochi are cycling to work.", "Yes: the first sentence, repeated at the end."], wrong: [["Fuel prices are rising.", "A supporting point (a reason)."], ["A cycle lane opened last year.", "A supporting point."], ["Potholes are a problem.", "A problem mentioned, not the main idea."]] },
      { name: "support", question: "Which is a supporting point, not the main idea?", right: ["A bicycle saves workers over ₹2,000 a month.", "Yes: a reason."], wrong: [["More people are cycling to work in Kochi.", "That's the main idea."], ["The article is about cycling to work.", "That's the topic."], ["Cycling has become the easiest way for many.", "That restates the main idea."]] },
      { name: "sum", question: "Which is the best one-sentence summary?", right: ["More Kochi workers cycle to work because it saves money and time, and the city has made it easier.", "Yes: the main idea and the main reasons."], wrong: [["A survey counted cyclists on the main roads at rush hour.", "A detail."], ["Cyclists complain about potholes and rain.", "Only the problems."], ["The Infopark road has a cycle lane.", "One detail."]] },
    ],
    teach: {
      prompt: "Teach it: how do you find the main idea of an article?",
      model: "Most articles have one main idea, often in the first paragraph and repeated at the end, plus supporting points such as reasons, examples and numbers that explain or prove it, plus details you don't need to remember. Ask which one sentence you'd keep if you could keep only one. A supporting point answers why or how do you know about the main idea. Then sum it up in your own words: This article says that… because…",
    },
    exam: {
      sort: { question: "Main idea or supporting point?", columns: ["main idea", "supporting point"], rows: [["More people are cycling to work.", 0], ["A cycle lane opened last year.", 1], ["Cycling saves ₹2,000 a month.", 1], ["Cycling has become the easiest way to work for many.", 0]], why: "General vs specific." },
      tap: { question: "Tap the sentence that gives the main idea.", text: "[Online shopping is growing fast in small towns.] Phones are cheaper. Delivery now reaches villages.", why: "The general point; the others support it." },
      fix: { question: "Type the word for a reason, example or number that backs up the main idea: a s_____ point.", answers: ["supporting"], why: "*supporting point*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "main-idea.p-which",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Where is the main idea often found?",
      "options": [
        {
          "text": "in the numbers",
          "feedback": "Those are details."
        },
        {
          "text": "only in the middle",
          "feedback": "Usually not."
        },
        {
          "text": "in the first paragraph, and again at the end",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "in the title only",
          "feedback": "Often there too, but also the first paragraph."
        }
      ]
    },
    {
      "id": "main-idea.p-support",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A supporting point:",
      "options": [
        {
          "text": "backs up the main idea with a reason, example or number",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "is always the first sentence",
          "feedback": "No."
        },
        {
          "text": "is a small detail you can forget",
          "feedback": "That's a detail."
        },
        {
          "text": "is the main idea",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "main-idea.p-pick",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*Street food sales are growing in the city. More young people eat out. Vendors now accept UPI. New food streets have opened.* The main idea is:",
      "options": [
        {
          "text": "Vendors now accept UPI.",
          "feedback": "Supporting point."
        },
        {
          "text": "Street food sales are growing in the city.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "New food streets have opened.",
          "feedback": "Supporting point."
        },
        {
          "text": "More young people eat out.",
          "feedback": "Supporting point."
        }
      ]
    },
    {
      "id": "main-idea.p-why",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A supporting point usually answers:",
      "options": [
        {
          "text": "what's the title?",
          "feedback": "No."
        },
        {
          "text": "who wrote it?",
          "feedback": "No."
        },
        {
          "text": "when?",
          "feedback": "Sometimes a detail."
        },
        {
          "text": "why? or how do you know?",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "main-idea.p-keep",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*If you could keep only one sentence, which would it be?* This helps you find:",
      "options": [
        {
          "text": "a detail",
          "feedback": "No."
        },
        {
          "text": "the main idea",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "an opinion",
          "feedback": "No."
        },
        {
          "text": "a supporting point",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "main-idea.p-summary",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Best way to check you understood an article?",
      "options": [
        {
          "text": "Sum it up in one or two sentences of your own.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Count the paragraphs.",
          "feedback": "No."
        },
        {
          "text": "Remember every number.",
          "feedback": "Not needed."
        },
        {
          "text": "Copy the first paragraph.",
          "feedback": "That's not your own words."
        }
      ]
    },
    {
      "id": "main-idea.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the main idea.",
      "text": "[Work-from-home jobs are increasing.] Companies save on rent. Workers save travel time.",
      "explanation": "General point.",
      "form": "tap"
    },
    {
      "id": "main-idea.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the supporting point (a reason).",
      "text": "Tea prices are rising. [Heavy rain has damaged crops in the hills.]",
      "explanation": "A reason.",
      "form": "tap"
    },
    {
      "id": "main-idea.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the supporting point (a number).",
      "text": "Cycling is popular in the city. [Cyclist numbers have doubled in two years.]",
      "explanation": "A number.",
      "form": "tap"
    },
    {
      "id": "main-idea.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the main idea.",
      "text": "Rents rose by 15%. Fewer flats are free. [It's getting harder to find a home in Bengaluru.]",
      "explanation": "The general point, at the end.",
      "form": "tap"
    },
    {
      "id": "main-idea.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the detail that isn't needed for the main idea.",
      "text": "The new metro line will cut travel time to the airport. It has eight stations. [The trains are painted blue.]",
      "explanation": "A minor detail.",
      "form": "tap"
    },
    {
      "id": "main-idea.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the main idea.",
      "text": "Some people work two jobs. [Living costs in the city are rising faster than wages.] Food and rent cost more than last year.",
      "explanation": "The other sentences support it.",
      "form": "tap"
    },
    {
      "id": "main-idea.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Main idea or supporting point?",
      "columns": [
        "main idea",
        "supporting point"
      ],
      "rows": [
        {
          "label": "Online learning is growing.",
          "answer": [
            0
          ]
        },
        {
          "label": "Fees are lower online.",
          "answer": [
            1
          ]
        },
        {
          "label": "Classes can be watched again.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "General vs specific.",
      "form": "table"
    },
    {
      "id": "main-idea.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Main idea, support or detail?",
      "columns": [
        "main idea",
        "supporting point",
        "detail"
      ],
      "rows": [
        {
          "label": "The town needs a new hospital.",
          "answer": [
            0
          ]
        },
        {
          "label": "The old one has only 40 beds.",
          "answer": [
            1
          ]
        },
        {
          "label": "It was painted in 2010.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Three levels.",
      "form": "table"
    },
    {
      "id": "main-idea.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Main idea, support or detail?",
      "columns": [
        "main idea",
        "supporting point",
        "detail"
      ],
      "rows": [
        {
          "label": "Kochi's ferries are becoming popular again.",
          "answer": [
            0
          ]
        },
        {
          "label": "New electric boats are faster.",
          "answer": [
            1
          ]
        },
        {
          "label": "One boat is named Lily.",
          "answer": [
            2
          ]
        },
        {
          "label": "Tickets now cost less.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Three levels.",
      "form": "table"
    },
    {
      "id": "main-idea.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the two-word name for what the writer most wants you to understand: the main ___.",
      "fields": [
        {
          "answers": [
            "idea"
          ],
          "format": "text"
        }
      ],
      "explanation": "*main idea*.",
      "form": "fix"
    },
    {
      "id": "main-idea.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for a small fact you don't need to remember.",
      "fields": [
        {
          "answers": [
            "detail"
          ],
          "format": "text"
        }
      ],
      "explanation": "*detail*.",
      "form": "fix"
    },
    {
      "id": "main-idea.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the missing word: a supporting point answers ___? or how do you know?",
      "fields": [
        {
          "answers": [
            "why"
          ],
          "format": "text"
        }
      ],
      "explanation": "*why?*",
      "form": "fix"
    },
    {
      "id": "main-idea.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type which paragraph often gives the main idea: the ___ paragraph.",
      "fields": [
        {
          "answers": [
            "first",
            "opening"
          ],
          "format": "text"
        }
      ],
      "explanation": "*first*.",
      "form": "fix"
    },
    {
      "id": "main-idea.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "*Many shops in our town now close at 8 pm because of fewer evening customers and higher electricity costs.* Type the main idea in two words: shops close ___.",
      "fields": [
        {
          "answers": [
            "earlier",
            "early"
          ],
          "format": "text"
        }
      ],
      "explanation": "Shops close earlier.",
      "form": "fix"
    },
    {
      "id": "main-idea.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type the word that begins the summary frame: This article ___ that… because…",
      "fields": [
        {
          "answers": [
            "says"
          ],
          "format": "text"
        }
      ],
      "explanation": "*This article says that…*",
      "form": "fix"
    },
    {
      "id": "main-idea.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is the difference between the main idea and a supporting point? [2]",
      "modelAnswer": "The main idea is the general point the writer most wants you to understand.\nA supporting point is a reason, example or number that backs it up.",
      "form": "short"
    },
    {
      "id": "main-idea.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How can you check you've understood an article? [2]",
      "modelAnswer": "Close the text and sum it up in one or two sentences.\nUse your own words: This article says that… because…",
      "form": "short"
    },
    {
      "id": "main-idea.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Find the main idea and two supporting points: *Online payments are now common in small shops. Phones are cheap, UPI is free to use, and customers prefer not to carry cash.* [3]",
      "modelAnswer": "Main idea: online payments are now common in small shops.\nSupporting point: phones are cheap and UPI is free.\nSupporting point: customers prefer not to carry cash.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

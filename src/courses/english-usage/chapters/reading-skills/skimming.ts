import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 11 (Reading for real life). Skimming: getting the gist fast.

export const skimming: Topic = {
  id: "skimming",
  ...usageLesson("skimming", {
    title: "Skimming: what is it about, in 30 seconds?",
    summary: "Getting the gist of a text quickly without reading every word: read the title, the first sentence of each paragraph and the last sentence; look at names, numbers and bold words; then say in one sentence what it's about; when to skim (deciding if something is worth reading, news, long emails) and when not to (contracts, instructions, exam questions), with a short news article to skim against the clock.",
    workshop: "Skim the article in about 30 seconds: title, first sentences, last sentence. Then answer.",
    notes: [
      {
        heading: "Skimming is fast reading for the gist",
        text: "The **gist** is the main idea: what a text is about, in one sentence. To skim:\n1. Read the **title** (and any subtitle).\n2. Read the **first sentence** of each paragraph: it usually says what the paragraph is about.\n3. Read the **last sentence**: it often sums up.\n4. Notice **names, numbers and bold words**.\n5. Stop and say it in one sentence: *This is about…*",
      },
      {
        heading: "When to skim, and when not to",
        tone: "tip",
        text: "- **Skim**: news, long emails, articles, to decide if something is worth reading carefully.\n- **Don't skim**: contracts, medicine instructions, exam questions, forms: read every word.\nSkimming isn't careless reading; it's choosing where to spend your attention.",
      },
      {
        heading: "Gist or detail?",
        text: "- **Gist** question: *What is the article mainly about?*\n- **Detail** question: *How much does a ticket cost?* (that needs scanning; see the next lesson)\nIf you can answer the gist in one sentence, you've skimmed well.",
      },
    ],
    sheet: {
      definitions: [
        { term: "gist", meaning: "The main idea, in one sentence." },
        { term: "skim", meaning: "Read fast for the gist." },
        { term: "first sentence", meaning: "Usually says what the paragraph is about." },
      ],
      points: ["Title, first sentences, last sentence.", "Say it in one sentence.", "Don't skim contracts or instructions."],
      mistakes: ["reading every word to get the gist", "skimming instructions", "stopping at the title"],
      tip: "Time yourself: 30 seconds for a short article.",
    },
    read: {
      label: "Short article",
      title: "Feeder buses link more homes to the metro",
      intro: "Skim this article in about 30 seconds. Read the title, the first sentence of each paragraph and the last sentence.",
      text: "Twelve new feeder bus routes will connect housing areas to metro stations in Kochi from next month, the transport department said on Monday.\n\nThe small electric buses will run every ten minutes during peak hours and every twenty minutes at other times. A single ticket will cost ₹10, and metro card holders will travel free.\n\nOfficials hope the routes will reduce traffic near stations, where crowds of autos and two-wheelers cause long delays every morning.\n\nResidents have welcomed the plan, though some say the buses should also run late at night. The department says it will review the timings after three months.",
    },
    choose: [
      { name: "gist", question: "What is the article mainly about?", right: ["new feeder buses that will connect homes to metro stations", "Yes: the gist."], wrong: [["the price of metro tickets", "A detail, not the main idea."], ["traffic problems in Kochi", "Part of the reason, not the main idea."], ["electric cars", "Not mentioned."]] },
      { name: "where", question: "Where did you find the main idea fastest?", right: ["the title and the first sentence", "Yes: that's why skimming starts there."], wrong: [["the third paragraph", "That explains why."], ["the numbers", "Those are details."], ["the last word", "No."]] },
      { name: "last", question: "What does the last paragraph add?", right: ["what residents think, and a review in three months", "Yes."], wrong: [["the ticket price", "That's paragraph 2."], ["how often the buses run", "That's paragraph 2."], ["the number of routes", "That's paragraph 1."]] },
    ],
    teach: {
      prompt: "Teach it: how do you skim a text?",
      model: "Skimming is fast reading for the gist, the main idea. Read the title, the first sentence of each paragraph and the last sentence, and notice names, numbers and bold words. Then say in one sentence what the text is about. Skim news, long emails and articles to decide what's worth reading carefully, but never skim contracts, instructions or exam questions: read those word by word.",
    },
    exam: {
      sort: { question: "Skim it, or read every word?", columns: ["skim", "read every word"], rows: [["a news article", 0], ["a rental agreement", 1], ["a long newsletter email", 0], ["medicine instructions", 1]], why: "Skim to decide; read carefully what you must follow or sign." },
      tap: { question: "Tap the sentence you'd read first when skimming this paragraph.", text: "[Fuel prices rose again this week.] Petrol now costs more in most cities. Diesel rose too.", why: "The first sentence usually gives the topic." },
      fix: { question: "Type the word for the main idea of a text (it starts with g).", answers: ["gist"], why: "*gist*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "skimming.p-gist",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*Gist* means:",
      "options": [
        {
          "text": "the last word",
          "feedback": "No."
        },
        {
          "text": "the main idea",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "the title only",
          "feedback": "No."
        },
        {
          "text": "a small detail",
          "feedback": "That's for scanning."
        }
      ]
    },
    {
      "id": "skimming.p-first",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "When skimming, which sentence of each paragraph do you read?",
      "options": [
        {
          "text": "the middle one",
          "feedback": "No."
        },
        {
          "text": "the first",
          "correct": true,
          "feedback": "Yes: it usually gives the topic."
        },
        {
          "text": "the longest",
          "feedback": "No."
        },
        {
          "text": "none",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "skimming.p-article",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*Free health camp at Town Hall on Sunday. Doctors will check blood pressure and sugar. All are welcome.* What's the gist?",
      "options": [
        {
          "text": "the Town Hall is closing",
          "feedback": "No."
        },
        {
          "text": "blood pressure is dangerous",
          "feedback": "No."
        },
        {
          "text": "doctors' salaries",
          "feedback": "No."
        },
        {
          "text": "a free health check event on Sunday",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "skimming.p-when",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "When should you NOT skim?",
      "options": [
        {
          "text": "a long newsletter",
          "feedback": "Skimming is fine."
        },
        {
          "text": "deciding which news article to read",
          "feedback": "Skimming is right."
        },
        {
          "text": "reading a rental agreement you'll sign",
          "correct": true,
          "feedback": "Yes: read every word."
        },
        {
          "text": "choosing a book",
          "feedback": "Skimming helps."
        }
      ]
    },
    {
      "id": "skimming.p-gistq",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is a gist question?",
      "options": [
        {
          "text": "What is the article mainly about?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Who is the manager?",
          "feedback": "A detail."
        },
        {
          "text": "How much is the ticket?",
          "feedback": "A detail."
        },
        {
          "text": "What time does it start?",
          "feedback": "A detail."
        }
      ]
    },
    {
      "id": "skimming.p-sum",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*The city will plant 10,000 trees along main roads this year. Residents can request a tree outside their home. Work starts in June.* Best one-sentence gist?",
      "options": [
        {
          "text": "Trees are expensive.",
          "feedback": "Not mentioned."
        },
        {
          "text": "Residents must plant trees.",
          "feedback": "Not what it says."
        },
        {
          "text": "The city is planting thousands of trees along roads from June.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "June is a good month.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "skimming.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the sentence you'd read first when skimming.",
      "text": "[The market will move to a new site next month.] Stalls will cost less. Parking will be easier.",
      "explanation": "First sentence = topic.",
      "form": "tap"
    },
    {
      "id": "skimming.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the title words that give the gist.",
      "text": "Headline: [New night buses for Kochi]",
      "explanation": "The title.",
      "form": "tap"
    },
    {
      "id": "skimming.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the sentence that sums up.",
      "text": "Prices rose. Sales fell. [Overall, it was a hard year for small shops.]",
      "explanation": "The last sentence sums up.",
      "form": "tap"
    },
    {
      "id": "skimming.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the topic sentence.",
      "text": "[Many students now study online.] Fees are lower. Classes can be watched again.",
      "explanation": "The first sentence.",
      "form": "tap"
    },
    {
      "id": "skimming.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the gist sentence.",
      "text": "Rain fell all week. [Schools will stay closed until Wednesday because of flooding.] Parents should check messages.",
      "explanation": "The main news.",
      "form": "tap"
    },
    {
      "id": "skimming.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the sentence a skimmer could skip.",
      "text": "The new bridge opens on Friday. It will cut travel time by half. [The paint is light grey.]",
      "explanation": "A minor detail.",
      "form": "tap"
    },
    {
      "id": "skimming.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Gist or detail question?",
      "columns": [
        "gist",
        "detail"
      ],
      "rows": [
        {
          "label": "What is it about?",
          "answer": [
            0
          ]
        },
        {
          "label": "What's the phone number?",
          "answer": [
            1
          ]
        },
        {
          "label": "What's the main point?",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Gist = main idea.",
      "form": "table"
    },
    {
      "id": "skimming.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Skim or read every word?",
      "columns": [
        "skim",
        "read every word"
      ],
      "rows": [
        {
          "label": "a news website",
          "answer": [
            0
          ]
        },
        {
          "label": "an exam question",
          "answer": [
            1
          ]
        },
        {
          "label": "a long email from a newsletter",
          "answer": [
            0
          ]
        },
        {
          "label": "a loan agreement",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Skim to decide.",
      "form": "table"
    },
    {
      "id": "skimming.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Read when skimming, or skip?",
      "columns": [
        "read",
        "skip"
      ],
      "rows": [
        {
          "label": "the title",
          "answer": [
            0
          ]
        },
        {
          "label": "first sentences",
          "answer": [
            0
          ]
        },
        {
          "label": "every number in the middle",
          "answer": [
            1
          ]
        },
        {
          "label": "the last sentence",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Title, first sentences, last sentence.",
      "form": "table"
    },
    {
      "id": "skimming.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for the main idea of a text.",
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
      "id": "skimming.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for reading fast for the gist.",
      "fields": [
        {
          "answers": [
            "skimming",
            "skim"
          ],
          "format": "text"
        }
      ],
      "explanation": "*skimming*.",
      "form": "fix"
    },
    {
      "id": "skimming.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "*Gold prices rose for the third week as buyers prepared for the wedding season.* Type the topic in two words: gold ___.",
      "fields": [
        {
          "answers": [
            "prices",
            "price"
          ],
          "format": "text"
        }
      ],
      "explanation": "Gold prices.",
      "form": "fix"
    },
    {
      "id": "skimming.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type which sentence of a paragraph usually gives its topic: the ___ sentence.",
      "fields": [
        {
          "answers": [
            "first"
          ],
          "format": "text"
        }
      ],
      "explanation": "*first*.",
      "form": "fix"
    },
    {
      "id": "skimming.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type which sentence often sums up an article: the ___ sentence.",
      "fields": [
        {
          "answers": [
            "last",
            "final"
          ],
          "format": "text"
        }
      ],
      "explanation": "*last*.",
      "form": "fix"
    },
    {
      "id": "skimming.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "*The library will open on Sundays from next month, and will lend e-books for the first time.* Type the place it's about.",
      "fields": [
        {
          "answers": [
            "library",
            "the library"
          ],
          "format": "text"
        }
      ],
      "explanation": "The library.",
      "form": "fix"
    },
    {
      "id": "skimming.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What do you read when you skim a text? [2]",
      "modelAnswer": "The title and the first sentence of each paragraph.\nThe last sentence, and any names, numbers or bold words.",
      "form": "short"
    },
    {
      "id": "skimming.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "When should you skim, and when should you read every word? [2]",
      "modelAnswer": "Skim news, articles and long emails to decide what's worth reading.\nRead every word of contracts, instructions and exam questions.",
      "form": "short"
    },
    {
      "id": "skimming.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Skim this and give the gist in one sentence: *Thrissur Pooram will be held on 30 April. Extra buses and trains will run. Visitors are asked to avoid bringing cars into the town centre.* [3]",
      "modelAnswer": "The gist: Thrissur Pooram is on 30 April.\nThere will be extra buses and trains.\nVisitors should not drive into the town centre.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

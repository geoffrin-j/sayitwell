import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 37 (Casual: fast natural speech). Many Englishes: words, spelling, dates.

export const worldEnglishes: Topic = {
  id: "world-englishes",
  ...usageLesson("world-englishes", {
    title: "Many Englishes: flat or apartment, 03/04 or 04/03",
    summary: "Working with people who speak British, American, Australian, Indian, Nigerian, Filipino or Singaporean English: everyday words that differ (flat / apartment, lift / elevator, holiday / vacation, biscuit / cookie, mobile / cell phone, petrol / gas, queue / line), Indian English words others may not know (prepone, revert meaning reply, do the needful, good name, timepass), spelling (colour / color, organise / organize; this site uses British spelling), dates (03/04 can be 3 April or March 4: write 3 April 2026), and how to adapt: notice, ask, and use the word your listener knows.",
    workshop: "Match words across Englishes, then rewrite messages so anyone understands.",
    notes: [
      {
        heading: "Same thing, different word",
        text: "- **flat** (UK, India) / **apartment** (US)\n- **lift** / **elevator**; **mobile** / **cell phone**\n- **holiday** / **vacation**; **biscuit** / **cookie**\n- **petrol** / **gas**; **queue** / **line**\n- **ground floor** (UK, India) / **first floor** (US)! In the US, the *first floor* is the street level.",
      },
      {
        heading: "Indian English words others may not know",
        text: "These are normal in India, but confuse many people elsewhere:\n- **prepone** → *bring forward*: *Can we bring the meeting forward to 2 pm?*\n- **revert** (meaning reply) → **reply / get back to you**\n- **do the needful** → say exactly what you need\n- **What's your good name?** → **What's your name?**\n- **timepass** → *something to pass the time*\nWith people from India, they're fine; with others, choose the international word.",
      },
      {
        heading: "Spelling",
        text: "- British (and Indian, Australian): **colour, centre, organise, travelled**\n- American: **color, center, organize, traveled**\nEither is correct; be **consistent** in one document. This site uses British spelling.",
      },
      {
        heading: "Dates and numbers",
        text: "- **03/04/2026** is **3 April** in the UK and India, but **March 4** in the US. Write **3 April 2026** to be safe.\n- Times: **2:30 pm** or **14:30**.\n- **lakh / crore** are Indian; say **100,000** and **10 million** to others.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Can we prepone the call?* to a client in London → **Can we bring the call forward?**\n- *Kindly revert* → **Please reply when you can.**\n- *03/04* in an international email → **3 April**\n- *2 lakh* to an American colleague → **200,000**\n- Mixing *colour* and *color* in one document",
      },
    ],
    sheet: {
      definitions: [
        { term: "bring forward", meaning: "Move to an earlier time (the international word for *prepone*)." },
        { term: "consistent", meaning: "Always the same: one spelling style in one document." },
      ],
      points: ["flat / apartment, lift / elevator, holiday / vacation.", "Indian English: prepone, revert, lakh: use international words abroad.", "Write dates as 3 April 2026."],
      mistakes: ["prepone abroad", "03/04 in international email", "lakh to non-Indians"],
      tip: "Use the word your listener knows.",
    },
    choose: [
      { name: "prepone", question: "To a client in London, *Can we prepone the call?* is better as:", right: ["Can we bring the call forward?", "Yes."], wrong: [["Can we postpone the call?", "Opposite."], ["Can we pre-call?", "No."], ["Can we cancel the call?", "No."]] },
      { name: "date", question: "Safest way to write a date in an international email?", right: ["3 April 2026", "Yes: no confusion."], wrong: [["03/04/2026", "Could be March 4."], ["3/4", "Unclear."], ["third of fourth", "Unclear."]] },
      { name: "floor", question: "An American colleague says *the office is on the first floor*. In Indian or British terms, that's:", right: ["the ground floor", "Yes."], wrong: [["the second floor", "No."], ["the basement", "No."], ["the top floor", "No."]] },
    ],
    fixes: [
      { name: "revert", question: "Make it international and type it: *Kindly revert.* (start *Please reply*)", answers: ["Please reply when you can.", "Please reply when you can, thank you.", "Please reply."], why: "International English." },
      { name: "lakh", question: "Make it clear for an American colleague and type it: *It costs 2 lakh rupees.* (start *It costs*)", answers: ["It costs 200,000 rupees.", "It costs ₹200,000.", "It costs 200,000 rupees, about 2,400 dollars."], why: "Use 200,000." },
    ],
    teach: {
      prompt: "Teach it: how do you communicate across different Englishes?",
      model: "The same thing can have different words: flat and apartment, lift and elevator, holiday and vacation, and in the US the first floor is the ground floor. Some Indian English words, like prepone, revert for reply, do the needful and lakh, confuse people elsewhere, so use bring forward, reply, exact requests and 200,000. British and American spelling are both correct, but be consistent. Write dates as 3 April 2026, because 03/04 means different days in different countries. Notice, ask, and use the word your listener knows.",
    },
    exam: {
      sort: { question: "British / Indian or American?", columns: ["British / Indian", "American"], rows: [["flat", 0], ["apartment", 1], ["lift", 0], ["elevator", 1]], why: "Different words." },
      tap: { question: "Tap the word a London client may not know.", text: "Can we [prepone] tomorrow's call to 10 am?", why: "*bring forward*." },
      fix: { question: "Type the missing word: *prepone* in international English is *bring ___*.", answers: ["forward"], why: "*bring forward*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "world-englishes.p-flat",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*Apartment* in British and Indian English is usually:",
      "options": [
        {
          "text": "room",
          "feedback": "No."
        },
        {
          "text": "house",
          "feedback": "No."
        },
        {
          "text": "lift",
          "feedback": "No."
        },
        {
          "text": "flat",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "world-englishes.p-lift",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*Elevator* in British English is:",
      "options": [
        {
          "text": "flat",
          "feedback": "No."
        },
        {
          "text": "lift",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "stairs",
          "feedback": "No."
        },
        {
          "text": "escalator",
          "feedback": "Different."
        }
      ]
    },
    {
      "id": "world-englishes.p-prepone",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*Prepone* in international English is:",
      "options": [
        {
          "text": "bring forward",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "cancel",
          "feedback": "No."
        },
        {
          "text": "prepare",
          "feedback": "No."
        },
        {
          "text": "postpone",
          "feedback": "Opposite."
        }
      ]
    },
    {
      "id": "world-englishes.p-date",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*03/04/2026* in the US means:",
      "options": [
        {
          "text": "4 March in India",
          "feedback": "No."
        },
        {
          "text": "3 April",
          "feedback": "UK and India."
        },
        {
          "text": "April 3 in the US",
          "feedback": "No."
        },
        {
          "text": "March 4",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "world-englishes.p-lakh",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*2 lakh* for an American colleague is:",
      "options": [
        {
          "text": "200,000",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "2,000",
          "feedback": "No."
        },
        {
          "text": "2 million",
          "feedback": "No."
        },
        {
          "text": "20,000",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "world-englishes.p-spelling",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is true about British and American spelling?",
      "options": [
        {
          "text": "Only British is correct.",
          "feedback": "No."
        },
        {
          "text": "Both are correct; be consistent in one document.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Mix them freely.",
          "feedback": "Be consistent."
        },
        {
          "text": "Only American is correct.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "world-englishes.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the American word.",
      "text": "We stayed in a small [apartment] near the station.",
      "explanation": "British/Indian: *flat*.",
      "form": "tap"
    },
    {
      "id": "world-englishes.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word a London client may not know.",
      "text": "Can we [prepone] the call to 10?",
      "explanation": "*bring forward*.",
      "form": "tap"
    },
    {
      "id": "world-englishes.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the unclear date.",
      "text": "The meeting is on [03/04].",
      "explanation": "Write *3 April*.",
      "form": "tap"
    },
    {
      "id": "world-englishes.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the Indian English phrase.",
      "text": "Please check and [revert].",
      "explanation": "*reply*.",
      "form": "tap"
    },
    {
      "id": "world-englishes.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the number to change for a US reader.",
      "text": "The project costs [5 crore] rupees.",
      "explanation": "*50 million*.",
      "form": "tap"
    },
    {
      "id": "world-englishes.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the American word in a British document.",
      "text": "Please take the [elevator] to the third floor.",
      "explanation": "British: *lift*.",
      "form": "tap"
    },
    {
      "id": "world-englishes.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "British / Indian or American?",
      "columns": [
        "British / Indian",
        "American"
      ],
      "rows": [
        {
          "label": "flat",
          "answer": [
            0
          ]
        },
        {
          "label": "apartment",
          "answer": [
            1
          ]
        },
        {
          "label": "holiday",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Words.",
      "form": "table"
    },
    {
      "id": "world-englishes.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "British / Indian or American?",
      "columns": [
        "British / Indian",
        "American"
      ],
      "rows": [
        {
          "label": "petrol",
          "answer": [
            0
          ]
        },
        {
          "label": "gas (for a car)",
          "answer": [
            1
          ]
        },
        {
          "label": "queue",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Words.",
      "form": "table"
    },
    {
      "id": "world-englishes.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Fine with anyone, or Indian English only?",
      "columns": [
        "fine with anyone",
        "Indian English"
      ],
      "rows": [
        {
          "label": "bring forward",
          "answer": [
            0
          ]
        },
        {
          "label": "prepone",
          "answer": [
            1
          ]
        },
        {
          "label": "reply",
          "answer": [
            0
          ]
        },
        {
          "label": "revert (meaning reply)",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "International words.",
      "form": "table"
    },
    {
      "id": "world-englishes.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the missing word: *bring ___* (international word for prepone).",
      "fields": [
        {
          "answers": [
            "forward"
          ],
          "format": "text"
        }
      ],
      "explanation": "*forward*.",
      "form": "fix"
    },
    {
      "id": "world-englishes.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Can we bring the meeting forward?"
      ],
      "explanation": "International.",
      "form": "fix"
    },
    {
      "id": "world-englishes.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it international and type it: *Kindly revert.* (start *Please reply*)",
      "fields": [
        {
          "answers": [
            "Please reply when you can.",
            "Please reply when you can, thank you.",
            "Please reply."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "International.",
      "form": "fix"
    },
    {
      "id": "world-englishes.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Write the date safely and type it: *03/04/2026* (UK meaning)",
      "fields": [
        {
          "answers": [
            "3 April 2026"
          ],
          "format": "text"
        }
      ],
      "explanation": "No confusion.",
      "form": "fix"
    },
    {
      "id": "world-englishes.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "The meeting is on 3 April."
      ],
      "explanation": "Safe date.",
      "form": "fix"
    },
    {
      "id": "world-englishes.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it clear for an American colleague and type it: *It costs 2 lakh rupees.* (start *It costs*)",
      "fields": [
        {
          "answers": [
            "It costs 200,000 rupees.",
            "It costs ₹200,000."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "200,000.",
      "form": "fix"
    },
    {
      "id": "world-englishes.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two pairs of British and American words. [2]",
      "modelAnswer": "flat and apartment.\nlift and elevator.",
      "form": "short"
    },
    {
      "id": "world-englishes.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why write dates like 3 April 2026? [2]",
      "modelAnswer": "03/04 means 3 April in the UK and India.\nBut it means March 4 in the US.",
      "form": "short"
    },
    {
      "id": "world-englishes.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three Indian English words and their international versions. [3]",
      "modelAnswer": "prepone means bring forward.\nrevert, meaning reply, is just reply.\nlakh means 100,000.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

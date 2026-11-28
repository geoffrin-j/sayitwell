import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// General English, notes then a workshop (docs/english.md). In / on / at for place.

export const inOnAtPlace: Topic = {
  id: "in-on-at-place",
  ...usageLesson("in-on-at-place", {
    title: "In, on or at? (place)",
    summary: "Choosing in, on or at for place: in for inside a space or area (in the box, in Lagos), on for a surface or a line (on the table, on the bus, on the coast), at for a point or a place where something happens (at the door, at school), plus arrive in / arrive at.",
    notes: [
      {
        heading: "Three pictures",
        text: "- **in**: **inside** a space or area. **in** the box, **in** the kitchen, **in** a car, **in** Nairobi, **in** India ✓\n- **on**: on a **surface** or a **line**. **on** the table, **on** the wall, **on** the floor, **on** page 5, **on** the coast, **on** the main road ✓\n- **at**: a **point**, or a place for what happens there. **at** the door, **at** the bus stop, **at** school, **at** the cinema, **at** a party ✓",
      },
      {
        heading: "Transport and fixed phrases",
        text: "- **in** a car / taxi (small, you sit inside) ✓\n- **on** a bus / train / plane / bike (big, or you sit on top) ✓\n- **at** home, **at** work, **at** school, **at** university ✓\n- Addresses: **in** Park Street, **at** 24 Park Street (with the number) ✓",
      },
      {
        heading: "Arrive in or arrive at?",
        tone: "example",
        text: "- **arrive in** a city or country: We **arrived in** Tokyo. ✓\n- **arrive at** a building or point: We **arrived at** the airport. ✓\n- Never *arrive to*: ✗ *We arrived to Tokyo.*",
      },
      { heading: "Memory trick", tone: "tip", text: "Picture it: **in** a box, **on** a table, **at** a point on a map." },
      { heading: "Common mistakes", tone: "mistake", text: "- *on the kitchen* → **in the kitchen**\n- *in the bus* → **on the bus**\n- *in home* → **at home**\n- *arrived to Delhi* → **arrived in Delhi**\n- *at the page 10* → **on page 10**" },
    ],
    sheet: {
      definitions: [
        { term: "in", meaning: "Inside a space or area: in the room, in a car, in Kenya." },
        { term: "on", meaning: "On a surface or line: on the table, on the bus, on page 5, on the coast." },
        { term: "at", meaning: "A point or place of activity: at the door, at school, at home." },
      ],
      points: ["in a car, on a bus.", "arrive in a city; arrive at a building. Never arrive to."],
      mistakes: ["on the kitchen", "in the bus", "in home", "arrived to"],
      tip: "in a box, on a table, at a point.",
    },
    choose: [
      { name: "bus", question: "I left my umbrella ___ the bus.", right: ["on", "Yes. Buses, trains, planes: *on*."], wrong: [["in", "*in* is for cars and taxis."], ["at", "Not a point here."], ["to", "Wrong."]] },
      { name: "arrive", question: "Our plane arrived ___ Singapore at midnight.", right: ["in", "Yes. *arrive in* a city."], wrong: [["at", "*arrive at* is for buildings or points."], ["to", "Never *arrive to*."], ["on", "Wrong."]] },
    ],
    message: {
      prompt: "Here's a holiday message. Tap every sentence with a **place preposition** mistake. There are 4.",
      segments: [
        err(1, "We arrived to Cape Town on Tuesday.", "Mistake: **arrived in** Cape Town (a city).", true),
        ok("Our hotel is on the coast, with a view of the sea.", "Correct: *on the coast* (a line)."),
        err(2, "There's a huge painting of a whale in the wall of our room.", "Mistake: a surface: **on the wall**."),
        err(3, "Yesterday we went on a boat trip, and I sat in the deck all day.", "Mistake: a surface: **on the deck**.", true),
        ok("Today we're staying at the hotel because it's raining.", "Correct: *at* a place."),
        err(4, "I can't wait to be in home again, though!", "Mistake: fixed phrase: **at home**."),
      ],
      ideas: ["arrived to → arrived in", "in the wall → on", "in the deck → on", "in home → at home"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *The keys are in the table.*", answers: ["The keys are on the table."], why: "A surface: *on*." },
      { name: "fix2", question: "Correct the sentence and type it: *We arrived to the station late.*", answers: ["We arrived at the station late."], why: "A building or point: *arrive at*." },
    ],
    teach: {
      prompt: "Teach it: how do you choose in, on or at for place?",
      model: "Use in for inside a space or area, like in the box, in a car or in Nairobi. Use on for a surface or a line, like on the table, on the wall or on the coast, and for buses, trains and planes. Use at for a point or a place where something happens, like at the door or at school, and in phrases like at home. Arrive in a city, but arrive at a building, never arrive to.",
    },
    exam: {
      sort: { question: "in, on or at?", columns: ["in", "on", "at"], rows: [["___ a taxi", 0], ["___ the floor", 1], ["___ the bus stop", 2], ["___ Brazil", 0]], why: "Inside: in. Surface: on. Point: at." },
      tap: { question: "Tap the wrong word.", text: "My dad is still [in] work.", why: "*at work*." },
      fix: { question: "Correct the sentence and type it: *The answer is at page 12.*", answers: ["The answer is on page 12."], why: "Pages: *on*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "in-on-at-place.p-box",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The cat is ___ the box.",
      "options": [
        {
          "text": "at",
          "feedback": "Not a point here."
        },
        {
          "text": "in",
          "correct": true,
          "feedback": "Yes. Inside."
        },
        {
          "text": "to",
          "feedback": "Wrong."
        },
        {
          "text": "on",
          "feedback": "That's on top."
        }
      ]
    },
    {
      "id": "in-on-at-place.p-wall",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "There's a clock ___ the wall.",
      "options": [
        {
          "text": "in",
          "feedback": "Not inside the wall."
        },
        {
          "text": "at",
          "feedback": "Not a point."
        },
        {
          "text": "to",
          "feedback": "Wrong."
        },
        {
          "text": "on",
          "correct": true,
          "feedback": "Yes. A surface."
        }
      ]
    },
    {
      "id": "in-on-at-place.p-door",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Someone is ___ the door.",
      "options": [
        {
          "text": "at",
          "correct": true,
          "feedback": "Yes. A point."
        },
        {
          "text": "to",
          "feedback": "Wrong."
        },
        {
          "text": "on",
          "feedback": "Not on top."
        },
        {
          "text": "in",
          "feedback": "Not inside."
        }
      ]
    },
    {
      "id": "in-on-at-place.p-train",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "I read a book ___ the train.",
      "options": [
        {
          "text": "by",
          "feedback": "*by train* is how you travel, not where you sit."
        },
        {
          "text": "in",
          "feedback": "*in* is for cars and taxis."
        },
        {
          "text": "at",
          "feedback": "Wrong."
        },
        {
          "text": "on",
          "correct": true,
          "feedback": "Yes. Trains, buses, planes."
        }
      ]
    },
    {
      "id": "in-on-at-place.p-arrive",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "We arrived ___ the airport early.",
      "options": [
        {
          "text": "at",
          "correct": true,
          "feedback": "Yes. A building or point."
        },
        {
          "text": "on",
          "feedback": "Wrong."
        },
        {
          "text": "in",
          "feedback": "*arrive in* a city or country."
        },
        {
          "text": "to",
          "feedback": "Never *arrive to*."
        }
      ]
    },
    {
      "id": "in-on-at-place.p-home",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "She's at home with her family.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "She's at the home with her family.",
          "feedback": "*at home* (no article)."
        },
        {
          "text": "She's in home with her family.",
          "feedback": "*at home*."
        },
        {
          "text": "She's on home with her family.",
          "feedback": "*at home*."
        }
      ]
    },
    {
      "id": "in-on-at-place.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "The milk is [on] the fridge.",
      "explanation": "*in the fridge*.",
      "form": "tap"
    },
    {
      "id": "in-on-at-place.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "Your book is [in] the table.",
      "explanation": "*on the table*.",
      "form": "tap"
    },
    {
      "id": "in-on-at-place.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "We arrived [to] Lagos at night.",
      "explanation": "*arrived in*.",
      "form": "tap"
    },
    {
      "id": "in-on-at-place.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "I left my bag [in] the bus.",
      "explanation": "*on the bus*.",
      "form": "tap"
    },
    {
      "id": "in-on-at-place.p-tap-d1",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two wrong words.",
      "text": "He's [in] work, and his son is [on] school.",
      "explanation": "*at work*; *at school*.",
      "form": "tap"
    },
    {
      "id": "in-on-at-place.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "Look at the picture [in] page 20.",
      "explanation": "*on page 20*.",
      "form": "tap"
    },
    {
      "id": "in-on-at-place.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "in, on or at?",
      "columns": [
        "in",
        "on",
        "at"
      ],
      "rows": [
        {
          "label": "___ the kitchen",
          "answer": [
            0
          ]
        },
        {
          "label": "___ the roof",
          "answer": [
            1
          ]
        },
        {
          "label": "___ the station",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Inside: in; surface: on; point: at.",
      "form": "table"
    },
    {
      "id": "in-on-at-place.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "in, on or at?",
      "columns": [
        "in",
        "on",
        "at"
      ],
      "rows": [
        {
          "label": "___ a car",
          "answer": [
            0
          ]
        },
        {
          "label": "___ a plane",
          "answer": [
            1
          ]
        },
        {
          "label": "___ a party",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Car: in; plane: on; event: at.",
      "form": "table"
    },
    {
      "id": "in-on-at-place.p-sort-d",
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
          "label": "We live on the coast.",
          "answer": [
            0
          ]
        },
        {
          "label": "They arrived to the hotel.",
          "answer": [
            1
          ]
        },
        {
          "label": "I'm at university.",
          "answer": [
            0
          ]
        },
        {
          "label": "The photo is in the wall.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "*arrived at*; *on the wall*.",
      "form": "table"
    },
    {
      "id": "in-on-at-place.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *The keys are in the floor.*",
      "fields": [
        {
          "answers": [
            "The keys are on the floor."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*on the floor*.",
      "form": "fix"
    },
    {
      "id": "in-on-at-place.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *I'm in home now.*",
      "fields": [
        {
          "answers": [
            "I'm at home now."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*at home*.",
      "form": "fix"
    },
    {
      "id": "in-on-at-place.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *She arrived to Paris yesterday.*",
      "fields": [
        {
          "answers": [
            "She arrived in Paris yesterday."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*arrived in* a city.",
      "form": "fix"
    },
    {
      "id": "in-on-at-place.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *There were no seats in the bus.*",
      "fields": [
        {
          "answers": [
            "There were no seats on the bus."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*on the bus*.",
      "form": "fix"
    },
    {
      "id": "in-on-at-place.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *We met at the bus and talked in the bus stop.*",
      "fields": [
        {
          "answers": [
            "We met on the bus and talked at the bus stop."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*on the bus*; *at the bus stop*.",
      "form": "fix"
    },
    {
      "id": "in-on-at-place.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *The answer is at page 7 in the bottom.*",
      "fields": [
        {
          "answers": [
            "The answer is on page 7 at the bottom."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*on page 7*; *at the bottom*.",
      "form": "fix"
    },
    {
      "id": "in-on-at-place.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain *in*, *on* and *at* for place, with an example of two of them. [2]",
      "modelAnswer": "In is for inside a space, e.g. in the box.\nOn is for a surface, e.g. on the table; at is for a point, e.g. at the door.",
      "form": "short"
    },
    {
      "id": "in-on-at-place.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why do we say *in a car* but *on a bus*? [2]",
      "modelAnswer": "We use in for small vehicles that you sit inside, like cars and taxis.\nWe use on for buses, trains and planes.",
      "form": "short"
    },
    {
      "id": "in-on-at-place.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain *arrive in* and *arrive at*, and why *arrive to* is wrong. [3]",
      "modelAnswer": "Arrive in is used for cities and countries, e.g. arrive in Tokyo.\nArrive at is used for buildings and points, e.g. arrive at the station.\nArrive is never followed by to in English.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

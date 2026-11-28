import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, notes then a workshop (docs/english.md). Commas that matter (and capital letters).

export const commas: Topic = {
  id: "commas",
  ...usageLesson("commas", {
    title: "Commas that matter, and capital letters",
    summary: "The comma rules that change meaning or readability: lists, after an opening phrase, around extra information, and before the name of the person you're addressing; plus the capital letters people most often miss (I, names, days, languages, the start of a sentence).",
    notes: [
      {
        heading: "Four comma jobs",
        text: "1. **Lists**: We need rice, dal, onions and tomatoes. ✓\n2. **After an opening phrase**: After lunch, we'll start. / If it rains, we'll stay in. ✓\n3. **Around extra information** that could be removed: My manager, who is very kind, approved it. ✓\n4. **Before or after a name** when you speak to someone: Thanks, Priya. / Ravi, can you help? ✓",
      },
      {
        heading: "A comma can change the meaning",
        text: "- *Let's eat, Grandma!* (talking to Grandma) vs *Let's eat Grandma!*\n- *My brother, who lives in Delhi, is a doctor.* (I have one brother) vs *My brother who lives in Delhi is a doctor.* (I have more than one; this one lives in Delhi)",
      },
      {
        heading: "Capital letters",
        text: "- **I** is always capital: *Yesterday I…* (✗ *i*)\n- The **start of every sentence**.\n- **Names** of people, places, companies: **Priya**, **Mumbai**, **Infosys**.\n- **Days, months, festivals**: **Monday**, **June**, **Diwali** (not seasons: *summer*).\n- **Languages and nationalities**: **English**, **Tamil**, **Indian**.",
      },
      {
        heading: "Fix it",
        tone: "example",
        text: "*thanks priya i will send the file on monday after lunch we can discuss it.*\n→ **Thanks, Priya. I will send the file on Monday. After lunch, we can discuss it.**",
      },
      { heading: "Common mistakes", tone: "mistake", text: "- *i will come* → **I will come**\n- *on monday in june* → **on Monday in June**\n- *Thanks Priya for your help* → **Thanks, Priya, for your help**\n(In email greetings, both *Hi Priya,* and *Hi, Priya,* are accepted.)\n- *If it rains we will stay in* → **If it rains, we will stay in** (clearer)" },
    ],
    sheet: {
      definitions: [{ term: "Comma jobs", meaning: "Lists · after an opening phrase · around extra information · before or after a name you address." }],
      points: ["Capitals: I, sentence starts, names, days, months, languages.", "Seasons take no capital."],
      mistakes: ["i will", "monday / june / english in lower case", "Thanks Priya for… (no commas)"],
      tip: "Read it aloud: a pause often marks a comma.",
    },
    choose: [
      { name: "name", question: "Which sentence is punctuated correctly?", right: ["Thanks, Ravi, for your help.", "Yes. Commas around the name you're speaking to."], wrong: [["Thanks Ravi for your help.", "The name you address needs commas around it."], ["Thanks, Ravi for your help.", "A comma is needed after the name too."], ["Thanks, ravi, for your help.", "Names take a capital."]] },
      { name: "capitals", question: "Which is correct?", right: ["I'll see you on Friday in March.", "Yes."], wrong: [["i'll see you on friday in march.", "Capitals for I, days and months."], ["I'll see you on friday in March.", "*Friday* needs a capital."], ["I'll See You On Friday In March.", "Too many capitals."]] },
    ],
    message: {
      prompt: "A short message. Tap every sentence with a **comma or capital-letter** mistake. There are 4.",
      segments: [
        err(1, "Thanks Anita for the quick update.", "Mistake: commas around the name you address: **Thanks, Anita, for the quick update.**", true),
        err(2, "i'll bring the samples on tuesday.", "Mistake: **I'll** … **Tuesday**."),
        ok("After the meeting, we can visit the factory.", "Correct: comma after the opening phrase."),
        err(3, "We need boxes tape labels and a marker.", "Mistake: list commas: **boxes, tape, labels and a marker**.", true),
        err(4, "Our supplier who is in pune can deliver by june.", "Mistakes: **Pune**, **June**; and commas around the extra information: *Our supplier, who is in Pune, can deliver by June.*"),
        ok("See you soon, Anita.", "Correct."),
      ],
      ideas: ["Thanks Anita for → Thanks, Anita, for", "i … tuesday → I … Tuesday", "boxes tape labels → list commas", "pune / june → Pune / June (and commas)"],
    },
    fixes: [
      { name: "fix1", question: "Add the capital letters and type it: *i speak hindi and english.*", answers: ["I speak Hindi and English."], why: "I, languages." },
      { name: "fix2", question: "Add the commas and type it: *If you need help call me.*", answers: ["If you need help, call me."], why: "Comma after the opening *if* phrase." },
    ],
    teach: {
      prompt: "Teach it: when do you need commas and capital letters?",
      model: "Use commas in lists, after an opening phrase like 'after lunch' or 'if it rains', around extra information that could be removed, and before or after the name of the person you're addressing, as in 'Thanks, Priya'. A comma can change the meaning, so read it aloud. Use capital letters for I, the start of every sentence, names of people and places, days, months, festivals, and languages and nationalities, but not seasons.",
    },
    exam: {
      sort: { question: "Capital letter or not?", columns: ["Capital", "No capital"], rows: [["monday", 0], ["summer", 1], ["tamil", 0], ["morning", 1]], why: "Days and languages: capitals; seasons and times of day: none." },
      tap: { question: "Tap the word that needs a capital letter.", text: "My sister and [i] went to the market.", why: "*I* is always capital." },
      fix: { question: "Add the commas and type it: *Thanks Rahul for your help.*", answers: ["Thanks, Rahul, for your help."], why: "Commas around the name you address." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "commas.p-list",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "We need milk, eggs, bread and rice.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "We need milk eggs bread and rice.",
          "feedback": "List commas needed."
        },
        {
          "text": "We need milk, eggs, bread, and, rice.",
          "feedback": "Too many."
        },
        {
          "text": "We need, milk, eggs, bread and rice.",
          "feedback": "No comma after *need*."
        }
      ]
    },
    {
      "id": "commas.p-intro",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is clearest?",
      "options": [
        {
          "text": "After lunch we'll start, the meeting.",
          "feedback": "Wrong place."
        },
        {
          "text": "After lunch, we'll start the meeting.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "After lunch we'll, start the meeting.",
          "feedback": "Wrong place."
        },
        {
          "text": "After, lunch we'll start the meeting.",
          "feedback": "Wrong place."
        }
      ]
    },
    {
      "id": "commas.p-cap-i",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Yesterday i met Priya.",
          "feedback": "*I* is always capital."
        },
        {
          "text": "yesterday I met Priya.",
          "feedback": "Start with a capital."
        },
        {
          "text": "Yesterday I met Priya.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Yesterday I met priya.",
          "feedback": "Names need capitals."
        }
      ]
    },
    {
      "id": "commas.p-cap-day",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "See you on Friday in July.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "See You On Friday In July.",
          "feedback": "Too many capitals."
        },
        {
          "text": "See you on friday in july.",
          "feedback": "Days and months: capitals."
        },
        {
          "text": "See you on Friday in july.",
          "feedback": "*July*."
        }
      ]
    },
    {
      "id": "commas.p-extra",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "My boss, who is very patient explained it again.",
          "feedback": "Commas on both sides."
        },
        {
          "text": "My boss, who is very patient, explained it again.",
          "correct": true,
          "feedback": "Yes. Commas around extra information."
        },
        {
          "text": "My, boss who is very patient explained it again.",
          "feedback": "Wrong place."
        },
        {
          "text": "My boss who is very patient, explained it again.",
          "feedback": "Commas on both sides."
        }
      ]
    },
    {
      "id": "commas.p-name",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Thanks, Meera, for your help.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Thanks Meera, for your help.",
          "feedback": "Comma before the name too."
        },
        {
          "text": "Thanks Meera for your help.",
          "feedback": "Commas around the name."
        },
        {
          "text": "Thanks, Meera for your help.",
          "feedback": "Comma after the name too."
        }
      ]
    },
    {
      "id": "commas.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that needs a capital.",
      "text": "Yesterday [i] stayed at home.",
      "explanation": "*I*.",
      "form": "tap"
    },
    {
      "id": "commas.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that needs a capital.",
      "text": "We speak [english] at work.",
      "explanation": "*English*.",
      "form": "tap"
    },
    {
      "id": "commas.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that needs a capital.",
      "text": "The office is closed on [monday].",
      "explanation": "*Monday*.",
      "form": "tap"
    },
    {
      "id": "commas.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that needs a capital.",
      "text": "Happy [diwali] to you and your family!",
      "explanation": "*Diwali*.",
      "form": "tap"
    },
    {
      "id": "commas.p-tap-d1",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two words that need capitals.",
      "text": "My friend from [delhi] speaks [tamil].",
      "explanation": "*Delhi*, *Tamil*.",
      "form": "tap"
    },
    {
      "id": "commas.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that should NOT have a capital.",
      "text": "We go to the hills every [Summer].",
      "explanation": "Seasons: *summer*.",
      "form": "tap"
    },
    {
      "id": "commas.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Capital or not?",
      "columns": [
        "Capital",
        "No capital"
      ],
      "rows": [
        {
          "label": "june",
          "answer": [
            0
          ]
        },
        {
          "label": "winter",
          "answer": [
            1
          ]
        },
        {
          "label": "hindi",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Months and languages.",
      "form": "table"
    },
    {
      "id": "commas.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Comma needed or not?",
      "columns": [
        "Comma needed",
        "No comma"
      ],
      "rows": [
        {
          "label": "If it rains ___ we'll stay in.",
          "answer": [
            0
          ]
        },
        {
          "label": "We'll stay in ___ if it rains.",
          "answer": [
            1
          ]
        },
        {
          "label": "Thanks ___ Ravi.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "After an opening phrase; before a name.",
      "form": "table"
    },
    {
      "id": "commas.p-sort-d",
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
          "label": "My sister, who lives in Pune, is a nurse.",
          "answer": [
            0
          ]
        },
        {
          "label": "I like apples oranges and grapes.",
          "answer": [
            1
          ]
        },
        {
          "label": "After the call, I'll email you.",
          "answer": [
            0
          ]
        },
        {
          "label": "i will see you on tuesday.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Commas and capitals.",
      "form": "table"
    },
    {
      "id": "commas.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Add capitals and type it: *i live in chennai.*",
      "fields": [
        {
          "answers": [
            "I live in Chennai."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*I*, *Chennai*.",
      "form": "fix"
    },
    {
      "id": "commas.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Add commas and type it: *I bought pens pencils and paper.*",
      "fields": [
        {
          "answers": [
            "I bought pens, pencils and paper."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "List commas.",
      "form": "fix"
    },
    {
      "id": "commas.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Add the comma and type it: *If you're free call me.*",
      "fields": [
        {
          "answers": [
            "If you're free, call me."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "After the *if* phrase.",
      "form": "fix"
    },
    {
      "id": "commas.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Add capitals and type it: *we meet every monday in march.*",
      "fields": [
        {
          "answers": [
            "We meet every Monday in March."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Capitals.",
      "form": "fix"
    },
    {
      "id": "commas.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Add commas and type it: *My brother who works at Infosys is visiting.* (I have only one brother)",
      "fields": [
        {
          "answers": [
            "My brother, who works at Infosys, is visiting."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Extra information.",
      "form": "fix"
    },
    {
      "id": "commas.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Add commas and type it: *Thank you Dr Rao for your advice.*",
      "fields": [
        {
          "answers": [
            "Thank you, Dr Rao, for your advice."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Commas around the name.",
      "form": "fix"
    },
    {
      "id": "commas.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two words that always need a capital letter. [2]",
      "modelAnswer": "I, when it means me.\nDays such as Monday, or names, months and languages.",
      "form": "short"
    },
    {
      "id": "commas.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two jobs commas do, with an example of each. [2]",
      "modelAnswer": "Separate items in a list, e.g. rice, dal and curd.\nFollow an opening phrase, e.g. After lunch, we'll start.",
      "form": "short"
    },
    {
      "id": "commas.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain how commas change the meaning of *My brother who lives in Delhi is a doctor*. [3]",
      "modelAnswer": "Without commas, who lives in Delhi tells us which brother, so I have more than one.\nWith commas, it is extra information, so I have only one brother.\nSo commas show whether the information is essential or extra.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

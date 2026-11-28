import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 2 (Numbers aloud). Dates: writing, saying, ordinals, on/in.

export const dates: Topic = {
  id: "dates",
  ...usageLesson("dates", {
    title: "Dates: the fifteenth of August, on Monday, in 2026",
    summary: "Writing dates without confusion (15 August 2026, not 15/08 to someone in the US, where 08/15 is month first), saying them (the fifteenth of August / August the fifteenth), ordinal numbers (first, second, third, twenty-first, not twenty-oneth), and on/in with days, dates, months and years.",
    workshop: "Listen and choose the date you hear, practise saying dates, then fix sentences.",
    notes: [
      {
        heading: "Writing dates clearly",
        text: "India and the UK write day, month, year: **15/08/2026**. The US writes month first: **08/15/2026**. So 05/06/2026 is 5 June in India but May 6 in the US.\nAt work, write the month as a word: **15 August 2026** or **15 Aug 2026**. Nobody can misread it.",
      },
      {
        heading: "Saying dates",
        text: "Say the day as an **ordinal** (first, second, third…):\n- 15 August → **the fifteenth of August** or **August the fifteenth** (British)\n- Americans often say **August fifteenth**\n- On Friday 12 September → **on Friday the twelfth of September**",
      },
      {
        heading: "Ordinal numbers",
        tone: "tip",
        text: "- 1st **first**, 2nd **second**, 3rd **third**, 4th **fourth**, 5th **fifth**, 8th **eighth**, 9th **ninth**, 12th **twelfth**\n- 11th, 12th, 13th end in **-th** (eleventh, twelfth, thirteenth)\n- 21st **twenty-first**, 22nd **twenty-second**, 23rd **twenty-third**, 31st **thirty-first** (*twenty-oneth* ✗)",
      },
      {
        heading: "on or in?",
        text: "- **on** + a day or date: on Monday, on 3 June, on my birthday\n- **in** + a month, year, season or decade: in June, in 2026, in winter, in the 1990s\n- Years: 1947 **nineteen forty-seven**; 2026 **twenty twenty-six**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *in 3 June* → **on 3 June**\n- *on 2019* → **in 2019**\n- *the twenty-oneth of May* → **the twenty-first of May**\n- *Deadline: 04/05* to a US client → **Deadline: 4 May**",
      },
    ],
    sheet: {
      definitions: [{ term: "Ordinal", meaning: "first, second, third, fourth… used for dates: the twenty-first of June." }],
      points: ["Write the month as a word at work: 15 Aug 2026.", "on + day/date; in + month/year.", "21st = twenty-first, 22nd = twenty-second."],
      mistakes: ["in 3 June", "on 2019", "twenty-oneth"],
      tip: "Writing to someone abroad? Never use only numbers for a date.",
    },
    choose: [
      { name: "date", question: "Listen. Which date do you hear?", say: "the twenty-second of March", right: ["22 March", "Yes."], wrong: [["20 March", "That's the twentieth."], ["2 March", "That's the second."], ["22 May", "Listen for the month: March."]] },
      { name: "year", question: "Listen. Which year do you hear?", say: "twenty twenty-six", right: ["2026", "Yes."], wrong: [["2006", "That's two thousand and six."], ["2062", "That's twenty sixty-two."], ["2016", "That's twenty sixteen."]] },
      { name: "clear", question: "Which deadline is clearest for a client in the USA?", right: ["5 June 2026", "Yes: the month is a word."], wrong: [["05/06/2026", "In the US this reads as May 6."], ["6/5/26", "Ambiguous."], ["5.6.26", "Ambiguous."]] },
    ],
    speak: {
      prompt: "Listen to each line, then say it. Say the date the way it's written under the line.",
      lines: [
        "My birthday is on 3 May. || My birthday is on the third of May.",
        "The course starts on 21 June. || The course starts on the twenty-first of June.",
        "India became independent in 1947. || India became independent in nineteen forty-seven.",
        "The meeting is on Friday 12 September. || The meeting is on Friday the twelfth of September.",
        "We moved here in 2026. || We moved here in twenty twenty-six.",
      ],
    },
    message: {
      prompt: "An email about a workshop. Tap every sentence with a **date mistake or a date that could be misread**. There are 4.",
      segments: [
        ok("Hi everyone,", "Correct.", true),
        err(1, "Our next workshop is in 21 March.", "Mistake: **on 21 March**."),
        err(2, "It runs every Saturday on March and April.", "Mistake: **in March and April**."),
        ok("Sessions start at 10 am.", "Correct."),
        err(3, "Please register before 05/04/2026.", "Could be misread abroad: **before 5 April 2026**.", true),
        err(4, "We first ran it on 2019.", "Mistake: **in 2019**."),
      ],
      ideas: ["in 21 March → on", "on March and April → in", "05/04/2026 → 5 April 2026", "on 2019 → in"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *The exam is in 3 June.*", answers: ["The exam is on 3 June.", "The exam is on the 3rd of June.", "The exam is on June 3."], why: "*on* + a date." },
      { name: "fix2", question: "Correct the sentence and type it: *We moved to Kochi on 2019.*", answers: ["We moved to Kochi in 2019."], why: "*in* + a year." },
    ],
    teach: {
      prompt: "Teach it: how do you write and say dates clearly?",
      model: "In India and the UK we write the day first, 15/08/2026, but in the US the month comes first, so at work it's safest to write the month as a word: 15 August 2026. Say the day as an ordinal: the fifteenth of August, or August the fifteenth. Remember first, second, third, and twenty-first, not twenty-oneth. Use on with days and dates, on 3 June, and in with months and years, in June, in 2026.",
    },
    exam: {
      sort: { question: "on or in?", columns: ["on", "in"], rows: [["___ Monday", 0], ["___ July", 1], ["___ 2026", 1], ["___ 4 July", 0]], why: "on + day/date; in + month/year." },
      tap: { question: "Tap the wrong word.", text: "Her birthday is on the [twenty-oneth] of May.", why: "*twenty-first*." },
      fix: { question: "Type the ordinal *22nd* in words.", answers: ["twenty-second", "twenty second"], why: "22nd = twenty-second.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "dates.p-date",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Listen. Which date do you hear?",
      "options": [
        {
          "text": "31 July",
          "correct": true,
          "feedback": "Yes: the thirty-first of July."
        },
        {
          "text": "13 July",
          "feedback": "That's the thirteenth."
        },
        {
          "text": "30 July",
          "feedback": "That's the thirtieth."
        },
        {
          "text": "31 June",
          "feedback": "June has 30 days, and you heard July."
        }
      ],
      "say": "the thirty-first of July"
    },
    {
      "id": "dates.p-year",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Listen. Which year do you hear?",
      "options": [
        {
          "text": "1974",
          "feedback": "That's nineteen seventy-four."
        },
        {
          "text": "1917",
          "feedback": "That's nineteen seventeen."
        },
        {
          "text": "1940",
          "feedback": "That's nineteen forty."
        },
        {
          "text": "1947",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "say": "nineteen forty-seven"
    },
    {
      "id": "dates.p-on",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The meeting is ___ 14 March.",
      "options": [
        {
          "text": "on",
          "correct": true,
          "feedback": "Yes: on + a date."
        },
        {
          "text": "at",
          "feedback": "*at* is for times."
        },
        {
          "text": "in",
          "feedback": "*in* is for months and years."
        },
        {
          "text": "by on",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "dates.p-in",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "She was born ___ 2001.",
      "options": [
        {
          "text": "at",
          "feedback": "*at* is for times."
        },
        {
          "text": "in",
          "correct": true,
          "feedback": "Yes: in + a year."
        },
        {
          "text": "on",
          "feedback": "*on* is for days and dates."
        },
        {
          "text": "the",
          "feedback": "Needs a preposition."
        }
      ]
    },
    {
      "id": "dates.p-clear",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Clearest deadline for a client in the US:",
      "options": [
        {
          "text": "10 March 2026",
          "correct": true,
          "feedback": "Yes: the month is a word."
        },
        {
          "text": "3/10/26",
          "feedback": "Ambiguous."
        },
        {
          "text": "10/03/2026",
          "feedback": "In the US this reads as October 3."
        },
        {
          "text": "10.3.26",
          "feedback": "Ambiguous."
        }
      ]
    },
    {
      "id": "dates.p-ord",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Listen. Which date do you hear?",
      "options": [
        {
          "text": "20 October",
          "feedback": "That's the twentieth."
        },
        {
          "text": "2 November",
          "feedback": "Listen for the month."
        },
        {
          "text": "22 October",
          "feedback": "That's the twenty-second."
        },
        {
          "text": "2 October",
          "correct": true,
          "feedback": "Yes: the second of October."
        }
      ],
      "say": "the second of October"
    },
    {
      "id": "dates.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "The party is [in] 5 June.",
      "explanation": "*on 5 June*.",
      "form": "tap"
    },
    {
      "id": "dates.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "We met [on] 2015.",
      "explanation": "*in 2015*.",
      "form": "tap"
    },
    {
      "id": "dates.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "Today is the [twenty-oneth] of May.",
      "explanation": "*twenty-first*.",
      "form": "tap"
    },
    {
      "id": "dates.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "Her birthday is on the [twelveth] of April.",
      "explanation": "*twelfth*.",
      "form": "tap"
    },
    {
      "id": "dates.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the date a US client could misread.",
      "text": "The deadline is [04/06/2026], so please plan ahead.",
      "explanation": "Write *4 June 2026*.",
      "form": "tap"
    },
    {
      "id": "dates.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "The shop is closed [in] Sundays.",
      "explanation": "*on Sundays*.",
      "form": "tap"
    },
    {
      "id": "dates.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "on or in?",
      "columns": [
        "on",
        "in"
      ],
      "rows": [
        {
          "label": "___ Friday",
          "answer": [
            0
          ]
        },
        {
          "label": "___ May",
          "answer": [
            1
          ]
        },
        {
          "label": "___ 2030",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "on + day; in + month/year.",
      "form": "table"
    },
    {
      "id": "dates.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Correct ordinal or wrong?",
      "columns": [
        "Correct",
        "Wrong"
      ],
      "rows": [
        {
          "label": "twenty-first",
          "answer": [
            0
          ]
        },
        {
          "label": "twenty-oneth",
          "answer": [
            1
          ]
        },
        {
          "label": "twelfth",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "first, second, third; twelfth.",
      "form": "table"
    },
    {
      "id": "dates.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Clear to everyone or could be misread?",
      "columns": [
        "Clear",
        "Could be misread"
      ],
      "rows": [
        {
          "label": "3 August 2026",
          "answer": [
            0
          ]
        },
        {
          "label": "03/08/2026",
          "answer": [
            1
          ]
        },
        {
          "label": "Aug 3, 2026",
          "answer": [
            0
          ]
        },
        {
          "label": "3/8/26",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Write the month as a word.",
      "form": "table"
    },
    {
      "id": "dates.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *I start work in 1 July.*",
      "fields": [
        {
          "answers": [
            "I start work on 1 July.",
            "I start work on the 1st of July.",
            "I start work on July 1."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*on* + a date.",
      "form": "fix"
    },
    {
      "id": "dates.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *He was born on 1999.*",
      "fields": [
        {
          "answers": [
            "He was born in 1999."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*in* + a year.",
      "form": "fix"
    },
    {
      "id": "dates.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the ordinal *3rd* in words.",
      "fields": [
        {
          "answers": [
            "third"
          ],
          "format": "text"
        }
      ],
      "explanation": "3rd = third.",
      "form": "fix"
    },
    {
      "id": "dates.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the ordinal *12th* in words.",
      "fields": [
        {
          "answers": [
            "twelfth"
          ],
          "format": "text"
        }
      ],
      "explanation": "12th = twelfth.",
      "form": "fix"
    },
    {
      "id": "dates.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Rewrite the date so no one can misread it and type the sentence: *The deadline is 05/06/2026.* (5 June)",
      "fields": [
        {
          "answers": [
            "The deadline is 5 June 2026.",
            "The deadline is 5 Jun 2026.",
            "The deadline is June 5, 2026.",
            "The deadline is the 5th of June 2026."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Month as a word.",
      "form": "fix"
    },
    {
      "id": "dates.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type the sentence with the date in words: *We met on 21 March.*",
      "fields": [
        {
          "answers": [
            "We met on the twenty-first of March.",
            "We met on March the twenty-first.",
            "We met on March twenty-first."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*the twenty-first of March*.",
      "form": "fix"
    },
    {
      "id": "dates.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "When do we use *on* and when *in* with dates? [2]",
      "modelAnswer": "On with days and dates, e.g. on Monday, on 3 June.\nIn with months and years, e.g. in June, in 2026.",
      "form": "short"
    },
    {
      "id": "dates.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why can 05/06/2026 cause problems? [2]",
      "modelAnswer": "India and the UK read it as 5 June, but the US reads it as May 6.\nWriting the month as a word avoids confusion.",
      "form": "short"
    },
    {
      "id": "dates.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "How do you say 21/06/2026 aloud? Explain each part. [3]",
      "modelAnswer": "The day is an ordinal: the twenty-first.\nThen of and the month: of June.\nThe year is twenty twenty-six.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

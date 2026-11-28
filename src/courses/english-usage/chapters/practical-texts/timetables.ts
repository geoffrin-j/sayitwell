import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 11 (Reading for real life). Reading timetables and schedules, including the small print.

export const timetables: Topic = {
  id: "timetables",
  ...usageLesson("timetables", {
    title: "Timetables: when does the next bus leave?",
    summary: "Reading timetables and schedules: finding your stop and your time, the 24-hour clock (17:45 = 5:45 pm), frequency (every 15 minutes, hourly), the small print that changes everything (except Sundays, on public holidays, does not stop at, last bus), and dep. / arr. for departure and arrival, with a sample bus timetable to read.",
    workshop: "Read the sample timetable, then answer the questions. It stays one tap away at the top.",
    notes: [
      {
        heading: "Find your row, then your time",
        text: "1. Find **your stop** or **your route**.\n2. Find the **first time after now**.\n3. Read the **small print** (notes at the bottom, symbols like * or †) before you leave home.\n- **dep.** = departs (leaves); **arr.** = arrives\n- **every 15 minutes** / **hourly** = how often\n- **first bus** / **last bus** = the earliest and latest",
      },
      {
        heading: "The 24-hour clock",
        text: "Timetables often use the 24-hour clock. After 12:00, subtract 12 to get pm:\n- **09:15** = 9:15 am · **13:30** = 1:30 pm · **17:45** = 5:45 pm · **22:10** = 10:10 pm\n- **00:00** = midnight; **12:00** = noon (see Unit 2 for saying times)",
      },
      {
        heading: "The small print",
        tone: "tip",
        text: "- **except Sundays** = not on Sundays\n- **on public holidays, the Sunday timetable applies** = holidays work like Sundays\n- **does not stop at** … = it skips that stop\n- **subject to change** = the times may change\nMost missed buses come from skipping the small print.",
      },
    ],
    sheet: {
      definitions: [
        { term: "dep. / arr.", meaning: "Departs (leaves) / arrives." },
        { term: "hourly", meaning: "Once every hour." },
        { term: "except Sundays", meaning: "Not on Sundays." },
        { term: "17:45", meaning: "5:45 pm (subtract 12)." },
      ],
      points: ["Your row, then the first time after now.", "Subtract 12 after noon.", "Read the small print."],
      mistakes: ["reading 17:45 as 7:45", "missing except Sundays", "missing does not stop at"],
      tip: "Check the notes at the bottom before you leave.",
    },
    read: {
      label: "Sample timetable",
      title: "Route 21: Aluva to Vyttila, City Feeder Bus",
      intro: "Read this sample bus timetable. Find the times, how often the bus runs, and the small print.",
      text: "Monday to Saturday: first bus dep. Aluva 06:00. Then every 15 minutes until 21:00. Last bus dep. Aluva 21:30.\n\nSundays: first bus dep. Aluva 07:00. Then every 30 minutes until 20:00. No later buses.\n\nJourney time Aluva to Vyttila: about 55 minutes.\n\n* The 06:00 and 21:30 buses do not stop at Edappally.\n\nOn public holidays, the Sunday timetable applies.\n\nTimes are subject to change during road works.",
    },
    choose: [
      { name: "last", question: "What time is the last bus from Aluva on a Wednesday?", right: ["21:30 (9:30 pm)", "Yes."], wrong: [["21:00 (9:00 pm)", "The 15-minute buses run until 21:00; the last is 21:30."], ["20:00 (8:00 pm)", "That's Sunday."], ["06:00", "That's the first bus."]] },
      { name: "sunday", question: "How often do the buses run on Sundays?", right: ["every 30 minutes", "Yes."], wrong: [["every 15 minutes", "That's Monday to Saturday."], ["hourly", "No."], ["they don't run", "They do, from 07:00."]] },
      { name: "edappally", question: "You need to get off at Edappally. Which bus should you NOT take?", right: ["the 21:30 from Aluva", "Yes: it doesn't stop at Edappally."], wrong: [["the 08:15 from Aluva", "That one stops."], ["the 12:00 from Aluva", "That one stops."], ["any Sunday bus", "The note is only about 06:00 and 21:30."]] },
    ],
    teach: {
      prompt: "Teach it: how do you read a timetable without missing your bus?",
      model: "Find your stop or route, then the first time after now. Know the words: dep. means departs and arr. means arrives, every 15 minutes or hourly tells you how often, and first and last bus are the earliest and latest. With the 24-hour clock, subtract 12 after noon, so 17:45 is 5:45 pm. Always read the small print: except Sundays, does not stop at, the Sunday timetable on public holidays, and subject to change.",
    },
    exam: {
      sort: { question: "Change to the 12-hour clock.", columns: ["am", "pm"], rows: [["09:15", 0], ["13:30", 1], ["06:00", 0], ["21:30", 1]], why: "After 12:00 it's pm." },
      tap: { question: "Tap the words that tell you the bus skips a stop.", text: "The 07:10 bus [does not stop at] Kalamassery.", why: "*does not stop at* = skips." },
      fix: { question: "Write 17:45 in the 12-hour clock and type it.", answers: ["5:45 pm", "5:45pm", "5.45 pm", "5.45pm", "5:45 p.m."], why: "17 − 12 = 5: 5:45 pm.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "timetables.p-dep",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*dep. 07:45* means the bus:",
      "options": [
        {
          "text": "leaves at 7:45 pm",
          "feedback": "07:45 is am."
        },
        {
          "text": "arrives at 7:45 am",
          "feedback": "That's *arr.*"
        },
        {
          "text": "leaves at 7:45 am",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "is 45 minutes late",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "timetables.p-pm",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*18:20* is:",
      "options": [
        {
          "text": "6:20 am",
          "feedback": "No: after noon."
        },
        {
          "text": "8:20 pm",
          "feedback": "No."
        },
        {
          "text": "1:20 pm",
          "feedback": "No."
        },
        {
          "text": "6:20 pm",
          "correct": true,
          "feedback": "Yes: 18 − 12 = 6."
        }
      ]
    },
    {
      "id": "timetables.p-hourly",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*Buses run hourly* means:",
      "options": [
        {
          "text": "only in the morning",
          "feedback": "No."
        },
        {
          "text": "every 15 minutes",
          "feedback": "No."
        },
        {
          "text": "twice an hour",
          "feedback": "No."
        },
        {
          "text": "once every hour",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "timetables.p-except",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*Daily except Sundays* means:",
      "options": [
        {
          "text": "only on Sundays",
          "feedback": "Opposite."
        },
        {
          "text": "every day but not on Sundays",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "every day including Sundays",
          "feedback": "No."
        },
        {
          "text": "weekends only",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "timetables.p-holiday",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*On public holidays, the Sunday timetable applies.* It's a public holiday Monday. Which timetable?",
      "options": [
        {
          "text": "no buses",
          "feedback": "Not said."
        },
        {
          "text": "the Saturday timetable",
          "feedback": "No."
        },
        {
          "text": "the Sunday timetable",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "the Monday timetable",
          "feedback": "Holidays work like Sundays."
        }
      ]
    },
    {
      "id": "timetables.p-skip",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*The 22:00 bus does not stop at Edappally.* You need Edappally at night. What do you do?",
      "options": [
        {
          "text": "nothing",
          "feedback": "Plan another bus."
        },
        {
          "text": "take an earlier bus that stops there",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "wait for the 22:00",
          "feedback": "It skips it."
        },
        {
          "text": "take the 22:00",
          "feedback": "It skips Edappally."
        }
      ]
    },
    {
      "id": "timetables.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the departure time.",
      "text": "Kochi to Thrissur: dep. [08:10], arr. 10:05.",
      "explanation": "*dep.* = leaves.",
      "form": "tap"
    },
    {
      "id": "timetables.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap how often the bus runs.",
      "text": "Buses run [every 20 minutes] from 6 am.",
      "explanation": "Frequency.",
      "form": "tap"
    },
    {
      "id": "timetables.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the last bus.",
      "text": "First bus 05:30. Last bus [23:15].",
      "explanation": "The latest.",
      "form": "tap"
    },
    {
      "id": "timetables.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the words that tell you when it doesn't run.",
      "text": "Express service: daily [except Sundays].",
      "explanation": "Not on Sundays.",
      "form": "tap"
    },
    {
      "id": "timetables.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the stop the bus skips.",
      "text": "* This service does not stop at [Kalamassery].",
      "explanation": "Skipped stop.",
      "form": "tap"
    },
    {
      "id": "timetables.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the arrival time.",
      "text": "Train 16 344: dep. Ernakulam 14:20, arr. Kozhikode [19:05].",
      "explanation": "*arr.* = arrives.",
      "form": "tap"
    },
    {
      "id": "timetables.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "am or pm?",
      "columns": [
        "am",
        "pm"
      ],
      "rows": [
        {
          "label": "07:30",
          "answer": [
            0
          ]
        },
        {
          "label": "19:30",
          "answer": [
            1
          ]
        },
        {
          "label": "11:00",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "After 12:00 it's pm.",
      "form": "table"
    },
    {
      "id": "timetables.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "What does it mean?",
      "columns": [
        "leaves",
        "arrives",
        "how often"
      ],
      "rows": [
        {
          "label": "dep.",
          "answer": [
            0
          ]
        },
        {
          "label": "arr.",
          "answer": [
            1
          ]
        },
        {
          "label": "hourly",
          "answer": [
            2
          ]
        },
        {
          "label": "every 10 minutes",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Timetable words.",
      "form": "table"
    },
    {
      "id": "timetables.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Runs or doesn't run?",
      "columns": [
        "runs",
        "doesn't run"
      ],
      "rows": [
        {
          "label": "Monday (daily except Sundays)",
          "answer": [
            0
          ]
        },
        {
          "label": "Sunday (daily except Sundays)",
          "answer": [
            1
          ]
        },
        {
          "label": "Saturday (Mon–Sat)",
          "answer": [
            0
          ]
        },
        {
          "label": "public holiday (no Sunday service)",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Read the small print.",
      "form": "table"
    },
    {
      "id": "timetables.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Write 15:00 in the 12-hour clock and type it.",
      "fields": [
        {
          "answers": [
            "3 pm",
            "3pm",
            "3:00 pm",
            "3:00pm",
            "3 p.m."
          ],
          "format": "text"
        }
      ],
      "explanation": "15 − 12 = 3.",
      "form": "fix"
    },
    {
      "id": "timetables.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word timetables shorten to *dep.*",
      "fields": [
        {
          "answers": [
            "departs",
            "departure",
            "depart"
          ],
          "format": "text"
        }
      ],
      "explanation": "*departs*.",
      "form": "fix"
    },
    {
      "id": "timetables.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Write 21:45 in the 12-hour clock and type it.",
      "fields": [
        {
          "answers": [
            "9:45 pm",
            "9:45pm",
            "9.45 pm",
            "9.45pm"
          ],
          "format": "text"
        }
      ],
      "explanation": "21 − 12 = 9.",
      "form": "fix"
    },
    {
      "id": "timetables.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "*Buses every 30 minutes from 09:00.* What time is the third bus? Type it (24-hour).",
      "fields": [
        {
          "answers": [
            "10:00",
            "10.00",
            "1000"
          ],
          "format": "text"
        }
      ],
      "explanation": "09:00, 09:30, 10:00.",
      "form": "fix"
    },
    {
      "id": "timetables.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "*dep. 13:50, journey time 1 hour 25 minutes.* What time does it arrive? Type it (24-hour).",
      "fields": [
        {
          "answers": [
            "15:15",
            "15.15",
            "1515"
          ],
          "format": "text"
        }
      ],
      "explanation": "13:50 + 1:25 = 15:15.",
      "form": "fix"
    },
    {
      "id": "timetables.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Write 00:30 in the 12-hour clock and type it.",
      "fields": [
        {
          "answers": [
            "12:30 am",
            "12:30am",
            "12.30 am",
            "12.30am"
          ],
          "format": "text"
        }
      ],
      "explanation": "Just after midnight.",
      "form": "fix"
    },
    {
      "id": "timetables.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What do *dep.* and *arr.* mean? [2]",
      "modelAnswer": "Dep. means departs, when it leaves.\nArr. means arrives, when it gets there.",
      "form": "short"
    },
    {
      "id": "timetables.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How do you change 24-hour times after noon into the 12-hour clock? Give an example. [2]",
      "modelAnswer": "Subtract 12 and add pm.\nFor example, 17:45 becomes 5:45 pm.",
      "form": "short"
    },
    {
      "id": "timetables.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why should you read the small print on a timetable? Give two examples. [3]",
      "modelAnswer": "It can change whether your bus runs or stops for you.\nExcept Sundays means it doesn't run on Sundays.\nDoes not stop at means it skips that stop.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

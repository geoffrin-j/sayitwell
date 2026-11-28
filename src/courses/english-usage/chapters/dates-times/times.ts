import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 2 (Numbers aloud). Telling the time; am/pm; at/in/on/by; time zones.

export const times: Topic = {
  id: "times",
  ...usageLesson("times", {
    title: "Times: quarter past, half past, quarter to",
    summary: "Saying the time two ways (3:15 quarter past three / three fifteen; 3:45 quarter to four / three forty-five; 3:05 five past three / three oh five), o'clock only for exact hours, am/pm without 'in the morning' as well, at/in/by with times, and adding the time zone (3 pm IST) when people are in different countries.",
    workshop: "Listen and choose the time you hear, practise saying times, then fix sentences.",
    notes: [
      {
        heading: "Two ways to say the time",
        text: "|Time|Clock way|Digital way\n|3:00|three o'clock|three o'clock\n|3:05|five past three|three oh five\n|3:15|quarter past three|three fifteen\n|3:30|half past three|three thirty\n|3:45|quarter to four|three forty-five\n|3:50|ten to four|three fifty\nBoth are correct. The digital way is easy and common at work.",
      },
      {
        heading: "o'clock, am and pm",
        text: "- **o'clock** only for exact hours: three o'clock (*half past three o'clock* ✗)\n- **am** = after midnight, before noon; **pm** = after noon: 9 am, 6 pm\n- Don't add *in the morning* to am: *9 am in the morning* ✗ → **9 am** or **nine in the morning**\n- 12 pm is **noon** (midday); 12 am is **midnight** — say *noon* or *midnight* to avoid confusion",
      },
      {
        heading: "at, in, on and by",
        tone: "tip",
        text: "- **at** + a time: at 5 pm, at noon, at night\n- **in** + part of the day: in the morning, in the evening (*at morning* ✗)\n- **on** + a day + part: on Monday morning\n- **by** = not later than: Please send it **by** 4 pm",
      },
      {
        heading: "Time zones",
        text: "When people are in different countries, add the zone, or both times:\n- **3 pm IST** (Indian Standard Time)\n- **3 pm IST / 1:30 pm Dubai time**\n- 24-hour times (18:30) appear in timetables; in speech say **six thirty pm** or **half past six in the evening**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *6 pm in the evening* → **6 pm**\n- *at morning* → **in the morning**\n- *half past one o'clock* → **half past one**\n- *The call is at 3* to someone abroad → **at 3 pm IST**",
      },
    ],
    sheet: {
      definitions: [
        { term: "past / to", meaning: "Minutes after the hour: past (quarter past three, 3:15); before the next hour: to (quarter to four, 3:45)." },
        { term: "am / pm", meaning: "Before noon / after noon. Don't also say 'in the morning'." },
      ],
      points: ["o'clock only for exact hours.", "at 5 pm; in the morning; on Monday morning; by 4 pm.", "Add IST when people are abroad."],
      mistakes: ["6 pm in the evening", "at morning", "half past one o'clock"],
      tip: "Not sure? Use the digital way: three forty-five.",
    },
    choose: [
      { name: "to", question: "Listen. Which time do you hear?", say: "quarter to four", right: ["3:45", "Yes: fifteen minutes before four."], wrong: [["4:15", "That's quarter past four."], ["3:15", "That's quarter past three."], ["4:45", "That's quarter to five."]] },
      { name: "past", question: "Listen. Which time do you hear?", say: "ten past seven", right: ["7:10", "Yes."], wrong: [["6:50", "That's ten to seven."], ["7:50", "That's ten to eight."], ["10:07", "That's seven minutes past ten."]] },
      { name: "pm", question: "Which is natural?", right: ["See you at 6 pm.", "Yes."], wrong: [["See you at 6 pm in the evening.", "pm already means afternoon or evening."], ["See you at evening 6.", "Say *at 6 pm* or *at six in the evening*."], ["See you at 6 o'clock pm.", "Use either *six o'clock* or *6 pm*."]] },
    ],
    speak: {
      prompt: "Listen to each line, then say it. Say the time the way it's written under the line.",
      lines: [
        "The train leaves at 7:15. || The train leaves at quarter past seven.",
        "The meeting is at 3:30 pm. || The meeting is at three thirty pm.",
        "The shop closes at 9:45. || The shop closes at quarter to ten.",
        "Let's meet at 6 o'clock. || Let's meet at six o'clock.",
        "The call is at 2:30 pm IST. || The call is at two thirty pm, Indian time.",
      ],
    },
    message: {
      prompt: "A message about an event day. Tap every sentence with a **time mistake or a time that could confuse people abroad**. There are 4.",
      segments: [
        ok("Hi team,", "Correct.", true),
        err(1, "Please come at morning to set up the hall.", "Mistake: **in the morning**."),
        err(2, "Guests arrive at 6 pm in the evening.", "Mistake: **at 6 pm** (pm already means evening)."),
        ok("The venue is near the metro station.", "Correct."),
        err(3, "Dinner is at half past eight o'clock.", "Mistake: **half past eight** (o'clock only for exact hours).", true),
        err(4, "The video call with our Dubai office is at 3.", "Unclear: **at 3 pm IST (1:30 pm Dubai time)**."),
      ],
      ideas: ["at morning → in the morning", "6 pm in the evening → 6 pm", "half past eight o'clock → half past eight", "at 3 → 3 pm IST"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *The bus comes at 8 am in the morning.*", answers: ["The bus comes at 8 am.", "The bus comes at eight in the morning.", "The bus comes at 8 in the morning."], why: "Either *8 am* or *eight in the morning*, not both." },
      { name: "fix2", question: "Correct the sentence and type it: *I'll call you at evening.*", answers: ["I'll call you in the evening.", "I'll call you this evening.", "I will call you in the evening."], why: "*in the evening*." },
    ],
    teach: {
      prompt: "Teach it: how do you say the time, and when do you use past and to?",
      model: "You can say the time the clock way or the digital way. For minutes after the hour use past: 3:15 is quarter past three and 3:05 is five past three. For minutes before the next hour use to: 3:45 is quarter to four. The digital way just reads the numbers: three fifteen, three forty-five. Use o'clock only for exact hours, don't say '6 pm in the evening', and add the time zone, like 3 pm IST, when people are in different countries.",
    },
    exam: {
      sort: { question: "Which is it?", columns: ["quarter past", "half past", "quarter to"], rows: [["4:15", 0], ["4:30", 1], ["4:45", 2], ["11:45", 2]], why: ":15 past; :30 half past; :45 to the next hour." },
      tap: { question: "Tap the words that aren't needed.", text: "See you at 7 pm [in the evening].", why: "pm already means evening." },
      fix: { question: "Type *2:30* the clock way, in words.", answers: ["half past two"], why: "2:30 = half past two.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "times.p-past",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Listen. Which time do you hear?",
      "options": [
        {
          "text": "6:45",
          "feedback": "That's quarter to seven."
        },
        {
          "text": "6:30",
          "feedback": "That's half past six."
        },
        {
          "text": "6:15",
          "correct": true,
          "feedback": "Yes: quarter past six."
        },
        {
          "text": "5:45",
          "feedback": "That's quarter to six."
        }
      ],
      "say": "quarter past six"
    },
    {
      "id": "times.p-to",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Listen. Which time do you hear?",
      "options": [
        {
          "text": "8:20",
          "feedback": "That's twenty past eight."
        },
        {
          "text": "9:40",
          "feedback": "That's twenty to ten."
        },
        {
          "text": "9:20",
          "feedback": "That's twenty past nine."
        },
        {
          "text": "8:40",
          "correct": true,
          "feedback": "Yes: twenty to nine."
        }
      ],
      "say": "twenty to nine"
    },
    {
      "id": "times.p-half",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Listen. Which time do you hear?",
      "options": [
        {
          "text": "11:30",
          "correct": true,
          "feedback": "Yes: half past eleven."
        },
        {
          "text": "12:30",
          "feedback": "That's half past twelve."
        },
        {
          "text": "10:30",
          "feedback": "That's half past ten."
        },
        {
          "text": "11:15",
          "feedback": "That's quarter past eleven."
        }
      ],
      "say": "half past eleven"
    },
    {
      "id": "times.p-oclock",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "The shop opens at ten thirty o'clock.",
          "feedback": "o'clock only for exact hours."
        },
        {
          "text": "The shop opens at ten o'clock am in the morning.",
          "feedback": "Too much."
        },
        {
          "text": "The shop opens at o'clock ten.",
          "feedback": "Wrong order."
        },
        {
          "text": "The shop opens at ten o'clock.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "times.p-in",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "I'll call you ___ the evening.",
      "options": [
        {
          "text": "on",
          "feedback": "*on* is for days."
        },
        {
          "text": "at",
          "feedback": "*at* is for exact times."
        },
        {
          "text": "by",
          "feedback": "*by* means not later than."
        },
        {
          "text": "in",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "times.p-zone",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Clearest time for a meeting with a Dubai team:",
      "options": [
        {
          "text": "16 hours",
          "feedback": "Not how people say times."
        },
        {
          "text": "4 pm IST (2:30 pm Dubai time)",
          "correct": true,
          "feedback": "Yes: both zones."
        },
        {
          "text": "4 o'clock evening",
          "feedback": "Unclear and not standard."
        },
        {
          "text": "at 4",
          "feedback": "Whose 4?"
        }
      ]
    },
    {
      "id": "times.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the words that aren't needed.",
      "text": "Lunch is at 1 pm [in the afternoon].",
      "explanation": "pm already means afternoon.",
      "form": "tap"
    },
    {
      "id": "times.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "Come [at] the morning.",
      "explanation": "*in the morning*.",
      "form": "tap"
    },
    {
      "id": "times.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "The film starts at half past seven [o'clock].",
      "explanation": "o'clock only for exact hours.",
      "form": "tap"
    },
    {
      "id": "times.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "It's quarter [past] five, so we have fifteen minutes before five.",
      "explanation": "*quarter to five* (4:45).",
      "form": "tap"
    },
    {
      "id": "times.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the unclear time for a team in two countries.",
      "text": "The webinar is at [3], so please join early.",
      "explanation": "*3 pm IST*, with the other zone.",
      "form": "tap"
    },
    {
      "id": "times.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "Please submit it [until] 5 pm; after that it's closed.",
      "explanation": "*by 5 pm* = not later than.",
      "form": "tap"
    },
    {
      "id": "times.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "past or to?",
      "columns": [
        "past",
        "to"
      ],
      "rows": [
        {
          "label": "4:10",
          "answer": [
            0
          ]
        },
        {
          "label": "4:50",
          "answer": [
            1
          ]
        },
        {
          "label": "4:20",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Up to :30 past; after :30 to the next hour.",
      "form": "table"
    },
    {
      "id": "times.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "at, in or on?",
      "columns": [
        "at",
        "in",
        "on"
      ],
      "rows": [
        {
          "label": "___ 5 pm",
          "answer": [
            0
          ]
        },
        {
          "label": "___ the morning",
          "answer": [
            1
          ]
        },
        {
          "label": "___ Monday morning",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "at + time; in + part of day; on + day.",
      "form": "table"
    },
    {
      "id": "times.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Correct or wrong?",
      "columns": [
        "Correct",
        "Wrong"
      ],
      "rows": [
        {
          "label": "See you at noon.",
          "answer": [
            0
          ]
        },
        {
          "label": "See you at 6 pm in the evening.",
          "answer": [
            1
          ]
        },
        {
          "label": "It's ten to nine.",
          "answer": [
            0
          ]
        },
        {
          "label": "It's half past nine o'clock.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "No doubled times; o'clock only for exact hours.",
      "form": "table"
    },
    {
      "id": "times.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *The class is at 9 am in the morning.*",
      "fields": [
        {
          "answers": [
            "The class is at 9 am.",
            "The class is at nine in the morning.",
            "The class is at 9 in the morning."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Not both.",
      "form": "fix"
    },
    {
      "id": "times.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *I'll come at evening.*",
      "fields": [
        {
          "answers": [
            "I'll come in the evening.",
            "I will come in the evening.",
            "I'll come this evening."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*in the evening*.",
      "form": "fix"
    },
    {
      "id": "times.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type *5:45* the clock way, in words.",
      "fields": [
        {
          "answers": [
            "quarter to six",
            "a quarter to six"
          ],
          "format": "text"
        }
      ],
      "explanation": "5:45 = quarter to six.",
      "form": "fix"
    },
    {
      "id": "times.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type *10:05* the clock way, in words.",
      "fields": [
        {
          "answers": [
            "five past ten"
          ],
          "format": "text"
        }
      ],
      "explanation": "five past ten.",
      "form": "fix"
    },
    {
      "id": "times.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *Send it until 4 pm.* (not later than 4 pm)",
      "fields": [
        {
          "answers": [
            "Send it by 4 pm.",
            "Please send it by 4 pm."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*by* = not later than.",
      "form": "fix"
    },
    {
      "id": "times.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *The train leaves at half past six o'clock.*",
      "fields": [
        {
          "answers": [
            "The train leaves at half past six."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "o'clock only for exact hours.",
      "form": "fix"
    },
    {
      "id": "times.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How do you say 3:15 and 3:45 the clock way? [2]",
      "modelAnswer": "3:15 is quarter past three.\n3:45 is quarter to four.",
      "form": "short"
    },
    {
      "id": "times.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is *6 pm in the evening* wrong? [2]",
      "modelAnswer": "Pm already means afternoon or evening.\nSay 6 pm, or six in the evening.",
      "form": "short"
    },
    {
      "id": "times.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "How do you give a meeting time to people in two countries? Give an example. [3]",
      "modelAnswer": "Say the time with its time zone.\nAdd the other country's time too.\nFor example: 4 pm IST (2:30 pm Dubai time).",
      "form": "short"
    },
  ],
  // practice-bank:end
};

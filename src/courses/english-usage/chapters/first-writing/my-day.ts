import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 8 (Longer sentences and stories), gap check 4. Your day in a paragraph.

export const myDay: Topic = {
  id: "my-day",
  ...usageLesson("my-day", {
    title: "Your day in a paragraph",
    summary: "Writing about a normal day and about yesterday: the present simple for routines (I get up at six. My sister leaves at eight.), how-often words (usually, always, sometimes), time words to move through the day (in the morning, after lunch, in the evening, before bed), the past simple for one particular day (Yesterday was different. I went…), a feeling or a comment, and slips like I am getting up at six daily, Daily morning I go, After I am going to work and mixing present and past by accident.",
    workshop: "Sort routine from yesterday, fix the slips, then write about your day.",
    notes: [
      {
        heading: "A normal day: present simple",
        text: "For things you do every day, use the present simple:\n- *I **get up** at six and **make** tea.*\n- *My father **reads** the newspaper while I **get** ready.* (he → reads)\n- *I **usually** take the 8:15 bus.* / *I **always** call my mother at night.*\nNot *I am getting up at six daily*: that sounds like now.",
      },
      {
        heading: "Move through the day",
        text: "- **In the morning**, … / **At eight**, …\n- **After that**, … / **After lunch**, …\n- **In the afternoon**, … / **In the evening**, …\n- **Before bed**, … / **At night**, …\nNot *daily morning*: say **every morning**.",
      },
      {
        heading: "Yesterday: past simple",
        text: "One particular day uses the past:\n- ***Yesterday was different.** I **missed** the bus, so I **took** an auto.*\n- *In the evening, my cousins **came** for dinner, and we **talked** until midnight.*\nOne clear sentence like *Yesterday was different* tells the reader you're changing time.",
      },
      {
        heading: "A comment or a feeling",
        text: "End with what you think about your day:\n- *It's a busy day, but I like it.*\n- *I was tired, but it was the best day of the week.*",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *I am getting up at six daily* → **I get up at six every day.**\n- *Daily morning I go for a walk* → **Every morning, I go for a walk.**\n- *After I am going to work* → **After that, I go to work.**\n- *Yesterday I go to the market* → **Yesterday I went to the market.**\n- *She go to college* → **She goes to college.**",
      },
    ],
    sheet: {
      definitions: [{ term: "routine", meaning: "The things you usually do every day." }],
      points: ["Routine: present simple (he / she + -s).", "Time words: in the morning, after that, in the evening.", "Yesterday: past simple, after a clear change."],
      mistakes: ["I am getting up daily", "daily morning", "Yesterday I go"],
      tip: "*every day*, *every morning*: not *daily morning*.",
    },
    choose: [
      { name: "routine", question: "Which is correct for your routine?", right: ["I get up at six every day.", "Yes."], wrong: [["I am getting up at six daily.", "Sounds like now."], ["I getting up at six.", "Needs a verb form."], ["I got up at six every day.", "Past: not your routine now."]] },
      { name: "every", question: "Which is natural?", right: ["Every morning, I go for a walk.", "Yes."], wrong: [["Daily morning I go for a walk.", "*Every morning*."], ["Each and every morning daily I walk.", "Repeats."], ["Morning daily walk I go.", "No."]] },
      { name: "yesterday", question: "Which sentence about yesterday is correct?", right: ["Yesterday, I missed the bus, so I took an auto.", "Yes: past."], wrong: [["Yesterday, I miss the bus, so I take an auto.", "Past: missed, took."], ["Yesterday, I am missing the bus.", "No."], ["Yesterday, I missed the bus, so I take an auto.", "*took*."]] },
    ],
    write: {
      task: "Write about your day (70–110 words). First describe a **normal weekday** (present simple, with time words). Then write about **yesterday**, if it was different (past simple). End with a comment or a feeling.",
      target: [70, 110],
      frame: [
        { label: "Morning", hint: "*I usually get up at… and…*" },
        { label: "Day", hint: "*After that, … In the afternoon, …*" },
        { label: "Evening", hint: "*In the evening, … Before bed, …*" },
        { label: "Yesterday", hint: "*Yesterday was different. I…*" },
        { label: "Comment", hint: "*It's busy, but…*" },
      ],
      parts: [
        { label: "Routine words", pattern: /\b(?:usually|always|every (?:day|morning|evening)|often|sometimes)\b/i, missing: "Use a routine word: *usually, always, every day*." },
        { label: "Yesterday", pattern: /\byesterday\b/i, missing: "Write about yesterday too." },
      ],
      checklist: ["Present simple for my routine (he / she + -s).", "Time words to move through the day.", "A clear change to yesterday, in the past.", "A comment or a feeling.", "No *daily morning* or *I am getting up daily*."],
      model: ["On weekdays, I usually get up at six and make tea for my parents. After that, I catch the 7:40 bus to the office, where I work as a receptionist. I have lunch with my colleagues at one, and I finish at five. In the evening, I help my brother with his homework, and before bed I read for half an hour.", "Yesterday was different. It was my friend Neha's birthday, so we went to a café after work and stayed out until nine. I was tired, but it was the best day of the week."],
    },
    teach: {
      prompt: "Teach it: how do you write about your day?",
      model: "For your normal day, use the present simple: I get up at six, my sister leaves at eight, with an -s after he and she. Use how-often words like usually and always, and time words like in the morning, after that, in the evening and before bed. Say every morning, not daily morning. When you write about yesterday, make the change clear, like Yesterday was different, and use the past simple. End with a comment or a feeling.",
    },
    exam: {
      sort: { question: "Routine or yesterday?", columns: ["routine (present)", "yesterday (past)"], rows: [["I take the bus at eight.", 0], ["I took an auto.", 1], ["My brother walks to school.", 0], ["We went to a café.", 1]], why: "Present for routine, past for yesterday." },
      tap: { question: "Tap the mistake.", text: "[Daily morning] I go for a walk near the lake.", why: "*Every morning*." },
      fix: { question: "Correct it and type it: *I am getting up at six daily.*", answers: ["I get up at six every day.", "I get up at six every morning.", "Every day, I get up at six."], why: "Present simple + *every day*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "my-day.p-routine",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct for your routine?",
      "options": [
        {
          "text": "I am getting up at six daily.",
          "feedback": "Sounds like now."
        },
        {
          "text": "I get up at six every day.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I got up at six every day.",
          "feedback": "Past."
        },
        {
          "text": "I getting up at six.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "my-day.p-every",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is natural?",
      "options": [
        {
          "text": "In daily morning I walk.",
          "feedback": "No."
        },
        {
          "text": "Daily morning I go for a walk.",
          "feedback": "*Every morning*."
        },
        {
          "text": "Morning daily I walk.",
          "feedback": "No."
        },
        {
          "text": "Every morning, I go for a walk.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "my-day.p-she",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "My sister is go to college.",
          "feedback": "No."
        },
        {
          "text": "My sister going to college at eight.",
          "feedback": "Needs *is*, and it's a routine."
        },
        {
          "text": "My sister goes to college at eight.",
          "correct": true,
          "feedback": "Yes: she → goes."
        },
        {
          "text": "My sister go to college at eight.",
          "feedback": "*goes*."
        }
      ]
    },
    {
      "id": "my-day.p-change",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which sentence clearly changes from your routine to yesterday?",
      "options": [
        {
          "text": "Every day.",
          "feedback": "That's routine."
        },
        {
          "text": "And then.",
          "feedback": "Unclear."
        },
        {
          "text": "Also.",
          "feedback": "Unclear."
        },
        {
          "text": "Yesterday was different.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "my-day.p-past",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct about yesterday?",
      "options": [
        {
          "text": "Yesterday, I missed the bus, so I took an auto.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Yesterday, I missed the bus, so I take an auto.",
          "feedback": "*took*."
        },
        {
          "text": "Yesterday, I miss the bus, so I take an auto.",
          "feedback": "Past: missed, took."
        },
        {
          "text": "Yesterday, I am missing the bus.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "my-day.p-time",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which time word moves through the day?",
      "options": [
        {
          "text": "Very time, …",
          "feedback": "No."
        },
        {
          "text": "Daily morning, …",
          "feedback": "Not natural."
        },
        {
          "text": "Time after, …",
          "feedback": "No."
        },
        {
          "text": "After lunch, …",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "my-day.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "[Daily morning] I go for a walk.",
      "explanation": "*Every morning*.",
      "form": "tap"
    },
    {
      "id": "my-day.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "My father [read] the newspaper every morning.",
      "explanation": "*reads*.",
      "form": "tap"
    },
    {
      "id": "my-day.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the mistake.",
      "text": "I [am getting up] at six daily.",
      "explanation": "*get up*.",
      "form": "tap"
    },
    {
      "id": "my-day.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the verb in the wrong tense.",
      "text": "Yesterday, my cousins came, and we [talk] until midnight.",
      "explanation": "*talked*.",
      "form": "tap"
    },
    {
      "id": "my-day.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the sentence that changes the time.",
      "text": "I usually cook at seven. [Yesterday was different.] We ate out.",
      "explanation": "A clear change.",
      "form": "tap"
    },
    {
      "id": "my-day.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the mistake.",
      "text": "[After I am going] to work, I check my email.",
      "explanation": "*After that, I go*.",
      "form": "tap"
    },
    {
      "id": "my-day.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Routine or yesterday?",
      "columns": [
        "routine",
        "yesterday"
      ],
      "rows": [
        {
          "label": "I take the bus at eight.",
          "answer": [
            0
          ]
        },
        {
          "label": "I took an auto.",
          "answer": [
            1
          ]
        },
        {
          "label": "I make tea.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Present vs past.",
      "form": "table"
    },
    {
      "id": "my-day.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Natural or not?",
      "columns": [
        "natural",
        "not natural"
      ],
      "rows": [
        {
          "label": "Every morning, I walk.",
          "answer": [
            0
          ]
        },
        {
          "label": "Daily morning I walk.",
          "answer": [
            1
          ]
        },
        {
          "label": "In the evening, I read.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Time words.",
      "form": "table"
    },
    {
      "id": "my-day.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Correct or wrong?",
      "columns": [
        "correct",
        "wrong"
      ],
      "rows": [
        {
          "label": "She leaves at eight.",
          "answer": [
            0
          ]
        },
        {
          "label": "She leave at eight.",
          "answer": [
            1
          ]
        },
        {
          "label": "Yesterday we went out.",
          "answer": [
            0
          ]
        },
        {
          "label": "Yesterday we go out.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Tenses.",
      "form": "table"
    },
    {
      "id": "my-day.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct it and type it: *Daily morning I go for a walk.*",
      "fields": [
        {
          "answers": [
            "Every morning, I go for a walk.",
            "Every morning I go for a walk.",
            "I go for a walk every morning."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Every morning*.",
      "form": "fix"
    },
    {
      "id": "my-day.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I usually take the bus at eight."
      ],
      "explanation": "Routine.",
      "form": "fix"
    },
    {
      "id": "my-day.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *I am getting up at six daily.*",
      "fields": [
        {
          "answers": [
            "I get up at six every day.",
            "I get up at six every morning.",
            "Every day, I get up at six."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Present simple.",
      "form": "fix"
    },
    {
      "id": "my-day.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *My brother go to school by bus.*",
      "fields": [
        {
          "answers": [
            "My brother goes to school by bus."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*goes*.",
      "form": "fix"
    },
    {
      "id": "my-day.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Yesterday was different."
      ],
      "explanation": "A clear change.",
      "form": "fix"
    },
    {
      "id": "my-day.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct it and type it: *Yesterday I go to the market and buy fish.*",
      "fields": [
        {
          "answers": [
            "Yesterday I went to the market and bought fish.",
            "Yesterday, I went to the market and bought fish."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Past.",
      "form": "fix"
    },
    {
      "id": "my-day.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Which tense do you use for your normal day? Give an example. [2]",
      "modelAnswer": "The present simple, for routines.\nI get up at six and make tea.",
      "form": "short"
    },
    {
      "id": "my-day.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give four time words that move through the day. [2]",
      "modelAnswer": "In the morning, and after that.\nIn the evening, and before bed.",
      "form": "short"
    },
    {
      "id": "my-day.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "How do you change from your routine to yesterday in writing? [3]",
      "modelAnswer": "Make the change clear: Yesterday was different.\nSwitch to the past simple: I went, I took.\nEnd with a comment or a feeling.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

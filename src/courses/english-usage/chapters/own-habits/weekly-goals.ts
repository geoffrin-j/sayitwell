import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 26 (Learning on your own). Goals, habits and seeing progress. The last lesson on the path.

export const weeklyGoals: Topic = {
  id: "weekly-goals",
  ...usageLesson("weekly-goals", {
    title: "Goals, habits and seeing progress",
    summary: "Setting small, clear weekly goals (what, how much, when) instead of vague ones; building a daily habit (same time, same place, twenty minutes a day; never miss two days in a row); seeing progress by recording the same kind of talk each month, keeping your writing and ticking can-do lists; what to do when progress feels stuck; and a plan for after this course with input, output and feedback every week.",
    workshop: "Turn vague goals into clear ones, then write your own plan for the next four weeks.",
    notes: [
      {
        heading: "Small, clear goals",
        text: "*Improve my English* is a wish, not a goal. A good weekly goal says **what**, **how much** and **when**:\n- *Read three library articles and one learner news story this week.*\n- *Speak for one minute every evening after dinner.*\n- *Write one email to a friend in English on Saturday.*\n\nAt the end of the week you can say **yes, I did it** or **no, I didn't**. That's how you know it's clear.",
      },
      {
        heading: "Habits beat willpower",
        text: "- **Same time, same place:** after dinner, on the bus, before college. The time reminds you.\n- **Twenty minutes a day** beats three hours on Sunday.\n- **Never miss two days in a row.** Missing one day is life; missing two starts a new habit of not studying.\n- **Start small.** Five minutes is fine on a bad day: the habit matters more than the amount.",
      },
      {
        heading: "Seeing progress",
        text: "Progress in a language is slow, so you need ways to **see** it.\n- **Record the same kind of talk each month** (*my week*, *my job*) and compare. My work shows your speed and fillers over time.\n- **Keep your writing** and read last month's: you'll spot mistakes you can now fix.\n- **Tick the can-do lists** at the checkpoints.\n\n**Feeling stuck?** Change something: harder texts, a new topic, more speaking, a new partner. A plateau usually means you need new input, not more of the same.",
      },
      {
        heading: "After this course: input, output, feedback",
        tone: "tip",
        text: "Every week, keep three things going:\n1. **Input:** read and listen for about thirty minutes a day, at the right level.\n2. **Output:** speak and write a little every day: the Today plan, a partner, messages, a diary.\n3. **Feedback:** the writing checker, the speaking coach, a study partner, a teacher if you can find one.\n\nYou now have the tools. The rest is time and curiosity.",
      },
    ],
    sheet: {
      definitions: [
        { term: "clear goal", meaning: "What, how much and when: you can say yes or no at the end of the week." },
        { term: "habit", meaning: "Something you do at the same time and place without deciding each day." },
        { term: "plateau", meaning: "A time when progress seems to stop: change your input." },
      ],
      points: ["Weekly goals: what, how much, when.", "Twenty minutes a day; never miss two days.", "Record monthly; input, output and feedback every week."],
      mistakes: ["vague goals like *improve my English*", "long sessions once a month", "giving up after missing one day"],
      tip: "Put your goal where you'll see it: your phone's lock screen or the first page of your notebook.",
    },
    choose: [
      { name: "clear", question: "Which is a clear weekly goal?", right: ["Speak for one minute every evening after dinner.", "Yes: what, how much and when."], wrong: [["Improve my speaking.", "No amount, no time."], ["Be more confident.", "A wish, not a goal."], ["Learn lots of words.", "How many? When?"]] },
      { name: "missed", question: "You missed your English practice yesterday. What does the lesson suggest?", right: ["practise today, even for five minutes: never miss two days in a row", "Yes."], wrong: [["give up for the week", "Just don't miss two."], ["do three hours today to catch up", "Small and regular is better."], ["start again next month", "Start again today."]] },
      { name: "stuck", question: "You feel your English isn't improving any more. Best step?", right: ["change something: harder texts, a new topic or more speaking", "Yes: new input."], wrong: [["do exactly the same, but longer", "Change something."], ["stop for a few months", "You'll lose ground."], ["only do grammar exercises", "Not enough on its own."]] },
    ],
    fixes: [
      { name: "goal", question: "Make it a clear goal and type it: *I will read more.* (use *three articles* and *this week*)", answers: ["I will read three articles this week.", "I'll read three articles this week.", "This week, I will read three articles.", "This week, I'll read three articles."], why: "What, how much, when." },
    ],
    write: {
      task: "Write **your learning plan for the next four weeks** (60–110 words). Say what you'll do for input (reading and listening), output (speaking and writing) and feedback, how much and when, and how you'll check your progress.",
      target: [60, 110],
      frame: [
        { label: "Input", hint: "what you'll read or listen to, how often" },
        { label: "Output", hint: "speaking and writing: what, when" },
        { label: "Feedback", hint: "checker, coach, partner, teacher" },
        { label: "Check", hint: "how you'll see progress at the end of the month" },
      ],
      parts: [
        { label: "How often", pattern: /\b(?:every|each|a day|a week|daily|twice|times a)\b/i, missing: "How often? Add *every day*, *twice a week* or similar." },
        { label: "How much", pattern: /\b(?:\d+|one|two|three|four|five|ten|fifteen|twenty|thirty) (?:minutes?|articles?|stories|pages?|emails?|talks?|times?|words?)\b/i, missing: "How much? Add a number: *twenty minutes*, *three articles*." },
        { label: "Feedback", pattern: /\b(?:checker|coach|partner|teacher|feedback|record)/i, missing: "Where will feedback come from? The checker, the coach, a partner or a teacher." },
      ],
      checklist: ["Each goal says what, how much and when.", "I included input, output and feedback.", "I said how I'll check progress.", "The plan is small enough to do on a busy day."],
      model: ["For the next four weeks, I'll read one library article or learner news story every evening after dinner, and listen to a short podcast on the bus to college.", "For output, I'll do the Today plan every day and practise with my friend Divya for fifteen minutes on Tuesdays and Fridays.", "For feedback, I'll use the writing checker on every email I write in English.", "At the end of the month, I'll record a one-minute talk about my week and compare it with today's recording."],
    },
    teach: {
      prompt: "Teach it: how do you keep improving your English on your own?",
      model: "Set small, clear weekly goals that say what, how much and when, so you can answer yes or no at the end of the week. Build a habit: the same time and place, about twenty minutes a day, and never miss two days in a row. See your progress by recording the same kind of talk each month and keeping your writing; if you feel stuck, change something. Every week, keep input, output and feedback going: read and listen, speak and write, and get feedback from the checker, the coach, a partner or a teacher.",
    },
    exam: {
      sort: { question: "Clear goal or vague wish?", columns: ["clear goal", "vague wish"], rows: [["Read two articles on Monday and Thursday.", 0], ["Get better at English.", 1], ["Record a one-minute talk every Sunday.", 0], ["Be fluent soon.", 1]], why: "Clear goals say what, how much and when." },
      tap: { question: "Tap the part that makes the goal vague.", text: "This week, I will [practise speaking a lot].", why: "How much? When? *for one minute every evening*." },
      fix: { question: "Type the rule about missed days: never miss ___ days in a row.", answers: ["2", "two"], why: "Never miss two days in a row.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "weekly-goals.p-clear",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is a clear weekly goal?",
      "options": [
        {
          "text": "Love English.",
          "feedback": "Not a goal."
        },
        {
          "text": "Read more.",
          "feedback": "How much? When?"
        },
        {
          "text": "Be better at reading.",
          "feedback": "A wish."
        },
        {
          "text": "Read two library articles on Monday and Thursday.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "weekly-goals.p-check",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How do you know a goal is clear?",
      "options": [
        {
          "text": "someone else set it",
          "feedback": "No."
        },
        {
          "text": "it's very long",
          "feedback": "No."
        },
        {
          "text": "at the end of the week you can say yes or no",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "it sounds nice",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "weekly-goals.p-time",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which works better?",
      "options": [
        {
          "text": "twenty minutes every day",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "three hours once a month",
          "feedback": "Too rare."
        },
        {
          "text": "whenever you remember",
          "feedback": "Make it a habit."
        },
        {
          "text": "only before exams",
          "feedback": "Too late."
        }
      ]
    },
    {
      "id": "weekly-goals.p-miss",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The habit rule in the lesson is:",
      "options": [
        {
          "text": "miss as many as you like",
          "feedback": "No."
        },
        {
          "text": "never miss two days in a row",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "study only at weekends",
          "feedback": "Not the rule."
        },
        {
          "text": "never miss a day, or give up",
          "feedback": "Too strict."
        }
      ]
    },
    {
      "id": "weekly-goals.p-progress",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Best way to hear your speaking progress?",
      "options": [
        {
          "text": "guess",
          "feedback": "Record and compare."
        },
        {
          "text": "record the same kind of talk each month and compare",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "ask a stranger online",
          "feedback": "Not reliable."
        },
        {
          "text": "count your words",
          "feedback": "Not enough."
        }
      ]
    },
    {
      "id": "weekly-goals.p-three",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "After this course, keep three things going every week:",
      "options": [
        {
          "text": "only reading",
          "feedback": "Speak and write too."
        },
        {
          "text": "grammar, grammar and grammar",
          "feedback": "Too narrow."
        },
        {
          "text": "input, output and feedback",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "exams, exams and exams",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "weekly-goals.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the vague part.",
      "text": "My goal this week is to [improve my English].",
      "explanation": "What, how much, when?",
      "form": "tap"
    },
    {
      "id": "weekly-goals.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the clear goal.",
      "text": "Goals: be fluent; get better; [speak for one minute every evening].",
      "explanation": "What, how much, when.",
      "form": "tap"
    },
    {
      "id": "weekly-goals.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the habit that breaks the rule.",
      "text": "I missed Monday, then [I missed Tuesday too], and stopped.",
      "explanation": "Never miss two days.",
      "form": "tap"
    },
    {
      "id": "weekly-goals.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the part that gives feedback.",
      "text": "Input: reading. Output: the Today plan. Feedback: [the writing checker].",
      "explanation": "Feedback.",
      "form": "tap"
    },
    {
      "id": "weekly-goals.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap what to change when you feel stuck.",
      "text": "I've plateaued, so I'll [try harder texts and a new topic].",
      "explanation": "Change your input.",
      "form": "tap"
    },
    {
      "id": "weekly-goals.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong verb form.",
      "text": "Every evening, she [practice] speaking for ten minutes.",
      "explanation": "*practises*.",
      "form": "tap"
    },
    {
      "id": "weekly-goals.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Clear goal or vague wish?",
      "columns": [
        "clear goal",
        "vague wish"
      ],
      "rows": [
        {
          "label": "Write one email in English on Saturday.",
          "answer": [
            0
          ]
        },
        {
          "label": "Be more confident.",
          "answer": [
            1
          ]
        },
        {
          "label": "Speak for a minute every day.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "What, how much, when.",
      "form": "table"
    },
    {
      "id": "weekly-goals.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Input, output or feedback?",
      "columns": [
        "input",
        "output",
        "feedback"
      ],
      "rows": [
        {
          "label": "listening to a podcast",
          "answer": [
            0
          ]
        },
        {
          "label": "writing a diary",
          "answer": [
            1
          ]
        },
        {
          "label": "using the writing checker",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Three parts.",
      "form": "table"
    },
    {
      "id": "weekly-goals.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Input, output or feedback?",
      "columns": [
        "input",
        "output",
        "feedback"
      ],
      "rows": [
        {
          "label": "reading learner news",
          "answer": [
            0
          ]
        },
        {
          "label": "a call with a study partner",
          "answer": [
            1
          ]
        },
        {
          "label": "a teacher's comments",
          "answer": [
            2
          ]
        },
        {
          "label": "recording a talk",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Three parts.",
      "form": "table"
    },
    {
      "id": "weekly-goals.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the minutes a day suggested in the lesson.",
      "fields": [
        {
          "answers": [
            "20",
            "twenty"
          ],
          "format": "text"
        }
      ],
      "explanation": "Twenty minutes a day.",
      "form": "fix"
    },
    {
      "id": "weekly-goals.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Never miss two days in a row."
      ],
      "explanation": "The habit rule.",
      "form": "fix"
    },
    {
      "id": "weekly-goals.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it a clear goal and type it: *I will read more.* (use *three articles* and *this week*)",
      "fields": [
        {
          "answers": [
            "I will read three articles this week.",
            "I'll read three articles this week.",
            "This week, I will read three articles.",
            "This week, I'll read three articles."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "What, how much, when.",
      "form": "fix"
    },
    {
      "id": "weekly-goals.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *Every evening, she practice speaking.*",
      "fields": [
        {
          "answers": [
            "Every evening, she practises speaking."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*she practises*.",
      "form": "fix"
    },
    {
      "id": "weekly-goals.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Record the same kind of talk each month."
      ],
      "explanation": "See progress.",
      "form": "fix"
    },
    {
      "id": "weekly-goals.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct it and type it: *Since two weeks I am recording myself every Sunday.*",
      "fields": [
        {
          "answers": [
            "For two weeks I have been recording myself every Sunday.",
            "For two weeks, I have been recording myself every Sunday.",
            "For two weeks, I've been recording myself every Sunday.",
            "I have been recording myself every Sunday for two weeks.",
            "I've been recording myself every Sunday for two weeks."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*for two weeks* + present perfect.",
      "form": "fix"
    },
    {
      "id": "weekly-goals.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What makes a weekly goal clear? Give an example. [2]",
      "modelAnswer": "It says what, how much and when.\nFor example: read two articles on Monday and Thursday.",
      "form": "short"
    },
    {
      "id": "weekly-goals.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two habit rules from the lesson. [2]",
      "modelAnswer": "Study at the same time and place, about twenty minutes a day.\nNever miss two days in a row.",
      "form": "short"
    },
    {
      "id": "weekly-goals.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Describe input, output and feedback, with an example of each. [3]",
      "modelAnswer": "Input is reading and listening, such as learner news.\nOutput is speaking and writing, such as the Today plan.\nFeedback comes from the checker, the coach, a partner or a teacher.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

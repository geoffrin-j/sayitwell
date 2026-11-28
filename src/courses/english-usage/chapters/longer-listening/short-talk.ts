import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 12 (Listening). Following a short talk: signposts, main points, notes.

export const shortTalk: Topic = {
  id: "short-talk",
  ...usageLesson("short-talk", {
    title: "Following a short talk",
    summary: "Following a two-minute talk without getting lost: listening for the speaker's plan (I'm going to talk about three things), the signposts that mark each point (first, moving on to, another reason, to sum up), and the ending that repeats the message; taking short notes (key words, not sentences; numbers; arrows); with a short talk on saving water at home.",
    workshop: "Play the talk. Note the plan, the three points and the ending, then answer.",
    notes: [
      {
        heading: "Listen for the plan",
        text: "Good speakers tell you their plan at the start: **I'm going to talk about three things…** / **Today I'd like to explain…** Catch it, and you know what's coming and when the talk is nearly over.",
      },
      {
        heading: "Signposts mark each point",
        text: "- **First, …** / **To begin with, …**\n- **Moving on to…** / **The second thing is…** / **Another way is…**\n- **For example, …** (a detail, not a new point)\n- **To sum up, …** / **So, …** (the ending: the main message again)\nThese are the same phrases you'll use when you give a talk yourself, later in the course.",
      },
      {
        heading: "Short notes, not sentences",
        tone: "tip",
        text: "Write **key words**, **numbers** and **arrows**, not full sentences:\n- *1. fix leaks → 20 L/day*\n- *2. bucket not hose → car*\n- *3. reuse RO water → plants*\nThree points, one line each, is enough to remember the talk.",
      },
    ],
    sheet: {
      definitions: [
        { term: "the plan", meaning: "I'm going to talk about three things…" },
        { term: "signposts", meaning: "First, moving on to, another, to sum up." },
        { term: "notes", meaning: "Key words, numbers, arrows: one line per point." },
      ],
      points: ["Catch the plan at the start.", "Each signpost = a new point.", "To sum up = the main message."],
      mistakes: ["writing full sentences", "taking an example for a new point", "missing the ending"],
      tip: "Write 1, 2, 3 before it starts, and fill them in.",
    },
    listen: {
      title: "A short talk: saving water at home",
      intro: "Play the talk. Listen for the plan, the three points and the ending.",
      rate: 0.95,
      lines: [
        "Good morning, everyone. Today I'm going to talk about three easy ways to save water at home.",
        "First, fix leaking taps. A tap that drips all day can waste more than twenty litres of water. A new washer costs very little and takes five minutes to fit.",
        "Moving on to the second way: use a bucket, not a hose. For example, washing a car with a hose can use over a hundred litres, but a bucket uses about fifteen.",
        "Another way is to reuse water. The waste water from a water purifier is fine for mopping floors or watering plants.",
        "To sum up: fix leaks, use a bucket, and reuse what you can. Small changes, if everyone makes them, save a lot of water. Thank you.",
      ],
    },
    choose: [
      { name: "plan", question: "What does the speaker say at the start?", right: ["She'll talk about three easy ways to save water.", "Yes: the plan."], wrong: [["Water is expensive.", "Not the plan."], ["She'll talk about rain.", "No."], ["She'll show a film.", "No."]] },
      { name: "points", question: "What are the three ways?", right: ["fix leaks, use a bucket, reuse water", "Yes."], wrong: [["fix leaks, buy a purifier, wash cars", "Not quite."], ["use a hose, mop floors, water plants", "Mixes examples."], ["save money, save time, save power", "No."]] },
      { name: "example", question: "*For example, washing a car with a hose can use over a hundred litres.* This is:", right: ["an example for the second point", "Yes: not a new point."], wrong: [["a fourth way to save water", "It's an example."], ["the main message", "No."], ["the plan", "No."]] },
    ],
    teach: {
      prompt: "Teach it: how do you follow a short talk?",
      model: "Catch the plan at the start, like I'm going to talk about three things, so you know what's coming. Then listen for signposts that mark each point: first, moving on to, another way is, and to sum up for the ending, which repeats the main message. For example introduces a detail, not a new point. Take short notes: key words, numbers and arrows, one line per point, not full sentences.",
    },
    exam: {
      sort: { question: "What does the phrase do?", columns: ["gives the plan", "starts a new point", "ends the talk"], rows: [["I'm going to talk about three things.", 0], ["Moving on to…", 1], ["To sum up, …", 2], ["Another way is…", 1]], why: "Signposts." },
      tap: { question: "Tap the signpost that starts the ending.", text: "That's the third point. [To sum up], small changes save a lot.", why: "*To sum up* = the ending." },
      fix: { question: "From the talk: how many litres does washing a car with a bucket use, about? Type the number.", answers: ["15", "fifteen"], why: "*a bucket uses about fifteen*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "short-talk.p-plan",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Listen. What will the talk be about?",
      "options": [
        {
          "text": "solar panels only",
          "feedback": "No."
        },
        {
          "text": "electricity prices",
          "feedback": "No."
        },
        {
          "text": "three tips for saving electricity",
          "correct": true,
          "feedback": "Yes: the plan."
        },
        {
          "text": "one tip",
          "feedback": "Three."
        }
      ],
      "say": "Good morning. Today I'll share three simple tips for saving electricity at home."
    },
    {
      "id": "short-talk.p-new",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which phrase starts a new point?",
      "options": [
        {
          "text": "For example, …",
          "feedback": "That's a detail."
        },
        {
          "text": "Moving on to…",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Good morning.",
          "feedback": "A greeting."
        },
        {
          "text": "Thank you.",
          "feedback": "The end."
        }
      ]
    },
    {
      "id": "short-talk.p-end",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which phrase starts the ending?",
      "options": [
        {
          "text": "First, …",
          "feedback": "The start."
        },
        {
          "text": "Another way is…",
          "feedback": "A new point."
        },
        {
          "text": "For example, …",
          "feedback": "A detail."
        },
        {
          "text": "To sum up, …",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "short-talk.p-example",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Listen. Is this a new point or an example?",
      "options": [
        {
          "text": "an example",
          "correct": true,
          "feedback": "Yes: *for example*."
        },
        {
          "text": "a new point",
          "feedback": "It explains the last point."
        },
        {
          "text": "the plan",
          "feedback": "No."
        },
        {
          "text": "the ending",
          "feedback": "No."
        }
      ],
      "say": "For example, an old fridge can use twice as much power as a new one."
    },
    {
      "id": "short-talk.p-notes",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Best notes for a talk?",
      "options": [
        {
          "text": "every word, in full sentences",
          "feedback": "Too slow."
        },
        {
          "text": "nothing; just listen",
          "feedback": "Notes help."
        },
        {
          "text": "only the speaker's name",
          "feedback": "Not enough."
        },
        {
          "text": "key words, numbers and arrows, one line per point",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "short-talk.p-message",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Where do you usually hear the main message again?",
      "options": [
        {
          "text": "in the examples",
          "feedback": "No."
        },
        {
          "text": "nowhere",
          "feedback": "In the ending."
        },
        {
          "text": "only at the start",
          "feedback": "Repeated at the end too."
        },
        {
          "text": "in the ending, after To sum up",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "short-talk.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the plan.",
      "text": "Good morning. [Today I'll talk about two ways to sleep better].",
      "explanation": "The plan.",
      "form": "tap"
    },
    {
      "id": "short-talk.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the signpost for the first point.",
      "text": "[First], keep your phone out of the bedroom.",
      "explanation": "*First*.",
      "form": "tap"
    },
    {
      "id": "short-talk.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the signpost for a new point.",
      "text": "That's the first idea. [Moving on to] the second: go to bed at the same time.",
      "explanation": "*Moving on to*.",
      "form": "tap"
    },
    {
      "id": "short-talk.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the example signpost.",
      "text": "Some foods help. [For example], warm milk.",
      "explanation": "*For example*.",
      "form": "tap"
    },
    {
      "id": "short-talk.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the signpost for the ending.",
      "text": "[To sum up], less screen time and a regular bedtime help most.",
      "explanation": "*To sum up*.",
      "form": "tap"
    },
    {
      "id": "short-talk.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the phrase that adds another point.",
      "text": "[Another way is] to keep the room dark.",
      "explanation": "A new point.",
      "form": "tap"
    },
    {
      "id": "short-talk.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "What does it do?",
      "columns": [
        "plan",
        "new point",
        "ending"
      ],
      "rows": [
        {
          "label": "Today I'll talk about…",
          "answer": [
            0
          ]
        },
        {
          "label": "The second thing is…",
          "answer": [
            1
          ]
        },
        {
          "label": "To sum up…",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Signposts.",
      "form": "table"
    },
    {
      "id": "short-talk.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "New point or example?",
      "columns": [
        "new point",
        "example"
      ],
      "rows": [
        {
          "label": "Another way is to walk.",
          "answer": [
            0
          ]
        },
        {
          "label": "For example, walk to the shop.",
          "answer": [
            1
          ]
        },
        {
          "label": "Moving on to food…",
          "answer": [
            0
          ]
        },
        {
          "label": "For instance, eat fruit.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Examples explain a point.",
      "form": "table"
    },
    {
      "id": "short-talk.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good note or not?",
      "columns": [
        "good note",
        "not a good note"
      ],
      "rows": [
        {
          "label": "1. fix leaks → 20 L/day",
          "answer": [
            0
          ]
        },
        {
          "label": "The speaker said that the first way was to fix leaks.",
          "answer": [
            1
          ]
        },
        {
          "label": "2. bucket, not hose",
          "answer": [
            0
          ]
        },
        {
          "label": "Everything she said, word by word",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Short notes.",
      "form": "table"
    },
    {
      "id": "short-talk.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the two-word signpost for the ending: To ___ up, …",
      "fields": [
        {
          "answers": [
            "sum"
          ],
          "format": "text"
        }
      ],
      "explanation": "*To sum up*.",
      "form": "fix"
    },
    {
      "id": "short-talk.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the signpost word for the first point.",
      "fields": [
        {
          "answers": [
            "First",
            "first",
            "Firstly"
          ],
          "format": "text"
        }
      ],
      "explanation": "*First*.",
      "form": "fix"
    },
    {
      "id": "short-talk.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the signpost: ___ on to the second point, …",
      "fields": [
        {
          "answers": [
            "Moving",
            "moving"
          ],
          "format": "text"
        }
      ],
      "explanation": "*Moving on to*.",
      "form": "fix"
    },
    {
      "id": "short-talk.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the two-word signpost for an example: for ___.",
      "fields": [
        {
          "answers": [
            "example",
            "instance"
          ],
          "format": "text"
        }
      ],
      "explanation": "*For example*.",
      "form": "fix"
    },
    {
      "id": "short-talk.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "*Today I'll talk about four ways to study better.* How many points? Type the number.",
      "fields": [
        {
          "answers": [
            "4",
            "four"
          ],
          "format": "text"
        }
      ],
      "explanation": "Four.",
      "form": "fix"
    },
    {
      "id": "short-talk.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Turn this into a short note and type it: *The first thing you should do is to switch off lights when you leave a room.*",
      "fields": [
        {
          "answers": [
            "1. lights off",
            "lights off",
            "switch off lights",
            "lights off when leaving",
            "1. switch off lights"
          ],
          "format": "text"
        }
      ],
      "explanation": "Key words only.",
      "form": "fix"
    },
    {
      "id": "short-talk.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why should you listen carefully to the start of a talk? [2]",
      "modelAnswer": "Speakers often give their plan, like three things.\nThen you know what's coming and when it's nearly over.",
      "form": "short"
    },
    {
      "id": "short-talk.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What is the difference between a new point and an example? [2]",
      "modelAnswer": "A new point starts with a signpost like moving on to or another way is.\nAn example starts with for example and explains the point before it.",
      "form": "short"
    },
    {
      "id": "short-talk.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "How should you take notes during a short talk? [3]",
      "modelAnswer": "Write key words, numbers and arrows, not full sentences.\nOne line per point.\nWrite 1, 2, 3 before it starts and fill them in.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

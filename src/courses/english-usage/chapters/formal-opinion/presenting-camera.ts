import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 36 (Formal: public voice). Presenting to a camera or microphone.

export const presentingCamera: Topic = {
  id: "presenting-camera",
  ...usageLesson("presenting-camera", {
    title: "Presenting to a camera or microphone",
    summary: "Speaking in a short video, a reel, a podcast or a radio piece so people keep watching or listening: a hook in the first five seconds, one main idea, writing for the ear (short sentences, simple words, numbers rounded and said clearly), talking to one person (you, not everyone), looking at the lens, a little slower than normal with pauses, a clear ending and a call to action, and practising with a recording; with slips like Hello friends, welcome back to my channel (for 20 seconds), reading long sentences from a script, and ten ideas in one minute.",
    workshop: "Choose good hooks and lines for the ear, then record a one-minute piece with the coach.",
    notes: [
      {
        heading: "Hook in five seconds",
        text: "People decide very fast whether to keep watching. Start with the interesting part:\n- **Most of the water we waste at home goes down one pipe: the bathroom tap.**\n- **This tea shop has served the same customers every morning for 40 years.**\nNot: *Hello friends, welcome back to my channel, please like and subscribe…* for 20 seconds.",
      },
      {
        heading: "Write for the ear",
        text: "Listeners can't re-read:\n- **Short sentences.** One idea each.\n- **Simple words**: *use* not *utilise*.\n- **Round numbers**: *nearly half* or *about 40 litres*, not *47.3%*.\n- **Repeat** the key point at the end.",
      },
      {
        heading: "Talk to one person",
        text: "- Say **you**, as if talking to one friend: *You can save a bucket of water a day.*\n- **Look at the lens**, not at the screen or your notes.\n- Speak **a little slower than normal**, with **pauses** before the important bits.\n- Smile when it fits: it changes your voice.",
      },
      {
        heading: "One idea, a clear ending",
        text: "- **One main idea** per piece. A one-minute video with ten tips is remembered as none.\n- End with **the point again** and **one action**: *Turn off the tap while you brush. That's it: a bucket a day.*\n- Practise once, **record**, watch, fix one thing, record again.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- A 20-second introduction before the point\n- Reading long written sentences aloud\n- Looking at notes instead of the lens\n- Ten ideas in one minute\n- Speaking too fast because you're nervous",
      },
    ],
    sheet: {
      definitions: [
        { term: "hook", meaning: "An opening that makes people keep watching or listening." },
        { term: "call to action", meaning: "One thing you ask the audience to do." },
      ],
      points: ["Hook in five seconds.", "Write for the ear: short, simple, rounded numbers.", "Talk to one person; one idea; end with the point and one action."],
      mistakes: ["long channel intros", "reading long sentences", "ten ideas in one minute"],
      tip: "Record, watch, fix one thing, record again.",
    },
    choose: [
      { name: "hook", question: "Best start for a one-minute video about saving water?", right: ["Most of the water we waste at home goes down one pipe: the bathroom tap.", "Yes: a hook."], wrong: [["Hello friends, welcome back to my channel, please like and subscribe…", "Too long before the point."], ["Today I will talk about water.", "Flat."], ["Water is H2O.", "Not a hook."]] },
      { name: "ear", question: "Which line is written for the ear?", right: ["You can save about a bucket of water a day.", "Yes: short, simple, rounded."], wrong: [["Households can achieve a 47.3% reduction in consumption.", "Hard to hear."], ["Utilise water-saving methods optimally.", "Hard words."], ["Consumption, reduction, utilisation.", "Abstract."]] },
      { name: "one", question: "How many main ideas in a one-minute piece?", right: ["one", "Yes."], wrong: [["ten", "None will be remembered."], ["five", "Too many."], ["as many as possible", "No."]] },
    ],
    talk: {
      task: "Record a **one-minute piece** for your community's video page on **one simple way to save money, water or time** at home. Hook first, write for the ear, talk to one person, one idea, and end with the point again and one action.",
      seconds: [40, 75],
      cues: [
        { label: "Hook", hint: "a surprising fact or question" },
        { label: "The one idea", hint: "*Here's the simple trick: …*" },
        { label: "Why it works", hint: "short sentences, a rounded number" },
        { label: "Point again + action", hint: "*So, tonight, try…*" },
      ],
      parts: [
        { label: "Talking to one person", pattern: /\byou\b/i, missing: "Talk to one person: use *you*." },
        { label: "A call to action", pattern: /\b(?:try|start|turn|switch|tonight|today|this week)\b/i, missing: "End with one action: *Tonight, try…*" },
      ],
      checklist: ["A hook in the first five seconds.", "One idea only.", "Short sentences, simple words, rounded numbers.", "I said *you* and looked at the lens.", "The point again and one action at the end."],
      model: ["Most of the water we waste at home goes down one pipe: the bathroom tap.", "Here's the simple trick. Turn off the tap while you brush your teeth.", "A running tap uses about six litres a minute. Two minutes, twice a day, is nearly a bucket of water. Every day.", "For a family of four, that's enough to fill a small water tank every month.", "So, tonight, when you brush, turn off the tap. That's it: a bucket a day."],
    },
    teach: {
      prompt: "Teach it: how do you present well to a camera or microphone?",
      model: "Start with a hook in the first five seconds, not a long welcome. Write for the ear: short sentences, simple words and rounded numbers, and repeat the key point. Talk to one person, using you, look at the lens and speak a little slower than normal, with pauses. Keep to one main idea, and end with the point again and one clear action. Record yourself, watch, fix one thing and record again.",
    },
    exam: {
      sort: { question: "Good for the ear or not?", columns: ["good for the ear", "hard to follow"], rows: [["You can save a bucket a day.", 0], ["A 47.3% reduction in household consumption.", 1], ["Turn off the tap while you brush.", 0], ["Optimal utilisation of available resources.", 1]], why: "Short and simple." },
      tap: { question: "Tap the part to cut.", text: "[Hello friends, welcome back to my channel, please like, share and subscribe, and…] Most of our wasted water goes down one pipe.", why: "Hook first." },
      fix: { question: "Type the three words: one thing you ask the audience to do. *a ___ ___ ___*", answers: ["call to action"], why: "*call to action*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "presenting-camera.p-hook",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How quickly do you need a hook?",
      "options": [
        {
          "text": "at the end",
          "feedback": "Too late."
        },
        {
          "text": "never",
          "feedback": "You need one."
        },
        {
          "text": "after two minutes",
          "feedback": "Too late."
        },
        {
          "text": "in the first five seconds",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "presenting-camera.p-ear",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Writing for the ear means:",
      "options": [
        {
          "text": "exact decimals",
          "feedback": "Round them."
        },
        {
          "text": "short sentences, simple words, rounded numbers",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "hard words",
          "feedback": "No."
        },
        {
          "text": "long sentences",
          "feedback": "Hard to follow."
        }
      ]
    },
    {
      "id": "presenting-camera.p-one",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "How many main ideas in a one-minute piece?",
      "options": [
        {
          "text": "as many as possible",
          "feedback": "No."
        },
        {
          "text": "five",
          "feedback": "Too many."
        },
        {
          "text": "one",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "ten",
          "feedback": "None remembered."
        }
      ]
    },
    {
      "id": "presenting-camera.p-lens",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Where should you look?",
      "options": [
        {
          "text": "at the lens",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "at the floor",
          "feedback": "No."
        },
        {
          "text": "at the screen",
          "feedback": "Not the lens."
        },
        {
          "text": "at your notes",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "presenting-camera.p-you",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why say *you*?",
      "options": [
        {
          "text": "It's shorter.",
          "feedback": "Not the reason."
        },
        {
          "text": "To be rude.",
          "feedback": "No."
        },
        {
          "text": "It feels like talking to one person.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's grammar.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "presenting-camera.p-end",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Best ending?",
      "options": [
        {
          "text": "Please like and subscribe…",
          "feedback": "Not instead of the point."
        },
        {
          "text": "a new idea",
          "feedback": "No."
        },
        {
          "text": "the point again and one action",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a long goodbye",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "presenting-camera.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the part to cut.",
      "text": "[Hello friends, welcome back to my channel, please like and subscribe…] Most wasted water goes down one pipe.",
      "explanation": "Hook first.",
      "form": "tap"
    },
    {
      "id": "presenting-camera.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the hook.",
      "text": "[Most of the water we waste goes down one pipe: the bathroom tap.]",
      "explanation": "Hook.",
      "form": "tap"
    },
    {
      "id": "presenting-camera.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the hard-to-hear number.",
      "text": "This saves [47.3%] of household water.",
      "explanation": "*nearly half*.",
      "form": "tap"
    },
    {
      "id": "presenting-camera.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the call to action.",
      "text": "So, [tonight, when you brush, turn off the tap].",
      "explanation": "One action.",
      "form": "tap"
    },
    {
      "id": "presenting-camera.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the line written for reading, not the ear.",
      "text": "[Optimal utilisation of available water resources is recommended.]",
      "explanation": "Simple words.",
      "form": "tap"
    },
    {
      "id": "presenting-camera.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the 'you' line.",
      "text": "[You can save a bucket of water a day.]",
      "explanation": "One person.",
      "form": "tap"
    },
    {
      "id": "presenting-camera.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Good for the ear or not?",
      "columns": [
        "good",
        "hard to follow"
      ],
      "rows": [
        {
          "label": "You can save a bucket a day.",
          "answer": [
            0
          ]
        },
        {
          "label": "A 47.3% reduction in consumption.",
          "answer": [
            1
          ]
        },
        {
          "label": "Turn off the tap.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Ear.",
      "form": "table"
    },
    {
      "id": "presenting-camera.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which part?",
      "columns": [
        "hook",
        "the idea",
        "call to action"
      ],
      "rows": [
        {
          "label": "Most wasted water goes down one pipe.",
          "answer": [
            0
          ]
        },
        {
          "label": "Turn off the tap while you brush.",
          "answer": [
            1
          ]
        },
        {
          "label": "Tonight, try it.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Parts.",
      "form": "table"
    },
    {
      "id": "presenting-camera.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good habit or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "recording and watching yourself",
          "answer": [
            0
          ]
        },
        {
          "label": "ten ideas in one minute",
          "answer": [
            1
          ]
        },
        {
          "label": "pausing before key points",
          "answer": [
            0
          ]
        },
        {
          "label": "reading long sentences from notes",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "presenting-camera.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the three words: one thing you ask the audience to do.",
      "fields": [
        {
          "answers": [
            "call to action"
          ],
          "format": "text"
        }
      ],
      "explanation": "*call to action*.",
      "form": "fix"
    },
    {
      "id": "presenting-camera.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "You can save a bucket of water a day."
      ],
      "explanation": "For the ear.",
      "form": "fix"
    },
    {
      "id": "presenting-camera.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it for the ear and type it: *Utilise water optimally.* (start *Use*)",
      "fields": [
        {
          "answers": [
            "Use water carefully.",
            "Use less water.",
            "Use water wisely."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Simple.",
      "form": "fix"
    },
    {
      "id": "presenting-camera.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Round it and type it: *47.3% of people* (start *Nearly*)",
      "fields": [
        {
          "answers": [
            "Nearly half of people",
            "Nearly half of people.",
            "Nearly half"
          ],
          "format": "text"
        }
      ],
      "explanation": "Rounded.",
      "form": "fix"
    },
    {
      "id": "presenting-camera.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Tonight, turn off the tap while you brush."
      ],
      "explanation": "Call to action.",
      "form": "fix"
    },
    {
      "id": "presenting-camera.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Write a call to action and type it: (turn off the tap tonight; start *Tonight*)",
      "fields": [
        {
          "answers": [
            "Tonight, when you brush, turn off the tap.",
            "Tonight, turn off the tap while you brush.",
            "Tonight, try turning off the tap."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "One action.",
      "form": "fix"
    },
    {
      "id": "presenting-camera.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is a hook, and when do you need it? [2]",
      "modelAnswer": "An opening that makes people keep watching.\nIn the first five seconds.",
      "form": "short"
    },
    {
      "id": "presenting-camera.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What does writing for the ear mean? [2]",
      "modelAnswer": "Short sentences and simple words.\nRounded numbers, and repeating the key point.",
      "form": "short"
    },
    {
      "id": "presenting-camera.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three tips for presenting to a camera. [3]",
      "modelAnswer": "Look at the lens and talk to one person, using you.\nSpeak a little slower, with pauses.\nOne idea, then the point again and one action.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

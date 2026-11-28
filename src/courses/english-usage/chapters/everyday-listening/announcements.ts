import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 12 (Listening). Station and airport announcements: numbers, places, times, changes.

export const announcements: Topic = {
  id: "announcements",
  ...usageLesson("announcements", {
    title: "Announcements: which platform, how late?",
    summary: "Catching what matters in a station or airport announcement: the train or flight, the platform or gate, the time, and any change (running late by, rescheduled, cancelled, change of platform); the phrases announcements use (is expected to arrive, passengers are requested to, we regret the inconvenience, final call); and listening for numbers, with a sample station announcement to play in different accents.",
    workshop: "Play the announcement (as many times as you like), then answer. It stays one tap away at the top.",
    notes: [
      {
        heading: "Listen for four things",
        text: "Announcements are fast and full of polite words. Most of them don't matter. Listen for:\n1. **Which** train or flight (number, name, destination)\n2. **Where**: platform or gate\n3. **When**: the time, or how late\n4. **Any change**: delayed, cancelled, a different platform\nIf you miss it, announcements are usually repeated, often in more than one language.",
      },
      {
        heading: "Phrases you'll hear",
        text: "- **is expected to arrive at** 6:40 = should arrive at 6:40\n- **is running late by** 30 minutes = will be 30 minutes late\n- **has been rescheduled to** 9 pm = the new time is 9 pm\n- **will now depart from platform 4** = a change of platform\n- **passengers are requested to** … = please …\n- **we regret the inconvenience** = sorry (it doesn't change anything)\n- **final call** = last chance to board",
      },
      {
        heading: "Numbers are the hard part",
        tone: "tip",
        text: "Train numbers are often read digit by digit (*one two three four five*), times as *six forty* or *six-forty pm*, and platforms as *platform four*. Before it plays, think: *what number am I waiting for?* Then listen only for that. (For saying numbers yourself, see Unit 2.)",
      },
      {
        heading: "About these voices",
        tone: "example",
        text: "The announcements here are read by your device's voice, so they're clearer than many real ones. Try the different accents, and use **Slower** at first. Then practise at full speed: real stations are noisy and fast.",
      },
    ],
    sheet: {
      definitions: [
        { term: "is running late by", meaning: "Will be that much late." },
        { term: "rescheduled to", meaning: "Has a new time." },
        { term: "passengers are requested to", meaning: "Please…" },
        { term: "final call", meaning: "Last chance to board." },
      ],
      points: ["Which, where, when, any change.", "Polite phrases rarely matter.", "Decide which number you're waiting for."],
      mistakes: ["listening to every word", "missing a platform change", "mixing up the train number and the time"],
      tip: "Play it once for the change, once for the numbers.",
    },
    listen: {
      title: "Announcement at Kottayam station",
      intro: "Play the announcement. Listen for the train, the platform, the time and any change.",
      rate: 0.88,
      lines: [
        "Attention, please.",
        "Train number one two three four five, the Coastal Express to Kollam, is running late by thirty minutes.",
        "It is now expected to arrive at six forty pm.",
        "Please note: the train will now depart from platform four, not platform two.",
        "Passengers are requested to move to platform four. We regret the inconvenience.",
      ],
    },
    choose: [
      { name: "late", question: "How late is the Coastal Express?", right: ["30 minutes", "Yes: *running late by thirty minutes*."], wrong: [["13 minutes", "Listen again: thirty."], ["40 minutes", "*Forty* was in the time: six forty."], ["It's on time.", "It's late."]] },
      { name: "platform", question: "Which platform should passengers go to now?", right: ["platform 4", "Yes: *will now depart from platform four*."], wrong: [["platform 2", "That was the old platform."], ["platform 5", "Five was in the train number."], ["platform 1", "Not mentioned."]] },
      { name: "time", question: "When is the train now expected?", right: ["6:40 pm", "Yes: *six forty pm*."], wrong: [["6:14 pm", "Listen again: six forty."], ["4:40 pm", "Six forty."], ["7:10 pm", "Not mentioned."]] },
    ],
    teach: {
      prompt: "Teach it: how do you catch what matters in an announcement?",
      model: "Don't try to follow every word. Listen for four things: which train or flight, where (the platform or gate), when (the time or how late), and any change, like a new platform or a cancellation. Know the phrases: running late by means that much late, rescheduled to means a new time, passengers are requested to means please, and final call means last chance. Decide which number you're waiting for before the announcement starts.",
    },
    exam: {
      sort: { question: "What does each phrase tell you?", columns: ["a delay", "a change of place", "last chance"], rows: [["is running late by 20 minutes", 0], ["will now depart from gate 12", 1], ["final call", 2], ["has been rescheduled to 9 pm", 0]], why: "Announcement phrases." },
      tap: { question: "Tap the words that tell you the new platform.", text: "The train will now depart from [platform four], not platform two.", why: "The change: *platform four*." },
      fix: { question: "From the announcement: where was the train going? Type the city.", answers: ["Kollam"], why: "*the Coastal Express to Kollam*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "announcements.p-plat",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Listen to the announcement. Which platform?",
      "options": [
        {
          "text": "platform 8",
          "feedback": "No."
        },
        {
          "text": "platform 3",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "platform 30",
          "feedback": "No."
        },
        {
          "text": "platform 13",
          "feedback": "Listen again: three."
        }
      ],
      "say": "The train to Chennai will leave from platform three."
    },
    {
      "id": "announcements.p-gate",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Listen to the announcement. Which gate?",
      "options": [
        {
          "text": "gate 21",
          "feedback": "No."
        },
        {
          "text": "gate 20",
          "feedback": "Twelve, not twenty."
        },
        {
          "text": "gate 2",
          "feedback": "Twelve."
        },
        {
          "text": "gate 12",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "say": "Flight six E four five six to Mumbai is now boarding at gate twelve."
    },
    {
      "id": "announcements.p-late",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Listen to the announcement. How late is the train?",
      "options": [
        {
          "text": "4 minutes",
          "feedback": "No."
        },
        {
          "text": "45 minutes",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "15 minutes",
          "feedback": "Forty-five."
        },
        {
          "text": "on time",
          "feedback": "It's late."
        }
      ],
      "say": "The Malabar Express is running late by forty-five minutes."
    },
    {
      "id": "announcements.p-cancel",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Listen to the announcement. What has happened to the train?",
      "options": [
        {
          "text": "It's late.",
          "feedback": "Listen again."
        },
        {
          "text": "It's changed platform.",
          "feedback": "No."
        },
        {
          "text": "It's cancelled.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's arrived.",
          "feedback": "No."
        }
      ],
      "say": "We regret to inform passengers that the eight fifteen train to Ernakulam has been cancelled."
    },
    {
      "id": "announcements.p-time",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Listen to the announcement. What is the new time?",
      "options": [
        {
          "text": "3:30 pm",
          "feedback": "Nine."
        },
        {
          "text": "7:30 pm",
          "feedback": "Nine."
        },
        {
          "text": "9:13 pm",
          "feedback": "Thirty."
        },
        {
          "text": "9:30 pm",
          "correct": true,
          "feedback": "Yes: rescheduled to nine thirty."
        }
      ],
      "say": "The flight to Delhi has been rescheduled to nine thirty pm."
    },
    {
      "id": "announcements.p-final",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Listen to the announcement. What does it mean for you if you're on this flight?",
      "options": [
        {
          "text": "Go to the gate now: it's the last chance.",
          "correct": true,
          "feedback": "Yes: final call."
        },
        {
          "text": "Wait for another announcement.",
          "feedback": "No: go now."
        },
        {
          "text": "The flight has left.",
          "feedback": "Not yet."
        },
        {
          "text": "The flight is cancelled.",
          "feedback": "No."
        }
      ],
      "say": "This is the final call for flight A I five zero two to Dubai. Please proceed to gate seven immediately."
    },
    {
      "id": "announcements.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the platform number.",
      "text": "The train will depart from platform [six].",
      "explanation": "Six.",
      "form": "tap"
    },
    {
      "id": "announcements.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap how late the train is.",
      "text": "The train is running late by [twenty minutes].",
      "explanation": "Twenty minutes.",
      "form": "tap"
    },
    {
      "id": "announcements.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the new platform.",
      "text": "This train will now leave from [platform one], not platform three.",
      "explanation": "The change.",
      "form": "tap"
    },
    {
      "id": "announcements.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the words that mean sorry.",
      "text": "The flight is delayed. [We regret the inconvenience].",
      "explanation": "A polite sorry.",
      "form": "tap"
    },
    {
      "id": "announcements.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the new departure time.",
      "text": "Flight 6E 203 has been rescheduled to [10:45 pm].",
      "explanation": "The new time.",
      "form": "tap"
    },
    {
      "id": "announcements.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap what passengers must do.",
      "text": "Passengers are requested to [keep their tickets ready] for checking.",
      "explanation": "The action.",
      "form": "tap"
    },
    {
      "id": "announcements.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Delay or cancellation?",
      "columns": [
        "delay",
        "cancellation"
      ],
      "rows": [
        {
          "label": "running late by 10 minutes",
          "answer": [
            0
          ]
        },
        {
          "label": "has been cancelled",
          "answer": [
            1
          ]
        },
        {
          "label": "expected 30 minutes late",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Late or not running at all.",
      "form": "table"
    },
    {
      "id": "announcements.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Which of the four things?",
      "columns": [
        "which train",
        "where",
        "when"
      ],
      "rows": [
        {
          "label": "the Coastal Express",
          "answer": [
            0
          ]
        },
        {
          "label": "platform four",
          "answer": [
            1
          ]
        },
        {
          "label": "six forty pm",
          "answer": [
            2
          ]
        },
        {
          "label": "gate nine",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Which, where, when.",
      "form": "table"
    },
    {
      "id": "announcements.p-sort-d",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "What does the phrase tell you?",
      "columns": [
        "a new time",
        "last chance",
        "please"
      ],
      "rows": [
        {
          "label": "has been rescheduled to",
          "answer": [
            0
          ]
        },
        {
          "label": "final call",
          "answer": [
            1
          ]
        },
        {
          "label": "passengers are requested to",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Announcement phrases.",
      "form": "table"
    },
    {
      "id": "announcements.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the plain English for *final call*.",
      "fields": [
        {
          "answers": [
            "last chance",
            "last chance to board",
            "last call"
          ],
          "format": "text"
        }
      ],
      "explanation": "Last chance to board.",
      "form": "fix"
    },
    {
      "id": "announcements.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "*The train is running late by fifteen minutes.* How late? Type the number of minutes.",
      "fields": [
        {
          "answers": [
            "15",
            "fifteen",
            "15 minutes",
            "fifteen minutes"
          ],
          "format": "text"
        }
      ],
      "explanation": "15.",
      "form": "fix"
    },
    {
      "id": "announcements.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "*Flight 6E 482 is now boarding at gate twelve.* Type the gate number.",
      "fields": [
        {
          "answers": [
            "12",
            "twelve"
          ],
          "format": "text"
        }
      ],
      "explanation": "12.",
      "form": "fix"
    },
    {
      "id": "announcements.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the plain English for *rescheduled*.",
      "fields": [
        {
          "answers": [
            "given a new time",
            "moved to a new time",
            "changed time",
            "new time"
          ],
          "format": "text"
        }
      ],
      "explanation": "A new time.",
      "form": "fix"
    },
    {
      "id": "announcements.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "*The 7:20 to Kochi will now leave from platform five, not platform two.* Type the new platform number.",
      "fields": [
        {
          "answers": [
            "5",
            "five"
          ],
          "format": "text"
        }
      ],
      "explanation": "5.",
      "form": "fix"
    },
    {
      "id": "announcements.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "*The Coastal Express to Kollam is running late by thirty minutes and is now expected at six forty.* Type where the train is going.",
      "fields": [
        {
          "answers": [
            "Kollam"
          ],
          "format": "text"
        }
      ],
      "explanation": "Kollam.",
      "form": "fix"
    },
    {
      "id": "announcements.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What four things should you listen for in an announcement? [2]",
      "modelAnswer": "Which train or flight, and where (platform or gate).\nWhen (the time or how late), and any change.",
      "form": "short"
    },
    {
      "id": "announcements.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What do *running late by* and *rescheduled to* mean? [2]",
      "modelAnswer": "Running late by means it will be that much late.\nRescheduled to means it has a new time.",
      "form": "short"
    },
    {
      "id": "announcements.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why do numbers make announcements hard, and how can you prepare? [3]",
      "modelAnswer": "Train numbers, times and platforms all come quickly, close together.\nDecide which number you're waiting for before it starts.\nThen listen only for that, and listen to the repeat.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

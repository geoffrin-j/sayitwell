import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 1 (Everyday words and phrases). Daily actions at home, learnt as phrases.

export const homeWords: Topic = {
  id: "home-words",
  ...usageLesson("home-words", {
    title: "At home: switch on the fan, do the dishes",
    summary: "Phrases for daily life at home, learnt as whole pieces: switch on / switch off (the fan, the light, the TV), do the dishes, do the washing, take a shower, tidy the room and I need some water; and slips that come from translating word by word: open the fan, close the light, wash the vessels and take bath.",
    notes: [
      {
        heading: "Five key phrases",
        text: "1. **switch on / switch off** the fan, the light, the TV\n2. **do the dishes** = wash the plates and pots\n3. **take a shower** / **have a bath**\n4. **tidy the room** = put things in their places\n5. **I need some water.** / **Could I have some water?**",
      },
      {
        heading: "A morning at home",
        tone: "example",
        text: "I wake up at six. I **switch on the fan** and **make tea**. Then I **take a shower** and **get dressed**. After breakfast, my brother **does the dishes** and I **tidy the room**. Before I leave, I **switch off the lights**.",
      },
      {
        heading: "More useful pairs",
        text: "- **make** tea, breakfast, the bed\n- **do** the washing (clothes), the shopping, the cleaning\n- **cook** dinner, rice, curry\n- **get** up, dressed, ready\n- **put** the milk **in** the fridge",
      },
      {
        heading: "Don't translate word by word",
        tone: "tip",
        text: "Some phrases come from Indian languages and sound odd in English:\n- *open the fan / open the light* → **switch on** the fan / the light\n- *close the TV* → **switch off** the TV\n- *wash the vessels* → **do the dishes** / **wash the pots and pans**\nMachines and lights are **switched on** or **turned on**; doors and windows are **opened**.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Please open the fan.* → **Please switch on the fan.**\n- *Close the light before you sleep.* → **Switch off the light before you sleep.**\n- *I will take bath.* → **I'll take a bath.** / **I'll have a shower.**\n- *Amma is washing vessels.* → **Amma is doing the dishes.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "switch on / off", meaning: "The fan, the light, the TV (not open / close)." },
        { term: "do the dishes", meaning: "Wash the plates and pots." },
        { term: "take a shower / have a bath", meaning: "Wash yourself (with a)." },
        { term: "tidy the room", meaning: "Put things in their places." },
      ],
      points: ["Learn the verb and the word together.", "Machines are switched on; doors are opened.", "take a bath, not take bath."],
      mistakes: ["open the fan", "close the light", "take bath", "wash vessels"],
      tip: "Name three things you do at home today, in English, out loud.",
    },
    choose: [
      { name: "fan", question: "It's hot. What do you say?", right: ["Could you switch on the fan, please?", "Yes."], wrong: [["Could you open the fan, please?", "Fans are *switched on*."], ["Could you start the fan open?", "Not natural."], ["Could you fan on, please?", "Not natural."]] },
      { name: "dishes", question: "After dinner, someone washes the plates and pots. They:", right: ["do the dishes", "Yes."], wrong: [["wash the vessels", "Indian English: *do the dishes*."], ["make the dishes", "*make* is for cooking."], ["clean the plates up off", "Not natural."]] },
      { name: "bath", question: "Which is correct?", right: ["I'll take a shower before work.", "Yes."], wrong: [["I'll take shower before work.", "Needs *a*."], ["I'll do shower before work.", "*take a shower*."], ["I'll make a bath before work.", "*take / have a bath*."]] },
    ],
    speak: {
      prompt: "Listen, then say each line. Then say three things you do at home every morning.",
      lines: ["Could you switch on the fan, please?", "I'll do the dishes.", "I'm going to take a shower.", "Please tidy your room.", "Could I have some water?"],
    },
    orders: [
      { name: "ord1", question: "Put the words in order.", answers: ["Please switch off the light."], why: "Lights are *switched off*." },
      { name: "ord2", question: "Put the words in order.", answers: ["I do the dishes after dinner.", "After dinner I do the dishes."], why: "*do the dishes*." },
    ],
    message: {
      prompt: "A note for a new flatmate. Tap every sentence with a **mistake**. There are 4.",
      segments: [
        ok("Welcome to the flat!", "Correct.", true),
        err(1, "Please close the lights when you go out.", "**switch off the lights**."),
        err(2, "We take turns to wash the vessels.", "**do the dishes**."),
        ok("Put the milk in the fridge, please.", "Correct."),
        err(3, "The water heater is slow, so open it ten minutes before you take bath.", "**switch it on** … **take a bath**."),
        ok("Let's tidy the kitchen on Sundays.", "Correct."),
        err(4, "Don't open the AC at night; it's very cold.", "**Don't switch on the AC**."),
      ],
      ideas: ["close the lights → switch off", "wash the vessels → do the dishes", "open it… take bath → switch it on… take a bath", "open the AC → switch on"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *Please open the fan.*", answers: ["Please switch on the fan.", "Please turn on the fan.", "Please switch the fan on.", "Please turn the fan on."], why: "*switch on*." },
      { name: "fix2", question: "Correct the sentence and type it: *I will take bath now.*", answers: ["I will take a bath now.", "I'll take a bath now.", "I will have a bath now.", "I'll have a bath now.", "I'll take a shower now.", "I will take a shower now."], why: "*take a bath*." },
    ],
    teach: {
      prompt: "Teach it: how should you learn words for daily life at home?",
      model: "Learn the verb and the word together, as one piece: switch on the fan, switch off the light, do the dishes, take a shower, tidy the room, make tea, do the washing. Don't translate word by word: in English you don't open a fan or close a light; machines and lights are switched on and off, and doors and windows are opened. Remember the a in take a bath.",
    },
    exam: {
      sort: { question: "switch on or open?", columns: ["switch on", "open"], rows: [["the fan", 0], ["the window", 1], ["the TV", 0], ["the door", 1]], why: "Machines and lights: switch on; doors and windows: open." },
      tap: { question: "Tap the wrong word.", text: "Can you [open] the light? It's dark.", why: "*switch on*." },
      fix: { question: "Correct the sentence and type it: *My sister is washing the vessels.*", answers: ["My sister is doing the dishes.", "My sister is washing the dishes.", "My sister is washing up."], why: "*doing the dishes*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "home-words.p-light",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "It's getting dark. What do you say?",
      "options": [
        {
          "text": "Could you open the light?",
          "feedback": "Lights are *switched on*."
        },
        {
          "text": "Could you switch on the light?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Could you start the light?",
          "feedback": "Not natural."
        },
        {
          "text": "Could you light on?",
          "feedback": "Not natural."
        }
      ]
    },
    {
      "id": "home-words.p-tv",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Before you go to bed, you ___ the TV.",
      "options": [
        {
          "text": "switch off",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "close",
          "feedback": "*switch off*."
        },
        {
          "text": "shut down open",
          "feedback": "Not natural."
        },
        {
          "text": "put off",
          "feedback": "That means postpone."
        }
      ]
    },
    {
      "id": "home-words.p-window",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "It's hot and stuffy. Which is correct?",
      "options": [
        {
          "text": "Please start the window.",
          "feedback": "Not natural."
        },
        {
          "text": "Please switch on the window.",
          "feedback": "Windows are *opened*."
        },
        {
          "text": "Please turn on the window.",
          "feedback": "Windows are *opened*."
        },
        {
          "text": "Please open the window.",
          "correct": true,
          "feedback": "Yes: windows are opened."
        }
      ]
    },
    {
      "id": "home-words.p-dishes",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "After lunch, who will wash the plates? Natural question:",
      "options": [
        {
          "text": "Who's cleaning the dishes up off?",
          "feedback": "Not natural."
        },
        {
          "text": "Who's doing the dishes?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Who's washing the vessels?",
          "feedback": "Indian English."
        },
        {
          "text": "Who's making the dishes?",
          "feedback": "*make* = cook."
        }
      ]
    },
    {
      "id": "home-words.p-bath",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I usually take bath at night.",
          "feedback": "Needs *a*."
        },
        {
          "text": "I usually do bath at night.",
          "feedback": "Not natural."
        },
        {
          "text": "I usually make a bath at night.",
          "feedback": "Not natural."
        },
        {
          "text": "I usually have a bath at night.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "home-words.p-make",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which pair is right?",
      "options": [
        {
          "text": "do tea",
          "feedback": "*make tea*."
        },
        {
          "text": "make the bed",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "make the dishes",
          "feedback": "*do the dishes*."
        },
        {
          "text": "do the bed",
          "feedback": "*make the bed*."
        }
      ]
    },
    {
      "id": "home-words.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "Please [open] the fan, it's hot.",
      "explanation": "*switch on*.",
      "form": "tap"
    },
    {
      "id": "home-words.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "Don't forget to [close] the light.",
      "explanation": "*switch off*.",
      "form": "tap"
    },
    {
      "id": "home-words.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the missing-word mistake.",
      "text": "I'll take [bath] after dinner.",
      "explanation": "*a bath*.",
      "form": "tap"
    },
    {
      "id": "home-words.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word to change.",
      "text": "Amma is washing the [vessels].",
      "explanation": "*doing the dishes* / *washing the pots*.",
      "form": "tap"
    },
    {
      "id": "home-words.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "Who will [make] the washing today?",
      "explanation": "*do the washing*.",
      "form": "tap"
    },
    {
      "id": "home-words.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "[Open] the AC; the room is very warm.",
      "explanation": "*Switch on* / *Turn on*.",
      "form": "tap"
    },
    {
      "id": "home-words.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "switch on or open?",
      "columns": [
        "switch on",
        "open"
      ],
      "rows": [
        {
          "label": "the light",
          "answer": [
            0
          ]
        },
        {
          "label": "the door",
          "answer": [
            1
          ]
        },
        {
          "label": "the fan",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Machines and lights: switch on.",
      "form": "table"
    },
    {
      "id": "home-words.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "make or do?",
      "columns": [
        "make",
        "do"
      ],
      "rows": [
        {
          "label": "___ tea",
          "answer": [
            0
          ]
        },
        {
          "label": "___ the dishes",
          "answer": [
            1
          ]
        },
        {
          "label": "___ the bed",
          "answer": [
            0
          ]
        },
        {
          "label": "___ the shopping",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "make tea, the bed; do the dishes, the shopping.",
      "form": "table"
    },
    {
      "id": "home-words.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Natural or translated word by word?",
      "columns": [
        "natural",
        "translated"
      ],
      "rows": [
        {
          "label": "switch off the TV",
          "answer": [
            0
          ]
        },
        {
          "label": "close the TV",
          "answer": [
            1
          ]
        },
        {
          "label": "do the dishes",
          "answer": [
            0
          ]
        },
        {
          "label": "wash the vessels",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Learn the English phrase as one piece.",
      "form": "table"
    },
    {
      "id": "home-words.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *Please close the fan.*",
      "fields": [
        {
          "answers": [
            "Please switch off the fan.",
            "Please turn off the fan.",
            "Please switch the fan off.",
            "Please turn the fan off."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*switch off*.",
      "form": "fix"
    },
    {
      "id": "home-words.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Could you switch on the fan?"
      ],
      "explanation": "Fans are *switched on*.",
      "form": "fix"
    },
    {
      "id": "home-words.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *I will take bath now.*",
      "fields": [
        {
          "answers": [
            "I will take a bath now.",
            "I'll take a bath now.",
            "I will have a bath now.",
            "I'll have a bath now.",
            "I'll take a shower now.",
            "I will take a shower now."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*a bath*.",
      "form": "fix"
    },
    {
      "id": "home-words.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *Who will make the dishes?*",
      "fields": [
        {
          "answers": [
            "Who will do the dishes?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*do the dishes*.",
      "form": "fix"
    },
    {
      "id": "home-words.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "I take a shower every morning.",
        "Every morning I take a shower."
      ],
      "explanation": "*take a shower*.",
      "form": "fix"
    },
    {
      "id": "home-words.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *Open the light and close the window.*",
      "fields": [
        {
          "answers": [
            "Switch on the light and close the window.",
            "Turn on the light and close the window.",
            "Switch the light on and close the window.",
            "Turn the light on and close the window."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Lights: *switch on*; windows: *close*.",
      "form": "fix"
    },
    {
      "id": "home-words.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two phrases for things you do at home in the morning. [2]",
      "modelAnswer": "I make tea (or I switch on the fan).\nI take a shower (or I tidy the room).",
      "form": "short"
    },
    {
      "id": "home-words.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is *open the fan* wrong in English? What's correct? [2]",
      "modelAnswer": "In English, machines and lights are switched on, not opened.\nSay switch on the fan; doors and windows are opened.",
      "form": "short"
    },
    {
      "id": "home-words.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Describe your evening at home in three sentences using phrases from the lesson. [3]",
      "modelAnswer": "I cook dinner (or make tea) when I get home.\nAfter dinner I do the dishes.\nBefore I sleep, I switch off the lights.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

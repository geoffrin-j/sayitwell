import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 27 (Casual: conversation skills). Telling a story aloud to friends.

export const storyAloud: Topic = {
  id: "story-aloud",
  ...usageLesson("story-aloud", {
    title: "You'll never guess what happened: telling a story aloud",
    summary: "Telling a funny or surprising story to friends so they want to hear the end: a hook first (You'll never guess what happened on the bus), only the scene-setting they need, what people said as direct speech (So he says, \"…\"), slowing down and pausing before the best moment, a short ending with how you felt, and slips like a long list of unimportant details, giving away the ending first, and stopping halfway through to correct every small fact.",
    workshop: "Spot the hook, trim the details, then tell your own story in about a minute with the coach.",
    notes: [
      {
        heading: "Start with a hook",
        text: "A spoken story needs a reason to listen, in the first line:\n- **You'll never guess what happened on the bus today.**\n- **The funniest thing happened at my cousin's wedding.**\n- **I had the worst morning.**\nThe hook promises something. Then you deliver it.",
      },
      {
        heading: "Set the scene, briefly",
        text: "Give only what the listener needs: **when, where, who**. *So I was at the bank yesterday, in a really long queue.* Skip details that don't matter to the story (the colour of the bus, what you had for breakfast) unless they become important later.",
      },
      {
        heading: "Make people speak",
        text: "Stories come alive when people speak:\n- **So the manager says, \"Sir, this is the ladies' queue.\"**\n- **And I'm like, \"Oh no.\"** (very casual)\nIn casual storytelling, people often switch to the **present tense** for the exciting part: *So I'm standing there, and this man walks up…* That's fine with friends; in writing and formal reports, stay in the past.",
      },
      {
        heading: "Slow down for the best bit",
        text: "Speed up through the setting, then **slow down and pause** just before the surprise: *And then… the door opens… and it's my teacher.* End quickly: what happened and how you felt. *I've never been so embarrassed in my life.* Then stop, and let them react.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- Giving the ending first: *I lost my phone, but I found it. So yesterday…*\n- Every small fact: *It was Tuesday, no, Wednesday, around 4:10, maybe 4:15…*\n- No hook: starting with *So, yesterday morning I woke up at six…*\n- Mixing tenses by accident in the middle of a sentence: pick past, or the present for the exciting part, and stay there\n- Going on after the ending: stop and let them laugh",
      },
    ],
    sheet: {
      definitions: [
        { term: "hook", meaning: "A first line that makes people want to hear the story." },
        { term: "direct speech", meaning: "What someone said, in their words: *So he says, \"…\"*" },
        { term: "punchline", meaning: "The surprising or funny moment at the end." },
      ],
      points: ["Hook first.", "Only the scene they need.", "Let people speak; slow down before the best bit; end fast."],
      mistakes: ["giving the ending away", "too many small facts", "going on after the ending"],
      tip: "Pause before the surprise.",
    },
    choose: [
      { name: "hook", question: "Best first line for a funny story about a lost suitcase?", right: ["You won't believe what happened to my suitcase.", "Yes: it promises something."], wrong: [["So I woke up at six that day.", "No hook."], ["I lost my suitcase but found it.", "Gives the ending away."], ["Suitcases are useful.", "Not a story."]] },
      { name: "detail", question: "Which detail can you cut from a story about a cow on the railway track?", right: ["the brand of your water bottle", "Yes: it doesn't matter."], wrong: [["that the train stopped suddenly", "That's the story."], ["where the train was", "Part of the scene."], ["what the driver said", "That brings it to life."]] },
      { name: "pause", question: "Where should you slow down and pause?", right: ["just before the surprise", "Yes."], wrong: [["at the very start", "Speed through the setting."], ["after the ending", "Stop and let them react."], ["nowhere", "A pause builds the moment."]] },
    ],
    fixes: [
      { name: "says", question: "Correct it and type it: *Then he told, \"Please wait here.\"*", answers: ["Then he said, \"Please wait here.\"", "Then he says, \"Please wait here.\""], why: "*said* before the words; *told* needs a person." },
    ],
    talk: {
      task: "Tell a friend a **short, surprising or funny story** that really happened to you (or someone you know), in about **one minute**. Start with a hook.",
      seconds: [40, 80],
      ideas: "story",
      cues: [
        { label: "Hook", hint: "*You'll never guess what happened…*" },
        { label: "Scene", hint: "when, where, who: one or two sentences" },
        { label: "Someone speaks", hint: "*So she says, \"…\"*" },
        { label: "The best bit", hint: "*But then… / Suddenly…*: slow down" },
        { label: "End", hint: "what happened and how you felt" },
      ],
      parts: [
        { label: "A hook", pattern: /\b(?:never guess|won't believe|funniest|strangest|worst|best thing|craziest)\b/i, missing: "No hook heard: start with something like *You'll never guess what happened…*" },
        { label: "Someone speaking", pattern: /\b(?:says|said|asked|shouted|goes)\b/i, missing: "Nobody speaks in the story: add what someone said." },
      ],
      checklist: ["My first line was a hook.", "I gave only the scene the story needed.", "Someone spoke in the story.", "I slowed down before the best bit.", "I ended quickly and said how I felt."],
      model: ["You'll never guess what happened on the bus last Monday.", "I was going to college in Kottayam, and the bus was packed.", "A man next to me was holding a big cardboard box on his lap. Every few minutes, the box moved.", "So I asked him, \"Sorry, what's in the box?\" And he said, very calmly, \"My grandmother's hen.\"", "But then, just as we stopped at the market, the lid opened, and the hen jumped out and ran down the bus.", "Everyone was laughing and trying to catch it. In the end, the conductor caught it near the door.", "I was so surprised that I nearly missed my stop."],
    },
    teach: {
      prompt: "Teach it: how do you tell a good story aloud?",
      model: "Start with a hook, like You'll never guess what happened, so people want to listen. Give only the scene they need: when, where and who. Let people speak in the story with direct speech, like So he said, Please wait here. Speed through the setting, then slow down and pause just before the surprise. End quickly with what happened and how you felt, then stop and let them react. Don't give the ending away at the start.",
    },
    exam: {
      sort: { question: "Keep it in the story or cut it?", columns: ["keep", "cut"], rows: [["You'll never guess what happened.", 0], ["It was 4:10, or maybe 4:12…", 1], ["So she says, \"Is this yours?\"", 0], ["My bag was blue, a dark blue, I think.", 1]], why: "Keep what makes the story; cut what doesn't matter." },
      tap: { question: "Tap the part that gives the ending away.", text: "[I lost my phone, but I found it.] So yesterday I was at the station…", why: "Save the ending." },
      fix: { question: "Type the missing word: *So the conductor ___, \"Tickets, please.\"* (past tense)", answers: ["said"], why: "*said* + the words.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "story-aloud.p-hook",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is a good hook?",
      "options": [
        {
          "text": "So I woke up at six.",
          "feedback": "No hook."
        },
        {
          "text": "Banks are open till four.",
          "feedback": "Not a story."
        },
        {
          "text": "I went to the bank and it was fine.",
          "feedback": "Gives it away."
        },
        {
          "text": "The strangest thing happened at the bank today.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "story-aloud.p-scene",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How much scene-setting does a spoken story need?",
      "options": [
        {
          "text": "only when, where and who the story needs",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "none at all",
          "feedback": "They need some."
        },
        {
          "text": "every detail you remember",
          "feedback": "Too much."
        },
        {
          "text": "the whole day from the start",
          "feedback": "Too much."
        }
      ]
    },
    {
      "id": "story-aloud.p-speech",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which line brings the story to life?",
      "options": [
        {
          "text": "So the conductor says, \"Madam, this is the ladies' seat.\"",
          "correct": true,
          "feedback": "Yes: direct speech."
        },
        {
          "text": "Conductors are strict.",
          "feedback": "Not part of the story."
        },
        {
          "text": "The conductor told something.",
          "feedback": "Vague, and *told* needs a person."
        },
        {
          "text": "There was a conductor.",
          "feedback": "Flat."
        }
      ]
    },
    {
      "id": "story-aloud.p-present",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Friends often switch to the present tense in the exciting part: *So I'm standing there…* Where should you **not** do this?",
      "options": [
        {
          "text": "on a casual call",
          "feedback": "It's fine there."
        },
        {
          "text": "with friends",
          "feedback": "It's fine there."
        },
        {
          "text": "in a written report",
          "correct": true,
          "feedback": "Yes: stay in the past there."
        },
        {
          "text": "in a funny story",
          "feedback": "It's fine there."
        }
      ]
    },
    {
      "id": "story-aloud.p-pause",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Where should you pause?",
      "options": [
        {
          "text": "after the ending, for a minute",
          "feedback": "End quickly."
        },
        {
          "text": "in the first word",
          "feedback": "No."
        },
        {
          "text": "after every sentence equally",
          "feedback": "Pace changes."
        },
        {
          "text": "just before the surprise",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "story-aloud.p-end",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "How should a spoken story end?",
      "options": [
        {
          "text": "quickly: what happened and how you felt, then stop",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "with a long summary",
          "feedback": "Too slow."
        },
        {
          "text": "by starting another story at once",
          "feedback": "Let them react."
        },
        {
          "text": "by repeating the whole story",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "story-aloud.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the part that gives the ending away.",
      "text": "[We missed the train, but we got there.] So on Friday we left home at six…",
      "explanation": "Save the ending.",
      "form": "tap"
    },
    {
      "id": "story-aloud.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the hook.",
      "text": "[You'll never guess who I met at the airport.] I was waiting for my bag…",
      "explanation": "A hook promises something.",
      "form": "tap"
    },
    {
      "id": "story-aloud.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the detail you can cut.",
      "text": "The bus was packed, [the seats were blue, a nice blue,] and then a goat got on.",
      "explanation": "It doesn't matter to the story.",
      "form": "tap"
    },
    {
      "id": "story-aloud.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong verb.",
      "text": "Then the manager [told], \"Please come back tomorrow.\"",
      "explanation": "*said*, before the words.",
      "form": "tap"
    },
    {
      "id": "story-aloud.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the place to slow down and pause.",
      "text": "So I opened the door, [and standing there was…] my old teacher.",
      "explanation": "Before the surprise.",
      "form": "tap"
    },
    {
      "id": "story-aloud.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the unneeded correction.",
      "text": "It was at four, [no, ten past four, or maybe quarter past,] and the lights went out.",
      "explanation": "Small facts slow it down.",
      "form": "tap"
    },
    {
      "id": "story-aloud.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Keep it in or cut it?",
      "columns": [
        "keep",
        "cut"
      ],
      "rows": [
        {
          "label": "You won't believe what happened.",
          "answer": [
            0
          ]
        },
        {
          "label": "It was 4:10, or maybe 4:12.",
          "answer": [
            1
          ]
        },
        {
          "label": "So she says, \"Is this yours?\"",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Keep what makes the story.",
      "form": "table"
    },
    {
      "id": "story-aloud.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which part of the story?",
      "columns": [
        "hook",
        "scene",
        "ending"
      ],
      "rows": [
        {
          "label": "The funniest thing happened yesterday.",
          "answer": [
            0
          ]
        },
        {
          "label": "I was at my cousin's wedding in Thrissur.",
          "answer": [
            1
          ]
        },
        {
          "label": "I've never laughed so much.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Hook, scene, ending.",
      "form": "table"
    },
    {
      "id": "story-aloud.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Fine with friends, or only in writing?",
      "columns": [
        "fine with friends",
        "better in writing"
      ],
      "rows": [
        {
          "label": "So I'm standing there, and this man walks up…",
          "answer": [
            0
          ]
        },
        {
          "label": "At 4 pm, a man approached the counter.",
          "answer": [
            1
          ]
        },
        {
          "label": "And I'm like, \"Oh no.\"",
          "answer": [
            0
          ]
        },
        {
          "label": "The incident was reported to the manager.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Casual storytelling differs from reports.",
      "form": "table"
    },
    {
      "id": "story-aloud.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the missing word in the hook: *You'll never ___ what happened.*",
      "fields": [
        {
          "answers": [
            "guess"
          ],
          "format": "text"
        }
      ],
      "explanation": "*You'll never guess…*",
      "form": "fix"
    },
    {
      "id": "story-aloud.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "You won't believe what happened today."
      ],
      "explanation": "A hook.",
      "form": "fix"
    },
    {
      "id": "story-aloud.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *Then he told, \"Please wait here.\"*",
      "fields": [
        {
          "answers": [
            "Then he said, \"Please wait here.\"",
            "Then he says, \"Please wait here.\""
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*said* before the words.",
      "form": "fix"
    },
    {
      "id": "story-aloud.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *Yesterday I go to the market and I see an elephant.* (past tense)",
      "fields": [
        {
          "answers": [
            "Yesterday I went to the market and I saw an elephant.",
            "Yesterday I went to the market and saw an elephant.",
            "Yesterday, I went to the market and I saw an elephant.",
            "Yesterday, I went to the market and saw an elephant."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Past tense in a report-style story.",
      "form": "fix"
    },
    {
      "id": "story-aloud.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "I've never been so embarrassed in my life."
      ],
      "explanation": "An ending with a feeling.",
      "form": "fix"
    },
    {
      "id": "story-aloud.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct it and type it: *She asked me that where is the station.*",
      "fields": [
        {
          "answers": [
            "She asked me where the station was.",
            "She asked me where the station is."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No *that*; normal word order.",
      "form": "fix"
    },
    {
      "id": "story-aloud.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two hooks for a spoken story. [2]",
      "modelAnswer": "You'll never guess what happened.\nThe funniest thing happened at the wedding.",
      "form": "short"
    },
    {
      "id": "story-aloud.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why use direct speech in a story? Give an example. [2]",
      "modelAnswer": "It brings the story to life.\nSo he says, \"Please wait here.\"",
      "form": "short"
    },
    {
      "id": "story-aloud.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three tips for the end of a spoken story. [3]",
      "modelAnswer": "Slow down and pause before the surprise.\nEnd quickly with what happened and how you felt.\nThen stop and let people react.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

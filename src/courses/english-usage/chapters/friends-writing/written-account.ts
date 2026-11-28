import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 10 (Sound-alikes and apostrophes), gap check 4. Writing what happened.

export const writtenAccount: Topic = {
  id: "written-account",
  ...usageLesson("written-account", {
    title: "Writing what happened",
    summary: "Writing a short account of something that happened, for a friend, a diary, a class or a post: a first sentence that sets the scene (when, where, who), events in order with time words, past tenses throughout (the past continuous for the background: It was raining and everyone was rushing), one surprising or difficult moment, how you felt, and an ending; one paragraph for the start, one for the main events, one for the end; and slips like switching to the present by accident, Then… then… then…, and an ending that just stops.",
    workshop: "Order the events, fix the tenses, then write about something that happened to you.",
    notes: [
      {
        heading: "Set the scene",
        text: "First sentence: **when, where, who**:\n- *Last Saturday, my brother and I took the early bus to Munnar.*\n- *On the first day of my new job, I arrived an hour early.*\nYou can add the background with *was / were …ing*: *It was raining, and the bus was full.*",
      },
      {
        heading: "Events in order, and a turning point",
        text: "- Time words: **first, then, after that, later, suddenly, in the end** (don't repeat *then* every time)\n- Past simple for each event: *We **got** off, **walked** to the waterfall and **took** photos.*\n- One **turning point**: something surprising or difficult: ***Suddenly**, the fog came down, and we couldn't see the path.*",
      },
      {
        heading: "Feelings and an ending",
        text: "- How you felt: *I was terrified. / We were so relieved.*\n- An ending: what happened in the end, and what you learnt or remember: *In the end, a tea-estate worker showed us the way down. I'll never forget his kindness.*",
      },
      {
        heading: "Paragraphs",
        text: "For 80–120 words, use **two or three paragraphs**: the start, the main events, the ending. A new paragraph tells the reader: *something new is happening*.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- Slipping into the present: *We got off, and then we see a monkey* → **we saw**\n- *Then… then… then… then…* → vary: **after that, later, suddenly**\n- *I didn't went* → **I didn't go**\n- No feelings: the reader can't feel anything either\n- Stopping without an ending",
      },
    ],
    sheet: {
      definitions: [{ term: "turning point", meaning: "The moment something changes or goes wrong." }],
      points: ["When, where, who first.", "Past tenses all through; varied time words.", "A turning point, feelings, an ending; 2–3 paragraphs."],
      mistakes: ["slipping into the present", "then, then, then", "no ending"],
      tip: "Read it again and check every verb is in the past.",
    },
    choose: [
      { name: "first", question: "Best first sentence for an account?", right: ["Last Saturday, my brother and I took the early bus to Munnar.", "Yes: when, where, who."], wrong: [["Then we saw a monkey.", "Starts in the middle."], ["Munnar is in Idukki district.", "A fact, not a scene."], ["I will tell a story now.", "Not needed."]] },
      { name: "tense", question: "Which keeps the past all through?", right: ["We got off the bus and saw a monkey on the wall.", "Yes."], wrong: [["We got off the bus and see a monkey on the wall.", "*saw*."], ["We get off the bus and saw a monkey.", "*got*."], ["We are getting off and saw a monkey.", "Mixed."]] },
      { name: "turn", question: "Which sentence is a turning point?", right: ["Suddenly, the fog came down, and we couldn't see the path.", "Yes."], wrong: [["We had breakfast.", "Ordinary."], ["The bus was blue.", "A detail."], ["We went home.", "An ending."]] },
    ],
    write: {
      ideas: "story",
      task: "Write about something that happened to you (80–120 words): a trip, a first day, a problem you solved, a surprise. Set the scene, tell the events in order, include a turning point and how you felt, and end clearly. Use two or three paragraphs.",
      target: [80, 120],
      frame: [
        { label: "Scene", hint: "*Last Saturday, … in …*" },
        { label: "Events", hint: "*First… After that… Suddenly…*" },
        { label: "Feelings", hint: "*I was… / We felt…*" },
        { label: "Ending", hint: "*In the end… I'll never forget…*" },
      ],
      checklist: ["When, where and who at the start.", "Every verb in the past.", "Time words that aren't all *then*.", "A turning point and my feelings.", "A clear ending, in two or three paragraphs."],
      model: ["Last Saturday, my brother and I took the early bus to Munnar. It was cold, and the hills were covered in mist.", "First, we walked to a waterfall and took photos. After that, we followed a narrow path up through the tea gardens. Suddenly, the fog came down, and we couldn't see the path at all. I was terrified, and my brother was very quiet.", "In the end, a tea-estate worker heard us calling and showed us the way down. We reached the bus stand at five, cold and relieved. I'll never forget his kindness."],
    },
    teach: {
      prompt: "Teach it: how do you write about something that happened?",
      model: "Start with the scene: when, where and who. Tell the events in order with time words like first, after that, suddenly and in the end, and don't repeat then every time. Keep every verb in the past, with was or were …ing for the background. Include a turning point, say how you felt, and finish with a clear ending. Use two or three paragraphs: the start, the main events and the end.",
    },
    exam: {
      sort: { question: "Start, middle or end?", columns: ["start", "middle", "end"], rows: [["Last Sunday, we drove to Kovalam.", 0], ["Suddenly, the car stopped.", 1], ["In the end, we got home at midnight.", 2], ["After that, we walked to a garage.", 1]], why: "Order." },
      tap: { question: "Tap the verb in the wrong tense.", text: "We reached the station at six, and then we [see] the train leaving.", why: "*saw*." },
      fix: { question: "Correct it and type it: *Yesterday I didn't went to work because I was sick.*", answers: ["Yesterday I didn't go to work because I was sick.", "Yesterday, I didn't go to work because I was sick."], why: "*didn't go*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "written-account.p-scene",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What should the first sentence of an account give?",
      "options": [
        {
          "text": "your opinion",
          "feedback": "Not first."
        },
        {
          "text": "a list of facts",
          "feedback": "No."
        },
        {
          "text": "when, where and who",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "the ending",
          "feedback": "Save it."
        }
      ]
    },
    {
      "id": "written-account.p-tense",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which keeps the past all through?",
      "options": [
        {
          "text": "We get off the bus and saw a monkey.",
          "feedback": "*got*."
        },
        {
          "text": "We got off the bus and see a monkey.",
          "feedback": "*saw*."
        },
        {
          "text": "We got off the bus and saw a monkey.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "We are getting off and saw a monkey.",
          "feedback": "Mixed."
        }
      ]
    },
    {
      "id": "written-account.p-turn",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which sentence is a turning point?",
      "options": [
        {
          "text": "We had breakfast.",
          "feedback": "Ordinary."
        },
        {
          "text": "Suddenly, the fog came down.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The bus was blue.",
          "feedback": "A detail."
        },
        {
          "text": "We went home.",
          "feedback": "An ending."
        }
      ]
    },
    {
      "id": "written-account.p-then",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What's wrong with *Then we walked. Then we ate. Then we left. Then…*?",
      "options": [
        {
          "text": "wrong tense",
          "feedback": "Tenses are fine."
        },
        {
          "text": "no subject",
          "feedback": "There is one."
        },
        {
          "text": "*then* is repeated too often",
          "correct": true,
          "feedback": "Yes: vary it."
        },
        {
          "text": "nothing",
          "feedback": "It gets dull."
        }
      ]
    },
    {
      "id": "written-account.p-background",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which sets the background?",
      "options": [
        {
          "text": "Then I fell.",
          "feedback": "An event."
        },
        {
          "text": "It was raining, and everyone was hurrying home.",
          "correct": true,
          "feedback": "Yes: was / were …ing."
        },
        {
          "text": "In the end, I got home.",
          "feedback": "Ending."
        },
        {
          "text": "I will go home.",
          "feedback": "Future."
        }
      ]
    },
    {
      "id": "written-account.p-paragraphs",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "How many paragraphs for a 100-word account?",
      "options": [
        {
          "text": "none",
          "feedback": "No."
        },
        {
          "text": "two or three",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "ten",
          "feedback": "Too many."
        },
        {
          "text": "one long block",
          "feedback": "Hard to read."
        }
      ]
    },
    {
      "id": "written-account.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the verb in the wrong tense.",
      "text": "We reached the station, and then we [see] the train leaving.",
      "explanation": "*saw*.",
      "form": "tap"
    },
    {
      "id": "written-account.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the turning point.",
      "text": "We walked up the hill. [Suddenly, it started to pour.]",
      "explanation": "A turning point.",
      "form": "tap"
    },
    {
      "id": "written-account.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the mistake.",
      "text": "I [didn't went] to work yesterday.",
      "explanation": "*didn't go*.",
      "form": "tap"
    },
    {
      "id": "written-account.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the feeling.",
      "text": "The dog ran at us, and [I was terrified].",
      "explanation": "A feeling.",
      "form": "tap"
    },
    {
      "id": "written-account.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the background sentence.",
      "text": "[It was raining, and the streets were empty.] I ran to the bus.",
      "explanation": "Background.",
      "form": "tap"
    },
    {
      "id": "written-account.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the ending.",
      "text": "We searched for an hour. [In the end, we found the keys in my bag.]",
      "explanation": "The ending.",
      "form": "tap"
    },
    {
      "id": "written-account.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Start, middle or end?",
      "columns": [
        "start",
        "middle",
        "end"
      ],
      "rows": [
        {
          "label": "Last Sunday, we drove to Kovalam.",
          "answer": [
            0
          ]
        },
        {
          "label": "Suddenly, the car stopped.",
          "answer": [
            1
          ]
        },
        {
          "label": "In the end, we got home at midnight.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Order.",
      "form": "table"
    },
    {
      "id": "written-account.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Past or not past?",
      "columns": [
        "past",
        "not past"
      ],
      "rows": [
        {
          "label": "saw",
          "answer": [
            0
          ]
        },
        {
          "label": "see",
          "answer": [
            1
          ]
        },
        {
          "label": "took",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Stay in the past.",
      "form": "table"
    },
    {
      "id": "written-account.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Background or event?",
      "columns": [
        "background (was …ing)",
        "event"
      ],
      "rows": [
        {
          "label": "It was getting dark.",
          "answer": [
            0
          ]
        },
        {
          "label": "A man knocked on the door.",
          "answer": [
            1
          ]
        },
        {
          "label": "People were waiting in a long queue.",
          "answer": [
            0
          ]
        },
        {
          "label": "The lights went out.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Background vs events.",
      "form": "table"
    },
    {
      "id": "written-account.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct it and type it: *Yesterday I go to the market.*",
      "fields": [
        {
          "answers": [
            "Yesterday I went to the market.",
            "Yesterday, I went to the market."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*went*.",
      "form": "fix"
    },
    {
      "id": "written-account.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Last Saturday, we went to Munnar."
      ],
      "explanation": "Setting the scene.",
      "form": "fix"
    },
    {
      "id": "written-account.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *Yesterday I didn't went to work because I was sick.*",
      "fields": [
        {
          "answers": [
            "Yesterday I didn't go to work because I was sick.",
            "Yesterday, I didn't go to work because I was sick."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*didn't go*.",
      "form": "fix"
    },
    {
      "id": "written-account.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *We got off the bus and then we see a monkey.*",
      "fields": [
        {
          "answers": [
            "We got off the bus and then we saw a monkey.",
            "We got off the bus, and then we saw a monkey."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*saw*.",
      "form": "fix"
    },
    {
      "id": "written-account.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Suddenly, the fog came down."
      ],
      "explanation": "A turning point.",
      "form": "fix"
    },
    {
      "id": "written-account.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct it and type it: *While we walk home, it started to rain.*",
      "fields": [
        {
          "answers": [
            "While we were walking home, it started to rain."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Background: *were walking*.",
      "form": "fix"
    },
    {
      "id": "written-account.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What should the first sentence of an account give? Give an example. [2]",
      "modelAnswer": "When, where and who.\nLast Saturday, my brother and I took the bus to Munnar.",
      "form": "short"
    },
    {
      "id": "written-account.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give four time words that aren't then. [2]",
      "modelAnswer": "first, after that.\nlater, suddenly, in the end.",
      "form": "short"
    },
    {
      "id": "written-account.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What makes an account interesting to read? [3]",
      "modelAnswer": "A turning point: something surprising or difficult.\nHow you felt at the time.\nA clear ending, in two or three paragraphs.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

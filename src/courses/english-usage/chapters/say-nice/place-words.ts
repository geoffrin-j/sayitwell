import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 17 (Say it better: everyday upgrades). Precise words for places, trips and weather instead of "nice".

export const placeWords: Topic = {
  id: "place-words",
  ...usageLesson("place-words", {
    title: "Places, trips and weather: better than “nice”",
    summary: "Describing places, trips and weather precisely: peaceful, lively, crowded, spacious, cramped, well-kept, scenic, breathtaking (views only), memorable, relaxing; weather words (pleasant, humid, chilly, scorching, drizzling, pouring); and fits that trip people up: heavy rain (not strong rain), pleasant weather (not nice climate), a relaxing holiday (not a relaxing city).",
    notes: [
      {
        heading: "Say what the place is like",
        text: "*Munnar was nice* is a start. Say what made it nice:\n- Munnar was **breathtaking**: **misty** hills and tea gardens everywhere.\n- The homestay was **peaceful** and **well-kept**.\n- The market was **lively** but very **crowded**.",
      },
      {
        heading: "Words for places",
        text: "**Everyday** (safe anywhere):\n- **quiet / busy**: how many people and how much noise\n- **clean / dirty**: any place\n- **crowded**: too many people: a crowded train\n- **peaceful**: calm and quiet, in a good way\n**Upgrade** (adds detail):\n- **lively**: busy in a good way: a lively market\n- **spacious / cramped**: lots of room / too little room: a cramped flat\n- **cosy**: small, warm and comfortable\n- **well-kept / run-down**: looked after / old and not looked after\n- **scenic**: with beautiful views: a scenic route\n**Advanced** (for writing and reviews):\n- **breathtaking**: views so beautiful they surprise you: views only\n- **historic**: important in history: a historic fort",
      },
      {
        heading: "Trips and holidays",
        text: "- **memorable**: you'll remember it (a memorable trip)\n- **relaxing**: helps you rest (a relaxing weekend)\n- **tiring** / **exhausting**: makes you tired (a tiring journey)\n- **eventful**: a lot happened, good or bad\n**Relaxing** describes holidays and weekends, not places themselves: *Kochi is relaxing* → **We had a relaxing weekend in Kochi.**",
      },
      {
        heading: "Weather words",
        text: "- Nice weather: **pleasant**, **sunny**, **mild**, **cool**\n- Hot weather: **hot**, **scorching** (very hot), **humid** / **muggy** / **sticky** (hot, wet air)\n- Cold weather: **cool**, **chilly**, **freezing** (very cold)\n- Rain: **drizzling** (light), **pouring** (heavy), **a downpour**, **heavy rain**\n**Weather** is today; **climate** is the usual weather over years: *Kerala has a humid climate.*",
      },
      {
        heading: "Make the word fit",
        tone: "tip",
        text: "- **heavy rain**, **heavy traffic**; never *strong rain*.\n- **breathtaking views**; never *a breathtaking hotel room* (say **spacious**, **comfortable**).\n- **pleasant weather**; *nice climate* mixes up weather and climate.\n- **crowded** is usually a complaint; **lively** is praise.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *There was strong rain yesterday* → **There was heavy rain yesterday.**\n- *The climate is very nice today* → **The weather is pleasant today.**\n- *It's too pleasant here* (meaning very) → **It's really pleasant here.**\n- *The room was very narrow* (meaning small) → **The room was cramped.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "lively / crowded", meaning: "Busy in a good way / too many people." },
        { term: "spacious / cramped", meaning: "Lots of room / too little room." },
        { term: "humid", meaning: "Hot and wet air (also muggy, sticky)." },
        { term: "breathtaking", meaning: "For views only: breathtaking views of the hills." },
      ],
      points: ["Say what made the place good or bad.", "Weather is today; climate is over years.", "Heavy rain, not strong rain."],
      mistakes: ["strong rain", "nice climate today", "a relaxing city"],
      tip: "Think: people, space, look, feeling. Pick a word for one of them.",
    },
    choose: [
      { name: "rain", question: "It rained hard all morning. Which is correct?", right: ["There was heavy rain all morning.", "Yes: *heavy rain*."], wrong: [["There was strong rain all morning.", "We don't say *strong rain*."], ["There was big rain all morning.", "Not natural."], ["There was hard climate all morning.", "*Climate* is weather over years."]] },
      { name: "flat", question: "The flat has one small room, and you can hardly move. Best word?", right: ["cramped", "Yes: too little room."], wrong: [["spacious", "That's the opposite."], ["cosy", "*Cosy* is small but comfortable: a compliment."], ["lively", "*Lively* is about people and activity."]] },
      { name: "natural", question: "Which sounds most natural in a message about a hill station?", right: ["The views from the top were breathtaking.", "Yes: *breathtaking* fits views."], wrong: [["The hotel lift was breathtaking.", "Odd: a lift isn't a view."], ["The climate was very nice today.", "*Climate* isn't today's weather: *The weather was pleasant*."], ["The town was very relaxing city.", "Not correct English."]] },
    ],
    speak: {
      prompt: "Listen, then say each line. Keep the weather and place words clear.",
      lines: ["The view from the top was breathtaking.", "The weather is pleasant today.", "There was heavy rain all night.", "The market was lively but crowded.", "It was a memorable trip."],
    },
    message: {
      prompt: "A holiday message to a friend. Tap every sentence where a word **doesn't fit**. There are 4.",
      segments: [
        ok("We're back from Wayanad!", "Correct.", true),
        err(1, "The climate was nice every morning.", "Weather, not climate: **The weather was pleasant every morning.**"),
        ok("Our homestay was cosy and well-kept.", "Correct."),
        err(2, "On the second day there was strong rain.", "**There was heavy rain.** / **It poured.**"),
        err(3, "The breakfast was breathtaking.", "*Breathtaking* is for views: **delicious**."),
        ok("The view from Chembra Peak was breathtaking.", "Correct: a view.", true),
        err(4, "The bus back was very narrow and full.", "**The bus back was crowded and cramped.**"),
        ok("Still, a memorable trip!", "Correct."),
      ],
      ideas: ["climate was nice → weather was pleasant", "strong rain → heavy rain", "breathtaking breakfast → delicious", "narrow and full → crowded and cramped"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *There was strong rain in Chennai yesterday.*", answers: ["There was heavy rain in Chennai yesterday.", "It rained heavily in Chennai yesterday.", "It poured in Chennai yesterday."], why: "*Heavy rain*." },
      { name: "fix2", question: "Correct the sentence and type it: *The climate is very pleasant today.*", answers: ["The weather is very pleasant today.", "The weather is really pleasant today.", "The weather is pleasant today."], why: "Today's conditions are the *weather*." },
    ],
    teach: {
      prompt: "Teach it: how do you describe a place or a trip better than “nice”?",
      model: "Say what made it good or bad. For people and noise: peaceful, lively, crowded. For space: spacious, cramped, cosy. For how it's kept: well-kept, run-down. For views: scenic, or breathtaking, which is only for views. A trip can be memorable, relaxing or tiring. For weather say pleasant, humid, chilly, or drizzling and pouring for rain. Weather is today; climate is over years. And it's heavy rain, never strong rain.",
    },
    exam: {
      sort: { question: "Good or bad about a place?", columns: ["good", "bad"], rows: [["well-kept", 0], ["cramped", 1], ["spacious", 0], ["run-down", 1]], why: "Well-kept and spacious are praise; cramped and run-down are complaints." },
      tap: { question: "Tap the word that doesn't fit.", text: "It was a long day of [strong] rain and heavy traffic.", why: "*heavy rain*." },
      fix: { question: "Use one word for *hot with wet, sticky air* and type the sentence: *Mumbai is hot with wet, sticky air in May.*", answers: ["Mumbai is humid in May.", "Mumbai is very humid in May.", "Mumbai is really humid in May.", "Mumbai is muggy in May."], why: "*Humid* (or *muggy*)." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "place-words.p-rain",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "It rained hard all night. Which is correct?",
      "options": [
        {
          "text": "There was heavy rain all night.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "There was strong rain all night.",
          "feedback": "We don't say *strong rain*."
        },
        {
          "text": "There was big rain all night.",
          "feedback": "Not natural."
        },
        {
          "text": "There was thick rain all night.",
          "feedback": "Not natural."
        }
      ]
    },
    {
      "id": "place-words.p-market",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The market is busy, noisy and fun. Best word?",
      "options": [
        {
          "text": "lively",
          "correct": true,
          "feedback": "Yes: busy in a good way."
        },
        {
          "text": "cramped",
          "feedback": "That's too little room."
        },
        {
          "text": "run-down",
          "feedback": "That's old and not looked after."
        },
        {
          "text": "peaceful",
          "feedback": "That's calm and quiet."
        }
      ]
    },
    {
      "id": "place-words.p-weather",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct for today?",
      "options": [
        {
          "text": "The climate is pleasant today.",
          "feedback": "*Climate* is weather over years."
        },
        {
          "text": "The weathers are pleasant today.",
          "feedback": "*Weather* has no plural here."
        },
        {
          "text": "The weather is pleasant today.",
          "correct": true,
          "feedback": "Yes: *weather* is today."
        },
        {
          "text": "The climate is nice today.",
          "feedback": "*Climate* isn't today's weather."
        }
      ]
    },
    {
      "id": "place-words.p-room",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The hotel room was big, with lots of space. Best word?",
      "options": [
        {
          "text": "historic",
          "feedback": "That's about history."
        },
        {
          "text": "scenic",
          "feedback": "*Scenic* is about views."
        },
        {
          "text": "cramped",
          "feedback": "That's the opposite."
        },
        {
          "text": "spacious",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "place-words.p-view",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which uses *breathtaking* well?",
      "options": [
        {
          "text": "The ticket price was breathtaking.",
          "feedback": "Not natural."
        },
        {
          "text": "The bus ride was breathtaking.",
          "feedback": "Odd unless it's about the views."
        },
        {
          "text": "The hotel's Wi-Fi was breathtaking.",
          "feedback": "Not a view."
        },
        {
          "text": "The view of the backwaters was breathtaking.",
          "correct": true,
          "feedback": "Yes: a view."
        }
      ]
    },
    {
      "id": "place-words.p-relax",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is most natural?",
      "options": [
        {
          "text": "Kovalam is very relax.",
          "feedback": "Not correct English."
        },
        {
          "text": "We had a relaxing weekend in Kovalam.",
          "correct": true,
          "feedback": "Yes: a weekend is relaxing."
        },
        {
          "text": "We relaxing in Kovalam.",
          "feedback": "Not correct English."
        },
        {
          "text": "Kovalam is a relaxing city.",
          "feedback": "*Relaxing* describes holidays and weekends; say *a peaceful town*."
        }
      ]
    },
    {
      "id": "place-words.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "There was [strong] rain in the evening.",
      "explanation": "*heavy rain*.",
      "form": "tap"
    },
    {
      "id": "place-words.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that should be *weather*.",
      "text": "The [climate] is chilly this morning.",
      "explanation": "Today's conditions: *weather*.",
      "form": "tap"
    },
    {
      "id": "place-words.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that doesn't fit.",
      "text": "The lunch buffet was [breathtaking].",
      "explanation": "Breathtaking is for views: *delicious*.",
      "form": "tap"
    },
    {
      "id": "place-words.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that means the opposite of what the writer wants.",
      "text": "The flat is [cramped], with three big bedrooms and a balcony.",
      "explanation": "Lots of room: *spacious*.",
      "form": "tap"
    },
    {
      "id": "place-words.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that doesn't fit: the writer is praising.",
      "text": "The old fort is beautifully [run-down] and full of history.",
      "explanation": "Praise: *well-kept* / *historic*.",
      "form": "tap"
    },
    {
      "id": "place-words.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that doesn't fit: light rain.",
      "text": "It was only [pouring], so we walked without umbrellas.",
      "explanation": "Light rain: *drizzling*.",
      "form": "tap"
    },
    {
      "id": "place-words.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Good or bad about a place?",
      "columns": [
        "good",
        "bad"
      ],
      "rows": [
        {
          "label": "peaceful",
          "answer": [
            0
          ]
        },
        {
          "label": "crowded",
          "answer": [
            1
          ]
        },
        {
          "label": "spacious",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Crowded is usually a complaint.",
      "form": "table"
    },
    {
      "id": "place-words.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Light, heavy or no rain?",
      "columns": [
        "light rain",
        "heavy rain",
        "no rain"
      ],
      "rows": [
        {
          "label": "drizzling",
          "answer": [
            0
          ]
        },
        {
          "label": "pouring",
          "answer": [
            1
          ]
        },
        {
          "label": "scorching",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Scorching = very hot.",
      "form": "table"
    },
    {
      "id": "place-words.p-sort-d",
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
          "label": "heavy rain",
          "answer": [
            0
          ]
        },
        {
          "label": "strong rain",
          "answer": [
            1
          ]
        },
        {
          "label": "a scenic route",
          "answer": [
            0
          ]
        },
        {
          "label": "a breathtaking toilet",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Fixed pairs and fits.",
      "form": "table"
    },
    {
      "id": "place-words.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *There was strong rain on Monday.*",
      "fields": [
        {
          "answers": [
            "There was heavy rain on Monday.",
            "It rained heavily on Monday.",
            "It poured on Monday."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Heavy rain*.",
      "form": "fix"
    },
    {
      "id": "place-words.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Use one word for *very hot* and type the sentence: *It's very hot in Nagpur in May.*",
      "fields": [
        {
          "answers": [
            "It's scorching in Nagpur in May.",
            "It is scorching in Nagpur in May.",
            "Nagpur is scorching in May."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Scorching*.",
      "form": "fix"
    },
    {
      "id": "place-words.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *The climate is very humid today.*",
      "fields": [
        {
          "answers": [
            "The weather is very humid today.",
            "It's very humid today.",
            "It is very humid today.",
            "The weather is really humid today."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Today: *weather*.",
      "form": "fix"
    },
    {
      "id": "place-words.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Use one word for *with too little room* and type the sentence: *The office has too little room.*",
      "fields": [
        {
          "answers": [
            "The office is cramped.",
            "The office is very cramped.",
            "The office is a bit cramped."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Cramped*.",
      "form": "fix"
    },
    {
      "id": "place-words.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Use one word for *light rain* and type the sentence: *It's raining lightly.*",
      "fields": [
        {
          "answers": [
            "It's drizzling.",
            "It is drizzling."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Drizzling*.",
      "form": "fix"
    },
    {
      "id": "place-words.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *Munnar is a very relaxing city.*",
      "fields": [
        {
          "answers": [
            "We had a very relaxing time in Munnar.",
            "We had a relaxing time in Munnar.",
            "Munnar is a very peaceful town.",
            "Munnar is a peaceful town.",
            "We had a very relaxing holiday in Munnar.",
            "We had a relaxing holiday in Munnar."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Holidays are relaxing; places are peaceful.",
      "form": "fix"
    },
    {
      "id": "place-words.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is the difference between *weather* and *climate*? [2]",
      "modelAnswer": "Weather is what it's like today or this week.\nClimate is the usual weather of a place over many years.",
      "form": "short"
    },
    {
      "id": "place-words.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two words for a place with lots of people, one positive and one negative. [2]",
      "modelAnswer": "Lively is positive: busy in a good way.\nCrowded is negative: too many people.",
      "form": "short"
    },
    {
      "id": "place-words.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Describe a trip better than *It was nice*: give three precise words, each with what it describes. [3]",
      "modelAnswer": "The view was breathtaking.\nThe homestay was peaceful and well-kept.\nIt was a memorable trip (or the weather was pleasant).",
      "form": "short"
    },
  ],
  // practice-bank:end
};

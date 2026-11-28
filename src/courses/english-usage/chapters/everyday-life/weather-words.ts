import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 1 (Everyday words and phrases), gap check 3. Weather and seasons.

export const weatherWords: Topic = {
  id: "weather-words",
  ...usageLesson("weather-words", {
    title: "It's really humid today: weather and seasons",
    summary: "Talking about the weather, the easiest small talk there is: It's hot / humid / chilly / windy, It's raining / pouring / drizzling, There's a thunderstorm, the monsoon and the summer, a weather warning (a red alert, heavy rain expected), small-talk lines (Lovely day, isn't it? Hot enough for you?), and slips like Today is very climate, Rain is coming heavily, It is having rain and The weather is very hot climate.",
    notes: [
      {
        heading: "It's + a describing word",
        text: "- **It's hot / very hot / boiling.**\n- **It's humid / sticky.** (wet air, you sweat)\n- **It's cool / chilly / cold.**\n- **It's windy / cloudy / sunny.**\n- **It's lovely today.** / **It's horrible today.**\nStart with **It's**: not *Today is very hot climate*.",
      },
      {
        heading: "Rain words",
        text: "- **It's raining.** / **It's pouring.** (very heavy) / **It's drizzling.** (very light)\n- **There's a thunderstorm.** **There was a power cut because of the storm.**\n- **The roads are flooded.** **I got soaked.** (very wet)\n- **the monsoon** (June to September in Kerala), **the summer**, **the winter**",
      },
      {
        heading: "Weather warnings",
        text: "- **Heavy rain is expected** in five districts.\n- **An orange / red alert** has been issued.\n- **Schools will remain closed** tomorrow.\n- **Temperatures will rise** to 38 degrees.",
      },
      {
        heading: "Weather small talk",
        text: "Weather is the safest topic with anyone:\n- **Lovely day, isn't it?** → *Yes, finally some sun!*\n- **Hot enough for you?** → *Too hot! I can't wait for the rain.*\n- **Did you get caught in the rain?** → *Yes, I got completely soaked.*",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Today is very climate* → **It's very hot today.**\n- *Rain is coming heavily* → **It's raining heavily. / It's pouring.**\n- *It is having rain* → **It's raining.**\n- *Climate is cool* (today) → **It's cool today.** (*climate* is the usual weather over years)\n- *I became fully wet* → **I got soaked.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "humid", meaning: "Hot and wet air that makes you sweat." },
        { term: "pouring", meaning: "Raining very heavily." },
        { term: "climate", meaning: "The usual weather in a place over many years, not today's weather." },
      ],
      points: ["It's + hot / humid / chilly / windy.", "raining, pouring, drizzling; I got soaked.", "Weather is safe small talk."],
      mistakes: ["Today is very climate", "Rain is coming heavily", "It is having rain"],
      tip: "*weather* = today; *climate* = over years.",
    },
    choose: [
      { name: "humid", question: "It's hot, and the air is wet. You're sweating. Which word fits?", right: ["humid", "Yes."], wrong: [["chilly", "That's cold."], ["windy", "Moving air."], ["drizzling", "Light rain."]] },
      { name: "pouring", question: "It's raining very, very heavily. Which is natural?", right: ["It's pouring.", "Yes."], wrong: [["Rain is coming heavily.", "A translation."], ["It is having rain.", "No."], ["It's drizzling.", "That's light rain."]] },
      { name: "climate", question: "Which sentence is correct?", right: ["Kerala has a hot, humid climate.", "Yes: usual weather over years."], wrong: [["The climate is nice today.", "Today: *weather*."], ["Today is very climate.", "No."], ["What is the climate now?", "*weather*."]] },
    ],
    fixes: [
      { name: "soaked", question: "Make it natural and type it: *I became fully wet in the rain.*", answers: ["I got soaked in the rain.", "I got completely soaked in the rain.", "I got wet in the rain."], why: "*I got soaked*." },
      { name: "hot", question: "Correct it and type it: *Today is very hot climate.*", answers: ["It's very hot today.", "It is very hot today.", "It's really hot today."], why: "*It's very hot today.*" },
    ],
    teach: {
      prompt: "Teach it: how do you talk about the weather?",
      model: "Start with It's: it's hot, humid, chilly, windy or sunny. For rain, say it's raining, it's pouring for heavy rain, or it's drizzling for light rain, and I got soaked if you got very wet. Weather is today; climate is the usual weather over many years. Weather is easy small talk: Lovely day, isn't it? Don't say Today is very climate or Rain is coming heavily.",
    },
    exam: {
      sort: { question: "Hot weather or wet weather?", columns: ["hot", "wet"], rows: [["boiling", 0], ["pouring", 1], ["humid", 0], ["drizzling", 1]], why: "Weather words." },
      tap: { question: "Tap the mistake.", text: "Yesterday [rain was coming heavily] all night.", why: "*it rained heavily / it poured*." },
      fix: { question: "Type the word for very light rain: *It's ___.*", answers: ["drizzling"], why: "*drizzling*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "weather-words.p-hot",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "It's 38 degrees. Which is natural?",
      "options": [
        {
          "text": "It's boiling today.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Today is very climate.",
          "feedback": "No."
        },
        {
          "text": "It is having heat.",
          "feedback": "No."
        },
        {
          "text": "Hot is coming.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "weather-words.p-humid",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Hot, wet air that makes you sweat is:",
      "options": [
        {
          "text": "windy",
          "feedback": "No."
        },
        {
          "text": "humid",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "dry",
          "feedback": "Opposite."
        },
        {
          "text": "chilly",
          "feedback": "Cold."
        }
      ]
    },
    {
      "id": "weather-words.p-pouring",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Very heavy rain:",
      "options": [
        {
          "text": "Rain is coming heavily.",
          "feedback": "A translation."
        },
        {
          "text": "It's pouring.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's having rain.",
          "feedback": "No."
        },
        {
          "text": "It's drizzling.",
          "feedback": "Light rain."
        }
      ]
    },
    {
      "id": "weather-words.p-soaked",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "You walked home in heavy rain. You say:",
      "options": [
        {
          "text": "I got pouring.",
          "feedback": "No."
        },
        {
          "text": "I became fully wet.",
          "feedback": "Not natural."
        },
        {
          "text": "I am raining.",
          "feedback": "No."
        },
        {
          "text": "I got soaked.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "weather-words.p-climate",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which uses *climate* correctly?",
      "options": [
        {
          "text": "Today is very climate.",
          "feedback": "No."
        },
        {
          "text": "Kerala has a hot, humid climate.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The climate is rainy today.",
          "feedback": "Today: weather."
        },
        {
          "text": "What's the climate now?",
          "feedback": "*weather*."
        }
      ]
    },
    {
      "id": "weather-words.p-smalltalk",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A neighbour says *Hot enough for you?* Best reply?",
      "options": [
        {
          "text": "Yes, I am hot enough.",
          "feedback": "Misses the joke."
        },
        {
          "text": "Climate is hot.",
          "feedback": "No."
        },
        {
          "text": "I am not enough.",
          "feedback": "No."
        },
        {
          "text": "Too hot! I can't wait for the rain.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "weather-words.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "[Today is very climate], so stay inside.",
      "explanation": "*It's very hot today*.",
      "form": "tap"
    },
    {
      "id": "weather-words.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the light-rain word.",
      "text": "It isn't pouring; it's just [drizzling].",
      "explanation": "*drizzling*.",
      "form": "tap"
    },
    {
      "id": "weather-words.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the mistake.",
      "text": "Last night, [rain was coming heavily].",
      "explanation": "*it rained heavily*.",
      "form": "tap"
    },
    {
      "id": "weather-words.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word for today.",
      "text": "The [climate] is lovely this morning.",
      "explanation": "*weather*.",
      "form": "tap"
    },
    {
      "id": "weather-words.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the warning.",
      "text": "[Heavy rain is expected] in four districts tomorrow.",
      "explanation": "A weather warning.",
      "form": "tap"
    },
    {
      "id": "weather-words.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the mistake.",
      "text": "I [became fully wet] on the way home.",
      "explanation": "*got soaked*.",
      "form": "tap"
    },
    {
      "id": "weather-words.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Hot or cold?",
      "columns": [
        "hot",
        "cold"
      ],
      "rows": [
        {
          "label": "boiling",
          "answer": [
            0
          ]
        },
        {
          "label": "chilly",
          "answer": [
            1
          ]
        },
        {
          "label": "humid",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Weather words.",
      "form": "table"
    },
    {
      "id": "weather-words.p-sort-a",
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
          "label": "It's pouring.",
          "answer": [
            0
          ]
        },
        {
          "label": "It is having rain.",
          "answer": [
            1
          ]
        },
        {
          "label": "It's windy.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "It's + word.",
      "form": "table"
    },
    {
      "id": "weather-words.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Weather (today) or climate (over years)?",
      "columns": [
        "weather",
        "climate"
      ],
      "rows": [
        {
          "label": "It's cloudy this morning.",
          "answer": [
            0
          ]
        },
        {
          "label": "Kerala is warm all year.",
          "answer": [
            1
          ]
        },
        {
          "label": "It rained yesterday.",
          "answer": [
            0
          ]
        },
        {
          "label": "Rajasthan is dry.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Today vs over years.",
      "form": "table"
    },
    {
      "id": "weather-words.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for very light rain: *It's ___.*",
      "fields": [
        {
          "answers": [
            "drizzling"
          ],
          "format": "text"
        }
      ],
      "explanation": "*drizzling*.",
      "form": "fix"
    },
    {
      "id": "weather-words.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "It's really humid today."
      ],
      "explanation": "It's + word.",
      "form": "fix"
    },
    {
      "id": "weather-words.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *Today is very hot climate.*",
      "fields": [
        {
          "answers": [
            "It's very hot today.",
            "It is very hot today.",
            "It's really hot today."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*It's very hot today.*",
      "form": "fix"
    },
    {
      "id": "weather-words.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it natural and type it: *I became fully wet in the rain.*",
      "fields": [
        {
          "answers": [
            "I got soaked in the rain.",
            "I got completely soaked in the rain.",
            "I got wet in the rain."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*got soaked*.",
      "form": "fix"
    },
    {
      "id": "weather-words.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Did you get caught in the rain?"
      ],
      "explanation": "Weather small talk.",
      "form": "fix"
    },
    {
      "id": "weather-words.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it natural and type it: *Rain is coming heavily since morning.*",
      "fields": [
        {
          "answers": [
            "It has been raining heavily since morning.",
            "It's been raining heavily since morning.",
            "It has been pouring since morning.",
            "It's been pouring since morning."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*It's been raining since…*",
      "form": "fix"
    },
    {
      "id": "weather-words.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give three words for hot or wet weather. [2]",
      "modelAnswer": "hot, boiling and humid for heat.\npouring and drizzling for rain.",
      "form": "short"
    },
    {
      "id": "weather-words.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What is the difference between weather and climate? [2]",
      "modelAnswer": "Weather is what it's like today or this week.\nClimate is the usual weather in a place over many years.",
      "form": "short"
    },
    {
      "id": "weather-words.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give a weather small-talk question and two possible replies. [3]",
      "modelAnswer": "Lovely day, isn't it?\nYes, finally some sun after all that rain!\nIt is, but it's getting really humid.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 0 (Start here: the basics). Three everyday tenses: present simple, past simple, future with will.

export const simpleTenses: Topic = {
  id: "simple-tenses",
  ...usageLesson("simple-tenses", {
    title: "Three everyday tenses: I work, I worked, I will work",
    summary: "The three tenses used most: present simple for habits and facts (I work, she works: add -s after he, she, it), past simple for finished actions (worked, and common irregular verbs like went, ate, saw), and will + verb for the future (I will call you).",
    notes: [
      {
        heading: "Now and always: present simple",
        text: "For habits, routines and facts:\n- I **work** in a bank.\n- We **live** in Pune.\nAfter **he, she, it** (or one person or thing), add **-s**:\n- She **works** in a bank. My father **drives** a taxi. The shop **opens** at nine.",
      },
      {
        heading: "Finished: past simple",
        text: "For actions that are over, add **-ed**:\n- I **worked** late yesterday. We **visited** Mysore last year.\nMany common verbs are irregular. Learn these first:\n- go → **went**, come → **came**, eat → **ate**, see → **saw**\n- buy → **bought**, get → **got**, make → **made**, take → **took**",
      },
      {
        heading: "Later: will + verb",
        text: "For plans and promises, **will** + the base verb (no -s, no -ed):\n- I **will call** you tonight. (I'll call you tonight.)\n- She **will join** on Monday.\n- *She will joins* ✗ → **She will join** ✓",
      },
      {
        heading: "Time words help",
        tone: "tip",
        text: "- every day, usually, always → **present**: She **goes** to college every day.\n- yesterday, last week, in 2020, ago → **past**: She **went** yesterday.\n- tomorrow, next week, soon → **future**: She **will go** tomorrow.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *She work in Delhi* → **She works in Delhi**\n- *Yesterday I go to the market* → **Yesterday I went to the market**\n- *I will came tomorrow* → **I will come tomorrow**\n- *He goed home* → **He went home**",
      },
      {
        heading: "On your own",
        tone: "tip",
        text: "Every night, say three sentences about your day aloud: one about the past (*I went…*), one about now (*I'm tired*) and one about tomorrow (*I'll…*). Nobody needs to hear you.",
      },
    ],
    sheet: {
      definitions: [
        { term: "Present simple", meaning: "Habits and facts: I work; she works." },
        { term: "Past simple", meaning: "Finished actions: I worked; I went." },
        { term: "Future with will", meaning: "Plans and promises: I will work." },
      ],
      points: ["he/she/it + verb-s in the present.", "Past: -ed, or the irregular form (went, ate, saw).", "will + base verb: will go, not will goes."],
      mistakes: ["She work", "Yesterday I go", "will came", "goed"],
      tip: "Look for the time word: every day, yesterday, tomorrow.",
    },
    choose: [
      { name: "s", question: "My sister ___ in a hospital.", right: ["works", "Yes: she → -s."], wrong: [["work", "After *my sister* (she), add -s."], ["working", "Needs *is*: is working."], ["will works", "*will* + base verb."]] },
      { name: "past", question: "Last Sunday we ___ to the beach.", right: ["went", "Yes: *go* → went."], wrong: [["go", "*Last Sunday* is past."], ["goed", "*go* is irregular: went."], ["will go", "That's the future."]] },
    ],
    message: {
      prompt: "A message to a cousin. Tap every sentence with a **tense mistake**. There are 4.",
      segments: [
        ok("Hi Raju,", "Correct.", true),
        err(1, "Yesterday I meet your friend Sunil at the bus stand.", "Mistake: **Yesterday I met**."),
        err(2, "He say you are moving to Hyderabad.", "Mistake: **He said** (it's over) / **He says**."),
        ok("That's great news!", "Correct.", true),
        err(3, "My father work in Hyderabad too, so he can help.", "Mistake: **My father works**."),
        err(4, "I will sends you his number tonight.", "Mistake: **I will send**."),
      ],
      ideas: ["I met", "He said", "My father works", "I will send"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *He drive a bus every day.*", answers: ["He drives a bus every day."], why: "he → drives." },
      { name: "fix2", question: "Correct the sentence and type it: *Last week I buy a new phone.*", answers: ["Last week I bought a new phone.", "Last week, I bought a new phone."], why: "*buy* → bought." },
    ],
    talk: {
      task: "Talk for about **40 seconds**: what you **usually** do on a weekday, one thing you **did yesterday** that was different, and one thing you **will** do tomorrow.",
      seconds: [25, 60],
      cues: [
        { label: "Every day", hint: "*I get up at… I go to… I work / study…*" },
        { label: "Yesterday", hint: "*Yesterday, I went / met / bought…*" },
        { label: "Tomorrow", hint: "*Tomorrow, I will…*" },
      ],
      parts: [
        { label: "Yesterday", pattern: /\byesterday\b/i, missing: "Say one thing you did yesterday." },
        { label: "Tomorrow", pattern: /\btomorrow\b/i, missing: "Say one thing you will do tomorrow." },
      ],
      checklist: ["Present simple for every day (with -s after he, she, it).", "Past simple for yesterday.", "will + verb for tomorrow.", "I kept going for about 40 seconds."],
      model: ["On weekdays, I get up at six and make tea.", "I take the bus to work at eight, and I finish at five.", "Yesterday was different. I went to my cousin's house after work, and we cooked dinner together.", "Tomorrow, I will go to the market and buy vegetables for the week."],
    },
    teach: {
      prompt: "Teach it: how do you talk about now, the past and the future in simple English?",
      model: "For habits and facts, use the present simple: 'I work', and add -s after he, she or it: 'She works'. For finished actions, use the past simple: add -ed ('worked') or use the irregular form ('went', 'ate', 'bought'). For the future, use will with the base verb: 'I will call you'. Time words help: every day for the present, yesterday for the past, tomorrow for the future.",
    },
    exam: {
      sort: { question: "Present, past or future?", columns: ["present", "past", "future"], rows: [["She cooks dinner every night.", 0], ["We saw a film last night.", 1], ["I'll email you tomorrow.", 2], ["They took the early train.", 1]], why: "Look at the verb and the time word." },
      tap: { question: "Tap the wrong verb.", text: "Every morning my uncle [walk] in the park.", why: "*my uncle walks*." },
      fix: { question: "Correct the sentence and type it: *She will comes on Friday.*", answers: ["She will come on Friday.", "She'll come on Friday."], why: "*will* + base verb." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "simple-tenses.p-s",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "He ___ tea every morning.",
      "options": [
        {
          "text": "drinks",
          "correct": true,
          "feedback": "Yes: he → -s."
        },
        {
          "text": "will drinks",
          "feedback": "*will* + base verb."
        },
        {
          "text": "drinking",
          "feedback": "Needs *is*."
        },
        {
          "text": "drink",
          "feedback": "After *he*, add -s."
        }
      ]
    },
    {
      "id": "simple-tenses.p-went",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Yesterday I ___ to the bank.",
      "options": [
        {
          "text": "go",
          "feedback": "*Yesterday* is past."
        },
        {
          "text": "goed",
          "feedback": "*go* is irregular."
        },
        {
          "text": "went",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "will go",
          "feedback": "That's the future."
        }
      ]
    },
    {
      "id": "simple-tenses.p-will",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "I ___ you tomorrow.",
      "options": [
        {
          "text": "called",
          "feedback": "*tomorrow* is future."
        },
        {
          "text": "will called",
          "feedback": "*will* + base verb."
        },
        {
          "text": "will calls",
          "feedback": "*will* + base verb."
        },
        {
          "text": "will call",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "simple-tenses.p-ate",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "We ___ biryani last night.",
      "options": [
        {
          "text": "eats",
          "feedback": "Present."
        },
        {
          "text": "eat",
          "feedback": "*last night* is past."
        },
        {
          "text": "ate",
          "correct": true,
          "feedback": "Yes: *eat* → ate."
        },
        {
          "text": "eated",
          "feedback": "*eat* is irregular."
        }
      ]
    },
    {
      "id": "simple-tenses.p-they",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "They ___ in Bengaluru.",
      "options": [
        {
          "text": "living",
          "feedback": "Needs *are*."
        },
        {
          "text": "lived in now",
          "feedback": "Wrong."
        },
        {
          "text": "live",
          "correct": true,
          "feedback": "Yes: no -s with *they*."
        },
        {
          "text": "lives",
          "feedback": "Only he/she/it take -s."
        }
      ]
    },
    {
      "id": "simple-tenses.p-bought",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Last month my father ___ a new scooter.",
      "options": [
        {
          "text": "buys",
          "feedback": "*last month* is past."
        },
        {
          "text": "buyed",
          "feedback": "*buy* is irregular."
        },
        {
          "text": "bought",
          "correct": true,
          "feedback": "Yes: *buy* → bought."
        },
        {
          "text": "will buy",
          "feedback": "Future."
        }
      ]
    },
    {
      "id": "simple-tenses.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong verb.",
      "text": "She [work] in a school.",
      "explanation": "*She works*.",
      "form": "tap"
    },
    {
      "id": "simple-tenses.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong verb.",
      "text": "Yesterday we [play] football.",
      "explanation": "*played*.",
      "form": "tap"
    },
    {
      "id": "simple-tenses.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong verb.",
      "text": "I will [came] early tomorrow.",
      "explanation": "*will come*.",
      "form": "tap"
    },
    {
      "id": "simple-tenses.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong verb.",
      "text": "Last week he [goed] to Agra.",
      "explanation": "*went*.",
      "form": "tap"
    },
    {
      "id": "simple-tenses.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong verb.",
      "text": "My mother [cook] lunch and my father cleans the house.",
      "explanation": "*cooks*.",
      "form": "tap"
    },
    {
      "id": "simple-tenses.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong verb.",
      "text": "Two days ago we [see] an elephant on the road.",
      "explanation": "*saw*.",
      "form": "tap"
    },
    {
      "id": "simple-tenses.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Present, past or future?",
      "columns": [
        "present",
        "past",
        "future"
      ],
      "rows": [
        {
          "label": "I walk to work.",
          "answer": [
            0
          ]
        },
        {
          "label": "I walked to work.",
          "answer": [
            1
          ]
        },
        {
          "label": "I will walk to work.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Look at the verb.",
      "form": "table"
    },
    {
      "id": "simple-tenses.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Correct or wrong?",
      "columns": [
        "Correct",
        "Wrong"
      ],
      "rows": [
        {
          "label": "She likes music.",
          "answer": [
            0
          ]
        },
        {
          "label": "She like music.",
          "answer": [
            1
          ]
        },
        {
          "label": "We went home.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "he/she/it + -s; went.",
      "form": "table"
    },
    {
      "id": "simple-tenses.p-sort-d",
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
          "label": "He took a taxi.",
          "answer": [
            0
          ]
        },
        {
          "label": "He taked a taxi.",
          "answer": [
            1
          ]
        },
        {
          "label": "It will rain later.",
          "answer": [
            0
          ]
        },
        {
          "label": "It will rains later.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Irregular past; will + base verb.",
      "form": "table"
    },
    {
      "id": "simple-tenses.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *She speak Tamil.*",
      "fields": [
        {
          "answers": [
            "She speaks Tamil."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*speaks*.",
      "form": "fix"
    },
    {
      "id": "simple-tenses.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *Yesterday I eat dosa.*",
      "fields": [
        {
          "answers": [
            "Yesterday I ate dosa.",
            "Yesterday, I ate dosa."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*ate*.",
      "form": "fix"
    },
    {
      "id": "simple-tenses.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *I will sent it tomorrow.*",
      "fields": [
        {
          "answers": [
            "I will send it tomorrow.",
            "I'll send it tomorrow."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*will send*.",
      "form": "fix"
    },
    {
      "id": "simple-tenses.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *My brother watch TV every night.*",
      "fields": [
        {
          "answers": [
            "My brother watches TV every night."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*watches*.",
      "form": "fix"
    },
    {
      "id": "simple-tenses.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *Last year we buyed a house.*",
      "fields": [
        {
          "answers": [
            "Last year we bought a house.",
            "Last year, we bought a house."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*bought*.",
      "form": "fix"
    },
    {
      "id": "simple-tenses.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *He come home late yesterday and sleep early.*",
      "fields": [
        {
          "answers": [
            "He came home late yesterday and slept early."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*came*, *slept*.",
      "form": "fix"
    },
    {
      "id": "simple-tenses.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "When do we add -s to a verb in the present? Give an example. [2]",
      "modelAnswer": "After he, she, it or one person or thing.\nFor example: She works in a bank.",
      "form": "short"
    },
    {
      "id": "simple-tenses.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give the past of *go*, *eat* and *buy*. Why don't they add -ed? [2]",
      "modelAnswer": "went, ate, bought.\nThey are irregular verbs, so they have special past forms.",
      "form": "short"
    },
    {
      "id": "simple-tenses.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain how to talk about the present, past and future, with one example each. [3]",
      "modelAnswer": "Present simple for habits: I work in Pune.\nPast simple for finished actions: I worked late yesterday.\nwill + base verb for the future: I will work tomorrow.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

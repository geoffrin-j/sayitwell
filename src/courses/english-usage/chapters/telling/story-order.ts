import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 8 (Longer sentences and stories). Telling what happened, in order, in the past.

export const storyOrder: Topic = {
  id: "story-order",
  ...usageLesson("story-order", {
    title: "Telling what happened: first, then, in the end",
    summary: "Telling a short true story so people can follow it: the past simple all the way through, with the irregular verbs used most (went, came, saw, took, got, left, found, told, bought, brought, thought, fell); order words (first, then, after that, later, in the end); a strong first and last line; and slips like Yesterday I go, I didn't went, at the end for finally, and slipping into the present halfway through.",
    notes: [
      {
        heading: "A story has an order",
        text: "Listeners follow a story easily when you:\n1. **Start** with when and where: *Last Sunday, I was at the bus stand in Kottayam.*\n2. **Tell** the events in order, with order words.\n3. **End** with what happened in the end, or how you felt.",
      },
      {
        heading: "Order words",
        text: "**First**, … → **Then** … → **After that**, … → **Later**, … → **In the end**, … / **Finally**, …\n- **In the end** = after a lot happened (*In the end, we found it.*)\n- **At the end of** + something = the last part of it (*at the end of the film*)",
      },
      {
        heading: "Stay in the past: the verbs you need",
        text: "Most past verbs add -ed (walked, called, waited). These common ones don't:\n- go → **went**, come → **came**, see → **saw**, take → **took**\n- get → **got**, leave → **left**, find → **found**, tell → **told**\n- buy → **bought**, bring → **brought**, think → **thought**, fall → **fell**\n- lose → **lost**, give → **gave**, say → **said**, run → **ran**\nAfter **didn't**, use the base verb: *I didn't **go**.*",
      },
      {
        heading: "A short story",
        tone: "example",
        text: "**Last Sunday**, I **took** the bus to Kottayam. **First**, I **sat** at the back and **fell** asleep. **Then** I **woke up** and **saw** that my bag **was** gone! I **told** the conductor. **After that**, we **looked** under every seat. **In the end**, a little boy **found** it: it **was** under his seat the whole time. I **gave** him a chocolate.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Yesterday I go to the market.* → **Yesterday I went to the market.**\n- *I didn't went to work.* → **I didn't go to work.**\n- *At the end, we found the house.* → **In the end, we found the house.**\n- *I reached the station and I am seeing a long queue.* → **I reached the station and saw a long queue.** (don't slip into the present)",
      },
    ],
    sheet: {
      definitions: [
        { term: "First, then, after that, in the end", meaning: "Order words for a story." },
        { term: "in the end / at the end of", meaning: "Finally / the last part of something." },
        { term: "went, came, saw, took, got, left…", meaning: "Common irregular past verbs." },
        { term: "didn't + base verb", meaning: "I didn't go (not didn't went)." },
      ],
      points: ["Start with when and where.", "Past simple all the way through.", "End with what happened or how you felt."],
      mistakes: ["Yesterday I go", "didn't went", "at the end (meaning finally)", "slipping into the present"],
      tip: "Tell one thing that happened to you yesterday in five sentences, with order words.",
    },
    choose: [
      { name: "went", question: "Which is correct?", right: ["Yesterday I went to the bank.", "Yes: past simple."], wrong: [["Yesterday I go to the bank.", "Past: *went*."], ["Yesterday I goed to the bank.", "Irregular: *went*."], ["Yesterday I am going to the bank.", "Past: *went*."]] },
      { name: "didnt", question: "Which is correct?", right: ["I didn't see the message.", "Yes: *didn't* + base verb."], wrong: [["I didn't saw the message.", "After *didn't*: *see*."], ["I not saw the message.", "Needs *didn't*."], ["I didn't seen the message.", "After *didn't*: *see*."]] },
      { name: "end", question: "After an hour of searching, you found your keys. Which is natural?", right: ["In the end, I found them in my jacket.", "Yes: *in the end* = finally."], wrong: [["At the end, I found them in my jacket.", "*at the end of* + something."], ["In the ending, I found them in my jacket.", "Not natural."], ["End time, I found them in my jacket.", "Not natural."]] },
    ],
    speak: {
      prompt: "Listen to the story, line by line. Then tell something that happened to you, with First, Then and In the end.",
      lines: ["Last Sunday, I took the bus to Kottayam.", "First, I sat at the back and fell asleep.", "Then I woke up and saw that my bag was gone.", "After that, we looked under every seat.", "In the end, a little boy found it."],
    },
    orders: [
      { name: "ord1", question: "Put the words in order.", answers: ["Then I took an auto home."], why: "*Then* + the next event, in the past." },
      { name: "ord2", question: "Put the words in order.", answers: ["In the end, we found the house."], why: "*In the end* = finally." },
    ],
    message: {
      prompt: "A story told to a friend. Tap every sentence with a **mistake**. There are 4.",
      segments: [
        ok("Last week, I went to Thrissur for a wedding.", "Correct.", true),
        err(1, "First, I miss the train by two minutes.", "**First, I missed the train…**"),
        ok("Then I took a bus.", "Correct."),
        err(2, "The bus was slow and I didn't reached until noon.", "**…I didn't reach until noon.**"),
        err(3, "At the hall, I am seeing that the lunch has already started!", "**…I saw that the lunch had already started!**"),
        err(4, "At the end, I sat with my cousins and had a lovely meal.", "**In the end, …**"),
      ],
      ideas: ["miss → missed", "didn't reached → didn't reach", "I am seeing → I saw", "At the end → In the end"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *Yesterday I buy a new phone.*", answers: ["Yesterday I bought a new phone.", "I bought a new phone yesterday."], why: "*buy* → *bought*." },
      { name: "fix2", question: "Correct the sentence and type it: *I didn't went to the party.*", answers: ["I didn't go to the party.", "I did not go to the party."], why: "*didn't* + base verb." },
    ],
    talk: {
      task: "Tell a friend about **something that happened last weekend** in about **one minute**, in order, in the past tense.",
      seconds: [40, 80],
      ideas: "story",
      cues: [
        { label: "When and where", hint: "*Last Saturday, I went to…*" },
        { label: "First, then", hint: "*First… Then… After that…*" },
        { label: "Something happened", hint: "*But… / Suddenly…*" },
        { label: "In the end", hint: "*In the end… I felt…*" },
      ],
      checklist: ["Every verb in the past.", "Order words: first, then, after that.", "Something surprising or difficult.", "How I felt, and an ending."],
      model: ["Last Saturday, I went to Kozhikode for my friend Arun's birthday.", "First, I took the morning train, and then I bought a cake near the station.", "After that, I took an auto to his house. But when I got there, I saw that the cake was squashed!", "Luckily, his mother laughed and put it on a plate anyway.", "In the end, we had a lovely evening, and I felt really happy."],
    },
    teach: {
      prompt: "Teach it: how do you tell a short story clearly?",
      model: "Start with when and where, like Last Sunday, at the bus stand. Tell the events in order with order words: first, then, after that, later, and in the end for what happened finally (at the end of is for the last part of something, like the end of the film). Stay in the past simple all the way through, and learn the common irregular verbs: went, came, saw, took, got, left, found, told, bought. After didn't, use the base verb: I didn't go. End with what happened or how you felt.",
    },
    exam: {
      sort: { question: "Which past form?", columns: ["went", "bought", "found"], rows: [["go", 0], ["buy", 1], ["find", 2]], why: "Irregular past verbs." },
      tap: { question: "Tap the verb in the wrong tense.", text: "Last night I cooked dinner and then I [watch] a film.", why: "*watched*." },
      fix: { question: "Correct the sentence and type it: *At the end, we reached home at midnight.*", answers: ["In the end, we reached home at midnight.", "Finally, we reached home at midnight.", "In the end we reached home at midnight."], why: "*In the end* = finally." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "story-order.p-bought",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Past of *buy*:",
      "options": [
        {
          "text": "buy",
          "feedback": "Present."
        },
        {
          "text": "buyed",
          "feedback": "Irregular: *bought*."
        },
        {
          "text": "bought",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "brought",
          "feedback": "That's the past of *bring*."
        }
      ]
    },
    {
      "id": "story-order.p-took",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Past of *take*:",
      "options": [
        {
          "text": "taked",
          "feedback": "Irregular: *took*."
        },
        {
          "text": "taken",
          "feedback": "Used with *have*: *have taken*."
        },
        {
          "text": "take",
          "feedback": "Present."
        },
        {
          "text": "took",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "story-order.p-first",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which word starts a story's events?",
      "options": [
        {
          "text": "First",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "So",
          "feedback": "That's for a result or ending."
        },
        {
          "text": "In the end",
          "feedback": "That's the last event."
        },
        {
          "text": "After that",
          "feedback": "That's a later event."
        }
      ]
    },
    {
      "id": "story-order.p-past",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which story sentence is correct?",
      "options": [
        {
          "text": "We reached the station and see a long queue.",
          "feedback": "Keep the past: *saw*."
        },
        {
          "text": "We reached the station and saw a long queue.",
          "correct": true,
          "feedback": "Yes: past simple."
        },
        {
          "text": "We reach the station and saw a long queue.",
          "feedback": "Mixed."
        },
        {
          "text": "We reached the station and are seeing a long queue.",
          "feedback": "Keep the past."
        }
      ]
    },
    {
      "id": "story-order.p-didnt",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I didn't finded my keys.",
          "feedback": "Not a word."
        },
        {
          "text": "I not found my keys.",
          "feedback": "Needs *didn't*."
        },
        {
          "text": "I didn't find my keys.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I didn't found my keys.",
          "feedback": "After *didn't*: base verb."
        }
      ]
    },
    {
      "id": "story-order.p-end",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "In the ends, we decided to stay.",
          "feedback": "No *s*."
        },
        {
          "text": "At the end, we decided to stay.",
          "feedback": "*at the end of* + something."
        },
        {
          "text": "In the end, we decided to stay.",
          "correct": true,
          "feedback": "Yes: finally."
        },
        {
          "text": "At the ending, we decided to stay.",
          "feedback": "Not natural."
        }
      ]
    },
    {
      "id": "story-order.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the verb in the wrong tense.",
      "text": "Yesterday I [go] to the doctor.",
      "explanation": "*went*.",
      "form": "tap"
    },
    {
      "id": "story-order.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "I didn't [saw] your message.",
      "explanation": "*see*.",
      "form": "tap"
    },
    {
      "id": "story-order.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "Last night I [losed] my wallet.",
      "explanation": "*lost*.",
      "form": "tap"
    },
    {
      "id": "story-order.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong words.",
      "text": "We searched for an hour. [At the end], we found it.",
      "explanation": "*In the end*.",
      "form": "tap"
    },
    {
      "id": "story-order.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the verb that slips into the present.",
      "text": "I opened the door and I [am seeing] a snake!",
      "explanation": "*saw*.",
      "form": "tap"
    },
    {
      "id": "story-order.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "My friend [brang] snacks to the party.",
      "explanation": "*brought*.",
      "form": "tap"
    },
    {
      "id": "story-order.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which past form?",
      "columns": [
        "went",
        "came",
        "saw"
      ],
      "rows": [
        {
          "label": "go",
          "answer": [
            0
          ]
        },
        {
          "label": "come",
          "answer": [
            1
          ]
        },
        {
          "label": "see",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Irregular past verbs.",
      "form": "table"
    },
    {
      "id": "story-order.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Which past form?",
      "columns": [
        "took",
        "told",
        "thought"
      ],
      "rows": [
        {
          "label": "take",
          "answer": [
            0
          ]
        },
        {
          "label": "tell",
          "answer": [
            1
          ]
        },
        {
          "label": "think",
          "answer": [
            2
          ]
        },
        {
          "label": "say",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "took, told, thought (said).",
      "form": "table"
    },
    {
      "id": "story-order.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Order the story words: early or late in a story?",
      "columns": [
        "early",
        "late"
      ],
      "rows": [
        {
          "label": "First,",
          "answer": [
            0
          ]
        },
        {
          "label": "In the end,",
          "answer": [
            1
          ]
        },
        {
          "label": "Then",
          "answer": [
            0
          ]
        },
        {
          "label": "Finally,",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "First and then come early; in the end and finally come last.",
      "form": "table"
    },
    {
      "id": "story-order.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *Last week I meet my old teacher.*",
      "fields": [
        {
          "answers": [
            "Last week I met my old teacher.",
            "I met my old teacher last week."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*meet* → *met*.",
      "form": "fix"
    },
    {
      "id": "story-order.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "First, I called my mother."
      ],
      "explanation": "*First,* + the first event.",
      "form": "fix"
    },
    {
      "id": "story-order.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *I didn't went to college today.*",
      "fields": [
        {
          "answers": [
            "I didn't go to college today.",
            "I did not go to college today."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*didn't* + base verb.",
      "form": "fix"
    },
    {
      "id": "story-order.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *At the end, the bus came.*",
      "fields": [
        {
          "answers": [
            "In the end, the bus came.",
            "Finally, the bus came.",
            "In the end the bus came."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*In the end*.",
      "form": "fix"
    },
    {
      "id": "story-order.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "After that, we took a taxi home."
      ],
      "explanation": "*After that,* + a later event.",
      "form": "fix"
    },
    {
      "id": "story-order.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *I got off the train and I am finding my bag is missing.*",
      "fields": [
        {
          "answers": [
            "I got off the train and found my bag was missing.",
            "I got off the train and found that my bag was missing.",
            "I got off the train and found my bag missing."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Stay in the past.",
      "form": "fix"
    },
    {
      "id": "story-order.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give the past of *go*, *see*, *buy* and *take*. [2]",
      "modelAnswer": "Go becomes went, and see becomes saw.\nBuy becomes bought, and take becomes took.",
      "form": "short"
    },
    {
      "id": "story-order.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What is the difference between *in the end* and *at the end of*? [2]",
      "modelAnswer": "In the end means finally, after a lot happened.\nAt the end of means the last part of something, like at the end of the film.",
      "form": "short"
    },
    {
      "id": "story-order.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Tell a short story in three sentences with *First*, *Then* and *In the end*. [3]",
      "modelAnswer": "First, I missed my bus to work.\nThen I took an auto, but it got stuck in traffic.\nIn the end, I reached the office ten minutes late.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

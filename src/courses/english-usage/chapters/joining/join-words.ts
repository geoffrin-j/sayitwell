import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 8 (Longer sentences and stories). Joining two ideas with and, but, so, because, or.

export const joinWords: Topic = {
  id: "join-words",
  ...usageLesson("join-words", {
    title: "Joining ideas: and, but, so, because, or",
    summary: "Turning two short sentences into one with five small words: and (add), but (a difference), so (a result), because (a reason) and or (a choice); so for the result and because for the reason, not the other way round; and slips like because of I was late, I was hungry so that I ate, a sentence that is only Because I was tired, and repeating and also in every sentence.",
    notes: [
      {
        heading: "From short to joined",
        text: "Short sentences are a good start, but joined sentences sound natural and show how ideas connect:\n- *I was tired. I went to bed early.* → I was tired, **so** I went to bed early.\n- *I like tea. My wife likes coffee.* → I like tea, **but** my wife likes coffee.",
      },
      {
        heading: "Five joining words",
        text: "1. **and** adds: I cooked dinner **and** washed the dishes.\n2. **but** shows a difference: The shirt is nice, **but** it's too expensive.\n3. **so** gives a result: It was raining, **so** we stayed home.\n4. **because** gives a reason: We stayed home **because** it was raining.\n5. **or** gives a choice: Tea **or** coffee?",
      },
      {
        heading: "So or because?",
        tone: "tip",
        text: "They point in opposite directions:\n- reason **→** result: It was raining, **so** we stayed home.\n- result **←** reason: We stayed home **because** it was raining.\nA comma usually goes before **so** and **but**; not before **because**.",
      },
      {
        heading: "Because on its own isn't a sentence",
        text: "In writing, a sentence that is only a reason feels unfinished:\n- *Because I was tired.* ✗\n- **I left early because I was tired.** ✓\nIn speech, *Because I was tired* is fine as a short answer to *Why did you leave?* (see Unit 15).",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Because of I was late, I missed the bus.* → **Because I was late, I missed the bus.** (*because of* + a noun: *because of the rain*)\n- *I was hungry, so that I ate.* → **I was hungry, so I ate.**\n- *I went to the market and also I bought fish and also…* → **I went to the market and bought fish.**\n- *Due to I was ill, I stayed home.* → **Because I was ill, I stayed home.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "and / but", meaning: "Add / show a difference." },
        { term: "so", meaning: "A result: It rained, so we stayed home." },
        { term: "because", meaning: "A reason: We stayed home because it rained." },
        { term: "because of", meaning: "+ a noun: because of the rain." },
      ],
      points: ["Join two short sentences into one.", "so → result; because → reason.", "because of + noun; because + sentence."],
      mistakes: ["because of I was late", "so that (for a result)", "and also… and also", "due to I was ill"],
      tip: "Say two facts about your day, then join them with so or because.",
    },
    choose: [
      { name: "so", question: "*It was very hot. I switched on the fan.* Join them:", right: ["It was very hot, so I switched on the fan.", "Yes: reason → result."], wrong: [["It was very hot because I switched on the fan.", "That says the fan made it hot."], ["It was very hot, but I switched on the fan.", "*but* shows a difference."], ["It was very hot or I switched on the fan.", "*or* is a choice."]] },
      { name: "because", question: "Which is correct?", right: ["I missed the bus because I woke up late.", "Yes."], wrong: [["I missed the bus because of I woke up late.", "*because of* + a noun."], ["I missed the bus due to I woke up late.", "*due to* + a noun."], ["I missed the bus so I woke up late.", "That says missing the bus made you wake late."]] },
      { name: "but", question: "*The phone is good. The battery is weak.* Best join?", right: ["The phone is good, but the battery is weak.", "Yes: a difference."], wrong: [["The phone is good, so the battery is weak.", "Not a result."], ["The phone is good because the battery is weak.", "Not a reason."], ["The phone is good and also but the battery is weak.", "Too many joining words."]] },
    ],
    speak: {
      prompt: "Listen, then say each line. Then join two facts about your own day with so or because.",
      lines: ["It was raining, so we stayed home.", "We stayed home because it was raining.", "I like tea, but my wife likes coffee.", "I cooked dinner and washed the dishes.", "Would you like tea or coffee?"],
    },
    orders: [
      { name: "ord1", question: "Put the words in order.", answers: ["I was tired, so I went to bed."], why: "Reason, then *so*, then the result." },
      { name: "ord2", question: "Put the words in order.", answers: ["She smiled because she was happy."], why: "Result, then *because*, then the reason." },
    ],
    message: {
      prompt: "A message about a day out. Tap every sentence where the **joining word is wrong**. There are 4.",
      segments: [
        ok("We went to Fort Kochi on Sunday.", "Correct.", true),
        err(1, "Because of the train was late, we reached at eleven.", "**Because the train was late, …** (because of + a noun)"),
        ok("It was hot, but there was a nice breeze by the sea.", "Correct."),
        err(2, "We were hungry, so that we had fish curry and rice.", "**We were hungry, so we had…**"),
        err(3, "The café was full because we waited twenty minutes.", "Backwards: **The café was full, so we waited twenty minutes.**"),
        err(4, "We took an auto back due to my legs were tired.", "**…because my legs were tired.**"),
        ok("It was a lovely day.", "Correct.", true),
      ],
      ideas: ["because of the train was late → because the train was late", "so that → so", "full because we waited → full, so we waited", "due to my legs were → because my legs were"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *Because of I was ill, I stayed home.*", answers: ["Because I was ill, I stayed home.", "I stayed home because I was ill.", "Because of my illness, I stayed home."], why: "*because* + a sentence." },
      { name: "fix2", question: "Join with one word and type it: *The shop was closed. We went home.*", answers: ["The shop was closed, so we went home.", "The shop was closed so we went home.", "We went home because the shop was closed."], why: "*so* (result) or *because* (reason)." },
    ],
    teach: {
      prompt: "Teach it: how do you join two short sentences?",
      model: "Use a joining word. And adds an idea, but shows a difference, or gives a choice. So gives a result and because gives a reason, and they point in opposite directions: It was raining, so we stayed home, or We stayed home because it was raining. Because is followed by a sentence; because of is followed by a noun, like because of the rain. Don't use so that for a result, and don't repeat and also again and again.",
    },
    exam: {
      sort: { question: "so or because?", columns: ["so", "because"], rows: [["I was hungry, ___ I ate.", 0], ["I ate ___ I was hungry.", 1], ["The bus was late, ___ I took an auto.", 0], ["I took an auto ___ the bus was late.", 1]], why: "so → result; because → reason." },
      tap: { question: "Tap the extra word.", text: "Because [of] I lost my phone, I couldn't call you.", why: "*Because I lost my phone…*" },
      fix: { question: "Join with *but* and type it: *The hotel was clean. The food was bland.*", answers: ["The hotel was clean, but the food was bland.", "The hotel was clean but the food was bland."], why: "*but* shows a difference." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "join-words.p-and",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*I went to the shop. I bought rice.* Best join?",
      "options": [
        {
          "text": "I went to the shop or bought rice.",
          "feedback": "Not a choice."
        },
        {
          "text": "I went to the shop but bought rice.",
          "feedback": "No difference here."
        },
        {
          "text": "I went to the shop because bought rice.",
          "feedback": "Not a reason, and missing *I*."
        },
        {
          "text": "I went to the shop and bought rice.",
          "correct": true,
          "feedback": "Yes: *and* adds."
        }
      ]
    },
    {
      "id": "join-words.p-or",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which joining word gives a choice?",
      "options": [
        {
          "text": "but",
          "feedback": "A difference."
        },
        {
          "text": "or",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "so",
          "feedback": "A result."
        },
        {
          "text": "because",
          "feedback": "A reason."
        }
      ]
    },
    {
      "id": "join-words.p-so",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*The road was blocked, ___ we took another way.*",
      "options": [
        {
          "text": "because",
          "feedback": "That would be the reason."
        },
        {
          "text": "so",
          "correct": true,
          "feedback": "Yes: a result."
        },
        {
          "text": "or",
          "feedback": "A choice."
        },
        {
          "text": "so that",
          "feedback": "A purpose."
        }
      ]
    },
    {
      "id": "join-words.p-because",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*We took another way ___ the road was blocked.*",
      "options": [
        {
          "text": "because of",
          "feedback": "+ a noun."
        },
        {
          "text": "because",
          "correct": true,
          "feedback": "Yes: a reason."
        },
        {
          "text": "so",
          "feedback": "A result."
        },
        {
          "text": "but",
          "feedback": "A difference."
        }
      ]
    },
    {
      "id": "join-words.p-of",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "We were late because of it rained.",
          "feedback": "*because* + a sentence."
        },
        {
          "text": "We were late due to it rained.",
          "feedback": "*due to* + a noun."
        },
        {
          "text": "We were late because of the rain.",
          "correct": true,
          "feedback": "Yes: *because of* + a noun."
        },
        {
          "text": "We were late so the rain.",
          "feedback": "Not correct."
        }
      ]
    },
    {
      "id": "join-words.p-but",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*The hotel was cheap. It was very clean.* Best join?",
      "options": [
        {
          "text": "The hotel was cheap, so it was very clean.",
          "feedback": "Cheap doesn't cause clean."
        },
        {
          "text": "The hotel was cheap or it was very clean.",
          "feedback": "Not a choice."
        },
        {
          "text": "The hotel was cheap because it was very clean.",
          "feedback": "Not a reason."
        },
        {
          "text": "The hotel was cheap, but it was very clean.",
          "correct": true,
          "feedback": "Yes: a surprise or difference."
        }
      ]
    },
    {
      "id": "join-words.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the extra word.",
      "text": "Because [of] I missed the bus, I walked.",
      "explanation": "*Because I missed the bus…*",
      "form": "tap"
    },
    {
      "id": "join-words.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "I was thirsty, [so that] I drank some water.",
      "explanation": "*so*.",
      "form": "tap"
    },
    {
      "id": "join-words.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the joining word that points the wrong way.",
      "text": "I took an umbrella [so] it was raining.",
      "explanation": "*because* it was raining.",
      "form": "tap"
    },
    {
      "id": "join-words.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong words.",
      "text": "[Due to] I was ill, I stayed home.",
      "explanation": "*Because*.",
      "form": "tap"
    },
    {
      "id": "join-words.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the joining word that doesn't fit.",
      "text": "The phone is new, [so] it doesn't work.",
      "explanation": "*but*.",
      "form": "tap"
    },
    {
      "id": "join-words.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word to remove.",
      "text": "I cleaned the house and [also] I cooked and also I shopped.",
      "explanation": "*I cleaned the house, cooked and shopped.*",
      "form": "tap"
    },
    {
      "id": "join-words.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which joining word?",
      "columns": [
        "and",
        "but",
        "or"
      ],
      "rows": [
        {
          "label": "adds an idea",
          "answer": [
            0
          ]
        },
        {
          "label": "shows a difference",
          "answer": [
            1
          ]
        },
        {
          "label": "gives a choice",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "and, but, or.",
      "form": "table"
    },
    {
      "id": "join-words.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "so or because?",
      "columns": [
        "so",
        "because"
      ],
      "rows": [
        {
          "label": "It was late, ___ I went home.",
          "answer": [
            0
          ]
        },
        {
          "label": "I went home ___ it was late.",
          "answer": [
            1
          ]
        },
        {
          "label": "I was cold, ___ I wore a jacket.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "so = result; because = reason.",
      "form": "table"
    },
    {
      "id": "join-words.p-sort-d",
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
          "label": "because of the traffic",
          "answer": [
            0
          ]
        },
        {
          "label": "because of I was late",
          "answer": [
            1
          ]
        },
        {
          "label": "because I was late",
          "answer": [
            0
          ]
        },
        {
          "label": "due to I was late",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "because of / due to + a noun.",
      "form": "table"
    },
    {
      "id": "join-words.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Join with *and* and type it: *I washed the clothes. I hung them out.*",
      "fields": [
        {
          "answers": [
            "I washed the clothes and hung them out.",
            "I washed the clothes and I hung them out."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*and* adds.",
      "form": "fix"
    },
    {
      "id": "join-words.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I like tea, but he likes coffee."
      ],
      "explanation": "*but* shows a difference.",
      "form": "fix"
    },
    {
      "id": "join-words.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *Because of I lost my ticket, I paid again.*",
      "fields": [
        {
          "answers": [
            "Because I lost my ticket, I paid again.",
            "I paid again because I lost my ticket."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*because* + a sentence.",
      "form": "fix"
    },
    {
      "id": "join-words.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *I was hungry, so that I ate a sandwich.*",
      "fields": [
        {
          "answers": [
            "I was hungry, so I ate a sandwich.",
            "I was hungry so I ate a sandwich.",
            "I ate a sandwich because I was hungry."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*so*.",
      "form": "fix"
    },
    {
      "id": "join-words.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "We stayed home because it was raining."
      ],
      "explanation": "Result, *because*, reason.",
      "form": "fix"
    },
    {
      "id": "join-words.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Join with *because* and type it: *I stayed home. My daughter was ill.*",
      "fields": [
        {
          "answers": [
            "I stayed home because my daughter was ill."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Result, *because*, reason.",
      "form": "fix"
    },
    {
      "id": "join-words.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is the difference between *so* and *because*? Give an example of each. [2]",
      "modelAnswer": "So gives a result: It rained, so we stayed in.\nBecause gives a reason: We stayed in because it rained.",
      "form": "short"
    },
    {
      "id": "join-words.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "When do you use *because of* instead of *because*? [2]",
      "modelAnswer": "Because of is followed by a noun: because of the rain.\nBecause is followed by a sentence: because it was raining.",
      "form": "short"
    },
    {
      "id": "join-words.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Join three short sentences into one or two: *I woke up late. I missed the bus. I took an auto.* [3]",
      "modelAnswer": "I woke up late, so I missed the bus.\nThen I took an auto (or: I missed the bus because I woke up late, so I took an auto).\nJoining words show how the ideas connect.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

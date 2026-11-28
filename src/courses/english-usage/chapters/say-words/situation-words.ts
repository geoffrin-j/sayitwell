import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 24 (Say it better: precise words). Useful words for situations and attitudes, each with its fit and a
// common wrong use. Words from the owner's list (inevitable, reluctant, convenient, subtle, hectic…).

export const situationWords: Topic = {
  id: "situation-words",
  ...usageLesson("situation-words", {
    title: "Situations and attitudes: words worth knowing",
    summary: "Useful words people can use this week: convenient, hectic, obvious, temporary, flexible, optional, affordable, reasonable, rewarding; advanced ones with care (inevitable, subtle, ambiguous, feasible, crucial, sustainable); words for attitudes (reluctant, ambitious, cautious, determined); and their common wrong uses (Are you convenient?, a hectic person, inevitable for very important, very crucial, reluctant for).",
    notes: [
      {
        heading: "Everyday and upgrade words",
        text: "**Everyday** (safe anywhere):\n- **urgent**: must be done now\n- **obvious**: easy to see or understand\n- **useful**, **normal**, **possible**\n**Upgrade** (adds detail):\n- **convenient**: suits your time or plans (*Is 3 pm convenient for you?*)\n- **hectic**: very busy and rushed: days and weeks (*a hectic morning*)\n- **temporary** / **permanent**: for a short time / for ever\n- **flexible**: can change easily (*flexible timings*)\n- **optional** / **compulsory**: you can choose / you must\n- **affordable**: cheap enough for most people\n- **reasonable**: fair (*a reasonable price*, *a reasonable request*)\n- **rewarding**: satisfying, worth the effort (*a rewarding job*)",
        ladders: [{ name: "How important", key: "less → more important", steps: ["useful", "important", "essential", "crucial"] }],
      },
      {
        heading: "Advanced words: use them with care",
        text: "- **inevitable**: can't be avoided (*Some delay is inevitable in the monsoon.*)\n- **subtle**: small and hard to notice (*a subtle change in tone*)\n- **ambiguous**: could mean two things (*an ambiguous message*)\n- **feasible**: possible to do in practice (*Is a June launch feasible?*)\n- **crucial**: extremely important; already strong, so no *very*\n- **sustainable**: can continue without harm (*sustainable farming*)\n- **unpredictable**: you can't know what will happen (*unpredictable weather*)",
      },
      {
        heading: "Words for attitudes",
        text: "- **reluctant to**: not wanting to (*He was reluctant to sign.*)\n- **ambitious**: wants to succeed and do big things\n- **cautious**: careful, avoids risk\n- **determined to**: won't give up (*She's determined to pass.*)\n- **confident**: sure of yourself",
      },
      {
        heading: "Make the word fit",
        tone: "tip",
        text: "- **Convenient** describes the time or plan, not the person: **Is Monday convenient for you?** / **Monday suits me.**\n- **Hectic** describes days, weeks and schedules, not people: *a hectic person* → **a busy person**.\n- **Inevitable** means *can't be avoided*, not *very important*.\n- **Crucial** is already strong: say **crucial**, not *very crucial* (see the lesson on strong words).",
      },
      {
        heading: "Does this sound natural?",
        tone: "example",
        text: "- *Is Thursday convenient for you?* Natural.\n- *It's been a hectic week.* Natural.\n- *The tea was inevitable.* Odd: inevitable is for things that can't be avoided.\n- *Please be ambiguous in your reply.* Odd: people want clear replies; ambiguous is a problem.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Are you convenient at 3 pm?* → **Is 3 pm convenient for you?**\n- *My boss is very hectic* → **My boss is very busy.** / **My boss has a hectic schedule.**\n- *Water is inevitable for life* → **Water is essential for life.**\n- *This is a very crucial step* → **This is a crucial step.**\n- *She was reluctant for joining* → **She was reluctant to join.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "convenient", meaning: "Suits your time or plans: Is 3 pm convenient for you?" },
        { term: "hectic", meaning: "Very busy and rushed: a hectic day (not a person)." },
        { term: "inevitable", meaning: "Can't be avoided (not very important)." },
        { term: "reluctant to", meaning: "Not wanting to." },
      ],
      points: ["Convenient for a time; busy for a person.", "useful → important → essential → crucial.", "Advanced words: check the fit first."],
      mistakes: ["Are you convenient?", "a hectic person", "inevitable for essential", "very crucial", "reluctant for"],
      tip: "New word? Learn it with one situation and one sentence.",
    },
    choose: [
      { name: "convenient", question: "Which is correct?", right: ["Is Friday convenient for you?", "Yes: the time is convenient."], wrong: [["Are you convenient on Friday?", "A person isn't convenient: *Is Friday convenient for you?*"], ["Is Friday convenient to you?", "*convenient for*."], ["Are you conveniently on Friday?", "Not correct."]] },
      { name: "hectic", question: "Your day had six meetings and no lunch. It was:", right: ["hectic", "Yes: very busy and rushed."], wrong: [["optional", "That means you can choose."], ["subtle", "That means small and hard to notice."], ["affordable", "That's about price."]] },
      { name: "inevitable", question: "Which uses *inevitable* correctly?", right: ["With so much rain, some flooding was inevitable.", "Yes: it couldn't be avoided."], wrong: [["Sleep is inevitable for good health.", "Say *essential*."], ["Please send the inevitable documents.", "Say *necessary*."], ["She is an inevitable person.", "Not natural."]] },
    ],
    speak: {
      prompt: "Listen, then say each line. Each one is a sentence you can use this week.",
      lines: ["Is Thursday convenient for you?", "It's been a hectic week.", "The timings are flexible.", "Some delay is inevitable.", "He was reluctant to sign the form."],
    },
    message: {
      prompt: "A message to a colleague. Tap every sentence where a word is **used wrongly**. There are 4.",
      segments: [
        ok("Hi Deepa,", "Correct.", true),
        err(1, "Are you convenient for a call tomorrow?", "**Is tomorrow convenient for a call?** / **Are you free for a call tomorrow?**"),
        ok("I know your week has been hectic.", "Correct: a week is hectic."),
        err(2, "The client's approval is inevitable before we start.", "Means *can't be avoided*: **essential** / **necessary**."),
        err(3, "This is a very crucial deadline.", "**This is a crucial deadline.** (already strong)"),
        err(4, "Arun seems reluctant for sharing his data.", "**reluctant to share**."),
        ok("Let me know what time suits you.", "Correct.", true),
      ],
      ideas: ["Are you convenient → Is tomorrow convenient / Are you free", "inevitable → essential", "very crucial → crucial", "reluctant for sharing → reluctant to share"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *Are you convenient at 4 pm?*", answers: ["Is 4 pm convenient for you?", "Is 4 pm convenient?", "Are you free at 4 pm?", "Does 4 pm suit you?"], why: "The time is convenient, not the person." },
      { name: "fix2", question: "Correct the sentence and type it: *My manager is a very hectic person.*", answers: ["My manager is a very busy person.", "My manager is very busy.", "My manager has a hectic schedule.", "My manager has a very hectic schedule."], why: "*Hectic* is for days and schedules." },
    ],
    teach: {
      prompt: "Teach it: how do you learn and use a new word like convenient or inevitable correctly?",
      model: "Learn each word with what it fits, one situation and one sentence. Convenient describes a time or a plan, not a person: Is 3 pm convenient for you? Hectic describes busy days and schedules, not people. Inevitable means it can't be avoided, not very important. Crucial is already strong, so no very. Reluctant takes to: reluctant to join. Start with everyday and upgrade words like flexible, optional, affordable and rewarding, and use advanced words like ambiguous and feasible only when you're sure of the fit.",
    },
    exam: {
      sort: { question: "Which word fits?", columns: ["optional", "temporary", "affordable"], rows: [["you can choose to go", 0], ["only for two weeks", 1], ["cheap enough to buy", 2], ["not compulsory", 0]], why: "Optional = not compulsory; temporary = short time; affordable = cheap enough." },
      tap: { question: "Tap the extra word.", text: "Clean water is a [very] crucial need.", why: "*a crucial need*." },
      fix: { question: "Correct the sentence and type it: *He was reluctant for leaving.*", answers: ["He was reluctant to leave."], why: "*reluctant to*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "situation-words.p-optional",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The Saturday workshop is not compulsory. It's:",
      "options": [
        {
          "text": "inevitable",
          "feedback": "That means can't be avoided."
        },
        {
          "text": "hectic",
          "feedback": "That means very busy."
        },
        {
          "text": "temporary",
          "feedback": "That means for a short time."
        },
        {
          "text": "optional",
          "correct": true,
          "feedback": "Yes: you can choose."
        }
      ]
    },
    {
      "id": "situation-words.p-temporary",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The road is closed only for two weeks. The closure is:",
      "options": [
        {
          "text": "ambiguous",
          "feedback": "That means unclear."
        },
        {
          "text": "affordable",
          "feedback": "That's about price."
        },
        {
          "text": "permanent",
          "feedback": "That's for ever."
        },
        {
          "text": "temporary",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "situation-words.p-convenient",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Are you convenience on Monday?",
          "feedback": "Not correct."
        },
        {
          "text": "Is Monday convenient to you?",
          "feedback": "*convenient for*."
        },
        {
          "text": "Are you convenient on Monday?",
          "feedback": "The day is convenient, not the person."
        },
        {
          "text": "Is Monday convenient for you?",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "situation-words.p-reluctant",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "She was reluctant to lend her car.",
          "correct": true,
          "feedback": "Yes: *reluctant to*."
        },
        {
          "text": "She was reluctant lending her car.",
          "feedback": "*reluctant to*."
        },
        {
          "text": "She was reluctant of lending her car.",
          "feedback": "*reluctant to*."
        },
        {
          "text": "She was reluctant for lending her car.",
          "feedback": "*reluctant to*."
        }
      ]
    },
    {
      "id": "situation-words.p-ambiguous",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The message *Meet me at the gate* could mean the front gate or the back gate. It's:",
      "options": [
        {
          "text": "ambiguous",
          "correct": true,
          "feedback": "Yes: could mean two things."
        },
        {
          "text": "rewarding",
          "feedback": "That means satisfying."
        },
        {
          "text": "feasible",
          "feedback": "That means possible to do."
        },
        {
          "text": "subtle",
          "feedback": "That means small and hard to notice."
        }
      ]
    },
    {
      "id": "situation-words.p-crucial",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is natural?",
      "options": [
        {
          "text": "Getting the visa is inevitable for us.",
          "feedback": "*Inevitable* = can't be avoided."
        },
        {
          "text": "Getting the visa is crucial.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Getting the visa is very crucial.",
          "feedback": "*Crucial* is already strong."
        },
        {
          "text": "Getting the visa is hectic important.",
          "feedback": "Not correct."
        }
      ]
    },
    {
      "id": "situation-words.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the extra word.",
      "text": "This is a [very] crucial meeting.",
      "explanation": "*a crucial meeting*.",
      "form": "tap"
    },
    {
      "id": "situation-words.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "Are [you] convenient at 11?",
      "explanation": "*Is 11 convenient for you?*",
      "form": "tap"
    },
    {
      "id": "situation-words.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that doesn't fit a person.",
      "text": "Our team leader is very [hectic].",
      "explanation": "*busy*; *hectic* is for days and schedules.",
      "form": "tap"
    },
    {
      "id": "situation-words.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "He seemed reluctant [for] signing the contract.",
      "explanation": "*reluctant to sign*.",
      "form": "tap"
    },
    {
      "id": "situation-words.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word used wrongly: it means can't be avoided.",
      "text": "A good night's sleep is [inevitable] for students.",
      "explanation": "*essential*.",
      "form": "tap"
    },
    {
      "id": "situation-words.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that doesn't fit: the price is fair.",
      "text": "₹200 for a taxi to the airport is very [ambiguous].",
      "explanation": "*reasonable*.",
      "form": "tap"
    },
    {
      "id": "situation-words.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which word fits?",
      "columns": [
        "optional",
        "urgent",
        "temporary"
      ],
      "rows": [
        {
          "label": "you can choose",
          "answer": [
            0
          ]
        },
        {
          "label": "must be done now",
          "answer": [
            1
          ]
        },
        {
          "label": "only for a short time",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Matching meanings.",
      "form": "table"
    },
    {
      "id": "situation-words.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Less or more important?",
      "columns": [
        "less important",
        "more important"
      ],
      "rows": [
        {
          "label": "useful",
          "answer": [
            0
          ]
        },
        {
          "label": "crucial",
          "answer": [
            1
          ]
        },
        {
          "label": "essential",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "useful → important → essential → crucial.",
      "form": "table"
    },
    {
      "id": "situation-words.p-sort-d",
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
          "label": "Is 3 pm convenient for you?",
          "answer": [
            0
          ]
        },
        {
          "label": "Are you convenient at 3 pm?",
          "answer": [
            1
          ]
        },
        {
          "label": "It's been a hectic week.",
          "answer": [
            0
          ]
        },
        {
          "label": "She's a very hectic person.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Convenient and hectic describe times, not people.",
      "form": "table"
    },
    {
      "id": "situation-words.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *This step is very crucial.*",
      "fields": [
        {
          "answers": [
            "This step is crucial.",
            "This step is essential.",
            "This step is really crucial."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No *very* with *crucial*.",
      "form": "fix"
    },
    {
      "id": "situation-words.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *Are you convenient tomorrow?*",
      "fields": [
        {
          "answers": [
            "Is tomorrow convenient for you?",
            "Is tomorrow convenient?",
            "Are you free tomorrow?",
            "Does tomorrow suit you?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "The time is convenient.",
      "form": "fix"
    },
    {
      "id": "situation-words.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *He is reluctant for joining the team.*",
      "fields": [
        {
          "answers": [
            "He is reluctant to join the team.",
            "He's reluctant to join the team."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*reluctant to*.",
      "form": "fix"
    },
    {
      "id": "situation-words.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Use one word for *not compulsory* and type the sentence: *The training is not compulsory.*",
      "fields": [
        {
          "answers": [
            "The training is optional."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*optional*.",
      "form": "fix"
    },
    {
      "id": "situation-words.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *Exercise is inevitable for good health.*",
      "fields": [
        {
          "answers": [
            "Exercise is essential for good health.",
            "Exercise is important for good health.",
            "Exercise is vital for good health.",
            "Exercise is necessary for good health."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Inevitable* = can't be avoided.",
      "form": "fix"
    },
    {
      "id": "situation-words.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *My mother is a very hectic person.*",
      "fields": [
        {
          "answers": [
            "My mother is a very busy person.",
            "My mother is very busy.",
            "My mother has a hectic schedule.",
            "My mother has a very hectic schedule."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Hectic* is for schedules.",
      "form": "fix"
    },
    {
      "id": "situation-words.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What do *optional* and *compulsory* mean? Give an example of one. [2]",
      "modelAnswer": "Optional means you can choose; compulsory means you must.\nFor example: The Saturday class is optional.",
      "form": "short"
    },
    {
      "id": "situation-words.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is *Are you convenient?* wrong, and what should you say? [2]",
      "modelAnswer": "Convenient describes a time or plan, not a person.\nSay: Is 3 pm convenient for you? or Are you free at 3 pm?",
      "form": "short"
    },
    {
      "id": "situation-words.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain *inevitable*, give a correct example, and a common wrong use. [3]",
      "modelAnswer": "Inevitable means something can't be avoided.\nCorrect: With this traffic, some delay is inevitable.\nWrong: Water is inevitable for life (say essential).",
      "form": "short"
    },
  ],
  // practice-bank:end
};

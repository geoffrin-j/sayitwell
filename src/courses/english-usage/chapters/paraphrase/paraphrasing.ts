import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 17 (Say it better: everyday upgrades), gap check 3. Paraphrasing: say it another way.

export const paraphrasing: Topic = {
  id: "paraphrasing",
  ...usageLesson("paraphrasing", {
    title: "Say it another way: paraphrasing",
    summary: "Saying the same idea in different words, a key skill for explaining, summarising, interviews and not copying: three ways to paraphrase (change the words: start → begin; change the structure: The rain delayed the bus → The bus was late because of the rain; change the order or the focus), checking you kept the meaning, simpler words for a listener (In other words…, What I mean is…), and slips like changing the meaning, changing only one word, and using a long word that doesn't fit.",
    workshop: "Spot good and bad paraphrases, then say one idea three ways.",
    notes: [
      {
        heading: "Why paraphrase?",
        text: "- To **explain** when someone doesn't understand: **In other words, …**\n- To **check** you've understood: **So what you're saying is…**\n- To **summarise** without copying the original.\n- In **interviews and discussions**, to show you understood the question.",
      },
      {
        heading: "Three ways",
        text: "1. **Change the words**: *The meeting will start at ten.* → *The meeting will **begin** at ten.*\n2. **Change the structure**: *The rain delayed the bus.* → *The bus was late **because of** the rain.*\n3. **Change the order or focus**: *Most students take the bus because it's cheap.* → *Because it's cheap, the bus is how most students travel.*\nThe best paraphrases often use two or three of these together.",
      },
      {
        heading: "Keep the meaning",
        text: "A paraphrase must say **the same thing**: not more, not less.\n- Original: *Some customers complained about the delay.*\n- ✗ *All customers were angry about the delay.* (changes *some* to *all*)\n- ✓ *A few customers were unhappy that the order was late.*",
      },
      {
        heading: "Simpler is often better",
        text: "Paraphrasing for a listener usually means **simpler**, not fancier:\n- *The policy will be implemented with immediate effect.* → **In other words, the new rule starts today.**\nUse a long word only if it fits exactly.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- Changing one word and copying the rest\n- Changing the meaning (*some* → *all*, *may* → *will*)\n- Choosing a word from a list that doesn't fit: *The meeting will commence its beginning*\n- Making it longer and harder instead of clearer",
      },
    ],
    sheet: {
      definitions: [{ term: "paraphrase", meaning: "Say the same idea in different words." }],
      points: ["Change the words, the structure, or the order.", "Keep exactly the same meaning.", "For a listener: simpler, with *In other words…*"],
      mistakes: ["changing only one word", "changing the meaning", "making it harder"],
      tip: "Cover the original, then say it your way.",
    },
    choose: [
      { name: "keep", question: "Original: *Some staff may work from home on Fridays.* Which paraphrase keeps the meaning?", right: ["A few employees might be allowed to work from home on Fridays.", "Yes."], wrong: [["All staff will work from home on Fridays.", "Changes *some* and *may*."], ["Staff must work from home on Fridays.", "Changes the meaning."], ["Some staff may work from home on Fridays.", "Not a paraphrase: copied."]] },
      { name: "structure", question: "Original: *The storm closed the school.* Which changes the structure?", right: ["The school was closed because of the storm.", "Yes."], wrong: [["The storm shut the school.", "Only one word changed."], ["The storm closed the college.", "Changes the meaning."], ["The storm closed the school today.", "Adds information."]] },
      { name: "simpler", question: "Explain to a friend: *Payment must be remitted prior to the due date.*", right: ["In other words, pay before the last date.", "Yes: simpler."], wrong: [["Remittance prior is due.", "Harder."], ["You must pay after the date.", "Wrong meaning."], ["Payment remitted must be prior.", "Harder."]] },
    ],
    fixes: [
      { name: "because", question: "Paraphrase with *because of* and type it: *Heavy traffic delayed the bus.* (start *The bus was late*)", answers: ["The bus was late because of heavy traffic.", "The bus was late because of the heavy traffic."], why: "Changed structure, same meaning." },
    ],
    orders: [
      { name: "other-words", question: "Put the words in order.", answers: ["In other words, the rule starts today."], why: "Explaining more simply." },
    ],
    teach: {
      prompt: "Teach it: how do you paraphrase well?",
      model: "Paraphrasing means saying the same idea in different words. You can change the words, like start to begin; change the structure, like The rain delayed the bus to The bus was late because of the rain; or change the order and focus. Keep exactly the same meaning: don't turn some into all or may into will. For a listener, make it simpler, starting with In other words. Don't just change one word and copy the rest.",
    },
    exam: {
      sort: { question: "Good paraphrase or not? Original: *Most residents want a new bus stop.*", columns: ["good", "not good"], rows: [["The majority of people living here would like a new bus stop.", 0], ["All residents demand a bus stop now.", 1], ["A new bus stop is what most residents want.", 0], ["Most residents want a new bus stop.", 1]], why: "Same meaning, different words." },
      tap: { question: "Tap the change in meaning.", text: "Original: *The shop may close early.* Paraphrase: The shop [will definitely] close before its usual time.", why: "*may* ≠ *will definitely*." },
      fix: { question: "Type the phrase that starts a simpler explanation: *In ___ words, …*", answers: ["other"], why: "*In other words*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "paraphrasing.p-what",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "To paraphrase means:",
      "options": [
        {
          "text": "to say the same idea in different words",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "to change the meaning",
          "feedback": "No."
        },
        {
          "text": "to copy the sentence exactly",
          "feedback": "No."
        },
        {
          "text": "to translate",
          "feedback": "Not exactly."
        }
      ]
    },
    {
      "id": "paraphrasing.p-words",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Original: *The shop opens at nine.* Which changes the words?",
      "options": [
        {
          "text": "The shop opened at nine.",
          "feedback": "Changes the time."
        },
        {
          "text": "The shop closes at nine.",
          "feedback": "Changes the meaning."
        },
        {
          "text": "The shop starts business at nine.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The shop opens at nine.",
          "feedback": "Copied."
        }
      ]
    },
    {
      "id": "paraphrasing.p-structure",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Original: *The strike delayed the trains.* Which changes the structure?",
      "options": [
        {
          "text": "The strike delayed the buses.",
          "feedback": "Changes meaning."
        },
        {
          "text": "The trains were late because of the strike.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The strike delayed the trains today.",
          "feedback": "Adds information."
        },
        {
          "text": "The strike slowed the trains.",
          "feedback": "Only one word."
        }
      ]
    },
    {
      "id": "paraphrasing.p-meaning",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Original: *Some parents may attend.* Which keeps the meaning?",
      "options": [
        {
          "text": "All parents will attend.",
          "feedback": "Changes meaning."
        },
        {
          "text": "A few parents might come.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "No parents are coming.",
          "feedback": "Opposite."
        },
        {
          "text": "Parents must attend.",
          "feedback": "Changes meaning."
        }
      ]
    },
    {
      "id": "paraphrasing.p-listener",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Paraphrasing for a listener usually means:",
      "options": [
        {
          "text": "speaking faster",
          "feedback": "No."
        },
        {
          "text": "using rare words",
          "feedback": "No."
        },
        {
          "text": "making it longer",
          "feedback": "No."
        },
        {
          "text": "making it simpler",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "paraphrasing.p-check",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which phrase checks you've understood someone?",
      "options": [
        {
          "text": "I don't care.",
          "feedback": "No."
        },
        {
          "text": "Okay, whatever.",
          "feedback": "No."
        },
        {
          "text": "Repeat it.",
          "feedback": "Rude."
        },
        {
          "text": "So what you're saying is…",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "paraphrasing.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the phrase that starts a simpler explanation.",
      "text": "[In other words], the office is closed tomorrow.",
      "explanation": "*In other words*.",
      "form": "tap"
    },
    {
      "id": "paraphrasing.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the change in meaning.",
      "text": "Original: *Some staff left.* Paraphrase: [All the staff] left the company.",
      "explanation": "*some* ≠ *all*.",
      "form": "tap"
    },
    {
      "id": "paraphrasing.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the change in meaning.",
      "text": "Original: *The price may rise.* Paraphrase: The price [will] go up.",
      "explanation": "*may* ≠ *will*.",
      "form": "tap"
    },
    {
      "id": "paraphrasing.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the checking phrase.",
      "text": "[So what you're saying is] the meeting is moved?",
      "explanation": "Checking.",
      "form": "tap"
    },
    {
      "id": "paraphrasing.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the added information.",
      "text": "Original: *The bus was late.* Paraphrase: The bus arrived late [because the driver was ill].",
      "explanation": "Don't add.",
      "form": "tap"
    },
    {
      "id": "paraphrasing.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that doesn't fit.",
      "text": "The meeting will [commence its beginning] at ten.",
      "explanation": "*begin*.",
      "form": "tap"
    },
    {
      "id": "paraphrasing.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Paraphrase or copy? Original: *The road is closed.*",
      "columns": [
        "paraphrase",
        "copy"
      ],
      "rows": [
        {
          "label": "You can't use the road.",
          "answer": [
            0
          ]
        },
        {
          "label": "The road is closed.",
          "answer": [
            1
          ]
        },
        {
          "label": "The road isn't open.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Different words, same meaning.",
      "form": "table"
    },
    {
      "id": "paraphrasing.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which way of paraphrasing?",
      "columns": [
        "change the words",
        "change the structure"
      ],
      "rows": [
        {
          "label": "start → begin",
          "answer": [
            0
          ]
        },
        {
          "label": "The rain delayed us → We were late because of the rain",
          "answer": [
            1
          ]
        },
        {
          "label": "big → large",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Ways to paraphrase.",
      "form": "table"
    },
    {
      "id": "paraphrasing.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Keeps the meaning or changes it? Original: *Most people liked the plan.*",
      "columns": [
        "keeps",
        "changes"
      ],
      "rows": [
        {
          "label": "The majority were happy with the plan.",
          "answer": [
            0
          ]
        },
        {
          "label": "Everyone loved the plan.",
          "answer": [
            1
          ]
        },
        {
          "label": "The plan was popular with most people.",
          "answer": [
            0
          ]
        },
        {
          "label": "Nobody liked the plan.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Same meaning.",
      "form": "table"
    },
    {
      "id": "paraphrasing.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the phrase that starts a simpler explanation: *In ___ words, …*",
      "fields": [
        {
          "answers": [
            "other"
          ],
          "format": "text"
        }
      ],
      "explanation": "*In other words*.",
      "form": "fix"
    },
    {
      "id": "paraphrasing.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "In other words, the shop is closed."
      ],
      "explanation": "Simpler.",
      "form": "fix"
    },
    {
      "id": "paraphrasing.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Paraphrase with *because of* and type it: *Heavy traffic delayed the bus.* (start *The bus was late*)",
      "fields": [
        {
          "answers": [
            "The bus was late because of heavy traffic.",
            "The bus was late because of the heavy traffic."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Changed structure.",
      "form": "fix"
    },
    {
      "id": "paraphrasing.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Paraphrase with *begin* and type it: *The class will start at ten.*",
      "fields": [
        {
          "answers": [
            "The class will begin at ten."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Changed word.",
      "form": "fix"
    },
    {
      "id": "paraphrasing.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "So what you're saying is that we need more time?"
      ],
      "explanation": "Checking.",
      "form": "fix"
    },
    {
      "id": "paraphrasing.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Paraphrase with *because of* and type it: *The storm closed the school.* (start *The school was closed*)",
      "fields": [
        {
          "answers": [
            "The school was closed because of the storm."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Changed structure.",
      "form": "fix"
    },
    {
      "id": "paraphrasing.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two reasons to paraphrase. [2]",
      "modelAnswer": "To explain something more simply to a listener.\nTo summarise without copying the original.",
      "form": "short"
    },
    {
      "id": "paraphrasing.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Name two ways to paraphrase. [2]",
      "modelAnswer": "Change the words, like start to begin.\nChange the structure: The bus was late because of the rain.",
      "form": "short"
    },
    {
      "id": "paraphrasing.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What are three common mistakes when paraphrasing? [3]",
      "modelAnswer": "Changing only one word and copying the rest.\nChanging the meaning, such as some to all.\nMaking it longer and harder instead of clearer.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

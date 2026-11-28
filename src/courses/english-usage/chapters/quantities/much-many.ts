import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// General English, notes then a workshop (docs/english.md). Much / many / a lot of; countable and uncountable nouns.

export const muchMany: Topic = {
  id: "much-many",
  ...usageLesson("much-many", {
    title: "Much or many?",
    summary: "Telling countable from uncountable nouns, using many with countable nouns (many books) and much with uncountable ones (much time), a lot of with both, how much / how many, and the uncountable nouns that trip people up (information, advice, furniture, luggage).",
    notes: [
      {
        heading: "Countable or uncountable?",
        text: "- **Countable** nouns can be counted and have a plural: one book, two **books**; a chair, three **chairs**.\n- **Uncountable** nouns can't be counted and have no plural: **water**, **money**, **time**, **rice**, **information**, **advice**, **furniture**, **luggage**, **homework**, **traffic**.",
      },
      {
        heading: "Many, much, a lot of",
        text: "- **many** + plural countable: **many** friends, **How many** books? ✓\n- **much** + uncountable: **much** time, **How much** money? ✓\n- **a lot of / lots of** + both: **a lot of** friends, **a lot of** time ✓\n*Much* sounds formal in positive sentences; in everyday speech we say *a lot of*: *I have **a lot of** homework* (more natural than *much homework*). In questions and negatives, *much* is normal: *I don't have **much** time.*",
      },
      {
        heading: "The tricky uncountables",
        text: "These are uncountable in English (no *-s*, no *a*):\n- **information, advice, furniture, luggage, equipment, news, homework, research**\n- ✗ *an advice*, ✗ *informations*, ✗ *furnitures*\n- To count them: **a piece of** advice, **two pieces of** luggage ✓",
      },
      {
        heading: "How much or how many?",
        tone: "example",
        text: "*How ___ sugar?* → sugar is uncountable → **How much sugar?**\n*How ___ eggs?* → eggs are countable → **How many eggs?**\n*How ___ luggage do you have?* → uncountable → **How much luggage?**",
      },
      { heading: "Common mistakes", tone: "mistake", text: "- *How much people* → **How many people**\n- *many money* → **much money** / **a lot of money**\n- *informations, advices* → **information, advice**\n- *an advice* → **some advice** / **a piece of advice**" },
    ],
    sheet: {
      definitions: [
        { term: "many", meaning: "With plural countable nouns: many books, how many?" },
        { term: "much", meaning: "With uncountable nouns: much time, how much? (mainly in questions and negatives)." },
        { term: "a lot of", meaning: "With both, in everyday positive sentences." },
      ],
      points: ["information, advice, furniture, luggage, news: uncountable.", "a piece of advice / two pieces of luggage."],
      mistakes: ["how much people", "many money", "informations", "an advice"],
      tip: "Can you put a number in front of it? Countable: many.",
    },
    choose: [
      { name: "people", question: "How ___ people came to the party?", right: ["many", "Yes. *people* is countable."], wrong: [["much", "*people* is countable: *many*."], ["a lot", "Needs *of*, and doesn't fit *How*."], ["more", "Doesn't fit."]] },
      { name: "advice", question: "Can you give me some ___?", right: ["advice", "Yes. Uncountable: no *-s*."], wrong: [["advices", "No plural."], ["an advice", "No *an*."], ["advise", "That's the verb."]] },
    ],
    message: {
      prompt: "Here's a message. Tap every sentence with a **much / many** or uncountable-noun mistake. There are 4.",
      segments: [
        err(1, "I don't have many time to reply, sorry!", "Mistake: *time* is uncountable: **much time**.", true),
        err(2, "How much students are coming to the trip?", "Mistake: *students* are countable: **How many students**."),
        ok("I've packed a lot of snacks.", "Correct: *a lot of* works with both."),
        err(3, "Please bring all your luggages to the hall by eight.", "Mistake: uncountable: **all your luggage**.", true),
        err(4, "The guide has given us lots of useful informations.", "Mistake: uncountable: **information**."),
        ok("I don't think we'll need much money.", "Correct: *much* + uncountable in a negative."),
      ],
      ideas: ["many time → much time", "How much students → How many", "luggages → luggage", "informations → information"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *How much eggs do we need?*", answers: ["How many eggs do we need?"], why: "Countable: *many*." },
      { name: "fix2", question: "Correct the sentence and type it: *She gave me an useful advice.*", answers: ["She gave me some useful advice.", "She gave me a useful piece of advice.", "She gave me useful advice.", "She gave me a piece of useful advice."], why: "*advice* is uncountable." },
    ],
    teach: {
      prompt: "Teach it: how do you choose between much and many?",
      model: "Use many with plural countable nouns, things you can count, as in many books or how many people. Use much with uncountable nouns, like time, money or water, mostly in questions and negatives: how much time, I don't have much money. In everyday positive sentences, a lot of works with both. Nouns like information, advice, furniture and luggage are uncountable, so they never take -s or a; say a piece of advice.",
    },
    exam: {
      sort: { question: "much or many?", columns: ["much", "many"], rows: [["How ___ water?", 0], ["How ___ bottles?", 1], ["not ___ furniture", 0], ["too ___ cars", 1]], why: "Uncountable: much. Countable: many." },
      tap: { question: "Tap the wrong word.", text: "We have too [much] chairs in this room.", why: "*chairs* is countable: *many*." },
      fix: { question: "Correct the sentence and type it: *I have many homework tonight.*", answers: ["I have a lot of homework tonight.", "I have lots of homework tonight.", "I have much homework tonight."], why: "*homework* is uncountable: *a lot of*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "much-many.p-many",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How ___ brothers do you have?",
      "options": [
        {
          "text": "lot",
          "feedback": "Wrong."
        },
        {
          "text": "much",
          "feedback": "*brothers* is countable."
        },
        {
          "text": "more",
          "feedback": "Wrong."
        },
        {
          "text": "many",
          "correct": true,
          "feedback": "Yes. Countable."
        }
      ]
    },
    {
      "id": "much-many.p-much",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How ___ water should I drink?",
      "options": [
        {
          "text": "lots",
          "feedback": "Wrong."
        },
        {
          "text": "many",
          "feedback": "*water* is uncountable."
        },
        {
          "text": "few",
          "feedback": "Wrong."
        },
        {
          "text": "much",
          "correct": true,
          "feedback": "Yes. Uncountable."
        }
      ]
    },
    {
      "id": "much-many.p-info",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Thanks for the ___.",
      "options": [
        {
          "text": "an information",
          "feedback": "No *an*."
        },
        {
          "text": "informations",
          "feedback": "No plural."
        },
        {
          "text": "information",
          "correct": true,
          "feedback": "Yes. Uncountable."
        },
        {
          "text": "informs",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "much-many.p-neg",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "I don't have ___ time.",
      "options": [
        {
          "text": "a lot",
          "feedback": "Needs *of*."
        },
        {
          "text": "few",
          "feedback": "Countable."
        },
        {
          "text": "much",
          "correct": true,
          "feedback": "Yes. Uncountable, negative."
        },
        {
          "text": "many",
          "feedback": "*time* is uncountable."
        }
      ]
    },
    {
      "id": "much-many.p-luggage",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "We have too much luggage.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "We have too much luggages.",
          "feedback": "No plural."
        },
        {
          "text": "We have too many luggages.",
          "feedback": "*luggage* is uncountable."
        },
        {
          "text": "We have too many luggage.",
          "feedback": "Uncountable: *much*."
        }
      ]
    },
    {
      "id": "much-many.p-piece",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Let me give you a piece of advice.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Let me give you some advices.",
          "feedback": "No plural."
        },
        {
          "text": "Let me give you many advice.",
          "feedback": "Uncountable."
        },
        {
          "text": "Let me give you an advice.",
          "feedback": "*a piece of advice*."
        }
      ]
    },
    {
      "id": "much-many.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "How [much] people came?",
      "explanation": "*many*.",
      "form": "tap"
    },
    {
      "id": "much-many.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "There isn't [many] milk left.",
      "explanation": "*much*.",
      "form": "tap"
    },
    {
      "id": "much-many.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "She gave me some useful [advices].",
      "explanation": "*advice*.",
      "form": "tap"
    },
    {
      "id": "much-many.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "We bought new [furnitures] for the flat.",
      "explanation": "*furniture*.",
      "form": "tap"
    },
    {
      "id": "much-many.p-tap-d1",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two wrong words.",
      "text": "How [much] books and how [many] paper do you need?",
      "explanation": "*many books*; *much paper*.",
      "form": "tap"
    },
    {
      "id": "much-many.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "The [informations] on this website are wrong.",
      "explanation": "*information is*.",
      "form": "tap"
    },
    {
      "id": "much-many.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "much or many?",
      "columns": [
        "much",
        "many"
      ],
      "rows": [
        {
          "label": "___ sugar",
          "answer": [
            0
          ]
        },
        {
          "label": "___ cups",
          "answer": [
            1
          ]
        },
        {
          "label": "___ money",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Uncountable: much.",
      "form": "table"
    },
    {
      "id": "much-many.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Countable or uncountable?",
      "columns": [
        "Countable",
        "Uncountable"
      ],
      "rows": [
        {
          "label": "chair",
          "answer": [
            0
          ]
        },
        {
          "label": "furniture",
          "answer": [
            1
          ]
        },
        {
          "label": "suitcase",
          "answer": [
            0
          ]
        },
        {
          "label": "luggage",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Learn these pairs.",
      "form": "table"
    },
    {
      "id": "much-many.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Correct or not?",
      "columns": [
        "Correct",
        "Wrong"
      ],
      "rows": [
        {
          "label": "I have a lot of homework.",
          "answer": [
            0
          ]
        },
        {
          "label": "How many news is there?",
          "answer": [
            1
          ]
        },
        {
          "label": "There aren't many cars.",
          "answer": [
            0
          ]
        },
        {
          "label": "She did many researches.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "*news*, *research*: uncountable.",
      "form": "table"
    },
    {
      "id": "much-many.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *How much children are there?*",
      "fields": [
        {
          "answers": [
            "How many children are there?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*many*.",
      "form": "fix"
    },
    {
      "id": "much-many.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *We don't have many bread.*",
      "fields": [
        {
          "answers": [
            "We don't have much bread."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*much*.",
      "form": "fix"
    },
    {
      "id": "much-many.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *Can you give me some informations?*",
      "fields": [
        {
          "answers": [
            "Can you give me some information?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No plural.",
      "form": "fix"
    },
    {
      "id": "much-many.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *I have many luggage.*",
      "fields": [
        {
          "answers": [
            "I have a lot of luggage."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Uncountable: *a lot of*.",
      "form": "fix"
    },
    {
      "id": "much-many.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *She gave me an advice and many informations.*",
      "fields": [
        {
          "answers": [
            "She gave me some advice and a lot of information."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Uncountable nouns.",
      "form": "fix"
    },
    {
      "id": "much-many.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *How many money do you need for so much tickets?*",
      "fields": [
        {
          "answers": [
            "How much money do you need for so many tickets?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*much money*; *many tickets*.",
      "form": "fix"
    },
    {
      "id": "much-many.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "When do we use *much* and when *many*? Give an example of each. [2]",
      "modelAnswer": "Many is used with plural countable nouns, e.g. many books.\nMuch is used with uncountable nouns, e.g. much water.",
      "form": "short"
    },
    {
      "id": "much-many.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is *informations* wrong? How do you talk about one item of it? [2]",
      "modelAnswer": "Information is uncountable, so it has no plural.\nFor one item, say a piece of information.",
      "form": "short"
    },
    {
      "id": "much-many.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain why *I have much homework* sounds unnatural, and give a better version. [3]",
      "modelAnswer": "Much is correct with uncountable nouns but sounds formal in positive sentences.\nIn everyday speech we use a lot of instead.\nA better version is: I have a lot of homework.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

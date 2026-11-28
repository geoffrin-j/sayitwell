import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 26 (Learning on your own). Using a learner's dictionary.

export const learnerDictionary: Topic = {
  id: "learner-dictionary",
  ...usageLesson("learner-dictionary", {
    title: "Using a learner's dictionary",
    summary: "Why a learner's dictionary (simple English explanations with examples) is better than a translation app for learning; what an entry tells you: stress, word class, meanings, patterns, countable or uncountable, labels such as formal or informal, and example sentences; choosing the right meaning for your sentence; checking patterns before you use a new word (suggest doing, not suggest me to do; advice is uncountable); and deciding which words are worth looking up.",
    workshop: "Read dictionary information, choose the right meaning and pattern, then fix sentences a dictionary would have saved.",
    notes: [
      {
        heading: "Why a learner's dictionary?",
        text: "A translation app gives you a word. A **learner's dictionary** shows you how to **use** it: meaning in simple English, example sentences, the words it goes with and the grammar around it. Free ones online include the **Cambridge Dictionary** and **Oxford Learner's Dictionaries**. Use the *learner's* version (for students of English), not the big dictionary for native speakers.",
      },
      {
        heading: "What an entry tells you",
        text: "Here is what an entry for *suggest* tells you:\n- **Stress:** /səˈdʒest/. The mark ˈ comes before the strong syllable: sug-GEST.\n- **Word class:** verb.\n- **Meaning:** to put forward an idea or a plan.\n- **Pattern:** *suggest doing something*; *suggest that someone does something*.\n- **Example:** *She suggested taking the train.*\n- **Label:** none here. Other words may say *formal*, *informal* or *old-fashioned*.",
      },
      {
        heading: "Read past the first line",
        text: "- **Many words have several meanings.** Read them all and choose the one that fits your sentence. *Charge* can mean a price, power in a battery or an accusation.\n- **Check the pattern.** The pattern tells you that *suggest me to go* is wrong.\n- **Check countable or uncountable.** **C** means countable (*a chair, two chairs*); **U** means uncountable: *advice*, *information*, *equipment* have no plural.\n- **Check the label.** A word marked *informal* is fine with friends, not in a formal email.",
      },
      {
        heading: "Which words to look up",
        tone: "tip",
        text: "Don't look up every word: you'll stop enjoying the text. First **guess from the sentence**. Look a word up when it **blocks the meaning**, when you've **met it twice**, or when you **want to use it** yourself.",
      },
    ],
    sheet: {
      definitions: [
        { term: "learner's dictionary", meaning: "Simple explanations, examples and patterns for students of English." },
        { term: "pattern", meaning: "The grammar a word needs: *suggest doing*, *interested in*." },
        { term: "C / U", meaning: "Countable (has a plural) or uncountable (no plural)." },
      ],
      points: ["Read all the meanings; choose the one that fits.", "Check stress, pattern, C or U, and labels.", "Copy an example sentence, not just the meaning."],
      mistakes: ["using only a translation app", "stopping at the first meaning", "advices, informations"],
      tip: "Guess first; look up words that block the meaning or that you want to use.",
    },
    choose: [
      { name: "why", question: "Why is a learner's dictionary better than a translation app for learning a new word?", right: ["it shows how to use the word: examples, patterns and labels", "Yes."], wrong: [["it's always shorter", "Not the point."], ["it gives the word in Malayalam", "That's a translation app."], ["it has more pictures", "Not the point."]] },
      { name: "uncountable", question: "A dictionary marks *advice* as **U**. Which sentence is right?", right: ["She gave me some useful advice.", "Yes: no plural, no *an*."], wrong: [["She gave me some useful advices.", "Uncountable: no plural."], ["She gave me an useful advice.", "Uncountable: no *a* or *an*."], ["She gave me a advice.", "Uncountable."]] },
      { name: "stress", question: "The dictionary shows /ɪˈkɒnəmi/ for *economy*. Where's the stress?", right: ["e-CON-o-my", "Yes: the mark comes before the strong syllable."], wrong: [["E-con-o-my", "Look where the mark is."], ["e-con-O-my", "Look where the mark is."], ["e-con-o-MY", "Look where the mark is."]] },
    ],
    fixes: [
      { name: "suggest", question: "The dictionary says *suggest doing something*. Correct it and type it: *He suggested me to take a taxi.*", answers: ["He suggested taking a taxi.", "He suggested that I take a taxi.", "He suggested that I should take a taxi.", "He suggested I take a taxi."], why: "*suggest doing* / *suggest that someone does*." },
      { name: "information", question: "*Information* is marked **U**. Correct it and type it: *Can you send me the informations?*", answers: ["Can you send me the information?"], why: "Uncountable: no plural." },
    ],
    teach: {
      prompt: "Teach it: how do you use a learner's dictionary well?",
      model: "Use a learner's dictionary, not only a translation app, because it shows how to use a word. Read all the meanings and choose the one that fits your sentence. Check the stress mark, the word class, the pattern (for example, suggest doing, not suggest me to do), whether a noun is countable or uncountable, and labels like formal or informal. Copy an example sentence. Don't look up every word: guess first, and look up words that block the meaning or that you want to use.",
    },
    exam: {
      sort: { question: "Countable or uncountable?", columns: ["countable", "uncountable"], rows: [["chair", 0], ["advice", 1], ["suggestion", 0], ["equipment", 1]], why: "Uncountable nouns have no plural." },
      tap: { question: "Tap the word that should have no plural.", text: "Thanks for all the [informations] you sent.", why: "*information* is uncountable." },
      fix: { question: "Correct it and type it: *She suggested me to apply.*", answers: ["She suggested that I apply.", "She suggested that I should apply.", "She suggested I apply.", "She suggested applying."], why: "*suggest that…* / *suggest doing*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "learner-dictionary.p-practice",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What does a learner's dictionary give you that a translation app often doesn't?",
      "options": [
        {
          "text": "examples, patterns and labels that show how to use the word",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "the word in your own language",
          "feedback": "That's what an app gives."
        },
        {
          "text": "a picture of the word",
          "feedback": "Not the point."
        },
        {
          "text": "only the spelling",
          "feedback": "Much more than that."
        }
      ]
    },
    {
      "id": "learner-dictionary.p-countable",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In a dictionary, **C** next to a noun means:",
      "options": [
        {
          "text": "common",
          "feedback": "No."
        },
        {
          "text": "correct",
          "feedback": "No."
        },
        {
          "text": "casual",
          "feedback": "That's a label like *informal*."
        },
        {
          "text": "countable: it has a plural",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "learner-dictionary.p-meanings",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A word has five meanings in the dictionary. What should you do?",
      "options": [
        {
          "text": "give up",
          "feedback": "Read them all."
        },
        {
          "text": "read them and choose the one that fits your sentence",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "use the longest one",
          "feedback": "No."
        },
        {
          "text": "use the first one",
          "feedback": "It may not fit."
        }
      ]
    },
    {
      "id": "learner-dictionary.p-label",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A word is labelled *informal*. Where can you use it?",
      "options": [
        {
          "text": "nowhere",
          "feedback": "It's fine in the right place."
        },
        {
          "text": "in a formal job application",
          "feedback": "Too casual."
        },
        {
          "text": "only in exams",
          "feedback": "No."
        },
        {
          "text": "with friends and in casual messages",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "learner-dictionary.p-pattern",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The dictionary says *interested in something*. Which is right?",
      "options": [
        {
          "text": "I'm interested in photography.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I'm interested photography.",
          "feedback": "Needs *in*."
        },
        {
          "text": "I'm interested on photography.",
          "feedback": "*in*."
        },
        {
          "text": "I'm interested for photography.",
          "feedback": "*in*."
        }
      ]
    },
    {
      "id": "learner-dictionary.p-lookup",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "When is a word most worth looking up?",
      "options": [
        {
          "text": "every time you see a new word",
          "feedback": "Guess first."
        },
        {
          "text": "never",
          "feedback": "Sometimes you must."
        },
        {
          "text": "when it blocks the meaning or you want to use it",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "only if it's long",
          "feedback": "Length doesn't matter."
        }
      ]
    },
    {
      "id": "learner-dictionary.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that has no plural.",
      "text": "Could you give me some [advices] about the interview?",
      "explanation": "*advice* is uncountable.",
      "form": "tap"
    },
    {
      "id": "learner-dictionary.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the part of the entry that shows the stress.",
      "text": "economy [/ɪˈkɒnəmi/] noun: the system of money and trade",
      "explanation": "The mark ˈ comes before the strong syllable.",
      "form": "tap"
    },
    {
      "id": "learner-dictionary.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the mistake a dictionary pattern would fix.",
      "text": "My manager [suggested me to call] the client.",
      "explanation": "*suggested that I call* / *suggested calling*.",
      "form": "tap"
    },
    {
      "id": "learner-dictionary.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the label that tells you about formality.",
      "text": "gonna [informal]: going to",
      "explanation": "Labels show where a word fits.",
      "form": "tap"
    },
    {
      "id": "learner-dictionary.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that should have no plural.",
      "text": "We bought new [equipments] for the office.",
      "explanation": "*equipment* is uncountable.",
      "form": "tap"
    },
    {
      "id": "learner-dictionary.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong preposition.",
      "text": "She is good [in] explaining things.",
      "explanation": "*good at*.",
      "form": "tap"
    },
    {
      "id": "learner-dictionary.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Countable or uncountable?",
      "columns": [
        "countable",
        "uncountable"
      ],
      "rows": [
        {
          "label": "table",
          "answer": [
            0
          ]
        },
        {
          "label": "information",
          "answer": [
            1
          ]
        },
        {
          "label": "idea",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Uncountable nouns have no plural.",
      "form": "table"
    },
    {
      "id": "learner-dictionary.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which part of an entry tells you this?",
      "columns": [
        "stress mark",
        "label",
        "pattern"
      ],
      "rows": [
        {
          "label": "say it e-CON-o-my",
          "answer": [
            0
          ]
        },
        {
          "label": "don't use it in a formal letter",
          "answer": [
            1
          ]
        },
        {
          "label": "say *suggest doing*",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Parts of an entry.",
      "form": "table"
    },
    {
      "id": "learner-dictionary.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Countable or uncountable?",
      "columns": [
        "countable",
        "uncountable"
      ],
      "rows": [
        {
          "label": "suggestion",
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
          "label": "luggage",
          "answer": [
            1
          ]
        },
        {
          "label": "bag",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Furniture and luggage have no plural.",
      "form": "table"
    },
    {
      "id": "learner-dictionary.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct it and type it: *Thanks for the informations.*",
      "fields": [
        {
          "answers": [
            "Thanks for the information."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Uncountable.",
      "form": "fix"
    },
    {
      "id": "learner-dictionary.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Check the example sentences in the dictionary."
      ],
      "explanation": "Examples show use.",
      "form": "fix"
    },
    {
      "id": "learner-dictionary.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *He suggested me to rest.*",
      "fields": [
        {
          "answers": [
            "He suggested that I rest.",
            "He suggested that I should rest.",
            "He suggested I rest.",
            "He suggested resting."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*suggest that…* / *suggest doing*.",
      "form": "fix"
    },
    {
      "id": "learner-dictionary.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *I am interested on learning Excel.*",
      "fields": [
        {
          "answers": [
            "I am interested in learning Excel.",
            "I'm interested in learning Excel."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*interested in*.",
      "form": "fix"
    },
    {
      "id": "learner-dictionary.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Choose the meaning that fits your sentence."
      ],
      "explanation": "Several meanings.",
      "form": "fix"
    },
    {
      "id": "learner-dictionary.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct both nouns and type it: *We need more furnitures and equipments.*",
      "fields": [
        {
          "answers": [
            "We need more furniture and equipment."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Both are uncountable.",
      "form": "fix"
    },
    {
      "id": "learner-dictionary.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Name four things a learner's dictionary entry can tell you. [2]",
      "modelAnswer": "Stress, word class and meaning.\nPatterns, countable or uncountable, labels and examples.",
      "form": "short"
    },
    {
      "id": "learner-dictionary.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why read past the first meaning in a dictionary? [2]",
      "modelAnswer": "Many words have several meanings.\nYou need the one that fits your sentence.",
      "form": "short"
    },
    {
      "id": "learner-dictionary.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "When should you look a word up, and when should you just guess? [3]",
      "modelAnswer": "Guess from the sentence first, so you keep reading.\nLook it up when it blocks the meaning or you've met it twice.\nAlso look it up when you want to use it yourself.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 26 (Learning on your own). Keeping a word notebook.

export const wordNotebook: Topic = {
  id: "word-notebook",
  ...usageLesson("word-notebook", {
    title: "Keeping a word notebook",
    summary: "Choosing which new words to keep (words you will use, or have met twice: five to ten a week is plenty); what to write for each word: the stress, the sentence where you met it, the words it goes with, and a sentence of your own; reviewing after one, three and seven days by covering the meaning and saying a sentence; and using each new word within a week, in a message or a conversation.",
    workshop: "Choose which words to keep, build a good notebook entry, then fix entries that won't help you.",
    notes: [
      {
        heading: "Keep the useful words, not every word",
        text: "Keep words you will **use**: for your work, your studies, your daily life. Keep words you've **met twice**: they're common. Skip rare words you only need to understand once. **Five to ten new words a week** is plenty; a list of fifty you never review is just a list.",
      },
      {
        heading: "What to write",
        text: "Four things for each word, for example *deadline*:\n- **The word and its stress:** deadline (DEAD-line)\n- **Where you met it:** *The deadline is Friday.*\n- **The words it goes with:** meet, miss, extend a deadline\n- **Your own sentence:** *I met the deadline for my project.*\n\nThe **words it goes with** matter as much as the meaning: *meet a deadline*, not *complete a deadline*. Your **own sentence** makes the word yours.",
      },
      {
        heading: "Review: 1, 3, 7 days",
        text: "Cover the meaning and the sentences. Look at the word, say what it means, then **say a sentence with it aloud**. Review a new word after **one day**, **three days** and **seven days**. The site's **My words** page does this for the words you save from lessons.",
      },
      {
        heading: "Use it within a week",
        tone: "tip",
        text: "A word you've **used** stays; a word you've only written down fades. Put each new word into a message, an email, the Today plan's sentences or a conversation within a week.",
      },
    ],
    sheet: {
      definitions: [
        { term: "collocation", meaning: "Words that go together: *meet a deadline*, *heavy rain*." },
        { term: "review", meaning: "Look at it again: after 1, 3 and 7 days." },
        { term: "active word", meaning: "A word you can use, not just understand." },
      ],
      points: ["Keep 5–10 useful words a week.", "Write stress, the sentence you met, the words it goes with, your own sentence.", "Review after 1, 3 and 7 days; use it within a week."],
      mistakes: ["writing only the translation", "fifty words, never reviewed", "no example sentence"],
      tip: "Say your sentence aloud when you review: it trains your mouth as well as your memory.",
    },
    choose: [
      { name: "which", question: "Which word is most worth keeping in your notebook?", right: ["a word you'll need at work and have met twice", "Yes: useful and common."], wrong: [["a rare word from an old poem", "Understand it and move on."], ["every word you don't know", "Too many to review."], ["only long words", "Length doesn't matter."]] },
      { name: "entry", question: "Which notebook entry will help you most?", right: ["deadline (DEAD-line): meet / miss a deadline. *I met the deadline for my project.*", "Yes: stress, partners and your own sentence."], wrong: [["deadline = the translation in your language", "No partners, no sentence."], ["deadline", "Nothing to learn from."], ["deadline: a word", "Too vague."]] },
      { name: "review", question: "When should you review a new word?", right: ["after one, three and seven days", "Yes: spaced review."], wrong: [["only once, the same day", "It will fade."], ["every hour for a day", "Too much, too soon."], ["only before an exam", "Too late."]] },
    ],
    fixes: [
      { name: "collocation", question: "Fix the notebook sentence and type it: *I completed the deadline for my project.*", answers: ["I met the deadline for my project."], why: "*meet a deadline*." },
      { name: "own", question: "Write the notebook sentence correctly and type it: *My scooter is not much reliable.*", answers: ["My scooter is not very reliable.", "My scooter isn't very reliable."], why: "*not very reliable*." },
    ],
    teach: {
      prompt: "Teach it: how do you keep a word notebook that works?",
      model: "Keep only useful words: ones you'll use, or have met twice, about five to ten a week. For each, write the stress, the sentence where you met it, the words it goes with, like meet a deadline, and a sentence of your own. Review after one, three and seven days: cover the meaning, say what it means and say a sentence aloud. Use every new word within a week, in a message or a conversation, so it becomes yours.",
    },
    exam: {
      sort: { question: "Helpful or unhelpful notebook habit?", columns: ["helpful", "unhelpful"], rows: [["writing your own sentence", 0], ["writing only a translation", 1], ["reviewing after a week", 0], ["copying fifty words a day", 1]], why: "Fewer words, used and reviewed." },
      tap: { question: "Tap the part of the entry that shows the words it goes with.", text: "reliable (re-LI-a-ble): [a reliable person, reliable information]. *My bus isn't very reliable.*", why: "Collocations." },
      fix: { question: "Type the number of days for the last review in 1, 3, ___.", answers: ["7", "seven"], why: "1, 3, 7 days.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "word-notebook.p-how-many",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How many new words a week does the lesson suggest keeping?",
      "options": [
        {
          "text": "fifty",
          "feedback": "Too many to review."
        },
        {
          "text": "every new word",
          "feedback": "Too many."
        },
        {
          "text": "one a month",
          "feedback": "Too few."
        },
        {
          "text": "five to ten",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "word-notebook.p-goes-with",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why write the words a new word goes with?",
      "options": [
        {
          "text": "for spelling practice",
          "feedback": "Not the main reason."
        },
        {
          "text": "so you use it naturally, like *meet a deadline*",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "because the meaning isn't important",
          "feedback": "Both matter."
        },
        {
          "text": "to make the notebook longer",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "word-notebook.p-own",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why write a sentence of your own?",
      "options": [
        {
          "text": "the dictionary has no examples",
          "feedback": "It does."
        },
        {
          "text": "it's faster than copying",
          "feedback": "Not the reason."
        },
        {
          "text": "it makes the word yours and shows you can use it",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "teachers like it",
          "feedback": "It's for you."
        }
      ]
    },
    {
      "id": "word-notebook.p-cover",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "How do you review a notebook word?",
      "options": [
        {
          "text": "read the page quickly",
          "feedback": "Too passive."
        },
        {
          "text": "only look at the translation",
          "feedback": "Say a sentence."
        },
        {
          "text": "cover the meaning, say what it means and say a sentence aloud",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "copy it out ten times",
          "feedback": "Not the best way."
        }
      ]
    },
    {
      "id": "word-notebook.p-use",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Within how long should you use a new word?",
      "options": [
        {
          "text": "only in an exam",
          "feedback": "Use it in real life."
        },
        {
          "text": "a week",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a year",
          "feedback": "It will fade."
        },
        {
          "text": "never: just keep it",
          "feedback": "Use it."
        }
      ]
    },
    {
      "id": "word-notebook.p-collocation",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is a natural pairing?",
      "options": [
        {
          "text": "hard rain",
          "feedback": "Less natural."
        },
        {
          "text": "heavy rain",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "strong rain",
          "feedback": "*heavy rain*."
        },
        {
          "text": "big rain",
          "feedback": "*heavy rain*."
        }
      ]
    },
    {
      "id": "word-notebook.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the part of the entry that is your own sentence.",
      "text": "deadline: meet / miss a deadline. [I met the deadline for my project.]",
      "explanation": "Your own sentence.",
      "form": "tap"
    },
    {
      "id": "word-notebook.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong verb.",
      "text": "We [completed] the deadline on time.",
      "explanation": "*met the deadline*.",
      "form": "tap"
    },
    {
      "id": "word-notebook.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the unhelpful habit.",
      "text": "I keep useful words, I review after three days, and [I copy fifty new words every day].",
      "explanation": "Too many to learn.",
      "form": "tap"
    },
    {
      "id": "word-notebook.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word in the pairing.",
      "text": "There was [strong] rain all night.",
      "explanation": "*heavy rain*.",
      "form": "tap"
    },
    {
      "id": "word-notebook.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the missing step that makes a word stay.",
      "text": "I wrote it down, reviewed it, and [used it in an email].",
      "explanation": "Using it.",
      "form": "tap"
    },
    {
      "id": "word-notebook.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong verb.",
      "text": "Can you [do] a decision by Friday?",
      "explanation": "*make a decision*.",
      "form": "tap"
    },
    {
      "id": "word-notebook.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Keep it in your notebook or not?",
      "columns": [
        "keep",
        "skip"
      ],
      "rows": [
        {
          "label": "a word you need at work",
          "answer": [
            0
          ]
        },
        {
          "label": "a rare word from an old poem",
          "answer": [
            1
          ]
        },
        {
          "label": "a word you've met twice this week",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Useful and common words.",
      "form": "table"
    },
    {
      "id": "word-notebook.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which review day?",
      "columns": [
        "first review",
        "second review",
        "third review"
      ],
      "rows": [
        {
          "label": "after 1 day",
          "answer": [
            0
          ]
        },
        {
          "label": "after 3 days",
          "answer": [
            1
          ]
        },
        {
          "label": "after 7 days",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "1, 3, 7.",
      "form": "table"
    },
    {
      "id": "word-notebook.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Natural pairing or mismatch?",
      "columns": [
        "natural",
        "mismatch"
      ],
      "rows": [
        {
          "label": "meet a deadline",
          "answer": [
            0
          ]
        },
        {
          "label": "complete a deadline",
          "answer": [
            1
          ]
        },
        {
          "label": "heavy traffic",
          "answer": [
            0
          ]
        },
        {
          "label": "big traffic",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Pairings.",
      "form": "table"
    },
    {
      "id": "word-notebook.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct it and type it: *I completed the deadline.*",
      "fields": [
        {
          "answers": [
            "I met the deadline."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*meet a deadline*.",
      "form": "fix"
    },
    {
      "id": "word-notebook.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Write a sentence of your own."
      ],
      "explanation": "Make it yours.",
      "form": "fix"
    },
    {
      "id": "word-notebook.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *There was a strong rain yesterday.*",
      "fields": [
        {
          "answers": [
            "There was heavy rain yesterday."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*heavy rain*.",
      "form": "fix"
    },
    {
      "id": "word-notebook.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *My scooter is not much reliable.*",
      "fields": [
        {
          "answers": [
            "My scooter is not very reliable.",
            "My scooter isn't very reliable."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*not very*.",
      "form": "fix"
    },
    {
      "id": "word-notebook.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Use each new word within a week."
      ],
      "explanation": "Use it or lose it.",
      "form": "fix"
    },
    {
      "id": "word-notebook.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct it and type it: *Please do a decision about the leave by Friday.*",
      "fields": [
        {
          "answers": [
            "Please make a decision about the leave by Friday."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*make a decision*.",
      "form": "fix"
    },
    {
      "id": "word-notebook.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What four things should a notebook entry have? [2]",
      "modelAnswer": "The word with its stress and the sentence where you met it.\nThe words it goes with and a sentence of your own.",
      "form": "short"
    },
    {
      "id": "word-notebook.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Describe the 1, 3, 7 review. [2]",
      "modelAnswer": "Review a new word after one day, three days and seven days.\nCover the meaning, say it and say a sentence aloud.",
      "form": "short"
    },
    {
      "id": "word-notebook.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why is a list of fifty translated words less useful than ten good entries? [3]",
      "modelAnswer": "Fifty words are too many to review, so most fade.\nA translation doesn't show the pairings or how to use the word.\nTen entries with sentences, reviewed and used, become active words.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

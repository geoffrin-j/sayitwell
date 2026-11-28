import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// General English, notes then a workshop (docs/english.md). When to use no article.

export const noArticle: Topic = {
  id: "no-article",
  ...usageLesson("no-article", {
    title: "When to use no article",
    summary: "When English uses no article: things in general (plural and uncountable nouns), most names of people, countries, cities and languages, meals, sports and subjects, and fixed phrases like go to school, by bus and at home.",
    notes: [
      {
        heading: "Things in general",
        text: "Plural and uncountable nouns used **in general** take **no article**:\n- **Dogs** are loyal. ✓ (all dogs) · **Music** helps me relax. ✓ · **Water** boils at 100°C. ✓\n- ✗ *The life is short.* → **Life** is short.\nBut a **particular** one takes *the*: **The music** at the party was loud. ✓",
      },
      {
        heading: "Names, languages, meals, sports, subjects",
        text: "- Most people, cities, countries and continents: **Priya**, **Cairo**, **Kenya**, **Asia**. ✓ (but **the** UK, **the** USA, **the** Netherlands, and rivers, seas and mountain ranges: **the** Nile, **the** Alps)\n- Languages and subjects: I speak **French**. I love **maths**. ✓\n- Meals: Let's have **lunch**. ✓ · Sports: She plays **football**. ✓ (but *play **the** piano*)",
      },
      {
        heading: "Fixed phrases",
        text: "- **go to school / work / bed / hospital** (for the usual purpose): She went **to school**. ✓\n- **at home**, **at night**, **at school**, **at work** ✓\n- **by bus / car / train / plane** ✓ (✗ *by the bus*)\n- Compare: *She went **to the school** to collect her son* (the building, not as a pupil).",
      },
      {
        heading: "General or particular?",
        tone: "example",
        text: "*___ coffee keeps me awake.* → coffee in general → **Coffee** (no article).\n*___ coffee you made was too strong.* → that particular coffee → **The coffee**.",
      },
      { heading: "Common mistakes", tone: "mistake", text: "- *The life is beautiful* → **Life** is beautiful\n- *I like the music* (in general) → **I like music**\n- *He plays the football* → **plays football**\n- *We came by the train* → **by train**\n- *She speaks the English* → **speaks English**" },
    ],
    sheet: {
      definitions: [
        { term: "No article", meaning: "Things in general (Dogs are loyal), most names, languages, meals, sports, subjects." },
        { term: "Fixed phrases", meaning: "go to school/bed/work, at home, at night, by bus/train." },
      ],
      points: ["General: no article. Particular: the.", "the with rivers, seas, mountain ranges, and the UK / USA."],
      mistakes: ["the life is", "plays the football", "by the train", "speaks the English"],
      tip: "Talking about all of it, in general? Leave the article out.",
    },
    choose: [
      { name: "general", question: "___ is good for your health.", right: ["Exercise", "Yes. In general: no article."], wrong: [["The exercise", "Only for a particular exercise."], ["An exercise", "Changes the meaning."], ["A exercise", "Wrong."]] },
      { name: "by", question: "We travelled to Delhi ___.", right: ["by train", "Yes. *by* + transport, no article."], wrong: [["by the train", "No article after *by*."], ["by a train", "No article."], ["with train", "Wrong preposition."]] },
    ],
    message: {
      prompt: "Here's a message. Tap every sentence with an article mistake. There are 4.",
      segments: [
        err(1, "The life in a big city can be exciting.", "Mistake: in general: **Life** in a big city…", true),
        ok("I moved to Mumbai last year for work.", "Correct: city name, *for work*."),
        err(2, "Every morning I go to the work by the bus.", "Two mistakes: **go to work**, **by bus**."),
        ok("At weekends I play cricket with friends.", "Correct: sports, no article."),
        err(3, "I'm also learning the Marathi from my neighbour.", "Mistake: languages: **learning Marathi**.", true),
        err(4, "She says the patience is the key to learning a language.", "Mistake: in general: **Patience is the key**."),
      ],
      ideas: ["The life → Life", "to the work by the bus → to work by bus", "the Marathi → Marathi", "the patience → Patience"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *I love the chocolate.* (chocolate in general)", answers: ["I love chocolate."], why: "In general: no article." },
      { name: "fix2", question: "Correct the sentence and type it: *She plays the basketball every Friday.*", answers: ["She plays basketball every Friday."], why: "Sports: no article." },
    ],
    teach: {
      prompt: "Teach it: when do you use no article in English?",
      model: "Use no article for plural and uncountable nouns in general, as in 'dogs are loyal' or 'life is short', but use the for a particular one. Most names of people, cities and countries, and languages, school subjects, meals and sports take no article. Fixed phrases like go to school, go to bed, at home and by bus also have no article.",
    },
    exam: {
      sort: { question: "Article or none?", columns: ["No article", "the"], rows: [["I'm good at ___ physics.", 0], ["___ Nile is very long.", 1], ["We had ___ dinner at eight.", 0], ["___ dinner you cooked was great.", 1]], why: "General / subjects / meals: none. Rivers and particular things: the." },
      tap: { question: "Tap the extra word.", text: "My brother goes to [the] bed at ten.", why: "*go to bed*." },
      fix: { question: "Correct the sentence and type it: *The money can't buy the happiness.*", answers: ["Money can't buy happiness."], why: "In general: no article." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "no-article.p-general",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "___ is important for health.",
      "options": [
        {
          "text": "An sleep",
          "feedback": "Wrong."
        },
        {
          "text": "Sleep",
          "correct": true,
          "feedback": "Yes. In general."
        },
        {
          "text": "The sleep",
          "feedback": "Only for a particular sleep."
        },
        {
          "text": "A sleep",
          "feedback": "Changes the meaning."
        }
      ]
    },
    {
      "id": "no-article.p-lang",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "She speaks ___.",
      "options": [
        {
          "text": "Japaneses",
          "feedback": "Wrong."
        },
        {
          "text": "the Japanese",
          "feedback": "That means the people."
        },
        {
          "text": "a Japanese",
          "feedback": "Wrong."
        },
        {
          "text": "Japanese",
          "correct": true,
          "feedback": "Yes. Languages: no article."
        }
      ]
    },
    {
      "id": "no-article.p-by",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "We went there ___.",
      "options": [
        {
          "text": "by bus",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "by a bus",
          "feedback": "No article."
        },
        {
          "text": "by the bus",
          "feedback": "No article after *by*."
        },
        {
          "text": "with bus",
          "feedback": "Wrong preposition."
        }
      ]
    },
    {
      "id": "no-article.p-sport",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "They play ___ on Saturdays.",
      "options": [
        {
          "text": "hockeys",
          "feedback": "Wrong."
        },
        {
          "text": "a hockey",
          "feedback": "Wrong."
        },
        {
          "text": "the hockey",
          "feedback": "No article with sports."
        },
        {
          "text": "hockey",
          "correct": true,
          "feedback": "Yes. Sports: no article."
        }
      ]
    },
    {
      "id": "no-article.p-river",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "The Amazon is longer than the Thames.",
          "correct": true,
          "feedback": "Yes. Rivers take *the*."
        },
        {
          "text": "Amazon is longer than Thames.",
          "feedback": "Rivers need *the*."
        },
        {
          "text": "An Amazon is longer than a Thames.",
          "feedback": "Wrong."
        },
        {
          "text": "The Amazon is longer than Thames.",
          "feedback": "*the Thames*."
        }
      ]
    },
    {
      "id": "no-article.p-school",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "My brother goes to school by train.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "My brother goes to the school by the train.",
          "feedback": "*go to school*, *by train*."
        },
        {
          "text": "My brother goes to school by the train.",
          "feedback": "*by train*."
        },
        {
          "text": "My brother goes to a school by train every day.",
          "feedback": "*go to school* as a pupil."
        }
      ]
    },
    {
      "id": "no-article.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the extra word.",
      "text": "[The] life is beautiful.",
      "explanation": "In general: *Life*.",
      "form": "tap"
    },
    {
      "id": "no-article.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the extra word.",
      "text": "We play [the] cricket after school.",
      "explanation": "Sports: no article.",
      "form": "tap"
    },
    {
      "id": "no-article.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the extra word.",
      "text": "I came here by [the] train.",
      "explanation": "*by train*.",
      "form": "tap"
    },
    {
      "id": "no-article.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the extra word.",
      "text": "She is studying [the] chemistry.",
      "explanation": "Subjects: no article.",
      "form": "tap"
    },
    {
      "id": "no-article.p-tap-d1",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two extra words.",
      "text": "[The] honesty is important, and [the] dogs are loyal.",
      "explanation": "In general: no article.",
      "form": "tap"
    },
    {
      "id": "no-article.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the extra word.",
      "text": "I usually have [the] breakfast at seven.",
      "explanation": "Meals: no article.",
      "form": "tap"
    },
    {
      "id": "no-article.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "the or no article?",
      "columns": [
        "no article",
        "the"
      ],
      "rows": [
        {
          "label": "___ English (the language)",
          "answer": [
            0
          ]
        },
        {
          "label": "___ Himalayas",
          "answer": [
            1
          ]
        },
        {
          "label": "___ football",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Languages, sports: none. Mountain ranges: the.",
      "form": "table"
    },
    {
      "id": "no-article.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "the or no article?",
      "columns": [
        "no article",
        "the"
      ],
      "rows": [
        {
          "label": "___ water is essential for life.",
          "answer": [
            0
          ]
        },
        {
          "label": "___ water in this bottle is cold.",
          "answer": [
            1
          ]
        },
        {
          "label": "___ lunch is at one.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "General: none. Particular: the.",
      "form": "table"
    },
    {
      "id": "no-article.p-sort-d",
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
          "label": "I love the music of this band.",
          "answer": [
            0
          ]
        },
        {
          "label": "The patience is a virtue.",
          "answer": [
            1
          ]
        },
        {
          "label": "She lives in the USA.",
          "answer": [
            0
          ]
        },
        {
          "label": "He went to the bed early.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "General: none; *go to bed*.",
      "form": "table"
    },
    {
      "id": "no-article.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *I like the ice cream.* (in general)",
      "fields": [
        {
          "answers": [
            "I like ice cream."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "In general: no article.",
      "form": "fix"
    },
    {
      "id": "no-article.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *She plays the tennis.*",
      "fields": [
        {
          "answers": [
            "She plays tennis."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Sports: no article.",
      "form": "fix"
    },
    {
      "id": "no-article.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *We travelled by the car.*",
      "fields": [
        {
          "answers": [
            "We travelled by car."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*by car*.",
      "form": "fix"
    },
    {
      "id": "no-article.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *The children love the chocolate.* (chocolate in general)",
      "fields": [
        {
          "answers": [
            "Children love chocolate."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "In general: no article.",
      "form": "fix"
    },
    {
      "id": "no-article.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *After the dinner, I go to the bed.*",
      "fields": [
        {
          "answers": [
            "After dinner, I go to bed."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Meals; *go to bed*.",
      "form": "fix"
    },
    {
      "id": "no-article.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *The knowledge is the power.*",
      "fields": [
        {
          "answers": [
            "Knowledge is power."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "In general: no article.",
      "form": "fix"
    },
    {
      "id": "no-article.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two kinds of noun that usually take no article, with an example of each. [2]",
      "modelAnswer": "Languages, e.g. She speaks French.\nSports or meals, e.g. We play football; let's have lunch.",
      "form": "short"
    },
    {
      "id": "no-article.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain the difference between *Music is relaxing* and *The music is relaxing*. [2]",
      "modelAnswer": "Music is relaxing talks about music in general.\nThe music is relaxing talks about particular music, such as the music playing now.",
      "form": "short"
    },
    {
      "id": "no-article.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain why we say *go to school* but *go to the school to meet the head*. [3]",
      "modelAnswer": "Go to school, with no article, means going for its usual purpose, as a pupil.\nGo to the school means going to the building for another reason.\nThe same pattern works for go to bed, go to hospital and go to work.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

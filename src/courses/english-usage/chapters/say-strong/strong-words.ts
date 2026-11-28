import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 24 (Say it better: precise words). Gradable and extreme adjectives; very, really, absolutely.

export const strongWords: Topic = {
  id: "strong-words",
  ...usageLesson("strong-words", {
    title: "Strong words and “very”",
    summary: "Two kinds of describing word: ordinary ones (tired, cold, big) that take very, really, extremely, quite or a bit, and strong ones (exhausted, freezing, enormous, fantastic, terrified) that already mean very and take absolutely or really, never very; one strong word instead of very + word (very tired → exhausted); words you can't grade (unique, perfect); and avoiding very very and too for very.",
    notes: [
      {
        heading: "Ordinary words and strong words",
        text: "**Ordinary** words can be more or less: *tired, cold, hot, big, small, good, bad, hungry, happy, angry, interesting*.\n**Strong** words already mean *very*: **exhausted** (very tired), **freezing** (very cold), **boiling** (very hot), **enormous** (very big), **tiny** (very small), **fantastic** (very good), **terrible** (very bad), **starving** (very hungry), **delighted**, **furious**, **fascinating**.\nThey take different helper words. Ordinary words use this ladder:",
        ladders: [{ name: "With ordinary words", key: "weaker → stronger", steps: ["slightly", "a bit", "quite", "very", "extremely"] }],
      },
      {
        heading: "Which helper word?",
        text: "- **very**, **extremely**, **a bit** go with ordinary words: **very tired** ✓, *very exhausted* ✗\n- **absolutely**, **completely** go with strong words: **absolutely exhausted** ✓, *absolutely tired* ✗\n- **really** goes with both: **really tired** ✓, **really exhausted** ✓\n**Really** works with both, so it's the safe choice when you're unsure.",
      },
      {
        heading: "One strong word instead of “very + word”",
        text: "- very tired → **exhausted**\n- very big → **huge** / **enormous**\n- very small → **tiny**\n- very good → **excellent** / **fantastic**\n- very bad → **terrible** / **awful**\n- very happy → **delighted**\n- very hungry → **starving**\n- very cold → **freezing**; very hot → **boiling**\n- very important → **essential** / **vital**\n- very sure → **certain**",
      },
      {
        heading: "Words you can't grade",
        tone: "tip",
        text: "Some words are all or nothing: **unique** (the only one), **perfect**, **final**, **dead**.\n- *very unique* ✗ → **unique**, or **very unusual**\n- *more perfect* ✗ → **perfect**, or **better**\nAnd one more: in British English **quite good** means *fairly good*, not *very good*. **Quite amazing** means *completely amazing*.",
      },
      {
        heading: "Does this sound natural?",
        tone: "example",
        text: "- *The water is absolutely freezing!* Natural.\n- *I'm really exhausted.* Natural.\n- *The film was very fantastic.* Odd: **absolutely fantastic**.\n- *I'm absolutely tired.* Odd: **very tired** or **absolutely exhausted**.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *I'm very exhausted* → **I'm absolutely exhausted.** / **I'm really exhausted.**\n- *The house is very very big* → **The house is huge.**\n- *This is a very unique idea* → **This is a unique idea.** / **a very unusual idea**\n- *The food is too good* (meaning very good) → **The food is really good.** (*too* = more than you want)",
      },
    ],
    sheet: {
      definitions: [
        { term: "Ordinary words", meaning: "tired, cold, big: very, extremely, quite, a bit." },
        { term: "Strong words", meaning: "exhausted, freezing, enormous: absolutely, really (never very)." },
        { term: "really", meaning: "Works with both: the safe choice." },
        { term: "unique, perfect", meaning: "All or nothing: no very, no more." },
      ],
      points: ["very tired, absolutely exhausted.", "One strong word beats very very.", "too = more than you want, not very."],
      mistakes: ["very exhausted", "absolutely tired", "very unique", "very very big"],
      tip: "Unsure? Use really.",
    },
    choose: [
      { name: "exhausted", question: "After a 14-hour shift. Which is correct?", right: ["I'm absolutely exhausted.", "Yes: *absolutely* with a strong word."], wrong: [["I'm very exhausted.", "*Exhausted* already means very tired."], ["I'm absolutely tired.", "*Absolutely* goes with strong words."], ["I'm very very tired tired.", "Not natural."]] },
      { name: "one", question: "Best single word for *very big*?", right: ["enormous", "Yes."], wrong: [["tiny", "That's very small."], ["unique", "That means the only one."], ["fairly", "That's a helper word, not a size."]] },
      { name: "unique", question: "Which is correct?", right: ["It's a very unusual design.", "Yes: *unusual* can be graded."], wrong: [["It's a very unique design.", "*Unique* = the only one: no *very*."], ["It's a more unique design.", "No *more* with *unique*."], ["It's an absolutely unusual design.", "*Absolutely* goes with strong words."]] },
    ],
    speak: {
      prompt: "Listen, then say each line. Lean on the strong word.",
      lines: ["The water is absolutely freezing!", "I'm really exhausted.", "Their new house is enormous.", "The food was fantastic.", "This step is essential."],
    },
    message: {
      prompt: "A text after a holiday. Tap every sentence where the **helper word doesn't fit** the describing word. There are 4.",
      segments: [
        ok("We're home from Shimla!", "Correct.", true),
        err(1, "The mornings were very freezing.", "**absolutely freezing** / **really freezing** / **very cold**."),
        ok("The hotel was quite small but very clean.", "Correct: ordinary words."),
        err(2, "The view from the Ridge was very fantastic.", "**absolutely fantastic**."),
        err(3, "We walked so much that I was absolutely tired.", "**absolutely exhausted** / **very tired**."),
        ok("The apple pie at the café was really delicious.", "Correct: *really* works with both."),
        err(4, "It was a very unique trip.", "**a unique trip** / **a very special trip**.", true),
      ],
      ideas: ["very freezing → absolutely freezing / very cold", "very fantastic → absolutely fantastic", "absolutely tired → absolutely exhausted / very tired", "very unique → unique / very special"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *I'm very exhausted after the trek.*", answers: ["I'm absolutely exhausted after the trek.", "I'm really exhausted after the trek.", "I'm exhausted after the trek.", "I'm completely exhausted after the trek.", "I am absolutely exhausted after the trek.", "I am really exhausted after the trek.", "I'm very tired after the trek."], why: "*absolutely* / *really* with *exhausted*." },
      { name: "fix2", question: "Use one strong word and type the sentence: *Their kitchen is very very small.*", answers: ["Their kitchen is tiny.", "Their kitchen is really tiny."], why: "*tiny*." },
    ],
    teach: {
      prompt: "Teach it: when do you use very, and when absolutely?",
      model: "Ordinary describing words like tired, cold and big can be more or less, so they take very, extremely, quite or a bit: very tired. Strong words like exhausted, freezing, enormous and fantastic already mean very, so they take absolutely or really, never very: absolutely exhausted. Really works with both, so it's the safe choice. Often one strong word is better than very very: exhausted instead of very very tired. Words like unique and perfect can't be graded, so no very unique.",
    },
    exam: {
      sort: { question: "very or absolutely?", columns: ["very", "absolutely"], rows: [["___ cold", 0], ["___ freezing", 1], ["___ tired", 0], ["___ starving", 1]], why: "very + ordinary; absolutely + strong." },
      tap: { question: "Tap the helper word that doesn't fit.", text: "The new stadium is [very] enormous.", why: "*absolutely enormous* / *really enormous*." },
      fix: { question: "Correct the sentence and type it: *The film was very fantastic.*", answers: ["The film was absolutely fantastic.", "The film was really fantastic.", "The film was fantastic.", "The film was very good."], why: "*absolutely* / *really* with *fantastic*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "strong-words.p-very",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I'm very exhausted.",
          "feedback": "*Exhausted* already means very tired."
        },
        {
          "text": "I'm very tired.",
          "correct": true,
          "feedback": "Yes: *very* + ordinary word."
        },
        {
          "text": "I'm absolutely tired.",
          "feedback": "*Absolutely* + strong word."
        },
        {
          "text": "I'm very very very tired.",
          "feedback": "Too much; say *exhausted*."
        }
      ]
    },
    {
      "id": "strong-words.p-abs",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "It's absolutely cold outside.",
          "feedback": "*Absolutely* + strong word."
        },
        {
          "text": "It's absolutely freezing outside.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's very freezing outside.",
          "feedback": "*Freezing* already means very cold."
        },
        {
          "text": "It's a bit freezing outside.",
          "feedback": "Doesn't fit a strong word."
        }
      ]
    },
    {
      "id": "strong-words.p-hungry",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "One word for *very hungry*:",
      "options": [
        {
          "text": "unique",
          "feedback": "That means the only one."
        },
        {
          "text": "tiny",
          "feedback": "That's very small."
        },
        {
          "text": "boiling",
          "feedback": "That's very hot."
        },
        {
          "text": "starving",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "strong-words.p-really",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which helper word works with both *tired* and *exhausted*?",
      "options": [
        {
          "text": "really",
          "correct": true,
          "feedback": "Yes: the safe choice."
        },
        {
          "text": "absolutely",
          "feedback": "Not with *tired*."
        },
        {
          "text": "very",
          "feedback": "Not with *exhausted*."
        },
        {
          "text": "a bit",
          "feedback": "Not with *exhausted*."
        }
      ]
    },
    {
      "id": "strong-words.p-unique",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Her style is absolutely uniquer.",
          "feedback": "Not a word."
        },
        {
          "text": "Her style is very unique.",
          "feedback": "*Unique* can't be graded."
        },
        {
          "text": "Her style is more unique.",
          "feedback": "No *more* with *unique*."
        },
        {
          "text": "Her style is unique.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "strong-words.p-too",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "You love the food. Which is correct?",
      "options": [
        {
          "text": "The food here is very fantastic.",
          "feedback": "*absolutely fantastic*."
        },
        {
          "text": "The food here is too good.",
          "feedback": "*Too* = more than you want."
        },
        {
          "text": "The food here is really good.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The food here is very very very good.",
          "feedback": "Too much; say *excellent*."
        }
      ]
    },
    {
      "id": "strong-words.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the helper word that doesn't fit.",
      "text": "After the match I was [very] exhausted.",
      "explanation": "*absolutely* / *really exhausted*.",
      "form": "tap"
    },
    {
      "id": "strong-words.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the helper word that doesn't fit.",
      "text": "The tea is [absolutely] hot.",
      "explanation": "*very hot* / *absolutely boiling*.",
      "form": "tap"
    },
    {
      "id": "strong-words.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that can't be graded.",
      "text": "This is a very [unique] chance.",
      "explanation": "*a unique chance* / *a very rare chance*.",
      "form": "tap"
    },
    {
      "id": "strong-words.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the helper word that doesn't fit.",
      "text": "The news was [very] terrible.",
      "explanation": "*absolutely terrible* / *really terrible*.",
      "form": "tap"
    },
    {
      "id": "strong-words.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that means *more than you want*.",
      "text": "Your biryani is [too] tasty; I want more!",
      "explanation": "*really tasty*.",
      "form": "tap"
    },
    {
      "id": "strong-words.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the helper word that doesn't fit.",
      "text": "Their new flat is [extremely] enormous.",
      "explanation": "*absolutely enormous* / *really enormous*.",
      "form": "tap"
    },
    {
      "id": "strong-words.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "very or absolutely?",
      "columns": [
        "very",
        "absolutely"
      ],
      "rows": [
        {
          "label": "___ hot",
          "answer": [
            0
          ]
        },
        {
          "label": "___ boiling",
          "answer": [
            1
          ]
        },
        {
          "label": "___ small",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "very + ordinary; absolutely + strong.",
      "form": "table"
    },
    {
      "id": "strong-words.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Ordinary or strong word?",
      "columns": [
        "ordinary",
        "strong"
      ],
      "rows": [
        {
          "label": "tired",
          "answer": [
            0
          ]
        },
        {
          "label": "exhausted",
          "answer": [
            1
          ]
        },
        {
          "label": "terrible",
          "answer": [
            1
          ]
        },
        {
          "label": "bad",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Strong words already mean very.",
      "form": "table"
    },
    {
      "id": "strong-words.p-sort-d",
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
          "label": "really exhausted",
          "answer": [
            0
          ]
        },
        {
          "label": "very exhausted",
          "answer": [
            1
          ]
        },
        {
          "label": "absolutely delighted",
          "answer": [
            0
          ]
        },
        {
          "label": "very unique",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "really works with both; unique can't be graded.",
      "form": "table"
    },
    {
      "id": "strong-words.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *I'm very starving.*",
      "fields": [
        {
          "answers": [
            "I'm absolutely starving.",
            "I'm really starving.",
            "I'm starving.",
            "I am absolutely starving.",
            "I'm very hungry."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*absolutely* / *really starving*.",
      "form": "fix"
    },
    {
      "id": "strong-words.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Use one strong word and type the sentence: *The hall was very very big.*",
      "fields": [
        {
          "answers": [
            "The hall was huge.",
            "The hall was enormous.",
            "The hall was massive.",
            "The hall was absolutely huge.",
            "The hall was absolutely enormous."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*huge* / *enormous*.",
      "form": "fix"
    },
    {
      "id": "strong-words.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *The results are absolutely good.*",
      "fields": [
        {
          "answers": [
            "The results are very good.",
            "The results are really good.",
            "The results are absolutely excellent.",
            "The results are absolutely fantastic.",
            "The results are excellent."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*very good* / *absolutely excellent*.",
      "form": "fix"
    },
    {
      "id": "strong-words.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *It's a very unique opportunity.*",
      "fields": [
        {
          "answers": [
            "It's a unique opportunity.",
            "It is a unique opportunity.",
            "It's a very rare opportunity.",
            "It's a very special opportunity."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No *very* with *unique*.",
      "form": "fix"
    },
    {
      "id": "strong-words.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "You mean very good. Correct the sentence and type it: *This app is too good.*",
      "fields": [
        {
          "answers": [
            "This app is really good.",
            "This app is very good.",
            "This app is excellent.",
            "This app is so good.",
            "This app is fantastic."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Too* = more than you want.",
      "form": "fix"
    },
    {
      "id": "strong-words.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Use one strong word and type the sentence: *Wearing a helmet is very important.*",
      "fields": [
        {
          "answers": [
            "Wearing a helmet is essential.",
            "Wearing a helmet is vital.",
            "Wearing a helmet is absolutely essential.",
            "Wearing a helmet is absolutely vital."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*essential* / *vital*.",
      "form": "fix"
    },
    {
      "id": "strong-words.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why is *very exhausted* wrong? Give a correct version. [2]",
      "modelAnswer": "Exhausted already means very tired, so very adds nothing.\nSay absolutely exhausted or really exhausted.",
      "form": "short"
    },
    {
      "id": "strong-words.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two *very + word* pairs and the one strong word for each. [2]",
      "modelAnswer": "Very tired becomes exhausted.\nVery big becomes huge or enormous (or very cold becomes freezing).",
      "form": "short"
    },
    {
      "id": "strong-words.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain when to use *very*, *absolutely* and *really*. [3]",
      "modelAnswer": "Very goes with ordinary words that can be more or less, like tired.\nAbsolutely goes with strong words that already mean very, like exhausted.\nReally works with both, so it's the safe choice.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

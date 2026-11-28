import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 17 (Say it better: everyday upgrades). Precise words for food and drink instead of "nice".

export const foodWords: Topic = {
  id: "food-words",
  ...usageLesson("food-words", {
    title: "Food and drink: better than “nice”",
    summary: "Saying what you liked about food, not just that it was nice: delicious, tasty, fresh, crispy, spicy, tangy, tender, juicy, rich, light and aromatic; polite words when food isn't good (bland, stale, soggy, greasy, a bit too salty); and choosing the word that fits the food (spicy, not hot, for chilli; breathtaking only for views).",
    notes: [
      {
        heading: "Why not just “nice”?",
        text: "*The biryani was nice* tells people you liked it, but not **why**. One precise word paints the picture:\n- The biryani was **delicious**: the rice was **aromatic** and the chicken was **tender**.\n- The vadas were **crispy** and the chutney was **tangy**.\nYou don't need rare words. You need the word that **fits**.",
      },
      {
        heading: "Words for good food",
        text: "**Everyday** (safe anywhere):\n- **tasty**: good to eat (casual)\n- **delicious**: very good taste (already strong)\n- **fresh**: just made, just picked\n- **crispy**: dosa, pakoras, chips: breaks with a crunch\n- **spicy**: with a lot of chilli\n- **filling**: makes you full: a big thali\n**Upgrade** (adds detail):\n- **tangy**: pleasantly sour: tamarind, lime, raw mango\n- **tender**: meat or vegetables that are soft to bite\n- **juicy**: fruit or meat full of juice\n- **rich**: creamy or heavy: butter chicken, payasam\n- **light**: not heavy: idli, soup\n**Advanced** (for writing and reviews):\n- **aromatic**: a strong, pleasant smell: biryani, cardamom tea\n- **wholesome**: good for you: dal, rice and greens",
      },
      {
        heading: "When food isn't good",
        text: "- **bland**: no taste (*The dal was bland*)\n- **stale**: old and dry (bread, biscuits, chips)\n- **soggy**: wet when it should be crisp (a soggy dosa)\n- **greasy** / **oily**: too much oil\n- **overcooked** / **undercooked**\n- **too salty**, **too sweet**: more than you want\nTo be polite, soften it: **a bit bland**, **a little too salty for me**.",
      },
      {
        heading: "Make the word fit the food",
        tone: "tip",
        text: "- **hot** can mean temperature *or* chilli. For chilli, **spicy** is clearer: *The curry is too hot* → **The curry is too spicy for me.**\n- **rich** praises payasam or korma; for a salad it sounds odd.\n- **crispy** suits dosa and pakoras, not curd or rice.\n- **breathtaking** is for views, never food.\n- **delicious** is already strong: say **really delicious** or **absolutely delicious**. *Very delicious* sounds odd to many listeners.",
      },
      {
        heading: "Does this sound natural?",
        tone: "example",
        text: "- *This dal is delicious.* Natural.\n- *The food was good, thanks.* Natural: plain words are fine in a quick reply.\n- *This dal is magnificent.* A bit much: magnificent is for buildings and performances.\n- *The fish curry was breathtaking.* Odd: breathtaking is for views.\nUpgrading is about fitting, not about sounding grand.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *The cake is too tasty* (meaning you love it) → **The cake is really tasty.** (*too* means more than you want)\n- *The bread is old* → **The bread is stale.**\n- *The coffee was very much delicious* → **The coffee was delicious.**\n- *The chicken was soft and juicy and nice and good* → choose two: **The chicken was tender and juicy.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "delicious", meaning: "Very good taste; already strong (really delicious, not very delicious)." },
        { term: "tangy", meaning: "Pleasantly sour: tamarind, lime, raw mango." },
        { term: "rich", meaning: "Creamy or heavy: payasam, butter chicken." },
        { term: "bland / stale / soggy", meaning: "No taste / old and dry / wet when it should be crisp." },
      ],
      points: ["Say what was good, not just that it was nice.", "Pick the word that fits the food.", "Soften complaints: a bit bland, a little too salty."],
      mistakes: ["too tasty (meaning very tasty)", "breathtaking food", "hot when you mean spicy"],
      tip: "Ask: how did it taste, feel or smell? That's your word.",
    },
    choose: [
      { name: "dosa", question: "Your friend's dosa is thin and golden and breaks with a crunch. Which word fits best?", right: ["crispy", "Yes: it breaks with a crunch."], wrong: [["soggy", "That's the opposite: wet and soft."], ["tender", "*Tender* is for meat and vegetables."], ["juicy", "*Juicy* is for fruit and meat."]] },
      { name: "spicy", question: "The curry has too much chilli for you. Which is clearest?", right: ["It's a bit too spicy for me.", "Yes: *spicy* means chilli, and *a bit* keeps it polite."], wrong: [["It's too hot for me.", "*Hot* could mean temperature."], ["It's too tasty for me.", "*Too tasty* makes no sense here."], ["It's very nice for me.", "Says nothing about the chilli."]] },
      { name: "natural", question: "Which sounds most natural about a friend's home-made payasam?", right: ["This payasam is delicious, so rich and creamy.", "Yes: precise and natural."], wrong: [["This payasam is magnificent.", "A bit much: *magnificent* is for buildings and performances."], ["This payasam is breathtaking.", "*Breathtaking* is for views."], ["This payasam is very much tasty.", "Not natural: *really tasty*."]] },
    ],
    speak: {
      prompt: "Listen, then say each line. Say the describing word clearly: it carries the meaning.",
      lines: ["The vadas were crispy and the chutney was tangy.", "This payasam is delicious, so rich and creamy.", "It's a bit too spicy for me.", "The bread is a little stale.", "The biryani was aromatic and the chicken was tender."],
    },
    message: {
      prompt: "A short restaurant review. Tap every sentence where a word **doesn't fit** or is **too vague**. There are 4.",
      segments: [
        ok("We had lunch at Annapoorna on Sunday.", "Correct.", true),
        err(1, "The sambar was breathtaking.", "*Breathtaking* is for views: **The sambar was delicious.** / **flavourful**."),
        ok("The vadas were crispy, straight from the pan.", "Correct: *crispy* fits vadas."),
        err(2, "The coconut chutney was tender.", "*Tender* is for meat and vegetables: **The coconut chutney was fresh.**"),
        err(3, "The filter coffee was too tasty.", "*Too* means more than you want: **really tasty** / **strong and aromatic**."),
        ok("The payasam was rich and creamy, a perfect end.", "Correct: *rich* fits payasam.", true),
        err(4, "Overall, everything was nice.", "Vague: say what was good: **Overall, it was a filling, delicious meal.**"),
      ],
      ideas: ["breathtaking → delicious / flavourful", "tender chutney → fresh", "too tasty → really tasty", "everything was nice → a filling, delicious meal"],
    },
    fixes: [
      { name: "fix1", question: "Use one word for *full of juice* and type the sentence: *These mangoes are full of juice.*", answers: ["These mangoes are juicy.", "These mangoes are really juicy.", "These mangoes are so juicy.", "These mangoes are very juicy."], why: "*Juicy* = full of juice." },
      { name: "fix2", question: "You mean you love it. Correct the sentence and type it: *This cake is too tasty.*", answers: ["This cake is really tasty.", "This cake is very tasty.", "This cake is so tasty.", "This cake is delicious.", "This cake is really delicious.", "This cake is absolutely delicious."], why: "*Too* means more than you want." },
    ],
    teach: {
      prompt: "Teach it: why is “The food was nice” weak, and how do you say it better?",
      model: "Nice only tells people you liked the food, not why. A precise word says how it tasted or felt: delicious, tangy, crispy, tender, rich. The word must fit the food: crispy for dosa, tender for chicken, rich for payasam, spicy (not hot) for chilli. Breathtaking is for views, not food. When food isn't good, use bland, stale or soggy, and soften it: a bit bland. And too means more than you want, so say really tasty, not too tasty.",
    },
    exam: {
      sort: { question: "Praise or complaint?", columns: ["praise", "complaint"], rows: [["tangy", 0], ["stale", 1], ["flavourful", 0], ["soggy", 1]], why: "Stale = old and dry; soggy = wet when it should be crisp." },
      tap: { question: "Tap the word that doesn't fit food.", text: "The biryani was [breathtaking] and the raita was cool and fresh.", why: "*Breathtaking* is for views: *delicious*, *aromatic*." },
      fix: { question: "Use one word for *old and dry* and type the sentence: *The bread is old and dry.*", answers: ["The bread is stale.", "The bread's stale."], why: "*Stale*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "food-words.p-pakora",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The pakoras just came out of the oil and crunch when you bite them. Best word?",
      "options": [
        {
          "text": "bland",
          "feedback": "That means no taste."
        },
        {
          "text": "crispy",
          "correct": true,
          "feedback": "Yes: they crunch."
        },
        {
          "text": "tender",
          "feedback": "*Tender* is for meat and vegetables."
        },
        {
          "text": "soggy",
          "feedback": "That's wet and soft: the opposite."
        }
      ]
    },
    {
      "id": "food-words.p-lime",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Lime juice and a little salt make the chaat pleasantly sour. Best word?",
      "options": [
        {
          "text": "greasy",
          "feedback": "That means too much oil."
        },
        {
          "text": "filling",
          "feedback": "That means it makes you full."
        },
        {
          "text": "tangy",
          "correct": true,
          "feedback": "Yes: pleasantly sour."
        },
        {
          "text": "stale",
          "feedback": "That means old and dry."
        }
      ]
    },
    {
      "id": "food-words.p-hot",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "You want to say the pickle has too much chilli. Clearest?",
      "options": [
        {
          "text": "It's a bit too spicy for me.",
          "correct": true,
          "feedback": "Yes: *spicy* is about chilli."
        },
        {
          "text": "It's a bit too nice for me.",
          "feedback": "Says nothing about chilli."
        },
        {
          "text": "It's a bit too tasty for me.",
          "feedback": "*Too tasty* makes no sense."
        },
        {
          "text": "It's a bit too hot for me.",
          "feedback": "*Hot* could mean temperature."
        }
      ]
    },
    {
      "id": "food-words.p-stale",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The biscuits have been open for two weeks and taste old and dry. They are:",
      "options": [
        {
          "text": "aromatic",
          "feedback": "That's a pleasant smell."
        },
        {
          "text": "stale",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "juicy",
          "feedback": "Juicy is full of juice."
        },
        {
          "text": "fresh",
          "feedback": "That's the opposite."
        }
      ]
    },
    {
      "id": "food-words.p-natural",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Does this sound natural? *Your sambar is magnificent!*",
      "options": [
        {
          "text": "Natural, but only in writing.",
          "feedback": "It's a bit much in speech and writing."
        },
        {
          "text": "Natural: it's the best word for food.",
          "feedback": "It's too grand for sambar."
        },
        {
          "text": "A bit much: *Your sambar is delicious!* is more natural.",
          "correct": true,
          "feedback": "Yes: *magnificent* is for buildings and performances."
        },
        {
          "text": "Odd: sambar can't be praised.",
          "feedback": "It can: *delicious*, *flavourful*."
        }
      ]
    },
    {
      "id": "food-words.p-rich",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which sentence uses *rich* well?",
      "options": [
        {
          "text": "The water was rich and fresh.",
          "feedback": "Water isn't rich."
        },
        {
          "text": "The idli was rich and crispy.",
          "feedback": "Idli is light and soft."
        },
        {
          "text": "The cucumber salad was rich and creamy.",
          "feedback": "A salad isn't rich."
        },
        {
          "text": "The korma was rich and creamy.",
          "correct": true,
          "feedback": "Yes: *rich* = creamy or heavy."
        }
      ]
    },
    {
      "id": "food-words.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that doesn't fit food.",
      "text": "The paneer was [breathtaking] and the naan was soft.",
      "explanation": "*Breathtaking* is for views: *delicious*.",
      "form": "tap"
    },
    {
      "id": "food-words.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that means the opposite of what the writer wants.",
      "text": "The dosa was golden and [soggy], just how I like it.",
      "explanation": "Golden and how you like it: *crispy*.",
      "form": "tap"
    },
    {
      "id": "food-words.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that should change: the writer loved the halwa.",
      "text": "The halwa was [too] sweet and I had three bowls!",
      "explanation": "*Too* = more than you want: *really sweet*.",
      "form": "tap"
    },
    {
      "id": "food-words.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that is unclear: hot or chilli?",
      "text": "The mutton curry was very [hot], so I drank lots of water.",
      "explanation": "For chilli, say *spicy*.",
      "form": "tap"
    },
    {
      "id": "food-words.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that doesn't fit what it describes.",
      "text": "The rice was fluffy and the chicken was [crispy] and soft inside the gravy.",
      "explanation": "Chicken in gravy isn't crispy: *tender*.",
      "form": "tap"
    },
    {
      "id": "food-words.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that doesn't fit what it describes.",
      "text": "The tea was [tender] and full of cardamom.",
      "explanation": "Tea isn't tender: *aromatic* / *strong*.",
      "form": "tap"
    },
    {
      "id": "food-words.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Praise or complaint?",
      "columns": [
        "praise",
        "complaint"
      ],
      "rows": [
        {
          "label": "delicious",
          "answer": [
            0
          ]
        },
        {
          "label": "bland",
          "answer": [
            1
          ]
        },
        {
          "label": "crispy",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Bland = no taste.",
      "form": "table"
    },
    {
      "id": "food-words.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which word fits?",
      "columns": [
        "crispy",
        "juicy",
        "tangy"
      ],
      "rows": [
        {
          "label": "a ripe mango",
          "answer": [
            1
          ]
        },
        {
          "label": "fresh pakoras",
          "answer": [
            0
          ]
        },
        {
          "label": "tamarind chutney",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Crunch / juice / pleasantly sour.",
      "form": "table"
    },
    {
      "id": "food-words.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Natural, or a bit much?",
      "columns": [
        "natural",
        "a bit much"
      ],
      "rows": [
        {
          "label": "The dal was really tasty.",
          "answer": [
            0
          ]
        },
        {
          "label": "The dal was magnificent.",
          "answer": [
            1
          ]
        },
        {
          "label": "The biryani was aromatic.",
          "answer": [
            0
          ]
        },
        {
          "label": "The tea was majestic.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Upgrade to fit, not to sound grand.",
      "form": "table"
    },
    {
      "id": "food-words.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Use one word for *no taste* and type the sentence: *The soup has no taste.*",
      "fields": [
        {
          "answers": [
            "The soup is bland.",
            "The soup is a bit bland.",
            "The soup is very bland."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Bland*.",
      "form": "fix"
    },
    {
      "id": "food-words.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Use one word for *with a lot of chilli* and type the sentence: *The chutney has a lot of chilli.*",
      "fields": [
        {
          "answers": [
            "The chutney is spicy.",
            "The chutney is very spicy.",
            "The chutney is really spicy."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Spicy*.",
      "form": "fix"
    },
    {
      "id": "food-words.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "You mean you loved it. Correct the sentence and type it: *The ice cream was too tasty.*",
      "fields": [
        {
          "answers": [
            "The ice cream was really tasty.",
            "The ice cream was very tasty.",
            "The ice cream was so tasty.",
            "The ice cream was delicious.",
            "The ice cream was really delicious.",
            "The ice cream was absolutely delicious."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Too* = more than you want.",
      "form": "fix"
    },
    {
      "id": "food-words.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Use one word for *wet when it should be crisp* and type the sentence: *The chips are wet when they should be crisp.*",
      "fields": [
        {
          "answers": [
            "The chips are soggy.",
            "The chips are a bit soggy.",
            "The chips are really soggy."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Soggy*.",
      "form": "fix"
    },
    {
      "id": "food-words.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *The biscuits are old, so let's throw them away.*",
      "fields": [
        {
          "answers": [
            "The biscuits are stale, so let's throw them away.",
            "The biscuits are stale, so let's throw them out."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Stale* for old, dry food.",
      "form": "fix"
    },
    {
      "id": "food-words.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make the complaint more polite and type it: *The curry is too salty.*",
      "fields": [
        {
          "answers": [
            "The curry is a bit too salty.",
            "The curry is a little too salty.",
            "The curry is a bit too salty for me.",
            "The curry is a little too salty for me."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Soften with *a bit* / *a little*.",
      "form": "fix"
    },
    {
      "id": "food-words.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two precise words to praise food, with a food each fits. [2]",
      "modelAnswer": "Crispy fits dosa or pakoras.\nTangy fits tamarind chutney (or rich for payasam, tender for chicken).",
      "form": "short"
    },
    {
      "id": "food-words.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is *spicy* clearer than *hot* for chilli? [2]",
      "modelAnswer": "Hot can mean high temperature or a lot of chilli.\nSpicy only means chilli, so no one misreads it.",
      "form": "short"
    },
    {
      "id": "food-words.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why is *The food was nice* weak, and how would you improve it? Give an example. [3]",
      "modelAnswer": "Nice only says you liked it, not why.\nA precise word says how it tasted, felt or smelt.\nFor example: The biryani was aromatic and the chicken was tender.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

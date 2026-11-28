import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 43 (Work pack: shops and retail). Selling without pushing or overselling.

export const sellingHonestly: Topic = {
  id: "selling-honestly",
  ...usageLesson("selling-honestly", {
    title: "Selling honestly: comparing, extras and warranties",
    summary: "Helping a customer choose and buy without pushing or overselling: comparing two products fairly (This one has the better camera; that one has the bigger battery. Which matters more to you?), suggesting one optional extra and accepting No, thanks, explaining a warranty and an extended warranty clearly (what's covered and what isn't), instalments (EMI) with the total cost, delivery times, only claiming what's true (splash-resistant is not waterproof), and checking when you don't know, with slips like This is the best, take it, Rate is fixed, no discount (said bluntly), lifetime guarantee when there isn't one, and pushing three extras.",
    workshop: "Choose honest selling lines, then help a customer choose between two phones with the coach.",
    notes: [
      {
        heading: "Compare honestly, then ask",
        text: "- **They're both good. This one has the better camera; that one has the bigger battery.**\n- **Which matters more to you: photos or battery life?**\n- **The Zest is also about ₹500 cheaper.**\nCustomers trust a seller who tells them the downside too.",
      },
      {
        heading: "One extra, no pressure",
        text: "- **Would you like a screen guard with that? It's ₹299, but it's optional.**\n- *No, thanks.* → **No problem.**\nSuggest **one** useful **add-on**, once. Three extras feel like a trick.",
      },
      {
        heading: "Warranties, instalments, delivery",
        text: "- **It comes with a one-year warranty. That covers faults, but not accidental damage, like a broken screen.**\n- **The extended warranty adds another year for ₹1,499. It's optional.**\n- Instalments (EMI): say the monthly amount **and** the total: **That's six monthly instalments of ₹2,600, so ₹15,600 in total.**\n- **We can deliver it on Thursday, between 10 and 2.**",
      },
      {
        heading: "Only say what's true",
        text: "- *It's waterproof* (when it's only splash-resistant) → **It's splash-resistant, but not waterproof: don't swim with it.**\n- *It will never break* → say what the warranty covers\n- Don't know? **Let me check the specifications.**\n- Fixed price: **I'm afraid the price is fixed, but this week there's a free cover with it.**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *This is the best, take it* → compare, then ask what matters to them\n- *Rate is fixed, no discount* → **I'm afraid the price is fixed, but…**\n- A *lifetime guarantee* that doesn't exist\n- Pushing three extras\n- Giving only the monthly EMI, not the total",
      },
    ],
    sheet: {
      definitions: [
        { term: "add-on", meaning: "An extra product sold with the main one: a cover, a screen guard." },
        { term: "instalment", meaning: "One of several payments for something you buy: *six monthly instalments*." },
      ],
      points: ["Compare fairly, then ask what matters more.", "One optional extra; accept *No, thanks*.", "Warranty: what's covered and what isn't; EMI: the total too."],
      mistakes: ["This is the best, take it.", "Rate is fixed, no discount.", "It's waterproof (when it isn't)."],
      tip: "Not sure? *Let me check the specifications.*",
    },
    choose: [
      { name: "compare", question: "A customer can't choose between two phones. Best line?", right: ["This one has the better camera; that one has the bigger battery. Which matters more to you?", "Yes: fair, then a question."], wrong: [["This is the best, take it.", "Pushy."], ["Both are same.", "Not helpful."], ["Take the costly one.", "Pushy."]] },
      { name: "extra", question: "Best way to suggest an extra?", right: ["Would you like a screen guard with that? It's ₹299, but it's optional.", "Yes: one, clearly priced."], wrong: [["You need a cover, a guard and a warranty.", "Too many."], ["Take the guard also.", "Pushy."], ["Add the guard, I'll bill it.", "Ask first."]] },
      { name: "warranty", question: "What should you say about a one-year warranty?", right: ["It covers faults, but not accidental damage like a broken screen.", "Yes: covered and not covered."], wrong: [["It covers everything.", "Usually not true."], ["Nothing: they can read it.", "Explain it."], ["It's a lifetime guarantee.", "Not true."]] },
    ],
    talk: {
      task: "A customer has about ₹15,000 and can't choose between two phones: the **Nova A12** (the better camera, ₹14,499) and the **Zest 5** (the bigger battery, ₹13,999). Listen, then help them choose honestly: compare the two, ask what matters more, and offer one optional extra.",
      seconds: [25, 60],
      ask: [
        "Customer: I can't decide between these two. Which one is better?",
      ],
      cues: [
        { label: "Both are good", hint: "*They're both good phones, so it depends…*" },
        { label: "Compare", hint: "*The Nova has the better camera, and the Zest…*" },
        { label: "Ask", hint: "*Which matters more to you: photos or battery life?*" },
        { label: "One optional extra", hint: "*Would you like a screen guard? It's optional.*" },
      ],
      parts: [
        { label: "A fair comparison", pattern: /\bcamera\b[^.]*\bbattery\b|\bbattery\b[^.]*\bcamera\b/i, missing: "Compare the two: the camera and the battery." },
        { label: "Asking what matters", pattern: /\bwhich matters more\b|\bwhat matters (?:more|most)\b|\bwhat do you (?:use|need)\b|\bwhich is more important\b/i, missing: "Ask what matters more to them: photos or battery life?" },
        { label: "One optional extra", pattern: /\b(?:optional|would you like)\b/i, missing: "Offer one optional extra, like a screen guard." },
      ],
      checklist: ["I didn't push the dearer phone.", "I gave a good point for each phone.", "I asked what matters to the customer.", "I offered only one extra, as optional."],
      model: [
        "They're both good phones, so it really depends on what you need.",
        "The Nova A12 has the better camera, and the Zest 5 has a bigger battery, so it lasts longer between charges. The Zest is also about five hundred rupees cheaper.",
        "Which matters more to you: photos or battery life?",
        "Whichever you choose, would you like a screen guard? It's two hundred and ninety-nine rupees, but it's completely optional.",
      ],
    },
    teach: {
      prompt: "Teach it: how do you sell honestly?",
      model: "Compare products fairly, with a good point for each, then ask the customer what matters more to them. Suggest one useful extra, say it's optional, and accept No, thanks. Explain a warranty clearly: what it covers and what it doesn't, like accidental damage. With instalments, give the monthly amount and the total. Only claim what's true, for example splash-resistant isn't waterproof, and if you don't know something, say Let me check the specifications.",
    },
    exam: {
      sort: { question: "Honest selling or not?", columns: ["honest", "not honest"], rows: [["It's splash-resistant, but not waterproof.", 0], ["It will never break.", 1], ["It's optional.", 0], ["This is the best, take it.", 1]], why: "True and fair." },
      tap: { question: "Tap the claim that isn't true.", text: "This watch is splash-resistant, so [you can swim with it every day].", why: "*Splash-resistant is not waterproof.*" },
      fix: { question: "Say it politely and type it: *Rate is fixed, no discount.* (start *I'm afraid the price is fixed*)", answers: ["I'm afraid the price is fixed.", "I'm afraid the price is fixed, but this week there's a free cover with it.", "I'm afraid the price is fixed, but there's a free cover with it this week."], why: "Polite." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "selling-honestly.p-compare",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best way to compare two phones?",
      "options": [
        {
          "text": "This is the best, take it.",
          "feedback": "Pushy."
        },
        {
          "text": "This one has the better camera; that one has the bigger battery.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Take the costly one.",
          "feedback": "Pushy."
        },
        {
          "text": "Both are same.",
          "feedback": "Not helpful."
        }
      ]
    },
    {
      "id": "selling-honestly.p-ask",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "After comparing, you ask:",
      "options": [
        {
          "text": "Are you buying or not?",
          "feedback": "Pushy."
        },
        {
          "text": "Which matters more to you?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Nothing",
          "feedback": "Ask."
        },
        {
          "text": "Why so slow?",
          "feedback": "Rude."
        }
      ]
    },
    {
      "id": "selling-honestly.p-extra",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "How many extras should you suggest?",
      "options": [
        {
          "text": "one useful one, once",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "three every time",
          "feedback": "Too many."
        },
        {
          "text": "as many as possible",
          "feedback": "Pushy."
        },
        {
          "text": "none ever",
          "feedback": "One is fine."
        }
      ]
    },
    {
      "id": "selling-honestly.p-emi",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "With instalments, you should say:",
      "options": [
        {
          "text": "the monthly amount and the total",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "only the monthly amount",
          "feedback": "Give the total."
        },
        {
          "text": "nothing",
          "feedback": "Explain."
        },
        {
          "text": "*it's cheap*",
          "feedback": "Be exact."
        }
      ]
    },
    {
      "id": "selling-honestly.p-splash",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*Splash-resistant* means:",
      "options": [
        {
          "text": "you can swim with it",
          "feedback": "No."
        },
        {
          "text": "safe from a few drops, but not waterproof",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "it floats",
          "feedback": "No."
        },
        {
          "text": "it can't get wet at all",
          "feedback": "Not quite."
        }
      ]
    },
    {
      "id": "selling-honestly.p-unsure",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "You don't know a product's battery life. You say:",
      "options": [
        {
          "text": "Forever.",
          "feedback": "Not true."
        },
        {
          "text": "Two days, I think.",
          "feedback": "A guess."
        },
        {
          "text": "It's good.",
          "feedback": "Vague."
        },
        {
          "text": "Let me check the specifications.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "selling-honestly.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the pushy line.",
      "text": "Customer: Which one? Assistant: [This is the best, take it.]",
      "explanation": "Compare, then ask.",
      "form": "tap"
    },
    {
      "id": "selling-honestly.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the question.",
      "text": "Both are good. [Which matters more to you?]",
      "explanation": "Question.",
      "form": "tap"
    },
    {
      "id": "selling-honestly.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that makes the extra clear.",
      "text": "A screen guard is ₹299, but it's [optional].",
      "explanation": "Optional.",
      "form": "tap"
    },
    {
      "id": "selling-honestly.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap what the warranty doesn't cover.",
      "text": "It covers faults, but not [accidental damage].",
      "explanation": "Not covered.",
      "form": "tap"
    },
    {
      "id": "selling-honestly.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the false claim.",
      "text": "It's splash-resistant, so [you can swim with it].",
      "explanation": "Not waterproof.",
      "form": "tap"
    },
    {
      "id": "selling-honestly.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the total.",
      "text": "Six instalments of ₹2,600, [so ₹15,600 in total].",
      "explanation": "Total.",
      "form": "tap"
    },
    {
      "id": "selling-honestly.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Honest selling or not?",
      "columns": [
        "honest",
        "not honest"
      ],
      "rows": [
        {
          "label": "It's optional.",
          "answer": [
            0
          ]
        },
        {
          "label": "It will never break.",
          "answer": [
            1
          ]
        },
        {
          "label": "Let me check the specifications.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "True.",
      "form": "table"
    },
    {
      "id": "selling-honestly.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which part?",
      "columns": [
        "compare",
        "extra",
        "warranty"
      ],
      "rows": [
        {
          "label": "better camera; bigger battery",
          "answer": [
            0
          ]
        },
        {
          "label": "a screen guard, optional",
          "answer": [
            1
          ]
        },
        {
          "label": "covers faults, not damage",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Parts.",
      "form": "table"
    },
    {
      "id": "selling-honestly.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "giving the EMI total",
          "answer": [
            0
          ]
        },
        {
          "label": "only the monthly amount",
          "answer": [
            1
          ]
        },
        {
          "label": "accepting *No, thanks*",
          "answer": [
            0
          ]
        },
        {
          "label": "pushing three extras",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "selling-honestly.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word: one of several payments. *six monthly ___*",
      "fields": [
        {
          "answers": [
            "instalments"
          ],
          "format": "text"
        }
      ],
      "explanation": "*instalments*.",
      "form": "fix"
    },
    {
      "id": "selling-honestly.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Which matters more to you?"
      ],
      "explanation": "Question.",
      "form": "fix"
    },
    {
      "id": "selling-honestly.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it honest and type it: *This is the best, take it.* (start *They're both good*)",
      "fields": [
        {
          "answers": [
            "They're both good. Which matters more to you?",
            "They're both good, so it depends on what you need.",
            "They're both good phones. Which matters more to you?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Fair.",
      "form": "fix"
    },
    {
      "id": "selling-honestly.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make the claim true and type it: *It's waterproof.* (start *It's splash-resistant*)",
      "fields": [
        {
          "answers": [
            "It's splash-resistant, but not waterproof.",
            "It's splash-resistant, but it isn't waterproof."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "True.",
      "form": "fix"
    },
    {
      "id": "selling-honestly.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "It's splash-resistant, but not waterproof."
      ],
      "explanation": "True.",
      "form": "fix"
    },
    {
      "id": "selling-honestly.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Say it politely and type it: *Rate is fixed, no discount.* (start *I'm afraid*)",
      "fields": [
        {
          "answers": [
            "I'm afraid the price is fixed.",
            "I'm afraid the price is fixed, but there's a free cover with it this week.",
            "I'm afraid the price is fixed, but this week there's a free cover with it."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Polite.",
      "form": "fix"
    },
    {
      "id": "selling-honestly.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How do you help a customer choose between two products? [2]",
      "modelAnswer": "Give a good point for each product, fairly.\nAsk which matters more to them.",
      "form": "short"
    },
    {
      "id": "selling-honestly.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What should you say about a warranty? [2]",
      "modelAnswer": "How long it lasts and what faults it covers.\nWhat it doesn't cover, like accidental damage.",
      "form": "short"
    },
    {
      "id": "selling-honestly.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three rules for selling honestly. [3]",
      "modelAnswer": "Compare fairly and let the customer decide.\nSuggest one optional extra and accept no.\nOnly claim what's true, and check if unsure.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

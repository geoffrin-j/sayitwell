import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 43 (Work pack: shops and retail). Helping customers on the shop floor.

export const helpingShoppers: Topic = {
  id: "helping-shoppers",
  ...usageLesson("helping-shoppers", {
    title: "Helping shoppers: sizes, stock and the right product",
    summary: "The English of a shop assistant in a clothes, shoe, phone or home store: greeting without pressure (Can I help you find anything?) and accepting Just looking, finding out what the customer needs (What will you use it for? Do you have a budget in mind?), sizes and the fitting room, checking stock (Let me check if we have it in a 9), saying you're out of stock with an option (we're getting more on Friday; shall I keep one for you?), and describing a product by what it does for the customer, honestly, with slips like Tell, madam, Stock is not there, Take this, it's the best and following customers around the shop.",
    workshop: "Listen to a shoe-shop conversation, then choose the best lines for the shop floor.",
    notes: [
      {
        heading: "Greet, without pressure",
        text: "- **Hello! Can I help you find anything?**\n- *Just looking, thanks.* → **No problem. I'm here if you need me.**\nThen give them space. Following customers round the shop makes them leave.",
      },
      {
        heading: "Find out what they need",
        text: "Ask before you show:\n- **What will you use it for?**\n- **Do you have a budget in mind?** (softer than *What is your budget?*)\n- **What size do you usually take?**\n- **Would you like to try it on? The fitting room is just over there.**",
      },
      {
        heading: "Stock and sizes",
        text: "- **Let me check if we have it in a 9.**\n- **We have it in black and in grey.**\n- None left? **I'm afraid we're out of stock in that size, but we're getting more on Friday. Shall I keep a pair for you?**\nNot *Stock is not there*: say what you **can** do.",
      },
      {
        heading: "Describe what it does for them",
        text: "Turn a feature into a reason:\n- **It has a big battery, so it'll last all day.**\n- **The sole is soft, so they're comfortable for long walks.**\nBe honest about the differences: **This one is lighter, but the other one is stronger.**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Tell, madam* → **Can I help you find anything?**\n- *Stock is not there* → **I'm afraid we're out of stock in that size, but…**\n- *Take this, it's the best* → ask what they need first\n- *What is your budget?* as the first question → **Do you have a budget in mind?**\n- Following customers around the shop",
      },
    ],
    sheet: {
      definitions: [
        { term: "out of stock", meaning: "None left in the shop." },
        { term: "fitting room", meaning: "A small room for trying on clothes." },
      ],
      points: ["Greet, then give space.", "Ask what it's for, the budget and the size.", "Out of stock? Say when, and offer to keep one."],
      mistakes: ["Tell, madam.", "Stock is not there.", "Take this, it's the best."],
      tip: "A feature + *so* + what it means for them: *It's light, so it's easy to carry.*",
    },
    listen: {
      title: "In a shoe shop",
      intro: "Play the conversation. Listen for what the customer needs, the size, and what happens about the colour.",
      rate: 0.9,
      lines: [
        "Assistant: Hello! Can I help you find anything?",
        "Customer: Yes, I'm looking for running shoes. Something comfortable for every day.",
        "Assistant: Sure. What size do you usually take?",
        "Customer: Usually a nine.",
        "Assistant: These are very popular. They're light, and the sole is soft, so they're good for long walks too.",
        "Customer: They're nice. Do you have them in blue?",
        "Assistant: Let me check. I'm afraid we're out of stock in blue in a nine, but we're getting more on Friday. Shall I keep a pair for you?",
        "Customer: Yes, please. And can I try the black ones now?",
        "Assistant: Of course. Have a seat here, and I'll bring you a nine.",
      ],
    },
    choose: [
      { name: "approach", question: "A customer walks into your shop. Best first line?", right: ["Hello! Can I help you find anything?", "Yes: friendly, no pressure."], wrong: [["Tell, madam.", "Rough."], ["What you want?", "Rude."], ["Buy something?", "Pushy."]] },
      { name: "blue", question: "In the shoe shop, what happens about the blue shoes?", right: ["They're out of stock in a nine, more are coming on Friday, and the assistant will keep a pair.", "Yes."], wrong: [["The shop has them in blue now.", "Out of stock."], ["Blue shoes don't come in a nine.", "More are coming."], ["The customer leaves.", "She tries the black ones."]] },
      { name: "looking", question: "A customer says *Just looking, thanks.* Best reply?", right: ["No problem. I'm here if you need me.", "Yes: then give them space."], wrong: [["Okay, but this one is on offer…", "Pushy."], ["Then why did you come in?", "Rude."], ["Follow them round the shop.", "Too much pressure."]] },
      { name: "budget", question: "Softest way to ask about money?", right: ["Do you have a budget in mind?", "Yes."], wrong: [["How much money do you have?", "Too direct."], ["What is your budget? Tell.", "Rough."], ["Cheap or costly?", "Not polite."]] },
    ],
    teach: {
      prompt: "Teach it: how do you help a customer find the right product?",
      model: "Greet them with Can I help you find anything?, and if they're just looking, say No problem, I'm here if you need me, and give them space. Before you show anything, ask what it's for, whether they have a budget in mind and what size they take. If something is out of stock, say so politely, say when more is coming and offer to keep one. Describe products by what they do for the customer, and be honest about the differences.",
    },
    exam: {
      sort: { question: "Good shop-floor English or not?", columns: ["good", "not good"], rows: [["Can I help you find anything?", 0], ["Stock is not there.", 1], ["Let me check if we have it in a 9.", 0], ["Take this, it's the best.", 1]], why: "Helpful and polite." },
      tap: { question: "Tap the line that needs changing.", text: "Customer: Do you have it in a 10? Assistant: [Stock is not there.]", why: "*I'm afraid we're out of stock in a 10, but…*" },
      fix: { question: "Make it helpful and type it: *Stock is not there.* (start *I'm afraid we're out of stock*)", answers: ["I'm afraid we're out of stock in that size.", "I'm afraid we're out of stock in that size, but we're getting more on Friday.", "I'm afraid we're out of stock.", "I'm afraid we're out of stock at the moment."], why: "Polite, and say what you can do." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "helping-shoppers.p-greet",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A customer walks in. Best first line?",
      "options": [
        {
          "text": "Buy something?",
          "feedback": "Pushy."
        },
        {
          "text": "What you want?",
          "feedback": "Rude."
        },
        {
          "text": "Hello! Can I help you find anything?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Tell, madam.",
          "feedback": "Rough."
        }
      ]
    },
    {
      "id": "helping-shoppers.p-looking",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*Just looking, thanks.* Best reply?",
      "options": [
        {
          "text": "Okay, I'll follow you.",
          "feedback": "Too much."
        },
        {
          "text": "But this is on offer!",
          "feedback": "Pushy."
        },
        {
          "text": "Why come in, then?",
          "feedback": "Rude."
        },
        {
          "text": "No problem. I'm here if you need me.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "helping-shoppers.p-budget",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Softest way to ask about money?",
      "options": [
        {
          "text": "Tell your budget.",
          "feedback": "Rough."
        },
        {
          "text": "Cheap or costly?",
          "feedback": "Not polite."
        },
        {
          "text": "Do you have a budget in mind?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "How much money do you have?",
          "feedback": "Too direct."
        }
      ]
    },
    {
      "id": "helping-shoppers.p-size",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Best question in a shoe shop?",
      "options": [
        {
          "text": "Your size?",
          "feedback": "Short."
        },
        {
          "text": "What size do you usually take?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Big or small feet?",
          "feedback": "Odd."
        },
        {
          "text": "Guess your size.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "helping-shoppers.p-stock",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "None left in a size 10. Best reply?",
      "options": [
        {
          "text": "Stock is not there.",
          "feedback": "Say what you can do."
        },
        {
          "text": "Try a 9.",
          "feedback": "Ask first."
        },
        {
          "text": "No 10.",
          "feedback": "Rough."
        },
        {
          "text": "I'm afraid we're out of stock in a 10, but more are coming on Friday.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "helping-shoppers.p-benefit",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which line turns a feature into a reason to buy?",
      "options": [
        {
          "text": "It's light, so it's easy to carry.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Everyone buys it.",
          "feedback": "Not a reason."
        },
        {
          "text": "It's the best.",
          "feedback": "Not a reason."
        },
        {
          "text": "It weighs 300 grams.",
          "feedback": "A feature only."
        }
      ]
    },
    {
      "id": "helping-shoppers.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the rough line.",
      "text": "[Tell, madam.] We have new stock.",
      "explanation": "*Can I help you find anything?*",
      "form": "tap"
    },
    {
      "id": "helping-shoppers.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the offer to help.",
      "text": "No problem. [I'm here if you need me.]",
      "explanation": "Offer.",
      "form": "tap"
    },
    {
      "id": "helping-shoppers.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the line that needs changing.",
      "text": "Customer: Do you have it in grey? Assistant: [Stock is not there.]",
      "explanation": "*I'm afraid we're out of stock in grey, but…*",
      "form": "tap"
    },
    {
      "id": "helping-shoppers.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the offer to keep one.",
      "text": "More are coming on Friday. [Shall I keep a pair for you?]",
      "explanation": "Offer.",
      "form": "tap"
    },
    {
      "id": "helping-shoppers.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the pushy line.",
      "text": "Customer: I'm not sure. Assistant: [Take this, it's the best.]",
      "explanation": "Ask what they need.",
      "form": "tap"
    },
    {
      "id": "helping-shoppers.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the reason for the customer.",
      "text": "The sole is soft, [so they're comfortable for long walks].",
      "explanation": "*so* + what it means.",
      "form": "tap"
    },
    {
      "id": "helping-shoppers.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Good shop-floor English or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "Can I help you find anything?",
          "answer": [
            0
          ]
        },
        {
          "label": "Stock is not there.",
          "answer": [
            1
          ]
        },
        {
          "label": "Let me check if we have it in a 9.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Helpful.",
      "form": "table"
    },
    {
      "id": "helping-shoppers.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which step?",
      "columns": [
        "greet",
        "ask",
        "stock"
      ],
      "rows": [
        {
          "label": "Hello! Can I help you?",
          "answer": [
            0
          ]
        },
        {
          "label": "What will you use it for?",
          "answer": [
            1
          ]
        },
        {
          "label": "Let me check if we have it.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Steps.",
      "form": "table"
    },
    {
      "id": "helping-shoppers.p-sort-d",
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
          "label": "giving customers space",
          "answer": [
            0
          ]
        },
        {
          "label": "following them round the shop",
          "answer": [
            1
          ]
        },
        {
          "label": "offering to keep an item",
          "answer": [
            0
          ]
        },
        {
          "label": "Take this, it's the best.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "helping-shoppers.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the missing word: a small room for trying on clothes. *the ___ room*",
      "fields": [
        {
          "answers": [
            "fitting"
          ],
          "format": "text"
        }
      ],
      "explanation": "*fitting room*.",
      "form": "fix"
    },
    {
      "id": "helping-shoppers.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Can I help you find anything?"
      ],
      "explanation": "Greeting.",
      "form": "fix"
    },
    {
      "id": "helping-shoppers.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it friendly and type it: *Tell, madam.* (start *Can I help*)",
      "fields": [
        {
          "answers": [
            "Can I help you find anything?",
            "Can I help you?",
            "Can I help you find something?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Friendly.",
      "form": "fix"
    },
    {
      "id": "helping-shoppers.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it softer and type it: *What is your budget?* (start *Do you have*)",
      "fields": [
        {
          "answers": [
            "Do you have a budget in mind?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Softer.",
      "form": "fix"
    },
    {
      "id": "helping-shoppers.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Do you have a budget in mind?"
      ],
      "explanation": "Softer.",
      "form": "fix"
    },
    {
      "id": "helping-shoppers.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Offer something and type it: *Stock is not there.* (start *I'm afraid we're out of stock, but*)",
      "fields": [
        {
          "answers": [
            "I'm afraid we're out of stock, but we're getting more on Friday.",
            "I'm afraid we're out of stock, but more are coming on Friday.",
            "I'm afraid we're out of stock, but we can order one for you."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "An option.",
      "form": "fix"
    },
    {
      "id": "helping-shoppers.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What should you ask before showing a product? [2]",
      "modelAnswer": "What the customer will use it for.\nWhether they have a budget in mind, and their size.",
      "form": "short"
    },
    {
      "id": "helping-shoppers.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What do you say when something is out of stock? [2]",
      "modelAnswer": "Say politely that it's out of stock in that size.\nSay when more are coming and offer to keep one.",
      "form": "short"
    },
    {
      "id": "helping-shoppers.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three habits of a good shop assistant. [3]",
      "modelAnswer": "Greet customers, then give them space to look.\nAsk what they need before showing products.\nDescribe what a product does for them, honestly.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 1 (Everyday words and phrases). Shopping and paying.

export const shopWords: Topic = {
  id: "shop-words",
  ...usageLesson("shop-words", {
    title: "Shopping: How much is this? Can I pay by UPI?",
    summary: "Five phrases for shops and markets: How much is this?, Could I have a kilo of tomatoes, please?, Do you have this in a bigger size?, Can I pay by UPI? and Could I have the bill, please?; plus I'm just looking, thanks; and slips like How much it costs?, Give one kg tomato, What is the rate? and Any discount?",
    notes: [
      {
        heading: "Five key phrases",
        text: "1. **How much is this?** / **How much are these?**\n2. **Could I have** a kilo of tomatoes, **please?**\n3. **Do you have this in** a bigger size / another colour?\n4. **Can I pay by** UPI / card? / **Can I pay in cash?**\n5. **Could I have the bill, please?**\nAnd when you don't want help yet: **I'm just looking, thanks.**",
      },
      {
        heading: "At a shop",
        tone: "example",
        text: "**Shopkeeper:** Yes, can I help you?\n**Anu:** I'm just looking, thanks… Actually, how much is this shirt?\n**Shopkeeper:** ₹650.\n**Anu:** Do you have it in a bigger size?\n**Shopkeeper:** Yes, here you are.\n**Anu:** Great. Can I pay by UPI?\n**Shopkeeper:** Of course.",
      },
      {
        heading: "Quantities that sound natural",
        text: "- **a kilo of** rice, **half a kilo of** onions\n- **a litre of** milk, **a packet of** biscuits\n- **a dozen** bananas, **a bunch of** coriander\n- **two of these**, **one of those**\nPlural after numbers: two kilos of **tomatoes**, not *tomato*.",
      },
      {
        heading: "Polite and clear",
        tone: "tip",
        text: "- **Could I have…, please?** sounds polite. *Give one…* sounds like an order.\n- Ask about a discount politely: **Is there a discount?** / **Is that your best price?**\n- **How much is it?** is clearer than *What is the rate?* outside India.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *How much it costs?* → **How much is it?** / **How much does it cost?**\n- *Give one kg tomato.* → **Could I have a kilo of tomatoes, please?**\n- *Any discount?* → **Is there a discount?**\n- *Bill please give.* → **Could I have the bill, please?**",
      },
    ],
    sheet: {
      definitions: [
        { term: "How much is this?", meaning: "Ask the price." },
        { term: "Could I have…, please?", meaning: "Ask for something politely." },
        { term: "Do you have this in…?", meaning: "Another size or colour." },
        { term: "I'm just looking, thanks.", meaning: "You don't need help yet." },
      ],
      points: ["Could I have…, please? (not Give…)", "a kilo of tomatoes (plural).", "Can I pay by UPI / card?"],
      mistakes: ["How much it costs?", "Give one kg tomato", "Any discount?", "Bill please give"],
      tip: "Practise phrase 1 and 2 before your next trip to the shop.",
    },
    choose: [
      { name: "price", question: "Which is correct?", right: ["How much is this?", "Yes."], wrong: [["How much it costs?", "A question needs *is* or *does*."], ["How much is cost this?", "Not correct."], ["This how much?", "Not natural."]] },
      { name: "kilo", question: "At the vegetable stall. Most polite?", right: ["Could I have a kilo of onions, please?", "Yes."], wrong: [["Give one kg onion.", "Sounds like an order, and *onions*."], ["One kilo onion give me.", "Not natural."], ["I want onion one kilo.", "Not natural."]] },
      { name: "upi", question: "You want to pay with your phone. Best question?", right: ["Can I pay by UPI?", "Yes."], wrong: [["Can I pay in UPI?", "*pay by* UPI / card; *in* cash."], ["UPI is there?", "Not natural."], ["Can I do UPI pay?", "Not natural."]] },
    ],
    speak: {
      prompt: "Listen, then say each line as if you're at the shop.",
      lines: ["How much is this?", "Could I have a kilo of tomatoes, please?", "Do you have this in a bigger size?", "Can I pay by UPI?", "I'm just looking, thanks."],
    },
    orders: [
      { name: "ord1", question: "Put the words in order.", answers: ["How much are these bananas?"], why: "*How much are these…?* for plural things." },
      { name: "ord2", question: "Put the words in order.", answers: ["Could I have the bill, please?"], why: "*Could I have…, please?*" },
    ],
    message: {
      prompt: "Ravi at a clothes shop. Tap every line from Ravi with a **mistake**. There are 4.",
      segments: [
        ok("Shopkeeper: Hello, can I help you?", "Shopkeeper.", true),
        err(1, "Ravi: Yes, how much it costs, this shirt?", "**How much is this shirt?**", true),
        ok("Shopkeeper: ₹800.", "Shopkeeper.", true),
        err(2, "Ravi: Any discount?", "**Is there a discount?**", true),
        ok("Shopkeeper: Ten per cent today.", "Shopkeeper.", true),
        err(3, "Ravi: Ok. Do you have in a bigger size?", "**Do you have it in a bigger size?**", true),
        ok("Shopkeeper: Yes, here.", "Shopkeeper.", true),
        err(4, "Ravi: Can I pay in UPI?", "**Can I pay by UPI?**", true),
      ],
      ideas: ["how much it costs → how much is", "Any discount? → Is there a discount?", "have in a bigger size → have it in", "pay in UPI → pay by UPI"],
    },
    fixes: [
      { name: "fix1", question: "Correct the question and type it: *How much it costs?*", answers: ["How much is it?", "How much does it cost?"], why: "Questions need *is* or *does*." },
      { name: "fix2", question: "Make it polite and type it: *Give two kilo tomato.*", answers: ["Could I have two kilos of tomatoes, please?", "Can I have two kilos of tomatoes, please?", "Could I have two kilos of tomatoes?", "Could I have 2 kilos of tomatoes, please?"], why: "*Could I have…, please?*; *two kilos of tomatoes*." },
    ],
    listen: {
      title: "At the vegetable shop",
      intro: "Play the conversation. Listen for how Meera asks for things and pays.",
      rate: 0.88,
      lines: [
        "Shopkeeper: Yes, madam, what would you like?",
        "Meera: Could I have a kilo of tomatoes and half a kilo of onions, please?",
        "Shopkeeper: Here you are. Anything else?",
        "Meera: How much are the mangoes?",
        "Shopkeeper: One hundred and twenty rupees a kilo.",
        "Meera: I'm just looking, thanks. How much is that altogether?",
        "Shopkeeper: Ninety rupees.",
        "Meera: Can I pay by UPI?",
        "Shopkeeper: Yes, of course. Scan this code.",
      ],
    },
    teach: {
      prompt: "Teach it: which phrases help you shop in English?",
      model: "Ask the price with How much is this? or How much are these? Ask for things politely with Could I have a kilo of tomatoes, please?, not Give one kg tomato. Ask Do you have this in a bigger size? for sizes and colours, and Can I pay by UPI? or by card to pay. Ask for the bill with Could I have the bill, please? If you don't need help yet, say I'm just looking, thanks. After numbers, use plurals: two kilos of tomatoes.",
    },
    exam: {
      sort: { question: "pay by or pay in?", columns: ["pay by", "pay in"], rows: [["___ UPI", 0], ["___ cash", 1], ["___ card", 0]], why: "pay by UPI / card; pay in cash." },
      tap: { question: "Tap the word to change.", text: "Could I have a kilo of [tomato], please?", why: "*tomatoes*." },
      fix: { question: "Correct the question and type it: *Any discount?*", answers: ["Is there a discount?", "Is there any discount?", "Do you have a discount?", "Is that your best price?"], why: "*Is there a discount?*" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "shop-words.p-much",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "How much is these mangoes?",
          "feedback": "Plural: *are*."
        },
        {
          "text": "These mangoes how much?",
          "feedback": "Not natural."
        },
        {
          "text": "How much these mangoes cost?",
          "feedback": "Needs *do*."
        },
        {
          "text": "How much are these mangoes?",
          "correct": true,
          "feedback": "Yes: plural *are these*."
        }
      ]
    },
    {
      "id": "shop-words.p-have",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Most polite at a bakery?",
      "options": [
        {
          "text": "Six bun give me.",
          "feedback": "Not natural."
        },
        {
          "text": "I want six bun.",
          "feedback": "Blunt, and *buns*."
        },
        {
          "text": "Could I have six buns, please?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Give six bun.",
          "feedback": "An order, and *buns*."
        }
      ]
    },
    {
      "id": "shop-words.p-size",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The shirt is too small. Best question?",
      "options": [
        {
          "text": "Do you have this in a bigger size?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Do you have in big size?",
          "feedback": "Needs *this* and *a bigger*."
        },
        {
          "text": "Big size is there?",
          "feedback": "Not natural."
        },
        {
          "text": "Give big size.",
          "feedback": "Too blunt."
        }
      ]
    },
    {
      "id": "shop-words.p-cash",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Can I cash pay?",
          "feedback": "Not natural."
        },
        {
          "text": "Can I pay by cash?",
          "feedback": "*in cash*; *by card / UPI*."
        },
        {
          "text": "Can I pay cash by?",
          "feedback": "Not correct."
        },
        {
          "text": "Can I pay in cash?",
          "correct": true,
          "feedback": "Yes: *in cash*."
        }
      ]
    },
    {
      "id": "shop-words.p-looking",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A shop assistant asks *Can I help you?* You're only looking. Best reply?",
      "options": [
        {
          "text": "I'm just looking, thanks.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "No need.",
          "feedback": "Sounds rude."
        },
        {
          "text": "Only seeing.",
          "feedback": "Not natural."
        },
        {
          "text": "Go.",
          "feedback": "Rude."
        }
      ]
    },
    {
      "id": "shop-words.p-discount",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Most polite way to ask for a lower price?",
      "options": [
        {
          "text": "Give discount.",
          "feedback": "An order."
        },
        {
          "text": "Any discount?",
          "feedback": "A bit blunt."
        },
        {
          "text": "Reduce the rate.",
          "feedback": "An order."
        },
        {
          "text": "Is that your best price?",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "shop-words.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word to change.",
      "text": "Two kilos of [onion], please.",
      "explanation": "*onions*.",
      "form": "tap"
    },
    {
      "id": "shop-words.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "Can I pay [in] UPI?",
      "explanation": "*by* UPI.",
      "form": "tap"
    },
    {
      "id": "shop-words.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word to change.",
      "text": "How much it [costs]?",
      "explanation": "*How much does it cost?*",
      "form": "tap"
    },
    {
      "id": "shop-words.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "How much [is] these bananas?",
      "explanation": "*are*.",
      "form": "tap"
    },
    {
      "id": "shop-words.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that sounds like an order.",
      "text": "[Give] me the bill.",
      "explanation": "*Could I have the bill, please?*",
      "form": "tap"
    },
    {
      "id": "shop-words.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the missing-word mistake.",
      "text": "Do you have [in] a smaller size?",
      "explanation": "*Do you have this in…?*",
      "form": "tap"
    },
    {
      "id": "shop-words.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "pay by or pay in?",
      "columns": [
        "pay by",
        "pay in"
      ],
      "rows": [
        {
          "label": "___ card",
          "answer": [
            0
          ]
        },
        {
          "label": "___ cash",
          "answer": [
            1
          ]
        },
        {
          "label": "___ UPI",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "by card / UPI; in cash.",
      "form": "table"
    },
    {
      "id": "shop-words.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Polite or blunt?",
      "columns": [
        "polite",
        "blunt"
      ],
      "rows": [
        {
          "label": "Could I have a packet of biscuits, please?",
          "answer": [
            0
          ]
        },
        {
          "label": "Give biscuits.",
          "answer": [
            1
          ]
        },
        {
          "label": "Is there a discount?",
          "answer": [
            0
          ]
        },
        {
          "label": "Any discount?",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Could I have…? / Is there…?",
      "form": "table"
    },
    {
      "id": "shop-words.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Which quantity word?",
      "columns": [
        "a litre of",
        "a dozen",
        "a bunch of"
      ],
      "rows": [
        {
          "label": "milk",
          "answer": [
            0
          ]
        },
        {
          "label": "eggs",
          "answer": [
            1
          ]
        },
        {
          "label": "coriander",
          "answer": [
            2
          ]
        },
        {
          "label": "oil",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Quantities.",
      "form": "table"
    },
    {
      "id": "shop-words.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the question and type it: *How much this bag costs?*",
      "fields": [
        {
          "answers": [
            "How much is this bag?",
            "How much does this bag cost?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*is* / *does*.",
      "form": "fix"
    },
    {
      "id": "shop-words.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Can I pay by card?"
      ],
      "explanation": "*pay by card*.",
      "form": "fix"
    },
    {
      "id": "shop-words.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it polite and type it: *Give one kg rice.*",
      "fields": [
        {
          "answers": [
            "Could I have a kilo of rice, please?",
            "Can I have a kilo of rice, please?",
            "Could I have one kilo of rice, please?",
            "Could I have a kilo of rice?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Could I have…, please?*",
      "form": "fix"
    },
    {
      "id": "shop-words.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the question and type it: *Can I pay in card?*",
      "fields": [
        {
          "answers": [
            "Can I pay by card?",
            "Could I pay by card?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*by card*.",
      "form": "fix"
    },
    {
      "id": "shop-words.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Do you have this in blue?"
      ],
      "explanation": "*Do you have this in…?*",
      "form": "fix"
    },
    {
      "id": "shop-words.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the question and type it: *Do you have in another colour?*",
      "fields": [
        {
          "answers": [
            "Do you have this in another colour?",
            "Do you have it in another colour?",
            "Do you have this in a different colour?",
            "Do you have it in a different colour?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*this* / *it in…*",
      "form": "fix"
    },
    {
      "id": "shop-words.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two phrases you can use when you buy something. [2]",
      "modelAnswer": "How much is this?\nCould I have a kilo of tomatoes, please? (or Can I pay by UPI?)",
      "form": "short"
    },
    {
      "id": "shop-words.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is *Could I have…, please?* better than *Give…*? [2]",
      "modelAnswer": "Could I have…, please? is a polite request.\nGive… sounds like an order and can seem rude.",
      "form": "short"
    },
    {
      "id": "shop-words.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Write three lines you'd say in a clothes shop: the price, a size and paying. [3]",
      "modelAnswer": "The price: How much is this shirt?\nA size: Do you have it in a bigger size?\nPaying: Can I pay by UPI, please?",
      "form": "short"
    },
  ],
  // practice-bank:end
};

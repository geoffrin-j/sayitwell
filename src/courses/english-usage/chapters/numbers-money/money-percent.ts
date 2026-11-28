import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 2 (Numbers aloud). Money, percentages and fractions.

export const moneyPercent: Topic = {
  id: "money-percent",
  ...usageLesson("money-percent", {
    title: "Money, per cent and fractions: ₹99.50, 12.5%, ½",
    summary: "Saying prices (₹250 two hundred and fifty rupees; ₹99.50 ninety-nine rupees fifty; $20 twenty dollars, said after the number though written before), percentages (fifteen per cent, never per cents) and fractions (a half, a quarter, three quarters, one and a half).",
    workshop: "Listen and choose the amount you hear, practise saying prices, then fix sentences.",
    notes: [
      {
        heading: "Prices: the symbol comes first, the word comes last",
        text: "We write the currency sign before the number but say the word after it:\n- ₹250 → **two hundred and fifty rupees** (*rupees two hundred and fifty* ✗)\n- $20 → **twenty dollars** (*dollar twenty* ✗)\n- €5 → **five euros**; £10 → **ten pounds**",
      },
      {
        heading: "Rupees and paise, dollars and cents",
        text: "- ₹99.50 → **ninety-nine rupees fifty** (or *ninety-nine fifty* in a shop)\n- $15.99 → **fifteen dollars ninety-nine** (or *fifteen ninety-nine*)\n- ₹1,200 → **one thousand two hundred rupees**; in conversation also **twelve hundred**\n- In casual messages, **k** means thousand: *a 50k salary* (not in formal writing)",
      },
      {
        heading: "Per cent",
        tone: "tip",
        text: "- 15% → **fifteen per cent** (British; American: *percent*) — never *per cents*\n- 12.5% → **twelve point five per cent** or **twelve and a half per cent**\n- *percentage* is the general word: *a high percentage of students*",
      },
      {
        heading: "Fractions",
        text: "- ½ → **a half** / **half**: half a cup, one and **a** half hours\n- ¼ → **a quarter**; ¾ → **three quarters**\n- ⅓ → **a third**; ⅔ → **two thirds**\n- 1½ kg → **one and a half kilos** (*one and half* ✗)",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *rupees fifty* → **fifty rupees**\n- *ten percents* → **ten per cent**\n- *one and half days* → **one and a half days**\n- *dollar twenty* → **twenty dollars**",
      },
    ],
    sheet: {
      definitions: [
        { term: "Price", meaning: "Say the number, then the currency: ₹250 = two hundred and fifty rupees." },
        { term: "Per cent", meaning: "15% = fifteen per cent; no -s." },
        { term: "Fractions", meaning: "a half, a quarter, three quarters, one and a half." },
      ],
      points: ["Symbol written first, word said last.", "₹99.50 = ninety-nine rupees fifty.", "one and a half (with 'a')."],
      mistakes: ["rupees fifty", "ten percents", "one and half"],
      tip: "Read prices from left to right, then add the currency word at the end.",
    },
    choose: [
      { name: "price", question: "Listen. Which price do you hear?", say: "ninety-nine rupees fifty", right: ["₹99.50", "Yes."], wrong: [["₹9.50", "That's nine rupees fifty."], ["₹99.15", "That's ninety-nine rupees fifteen."], ["₹95.90", "That's ninety-five rupees ninety."]] },
      { name: "percent", question: "Listen. Which do you hear?", say: "twelve and a half per cent", right: ["12.5%", "Yes."], wrong: [["12%", "That's twelve per cent."], ["2.5%", "That's two and a half per cent."], ["125%", "That's a hundred and twenty-five per cent."]] },
      { name: "dollars", question: "How do you say $20?", right: ["twenty dollars", "Yes: number first, then the currency."], wrong: [["dollar twenty", "Say the currency after the number."], ["twenty dollar", "Plural: dollars."], ["dollars twenty", "Number first."]] },
    ],
    speak: {
      prompt: "Listen to each line, then say it. Say the amount the way it's written under the line.",
      lines: [
        "It costs ₹450. || It costs four hundred and fifty rupees.",
        "The discount is 20%. || The discount is twenty per cent.",
        "That's $15.99. || That's fifteen dollars ninety-nine.",
        "I need 1.5 kg of rice. || I need one and a half kilos of rice.",
        "Three quarters of the team agreed. || Three quarters of the team agreed.",
      ],
    },
    message: {
      prompt: "Notes of what a shop assistant said on a call. Tap every sentence where a **price or number is said wrongly**. There are 4.",
      segments: [
        ok("Good morning, thanks for calling.", "Correct.", true),
        err(1, "The phone is rupees fifteen thousand.", "Mistake: **fifteen thousand rupees**."),
        err(2, "There's a ten percents discount today.", "Mistake: **ten per cent**."),
        ok("So you'd pay thirteen thousand five hundred rupees.", "Correct."),
        err(3, "The case costs dollar twenty online.", "Mistake: **twenty dollars**.", true),
        err(4, "Delivery takes one and half days.", "Mistake: **one and a half days**."),
      ],
      ideas: ["rupees fifteen thousand → fifteen thousand rupees", "ten percents → ten per cent", "dollar twenty → twenty dollars", "one and half → one and a half"],
    },
    fixes: [
      { name: "fix1", question: "Type the sentence with the amount in words: *The ticket costs ₹350.*", answers: ["The ticket costs three hundred and fifty rupees.", "The ticket costs three hundred fifty rupees."], why: "Number first, then *rupees*." },
      { name: "fix2", question: "Type the sentence with the number in words: *Prices went up by 8%.*", answers: ["Prices went up by eight per cent.", "Prices went up by eight percent."], why: "*eight per cent*." },
    ],
    teach: {
      prompt: "Teach it: how do you say prices, percentages and fractions?",
      model: "We write the currency sign first but say the word last: ₹250 is two hundred and fifty rupees and $20 is twenty dollars. With paise or cents, say the main number, the currency, then the rest: ninety-nine rupees fifty. A percentage is the number plus per cent, with no s: fifteen per cent. Fractions are a half, a quarter and three quarters, and one and a half needs the word a.",
    },
    exam: {
      sort: { question: "Correct or wrong?", columns: ["Correct", "Wrong"], rows: [["fifty rupees", 0], ["rupees fifty", 1], ["ten per cent", 0], ["ten percents", 1]], why: "Number, then currency; *per cent* has no -s." },
      tap: { question: "Tap the words said in the wrong order.", text: "The charger costs [dollar ten].", why: "*ten dollars*." },
      fix: { question: "Type the sentence with the fraction in words: *Add ½ a cup of milk.*", answers: ["Add half a cup of milk."], why: "½ a cup = half a cup." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "money-percent.p-price",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Listen. Which price do you hear?",
      "options": [
        {
          "text": "₹125",
          "feedback": "That's a hundred and twenty-five rupees."
        },
        {
          "text": "₹1,205",
          "feedback": "That's one thousand two hundred and five rupees."
        },
        {
          "text": "₹12,500",
          "feedback": "That's twelve thousand five hundred rupees."
        },
        {
          "text": "₹1,250",
          "correct": true,
          "feedback": "Yes: one thousand two hundred and fifty rupees."
        }
      ],
      "say": "one thousand two hundred and fifty rupees"
    },
    {
      "id": "money-percent.p-paise",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Listen. Which price do you hear?",
      "options": [
        {
          "text": "₹75.45",
          "feedback": "That's seventy-five rupees forty-five."
        },
        {
          "text": "₹45.75",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "₹45.57",
          "feedback": "That's forty-five rupees fifty-seven."
        },
        {
          "text": "₹4.75",
          "feedback": "That's four rupees seventy-five."
        }
      ],
      "say": "forty-five rupees seventy-five"
    },
    {
      "id": "money-percent.p-dollars",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "How do you say $50?",
      "options": [
        {
          "text": "dollar fifty",
          "feedback": "Currency word after the number."
        },
        {
          "text": "dollars fifty",
          "feedback": "Number first."
        },
        {
          "text": "fifty dollars",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "fifty dollar",
          "feedback": "Plural: dollars."
        }
      ]
    },
    {
      "id": "money-percent.p-percent",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Listen. Which do you hear?",
      "options": [
        {
          "text": "7.5%",
          "correct": true,
          "feedback": "Yes: seven and a half per cent."
        },
        {
          "text": "0.75%",
          "feedback": "That's nought point seven five per cent."
        },
        {
          "text": "75%",
          "feedback": "That's seventy-five per cent."
        },
        {
          "text": "7%",
          "feedback": "That's seven per cent."
        }
      ],
      "say": "seven and a half per cent"
    },
    {
      "id": "money-percent.p-half",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "The trip takes one and a half hours.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The trip takes one and half hours.",
          "feedback": "Needs *a*: one and a half."
        },
        {
          "text": "The trip takes one and halves hours.",
          "feedback": "Wrong."
        },
        {
          "text": "The trip takes one half and hours.",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "money-percent.p-quarter",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Listen. Which do you hear?",
      "options": [
        {
          "text": "¼",
          "feedback": "That's a quarter."
        },
        {
          "text": "¾",
          "correct": true,
          "feedback": "Yes: three quarters."
        },
        {
          "text": "⅓",
          "feedback": "That's a third."
        },
        {
          "text": "½",
          "feedback": "That's a half."
        }
      ],
      "say": "three quarters"
    },
    {
      "id": "money-percent.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the words said in the wrong order.",
      "text": "The bill is [rupees five hundred].",
      "explanation": "*five hundred rupees*.",
      "form": "tap"
    },
    {
      "id": "money-percent.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "There's a twenty [percents] discount.",
      "explanation": "*twenty per cent*.",
      "form": "tap"
    },
    {
      "id": "money-percent.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the words said in the wrong order.",
      "text": "The ticket costs [dollar thirty].",
      "explanation": "*thirty dollars*.",
      "form": "tap"
    },
    {
      "id": "money-percent.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap where a word is missing.",
      "text": "Add one and [half] cups of flour.",
      "explanation": "*one and a half*.",
      "form": "tap"
    },
    {
      "id": "money-percent.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "Prices rose by three [percentage] last year.",
      "explanation": "*per cent* after a number; *percentage* is the general word.",
      "form": "tap"
    },
    {
      "id": "money-percent.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "It costs ninety-nine [rupee] fifty.",
      "explanation": "*ninety-nine rupees fifty*.",
      "form": "tap"
    },
    {
      "id": "money-percent.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Correct or wrong?",
      "columns": [
        "Correct",
        "Wrong"
      ],
      "rows": [
        {
          "label": "fifty rupees",
          "answer": [
            0
          ]
        },
        {
          "label": "rupees fifty",
          "answer": [
            1
          ]
        },
        {
          "label": "ten dollars",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Number, then currency.",
      "form": "table"
    },
    {
      "id": "money-percent.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which fraction?",
      "columns": [
        "a half",
        "a quarter",
        "three quarters"
      ],
      "rows": [
        {
          "label": "½",
          "answer": [
            0
          ]
        },
        {
          "label": "¼",
          "answer": [
            1
          ]
        },
        {
          "label": "¾",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Fractions.",
      "form": "table"
    },
    {
      "id": "money-percent.p-sort-d",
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
          "label": "fifteen per cent",
          "answer": [
            0
          ]
        },
        {
          "label": "fifteen percents",
          "answer": [
            1
          ]
        },
        {
          "label": "a high percentage",
          "answer": [
            0
          ]
        },
        {
          "label": "one and half",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "*per cent* has no -s; *one and a half*.",
      "form": "table"
    },
    {
      "id": "money-percent.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the sentence with the amount in words: *It costs ₹80.*",
      "fields": [
        {
          "answers": [
            "It costs eighty rupees."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*eighty rupees*.",
      "form": "fix"
    },
    {
      "id": "money-percent.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *It's rupees two hundred.*",
      "fields": [
        {
          "answers": [
            "It's two hundred rupees.",
            "It is two hundred rupees."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Number first.",
      "form": "fix"
    },
    {
      "id": "money-percent.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the sentence with the number in words: *We got a 15% discount.*",
      "fields": [
        {
          "answers": [
            "We got a fifteen per cent discount.",
            "We got a fifteen percent discount."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*fifteen per cent*.",
      "form": "fix"
    },
    {
      "id": "money-percent.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *Wait one and half hours.*",
      "fields": [
        {
          "answers": [
            "Wait one and a half hours."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*one and a half*.",
      "form": "fix"
    },
    {
      "id": "money-percent.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type the sentence with the amount in words: *The book is $12.99.*",
      "fields": [
        {
          "answers": [
            "The book is twelve dollars ninety-nine.",
            "The book is twelve ninety-nine.",
            "The book is twelve dollars and ninety-nine cents."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*twelve dollars ninety-nine*.",
      "form": "fix"
    },
    {
      "id": "money-percent.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type the sentence with the fraction in words: *¾ of the class passed.*",
      "fields": [
        {
          "answers": [
            "Three quarters of the class passed.",
            "Three-quarters of the class passed."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Three quarters*.",
      "form": "fix"
    },
    {
      "id": "money-percent.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How do you say ₹250 and $20? [2]",
      "modelAnswer": "Two hundred and fifty rupees.\nTwenty dollars: the currency word comes after the number.",
      "form": "short"
    },
    {
      "id": "money-percent.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What is wrong with *ten percents*, and with *one and half*? [2]",
      "modelAnswer": "Per cent has no -s: ten per cent.\nOne and a half needs the word a.",
      "form": "short"
    },
    {
      "id": "money-percent.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain how to say a price with paise or cents, with two examples. [3]",
      "modelAnswer": "Say the main number, then the currency word, then the smaller part.\nFor example, ₹99.50 is ninety-nine rupees fifty.\n$15.99 is fifteen dollars ninety-nine.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

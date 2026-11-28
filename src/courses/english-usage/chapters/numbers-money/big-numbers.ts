import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 2 (Numbers aloud). Big numbers (lakh/crore and million), phone numbers, decimals, years.

export const bigNumbers: Topic = {
  id: "big-numbers",
  ...usageLesson("big-numbers", {
    title: "Saying numbers: lakh, million, phone numbers and years",
    summary: "Saying numbers clearly: the Indian system (1,00,000 one lakh; 1,00,00,000 one crore) and the international one (100,000 a hundred thousand; 1,000,000 a million), 'and' after hundred (three hundred and forty-five), no plural -s after a number (two lakh, five hundred), phone numbers digit by digit (double nine, oh), decimals (two point five) and years (nineteen ninety-eight, twenty twenty-six).",
    workshop: "Listen and choose the number you hear, practise saying numbers aloud, then fix sentences.",
    notes: [
      {
        heading: "Two ways to count big numbers",
        text: "India groups digits as lakhs and crores; most of the world uses thousands and millions. At work with people abroad, use the international way.\n|Indian|International\n|1,00,000 = one lakh|100,000 = a hundred thousand\n|10,00,000 = ten lakh|1,000,000 = one million\n|1,00,00,000 = one crore|10,000,000 = ten million\n|100 crore|1,000,000,000 = one billion",
      },
      {
        heading: "Saying the number",
        text: "- Say **and** after hundred (British English): 345 = **three hundred and forty-five**; 2,450 = **two thousand four hundred and fifty**\n- No **-s** after a number: **five hundred** rupees, **two lakh**, **three million** — *five hundreds*, *two lakhs rupees* ✗\n- Use the plural only without a number: **hundreds of** people, **lakhs of** fans, **millions of** users",
      },
      {
        heading: "Phone numbers and codes",
        tone: "tip",
        text: "Say each digit, in small groups, with a pause between groups:\n- 98470 12345 → **nine eight four seven oh … one two three four five**\n- Two the same: **double** (99 = double nine); three the same: **triple** (777)\n- 0 is **oh** or **zero** in phone numbers; **zero** in maths",
      },
      {
        heading: "Decimals and years",
        text: "- Decimals: say each digit after the point: 2.75 = **two point seven five** (not *point seventy-five*); 0.5 = **nought point five** / **zero point five**\n- Years: 1998 = **nineteen ninety-eight**; 2008 = **two thousand and eight**; 2026 = **twenty twenty-six** (or two thousand and twenty-six)",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *two lakhs rupees* → **two lakh rupees**\n- *five hundreds people* → **five hundred people**\n- *ten lakh* to someone in London → **one million**\n- *seven point twenty-five* → **seven point two five**",
      },
    ],
    sheet: {
      definitions: [
        { term: "Lakh / crore", meaning: "1,00,000 / 1,00,00,000; ten lakh = one million; one crore = ten million." },
        { term: "Double / triple", meaning: "Two or three of the same digit: double nine (99), triple seven (777)." },
      ],
      points: ["Say 'and' after hundred.", "No -s after a number: two lakh, five hundred.", "Decimals: each digit after the point."],
      mistakes: ["two lakhs rupees", "five hundreds", "point seventy-five"],
      tip: "Talking to someone abroad? Convert lakh and crore to thousand and million.",
    },
    choose: [
      { name: "lakh", question: "Listen. Which number do you hear?", say: "one lakh fifty thousand", right: ["1,50,000", "Yes: one lakh fifty thousand."], wrong: [["15,000", "That's fifteen thousand."], ["1,05,000", "That's one lakh five thousand."], ["15,00,000", "That's fifteen lakh."]] },
      { name: "million", question: "A colleague in Dubai asks how many users you have: 10,00,000. You say:", right: ["One million.", "Yes: ten lakh is one million."], wrong: [["Ten lakhs.", "They may not know lakh; and no -s after a number."], ["One billion.", "A billion is a thousand million."], ["A hundred thousand.", "That's one lakh."]] },
      { name: "year", question: "Listen. Which year do you hear?", say: "nineteen ninety-eight", right: ["1998", "Yes."], wrong: [["1989", "That's nineteen eighty-nine."], ["1908", "That's nineteen oh eight."], ["2098", "That's twenty ninety-eight."]] },
      { name: "decimal", question: "Listen. Which number do you hear?", say: "two point zero five", right: ["2.05", "Yes: two point zero five."], wrong: [["2.5", "That's two point five."], ["20.5", "That's twenty point five."], ["0.25", "That's zero point two five."]] },
    ],
    speak: {
      prompt: "Listen to each line, then say it. Read the number the way it's written under the line.",
      lines: [
        "It costs ₹1,50,000. || It costs one lakh fifty thousand rupees.",
        "There are 345 seats. || There are three hundred and forty-five seats.",
        "My number is 98470 12345. || My number is nine eight four seven oh, one two three four five.",
        "She was born in 1998. || She was born in nineteen ninety-eight.",
        "The app has 2,000,000 users. || The app has two million users.",
      ],
    },
    message: {
      prompt: "Notes from a call with an overseas buyer. Tap every sentence where the **number is said wrongly or unclearly**. There are 4.",
      segments: [
        ok("Thanks for joining the call, Mark.", "Correct.", true),
        err(1, "Our factory makes ten lakh units a year.", "Unclear abroad: **one million units a year**."),
        err(2, "Each unit costs five hundreds rupees.", "Mistake: **five hundred rupees**."),
        ok("That's about six US dollars.", "Correct."),
        err(3, "Last year we sold to two lakhs customers.", "Mistakes: **two lakh** — and abroad, **two hundred thousand customers**.", true),
        err(4, "Our growth was seven point twenty-five per cent.", "Mistake: **seven point two five per cent**."),
        ok("You can call me on nine eight four, double seven, oh one two three four.", "Correct: digits in groups, with *double* and *oh*."),
      ],
      ideas: ["ten lakh → one million", "five hundreds → five hundred", "two lakhs → two hundred thousand", "point twenty-five → point two five"],
    },
    fixes: [
      { name: "fix1", question: "Type the sentence with the number in words: *The phone costs ₹25,000.*", answers: ["The phone costs twenty-five thousand rupees.", "The phone costs twenty five thousand rupees."], why: "*twenty-five thousand rupees*." },
      { name: "fix2", question: "Rewrite for a colleague abroad and type it: *The city has ten lakh people.*", answers: ["The city has one million people.", "The city has a million people."], why: "Ten lakh = one million." },
    ],
    teach: {
      prompt: "Teach it: how do you say big numbers, phone numbers and decimals clearly?",
      model: "India counts in lakhs and crores: one lakh is a hundred thousand, ten lakh is one million and one crore is ten million, so with people abroad use thousands and millions. Say 'and' after hundred, as in three hundred and forty-five, and don't add -s after a number: five hundred rupees, two lakh. Say phone numbers digit by digit in small groups, using double for two the same and oh for zero. For decimals, say each digit after the point: two point seven five.",
    },
    exam: {
      sort: { question: "Which is it the same as?", columns: ["one million", "ten million"], rows: [["ten lakh", 0], ["one crore", 1], ["1,000,000", 0], ["1,00,00,000", 1]], why: "Ten lakh = a million; one crore = ten million." },
      tap: { question: "Tap the wrong word.", text: "The car costs eight [lakhs] rupees.", why: "*eight lakh rupees*: no -s after a number." },
      fix: { question: "Type the sentence with the number in words: *The rate is 2.75 per cent.*", answers: ["The rate is two point seven five per cent.", "The rate is two point seven five percent."], why: "Each digit after the point." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "big-numbers.p-lakh",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Listen. Which number do you hear?",
      "options": [
        {
          "text": "25,000",
          "feedback": "That's twenty-five thousand."
        },
        {
          "text": "2,50,000",
          "correct": true,
          "feedback": "Yes: two lakh fifty thousand."
        },
        {
          "text": "2,05,000",
          "feedback": "That's two lakh five thousand."
        },
        {
          "text": "25,00,000",
          "feedback": "That's twenty-five lakh."
        }
      ],
      "say": "two lakh fifty thousand"
    },
    {
      "id": "big-numbers.p-hundred",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Listen. Which number do you hear?",
      "options": [
        {
          "text": "305",
          "feedback": "That's three hundred and five."
        },
        {
          "text": "345",
          "correct": true,
          "feedback": "Yes: three hundred and forty-five."
        },
        {
          "text": "3,045",
          "feedback": "That's three thousand and forty-five."
        },
        {
          "text": "354",
          "feedback": "That's three hundred and fifty-four."
        }
      ],
      "say": "three hundred and forty-five"
    },
    {
      "id": "big-numbers.p-million",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "10,00,000 is the same as:",
      "options": [
        {
          "text": "ten million",
          "feedback": "That's one crore."
        },
        {
          "text": "one million",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "one billion",
          "feedback": "A billion is a thousand million."
        },
        {
          "text": "a hundred thousand",
          "feedback": "That's one lakh."
        }
      ]
    },
    {
      "id": "big-numbers.p-year",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Listen. Which year do you hear?",
      "options": [
        {
          "text": "2018",
          "feedback": "That's twenty eighteen."
        },
        {
          "text": "1908",
          "feedback": "That's nineteen oh eight."
        },
        {
          "text": "2080",
          "feedback": "That's twenty eighty."
        },
        {
          "text": "2008",
          "correct": true,
          "feedback": "Yes: two thousand and eight."
        }
      ],
      "say": "two thousand and eight"
    },
    {
      "id": "big-numbers.p-decimal",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Listen. Which number do you hear?",
      "options": [
        {
          "text": "0.475",
          "feedback": "That's zero point four seven five."
        },
        {
          "text": "47.5",
          "feedback": "That's forty-seven point five."
        },
        {
          "text": "4.75",
          "correct": true,
          "feedback": "Yes: four point seven five."
        },
        {
          "text": "4.57",
          "feedback": "That's four point five seven."
        }
      ],
      "say": "four point seven five"
    },
    {
      "id": "big-numbers.p-phone",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Listen. Which number do you hear?",
      "options": [
        {
          "text": "94100 00256",
          "feedback": "Listen for *double nine* at the start."
        },
        {
          "text": "99410 00256",
          "correct": true,
          "feedback": "Yes: double nine, four one oh, triple oh, two five six."
        },
        {
          "text": "99140 00256",
          "feedback": "Listen again: four one, not one four."
        },
        {
          "text": "99410 0256",
          "feedback": "There were three zeros: triple oh."
        }
      ],
      "say": "double nine, four one oh, triple oh, two five six"
    },
    {
      "id": "big-numbers.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "It costs five [hundreds] rupees.",
      "explanation": "*five hundred rupees*.",
      "form": "tap"
    },
    {
      "id": "big-numbers.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "The flat costs forty [lakhs] rupees.",
      "explanation": "*forty lakh rupees*.",
      "form": "tap"
    },
    {
      "id": "big-numbers.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the words to change for a colleague in Singapore.",
      "text": "We have [ten lakh] customers.",
      "explanation": "*one million* customers.",
      "form": "tap"
    },
    {
      "id": "big-numbers.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "The rate is seven point [twenty-five] per cent.",
      "explanation": "*seven point two five*.",
      "form": "tap"
    },
    {
      "id": "big-numbers.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the words to change for a colleague in London.",
      "text": "The project budget is [two crore] rupees.",
      "explanation": "*twenty million* rupees.",
      "form": "tap"
    },
    {
      "id": "big-numbers.p-tap-d2",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "Millions [of] people use UPI, about [five hundreds] million a month.",
      "explanation": "*five hundred million*: no -s after a number. (*millions of* is fine without a number.)",
      "form": "tap"
    },
    {
      "id": "big-numbers.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Same as one million or ten million?",
      "columns": [
        "one million",
        "ten million"
      ],
      "rows": [
        {
          "label": "ten lakh",
          "answer": [
            0
          ]
        },
        {
          "label": "one crore",
          "answer": [
            1
          ]
        },
        {
          "label": "1,000,000",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Ten lakh = a million; a crore = ten million.",
      "form": "table"
    },
    {
      "id": "big-numbers.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Correct or wrong?",
      "columns": [
        "Correct",
        "Wrong"
      ],
      "rows": [
        {
          "label": "five hundred people",
          "answer": [
            0
          ]
        },
        {
          "label": "five hundreds people",
          "answer": [
            1
          ]
        },
        {
          "label": "hundreds of people",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Plural only without a number.",
      "form": "table"
    },
    {
      "id": "big-numbers.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "How do you say it?",
      "columns": [
        "digit by digit",
        "as a whole number"
      ],
      "rows": [
        {
          "label": "a phone number",
          "answer": [
            0
          ]
        },
        {
          "label": "a price",
          "answer": [
            1
          ]
        },
        {
          "label": "an OTP code",
          "answer": [
            0
          ]
        },
        {
          "label": "a population",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Codes and phone numbers digit by digit.",
      "form": "table"
    },
    {
      "id": "big-numbers.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the sentence with the number in words: *There are 250 students.*",
      "fields": [
        {
          "answers": [
            "There are two hundred and fifty students.",
            "There are two hundred fifty students."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*two hundred and fifty*.",
      "form": "fix"
    },
    {
      "id": "big-numbers.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *It costs three lakhs rupees.*",
      "fields": [
        {
          "answers": [
            "It costs three lakh rupees."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No -s after a number.",
      "form": "fix"
    },
    {
      "id": "big-numbers.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Rewrite for a colleague abroad and type it: *We sold ten lakh units.*",
      "fields": [
        {
          "answers": [
            "We sold one million units.",
            "We sold a million units."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Ten lakh = one million.",
      "form": "fix"
    },
    {
      "id": "big-numbers.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the sentence with the number in words: *Growth was 3.25 per cent.*",
      "fields": [
        {
          "answers": [
            "Growth was three point two five per cent.",
            "Growth was three point two five percent."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Each digit after the point.",
      "form": "fix"
    },
    {
      "id": "big-numbers.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Rewrite for a colleague abroad and type it: *The budget is one crore rupees.*",
      "fields": [
        {
          "answers": [
            "The budget is ten million rupees."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "One crore = ten million.",
      "form": "fix"
    },
    {
      "id": "big-numbers.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type the sentence with the year in words: *She joined in 2008.*",
      "fields": [
        {
          "answers": [
            "She joined in two thousand and eight.",
            "She joined in two thousand eight."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*two thousand and eight*.",
      "form": "fix"
    },
    {
      "id": "big-numbers.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How many lakh make one million, and how much is one crore internationally? [2]",
      "modelAnswer": "Ten lakh make one million.\nOne crore is ten million.",
      "form": "short"
    },
    {
      "id": "big-numbers.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How do you say a phone number clearly? [2]",
      "modelAnswer": "Say each digit, in small groups, with pauses.\nUse double for two the same and oh or zero for 0.",
      "form": "short"
    },
    {
      "id": "big-numbers.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain two common mistakes in saying big numbers, with corrections. [3]",
      "modelAnswer": "Adding -s after a number, e.g. two lakhs rupees, should be two lakh rupees.\nReading decimals as whole numbers, e.g. point twenty-five, should be point two five.\nUsing lakh and crore with people abroad; say thousand and million instead.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

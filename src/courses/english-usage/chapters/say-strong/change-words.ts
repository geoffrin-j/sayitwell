import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 24 (Say it better: precise words). Size, amount, speed and change: better than big, small, a lot, changed.

export const changeWords: Topic = {
  id: "change-words",
  ...usageLesson("change-words", {
    title: "Size, amount and change: better than “big” and “changed”",
    summary: "Precise words for size (large, huge, enormous, vast; tiny, minor, slight, modest), amount (plenty of, a great deal of, numerous, considerable) and change (rose, grew, doubled, soared; fell, declined, halved, plunged; remained stable, fluctuated, improved), with how fast or how much (rose sharply, a slight drop, a steady increase); and slips like a vast pizza, sales were decreased and the price raised.",
    notes: [
      {
        heading: "Size",
        text: "- **large**: neutral, for sizes, clothes and formal writing (*a large room*, *size L = large*)\n- **huge**, **enormous**, **massive**: very big\n- **vast**: very big areas: land, sea, desert (*a vast forest*)\n- **tiny**: very small\n- **minor**: small and not serious: problems, injuries (*a minor accident*)\n- **slight**: small changes and differences (*a slight delay*)\n- **modest**: not big, often in a good way: salary, house",
        ladders: [{ name: "Size", key: "small → big", steps: ["tiny", "small", "medium-sized", "large", "huge", "enormous"] }],
      },
      {
        heading: "Amount",
        text: "- **plenty of**: more than enough (*We have plenty of time*)\n- **a great deal of** + uncountable, formal (*a great deal of effort*)\n- **numerous** / **countless** + plural (*numerous complaints*)\n- **a considerable** / **substantial amount of**: large, in reports (*a considerable amount of money*)\n*A big amount of* sounds odd: say **a large amount of**. (More on much, many and few in Unit 4.)",
      },
      {
        heading: "Change",
        text: "- Up: **increased**, **rose**, **grew**, **doubled**, **soared** (very fast)\n- Down: **decreased**, **fell**, **dropped**, **declined**, **halved**, **plunged** (very fast)\n- No change: **remained stable**, **levelled off**\n- Up and down: **fluctuated**\n- Better / worse: **improved**, **worsened**\n- Completely different: **transformed**\nAdd how much or how fast: **rose sharply**, **fell slightly**, **grew steadily**; or as nouns: **a sharp rise**, **a slight drop**, **a steady increase**.",
        ladders: [{ name: "How much it went up", key: "a little → a lot", steps: ["rose slightly", "rose gradually", "rose steadily", "rose sharply", "soared"] }],
      },
      {
        heading: "Make the word fit",
        tone: "tip",
        text: "- **Huge** in speech, **substantial** or **considerable** in reports.\n- **Vast** is for land and sea, not a pizza: **a huge pizza**.\n- **Rise** has no object: *Prices rose.* **Raise** needs one: *The shop raised its prices.* (see Unit 5)\n- Numbers: **from** 20% **to** 35%; **by** 15 percentage points; **at** its highest.",
      },
      {
        heading: "Does this sound natural?",
        tone: "example",
        text: "- *Sales rose sharply in March.* Natural.\n- *There was a slight delay at the airport.* Natural.\n- *They ordered a vast pizza.* Odd: **a huge pizza**.\n- *The number of users soared from 100 to 102.* Odd: that's **a slight rise**.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Sales were decreased last year* → **Sales decreased last year.** / **Sales fell.** (no *were*)\n- *The price of onions raised* → **The price of onions rose.**\n- *Prices are increasing very high* → **Prices are rising sharply.**\n- *a big amount of money* → **a large amount of money**",
      },
    ],
    sheet: {
      definitions: [
        { term: "vast / minor / slight", meaning: "Very big areas / small, not serious / small changes." },
        { term: "considerable", meaning: "Large: a considerable amount (reports)." },
        { term: "soared / plunged", meaning: "Went up / down very fast." },
        { term: "fluctuated", meaning: "Went up and down." },
      ],
      points: ["rose sharply, fell slightly, a steady increase.", "Prices rise; you raise prices.", "Sales decreased (no were)."],
      mistakes: ["a vast pizza", "sales were decreased", "the price raised", "a big amount of"],
      tip: "Say which way, and how much: fell slightly, rose sharply.",
    },
    choose: [
      { name: "rise", question: "Petrol cost ₹100 last month and ₹130 now. Best sentence?", right: ["The price of petrol rose sharply.", "Yes: a big rise."], wrong: [["The price of petrol rose slightly.", "30% isn't slight."], ["The price of petrol raised sharply.", "*Rise* (no object): *rose*."], ["The price of petrol was increased high.", "Not natural."]] },
      { name: "minor", question: "A scratch on the car, nobody hurt. It was a ___ accident.", right: ["minor", "Yes: small, not serious."], wrong: [["vast", "*Vast* is for big areas."], ["modest", "*Modest* is for salaries and houses."], ["enormous", "The opposite."]] },
      { name: "decreased", question: "Which is correct?", right: ["Sales decreased last quarter.", "Yes."], wrong: [["Sales were decreased last quarter.", "No *were*: sales decreased."], ["Sales decreasing last quarter.", "Needs a full verb."], ["Sales were decreasing high last quarter.", "Not natural."]] },
    ],
    speak: {
      prompt: "Listen, then say each line. These are useful for describing a chart in a talk.",
      lines: ["Sales rose sharply in March.", "Prices fell slightly last year.", "The number of users doubled.", "There was a steady increase.", "The figures fluctuated all year."],
    },
    message: {
      prompt: "A short report on a shop's sales. Tap every sentence with a **mistake** or a word that **doesn't fit**. There are 4.",
      segments: [
        ok("Here is a summary of sales from January to June.", "Correct.", true),
        err(1, "In January, sales were decreased by 5%.", "**sales decreased by 5%** / **fell by 5%**."),
        ok("In February they remained stable.", "Correct."),
        err(2, "In March the price of rice raised, so customers bought less.", "**the price of rice rose**."),
        err(3, "From April to June sales increased very high, from ₹2 lakh to ₹5 lakh.", "**sales rose sharply** / **soared**."),
        err(4, "We now have a vast amount of stock in the small storeroom.", "*Vast* is for areas: **a large amount of stock**."),
        ok("We need a slightly bigger storeroom.", "Correct.", true),
      ],
      ideas: ["were decreased → decreased / fell", "price raised → price rose", "increased very high → rose sharply / soared", "vast amount → large amount"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *The number of students were decreased.*", answers: ["The number of students decreased.", "The number of students fell.", "The number of students dropped."], why: "*decreased* (no *were*)." },
      { name: "fix2", question: "Correct the sentence and type it: *Bus fares raised last month.*", answers: ["Bus fares rose last month.", "Bus fares went up last month.", "Bus fares increased last month."], why: "*rise* has no object: *rose*." },
    ],
    teach: {
      prompt: "Teach it: how do you describe size and change precisely?",
      model: "For size, use large in neutral writing, huge or enormous for very big, vast only for big areas, tiny for very small, minor for small problems and slight for small changes. For amounts, say plenty of, a great deal of, numerous, or a considerable amount of in reports, not a big amount of. For change, say which way and how much: rose sharply, fell slightly, remained stable, fluctuated, soared, plunged. Prices rise, but you raise prices, and sales decreased, not were decreased.",
    },
    exam: {
      sort: { question: "Up, down or no change?", columns: ["up", "down", "no change"], rows: [["soared", 0], ["declined", 1], ["remained stable", 2], ["doubled", 0]], why: "Soared and doubled go up; declined goes down." },
      tap: { question: "Tap the wrong word.", text: "Vegetable prices [raised] again this week.", why: "*rose*." },
      fix: { question: "Correct the sentence and type it: *We have a big amount of work.*", answers: ["We have a large amount of work.", "We have a lot of work.", "We have plenty of work.", "We have a great deal of work.", "We have a huge amount of work."], why: "*a large amount of*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "change-words.p-rose",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Prices raised last year.",
          "feedback": "*Raise* needs an object."
        },
        {
          "text": "Prices were risen last year.",
          "feedback": "Not correct."
        },
        {
          "text": "Prices rised last year.",
          "feedback": "The past is *rose*."
        },
        {
          "text": "Prices rose last year.",
          "correct": true,
          "feedback": "Yes: *rise* has no object."
        }
      ]
    },
    {
      "id": "change-words.p-vast",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which uses *vast* well?",
      "options": [
        {
          "text": "I ate a vast dosa.",
          "feedback": "Say *huge*."
        },
        {
          "text": "The Thar is a vast desert.",
          "correct": true,
          "feedback": "Yes: a big area."
        },
        {
          "text": "She has a vast smile.",
          "feedback": "Say *big* / *wide*."
        },
        {
          "text": "There's a vast scratch on my phone.",
          "feedback": "Say *big* / *deep*."
        }
      ]
    },
    {
      "id": "change-words.p-slight",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The train was five minutes late. There was a ___ delay.",
      "options": [
        {
          "text": "slight",
          "correct": true,
          "feedback": "Yes: small."
        },
        {
          "text": "vast",
          "feedback": "For areas."
        },
        {
          "text": "considerable",
          "feedback": "That's large."
        },
        {
          "text": "massive",
          "feedback": "Too big for five minutes."
        }
      ]
    },
    {
      "id": "change-words.p-decreased",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "The number of accidents was decreased.",
          "feedback": "No *was*."
        },
        {
          "text": "The number of accidents were decreased.",
          "feedback": "No *were*."
        },
        {
          "text": "The number of accidents decreased.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The number of accidents decreasing.",
          "feedback": "Needs a full verb."
        }
      ]
    },
    {
      "id": "change-words.p-sharp",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Rent went from ₹10,000 to ₹18,000 in one year. Best description?",
      "options": [
        {
          "text": "remained stable",
          "feedback": "It changed."
        },
        {
          "text": "a sharp rise",
          "correct": true,
          "feedback": "Yes: big and fast."
        },
        {
          "text": "a slight rise",
          "feedback": "80% isn't slight."
        },
        {
          "text": "a steady fall",
          "feedback": "It went up."
        }
      ]
    },
    {
      "id": "change-words.p-amount",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which sounds natural in a report?",
      "options": [
        {
          "text": "The project needs a vast money.",
          "feedback": "Not natural."
        },
        {
          "text": "The project needs a considerable amount of money.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The project needs a big amount of money.",
          "feedback": "Say *a large amount of*."
        },
        {
          "text": "The project needs numerous money.",
          "feedback": "*Numerous* + plural nouns."
        }
      ]
    },
    {
      "id": "change-words.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "The cost of milk [raised] in June.",
      "explanation": "*rose*.",
      "form": "tap"
    },
    {
      "id": "change-words.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the extra word.",
      "text": "Our profits [were] decreased last year.",
      "explanation": "*Our profits decreased*.",
      "form": "tap"
    },
    {
      "id": "change-words.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that doesn't fit.",
      "text": "We ordered a [vast] cake for the party.",
      "explanation": "*huge* / *large*.",
      "form": "tap"
    },
    {
      "id": "change-words.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that doesn't fit: it was a small change.",
      "text": "Temperatures [soared] from 30° to 31°.",
      "explanation": "*rose slightly*.",
      "form": "tap"
    },
    {
      "id": "change-words.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that sounds odd in a report.",
      "text": "The repairs cost a [big] amount of money.",
      "explanation": "*a large / considerable amount*.",
      "form": "tap"
    },
    {
      "id": "change-words.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that doesn't fit: no injuries.",
      "text": "It was a [major] accident; nobody was hurt and the car has a scratch.",
      "explanation": "*minor*.",
      "form": "tap"
    },
    {
      "id": "change-words.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Up or down?",
      "columns": [
        "up",
        "down"
      ],
      "rows": [
        {
          "label": "rose",
          "answer": [
            0
          ]
        },
        {
          "label": "fell",
          "answer": [
            1
          ]
        },
        {
          "label": "doubled",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Rose and doubled go up.",
      "form": "table"
    },
    {
      "id": "change-words.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Big or small?",
      "columns": [
        "big",
        "small"
      ],
      "rows": [
        {
          "label": "enormous",
          "answer": [
            0
          ]
        },
        {
          "label": "minor",
          "answer": [
            1
          ]
        },
        {
          "label": "substantial",
          "answer": [
            0
          ]
        },
        {
          "label": "slight",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Substantial is large; minor and slight are small.",
      "form": "table"
    },
    {
      "id": "change-words.p-sort-d",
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
          "label": "Sales fell sharply.",
          "answer": [
            0
          ]
        },
        {
          "label": "Sales were fell sharply.",
          "answer": [
            1
          ]
        },
        {
          "label": "The company raised prices.",
          "answer": [
            0
          ]
        },
        {
          "label": "Prices raised.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Fell (no were); prices rose, the company raised them.",
      "form": "table"
    },
    {
      "id": "change-words.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *The price of tomatoes raised.*",
      "fields": [
        {
          "answers": [
            "The price of tomatoes rose.",
            "The price of tomatoes went up.",
            "The price of tomatoes increased."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*rose*.",
      "form": "fix"
    },
    {
      "id": "change-words.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *Sales were increased in May.*",
      "fields": [
        {
          "answers": [
            "Sales increased in May.",
            "Sales rose in May.",
            "Sales went up in May."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No *were*.",
      "form": "fix"
    },
    {
      "id": "change-words.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *We need a big amount of time.*",
      "fields": [
        {
          "answers": [
            "We need a large amount of time.",
            "We need a lot of time.",
            "We need plenty of time.",
            "We need a great deal of time.",
            "We need a considerable amount of time."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*a large amount of*.",
      "form": "fix"
    },
    {
      "id": "change-words.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *They live in a vast flat.*",
      "fields": [
        {
          "answers": [
            "They live in a huge flat.",
            "They live in an enormous flat.",
            "They live in a large flat.",
            "They live in a very big flat.",
            "They live in a spacious flat."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Vast* is for land and sea.",
      "form": "fix"
    },
    {
      "id": "change-words.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Describe the change and type the sentence: *Visitors went from 200 to 400.* (use one verb)",
      "fields": [
        {
          "answers": [
            "Visitors doubled.",
            "The number of visitors doubled.",
            "Visitors doubled from 200 to 400.",
            "The number of visitors doubled from 200 to 400."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*doubled*.",
      "form": "fix"
    },
    {
      "id": "change-words.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *Prices are increasing very high.*",
      "fields": [
        {
          "answers": [
            "Prices are rising sharply.",
            "Prices are increasing sharply.",
            "Prices are rising fast.",
            "Prices are rising quickly.",
            "Prices are soaring."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*rising sharply* / *soaring*.",
      "form": "fix"
    },
    {
      "id": "change-words.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is the difference between *rise* and *raise*? Give an example of each. [2]",
      "modelAnswer": "Rise has no object: Prices rose.\nRaise needs an object: The shop raised its prices.",
      "form": "short"
    },
    {
      "id": "change-words.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "When do you use *vast*, and when *huge*? [2]",
      "modelAnswer": "Vast is for very big areas like land, sea or desert.\nHuge is for very big things in general, like a huge pizza.",
      "form": "short"
    },
    {
      "id": "change-words.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Describe this change in two different ways: *Sales went from ₹5 lakh to ₹4 lakh.* [3]",
      "modelAnswer": "Sales fell (or dropped, declined) from ₹5 lakh to ₹4 lakh.\nThere was a drop of ₹1 lakh, or a 20% fall.\nUse a verb (fell) or a noun (a fall, a drop).",
      "form": "short"
    },
  ],
  // practice-bank:end
};

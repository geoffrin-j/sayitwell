import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 21 (Linking and structure). Cause and result: due to, therefore, as a result.

export const resultLinks: Topic = {
  id: "result-links",
  ...usageLesson("result-links", {
    title: "Due to, therefore, as a result: cause and result",
    summary: "Linking causes and results the way reports and arguments do: because of / due to + a noun, since and as for a known reason, therefore / as a result / consequently between two sentences, and leads to / results in for effects; one linker at a time; and slips like as a result of it rained, so therefore, the reason was due to and Hence proved.",
    notes: [
      {
        heading: "Cause → result",
        text: "In reports, talks and arguments you often need to show what caused what:\n- **Because of / Due to** the strike, buses were cancelled. (+ a noun)\n- **Since / As** the shop was closed, we went home. (+ a sentence; a reason the listener already knows)\n- The strike **led to** long queues. / Heavy rain **resulted in** flooding.",
      },
      {
        heading: "Result words between sentences",
        text: "**Therefore**, **as a result** and **consequently** start a new sentence (or follow a semicolon), with a comma after:\n- Fuel prices rose. **As a result**, bus fares went up.\n- Sales fell for three months. **Therefore**, we need a new plan.\n- (more formal) The road was blocked; **consequently**, the delivery was late.\nIn everyday speech, **so** is enough: *Fuel prices rose, so fares went up.*",
      },
      {
        heading: "One linker at a time",
        tone: "tip",
        text: "- *so therefore* ✗ → **so** or **therefore**\n- *The reason was due to the rain* ✗ → **The reason was the rain.** / **It was due to the rain.**\n- *Hence proved* is a school-exam phrase: in real writing, say **This shows that…**",
      },
      {
        heading: "In an argument",
        tone: "example",
        text: "Many young people now work in cities. **As a result**, villages are getting older. **Since** fewer young people farm, food prices may rise. **Therefore**, we need better farm jobs.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *As a result of it rained, the match was cancelled.* → **It rained. As a result, the match was cancelled.** / **As a result of the rain, …**\n- *Prices rose, so therefore we spent less.* → **Prices rose, so we spent less.**\n- *The reason for the delay was due to traffic.* → **The delay was due to traffic.** / **The reason for the delay was the traffic.**\n- *Due to I was ill, I stayed home.* → **Because I was ill, …** / **Due to illness, …**",
      },
    ],
    sheet: {
      definitions: [
        { term: "because of / due to", meaning: "+ a noun: due to the strike." },
        { term: "since / as", meaning: "+ a sentence: a known reason." },
        { term: "Therefore, / As a result,", meaning: "Start a new sentence; comma after." },
        { term: "lead to / result in", meaning: "Cause something: led to queues." },
      ],
      points: ["Noun after due to; sentence after since.", "One linker at a time.", "so in speech; therefore in writing."],
      mistakes: ["as a result of it rained", "so therefore", "the reason was due to", "due to I was ill"],
      tip: "Describe one change in your town: what caused it, and what resulted.",
    },
    choose: [
      { name: "due", question: "Which is correct?", right: ["The train was late due to fog.", "Yes: *due to* + a noun."], wrong: [["The train was late due to it was foggy.", "*due to* + a noun; or *because it was foggy*."], ["The train was late due to of fog.", "No *of*."], ["The train was late so therefore fog.", "Not correct."]] },
      { name: "result", question: "Which is punctuated correctly?", right: ["Prices rose. As a result, sales fell.", "Yes."], wrong: [["Prices rose, as a result sales fell.", "Comma splice."], ["Prices rose as a result, sales fell.", "Not correct."], ["Prices rose. As a result sales, fell.", "Comma in the wrong place."]] },
      { name: "lead", question: "Which is correct?", right: ["The new road led to more traffic.", "Yes."], wrong: [["The new road led more traffic.", "*led to*."], ["The new road resulted more traffic.", "*resulted in*."], ["The new road leading to more traffic so therefore.", "Not correct."]] },
    ],
    speak: {
      prompt: "Listen, then say each line. These help you explain causes in a talk or report.",
      lines: ["Due to the strike, buses were cancelled.", "Fuel prices rose. As a result, fares went up.", "Since the shop was closed, we went home.", "Heavy rain led to flooding.", "Therefore, we need a new plan."],
    },
    orders: [
      { name: "ord1", question: "Put the words in order.", answers: ["The flight was cancelled due to fog."], why: "*due to* + a noun." },
      { name: "ord2", question: "Put the words in order.", answers: ["Heavy rain led to flooding."], why: "*lead to* = cause." },
    ],
    message: {
      prompt: "A short report on a canteen. Tap every sentence with a **mistake**. There are 4.",
      segments: [
        ok("Canteen sales fell by 20% in October.", "Correct.", true),
        err(1, "The reason was due to the new food court nearby.", "**The reason was the new food court nearby.** / **This was due to…**"),
        err(2, "As a result of prices went up, students ate outside.", "**As prices went up, …** / **As a result of higher prices, …**"),
        err(3, "Sales fell, so therefore the canteen lost money.", "**Sales fell, so the canteen lost money.**"),
        err(4, "Due to the menu is old, students are bored.", "**Because the menu is old, …** / **Due to the old menu, …**"),
        ok("We recommend a new menu and lower prices.", "Correct.", true),
      ],
      ideas: ["the reason was due to → the reason was", "As a result of prices went up → As prices went up", "so therefore → so", "Due to the menu is old → Because the menu is old"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *It rained, so therefore we stayed in.*", answers: ["It rained, so we stayed in.", "It rained. Therefore, we stayed in.", "It rained; therefore, we stayed in."], why: "One linker." },
      { name: "fix2", question: "Correct the sentence and type it: *Due to I missed the bus, I was late.*", answers: ["Because I missed the bus, I was late.", "As I missed the bus, I was late.", "Since I missed the bus, I was late.", "I was late because I missed the bus."], why: "*due to* + a noun; *because* + a sentence." },
    ],
    teach: {
      prompt: "Teach it: how do you link causes and results in a report or argument?",
      model: "Because of and due to are followed by a noun: due to the strike. Since and as are followed by a sentence, often a reason the listener knows. Lead to and result in say what something caused. Therefore, as a result and consequently start a new sentence or follow a semicolon, with a comma after. In speech, so is enough. Use one linker at a time: not so therefore, and not the reason was due to.",
    },
    exam: {
      sort: { question: "Followed by a noun or a sentence?", columns: ["noun", "sentence"], rows: [["due to ___", 0], ["since ___", 1], ["because of ___", 0], ["as ___", 1]], why: "due to / because of + noun; since / as + sentence." },
      tap: { question: "Tap the extra word.", text: "Fares went up, so [therefore] fewer people travelled.", why: "One linker." },
      fix: { question: "Rewrite with *As a result* and type it: *The bridge closed, so traffic increased.*", answers: ["The bridge closed. As a result, traffic increased.", "The bridge closed; as a result, traffic increased."], why: "*. As a result,*" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "result-links.p-dueto",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*The match was stopped ___ bad light.*",
      "options": [
        {
          "text": "due to",
          "correct": true,
          "feedback": "Yes: + a noun."
        },
        {
          "text": "therefore",
          "feedback": "Starts a new sentence."
        },
        {
          "text": "so therefore",
          "feedback": "Not both."
        },
        {
          "text": "since",
          "feedback": "+ a sentence."
        }
      ]
    },
    {
      "id": "result-links.p-since",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*___ the shop was closed, we went home.*",
      "options": [
        {
          "text": "Since",
          "correct": true,
          "feedback": "Yes: + a sentence."
        },
        {
          "text": "Due to",
          "feedback": "+ a noun."
        },
        {
          "text": "As a result of",
          "feedback": "+ a noun."
        },
        {
          "text": "Because of",
          "feedback": "+ a noun."
        }
      ]
    },
    {
      "id": "result-links.p-asresult",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is punctuated correctly?",
      "options": [
        {
          "text": "Prices rose. As a result sales, fell.",
          "feedback": "Comma in the wrong place."
        },
        {
          "text": "Prices rose. As a result, sales fell.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Prices rose as a result, sales fell.",
          "feedback": "Not correct."
        },
        {
          "text": "Prices rose, as a result sales fell.",
          "feedback": "Comma splice."
        }
      ]
    },
    {
      "id": "result-links.p-ledto",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "The heavy rain caused to flooding.",
          "feedback": "*caused flooding*."
        },
        {
          "text": "The heavy rain led to flooding.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The heavy rain resulted flooding.",
          "feedback": "*resulted in*."
        },
        {
          "text": "The heavy rain led flooding.",
          "feedback": "*led to*."
        }
      ]
    },
    {
      "id": "result-links.p-one",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "It was late, so therefore we took a taxi.",
          "feedback": "One linker."
        },
        {
          "text": "It was late, therefore so we took a taxi.",
          "feedback": "One linker."
        },
        {
          "text": "It was late, so we took a taxi.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It was late, hence therefore we took a taxi.",
          "feedback": "One linker."
        }
      ]
    },
    {
      "id": "result-links.p-reason",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "The delay was due to it was foggy.",
          "feedback": "*due to* + a noun."
        },
        {
          "text": "The delay was due to fog.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The reason for the delay was due to fog.",
          "feedback": "Repeats the reason idea."
        },
        {
          "text": "The delay was due to of fog.",
          "feedback": "No *of*."
        }
      ]
    },
    {
      "id": "result-links.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the extra word.",
      "text": "We were tired, so [therefore] we went home.",
      "explanation": "One linker.",
      "form": "tap"
    },
    {
      "id": "result-links.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong words.",
      "text": "[Due to] I was ill, I stayed in bed.",
      "explanation": "*Because*.",
      "form": "tap"
    },
    {
      "id": "result-links.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "The new road led [in] more traffic.",
      "explanation": "*led to*.",
      "form": "tap"
    },
    {
      "id": "result-links.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that needs a full stop before it.",
      "text": "Sales fell, [therefore] we cut costs.",
      "explanation": "*. Therefore,*",
      "form": "tap"
    },
    {
      "id": "result-links.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the extra words.",
      "text": "The reason for the strike was [due to] low pay.",
      "explanation": "*The reason for the strike was low pay.*",
      "form": "tap"
    },
    {
      "id": "result-links.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong words.",
      "text": "[As a result of] it rained, the event moved indoors.",
      "explanation": "*Because it rained…* / *As a result of the rain…*",
      "form": "tap"
    },
    {
      "id": "result-links.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Followed by a noun or a sentence?",
      "columns": [
        "noun",
        "sentence"
      ],
      "rows": [
        {
          "label": "due to ___",
          "answer": [
            0
          ]
        },
        {
          "label": "since ___",
          "answer": [
            1
          ]
        },
        {
          "label": "because of ___",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "due to / because of + noun.",
      "form": "table"
    },
    {
      "id": "result-links.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Correct or wrong?",
      "columns": [
        "Correct",
        "Wrong"
      ],
      "rows": [
        {
          "label": "Due to the strike, buses stopped.",
          "answer": [
            0
          ]
        },
        {
          "label": "Due to there was a strike, buses stopped.",
          "answer": [
            1
          ]
        },
        {
          "label": "Prices rose. Therefore, we spent less.",
          "answer": [
            0
          ]
        },
        {
          "label": "Prices rose, so therefore we spent less.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Noun after due to; one linker.",
      "form": "table"
    },
    {
      "id": "result-links.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Cause or result?",
      "columns": [
        "cause word",
        "result word"
      ],
      "rows": [
        {
          "label": "because of",
          "answer": [
            0
          ]
        },
        {
          "label": "therefore",
          "answer": [
            1
          ]
        },
        {
          "label": "due to",
          "answer": [
            0
          ]
        },
        {
          "label": "as a result",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "because of / due to point to the cause; therefore / as a result to the result.",
      "form": "table"
    },
    {
      "id": "result-links.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *It rained, so therefore the match stopped.*",
      "fields": [
        {
          "answers": [
            "It rained, so the match stopped.",
            "It rained. Therefore, the match stopped.",
            "It rained; therefore, the match stopped."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "One linker.",
      "form": "fix"
    },
    {
      "id": "result-links.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "The match was stopped due to rain."
      ],
      "explanation": "*due to* + a noun.",
      "form": "fix"
    },
    {
      "id": "result-links.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *Due to I was late, I missed the start.*",
      "fields": [
        {
          "answers": [
            "Because I was late, I missed the start.",
            "As I was late, I missed the start.",
            "Since I was late, I missed the start.",
            "I missed the start because I was late."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*because* + a sentence.",
      "form": "fix"
    },
    {
      "id": "result-links.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *Heavy rain resulted flooding.*",
      "fields": [
        {
          "answers": [
            "Heavy rain resulted in flooding.",
            "Heavy rain led to flooding.",
            "Heavy rain caused flooding."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*resulted in*.",
      "form": "fix"
    },
    {
      "id": "result-links.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "As a result, prices went up."
      ],
      "explanation": "*As a result,* starts the result.",
      "form": "fix"
    },
    {
      "id": "result-links.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Rewrite with *As a result* and type it: *The bridge closed, so traffic got worse.*",
      "fields": [
        {
          "answers": [
            "The bridge closed. As a result, traffic got worse.",
            "The bridge closed; as a result, traffic got worse."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*. As a result,*",
      "form": "fix"
    },
    {
      "id": "result-links.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is the difference between *due to* and *since*? [2]",
      "modelAnswer": "Due to is followed by a noun: due to the rain.\nSince is followed by a sentence: since it was raining.",
      "form": "short"
    },
    {
      "id": "result-links.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How do you punctuate *therefore* between two sentences? [2]",
      "modelAnswer": "Put a full stop or a semicolon before it and a comma after it.\nFor example: Sales fell. Therefore, we cut costs.",
      "form": "short"
    },
    {
      "id": "result-links.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Write three sentences about a change in your town: a cause and two results. [3]",
      "modelAnswer": "A cause: A new metro line opened last year.\nA result: As a result, fewer people drive to work.\nAnother result: This has led to cleaner air in the city centre.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

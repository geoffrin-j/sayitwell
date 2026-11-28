import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, notes then a workshop (docs/english.md). Question word order: direct and indirect questions.

export const questionOrder: Topic = {
  id: "question-order",
  ...usageLesson("question-order", {
    title: "Where you are going? Question word order",
    summary: "Putting words in the right order in questions: the helping verb before the subject in direct questions (Where are you going?), do/does/did when there's no helping verb (What do you want?), and normal order in polite indirect questions (Can you tell me where the bank is?).",
    notes: [
      {
        heading: "Direct questions: swap subject and verb",
        text: "Many Indian languages keep statement order in questions, so English questions often come out as *Where you are going?* In English, the **helping verb comes before the subject**:\n- You **are** going. → Where **are you** going? ✓\n- He **is** late. → Why **is he** late? ✓\n- She **can** come. → **Can she** come? ✓",
      },
      {
        heading: "No helping verb? Add do / does / did",
        text: "- You want tea. → What **do you want**? ✓ (✗ *What you want?*)\n- He lives here. → Where **does he live**? ✓ (✗ *Where he lives?*)\n- They called. → When **did they call**? ✓ (and the main verb goes back to its base form)",
      },
      {
        heading: "Indirect questions: normal order",
        text: "Polite questions often start with *Can you tell me…, Do you know…, I'd like to know…, I wonder…* After these, use **statement order**, with no *do/does/did*:\n- Where **is the bank**? → Can you tell me where **the bank is**? ✓ (✗ *where is the bank*)\n- What time **does it open**? → Do you know what time **it opens**? ✓\n- What **is his name**? → I don't know what **his name is**. ✓",
      },
      {
        heading: "Direct or indirect?",
        tone: "example",
        text: "Direct: *Where **is** the station?*\nIndirect: *Excuse me, could you tell me where **the station is**?*\nDirect: *When **does** the meeting **start**?*\nIndirect: *Do you know when **the meeting starts**?*",
      },
      { heading: "Common mistakes", tone: "mistake", text: "- *Where you are going?* → **Where are you going?**\n- *What you want?* → **What do you want?**\n- *Why he didn't come?* → **Why didn't he come?**\n- *Can you tell me where is the office?* → **where the office is**" },
    ],
    sheet: {
      definitions: [
        { term: "Direct question", meaning: "Helping verb before subject: Where are you going? What do you want?" },
        { term: "Indirect question", meaning: "After Can you tell me / Do you know: statement order, no do: where the bank is." },
      ],
      points: ["No helping verb? Add do / does / did.", "Indirect questions are more polite: useful at work."],
      mistakes: ["Where you are going?", "What you want?", "tell me where is the office"],
      tip: "Direct: swap. Indirect: don't swap.",
    },
    choose: [
      { name: "direct", question: "Which question is correct?", right: ["Where are you staying?", "Yes. Helping verb before the subject."], wrong: [["Where you are staying?", "Swap: *are you*."], ["Where you staying?", "Missing *are*."], ["Where staying you are?", "Wrong order."]] },
      { name: "indirect", question: "Which polite question is correct?", right: ["Could you tell me what time the train leaves?", "Yes. Statement order after *Could you tell me*."], wrong: [["Could you tell me what time does the train leave?", "No *does* in an indirect question."], ["Could you tell me what time the train does leave?", "No *does*."], ["Could you tell me what time leaves the train?", "Statement order: *the train leaves*."]] },
    ],
    message: {
      prompt: "Messages to a hotel reception. Tap every sentence with a **question order** mistake. There are 4.",
      segments: [
        err(1, "Hello, what time breakfast is served?", "Mistake: **What time is breakfast served?**", true),
        ok("Could you tell me where the gym is?", "Correct: indirect question, statement order."),
        err(2, "How I can connect to the Wi-Fi?", "Mistake: **How can I connect** to the Wi-Fi?"),
        err(3, "Do you know when does the airport bus leave?", "Mistake: indirect: **when the airport bus leaves**.", true),
        err(4, "Why my room key is not working?", "Mistake: **Why isn't my room key working?**"),
        ok("Thank you, I'll come down to reception.", "Correct."),
      ],
      ideas: ["what time breakfast is served → is breakfast served", "How I can → How can I", "when does the bus leave → when the bus leaves", "Why my key is not working → Why isn't my key working"],
    },
    fixes: [
      { name: "fix1", question: "Correct the question and type it: *What you are doing this weekend?*", answers: ["What are you doing this weekend?"], why: "*are you*." },
      { name: "fix2", question: "Correct the question and type it: *Can you tell me where is the post office?*", answers: ["Can you tell me where the post office is?"], why: "Indirect: statement order." },
    ],
    teach: {
      prompt: "Teach it: how do you get the word order right in questions?",
      model: "In a direct question, put the helping verb before the subject: 'Where are you going?'. If there is no helping verb, add do, does or did and use the base verb: 'What do you want?', 'Where does he live?'. In polite indirect questions, after 'Can you tell me' or 'Do you know', use normal statement order with no do: 'Can you tell me where the bank is?'.",
    },
    exam: {
      sort: { question: "Correct or not?", columns: ["Correct", "Wrong"], rows: [["When does the shop open?", 0], ["Where you live?", 1], ["Do you know where she works?", 0], ["Tell me what is your name.", 1]], why: "Direct: swap; indirect: don't." },
      tap: { question: "Tap the two words in the wrong order.", text: "Why [he] [is] angry with me?", why: "*Why is he angry?*" },
      fix: { question: "Correct the question and type it: *Where your office is?*", answers: ["Where is your office?"], why: "*is your office*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "question-order.p-direct",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Where going are you?",
          "feedback": "Wrong order."
        },
        {
          "text": "Where you going?",
          "feedback": "Missing *are*."
        },
        {
          "text": "Where are you going?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Where you are going?",
          "feedback": "Swap: *are you*."
        }
      ]
    },
    {
      "id": "question-order.p-do",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "What you want?",
          "feedback": "Add *do*."
        },
        {
          "text": "What want you?",
          "feedback": "Wrong."
        },
        {
          "text": "What do you want?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "What you are wanting?",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "question-order.p-does",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Where does she works?",
          "feedback": "Base verb after *does*."
        },
        {
          "text": "Where does she work?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Where she works?",
          "feedback": "Add *does*."
        },
        {
          "text": "Where she does work?",
          "feedback": "Order."
        }
      ]
    },
    {
      "id": "question-order.p-did",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Why didn't he came?",
          "feedback": "Base verb after *didn't*."
        },
        {
          "text": "Why he not came?",
          "feedback": "Wrong."
        },
        {
          "text": "Why he didn't come?",
          "feedback": "Swap."
        },
        {
          "text": "Why didn't he come?",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "question-order.p-indirect",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Can you tell me where is the station?",
          "feedback": "Indirect: statement order."
        },
        {
          "text": "Can you tell me where does the station is?",
          "feedback": "Wrong."
        },
        {
          "text": "Can you tell me where the station is?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Can you tell me the station where is?",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "question-order.p-know",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Do you know what time it starts?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Do you know what time does it start?",
          "feedback": "No *does* in indirect questions."
        },
        {
          "text": "Do you know what time it does start?",
          "feedback": "No *does*."
        },
        {
          "text": "Do you know what time starts it?",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "question-order.p-tap-e1",
      "kind": "tap",
      "marks": 2,
      "level": "easy",
      "question": "Tap the two words in the wrong order.",
      "text": "What [you] [are] doing?",
      "explanation": "*are you*.",
      "form": "tap"
    },
    {
      "id": "question-order.p-tap-e2",
      "kind": "tap",
      "marks": 2,
      "level": "easy",
      "question": "Tap the two words in the wrong order.",
      "text": "Why [she] [is] crying?",
      "explanation": "*is she*.",
      "form": "tap"
    },
    {
      "id": "question-order.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the extra word.",
      "text": "Can you tell me where [does] he live?",
      "explanation": "*where he lives*.",
      "form": "tap"
    },
    {
      "id": "question-order.p-tap-a2",
      "kind": "tap",
      "marks": 2,
      "level": "average",
      "question": "Tap the two words in the wrong order.",
      "text": "How [I] [can] help you?",
      "explanation": "*can I*.",
      "form": "tap"
    },
    {
      "id": "question-order.p-tap-d1",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two words in the wrong order.",
      "text": "Do you know where [is] [the] lift?",
      "explanation": "*where the lift is*.",
      "form": "tap"
    },
    {
      "id": "question-order.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the extra word.",
      "text": "I wonder why [did] she leave so early.",
      "explanation": "*why she left*.",
      "form": "tap"
    },
    {
      "id": "question-order.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Correct or not?",
      "columns": [
        "Correct",
        "Wrong"
      ],
      "rows": [
        {
          "label": "Where is the bank?",
          "answer": [
            0
          ]
        },
        {
          "label": "Where the bank is?",
          "answer": [
            1
          ]
        },
        {
          "label": "What is your name?",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Direct: verb before subject.",
      "form": "table"
    },
    {
      "id": "question-order.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Correct or not?",
      "columns": [
        "Correct",
        "Wrong"
      ],
      "rows": [
        {
          "label": "Can you tell me where the bank is?",
          "answer": [
            0
          ]
        },
        {
          "label": "Can you tell me where is the bank?",
          "answer": [
            1
          ]
        },
        {
          "label": "When does it close?",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Indirect: statement order.",
      "form": "table"
    },
    {
      "id": "question-order.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Direct or indirect question?",
      "columns": [
        "Direct",
        "Indirect"
      ],
      "rows": [
        {
          "label": "Where is the meeting?",
          "answer": [
            0
          ]
        },
        {
          "label": "Could you tell me where the meeting is?",
          "answer": [
            1
          ]
        },
        {
          "label": "When does it start?",
          "answer": [
            0
          ]
        },
        {
          "label": "I'd like to know when it starts.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Indirect: after Could you tell me / I'd like to know.",
      "form": "table"
    },
    {
      "id": "question-order.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the question and type it: *Where you live?*",
      "fields": [
        {
          "answers": [
            "Where do you live?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*do you live*.",
      "form": "fix"
    },
    {
      "id": "question-order.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the question and type it: *What time it is?*",
      "fields": [
        {
          "answers": [
            "What time is it?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*is it*.",
      "form": "fix"
    },
    {
      "id": "question-order.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the question and type it: *Why you are late?*",
      "fields": [
        {
          "answers": [
            "Why are you late?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*are you*.",
      "form": "fix"
    },
    {
      "id": "question-order.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the question and type it: *Can you tell me what is the price?*",
      "fields": [
        {
          "answers": [
            "Can you tell me what the price is?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Indirect.",
      "form": "fix"
    },
    {
      "id": "question-order.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the question and type it: *Do you know where does he work?*",
      "fields": [
        {
          "answers": [
            "Do you know where he works?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Indirect, no *does*.",
      "form": "fix"
    },
    {
      "id": "question-order.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the question and type it: *How much it costs?*",
      "fields": [
        {
          "answers": [
            "How much does it cost?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*does it cost*.",
      "form": "fix"
    },
    {
      "id": "question-order.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why is *Where you are going?* wrong? Correct it. [2]",
      "modelAnswer": "In English questions the helping verb comes before the subject.\nCorrect: Where are you going?",
      "form": "short"
    },
    {
      "id": "question-order.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What do you add when a question has no helping verb? Give an example. [2]",
      "modelAnswer": "Add do, does or did and use the base verb.\nFor example: What do you want?",
      "form": "short"
    },
    {
      "id": "question-order.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain the difference between *Where is the bank?* and *Can you tell me where the bank is?* [3]",
      "modelAnswer": "The first is a direct question, with the verb before the subject.\nThe second is an indirect question after Can you tell me.\nIndirect questions use statement order and are more polite.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

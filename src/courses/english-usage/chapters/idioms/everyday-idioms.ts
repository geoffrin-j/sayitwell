import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 22 (Phrases and idioms). Five easy everyday idioms, each with a plain alternative.

export const everydayIdioms: Topic = {
  id: "everyday-idioms",
  ...usageLesson("everyday-idioms", {
    title: "Everyday idioms: a piece of cake, under the weather",
    summary: "Five common, easy-to-picture idioms for casual talk, each with a plain way to say the same thing: a piece of cake (very easy), under the weather (a bit ill), once in a blue moon (very rarely), hit the books (study hard) and break the ice (start a friendly conversation); keeping the exact words; using one now and then, not in every sentence; and slips like a piece of a cake, under the climate and break the ices.",
    notes: [
      {
        heading: "What an idiom is",
        text: "An idiom is a phrase whose meaning isn't the meaning of its words. *It was a piece of cake* has nothing to do with cake: it means **it was very easy**. Idioms add colour in **casual** talk. You never *have* to use one: the plain words always work.",
      },
      {
        heading: "Five everyday idioms",
        text: "1. **a piece of cake** = very easy: *The test was a piece of cake.*\n2. **under the weather** = a bit ill: *I'm feeling under the weather today.*\n3. **once in a blue moon** = very rarely: *We eat out once in a blue moon.*\n4. **hit the books** = study hard: *Exams are next week, so I have to hit the books.*\n5. **break the ice** = start a friendly conversation with new people: *He told a joke to break the ice.*",
      },
      {
        heading: "Say it plainly instead",
        tone: "example",
        text: "The plain version is always right, and often better with people who are still learning English:\n- *a piece of cake* → **very easy**\n- *under the weather* → **not feeling well**\n- *once in a blue moon* → **very rarely**\n- *hit the books* → **study hard**\n- *break the ice* → **start the conversation**",
      },
      {
        heading: "Rules for idioms",
        tone: "tip",
        text: "- **Keep the exact words**: *a piece of a cake* ✗, *under the climate* ✗.\n- **One now and then**: an idiom in every sentence sounds forced, like *magnificent* for a sandwich.\n- **Casual only**: not in a leave application or a report.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *The exam was a piece of a cake.* → **The exam was a piece of cake.**\n- *I'm under the climate today.* → **I'm under the weather today.**\n- *We broke the ices at the party.* → **We broke the ice at the party.**\n- In a leave email: *I am under the weather, kindly grant leave.* → **I'm unwell and won't be able to come in today.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "a piece of cake", meaning: "Very easy." },
        { term: "under the weather", meaning: "A bit ill." },
        { term: "once in a blue moon", meaning: "Very rarely." },
        { term: "break the ice", meaning: "Start a friendly conversation." },
      ],
      points: ["Keep the exact words.", "One idiom now and then.", "Casual talk only; plain words always work."],
      mistakes: ["a piece of a cake", "under the climate", "broke the ices", "idioms in formal emails"],
      tip: "Use one idiom this week in a chat with a friend.",
    },
    choose: [
      { name: "cake", question: "*The driving test was a piece of cake.* means:", right: ["It was very easy.", "Yes."], wrong: [["There was cake at the test.", "Not literal."], ["It was very hard.", "Opposite."], ["It was short.", "Not quite."]] },
      { name: "weather", question: "Which is correct?", right: ["I'm feeling a bit under the weather.", "Yes: a bit ill."], wrong: [["I'm feeling a bit under the climate.", "Keep the words: *weather*."], ["I'm feeling a bit below the weather.", "Keep the words: *under*."], ["I'm feeling a bit under weathers.", "Keep the words."]] },
      { name: "formal", question: "Where does *under the weather* NOT fit?", right: ["A formal leave application to HR", "Yes: say *unwell*."], wrong: [["A chat with a friend", "Fine there."], ["A message to a close colleague", "Usually fine."], ["Talking to your family", "Fine there."]] },
    ],
    speak: {
      prompt: "Listen, then say each line. Then say the plain version of each.",
      lines: ["The test was a piece of cake.", "I'm feeling a bit under the weather.", "We eat out once in a blue moon.", "I have to hit the books this week.", "He told a joke to break the ice."],
    },
    orders: [
      { name: "ord1", question: "Put the words in order.", answers: ["The exam was a piece of cake."], why: "*a piece of cake* = very easy." },
      { name: "ord2", question: "Put the words in order.", answers: ["I'm feeling under the weather."], why: "*under the weather* = a bit ill." },
    ],
    message: {
      prompt: "Messages with idioms. Tap every message with a **wrong idiom** or an idiom in the **wrong place**. There are 4.",
      segments: [
        ok("Anu: How was the interview?", "Message.", true),
        err(1, "Ravi: A piece of a cake!", "**A piece of cake!**", true),
        ok("Anu: Great! Want to celebrate tonight?", "Message.", true),
        err(2, "Ravi: Sorry, I'm under the climate today.", "**under the weather**.", true),
        err(3, "Ravi (email to HR): Dear Madam, I am under the weather, so kindly grant me leave.", "Too casual for HR: **I'm unwell and won't be able to come in today.**", true),
        err(4, "Anu: Ok. We only go out once in a blue sky anyway!", "**once in a blue moon**.", true),
      ],
      ideas: ["a piece of a cake → a piece of cake", "under the climate → under the weather", "idiom in an HR email → plain words", "blue sky → blue moon"],
    },
    fixes: [
      { name: "fix1", question: "Correct the idiom and type it: *The quiz was a piece of a cake.*", answers: ["The quiz was a piece of cake."], why: "*a piece of cake*." },
      { name: "fix2", question: "Say it plainly and type it: *We go to the cinema once in a blue moon.*", answers: ["We go to the cinema very rarely.", "We very rarely go to the cinema.", "We hardly ever go to the cinema.", "We rarely go to the cinema."], why: "*very rarely*." },
    ],
    teach: {
      prompt: "Teach it: what are idioms, and how should you use them?",
      model: "An idiom is a phrase whose meaning isn't the meaning of its words: a piece of cake means very easy, under the weather means a bit ill, once in a blue moon means very rarely. Idioms add colour to casual talk, but you never have to use one, because the plain words always work. Keep the exact words (a piece of cake, not a piece of a cake), use one now and then, not in every sentence, and keep them out of formal emails and reports.",
    },
    exam: {
      sort: { question: "Which idiom?", columns: ["a piece of cake", "under the weather", "once in a blue moon"], rows: [["very easy", 0], ["a bit ill", 1], ["very rarely", 2]], why: "Idiom meanings." },
      tap: { question: "Tap the wrong word in the idiom.", text: "We had to break the [ices] at the meeting.", why: "*break the ice*." },
      fix: { question: "Say it plainly and type it: *I need to hit the books tonight.*", answers: ["I need to study hard tonight.", "I need to study tonight.", "I have to study hard tonight."], why: "*study hard*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "everyday-idioms.p-cake",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*a piece of cake* means:",
      "options": [
        {
          "text": "a small amount",
          "feedback": "No."
        },
        {
          "text": "very hard",
          "feedback": "Opposite."
        },
        {
          "text": "delicious",
          "feedback": "Not literal."
        },
        {
          "text": "very easy",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "everyday-idioms.p-weather",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*I'm under the weather.* means:",
      "options": [
        {
          "text": "I'm a bit ill.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's raining.",
          "feedback": "Not literal."
        },
        {
          "text": "I'm outside.",
          "feedback": "No."
        },
        {
          "text": "I'm cold.",
          "feedback": "Not quite."
        }
      ]
    },
    {
      "id": "everyday-idioms.p-moon",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*once in a blue moon* means:",
      "options": [
        {
          "text": "never",
          "feedback": "Not quite: *rarely*."
        },
        {
          "text": "at night",
          "feedback": "Not literal."
        },
        {
          "text": "every month",
          "feedback": "No."
        },
        {
          "text": "very rarely",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "everyday-idioms.p-books",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*I have to hit the books.* means:",
      "options": [
        {
          "text": "I have to study hard.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I have to tidy my books.",
          "feedback": "No."
        },
        {
          "text": "I'm angry with my books.",
          "feedback": "No."
        },
        {
          "text": "I have to buy books.",
          "feedback": "Not literal."
        }
      ]
    },
    {
      "id": "everyday-idioms.p-ice",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*break the ice* means:",
      "options": [
        {
          "text": "start a friendly conversation with new people",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "cool down",
          "feedback": "No."
        },
        {
          "text": "end a friendship",
          "feedback": "No."
        },
        {
          "text": "break something cold",
          "feedback": "Not literal."
        }
      ]
    },
    {
      "id": "everyday-idioms.p-where",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Where does an everyday idiom NOT fit?",
      "options": [
        {
          "text": "a WhatsApp message to your cousin",
          "feedback": "Fine."
        },
        {
          "text": "a chat with friends",
          "feedback": "Fine."
        },
        {
          "text": "a formal complaint letter",
          "correct": true,
          "feedback": "Yes: plain words there."
        },
        {
          "text": "talking to a classmate",
          "feedback": "Fine."
        }
      ]
    },
    {
      "id": "everyday-idioms.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the extra word.",
      "text": "The test was a piece of [a] cake.",
      "explanation": "*a piece of cake*.",
      "form": "tap"
    },
    {
      "id": "everyday-idioms.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "I'm feeling under the [climate].",
      "explanation": "*weather*.",
      "form": "tap"
    },
    {
      "id": "everyday-idioms.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "We go out once in a blue [sky].",
      "explanation": "*moon*.",
      "form": "tap"
    },
    {
      "id": "everyday-idioms.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "He told a joke to break the [ices].",
      "explanation": "*ice*.",
      "form": "tap"
    },
    {
      "id": "everyday-idioms.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the idiom that doesn't fit this email.",
      "text": "Dear Sir, I am [under the weather], so kindly grant me leave.",
      "explanation": "*unwell*.",
      "form": "tap"
    },
    {
      "id": "everyday-idioms.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "Exams are close; time to [hit] the book.",
      "explanation": "Keep the words: *hit the books*.",
      "form": "tap"
    },
    {
      "id": "everyday-idioms.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which idiom?",
      "columns": [
        "a piece of cake",
        "under the weather"
      ],
      "rows": [
        {
          "label": "very easy",
          "answer": [
            0
          ]
        },
        {
          "label": "a bit ill",
          "answer": [
            1
          ]
        },
        {
          "label": "simple, no problem",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Idiom meanings.",
      "form": "table"
    },
    {
      "id": "everyday-idioms.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which idiom?",
      "columns": [
        "once in a blue moon",
        "hit the books",
        "break the ice"
      ],
      "rows": [
        {
          "label": "very rarely",
          "answer": [
            0
          ]
        },
        {
          "label": "study hard",
          "answer": [
            1
          ]
        },
        {
          "label": "start the conversation",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Idiom meanings.",
      "form": "table"
    },
    {
      "id": "everyday-idioms.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Idiom fits or plain words better?",
      "columns": [
        "idiom fits",
        "plain words better"
      ],
      "rows": [
        {
          "label": "chat with a friend",
          "answer": [
            0
          ]
        },
        {
          "label": "leave application",
          "answer": [
            1
          ]
        },
        {
          "label": "message to your brother",
          "answer": [
            0
          ]
        },
        {
          "label": "report for your manager",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Idioms are casual.",
      "form": "table"
    },
    {
      "id": "everyday-idioms.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the idiom and type it: *The exam was a piece of a cake.*",
      "fields": [
        {
          "answers": [
            "The exam was a piece of cake."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*a piece of cake*.",
      "form": "fix"
    },
    {
      "id": "everyday-idioms.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "It was a piece of cake."
      ],
      "explanation": "*a piece of cake* = very easy.",
      "form": "fix"
    },
    {
      "id": "everyday-idioms.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Say it plainly and type it: *I'm under the weather today.*",
      "fields": [
        {
          "answers": [
            "I'm not feeling well today.",
            "I'm unwell today.",
            "I'm a bit ill today.",
            "I'm feeling a bit ill today.",
            "I am not feeling well today."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*not feeling well*.",
      "form": "fix"
    },
    {
      "id": "everyday-idioms.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the idiom and type it: *We broke the ices at the party.*",
      "fields": [
        {
          "answers": [
            "We broke the ice at the party."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*break the ice*.",
      "form": "fix"
    },
    {
      "id": "everyday-idioms.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "We meet once in a blue moon."
      ],
      "explanation": "*once in a blue moon* = very rarely.",
      "form": "fix"
    },
    {
      "id": "everyday-idioms.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Say it plainly and type it: *We eat out once in a blue moon.*",
      "fields": [
        {
          "answers": [
            "We eat out very rarely.",
            "We very rarely eat out.",
            "We rarely eat out.",
            "We hardly ever eat out."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*very rarely*.",
      "form": "fix"
    },
    {
      "id": "everyday-idioms.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is an idiom? Give one example with its meaning. [2]",
      "modelAnswer": "A phrase whose meaning isn't the meaning of its words.\nFor example: a piece of cake means very easy.",
      "form": "short"
    },
    {
      "id": "everyday-idioms.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why should you keep the exact words of an idiom? [2]",
      "modelAnswer": "An idiom only works as a fixed phrase; changing a word breaks it.\nA piece of a cake or under the climate sounds wrong.",
      "form": "short"
    },
    {
      "id": "everyday-idioms.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three rules for using idioms well. [3]",
      "modelAnswer": "Keep the exact words.\nUse one now and then, not in every sentence.\nUse them in casual talk, not in formal emails or reports.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

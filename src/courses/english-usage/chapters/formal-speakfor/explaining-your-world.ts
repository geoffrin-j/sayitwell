import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 33 (Formal: bridging and explaining). Explaining local things to people from elsewhere.

export const explainingYourWorld: Topic = {
  id: "explaining-your-world",
  ...usageLesson("explaining-your-world", {
    title: "Explaining your world to people from elsewhere",
    summary: "The other direction of bridging: explaining a local custom, festival, food, word or situation to a colleague, client or visitor who doesn't know it: start with what it is in one sentence (Onam is Kerala's harvest festival), compare with something they may know (It's a bit like Thanksgiving: families get together for a big meal), give one or two details that matter, explain local words instead of just using them (a sadya, a feast served on a banana leaf), check what they'd like to know, and avoid assuming they know or making it sound strange, with slips like It's our culture, you won't understand and long histories.",
    workshop: "Choose clear explanations, then explain a festival or custom with the coach.",
    notes: [
      {
        heading: "What it is, in one sentence",
        text: "- **Onam is Kerala's harvest festival, in August or September.**\n- **A bandh is a day when shops and transport close because of a protest.**\n- **Puttu is a steamed rice cake, usually eaten for breakfast with curry.**",
      },
      {
        heading: "Compare with something they know",
        text: "A comparison builds a bridge:\n- **It's a bit like Thanksgiving: families get together for a big meal.**\n- **A thali is like a set menu: lots of small dishes on one plate.**\nBut say how it's different too: **…except the meal is vegetarian and served on a banana leaf.**",
      },
      {
        heading: "Explain local words",
        text: "Don't just use the local word; explain it the first time:\n- **We'll have a sadya, a big vegetarian feast served on a banana leaf.**\n- **There's a hartal tomorrow, a general strike, so the office may be closed.**",
      },
      {
        heading: "Check, and invite questions",
        text: "- **Does that make sense? Have you got anything like that where you're from?**\n- **Would you like to come? I can show you how to eat it with your hands.**\nKeep it short; let their questions lead you to more detail.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *It's our culture, you won't understand* → explain it simply\n- A ten-minute history lesson → one sentence, then details if they ask\n- Using local words without explaining them\n- Making your own culture sound strange or apologising for it\n- Assuming everyone in a country is the same",
      },
    ],
    sheet: {
      definitions: [{ term: "it's a bit like…", meaning: "Introduces a comparison with something familiar." }],
      points: ["What it is, in one sentence.", "Compare with something they know, and say how it's different.", "Explain local words; check and invite questions."],
      mistakes: ["you won't understand", "long histories", "unexplained local words"],
      tip: "One sentence, one comparison, one detail.",
    },
    choose: [
      { name: "first", question: "A visiting client asks what Onam is. Best first sentence?", right: ["Onam is Kerala's harvest festival, in August or September.", "Yes."], wrong: [["It's our culture, you won't understand.", "Closes the door."], ["Well, thousands of years ago…", "Too long to start."], ["It's Onam.", "Explains nothing."]] },
      { name: "compare", question: "Which comparison helps most?", right: ["It's a bit like Thanksgiving: families get together for a big meal.", "Yes."], wrong: [["It's nothing like anything.", "No bridge."], ["It's like a party, I think.", "Vague."], ["You have nothing like it.", "Unhelpful."]] },
      { name: "word", question: "Best way to mention a sadya to a foreign colleague?", right: ["We'll have a sadya, a big vegetarian feast served on a banana leaf.", "Yes: explained."], wrong: [["We'll have sadya.", "Unexplained."], ["Sadya, you know.", "They don't."], ["Food.", "Vague."]] },
    ],
    talk: {
      task: "A colleague from another country asks about **a festival, custom or food from your region**. Explain it in about **a minute**: what it is in one sentence, a comparison, one or two details, explain any local word, and invite a question.",
      seconds: [40, 80],
      cues: [
        { label: "What it is", hint: "*… is…*" },
        { label: "Comparison", hint: "*It's a bit like…, except…*" },
        { label: "Details", hint: "one or two that matter" },
        { label: "Local word", hint: "*a…, which is…*" },
        { label: "Invite", hint: "*Have you got anything like that…?*" },
      ],
      parts: [
        { label: "A comparison", pattern: /\b(?:a bit like|similar to|it's like|a little like|rather like)\b/i, missing: "Add a comparison: *It's a bit like…*" },
        { label: "An invitation to ask", pattern: /\?/, missing: "End by inviting a question or asking theirs." },
      ],
      checklist: ["What it is, in one sentence.", "A comparison, and how it's different.", "One or two details.", "Local words explained.", "I invited a question."],
      model: ["Onam is Kerala's harvest festival, and it usually falls in August or September.", "It's a bit like Thanksgiving, because families get together for a big meal, except the meal is vegetarian.", "The main meal is the sadya, a feast of about twenty small dishes served on a banana leaf, and you eat it with your hands.", "People also make flower carpets in front of their homes.", "Have you got a festival like that where you're from?"],
    },
    teach: {
      prompt: "Teach it: how do you explain your culture to someone from elsewhere?",
      model: "Start with what it is in one sentence: Onam is Kerala's harvest festival. Then build a bridge with a comparison they know, like It's a bit like Thanksgiving, and say how it's different. Give one or two details that matter, and explain any local word the first time you use it. Keep it short, check it makes sense, and invite their questions. Don't say It's our culture, you won't understand, and don't give a long history lesson.",
    },
    exam: {
      sort: { question: "Helpful or unhelpful?", columns: ["helpful", "unhelpful"], rows: [["It's a bit like Thanksgiving.", 0], ["You won't understand.", 1], ["a sadya, a vegetarian feast on a banana leaf", 0], ["a long history from 1,000 years ago", 1]], why: "Short, clear, with a bridge." },
      tap: { question: "Tap the unexplained local word.", text: "Tomorrow there's a [hartal], so I'll work from home.", why: "*a hartal, a general strike*." },
      fix: { question: "Type the two missing words: *It's a ___ ___ Thanksgiving.*", answers: ["bit like"], why: "*a bit like*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "explaining-your-world.p-first",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best first sentence about Onam to a visitor?",
      "options": [
        {
          "text": "Onam is Kerala's harvest festival, in August or September.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's Onam.",
          "feedback": "Explains nothing."
        },
        {
          "text": "It's our culture, you won't understand.",
          "feedback": "Closes the door."
        },
        {
          "text": "Long ago, thousands of years…",
          "feedback": "Too long to start."
        }
      ]
    },
    {
      "id": "explaining-your-world.p-compare",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why use a comparison?",
      "options": [
        {
          "text": "To confuse them.",
          "feedback": "No."
        },
        {
          "text": "It builds a bridge to something they know.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's a rule.",
          "feedback": "No."
        },
        {
          "text": "To show off.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "explaining-your-world.p-different",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "After a comparison, you should also:",
      "options": [
        {
          "text": "say it's exactly the same",
          "feedback": "Rarely true."
        },
        {
          "text": "stop talking",
          "feedback": "Add the difference."
        },
        {
          "text": "say how it's different",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "apologise",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "explaining-your-world.p-word",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Best way to use a local word?",
      "options": [
        {
          "text": "spell it aloud only",
          "feedback": "Explain it."
        },
        {
          "text": "never use it",
          "feedback": "Explaining is fine."
        },
        {
          "text": "use it without explaining",
          "feedback": "They won't know."
        },
        {
          "text": "explain it the first time: *a sadya, a vegetarian feast*",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "explaining-your-world.p-length",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "How long should a first explanation be?",
      "options": [
        {
          "text": "as long as possible",
          "feedback": "No."
        },
        {
          "text": "a ten-minute history",
          "feedback": "Too long."
        },
        {
          "text": "one word",
          "feedback": "Too short."
        },
        {
          "text": "short: one sentence, a comparison, a detail",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "explaining-your-world.p-invite",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Good way to end?",
      "options": [
        {
          "text": "That's all you need to know.",
          "feedback": "Closes it."
        },
        {
          "text": "Have you got anything like that where you're from?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Any doubts?",
          "feedback": "*questions*."
        },
        {
          "text": "You won't get it anyway.",
          "feedback": "Rude."
        }
      ]
    },
    {
      "id": "explaining-your-world.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the line that closes the conversation.",
      "text": "Onam? [It's our culture, you won't understand.]",
      "explanation": "Explain simply.",
      "form": "tap"
    },
    {
      "id": "explaining-your-world.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the comparison.",
      "text": "Onam is a harvest festival. [It's a bit like Thanksgiving.]",
      "explanation": "A bridge.",
      "form": "tap"
    },
    {
      "id": "explaining-your-world.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the unexplained local word.",
      "text": "Tomorrow there's a [hartal], so I'll work from home.",
      "explanation": "*a general strike*.",
      "form": "tap"
    },
    {
      "id": "explaining-your-world.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the difference.",
      "text": "It's a bit like Thanksgiving, [except the meal is vegetarian].",
      "explanation": "How it's different.",
      "form": "tap"
    },
    {
      "id": "explaining-your-world.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the explained local word.",
      "text": "We'll have [a sadya, a big feast on a banana leaf].",
      "explanation": "Explained.",
      "form": "tap"
    },
    {
      "id": "explaining-your-world.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the invitation.",
      "text": "[Have you got a festival like that where you're from?]",
      "explanation": "Inviting.",
      "form": "tap"
    },
    {
      "id": "explaining-your-world.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Helpful or unhelpful?",
      "columns": [
        "helpful",
        "unhelpful"
      ],
      "rows": [
        {
          "label": "It's a bit like Thanksgiving.",
          "answer": [
            0
          ]
        },
        {
          "label": "You won't understand.",
          "answer": [
            1
          ]
        },
        {
          "label": "Onam is a harvest festival.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Bridging.",
      "form": "table"
    },
    {
      "id": "explaining-your-world.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Explained or unexplained?",
      "columns": [
        "explained",
        "unexplained"
      ],
      "rows": [
        {
          "label": "a sadya, a vegetarian feast",
          "answer": [
            0
          ]
        },
        {
          "label": "a bandh tomorrow",
          "answer": [
            1
          ]
        },
        {
          "label": "puttu, a steamed rice cake",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Local words.",
      "form": "table"
    },
    {
      "id": "explaining-your-world.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good habit or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "one sentence, then details if asked",
          "answer": [
            0
          ]
        },
        {
          "label": "a long history lesson",
          "answer": [
            1
          ]
        },
        {
          "label": "saying how it's different",
          "answer": [
            0
          ]
        },
        {
          "label": "apologising for your culture",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "explaining-your-world.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the two missing words: *It's a ___ ___ Thanksgiving.*",
      "fields": [
        {
          "answers": [
            "bit like"
          ],
          "format": "text"
        }
      ],
      "explanation": "*a bit like*.",
      "form": "fix"
    },
    {
      "id": "explaining-your-world.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "It's a bit like Thanksgiving."
      ],
      "explanation": "A comparison.",
      "form": "fix"
    },
    {
      "id": "explaining-your-world.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Explain the word and type it: *We'll have a sadya.* (add *a big vegetarian feast*)",
      "fields": [
        {
          "answers": [
            "We'll have a sadya, a big vegetarian feast.",
            "We'll have a sadya, which is a big vegetarian feast."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Explained.",
      "form": "fix"
    },
    {
      "id": "explaining-your-world.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it welcoming and type it: *You won't understand.* (start *It's a bit like*)",
      "fields": [
        {
          "answers": [
            "It's a bit like Thanksgiving.",
            "It's a bit like a harvest festival."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "A bridge.",
      "form": "fix"
    },
    {
      "id": "explaining-your-world.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Have you got anything like that where you're from?"
      ],
      "explanation": "Inviting.",
      "form": "fix"
    },
    {
      "id": "explaining-your-world.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Explain the word and type it: *There's a hartal tomorrow.* (add *a general strike*)",
      "fields": [
        {
          "answers": [
            "There's a hartal tomorrow, a general strike.",
            "There's a hartal, a general strike, tomorrow.",
            "There's a hartal tomorrow, which is a general strike."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Explained.",
      "form": "fix"
    },
    {
      "id": "explaining-your-world.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What should the first sentence of an explanation do? [2]",
      "modelAnswer": "Say what it is, simply.\nFor example: Onam is Kerala's harvest festival.",
      "form": "short"
    },
    {
      "id": "explaining-your-world.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why compare with something the listener knows? [2]",
      "modelAnswer": "It builds a bridge to what they already understand.\nThen you can say how yours is different.",
      "form": "short"
    },
    {
      "id": "explaining-your-world.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three tips for explaining your culture to a visitor. [3]",
      "modelAnswer": "One sentence, one comparison, one or two details.\nExplain local words the first time.\nKeep it short and invite questions.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

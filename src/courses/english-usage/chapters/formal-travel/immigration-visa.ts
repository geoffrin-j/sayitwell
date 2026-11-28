import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 34 (Formal: moving and travelling). Immigration desks and visa interviews.
// Communication only: never visa or legal advice.

export const immigrationVisa: Topic = {
  id: "immigration-visa",
  ...usageLesson("immigration-visa", {
    title: "Immigration desks and visa interviews",
    summary: "Answering an immigration officer or a visa interviewer clearly and honestly: the usual questions (What's the purpose of your visit? How long are you staying? Where will you stay? Who is paying for your trip?), short, direct answers with the key fact first, having documents ready and in order, asking for a question to be repeated rather than guessing, never giving false or memorised answers, staying calm and polite, and slips like long stories, answering a different question, I am going for job (on a visit visa) and Yes, yes to questions you didn't understand. This lesson teaches the English only, not visa rules or advice.",
    workshop: "Choose clear answers, then answer an officer's questions with the coach.",
    notes: [
      {
        heading: "The usual questions",
        text: "- **What's the purpose of your visit?** → *Tourism. I'm visiting my sister.* / *Business: a conference.* / *I'm starting a master's course.*\n- **How long are you staying?** → *Two weeks, until 28 May.*\n- **Where will you stay?** → *With my sister, in Toronto. Here's her address.*\n- **Who is paying for the trip?** → *I am. Here are my bank statements.*\n- **What do you do in India?** → *I'm a nurse at a hospital in Kochi.*",
      },
      {
        heading: "Short, direct, true",
        text: "- **Key fact first**: *Two weeks.* Then one detail if useful: *until 28 May, for my sister's wedding.*\n- **Answer the question asked**, not a different one.\n- **Always tell the truth.** Never give memorised or false answers someone told you to say.",
      },
      {
        heading: "Documents in order",
        text: "Keep them ready in a folder, in the order you'll need them: passport, visa, return ticket, address, invitation or admission letter, bank statements.\n- **Here's my return ticket.** / **This is the letter from the university.**",
      },
      {
        heading: "If you don't understand",
        text: "- **Sorry, could you repeat the question?**\n- **Sorry, do you mean my job in India, or here?**\nNever say *yes* to a question you didn't understand: it can cause real problems.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- A long story before the answer\n- *Yes, yes* to a question you didn't follow → **Sorry, could you repeat that?**\n- Answering a different question\n- *I am going for job* on a visit → say exactly and truthfully what you'll do\n- Documents scattered in different bags",
      },
    ],
    sheet: {
      definitions: [
        { term: "purpose of your visit", meaning: "Why you are travelling: tourism, business, study." },
        { term: "return ticket", meaning: "A ticket for your journey back." },
      ],
      points: ["Key fact first, then one detail.", "Always the truth; answer the question asked.", "Documents ready; ask if you didn't understand."],
      mistakes: ["long stories", "Yes, yes without understanding", "memorised answers"],
      tip: "*Sorry, could you repeat the question?* is always fine.",
    },
    choose: [
      { name: "purpose", question: "*What's the purpose of your visit?* Best answer?", right: ["Tourism. I'm visiting my sister for her wedding.", "Yes: short and direct."], wrong: [["Well, it's a long story, you see, my sister…", "Key fact first."], ["Yes.", "Doesn't answer."], ["I don't know.", "Know your purpose."]] },
      { name: "long", question: "*How long are you staying?* Best answer?", right: ["Two weeks, until 28 May.", "Yes."], wrong: [["Some time.", "Vague."], ["Depends.", "Vague."], ["I like this country very much.", "A different question."]] },
      { name: "repeat", question: "You didn't understand the officer's question. What do you do?", right: ["Sorry, could you repeat the question?", "Yes."], wrong: [["say *yes*", "Never."], ["guess an answer", "Ask."], ["stay silent", "Ask."]] },
    ],
    talk: {
      task: "You've just landed in **Canada** to visit your **sister in Toronto** for **two weeks**. Listen to the immigration officer and answer each question briefly and clearly.",
      seconds: [15, 50],
      ask: [
        "Officer: Good afternoon. What's the purpose of your visit?",
        "Officer: And how long will you be staying, and where?",
      ],
      cues: [
        { label: "Purpose", hint: "*I'm visiting my sister.*" },
        { label: "How long", hint: "*Two weeks, until…*" },
        { label: "Where", hint: "*With my sister, in Toronto.*" },
        { label: "Documents", hint: "*Here's her address and my return ticket.*" },
      ],
      parts: [
        { label: "Purpose", pattern: /\b(?:visit|visiting|tourism|holiday)\b/i, missing: "Say the purpose: *I'm visiting my sister.*" },
        { label: "How long", pattern: /\b(?:two weeks|2 weeks|fourteen days)\b/i, missing: "Say how long: two weeks." },
        { label: "Where", pattern: /\bToronto\b/i, missing: "Say where you'll stay: in Toronto." },
      ],
      checklist: ["Short, direct answers.", "Purpose, length and place, clearly.", "I offered documents.", "Calm and polite."],
      model: ["Good afternoon. I'm visiting my sister. She's just had a baby.", "I'm staying for two weeks, until the 28th of May, with my sister in Toronto.", "Here's her address, and this is my return ticket."],
    },
    teach: {
      prompt: "Teach it: how do you answer an immigration officer or a visa interviewer?",
      model: "Expect the usual questions: the purpose of your visit, how long you're staying, where you'll stay, who's paying and what you do at home. Give short, direct answers with the key fact first, then one detail. Always tell the truth, and answer the question actually asked. Keep your documents ready in order. If you don't understand, say Sorry, could you repeat the question? and never say yes to something you didn't follow. This is about the English, not visa rules.",
    },
    exam: {
      sort: { question: "Good answer or not?", columns: ["good", "not good"], rows: [["Two weeks, until 28 May.", 0], ["Some time, depends.", 1], ["Sorry, could you repeat the question?", 0], ["Yes, yes. (without understanding)", 1]], why: "Short, direct, true." },
      tap: { question: "Tap the part that should come first.", text: "Well, my sister moved here years ago, and she has a baby now, [so I'm visiting her for two weeks].", why: "Key fact first." },
      fix: { question: "Type the missing word: a ticket for your journey back. *a ___ ticket*", answers: ["return"], why: "*return ticket*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "immigration-visa.p-purpose",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*What's the purpose of your visit?* means:",
      "options": [
        {
          "text": "Do you like it here?",
          "feedback": "No."
        },
        {
          "text": "Where do you live?",
          "feedback": "No."
        },
        {
          "text": "How much money do you have?",
          "feedback": "No."
        },
        {
          "text": "Why are you travelling?",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "immigration-visa.p-short",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best way to answer an officer?",
      "options": [
        {
          "text": "one word, always",
          "feedback": "Add a detail if useful."
        },
        {
          "text": "silence",
          "feedback": "Answer."
        },
        {
          "text": "short and direct, key fact first",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a long story first",
          "feedback": "Key fact first."
        }
      ]
    },
    {
      "id": "immigration-visa.p-truth",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What must every answer be?",
      "options": [
        {
          "text": "true",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "memorised",
          "feedback": "Never use memorised answers."
        },
        {
          "text": "long",
          "feedback": "No."
        },
        {
          "text": "impressive",
          "feedback": "Just true."
        }
      ]
    },
    {
      "id": "immigration-visa.p-repeat",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "You didn't understand the question. Say:",
      "options": [
        {
          "text": "guess an answer",
          "feedback": "No."
        },
        {
          "text": "What?!",
          "feedback": "Rude."
        },
        {
          "text": "Sorry, could you repeat the question?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Yes, yes.",
          "feedback": "Never."
        }
      ]
    },
    {
      "id": "immigration-visa.p-docs",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Where should your documents be?",
      "options": [
        {
          "text": "at home",
          "feedback": "No."
        },
        {
          "text": "ready in one folder, in order",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "with a friend outside",
          "feedback": "No."
        },
        {
          "text": "in different bags",
          "feedback": "Hard to find."
        }
      ]
    },
    {
      "id": "immigration-visa.p-pay",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*Who is paying for your trip?* Clear answer:",
      "options": [
        {
          "text": "Money is there.",
          "feedback": "Vague."
        },
        {
          "text": "I am. Here are my bank statements.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Don't worry about it.",
          "feedback": "Rude."
        },
        {
          "text": "Somebody.",
          "feedback": "Vague."
        }
      ]
    },
    {
      "id": "immigration-visa.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the key fact.",
      "text": "[Two weeks, until 28 May,] for my sister's wedding.",
      "explanation": "Key fact first.",
      "form": "tap"
    },
    {
      "id": "immigration-visa.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the dangerous reply.",
      "text": "Officer: *Have you been refused a visa before?* You (didn't understand): [Yes, yes.]",
      "explanation": "Ask them to repeat.",
      "form": "tap"
    },
    {
      "id": "immigration-visa.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the request to repeat.",
      "text": "[Sorry, could you repeat the question?]",
      "explanation": "Polite and safe.",
      "form": "tap"
    },
    {
      "id": "immigration-visa.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the document offered.",
      "text": "I'm staying with my sister. [Here's her address.]",
      "explanation": "Offering a document.",
      "form": "tap"
    },
    {
      "id": "immigration-visa.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the part that should come first.",
      "text": "My sister moved years ago, she has a baby, [so I'm visiting for two weeks].",
      "explanation": "Key fact first.",
      "form": "tap"
    },
    {
      "id": "immigration-visa.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the clarifying question.",
      "text": "[Sorry, do you mean my job in India, or here?]",
      "explanation": "Clarifying.",
      "form": "tap"
    },
    {
      "id": "immigration-visa.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Good answer or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "Two weeks, until 28 May.",
          "answer": [
            0
          ]
        },
        {
          "label": "Some time.",
          "answer": [
            1
          ]
        },
        {
          "label": "Tourism. I'm visiting my sister.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Direct.",
      "form": "table"
    },
    {
      "id": "immigration-visa.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which question does it answer?",
      "columns": [
        "purpose",
        "how long",
        "who pays"
      ],
      "rows": [
        {
          "label": "I'm visiting my sister.",
          "answer": [
            0
          ]
        },
        {
          "label": "Two weeks.",
          "answer": [
            1
          ]
        },
        {
          "label": "I am. Here are my bank statements.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Questions.",
      "form": "table"
    },
    {
      "id": "immigration-visa.p-sort-d",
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
          "label": "asking for a question to be repeated",
          "answer": [
            0
          ]
        },
        {
          "label": "memorised answers someone gave you",
          "answer": [
            1
          ]
        },
        {
          "label": "documents in order",
          "answer": [
            0
          ]
        },
        {
          "label": "saying yes without understanding",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "immigration-visa.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word: a ticket for your journey back. *a ___ ticket*",
      "fields": [
        {
          "answers": [
            "return"
          ],
          "format": "text"
        }
      ],
      "explanation": "*return*.",
      "form": "fix"
    },
    {
      "id": "immigration-visa.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I'm visiting my sister for two weeks."
      ],
      "explanation": "Purpose and length.",
      "form": "fix"
    },
    {
      "id": "immigration-visa.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Answer clearly and type it: *How long are you staying?* (two weeks, until 28 May)",
      "fields": [
        {
          "answers": [
            "Two weeks, until 28 May.",
            "I'm staying for two weeks, until 28 May.",
            "Two weeks, until the 28th of May."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Key fact first.",
      "form": "fix"
    },
    {
      "id": "immigration-visa.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Answer clearly and type it: *What's the purpose of your visit?* (visiting your sister)",
      "fields": [
        {
          "answers": [
            "I'm visiting my sister.",
            "To visit my sister.",
            "I'm here to visit my sister."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Direct.",
      "form": "fix"
    },
    {
      "id": "immigration-visa.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Sorry, could you repeat the question?"
      ],
      "explanation": "Asking to repeat.",
      "form": "fix"
    },
    {
      "id": "immigration-visa.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Ask politely and type it: *What?* (you didn't hear the question; start *Sorry, could you*)",
      "fields": [
        {
          "answers": [
            "Sorry, could you repeat the question?",
            "Sorry, could you repeat that?",
            "Sorry, could you say that again?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Polite.",
      "form": "fix"
    },
    {
      "id": "immigration-visa.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give three questions an immigration officer often asks. [2]",
      "modelAnswer": "What's the purpose of your visit, and how long are you staying?\nWhere will you stay?",
      "form": "short"
    },
    {
      "id": "immigration-visa.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why should you never say yes to a question you didn't understand? [2]",
      "modelAnswer": "You might agree to something untrue.\nIt can cause real problems; ask them to repeat instead.",
      "form": "short"
    },
    {
      "id": "immigration-visa.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three rules for answering immigration or visa questions. [3]",
      "modelAnswer": "Short and direct, with the key fact first.\nAlways the truth, never memorised answers.\nDocuments ready, and ask if you don't understand.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

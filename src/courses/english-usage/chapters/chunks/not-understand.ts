import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 1 (Everyday words and phrases). What to say when you don't understand.

export const notUnderstand: Topic = {
  id: "not-understand",
  ...usageLesson("not-understand", {
    title: "Sorry, could you say that again? When you don't understand",
    summary: "Five phrases that keep a conversation going when you don't understand: Sorry, could you say that again?, Could you speak more slowly, please?, Sorry, I didn't catch that, What does … mean? and How do you spell that?; why it's fine to ask; and slips like Can you repeat once more?, Tell slowly, How to spell? and I didn't understood.",
    notes: [
      {
        heading: "It's fine to ask",
        text: "Everyone misses words sometimes, even fluent speakers. Asking is polite and normal. Staying silent is worse: the other person thinks you understood.",
      },
      {
        heading: "Five key phrases",
        text: "1. **Sorry, could you say that again?** = please repeat\n2. **Could you speak more slowly, please?**\n3. **Sorry, I didn't catch that.** = I didn't hear it clearly\n4. **What does \"receipt\" mean?** = ask about one word\n5. **How do you spell that?** = for names, emails, addresses",
      },
      {
        heading: "A short conversation",
        tone: "example",
        text: "**Clerk:** Please bring your proof of address.\n**Anu:** Sorry, I didn't catch that.\n**Clerk:** Your proof of address.\n**Anu:** What does \"proof of address\" mean?\n**Clerk:** A bill or a letter with your home address on it.\n**Anu:** Thank you. That's clear now.",
      },
      {
        heading: "Small words that matter",
        tone: "tip",
        text: "- **Could you…?** is more polite than *Can you…?*, and much more polite than *Repeat.*\n- **again** already means *one more time*, so don't add *once more*.\n- **Pardon?** is also polite and short.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Can you repeat once more?* → **Could you say that again, please?**\n- *Tell slowly.* → **Could you speak more slowly, please?**\n- *How to spell?* → **How do you spell that?**\n- *I didn't understood.* → **I didn't understand.**\n- *What?* (on its own) → **Sorry?** / **Pardon?**",
      },
    ],
    sheet: {
      definitions: [
        { term: "Sorry, could you say that again?", meaning: "Please repeat." },
        { term: "I didn't catch that.", meaning: "I didn't hear it clearly." },
        { term: "What does … mean?", meaning: "Ask about one word." },
        { term: "How do you spell that?", meaning: "For names, emails, addresses." },
      ],
      points: ["Asking is polite; silence isn't.", "Could you…? is polite.", "again already means one more time."],
      mistakes: ["repeat once more", "Tell slowly", "How to spell?", "I didn't understood"],
      tip: "Keep phrase 1 ready: Sorry, could you say that again?",
    },
    choose: [
      { name: "repeat", question: "You didn't hear the bus conductor. What do you say?", right: ["Sorry, could you say that again?", "Yes: polite and clear."], wrong: [["What?", "Sounds rude on its own."], ["Repeat.", "Sounds like an order."], ["Can you repeat once more again?", "Too many words: *again* is enough."]], say: "The bus to Aluva leaves from platform four." },
      { name: "spell", question: "The receptionist says her email is *anjali.k@…* and you're not sure. Best question?", right: ["How do you spell that?", "Yes."], wrong: [["How to spell?", "Needs *do you*: *How do you spell that?*"], ["Spell me.", "Not natural."], ["What spelling?", "Not natural."]] },
      { name: "slow", question: "The caller speaks very fast. Best request?", right: ["Could you speak more slowly, please?", "Yes."], wrong: [["Tell slowly.", "*speak more slowly*."], ["Slow, slow!", "Rude and unclear."], ["Please be speaking slowly.", "Not natural."]] },
    ],
    speak: {
      prompt: "Listen, then say each phrase. Practise until you can say phrase 1 without thinking.",
      lines: ["Sorry, could you say that again?", "Could you speak more slowly, please?", "Sorry, I didn't catch that.", "What does \"receipt\" mean?", "How do you spell that?"],
    },
    orders: [
      { name: "ord1", question: "Put the words in order.", answers: ["How do you spell that?"], why: "A question with *do*: How do you spell that?" },
      { name: "ord2", question: "Put the words in order.", answers: ["Could you say that again?"], why: "*Could you…?* is polite." },
    ],
    message: {
      prompt: "A phone call with a bank. Tap every line from Ravi with a **mistake**. There are 4.",
      segments: [
        ok("Bank: Please share your customer ID.", "Bank.", true),
        err(1, "Ravi: Can you repeat once more?", "**Could you say that again, please?**", true),
        ok("Bank: Your customer ID. It's on your passbook.", "Bank.", true),
        err(2, "Ravi: Sorry, I didn't understood passbook.", "**Sorry, I didn't understand \"passbook\".**", true),
        ok("Bank: The small book from your branch.", "Bank.", true),
        err(3, "Ravi: Ok. Tell slowly, please.", "**Could you speak more slowly, please?**", true),
        err(4, "Ravi: And your email, how to spell?", "**How do you spell that?**", true),
      ],
      ideas: ["repeat once more → say that again", "didn't understood → didn't understand", "Tell slowly → speak more slowly", "how to spell → how do you spell that"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *I didn't understood.*", answers: ["I didn't understand.", "I did not understand."], why: "After *didn't*: the base verb." },
      { name: "fix2", question: "Make it polite and type it: *Repeat.*", answers: ["Could you say that again?", "Could you say that again, please?", "Sorry, could you say that again?", "Sorry, could you say that again, please?", "Could you repeat that, please?", "Could you repeat that?", "Pardon?", "Sorry?"], why: "*Could you say that again?*" },
    ],
    teach: {
      prompt: "Teach it: what can you say when you don't understand someone?",
      model: "Asking is polite, and staying silent is worse. Say Sorry, could you say that again? to ask someone to repeat. Say Could you speak more slowly, please? if they're fast, and Sorry, I didn't catch that if you didn't hear. Ask What does this word mean? about one word, and How do you spell that? for names and emails. Don't say repeat once more, because again already means one more time, and say I didn't understand, not I didn't understood.",
    },
    exam: {
      sort: { question: "Polite or not polite?", columns: ["polite", "not polite"], rows: [["Could you say that again?", 0], ["Repeat.", 1], ["Sorry, I didn't catch that.", 0], ["What?", 1]], why: "Could you…? and Sorry… are polite." },
      tap: { question: "Tap the extra words.", text: "Can you say that again [once more]?", why: "*again* already means one more time." },
      fix: { question: "Correct the question and type it: *How to spell your name?*", answers: ["How do you spell your name?"], why: "*How do you spell…?*" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "not-understand.p-again",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "You didn't hear the cashier. Best phrase?",
      "options": [
        {
          "text": "Sorry, could you say that again?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Can you repeat once more again?",
          "feedback": "Too many words."
        },
        {
          "text": "What?",
          "feedback": "Sounds rude on its own."
        },
        {
          "text": "Again.",
          "feedback": "Sounds like an order."
        }
      ]
    },
    {
      "id": "not-understand.p-catch",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*Sorry, I didn't catch that* means:",
      "options": [
        {
          "text": "I didn't catch the ball.",
          "feedback": "Not here."
        },
        {
          "text": "I don't agree.",
          "feedback": "No."
        },
        {
          "text": "I'm leaving.",
          "feedback": "No."
        },
        {
          "text": "I didn't hear it clearly.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "not-understand.p-spell",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "How spell your name?",
          "feedback": "Needs *do you*."
        },
        {
          "text": "How you spell your name?",
          "feedback": "Needs *do*."
        },
        {
          "text": "How to spell your name?",
          "feedback": "Needs *do you*."
        },
        {
          "text": "How do you spell your name?",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "not-understand.p-mean",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "You don't know the word *receipt*. Best question?",
      "options": [
        {
          "text": "Receipt meaning what?",
          "feedback": "Not natural."
        },
        {
          "text": "What is receipt means?",
          "feedback": "Not correct."
        },
        {
          "text": "What does \"receipt\" mean?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "What means receipt?",
          "feedback": "*What does … mean?*"
        }
      ]
    },
    {
      "id": "not-understand.p-slow",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Most polite?",
      "options": [
        {
          "text": "Could you speak more slowly, please?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Tell slowly.",
          "feedback": "*speak more slowly*."
        },
        {
          "text": "Speak slowly-slowly.",
          "feedback": "Not natural."
        },
        {
          "text": "Slow down your talking.",
          "feedback": "Sounds rude."
        }
      ]
    },
    {
      "id": "not-understand.p-understood",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Sorry, I am not understood.",
          "feedback": "Not correct."
        },
        {
          "text": "Sorry, I didn't understood.",
          "feedback": "After *didn't*: *understand*."
        },
        {
          "text": "Sorry, I not understand.",
          "feedback": "Needs *didn't* / *don't*."
        },
        {
          "text": "Sorry, I didn't understand.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "not-understand.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the extra words.",
      "text": "Could you say that again [once more]?",
      "explanation": "*again* is enough.",
      "form": "tap"
    },
    {
      "id": "not-understand.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "Sorry, I didn't [understood].",
      "explanation": "*understand*.",
      "form": "tap"
    },
    {
      "id": "not-understand.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word to change.",
      "text": "Please [tell] slowly; I'm new here.",
      "explanation": "*speak more slowly*.",
      "form": "tap"
    },
    {
      "id": "not-understand.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the missing-word mistake.",
      "text": "How [to] spell your surname?",
      "explanation": "*How do you spell…?*",
      "form": "tap"
    },
    {
      "id": "not-understand.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the rude word.",
      "text": "[What]? I didn't hear you.",
      "explanation": "*Sorry?* / *Pardon?*",
      "form": "tap"
    },
    {
      "id": "not-understand.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "What [means] \"deposit\"?",
      "explanation": "*What does \"deposit\" mean?*",
      "form": "tap"
    },
    {
      "id": "not-understand.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Polite or not?",
      "columns": [
        "polite",
        "not polite"
      ],
      "rows": [
        {
          "label": "Pardon?",
          "answer": [
            0
          ]
        },
        {
          "label": "Repeat.",
          "answer": [
            1
          ]
        },
        {
          "label": "Sorry, could you say that again?",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Pardon and Sorry, could you… are polite.",
      "form": "table"
    },
    {
      "id": "not-understand.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which phrase fits?",
      "columns": [
        "How do you spell that?",
        "What does that mean?"
      ],
      "rows": [
        {
          "label": "You can't write her email.",
          "answer": [
            0
          ]
        },
        {
          "label": "You don't know a word.",
          "answer": [
            1
          ]
        },
        {
          "label": "You need the name of a street.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Spelling vs meaning.",
      "form": "table"
    },
    {
      "id": "not-understand.p-sort-d",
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
          "label": "I didn't understand.",
          "answer": [
            0
          ]
        },
        {
          "label": "I didn't understood.",
          "answer": [
            1
          ]
        },
        {
          "label": "How do you spell it?",
          "answer": [
            0
          ]
        },
        {
          "label": "How to spell it?",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "didn't + base verb; How do you…?",
      "form": "table"
    },
    {
      "id": "not-understand.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *I didn't understood the question.*",
      "fields": [
        {
          "answers": [
            "I didn't understand the question.",
            "I did not understand the question."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*understand*.",
      "form": "fix"
    },
    {
      "id": "not-understand.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Could you speak more slowly?"
      ],
      "explanation": "*Could you…?* is polite.",
      "form": "fix"
    },
    {
      "id": "not-understand.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *Can you repeat once more?*",
      "fields": [
        {
          "answers": [
            "Could you say that again?",
            "Could you say that again, please?",
            "Can you say that again?",
            "Could you repeat that, please?",
            "Could you repeat that?",
            "Can you repeat that, please?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*again* means one more time.",
      "form": "fix"
    },
    {
      "id": "not-understand.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the question and type it: *What means \"refund\"?*",
      "fields": [
        {
          "answers": [
            "What does \"refund\" mean?",
            "What does refund mean?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*What does … mean?*",
      "form": "fix"
    },
    {
      "id": "not-understand.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "What does this word mean?"
      ],
      "explanation": "*What does … mean?*",
      "form": "fix"
    },
    {
      "id": "not-understand.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it polite and type it: *Tell slowly.*",
      "fields": [
        {
          "answers": [
            "Could you speak more slowly, please?",
            "Could you speak more slowly?",
            "Please could you speak more slowly?",
            "Could you please speak more slowly?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Could you speak more slowly?*",
      "form": "fix"
    },
    {
      "id": "not-understand.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two phrases to use when you don't understand someone. [2]",
      "modelAnswer": "Sorry, could you say that again?\nCould you speak more slowly, please? (or Sorry, I didn't catch that.)",
      "form": "short"
    },
    {
      "id": "not-understand.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is it better to ask than to stay silent when you don't understand? [2]",
      "modelAnswer": "If you stay silent, the other person thinks you understood.\nAsking is polite and normal, and fixes the problem straight away.",
      "form": "short"
    },
    {
      "id": "not-understand.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Correct these three: *repeat once more*, *How to spell?*, *I didn't understood.* [3]",
      "modelAnswer": "Could you say that again? (again already means one more time)\nHow do you spell that?\nI didn't understand.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

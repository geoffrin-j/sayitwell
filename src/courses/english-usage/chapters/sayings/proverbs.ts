import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 22 (Phrases and idioms). Proverbs: a few common ones, and when (not) to use them.

export const proverbs: Topic = {
  id: "proverbs",
  ...usageLesson("proverbs", {
    title: "Proverbs: when to use them, and when not to",
    summary: "Five proverbs people really use (Better late than never, Actions speak louder than words, Don't judge a book by its cover, Practice makes perfect, Every cloud has a silver lining) and what each means; when a proverb works (a speech opening, encouraging a friend) and when it doesn't (emails, reports, excusing yourself); why starting every essay with a proverb sounds like a school exercise; and slips like Don't judge a book from its cover and Better late than ever.",
    notes: [
      {
        heading: "Five proverbs people really use",
        text: "1. **Better late than never.** = doing it late is better than not doing it\n2. **Actions speak louder than words.** = what you do shows more than what you say\n3. **Don't judge a book by its cover.** = don't judge by appearance\n4. **Practice makes perfect.** = you get better by doing it again and again\n5. **Every cloud has a silver lining.** = something good can come from a bad situation",
      },
      {
        heading: "When a proverb works",
        tone: "example",
        text: "- Encouraging a friend: *You failed the driving test, but practice makes perfect. Try again next month!*\n- Opening or closing a talk, once: *They say actions speak louder than words. Here's what our team actually did this year…*\n- A light comment in conversation: *The flight was cancelled, but we got a free hotel. Every cloud has a silver lining!*",
      },
      {
        heading: "When it doesn't",
        tone: "tip",
        text: "- **Emails and reports:** say the plain point instead.\n- **Excusing yourself:** *Better late than never!* when you're an hour late to a meeting sounds careless. Say **Sorry I'm late.**\n- **Every essay or speech:** starting with a proverb every time sounds like a school exercise. One, sometimes, is enough.\n- Fluent speakers use **fewer** proverbs in daily talk than many learners expect.",
      },
      {
        heading: "Say it plainly instead",
        text: "- *Actions speak louder than words.* → **What you do matters more than what you say.**\n- *Don't judge a book by its cover.* → **Don't judge people by how they look.**\n- *Practice makes perfect.* → **You'll get better with practice.**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Don't judge a book from its cover.* → **Don't judge a book by its cover.**\n- *Better late than ever.* → **Better late than never.**\n- *Action speaks louder than word.* → **Actions speak louder than words.**\n- An hour late to a client meeting: *Better late than never!* → **I'm so sorry I'm late.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "Better late than never.", meaning: "Late is better than not at all." },
        { term: "Actions speak louder than words.", meaning: "What you do shows more." },
        { term: "Don't judge a book by its cover.", meaning: "Don't judge by appearance." },
        { term: "Every cloud has a silver lining.", meaning: "Good can come from bad." },
      ],
      points: ["Use proverbs rarely, in speech.", "Not in emails, reports, or to excuse yourself.", "Keep the exact words."],
      mistakes: ["judge a book from its cover", "Better late than ever", "a proverb to open every essay"],
      tip: "Learn the plain meaning first; the proverb is optional.",
    },
    choose: [
      { name: "actions", question: "*Actions speak louder than words.* means:", right: ["What you do shows more than what you say.", "Yes."], wrong: [["Speak loudly when you act.", "Not literal."], ["Words are more important.", "Opposite."], ["Be quiet at work.", "No."]] },
      { name: "cover", question: "Which is correct?", right: ["Don't judge a book by its cover.", "Yes."], wrong: [["Don't judge a book from its cover.", "*by its cover*."], ["Don't judge the books by their covers page.", "Keep the exact words."], ["Never judge book with cover.", "Keep the exact words."]] },
      { name: "late", question: "You arrive an hour late to a client meeting. Best?", right: ["I'm so sorry I'm late.", "Yes: apologise plainly."], wrong: [["Better late than never!", "Sounds careless here."], ["Late is late only.", "Not natural."], ["Every cloud has a silver lining!", "Doesn't fit."]] },
    ],
    speak: {
      prompt: "Listen, then say each proverb. Then say its plain meaning.",
      lines: ["Better late than never.", "Actions speak louder than words.", "Don't judge a book by its cover.", "Practice makes perfect.", "Every cloud has a silver lining."],
    },
    orders: [
      { name: "ord1", question: "Put the words in order.", answers: ["Don't judge a book by its cover."], why: "*by its cover*." },
      { name: "ord2", question: "Put the words in order.", answers: ["Practice makes perfect."], why: "You get better by practising." },
    ],
    message: {
      prompt: "Messages using proverbs. Tap every message with a **wrong proverb** or one in the **wrong place**. There are 4.",
      segments: [
        ok("Sana: I failed my driving test again.", "Message.", true),
        ok("Joseph: Don't worry. Practice makes perfect. Try again!", "Correct: encouraging a friend.", true),
        err(1, "Ravi: Better late than ever, you'll pass.", "**Better late than never.**", true),
        err(2, "Meera: Don't judge a book from its cover; the examiner looked kind.", "**by its cover**.", true),
        err(3, "Sana (email to the driving school): Dear Sir, action speaks louder than word, so please book my test.", "Plain words in an email: **Could you please book my next test?**", true),
        err(4, "Sana (arriving 40 minutes late to the test): Better late than never!", "Sounds careless: **I'm so sorry I'm late.**", true),
      ],
      ideas: ["late than ever → late than never", "from its cover → by its cover", "proverb in an email → plain request", "excusing lateness → apologise"],
    },
    fixes: [
      { name: "fix1", question: "Correct the proverb and type it: *Don't judge a book from its cover.*", answers: ["Don't judge a book by its cover."], why: "*by its cover*." },
      { name: "fix2", question: "Say it plainly and type it: *Actions speak louder than words.*", answers: ["What you do matters more than what you say.", "What you do is more important than what you say.", "What people do matters more than what they say.", "What you do shows more than what you say."], why: "Plain meaning." },
    ],
    teach: {
      prompt: "Teach it: when should you use a proverb?",
      model: "Proverbs like Better late than never, Actions speak louder than words and Don't judge a book by its cover can encourage a friend or open a talk, used once. But fluent speakers use fewer proverbs than many learners expect. Don't use them in emails or reports, don't use one to excuse yourself (an hour late, say sorry, not better late than never), and don't start every essay with one. Keep the exact words, and learn the plain meaning first; the proverb is optional.",
    },
    exam: {
      sort: { question: "Good place for a proverb, or not?", columns: ["good place", "not a good place"], rows: [["encouraging a friend", 0], ["a leave application", 1], ["the opening of a talk, once", 0], ["excusing yourself for being late", 1]], why: "Proverbs suit encouragement and talks, used rarely." },
      tap: { question: "Tap the wrong word.", text: "Better late than [ever].", why: "*never*." },
      fix: { question: "Say it plainly and type it: *Every cloud has a silver lining.*", answers: ["Something good can come from a bad situation.", "Good things can come from bad situations.", "Something good can come out of something bad.", "Even a bad situation can have a good side."], why: "Plain meaning." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "proverbs.p-late",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*Better late than never.* means:",
      "options": [
        {
          "text": "Late is the same as never.",
          "feedback": "No."
        },
        {
          "text": "Always be late.",
          "feedback": "No."
        },
        {
          "text": "Doing it late is better than not doing it at all.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Never be late.",
          "feedback": "Not the meaning."
        }
      ]
    },
    {
      "id": "proverbs.p-cover",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Don't judge a book from its cover.",
          "feedback": "*by*."
        },
        {
          "text": "Don't judge a book by its cover.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Never judge book cover.",
          "feedback": "Keep the words."
        },
        {
          "text": "Don't judge the book with cover.",
          "feedback": "Keep the words."
        }
      ]
    },
    {
      "id": "proverbs.p-excuse",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "You're an hour late to a client meeting. Best?",
      "options": [
        {
          "text": "Every cloud has a silver lining!",
          "feedback": "Doesn't fit."
        },
        {
          "text": "Better late than never!",
          "feedback": "Sounds careless."
        },
        {
          "text": "Practice makes perfect!",
          "feedback": "Doesn't fit."
        },
        {
          "text": "I'm so sorry I'm late.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "proverbs.p-practice",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Your friend failed a test. Kind proverb?",
      "options": [
        {
          "text": "Don't judge a book by its cover.",
          "feedback": "Doesn't fit."
        },
        {
          "text": "Better late than ever.",
          "feedback": "Wrong words."
        },
        {
          "text": "Actions speak louder than words.",
          "feedback": "Doesn't fit."
        },
        {
          "text": "Practice makes perfect. Try again!",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "proverbs.p-cloud",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*Every cloud has a silver lining.* means:",
      "options": [
        {
          "text": "Silver is valuable.",
          "feedback": "No."
        },
        {
          "text": "Bad things always happen.",
          "feedback": "Opposite."
        },
        {
          "text": "Something good can come from a bad situation.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It will rain soon.",
          "feedback": "Not literal."
        }
      ]
    },
    {
      "id": "proverbs.p-where",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Where does a proverb fit best?",
      "options": [
        {
          "text": "in a formal report",
          "feedback": "Plain words."
        },
        {
          "text": "in a leave application",
          "feedback": "Plain words."
        },
        {
          "text": "in every email",
          "feedback": "Too much."
        },
        {
          "text": "once, at the start of a talk",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "proverbs.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "Better late than [ever].",
      "explanation": "*never*.",
      "form": "tap"
    },
    {
      "id": "proverbs.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "Don't judge a book [from] its cover.",
      "explanation": "*by*.",
      "form": "tap"
    },
    {
      "id": "proverbs.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "[Action] speaks louder than words.",
      "explanation": "*Actions speak*.",
      "form": "tap"
    },
    {
      "id": "proverbs.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "Every cloud has a [golden] lining.",
      "explanation": "*silver*.",
      "form": "tap"
    },
    {
      "id": "proverbs.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the proverb that's in the wrong place.",
      "text": "Dear Sir, [practice makes perfect], so please approve my leave.",
      "explanation": "Plain words in a letter.",
      "form": "tap"
    },
    {
      "id": "proverbs.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the proverb used to excuse yourself.",
      "text": "(an hour late to a meeting) [Better late than never!]",
      "explanation": "*I'm so sorry I'm late.*",
      "form": "tap"
    },
    {
      "id": "proverbs.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Good place for a proverb, or not?",
      "columns": [
        "good place",
        "not a good place"
      ],
      "rows": [
        {
          "label": "encouraging a friend",
          "answer": [
            0
          ]
        },
        {
          "label": "a report",
          "answer": [
            1
          ]
        },
        {
          "label": "a light comment in a chat",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Proverbs suit speech, used rarely.",
      "form": "table"
    },
    {
      "id": "proverbs.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which proverb?",
      "columns": [
        "Practice makes perfect.",
        "Don't judge a book by its cover.",
        "Actions speak louder than words."
      ],
      "rows": [
        {
          "label": "you get better by practising",
          "answer": [
            0
          ]
        },
        {
          "label": "don't judge by appearance",
          "answer": [
            1
          ]
        },
        {
          "label": "what you do matters more",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Proverb meanings.",
      "form": "table"
    },
    {
      "id": "proverbs.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Correct or wrong words?",
      "columns": [
        "correct",
        "wrong words"
      ],
      "rows": [
        {
          "label": "Better late than never.",
          "answer": [
            0
          ]
        },
        {
          "label": "Better late than ever.",
          "answer": [
            1
          ]
        },
        {
          "label": "Every cloud has a silver lining.",
          "answer": [
            0
          ]
        },
        {
          "label": "Every cloud has a golden lining.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Keep the exact words.",
      "form": "table"
    },
    {
      "id": "proverbs.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the proverb and type it: *Better late than ever.*",
      "fields": [
        {
          "answers": [
            "Better late than never."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*never*.",
      "form": "fix"
    },
    {
      "id": "proverbs.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Actions speak louder than words."
      ],
      "explanation": "What you do shows more.",
      "form": "fix"
    },
    {
      "id": "proverbs.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the proverb and type it: *Don't judge a book from its cover.*",
      "fields": [
        {
          "answers": [
            "Don't judge a book by its cover."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*by*.",
      "form": "fix"
    },
    {
      "id": "proverbs.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Say it plainly and type it: *Practice makes perfect.*",
      "fields": [
        {
          "answers": [
            "You get better with practice.",
            "You'll get better with practice.",
            "The more you practise, the better you get.",
            "You improve by practising."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Plain meaning.",
      "form": "fix"
    },
    {
      "id": "proverbs.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Every cloud has a silver lining."
      ],
      "explanation": "Good can come from bad.",
      "form": "fix"
    },
    {
      "id": "proverbs.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Replace the proverb with a plain apology and type it: *(late to work) Better late than never!*",
      "fields": [
        {
          "answers": [
            "I'm so sorry I'm late.",
            "I'm sorry I'm late.",
            "Sorry I'm late.",
            "I'm really sorry I'm late."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Apologise plainly.",
      "form": "fix"
    },
    {
      "id": "proverbs.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two proverbs and what they mean. [2]",
      "modelAnswer": "Better late than never: doing it late is better than not at all.\nPractice makes perfect: you get better by practising.",
      "form": "short"
    },
    {
      "id": "proverbs.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why shouldn't you start every essay or speech with a proverb? [2]",
      "modelAnswer": "It sounds like a school exercise when it's done every time.\nFluent writers use them rarely; one, sometimes, is enough.",
      "form": "short"
    },
    {
      "id": "proverbs.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three situations where a proverb doesn't fit. [3]",
      "modelAnswer": "In an email or a report.\nTo excuse yourself, like being late.\nIn a formal letter to an office.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

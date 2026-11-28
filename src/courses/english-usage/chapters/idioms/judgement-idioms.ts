import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 22 (Phrases and idioms). Idioms with judgement: when the idiom helps, and when plain wins.

export const judgementIdioms: Topic = {
  id: "judgement-idioms",
  ...usageLesson("judgement-idioms", {
    title: "Idioms with judgement: when the plain word wins",
    summary: "Five idioms used in discussions and articles: a double-edged sword (good and bad at once), the elephant in the room (a big problem nobody mentions), read between the lines (find the hidden meaning), cut corners (do something badly to save time or money) and the tip of the iceberg (a small part of a much bigger problem); choosing between the idiom and the plain word for your listener; never stacking idioms; and slips like a double-sided sword, the elephant of the room and cut the corners.",
    notes: [
      {
        heading: "Five idioms for discussions",
        text: "1. **a double-edged sword** = good and bad at once: *Social media is a double-edged sword.*\n2. **the elephant in the room** = a big problem nobody mentions: *The cost is the elephant in the room.*\n3. **read between the lines** = find the hidden meaning: *Read between the lines: they're not interested.*\n4. **cut corners** = do something badly to save time or money: *The builder cut corners, and the roof leaked.*\n5. **the tip of the iceberg** = a small part of a much bigger problem: *These complaints are just the tip of the iceberg.*",
      },
      {
        heading: "Idiom or plain word?",
        tone: "tip",
        text: "Ask three questions:\n1. **Who's listening?** People still learning English may not know the idiom: use plain words.\n2. **How formal is it?** Reports and official letters: plain words.\n3. **Does it add something?** *A double-edged sword* sums up \"good and bad\" vividly in a talk; if it doesn't add anything, leave it out.\nOften the plain word wins, and that's a good choice, not a weak one.",
      },
      {
        heading: "Say it plainly instead",
        tone: "example",
        text: "- *a double-edged sword* → **has good and bad sides**\n- *the elephant in the room* → **the problem nobody is talking about**\n- *read between the lines* → **understand what they really mean**\n- *cut corners* → **do it cheaply and badly**\n- *the tip of the iceberg* → **a small part of a bigger problem**",
      },
      {
        heading: "Never stack them",
        text: "One idiom in a paragraph can be powerful; three in a sentence sound forced:\n- *This is a double-edged sword and the tip of the iceberg, so let's read between the lines.* ✗\n- **This has good and bad sides, and it may be part of a bigger problem.** ✓",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *a double-sided sword* → **a double-edged sword**\n- *the elephant of the room* → **the elephant in the room**\n- *The contractor cut the corners.* → **The contractor cut corners.**\n- *the top of the iceberg* → **the tip of the iceberg**",
      },
    ],
    sheet: {
      definitions: [
        { term: "a double-edged sword", meaning: "Good and bad at once." },
        { term: "the elephant in the room", meaning: "A big problem nobody mentions." },
        { term: "cut corners", meaning: "Do it badly to save time or money." },
        { term: "the tip of the iceberg", meaning: "A small part of a bigger problem." },
      ],
      points: ["Ask: who's listening, how formal, does it add?", "Often the plain word wins.", "One idiom at a time."],
      mistakes: ["double-sided sword", "elephant of the room", "cut the corners", "top of the iceberg"],
      tip: "When you meet an idiom in an article, write its plain meaning next to it.",
    },
    choose: [
      { name: "sword", question: "*Working from home is a double-edged sword.* means:", right: ["It has good and bad sides.", "Yes."], wrong: [["It is dangerous.", "Not quite."], ["It is very good.", "Only half of it."], ["It is about knives.", "Not literal."]] },
      { name: "corners", question: "Which is correct?", right: ["They cut corners on safety, and someone got hurt.", "Yes."], wrong: [["They cut the corners on safety, and someone got hurt.", "No *the*."], ["They cut corner on safety, and someone got hurt.", "*corners*."], ["They corners cut on safety.", "Wrong order."]] },
      { name: "plain", question: "A formal report for an international board. Best?", right: ["The complaints we received may be part of a larger problem.", "Yes: plain and clear."], wrong: [["The complaints are the tip of the iceberg, a double-edged sword.", "Stacked idioms."], ["The complaints are the top of the iceberg.", "Wrong idiom too."], ["Let's read between the lines of the iceberg.", "Mixed idioms."]] },
    ],
    speak: {
      prompt: "Listen, then say each line. Then say the plain version of each.",
      lines: ["Social media is a double-edged sword.", "The cost is the elephant in the room.", "Read between the lines: they're not interested.", "The builder cut corners.", "This is just the tip of the iceberg."],
    },
    orders: [
      { name: "ord1", question: "Put the words in order.", answers: ["It's a double-edged sword."], why: "Good and bad at once." },
      { name: "ord2", question: "Put the words in order.", answers: ["Don't cut corners on safety."], why: "*cut corners* = do it badly to save money." },
    ],
    message: {
      prompt: "A short opinion piece. Tap every sentence with a **wrong idiom** or **stacked idioms**. There are 4.",
      segments: [
        ok("Cheap online courses are everywhere.", "Correct.", true),
        err(1, "They are a double-sided sword.", "**a double-edged sword**."),
        err(2, "Many providers cut the corners on teaching quality.", "**cut corners**."),
        ok("Students often notice only when it's too late.", "Correct."),
        err(3, "The fees are the elephant of the room.", "**the elephant in the room**."),
        err(4, "It's the tip of the iceberg, a double-edged sword, so read between the lines!", "Stacked idioms: **This may be part of a bigger problem.**"),
      ],
      ideas: ["double-sided → double-edged", "cut the corners → cut corners", "elephant of the room → in the room", "stacked idioms → one or plain words"],
    },
    fixes: [
      { name: "fix1", question: "Correct the idiom and type it: *These problems are the top of the iceberg.*", answers: ["These problems are the tip of the iceberg.", "These problems are just the tip of the iceberg."], why: "*the tip of the iceberg*." },
      { name: "fix2", question: "Say it plainly and type it: *Mobile phones are a double-edged sword.*", answers: ["Mobile phones have good and bad sides.", "Mobile phones have both good and bad sides.", "Mobile phones are both good and bad.", "Mobile phones have advantages and disadvantages."], why: "*have good and bad sides*." },
    ],
    teach: {
      prompt: "Teach it: how do you decide whether to use an idiom?",
      model: "Ask who's listening, how formal it is, and whether the idiom adds something. With people still learning English, and in reports and official letters, plain words are better. In a talk or an opinion piece, one well-chosen idiom like a double-edged sword can sum up an idea vividly. Never stack several idioms in one sentence. Keep the exact words: a double-edged sword, the elephant in the room, cut corners, the tip of the iceberg. Often the plain word wins, and that's a good choice.",
    },
    exam: {
      sort: { question: "Idiom or plain words?", columns: ["idiom fits", "plain words better"], rows: [["a chat with a friend", 0], ["a report for the board", 1], ["an opinion talk at college", 0], ["an email to a supplier abroad", 1]], why: "Formal or international: plain words." },
      tap: { question: "Tap the wrong word in the idiom.", text: "The budget is the elephant [of] the room.", why: "*in the room*." },
      fix: { question: "Say it plainly and type it: *The builder cut corners.*", answers: ["The builder did the job cheaply and badly.", "The builder did a cheap, bad job.", "The builder did the work badly to save money.", "The builder saved money by doing a bad job."], why: "*did it cheaply and badly*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "judgement-idioms.p-sword",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*a double-edged sword* means:",
      "options": [
        {
          "text": "a fight",
          "feedback": "No."
        },
        {
          "text": "something only good",
          "feedback": "Half of it."
        },
        {
          "text": "something very sharp",
          "feedback": "Not literal."
        },
        {
          "text": "something with good and bad sides",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "judgement-idioms.p-elephant",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*the elephant in the room* means:",
      "options": [
        {
          "text": "a big problem nobody mentions",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a crowded room",
          "feedback": "No."
        },
        {
          "text": "a big person",
          "feedback": "No."
        },
        {
          "text": "a pet",
          "feedback": "Not literal."
        }
      ]
    },
    {
      "id": "judgement-idioms.p-lines",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*read between the lines* means:",
      "options": [
        {
          "text": "understand the hidden meaning",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "read very carefully, word by word",
          "feedback": "Not quite."
        },
        {
          "text": "skip lines",
          "feedback": "No."
        },
        {
          "text": "read aloud",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "judgement-idioms.p-corners",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "The company cut corners on safety.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The company cut corner on safety.",
          "feedback": "*corners*."
        },
        {
          "text": "The company cut the corners on safety.",
          "feedback": "No *the*."
        },
        {
          "text": "The company corners cut on safety.",
          "feedback": "Wrong order."
        }
      ]
    },
    {
      "id": "judgement-idioms.p-tip",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "These complaints are just the tip of the iceberg.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "These complaints are the iceberg tip only.",
          "feedback": "Not natural."
        },
        {
          "text": "These complaints are just the tip of an ice.",
          "feedback": "*the iceberg*."
        },
        {
          "text": "These complaints are just the top of the iceberg.",
          "feedback": "*tip*."
        }
      ]
    },
    {
      "id": "judgement-idioms.p-stack",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which sentence is best?",
      "options": [
        {
          "text": "Read between the lines of the double-edged elephant.",
          "feedback": "Mixed idioms."
        },
        {
          "text": "This is a double-edged sword and the tip of the iceberg.",
          "feedback": "Stacked idioms."
        },
        {
          "text": "This change has good and bad sides.",
          "correct": true,
          "feedback": "Yes: clear, no stacked idioms."
        },
        {
          "text": "The elephant cut corners in the room.",
          "feedback": "Mixed idioms."
        }
      ]
    },
    {
      "id": "judgement-idioms.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "Technology is a double-[sided] sword.",
      "explanation": "*double-edged*.",
      "form": "tap"
    },
    {
      "id": "judgement-idioms.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "Money is the elephant [of] the room.",
      "explanation": "*in the room*.",
      "form": "tap"
    },
    {
      "id": "judgement-idioms.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the extra word.",
      "text": "The builder cut [the] corners.",
      "explanation": "*cut corners*.",
      "form": "tap"
    },
    {
      "id": "judgement-idioms.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "This is only the [top] of the iceberg.",
      "explanation": "*tip*.",
      "form": "tap"
    },
    {
      "id": "judgement-idioms.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the second idiom that makes the sentence forced.",
      "text": "Social media is a double-edged sword and [the tip of the iceberg].",
      "explanation": "One idiom at a time.",
      "form": "tap"
    },
    {
      "id": "judgement-idioms.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the idiom that doesn't fit an international report.",
      "text": "Our supplier [cut corners], so quality fell.",
      "explanation": "*lowered standards to save money*.",
      "form": "tap"
    },
    {
      "id": "judgement-idioms.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which idiom?",
      "columns": [
        "a double-edged sword",
        "cut corners"
      ],
      "rows": [
        {
          "label": "good and bad sides",
          "answer": [
            0
          ]
        },
        {
          "label": "do it badly to save money",
          "answer": [
            1
          ]
        },
        {
          "label": "both helps and hurts",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Idiom meanings.",
      "form": "table"
    },
    {
      "id": "judgement-idioms.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which idiom?",
      "columns": [
        "the elephant in the room",
        "read between the lines",
        "the tip of the iceberg"
      ],
      "rows": [
        {
          "label": "a big unmentioned problem",
          "answer": [
            0
          ]
        },
        {
          "label": "find the hidden meaning",
          "answer": [
            1
          ]
        },
        {
          "label": "a small part of a big problem",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Idiom meanings.",
      "form": "table"
    },
    {
      "id": "judgement-idioms.p-sort-d",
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
          "label": "an opinion talk at college",
          "answer": [
            0
          ]
        },
        {
          "label": "a report for an international board",
          "answer": [
            1
          ]
        },
        {
          "label": "a debate with friends",
          "answer": [
            0
          ]
        },
        {
          "label": "a letter to a government office",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Judge your listener.",
      "form": "table"
    },
    {
      "id": "judgement-idioms.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the idiom and type it: *It's a double-sided sword.*",
      "fields": [
        {
          "answers": [
            "It's a double-edged sword.",
            "It is a double-edged sword."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*double-edged*.",
      "form": "fix"
    },
    {
      "id": "judgement-idioms.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "It's the tip of the iceberg."
      ],
      "explanation": "A small part of a bigger problem.",
      "form": "fix"
    },
    {
      "id": "judgement-idioms.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the idiom and type it: *They cut the corners on quality.*",
      "fields": [
        {
          "answers": [
            "They cut corners on quality."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*cut corners*.",
      "form": "fix"
    },
    {
      "id": "judgement-idioms.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Say it plainly and type it: *Cost is the elephant in the room.*",
      "fields": [
        {
          "answers": [
            "Cost is the problem nobody is talking about.",
            "Cost is the big problem nobody mentions.",
            "Nobody is talking about the cost.",
            "Cost is a big problem that nobody mentions."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Plain meaning.",
      "form": "fix"
    },
    {
      "id": "judgement-idioms.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "The builder cut corners on safety."
      ],
      "explanation": "*cut corners*.",
      "form": "fix"
    },
    {
      "id": "judgement-idioms.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Rewrite without stacked idioms and type it: *This is a double-edged sword and the tip of the iceberg.*",
      "fields": [
        {
          "answers": [
            "This has good and bad sides, and it may be part of a bigger problem.",
            "This has good and bad sides and may be part of a bigger problem.",
            "This is a double-edged sword, and it may be part of a bigger problem."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "One idiom or none.",
      "form": "fix"
    },
    {
      "id": "judgement-idioms.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What do *cut corners* and *the tip of the iceberg* mean? [2]",
      "modelAnswer": "Cut corners means do something badly to save time or money.\nThe tip of the iceberg means a small part of a much bigger problem.",
      "form": "short"
    },
    {
      "id": "judgement-idioms.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two situations where plain words are better than an idiom. [2]",
      "modelAnswer": "A formal report or official letter.\nTalking to someone who is still learning English.",
      "form": "short"
    },
    {
      "id": "judgement-idioms.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What three questions help you decide whether to use an idiom? [3]",
      "modelAnswer": "Who is listening, and will they know the idiom?\nHow formal is the situation?\nDoes the idiom add something the plain words don't?",
      "form": "short"
    },
  ],
  // practice-bank:end
};

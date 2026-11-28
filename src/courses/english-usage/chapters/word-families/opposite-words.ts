import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 17 (Say it better: everyday upgrades). Making opposites with un-, dis-, in-, im-, il-, ir-, mis- and -less.

export const oppositeWords: Topic = {
  id: "opposite-words",
  ...usageLesson("opposite-words", {
    title: "Opposites: unhappy, dishonest, impossible",
    summary: "Making opposites with a small start or ending: un- (unhappy, unfair), dis- (dishonest, disagree), in- (incorrect), im- before p and m (impossible, impatient), il- before l (illegal), ir- before r (irregular), mis- for wrongly (misunderstand) and -less for without (careless); and slips like unpossible, unhonest, inpatient, unlegal, I am not agree for I disagree, and unlike for dislike.",
    notes: [
      {
        heading: "Opposites from one word",
        text: "Add a small start (a **prefix**) to make the opposite:\n- **un-**: happy → **unhappy**, fair → **unfair**, usual → **unusual**, able → **unable**\n- **dis-**: honest → **dishonest**, agree → **disagree**, like → **dislike**, appear → **disappear**\n- **in-**: correct → **incorrect**, complete → **incomplete**, convenient → **inconvenient**",
      },
      {
        heading: "in- changes before p, m, l and r",
        text: "- before **p** or **m** → **im-**: possible → **impossible**, patient → **impatient**, mature → **immature**\n- before **l** → **il-**: legal → **illegal**, logical → **illogical**\n- before **r** → **ir-**: regular → **irregular**, responsible → **irresponsible**\nThis is a strong pattern, not a law: check a new word in a dictionary.",
      },
      {
        heading: "mis- and -less",
        text: "- **mis-** = wrongly: understand → **misunderstand**, spell → **misspell**, use → **misuse**\n- **-less** = without (often the opposite of **-ful**): careful → **careless**, useful → **useless**, helpful → **helpless**",
      },
      {
        heading: "Careful pairs",
        tone: "tip",
        text: "- **dislike** = not like; **unlike** = different from (*Unlike my brother, I love maths.*)\n- **disagree** is a verb: *I **disagree**.* Not *I am not agree* or *I am disagree*.\n- **helpless** means *unable to help yourself*, not *not helpful*: say **unhelpful** for a shop assistant who won't help.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *It's unpossible.* → **It's impossible.**\n- *He is unhonest.* → **He is dishonest.**\n- *Don't be so inpatient.* → **Don't be so impatient.**\n- *Parking here is unlegal.* → **Parking here is illegal.**\n- *I am not agree with you.* → **I disagree with you.** / **I don't agree with you.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "un- / dis- / in-", meaning: "unhappy, dishonest, incorrect." },
        { term: "im- / il- / ir-", meaning: "Before p, m / l / r: impossible, illegal, irregular." },
        { term: "mis-", meaning: "Wrongly: misunderstand." },
        { term: "-less", meaning: "Without: careless." },
      ],
      points: ["im- before p and m.", "dislike = not like; unlike = different from.", "I disagree (not I am not agree)."],
      mistakes: ["unpossible", "unhonest", "inpatient", "unlegal", "I am not agree"],
      tip: "Learn a word and its opposite together: possible, impossible.",
    },
    choose: [
      { name: "impossible", question: "The opposite of *possible*:", right: ["impossible", "Yes: *im-* before *p*."], wrong: [["unpossible", "*impossible*."], ["inpossible", "*im-* before *p*."], ["dispossible", "Not a word."]] },
      { name: "dishonest", question: "The opposite of *honest*:", right: ["dishonest", "Yes."], wrong: [["unhonest", "*dishonest*."], ["inhonest", "*dishonest*."], ["imhonest", "*dishonest*."]] },
      { name: "disagree", question: "Which is correct?", right: ["I disagree with that plan.", "Yes."], wrong: [["I am not agree with that plan.", "*I disagree* / *I don't agree*."], ["I am disagree with that plan.", "No *am*."], ["I unagree with that plan.", "*disagree*."]] },
    ],
    speak: {
      prompt: "Listen, then say each word pair.",
      lines: ["possible, impossible", "honest, dishonest", "legal, illegal", "regular, irregular", "careful, careless"],
    },
    orders: [
      { name: "ord1", question: "Put the words in order.", answers: ["Parking here is illegal."], why: "*il-* before *l*." },
      { name: "ord2", question: "Put the words in order.", answers: ["I'm sorry, I misunderstood you."], why: "*mis-* = wrongly." },
    ],
    message: {
      prompt: "A complaint to a building society. Tap every sentence with a **wrong opposite**. There are 4.",
      segments: [
        ok("Dear Secretary,", "Correct.", true),
        err(1, "Parking in front of the gate is unlegal.", "**illegal**."),
        err(2, "Some drivers are very unresponsible and block the exit.", "**irresponsible**."),
        err(3, "The guard was unhelpless when I asked for help.", "**unhelpful**."),
        ok("Last week, an ambulance could not get in.", "Correct."),
        err(4, "It is unpossible to ignore this.", "**impossible**."),
        ok("Please act soon. Regards, Meera", "Correct.", true),
      ],
      ideas: ["unlegal → illegal", "unresponsible → irresponsible", "unhelpless → unhelpful", "unpossible → impossible"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *That is unpossible.*", answers: ["That is impossible.", "That's impossible."], why: "*impossible*." },
      { name: "fix2", question: "Correct the sentence and type it: *I am not agree with him.*", answers: ["I disagree with him.", "I don't agree with him.", "I do not agree with him."], why: "*disagree* / *don't agree*." },
    ],
    teach: {
      prompt: "Teach it: how do you make opposites in English?",
      model: "Add a prefix. Un- makes unhappy and unfair; dis- makes dishonest and disagree; in- makes incorrect. In- changes before some letters: im- before p and m (impossible, impatient), il- before l (illegal), ir- before r (irregular). Mis- means wrongly (misunderstand), and the ending -less means without (careless). Dislike means not like, but unlike means different from. Say I disagree, not I am not agree.",
    },
    exam: {
      sort: { question: "Which start makes the opposite?", columns: ["im-", "il-", "ir-"], rows: [["___possible", 0], ["___legal", 1], ["___regular", 2], ["___patient", 0]], why: "im- before p, il- before l, ir- before r." },
      tap: { question: "Tap the wrong word.", text: "The shopkeeper was [unhonest] about the price.", why: "*dishonest*." },
      fix: { question: "Correct the sentence and type it: *Don't be so inpatient.*", answers: ["Don't be so impatient.", "Do not be so impatient."], why: "*im-* before *p*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "opposite-words.p-unhappy",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The opposite of *happy*:",
      "options": [
        {
          "text": "inhappy",
          "feedback": "*unhappy*."
        },
        {
          "text": "imhappy",
          "feedback": "*unhappy*."
        },
        {
          "text": "unhappy",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "dishappy",
          "feedback": "*unhappy*."
        }
      ]
    },
    {
      "id": "opposite-words.p-illegal",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The opposite of *legal*:",
      "options": [
        {
          "text": "unlegal",
          "feedback": "*illegal*."
        },
        {
          "text": "inlegal",
          "feedback": "*illegal*."
        },
        {
          "text": "illegal",
          "correct": true,
          "feedback": "Yes: *il-* before *l*."
        },
        {
          "text": "dislegal",
          "feedback": "*illegal*."
        }
      ]
    },
    {
      "id": "opposite-words.p-irregular",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The opposite of *regular*:",
      "options": [
        {
          "text": "inregular",
          "feedback": "*irregular*."
        },
        {
          "text": "disregular",
          "feedback": "*irregular*."
        },
        {
          "text": "irregular",
          "correct": true,
          "feedback": "Yes: *ir-* before *r*."
        },
        {
          "text": "unregular",
          "feedback": "*irregular*."
        }
      ]
    },
    {
      "id": "opposite-words.p-impatient",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Don't be unpatient; the doctor is coming.",
          "feedback": "*impatient*."
        },
        {
          "text": "Don't be impatient; the doctor is coming.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Don't be inpatient; the doctor is coming.",
          "feedback": "*im-* before *p*."
        },
        {
          "text": "Don't be dispatient; the doctor is coming.",
          "feedback": "*impatient*."
        }
      ]
    },
    {
      "id": "opposite-words.p-unlike",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*___ my sister, I hate shopping.* (I'm different from her)",
      "options": [
        {
          "text": "Not like",
          "feedback": "Not natural here."
        },
        {
          "text": "Unlike",
          "correct": true,
          "feedback": "Yes: *unlike* = different from."
        },
        {
          "text": "Dislike",
          "feedback": "That means not like."
        },
        {
          "text": "Inlike",
          "feedback": "Not a word."
        }
      ]
    },
    {
      "id": "opposite-words.p-misunderstand",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*Sorry, I think you ___ me.* (understood me wrongly)",
      "options": [
        {
          "text": "disunderstood",
          "feedback": "*misunderstood*."
        },
        {
          "text": "misunderstood",
          "correct": true,
          "feedback": "Yes: *mis-* = wrongly."
        },
        {
          "text": "ununderstood",
          "feedback": "Not a word."
        },
        {
          "text": "non-understood",
          "feedback": "Not a word."
        }
      ]
    },
    {
      "id": "opposite-words.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "It's [unpossible] to finish today.",
      "explanation": "*impossible*.",
      "form": "tap"
    },
    {
      "id": "opposite-words.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "He was [unhonest] with us.",
      "explanation": "*dishonest*.",
      "form": "tap"
    },
    {
      "id": "opposite-words.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "Parking on the footpath is [unlegal].",
      "explanation": "*illegal*.",
      "form": "tap"
    },
    {
      "id": "opposite-words.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong words.",
      "text": "I [am not agree] with this rule.",
      "explanation": "*disagree* / *don't agree*.",
      "form": "tap"
    },
    {
      "id": "opposite-words.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "Leaving the gas on was very [unresponsible].",
      "explanation": "*irresponsible*.",
      "form": "tap"
    },
    {
      "id": "opposite-words.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word: the shop assistant wouldn't help.",
      "text": "The shop assistant was [helpless] and rude.",
      "explanation": "*unhelpful*.",
      "form": "tap"
    },
    {
      "id": "opposite-words.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "un- or dis-?",
      "columns": [
        "un-",
        "dis-"
      ],
      "rows": [
        {
          "label": "___happy",
          "answer": [
            0
          ]
        },
        {
          "label": "___honest",
          "answer": [
            1
          ]
        },
        {
          "label": "___fair",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "unhappy, unfair; dishonest.",
      "form": "table"
    },
    {
      "id": "opposite-words.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "im-, il- or ir-?",
      "columns": [
        "im-",
        "il-",
        "ir-"
      ],
      "rows": [
        {
          "label": "___possible",
          "answer": [
            0
          ]
        },
        {
          "label": "___legal",
          "answer": [
            1
          ]
        },
        {
          "label": "___regular",
          "answer": [
            2
          ]
        },
        {
          "label": "___mature",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "im- before p, m; il- before l; ir- before r.",
      "form": "table"
    },
    {
      "id": "opposite-words.p-sort-d",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Which word fits?",
      "columns": [
        "dislike",
        "unlike",
        "misunderstand"
      ],
      "rows": [
        {
          "label": "not like",
          "answer": [
            0
          ]
        },
        {
          "label": "different from",
          "answer": [
            1
          ]
        },
        {
          "label": "understand wrongly",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Careful pairs.",
      "form": "table"
    },
    {
      "id": "opposite-words.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *That's unpossible.*",
      "fields": [
        {
          "answers": [
            "That's impossible.",
            "That is impossible."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*impossible*.",
      "form": "fix"
    },
    {
      "id": "opposite-words.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "That answer is incorrect."
      ],
      "explanation": "*in-* + *correct*.",
      "form": "fix"
    },
    {
      "id": "opposite-words.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *He is very unhonest.*",
      "fields": [
        {
          "answers": [
            "He is very dishonest.",
            "He's very dishonest."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*dishonest*.",
      "form": "fix"
    },
    {
      "id": "opposite-words.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *I am not agree with the price.*",
      "fields": [
        {
          "answers": [
            "I disagree with the price.",
            "I don't agree with the price.",
            "I do not agree with the price."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*disagree*.",
      "form": "fix"
    },
    {
      "id": "opposite-words.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "I'm sorry, I misunderstood the question."
      ],
      "explanation": "*mis-* = wrongly.",
      "form": "fix"
    },
    {
      "id": "opposite-words.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *Some of these verbs are unregular.*",
      "fields": [
        {
          "answers": [
            "Some of these verbs are irregular."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*irregular*.",
      "form": "fix"
    },
    {
      "id": "opposite-words.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give the opposites of *possible* and *honest*. [2]",
      "modelAnswer": "The opposite of possible is impossible.\nThe opposite of honest is dishonest.",
      "form": "short"
    },
    {
      "id": "opposite-words.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "When does *in-* change to *im-*, *il-* or *ir-*? Give one example. [2]",
      "modelAnswer": "Im- before p and m, il- before l, and ir- before r.\nFor example: possible becomes impossible.",
      "form": "short"
    },
    {
      "id": "opposite-words.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain the difference between *dislike* and *unlike*, and correct *I am not agree*. [3]",
      "modelAnswer": "Dislike means not like: I dislike noise.\nUnlike means different from: Unlike my brother, I love maths.\nI am not agree becomes I disagree or I don't agree.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

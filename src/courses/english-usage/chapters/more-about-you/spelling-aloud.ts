import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 0 (Start here: the basics), gap check 2. Spelling aloud: names and email addresses.

export const spellingAloud: Topic = {
  id: "spelling-aloud",
  ...usageLesson("spelling-aloud", {
    title: "Spelling it out: names and email addresses",
    summary: "Spelling your name, address and email aloud on the phone or at a counter: the letters that are easy to mix up (A / E / I, B / P / V, G / J, M / N), double letters (double L), saying letters with a word (B for Bombay, P for Pune), and saying email addresses (at, dot, underscore, hyphen, all one word, capital letters), with practice listening to an address spelt aloud.",
    notes: [
      {
        heading: "Letters people mix up",
        text: "Say these slowly and clearly:\n- **A** (ay), **E** (ee), **I** (eye)\n- **B**, **P**, **V** (vee)\n- **G** (jee), **J** (jay)\n- **M** (em), **N** (en)\n- **H** is *aitch*, **W** is *double-u*, **Z** is *zed* (British; Americans say *zee*)",
      },
      {
        heading: "Make it clear",
        text: "- Double letters: **double L, double S**: *Ramesh Pillai: P, I, double L, A, I.*\n- Add a word for a confusing letter: **B for Bombay, P for Pune, M for Mumbai, N for Nagpur.**\n- Pause between groups: *S, U, N... I, T, A.*\n- Ask them to read it back: **Could you read that back to me, please?**",
      },
      {
        heading: "Email addresses",
        text: "- **@** = *at*\n- **.** = *dot*\n- **_** = *underscore*\n- **-** = *hyphen* (or *dash*)\n- Say **all one word**, **all small letters**, or **capital S** if needed.\n*anu.k_2003@mailbox.in* → **anu, dot, k, underscore, two zero zero three, at mailbox, dot, i, n.**",
      },
      {
        heading: "Asking someone to spell",
        text: "- **Could you spell that, please?**\n- **Is that B for Bombay or P for Pune?**\n- **Was that one L or double L?**\n- **Sorry, is it a dot or an underscore?**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- Spelling too fast, without pauses\n- *L L* → **double L**\n- *full stop* in an email → **dot**\n- *at the rate* for @ → **at**\n- Not checking: always ask them to read it back",
      },
    ],
    sheet: {
      definitions: [{ term: "underscore", meaning: "The _ sign in an email address." }],
      points: ["Slow, with pauses; double L; B for Bombay.", "@ at, . dot, _ underscore, - hyphen.", "Ask them to read it back."],
      mistakes: ["*at the rate*", "*full stop* in an email", "spelling too fast"],
      tip: "*Could you read that back to me, please?*",
    },
    listen: {
      title: "Spelling an email address",
      intro: "Play the call. Write down the name and the email address you hear.",
      rate: 0.8,
      lines: [
        "Clerk: Could you spell your surname, please?",
        "Divya: Yes. It's Menon. M for Mumbai, E, N for Nagpur, O, N for Nagpur.",
        "Clerk: Thank you. And your email address?",
        "Divya: It's divya, underscore, menon, at mailbox, dot, i, n. All small letters.",
        "Clerk: Let me read that back: divya underscore menon at mailbox dot i n.",
        "Divya: That's right. Thank you.",
      ],
    },
    choose: [
      { name: "surname", question: "How is Divya's surname spelt?", right: ["MENON", "Yes."], wrong: [["MENNON", "Only one N in the middle."], ["NEMON", "M first."], ["MENAN", "O, not A."]] },
      { name: "email", question: "What is her email address?", right: ["divya_menon@mailbox.in", "Yes."], wrong: [["divya.menon@mailbox.in", "She said underscore, not dot."], ["divyamenon@mailbox.com", "Underscore, and .in."], ["divya-menon@mailbox.in", "Underscore, not hyphen."]] },
      { name: "at", question: "How do you say @ in an email address?", right: ["at", "Yes."], wrong: [["at the rate", "Just *at*."], ["about", "No."], ["circle a", "No."]] },
    ],
    fixes: [
      { name: "spell", question: "Make it polite and type it: *Spell it.*", answers: ["Could you spell that, please?", "Could you spell it, please?", "Could you please spell that?", "Could you please spell it?"], why: "*Could you spell that, please?*" },
    ],
    orders: [
      { name: "read-back", question: "Put the words in order.", answers: ["Could you read that back to me, please?"], why: "Check what they wrote." },
    ],
    teach: {
      prompt: "Teach it: how do you spell your name or email address aloud clearly?",
      model: "Spell slowly, with pauses between groups of letters. Say double L for two Ls, and add a word for letters people mix up: B for Bombay, P for Pune, M for Mumbai, N for Nagpur. In an email address, @ is at, a full stop is dot, _ is underscore and - is hyphen; say all small letters if that helps. Then ask them to read it back to you.",
    },
    exam: {
      sort: { question: "Match the sign to the word.", columns: ["at", "dot", "underscore"], rows: [["@", 0], [".", 1], ["_", 2]], why: "Email words." },
      tap: { question: "Tap the mistake.", text: "My email is anu [at the rate] mailbox dot in.", why: "Just *at*." },
      fix: { question: "Type how you say two Ls together: *___ L* (one word).", answers: ["double", "Double"], why: "*double L*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "spelling-aloud.p-at",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How do you say @ in an email address?",
      "options": [
        {
          "text": "at the rate",
          "feedback": "Just *at*."
        },
        {
          "text": "a circle",
          "feedback": "No."
        },
        {
          "text": "about",
          "feedback": "No."
        },
        {
          "text": "at",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "spelling-aloud.p-dot",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How do you say the . in *gmail.com*?",
      "options": [
        {
          "text": "point",
          "feedback": "Not in emails."
        },
        {
          "text": "dot",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "full stop",
          "feedback": "Not in emails."
        },
        {
          "text": "period",
          "feedback": "Not in emails."
        }
      ]
    },
    {
      "id": "spelling-aloud.p-double",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "How do you say *ll* in *Pillai*?",
      "options": [
        {
          "text": "L, L",
          "feedback": "Say *double L*."
        },
        {
          "text": "double L",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "two L",
          "feedback": "No."
        },
        {
          "text": "big L",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "spelling-aloud.p-bp",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The listener can't tell if you said B or P. What helps?",
      "options": [
        {
          "text": "giving up",
          "feedback": "No."
        },
        {
          "text": "saying it faster",
          "feedback": "Slower."
        },
        {
          "text": "shouting",
          "feedback": "No."
        },
        {
          "text": "B for Bombay",
          "correct": true,
          "feedback": "Yes: a word for the letter."
        }
      ]
    },
    {
      "id": "spelling-aloud.p-underscore",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The _ sign in an email is:",
      "options": [
        {
          "text": "down",
          "feedback": "No."
        },
        {
          "text": "dash",
          "feedback": "That's -."
        },
        {
          "text": "line",
          "feedback": "No."
        },
        {
          "text": "underscore",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "spelling-aloud.p-check",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "After spelling your email aloud, what should you ask?",
      "options": [
        {
          "text": "nothing",
          "feedback": "Always check."
        },
        {
          "text": "Could you read that back to me, please?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Okay?",
          "feedback": "Doesn't check."
        },
        {
          "text": "Did you hear?",
          "feedback": "Doesn't check."
        }
      ]
    },
    {
      "id": "spelling-aloud.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "My email is ravi [at the rate] mailbox dot in.",
      "explanation": "Just *at*.",
      "form": "tap"
    },
    {
      "id": "spelling-aloud.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word for the sign.",
      "text": "anu [full stop] k at mailbox dot in",
      "explanation": "*dot*.",
      "form": "tap"
    },
    {
      "id": "spelling-aloud.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the clearer way to say two Ls.",
      "text": "P, I, [double L], A, I.",
      "explanation": "*double L*.",
      "form": "tap"
    },
    {
      "id": "spelling-aloud.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that makes the letter clear.",
      "text": "Is that B for [Bombay]?",
      "explanation": "A word for the letter.",
      "form": "tap"
    },
    {
      "id": "spelling-aloud.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the polite request.",
      "text": "Sorry, [could you spell that, please]?",
      "explanation": "Polite.",
      "form": "tap"
    },
    {
      "id": "spelling-aloud.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the sign word.",
      "text": "ravi [underscore] nair at mailbox dot in",
      "explanation": "*underscore* = _.",
      "form": "tap"
    },
    {
      "id": "spelling-aloud.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Match the sign.",
      "columns": [
        "at",
        "dot",
        "underscore"
      ],
      "rows": [
        {
          "label": "@",
          "answer": [
            0
          ]
        },
        {
          "label": ".",
          "answer": [
            1
          ]
        },
        {
          "label": "_",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Email words.",
      "form": "table"
    },
    {
      "id": "spelling-aloud.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Helps or doesn't help?",
      "columns": [
        "helps",
        "doesn't help"
      ],
      "rows": [
        {
          "label": "pausing between groups",
          "answer": [
            0
          ]
        },
        {
          "label": "spelling very fast",
          "answer": [
            1
          ]
        },
        {
          "label": "M for Mumbai",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Slow and clear.",
      "form": "table"
    },
    {
      "id": "spelling-aloud.p-sort-d",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Letters people often mix up: which pair?",
      "columns": [
        "B / P",
        "M / N",
        "G / J"
      ],
      "rows": [
        {
          "label": "Bombay or Pune?",
          "answer": [
            0
          ]
        },
        {
          "label": "Mumbai or Nagpur?",
          "answer": [
            1
          ]
        },
        {
          "label": "jee or jay?",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Mixed-up letters.",
      "form": "table"
    },
    {
      "id": "spelling-aloud.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type how you say two Ls together: *___ L* (one word).",
      "fields": [
        {
          "answers": [
            "double"
          ],
          "format": "text"
        }
      ],
      "explanation": "*double L*.",
      "form": "fix"
    },
    {
      "id": "spelling-aloud.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Could you spell your name, please?"
      ],
      "explanation": "Asking someone to spell.",
      "form": "fix"
    },
    {
      "id": "spelling-aloud.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it polite and type it: *Spell it.*",
      "fields": [
        {
          "answers": [
            "Could you spell that, please?",
            "Could you spell it, please?",
            "Could you please spell that?",
            "Could you please spell it?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Could you spell that, please?*",
      "form": "fix"
    },
    {
      "id": "spelling-aloud.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the word you say for @.",
      "fields": [
        {
          "answers": [
            "at"
          ],
          "format": "text"
        }
      ],
      "explanation": "*at*.",
      "form": "fix"
    },
    {
      "id": "spelling-aloud.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Is that B for Bombay or P for Pune?"
      ],
      "explanation": "Checking a letter.",
      "form": "fix"
    },
    {
      "id": "spelling-aloud.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type the word you say for _ in an email.",
      "fields": [
        {
          "answers": [
            "underscore"
          ],
          "format": "text"
        }
      ],
      "explanation": "*underscore*.",
      "form": "fix"
    },
    {
      "id": "spelling-aloud.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How do you say @ and . in an email address? [2]",
      "modelAnswer": "The @ sign is said as at.\nThe . is said as dot, not full stop.",
      "form": "short"
    },
    {
      "id": "spelling-aloud.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two ways to make spelling aloud clearer. [2]",
      "modelAnswer": "Spell slowly, with pauses, and say double L.\nAdd a word for confusing letters: B for Bombay.",
      "form": "short"
    },
    {
      "id": "spelling-aloud.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Spell this aloud in words: ravi_k@mailbox.in [3]",
      "modelAnswer": "ravi, then underscore, then k.\nThen at, then mailbox.\nThen dot, then i, n.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

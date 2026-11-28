import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 0 (Start here: the basics), gap check 2. Ravi's phone: 's, s' and whose.

export const possessiveS: Topic = {
  id: "possessive-s",
  ...usageLesson("possessive-s", {
    title: "Ravi's phone: 's and whose",
    summary: "Saying who something belongs to: a name or person + 's (Ravi's phone, my sister's wedding, the manager's office), plural s' (my parents' house), irregular plurals + 's (the children's school), whose for questions (Whose bag is this? It's Anu's.), and slips like the phone of Ravi, my sister wedding, Ravi phone and Who's bag.",
    notes: [
      {
        heading: "Person + 's",
        text: "Put **'s** after the person, then the thing:\n- **Ravi's** phone (the phone belongs to Ravi)\n- my **sister's** wedding\n- the **manager's** office\n- **Anu's** brother\nThe person comes **first**: not *the phone of Ravi*.",
      },
      {
        heading: "More than one person: s'",
        text: "When the word already ends in -s because it's plural, add only **'**:\n- my **parents'** house (two parents)\n- the **students'** results\nIrregular plurals take **'s**: the **children's** school, the **women's** team, **people's** opinions.",
      },
      {
        heading: "Whose?",
        text: "To ask who owns something:\n- **Whose** bag is this? → *It's **Anu's**.* / *It's **mine**.*\n- **Whose** turn is it?\nDon't confuse **whose** (owner) with **who's** (who is): *Who's coming?*",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *the phone of Ravi* → **Ravi's phone**\n- *my sister wedding* → **my sister's wedding**\n- *Ravi phone is new* → **Ravi's phone is new**\n- *my parent's house* (two parents) → **my parents' house**\n- *Who's bag is this?* → **Whose bag is this?**",
      },
    ],
    sheet: {
      definitions: [{ term: "'s", meaning: "Shows who something belongs to: *Ravi's phone*." }],
      points: ["Person + 's + thing.", "Plural -s: add ' only (parents').", "Whose = who owns; who's = who is."],
      mistakes: ["the phone of Ravi", "my sister wedding", "Who's bag?"],
      tip: "Owner first, then 's, then the thing.",
    },
    choose: [
      { name: "order", question: "Which is natural?", right: ["my brother's car", "Yes."], wrong: [["the car of my brother", "Not natural for people."], ["my brother car", "Needs 's."], ["my car's brother", "Wrong order."]] },
      { name: "parents", question: "Your father and mother own a house. Which is correct?", right: ["my parents' house", "Yes: plural, add '."], wrong: [["my parent's house", "That's one parent."], ["my parents's house", "Just '."], ["my parents house", "Needs '."]] },
      { name: "whose", question: "___ phone is ringing?", right: ["Whose", "Yes: asking about the owner."], wrong: [["Who's", "That's *who is*."], ["Who", "Needs *whose*."], ["Which's", "No."]] },
    ],
    fixes: [
      { name: "wedding", question: "Correct it and type it: *I'm going to my sister wedding.*", answers: ["I'm going to my sister's wedding.", "I am going to my sister's wedding."], why: "*sister's*." },
      { name: "of", question: "Make it natural and type it: *The bike of Arjun is red.*", answers: ["Arjun's bike is red."], why: "*Arjun's bike*." },
    ],
    teach: {
      prompt: "Teach it: how do you say who something belongs to?",
      model: "Put 's after the person, then the thing: Ravi's phone, my sister's wedding. If the word is a plural ending in s, add only an apostrophe: my parents' house. Irregular plurals take 's: the children's school. To ask about the owner, use whose: Whose bag is this? It's Anu's. Don't say the phone of Ravi or my sister wedding, and don't confuse whose with who's, which means who is.",
    },
    exam: {
      sort: { question: "Correct or wrong?", columns: ["correct", "wrong"], rows: [["Meera's phone", 0], ["the phone of Meera", 1], ["the children's room", 0], ["my friend house", 1]], why: "Owner + 's." },
      tap: { question: "Tap the mistake.", text: "[Who's] umbrella is this?", why: "*Whose*." },
      fix: { question: "Type the owner form: *the office of the manager* → *the ___ office* (one word).", answers: ["manager's"], why: "*manager's*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "possessive-s.p-ravi",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The phone belongs to Ravi. Which is natural?",
      "options": [
        {
          "text": "the phone of Ravi",
          "feedback": "Not natural for people."
        },
        {
          "text": "Ravi's phone",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Ravi phone",
          "feedback": "Needs 's."
        },
        {
          "text": "phone's Ravi",
          "feedback": "Wrong order."
        }
      ]
    },
    {
      "id": "possessive-s.p-parents",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The house belongs to your mother and father. Which is correct?",
      "options": [
        {
          "text": "my parent house",
          "feedback": "Needs 's."
        },
        {
          "text": "my parents' house",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "my parents's house",
          "feedback": "Just '."
        },
        {
          "text": "my parent's house",
          "feedback": "One parent."
        }
      ]
    },
    {
      "id": "possessive-s.p-children",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "the children school",
          "feedback": "Needs 's."
        },
        {
          "text": "the childrens school",
          "feedback": "No."
        },
        {
          "text": "the children's school",
          "correct": true,
          "feedback": "Yes: irregular plural + 's."
        },
        {
          "text": "the childrens' school",
          "feedback": "*children* + 's."
        }
      ]
    },
    {
      "id": "possessive-s.p-whose",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which asks about the owner?",
      "options": [
        {
          "text": "Who's bag is this?",
          "feedback": "*Who's* = who is."
        },
        {
          "text": "Who bag is this?",
          "feedback": "No."
        },
        {
          "text": "Whose bag is this?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Which's bag is this?",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "possessive-s.p-whos",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*Who's coming tonight?* means:",
      "options": [
        {
          "text": "Who has come?",
          "feedback": "Not here."
        },
        {
          "text": "Who is coming tonight?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Whose thing is coming?",
          "feedback": "No."
        },
        {
          "text": "Who was coming?",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "possessive-s.p-answer",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*Whose jacket is this?* — It belongs to Anu. Short answer?",
      "options": [
        {
          "text": "It's Anu.",
          "feedback": "Needs 's."
        },
        {
          "text": "Anu's it is.",
          "feedback": "Odd."
        },
        {
          "text": "It's of Anu.",
          "feedback": "No."
        },
        {
          "text": "It's Anu's.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "possessive-s.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "This is [my brother car].",
      "explanation": "*my brother's car*.",
      "form": "tap"
    },
    {
      "id": "possessive-s.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "[Who's] book is this?",
      "explanation": "*Whose*.",
      "form": "tap"
    },
    {
      "id": "possessive-s.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the unnatural phrase.",
      "text": "I met [the mother of Ravi] at the market.",
      "explanation": "*Ravi's mother*.",
      "form": "tap"
    },
    {
      "id": "possessive-s.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the mistake.",
      "text": "We stayed at [my grandparent's] house. (two grandparents)",
      "explanation": "*grandparents'*.",
      "form": "tap"
    },
    {
      "id": "possessive-s.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the mistake.",
      "text": "The [womens'] team won.",
      "explanation": "*women's*.",
      "form": "tap"
    },
    {
      "id": "possessive-s.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the mistake.",
      "text": "I'm going to [my sister] wedding next week.",
      "explanation": "*my sister's wedding*.",
      "form": "tap"
    },
    {
      "id": "possessive-s.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Correct or wrong?",
      "columns": [
        "correct",
        "wrong"
      ],
      "rows": [
        {
          "label": "Anu's bag",
          "answer": [
            0
          ]
        },
        {
          "label": "Anu bag",
          "answer": [
            1
          ]
        },
        {
          "label": "my friend's house",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Owner + 's.",
      "form": "table"
    },
    {
      "id": "possessive-s.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Whose or who's?",
      "columns": [
        "whose (owner)",
        "who's (who is)"
      ],
      "rows": [
        {
          "label": "___ car is that?",
          "answer": [
            0
          ]
        },
        {
          "label": "___ calling?",
          "answer": [
            1
          ]
        },
        {
          "label": "___ turn is it?",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Owner or who is.",
      "form": "table"
    },
    {
      "id": "possessive-s.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Correct or wrong?",
      "columns": [
        "correct",
        "wrong"
      ],
      "rows": [
        {
          "label": "my parents' room",
          "answer": [
            0
          ]
        },
        {
          "label": "the children's toys",
          "answer": [
            0
          ]
        },
        {
          "label": "the students's results",
          "answer": [
            1
          ]
        },
        {
          "label": "the peoples' choice",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Plural -s: '; irregular: 's.",
      "form": "table"
    },
    {
      "id": "possessive-s.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the owner form: *the office of the manager* → *the ___ office* (one word).",
      "fields": [
        {
          "answers": [
            "manager's"
          ],
          "format": "text"
        }
      ],
      "explanation": "*manager's*.",
      "form": "fix"
    },
    {
      "id": "possessive-s.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "This is my brother's car."
      ],
      "explanation": "Owner + 's.",
      "form": "fix"
    },
    {
      "id": "possessive-s.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *I'm going to my sister wedding.*",
      "fields": [
        {
          "answers": [
            "I'm going to my sister's wedding.",
            "I am going to my sister's wedding."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*sister's*.",
      "form": "fix"
    },
    {
      "id": "possessive-s.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it natural and type it: *The bike of Arjun is red.*",
      "fields": [
        {
          "answers": [
            "Arjun's bike is red."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Arjun's bike*.",
      "form": "fix"
    },
    {
      "id": "possessive-s.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Whose turn is it to cook?"
      ],
      "explanation": "Asking about the owner.",
      "form": "fix"
    },
    {
      "id": "possessive-s.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct it and type it: *Who's umbrella is this?*",
      "fields": [
        {
          "answers": [
            "Whose umbrella is this?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Whose*.",
      "form": "fix"
    },
    {
      "id": "possessive-s.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How do you show that a phone belongs to Ravi? [2]",
      "modelAnswer": "Put 's after the person: Ravi's phone.\nNot: the phone of Ravi.",
      "form": "short"
    },
    {
      "id": "possessive-s.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "When do you add only an apostrophe, as in parents'? [2]",
      "modelAnswer": "When the word is a plural that already ends in s.\nFor example: my parents' house.",
      "form": "short"
    },
    {
      "id": "possessive-s.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain the difference between whose and who's, with examples. [3]",
      "modelAnswer": "Whose asks about the owner: Whose bag is this?\nWho's means who is: Who's coming?\nThey sound the same, so check the meaning.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, notes then a workshop (docs/english.md). Apostrophes for belonging; no apostrophe for plurals.

export const possessiveApostrophes: Topic = {
  id: "possessive-apostrophes",
  ...usageLesson("possessive-apostrophes", {
    title: "Apostrophes for belonging",
    summary: "Using apostrophes to show belonging (the student's bag, the students' bags, the children's toys), never for ordinary plurals (two laptops, the 1990s), and the special case of names ending in s (James's).",
    notes: [
      {
        heading: "Belonging: 's or s'",
        text: "- **One owner**: add **'s**. *the student**'s** bag* (one student), *my mother**'s** car*. ✓\n- **Plural owner ending in s**: add **'** after the s. *the students**'** bags* (many students), *my parents**'** house*. ✓\n- **Plural not ending in s**: add **'s**. *the children**'s** toys*, *the people**'s** choice*, *women**'s** football*. ✓",
      },
      {
        heading: "No apostrophe for plurals",
        text: "A plural that doesn't own anything needs **no apostrophe**:\n- *two laptop's* ✗ → **two laptops** ✓\n- *the 1990's* ✗ → **the 1990s** ✓\n- *FAQ's* ✗ → **FAQs** ✓\nThis is one of the most common mistakes on shop signs and in emails.",
      },
      {
        heading: "Names ending in s, and time",
        text: "- **James's** phone or **James'** phone: both are accepted; **James's** is common in British English.\n- Time phrases: *a week**'s** holiday*, *two weeks**'** notice*, *today**'s** meeting*. ✓",
      },
      {
        heading: "Who owns it?",
        tone: "example",
        text: "*the teacher___ room* → one teacher → **teacher's**.\n*the teachers___ room* → many teachers → **teachers'**.\n*the men___ team* → *men* doesn't end in *s* → **men's**.",
      },
      { heading: "Common mistakes", tone: "mistake", text: "- *two apple's* → **two apples**\n- *the students bags* → **the students' bags**\n- *the childrens' toys* → **the children's toys**\n- *my parent's house* (both parents) → **my parents' house**" },
    ],
    sheet: {
      definitions: [
        { term: "'s", meaning: "One owner, or a plural not ending in s: the boy's, the children's." },
        { term: "s'", meaning: "A plural owner ending in s: the boys' (many boys)." },
      ],
      points: ["Plain plurals never take an apostrophe: laptops, 1990s, FAQs.", "Time: a week's holiday, two weeks' notice."],
      mistakes: ["apple's (plural)", "childrens'", "parent's house (two parents)"],
      tip: "Find the owner first, then add the apostrophe to it.",
    },
    choose: [
      { name: "plural", question: "Which shop sign is correct?", right: ["Fresh mangoes for sale", "Yes. A plain plural: no apostrophe."], wrong: [["Fresh mango's for sale", "No apostrophe for a plural."], ["Fresh mangoe's for sale", "No apostrophe."], ["Fresh mangoes' for sale", "Nothing is owned."]] },
      { name: "children", question: "The ___ playground is closed.", right: ["children's", "Yes. *children* doesn't end in s: add 's."], wrong: [["childrens'", "*children* is already plural."], ["childrens", "Needs an apostrophe for belonging."], ["children'", "Add *'s*."]] },
    ],
    message: {
      prompt: "A notice from a housing society. Tap every sentence with an **apostrophe** mistake. There are 4.",
      segments: [
        err(1, "All resident's are invited to the meeting on Sunday.", "Mistake: plain plural: **All residents**.", true),
        ok("The secretary's report will be shared.", "Correct: one secretary."),
        err(2, "The childrens' park will be repainted next month.", "Mistake: **The children's park**."),
        err(3, "Please collect your parcel's from the guard room.", "Mistake: plain plural: **your parcels**.", true),
        err(4, "Two weeks notice is needed for any repairs.", "Mistake: **Two weeks' notice**."),
        ok("Thank you for all the members' support.", "Correct: many members."),
      ],
      ideas: ["resident's → residents", "childrens' → children's", "parcel's → parcels", "weeks notice → weeks' notice"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *My sisters phone is broken.* (one sister)", answers: ["My sister's phone is broken."], why: "One owner: *'s*." },
      { name: "fix2", question: "Correct the sentence and type it: *We sell laptop's and phone's.*", answers: ["We sell laptops and phones."], why: "Plain plurals." },
    ],
    teach: {
      prompt: "Teach it: how do you use apostrophes to show belonging?",
      model: "Find the owner first. For one owner add apostrophe s, as in the student's bag. For a plural owner ending in s, add just an apostrophe, as in the students' bags. For a plural that doesn't end in s, add apostrophe s, as in the children's toys. Ordinary plurals that don't own anything never take an apostrophe: laptops, the 1990s, FAQs.",
    },
    exam: {
      sort: { question: "Which is correct?", columns: ["boy's", "boys'", "boys"], rows: [["One ___ bike was stolen.", 0], ["The ___ changing room (many boys)", 1], ["Three ___ were late.", 2]], why: "One owner / many owners / plain plural." },
      tap: { question: "Tap the word with the wrong apostrophe.", text: "We visited my [grandparent's] village, where both of them grew up.", why: "Two grandparents: *grandparents'*." },
      fix: { question: "Correct the sentence and type it: *The womens team won.*", answers: ["The women's team won."], why: "*women's*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "possessive-apostrophes.p-one",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "My ___ car is red. (one brother)",
      "options": [
        {
          "text": "brother",
          "feedback": "Needs *'s*."
        },
        {
          "text": "brothers",
          "feedback": "Needs an apostrophe."
        },
        {
          "text": "brother's",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "brothers'",
          "feedback": "That's many brothers."
        }
      ]
    },
    {
      "id": "possessive-apostrophes.p-plural",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which sign is correct?",
      "options": [
        {
          "text": "Fresh flower's for sale",
          "feedback": "Plain plural."
        },
        {
          "text": "Fresh flowe'rs for sale",
          "feedback": "Wrong."
        },
        {
          "text": "Fresh flowers' for sale",
          "feedback": "Nothing owned."
        },
        {
          "text": "Fresh flowers for sale",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "possessive-apostrophes.p-many",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The ___ changing room is on the left. (many girls)",
      "options": [
        {
          "text": "girls'",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "girl's",
          "feedback": "That's one girl."
        },
        {
          "text": "girls",
          "feedback": "Needs an apostrophe."
        },
        {
          "text": "girls's",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "possessive-apostrophes.p-children",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The ___ books are on the shelf.",
      "options": [
        {
          "text": "childrens",
          "feedback": "Wrong."
        },
        {
          "text": "childrens'",
          "feedback": "Wrong."
        },
        {
          "text": "children's",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "children'",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "possessive-apostrophes.p-time",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "I need two ___ holiday.",
      "options": [
        {
          "text": "weeks'",
          "correct": true,
          "feedback": "Yes. Plural time."
        },
        {
          "text": "weeks's",
          "feedback": "Wrong."
        },
        {
          "text": "week's",
          "feedback": "That's one week."
        },
        {
          "text": "weeks",
          "feedback": "Needs an apostrophe."
        }
      ]
    },
    {
      "id": "possessive-apostrophes.p-decade",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Music from the 1990's",
          "feedback": "No apostrophe."
        },
        {
          "text": "Music from the 1990'",
          "feedback": "Wrong."
        },
        {
          "text": "Music from the 1990s",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Music from the 1990s'",
          "feedback": "No apostrophe."
        }
      ]
    },
    {
      "id": "possessive-apostrophes.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word with the wrong apostrophe.",
      "text": "We sell [phone's] and laptops.",
      "explanation": "*phones*.",
      "form": "tap"
    },
    {
      "id": "possessive-apostrophes.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that needs an apostrophe.",
      "text": "This is my [fathers] office.",
      "explanation": "*father's*.",
      "form": "tap"
    },
    {
      "id": "possessive-apostrophes.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "The [childrens'] party starts at five.",
      "explanation": "*children's*.",
      "form": "tap"
    },
    {
      "id": "possessive-apostrophes.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that needs an apostrophe.",
      "text": "Both my [parents] car is old.",
      "explanation": "*parents'*.",
      "form": "tap"
    },
    {
      "id": "possessive-apostrophes.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "The [womens] team won the final.",
      "explanation": "*women's*.",
      "form": "tap"
    },
    {
      "id": "possessive-apostrophes.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word with the wrong apostrophe.",
      "text": "Read the [FAQ's] before you call.",
      "explanation": "*FAQs*.",
      "form": "tap"
    },
    {
      "id": "possessive-apostrophes.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which is correct?",
      "columns": [
        "cat's",
        "cats"
      ],
      "rows": [
        {
          "label": "My ___ name is Tiger.",
          "answer": [
            0
          ]
        },
        {
          "label": "I have two ___.",
          "answer": [
            1
          ]
        },
        {
          "label": "The ___ bowl is empty.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Owner: *'s*; plural: *s*.",
      "form": "table"
    },
    {
      "id": "possessive-apostrophes.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which is correct?",
      "columns": [
        "teacher's",
        "teachers'"
      ],
      "rows": [
        {
          "label": "one ___ desk",
          "answer": [
            0
          ]
        },
        {
          "label": "the ___ room (for all teachers)",
          "answer": [
            1
          ]
        },
        {
          "label": "my ___ advice",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "One / many.",
      "form": "table"
    },
    {
      "id": "possessive-apostrophes.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Correct or not?",
      "columns": [
        "Correct",
        "Wrong"
      ],
      "rows": [
        {
          "label": "the people's choice",
          "answer": [
            0
          ]
        },
        {
          "label": "two day's leave",
          "answer": [
            1
          ]
        },
        {
          "label": "my boss's office",
          "answer": [
            0
          ]
        },
        {
          "label": "the 2020's",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "*two days' leave*; *the 2020s*.",
      "form": "table"
    },
    {
      "id": "possessive-apostrophes.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *My sisters bag is blue.* (one sister)",
      "fields": [
        {
          "answers": [
            "My sister's bag is blue."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*sister's*.",
      "form": "fix"
    },
    {
      "id": "possessive-apostrophes.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *We have three dog's.*",
      "fields": [
        {
          "answers": [
            "We have three dogs."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Plain plural.",
      "form": "fix"
    },
    {
      "id": "possessive-apostrophes.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *The students books are here.* (many students)",
      "fields": [
        {
          "answers": [
            "The students' books are here."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*students'*.",
      "form": "fix"
    },
    {
      "id": "possessive-apostrophes.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *The mens toilet is upstairs.*",
      "fields": [
        {
          "answers": [
            "The men's toilet is upstairs."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*men's*.",
      "form": "fix"
    },
    {
      "id": "possessive-apostrophes.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *I took a weeks holiday.*",
      "fields": [
        {
          "answers": [
            "I took a week's holiday."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*a week's*.",
      "form": "fix"
    },
    {
      "id": "possessive-apostrophes.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *Our neighbours garden has mango's.* (one family of neighbours)",
      "fields": [
        {
          "answers": [
            "Our neighbours' garden has mangoes."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*neighbours'*; *mangoes*.",
      "form": "fix"
    },
    {
      "id": "possessive-apostrophes.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "When do you write *'s* and when *s'*? [2]",
      "modelAnswer": "Write 's for one owner, e.g. the boy's bag.\nWrite s' for many owners ending in s, e.g. the boys' bags.",
      "form": "short"
    },
    {
      "id": "possessive-apostrophes.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is *two laptop's* wrong? [2]",
      "modelAnswer": "Laptops is a plain plural; nothing is owned.\nPlain plurals never take an apostrophe.",
      "form": "short"
    },
    {
      "id": "possessive-apostrophes.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain *the children's* and *the students'*. [3]",
      "modelAnswer": "Both show belonging for a group.\nChildren doesn't end in s, so we add 's.\nStudents already ends in s, so we add just an apostrophe.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// General English, notes then a workshop (docs/english.md). There is / there are (and was / were, has been / have been).

export const thereIsAre: Topic = {
  id: "there-is-are",
  ...usageLesson("there-is-are", {
    title: "There is or there are?",
    summary: "Matching there is / there are (and there was / were, there has / have been) to the noun that follows, including uncountable nouns (there is a lot of traffic), lists, and why there's with a plural is fine in speech but not in careful writing.",
    notes: [
      {
        heading: "Look at the noun after it",
        text: "In *there is / there are*, the verb agrees with the **noun that comes after**:\n- **There is** a problem. ✓ (one)\n- **There are** two problems. ✓ (more than one)\n- **There is** some milk / a lot of traffic. ✓ (uncountable: singular)\n- **There are** a lot of cars. ✓ (*a lot of* + plural)",
      },
      {
        heading: "Other tenses",
        text: "- **There was** an accident. / **There were** two accidents. ✓\n- **There has been** a change. / **There have been** many changes. ✓\n- **There will be** a meeting. (*will be* for both)",
      },
      {
        heading: "Lists and there's",
        text: "- With a list, the verb usually agrees with the **first** item: **There is** a pen and two books on the desk. ✓\n- **there's** + plural (*there's three reasons*) is common in casual speech, but in writing use **there are**.",
      },
      {
        heading: "Try it",
        tone: "example",
        text: "*___ many reasons to visit.* → *reasons* (plural) → **There are**.\n*___ a lot of noise last night.* → *noise* (uncountable), past → **There was**.\n*___ several complaints this week.* → plural, present perfect → **There have been**.",
      },
      { heading: "Common mistakes", tone: "mistake", text: "- *There is many people* → **There are**\n- *There was two accidents* → **There were**\n- *There has been many complaints* → **have been**\n- *There are a lot of traffic* → **There is**\n- *There's three reasons* (in writing) → **There are**" },
    ],
    sheet: {
      definitions: [
        { term: "there is / was / has been", meaning: "With a singular or uncountable noun: there is a problem, there was some rain." },
        { term: "there are / were / have been", meaning: "With a plural noun: there are two problems." },
      ],
      points: ["Agree with the noun after it.", "a lot of + plural: are; a lot of + uncountable: is.", "In writing, not *there's* + plural."],
      mistakes: ["there is many", "there was two", "there has been many", "there are a lot of traffic"],
      tip: "Look past *there is* to the noun: one or many?",
    },
    choose: [
      { name: "many", question: "___ too many cars on this road.", right: ["There are", "Yes. *cars* is plural."], wrong: [["There is", "*cars* is plural."], ["There's", "Not in careful writing with a plural."], ["It is", "Doesn't fit."]] },
      { name: "uncountable", question: "___ a lot of rain last night.", right: ["There was", "Yes. *rain* is uncountable, past."], wrong: [["There were", "*rain* is uncountable: singular."], ["There are", "Wrong tense and number."], ["It were", "Wrong."]] },
    ],
    message: {
      prompt: "Here's a review of a hotel. Tap every sentence with a **there is / there are** mistake. There are 4.",
      segments: [
        err(1, "There is many good things about this hotel.", "Mistake: *things* is plural: **There are**.", true),
        ok("There is a lovely pool and a quiet garden.", "Correct: agrees with the first item, *a pool*."),
        err(2, "However, there was two problems during our stay.", "Mistake: **there were** two problems."),
        err(3, "There are a lot of noise from the road at night.", "Mistake: *noise* is uncountable: **There is**.", true),
        err(4, "There has been several complaints about this, the manager told us.", "Mistake: plural: **There have been** several complaints."),
        ok("There will be a new quiet wing next year.", "Correct: *will be* for both."),
      ],
      ideas: ["There is many → There are", "there was two → there were", "There are a lot of noise → There is", "There has been several → have been"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *There is three apples in the bowl.*", answers: ["There are three apples in the bowl."], why: "*apples*: plural." },
      { name: "fix2", question: "Correct the sentence and type it: *There were a lot of traffic this morning.*", answers: ["There was a lot of traffic this morning."], why: "*traffic*: uncountable." },
    ],
    teach: {
      prompt: "Teach it: how do you choose between there is and there are?",
      model: "The verb agrees with the noun that comes after it: there is with a singular or uncountable noun, as in 'there is a problem' or 'there is a lot of traffic', and there are with a plural noun, as in 'there are two problems'. The same works for there was or were and there has or have been. With a list, agree with the first item, and in writing avoid there's with a plural.",
    },
    exam: {
      sort: { question: "Which fits?", columns: ["There is / was", "There are / were"], rows: [["___ some bread left.", 0], ["___ hundreds of people at the concert.", 1], ["___ an old castle on the hill.", 0], ["___ two mistakes in your answer.", 1]], why: "Singular or uncountable: is / was. Plural: are / were." },
      tap: { question: "Tap the wrong word.", text: "There [has] been many changes this year.", why: "*have been* (plural)." },
      fix: { question: "Correct the sentence and type it: *There was five people in the queue.*", answers: ["There were five people in the queue."], why: "*people*: plural." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "there-is-are.p-many",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "___ many people here.",
      "options": [
        {
          "text": "There's",
          "feedback": "Not in writing."
        },
        {
          "text": "It is",
          "feedback": "Wrong."
        },
        {
          "text": "There is",
          "feedback": "*people* is plural."
        },
        {
          "text": "There are",
          "correct": true,
          "feedback": "Yes. Plural."
        }
      ]
    },
    {
      "id": "there-is-are.p-one",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "___ a bank near the station.",
      "options": [
        {
          "text": "There is",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "They are",
          "feedback": "Wrong."
        },
        {
          "text": "There are",
          "feedback": "*a bank* is singular."
        },
        {
          "text": "It are",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "there-is-are.p-past",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "___ two accidents on this road last year.",
      "options": [
        {
          "text": "There was",
          "feedback": "*accidents* is plural."
        },
        {
          "text": "There were",
          "correct": true,
          "feedback": "Yes. Plural, past."
        },
        {
          "text": "There is",
          "feedback": "Wrong tense."
        },
        {
          "text": "It were",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "there-is-are.p-uncount",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "___ a lot of traffic today.",
      "options": [
        {
          "text": "There have",
          "feedback": "Wrong."
        },
        {
          "text": "There were",
          "feedback": "Wrong."
        },
        {
          "text": "There are",
          "feedback": "Uncountable: singular."
        },
        {
          "text": "There is",
          "correct": true,
          "feedback": "Yes. *traffic* is uncountable."
        }
      ]
    },
    {
      "id": "there-is-are.p-perfect",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "___ several changes to the timetable.",
      "options": [
        {
          "text": "There has been",
          "feedback": "*changes* is plural."
        },
        {
          "text": "There have been",
          "correct": true,
          "feedback": "Yes. Plural."
        },
        {
          "text": "There is been",
          "feedback": "Not a form."
        },
        {
          "text": "There was been",
          "feedback": "Not a form."
        }
      ]
    },
    {
      "id": "there-is-are.p-list",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "There are a sofa and two chairs in the room.",
          "feedback": "First item: *a sofa*."
        },
        {
          "text": "There be a sofa and two chairs.",
          "feedback": "Wrong."
        },
        {
          "text": "There is two chairs and a sofa in the room.",
          "feedback": "First item plural: *are*."
        },
        {
          "text": "There is a sofa and two chairs in the room.",
          "correct": true,
          "feedback": "Yes. Agrees with the first item."
        }
      ]
    },
    {
      "id": "there-is-are.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "There [is] three cats in the garden.",
      "explanation": "*are*.",
      "form": "tap"
    },
    {
      "id": "there-is-are.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "There [are] a problem with my phone.",
      "explanation": "*is*.",
      "form": "tap"
    },
    {
      "id": "there-is-are.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "There [was] lots of people at the party.",
      "explanation": "*were*.",
      "form": "tap"
    },
    {
      "id": "there-is-are.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "There [are] a lot of sugar in this drink.",
      "explanation": "*is*.",
      "form": "tap"
    },
    {
      "id": "there-is-are.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "There [has] been many complaints.",
      "explanation": "*have been*.",
      "form": "tap"
    },
    {
      "id": "there-is-are.p-tap-d2",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two wrong words.",
      "text": "There [is] two reasons, and there [were] a third one too.",
      "explanation": "*are*; *is* / *was*.",
      "form": "tap"
    },
    {
      "id": "there-is-are.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "there is or there are?",
      "columns": [
        "there is",
        "there are"
      ],
      "rows": [
        {
          "label": "___ a dog",
          "answer": [
            0
          ]
        },
        {
          "label": "___ two dogs",
          "answer": [
            1
          ]
        },
        {
          "label": "___ some water",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Singular or uncountable: is.",
      "form": "table"
    },
    {
      "id": "there-is-are.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "there was or there were?",
      "columns": [
        "there was",
        "there were"
      ],
      "rows": [
        {
          "label": "___ a storm",
          "answer": [
            0
          ]
        },
        {
          "label": "___ storms all week",
          "answer": [
            1
          ]
        },
        {
          "label": "___ a lot of rain",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Uncountable: was.",
      "form": "table"
    },
    {
      "id": "there-is-are.p-sort-d",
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
          "label": "There have been three phone calls.",
          "answer": [
            0
          ]
        },
        {
          "label": "There's five eggs left.",
          "answer": [
            1
          ]
        },
        {
          "label": "There is some bread and two apples.",
          "answer": [
            0
          ]
        },
        {
          "label": "There was many cars.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "In writing: *there are* + plural.",
      "form": "table"
    },
    {
      "id": "there-is-are.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *There is two books on the desk.*",
      "fields": [
        {
          "answers": [
            "There are two books on the desk."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*are*.",
      "form": "fix"
    },
    {
      "id": "there-is-are.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *There are a car outside.*",
      "fields": [
        {
          "answers": [
            "There is a car outside."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*is*.",
      "form": "fix"
    },
    {
      "id": "there-is-are.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *There was ten people in the room.*",
      "fields": [
        {
          "answers": [
            "There were ten people in the room."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*were*.",
      "form": "fix"
    },
    {
      "id": "there-is-are.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *There are too much noise.*",
      "fields": [
        {
          "answers": [
            "There is too much noise."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*is*.",
      "form": "fix"
    },
    {
      "id": "there-is-are.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *There has been many problems this year.*",
      "fields": [
        {
          "answers": [
            "There have been many problems this year."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*have been*.",
      "form": "fix"
    },
    {
      "id": "there-is-are.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence (formal writing) and type it: *There's three things to remember.*",
      "fields": [
        {
          "answers": [
            "There are three things to remember."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*There are*.",
      "form": "fix"
    },
    {
      "id": "there-is-are.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How do you choose between *there is* and *there are*? Give an example of each. [2]",
      "modelAnswer": "Look at the noun after it: singular or uncountable takes there is, e.g. There is a problem.\nPlural takes there are, e.g. There are two problems.",
      "form": "short"
    },
    {
      "id": "there-is-are.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is *There is a lot of traffic* correct, but *There are a lot of cars*? [2]",
      "modelAnswer": "Traffic is uncountable, so it takes a singular verb.\nCars is plural, so it takes there are.",
      "form": "short"
    },
    {
      "id": "there-is-are.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain why *There's three reasons* is common in speech but should be avoided in writing, and give the correct form. [3]",
      "modelAnswer": "In casual speech people often use there's before plurals.\nIn careful writing the verb should agree with the plural noun.\nThe correct form is There are three reasons.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

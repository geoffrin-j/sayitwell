import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// General English, notes then a workshop (docs/english.md). Group nouns and other tricky nouns (British usage).

export const groupNouns: Topic = {
  id: "group-nouns",
  ...usageLesson("group-nouns", {
    title: "Group nouns: team, family, police, news",
    summary: "Agreement with tricky nouns: group nouns like team and family (singular or plural in British English, but consistent), nouns that are always plural (police, people), and nouns that look plural but are singular (news, maths).",
    notes: [
      {
        heading: "Group nouns: either, but be consistent",
        text: "**team, family, class, staff, government, audience, committee, band**\nIn British English, these can take a **singular** verb (the group as one unit) or a **plural** verb (the people in it):\n- The **team is** playing well. ✓ / The **team are** playing well. ✓\nChoose one and **stay consistent**: *The team **is** proud of **its** win* or *The team **are** proud of **their** win*.",
      },
      {
        heading: "Always plural",
        text: "- **police**: The **police are** investigating. ✓ (✗ *police is*)\n- **people**: **People are** kind here. ✓ (✗ *people is*). One person, two **people**.\n- **cattle**, **clothes**, **scissors**, **trousers**, **glasses**: plural verb.",
      },
      {
        heading: "Look plural, but singular",
        text: "- **news**: The **news is** good. ✓ (✗ *news are*)\n- **maths, physics, economics**: **Maths is** my favourite subject. ✓\n- **information, advice, furniture, luggage**: singular and uncountable: The **information is** useful. ✓ (✗ *informations*)",
      },
      {
        heading: "Try it",
        tone: "example",
        text: "*The police ___ arrived.* → always plural → **have**.\n*The news ___ shocking.* → singular → **was**.\n*My family ___ coming for lunch.* → either works in British English → **is** or **are**.",
      },
      { heading: "Common mistakes", tone: "mistake", text: "- *The police is* → **are**\n- *The news are* → **is**\n- *People is friendly* → **are**\n- *Maths are hard* → **is**\n- *The team is happy with their result* → mixed: **is… its** or **are… their**" },
    ],
    sheet: {
      definitions: [
        { term: "team, family, class, staff…", meaning: "Singular or plural in British English, but keep it consistent." },
        { term: "police, people", meaning: "Always plural: the police are, people are." },
        { term: "news, maths, information", meaning: "Singular: the news is, maths is." },
      ],
      points: ["is… its or are… their: don't mix.", "information, advice, furniture: no -s."],
      mistakes: ["the police is", "the news are", "people is", "maths are"],
      tip: "*police* and *people* are plural; *news* and *maths* are singular.",
    },
    choose: [
      { name: "police", question: "The police ___ looking for a red car.", right: ["are", "Yes. *police* is always plural."], wrong: [["is", "*police* takes a plural verb."], ["was", "Singular."], ["be", "Not a finite verb."]] },
      { name: "news", question: "The news ___ better than we expected.", right: ["was", "Yes. *news* is singular."], wrong: [["were", "*news* takes a singular verb."], ["are", "Plural."], ["have been", "Plural."]] },
    ],
    message: {
      prompt: "Here's a local newsletter. Tap every sentence with an agreement mistake. There are 4.",
      segments: [
        err(1, "The police is asking residents to lock their cars at night.", "Mistake: **the police are**.", true),
        ok("Our football team are celebrating their first win of the season.", "Correct: plural verb with *their*, consistent (British English)."),
        err(2, "The news were announced at the town meeting.", "Mistake: **the news was**."),
        err(3, "People in our street is organising a summer fair.", "Mistake: **people are**.", true),
        ok("Further information is available at the library.", "Correct: *information is*."),
        err(4, "Maths are now taught in the new building.", "Mistake: **maths is**."),
      ],
      ideas: ["police is → are", "news were → was", "People… is → are", "Maths are → is"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *The news are on at six.*", answers: ["The news is on at six."], why: "*news is*." },
      { name: "fix2", question: "Correct the sentence and type it: *Two people was waiting outside.*", answers: ["Two people were waiting outside."], why: "*people were*." },
    ],
    teach: {
      prompt: "Teach it: how do you choose the verb after group nouns and nouns like police and news?",
      model: "Group nouns like team, family and class can take a singular or plural verb in British English, but you must stay consistent: 'is… its' or 'are… their'. Some nouns are always plural, such as police and people, so 'the police are'. Others look plural but are singular, such as news and maths, so 'the news is'. Uncountable nouns like information and advice are singular and never take -s.",
    },
    exam: {
      sort: { question: "Singular or plural verb?", columns: ["Singular (is)", "Plural (are)"], rows: [["The news ___ exciting.", 0], ["The police ___ here.", 1], ["Physics ___ difficult.", 0], ["These people ___ my neighbours.", 1]], why: "news, physics: singular. police, people: plural." },
      tap: { question: "Tap the wrong word.", text: "The information you gave me [were] very helpful.", why: "*information was*." },
      fix: { question: "Correct the sentence and type it: *The police has closed the road.*", answers: ["The police have closed the road."], why: "*police have*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "group-nouns.p-police",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The police ___ on their way.",
      "options": [
        {
          "text": "has",
          "feedback": "Singular."
        },
        {
          "text": "are",
          "correct": true,
          "feedback": "Yes. Always plural."
        },
        {
          "text": "was",
          "feedback": "Singular."
        },
        {
          "text": "is",
          "feedback": "*police* is plural."
        }
      ]
    },
    {
      "id": "group-nouns.p-news",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The news ___ good today.",
      "options": [
        {
          "text": "were",
          "feedback": "Plural."
        },
        {
          "text": "have",
          "feedback": "Plural."
        },
        {
          "text": "is",
          "correct": true,
          "feedback": "Yes. Singular."
        },
        {
          "text": "are",
          "feedback": "*news* is singular."
        }
      ]
    },
    {
      "id": "group-nouns.p-people",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Two people ___ hurt.",
      "options": [
        {
          "text": "is",
          "feedback": "Wrong."
        },
        {
          "text": "was",
          "feedback": "*people* is plural."
        },
        {
          "text": "were",
          "correct": true,
          "feedback": "Yes. Plural."
        },
        {
          "text": "has",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "group-nouns.p-maths",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Maths ___ my best subject.",
      "options": [
        {
          "text": "were",
          "feedback": "Plural."
        },
        {
          "text": "is",
          "correct": true,
          "feedback": "Yes. Singular."
        },
        {
          "text": "have",
          "feedback": "Plural."
        },
        {
          "text": "are",
          "feedback": "*maths* is singular."
        }
      ]
    },
    {
      "id": "group-nouns.p-team",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct in British English?",
      "options": [
        {
          "text": "The team are proud of its win.",
          "feedback": "Mixed."
        },
        {
          "text": "The team is proud of their win.",
          "feedback": "Mixed: *is… its* or *are… their*."
        },
        {
          "text": "The teams is proud of its win.",
          "feedback": "*teams are*."
        },
        {
          "text": "The team are proud of their win.",
          "correct": true,
          "feedback": "Yes. Plural verb with *their*, consistent."
        }
      ]
    },
    {
      "id": "group-nouns.p-info",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "The advice were very useful.",
          "feedback": "Singular."
        },
        {
          "text": "The advice was very useful.",
          "correct": true,
          "feedback": "Yes. Uncountable, singular."
        },
        {
          "text": "The advices were very useful.",
          "feedback": "No plural."
        },
        {
          "text": "An advice was very useful.",
          "feedback": "*a piece of advice*."
        }
      ]
    },
    {
      "id": "group-nouns.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "The police [is] here.",
      "explanation": "*are*.",
      "form": "tap"
    },
    {
      "id": "group-nouns.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "The news [are] on TV.",
      "explanation": "*is*.",
      "form": "tap"
    },
    {
      "id": "group-nouns.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "The people next door [is] friendly.",
      "explanation": "*are*.",
      "form": "tap"
    },
    {
      "id": "group-nouns.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "Physics [are] hard for me.",
      "explanation": "*is*.",
      "form": "tap"
    },
    {
      "id": "group-nouns.p-tap-d1",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two wrong words.",
      "text": "The police [has] said the news [are] not good.",
      "explanation": "*have*; *is*.",
      "form": "tap"
    },
    {
      "id": "group-nouns.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "Can you give me some [informations]?",
      "explanation": "*information*.",
      "form": "tap"
    },
    {
      "id": "group-nouns.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "is or are?",
      "columns": [
        "is",
        "are"
      ],
      "rows": [
        {
          "label": "the news ___",
          "answer": [
            0
          ]
        },
        {
          "label": "the police ___",
          "answer": [
            1
          ]
        },
        {
          "label": "people ___",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "news: singular; police, people: plural.",
      "form": "table"
    },
    {
      "id": "group-nouns.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Singular or plural?",
      "columns": [
        "Singular",
        "Plural"
      ],
      "rows": [
        {
          "label": "maths",
          "answer": [
            0
          ]
        },
        {
          "label": "cattle",
          "answer": [
            1
          ]
        },
        {
          "label": "information",
          "answer": [
            0
          ]
        },
        {
          "label": "scissors",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Learn these.",
      "form": "table"
    },
    {
      "id": "group-nouns.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Correct or not (British English)?",
      "columns": [
        "Correct",
        "Wrong"
      ],
      "rows": [
        {
          "label": "My family are visiting.",
          "answer": [
            0
          ]
        },
        {
          "label": "The police is coming.",
          "answer": [
            1
          ]
        },
        {
          "label": "The committee has made its decision.",
          "answer": [
            0
          ]
        },
        {
          "label": "The class is excited about their trip.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Group nouns: consistent; police: plural.",
      "form": "table"
    },
    {
      "id": "group-nouns.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *The police is coming.*",
      "fields": [
        {
          "answers": [
            "The police are coming."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*are*.",
      "form": "fix"
    },
    {
      "id": "group-nouns.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *The news are bad.*",
      "fields": [
        {
          "answers": [
            "The news is bad."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*is*.",
      "form": "fix"
    },
    {
      "id": "group-nouns.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *People is waiting outside.*",
      "fields": [
        {
          "answers": [
            "People are waiting outside."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*are*.",
      "form": "fix"
    },
    {
      "id": "group-nouns.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *Economics are interesting.*",
      "fields": [
        {
          "answers": [
            "Economics is interesting."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*is*.",
      "form": "fix"
    },
    {
      "id": "group-nouns.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *The police has found the informations.*",
      "fields": [
        {
          "answers": [
            "The police have found the information."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*have*; *information*.",
      "form": "fix"
    },
    {
      "id": "group-nouns.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *The news about the floods were worrying.*",
      "fields": [
        {
          "answers": [
            "The news about the floods was worrying."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*was*.",
      "form": "fix"
    },
    {
      "id": "group-nouns.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give one noun that is always plural and one that looks plural but is singular, with a sentence for each. [2]",
      "modelAnswer": "Police is always plural, e.g. The police are here.\nNews looks plural but is singular, e.g. The news is good.",
      "form": "short"
    },
    {
      "id": "group-nouns.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "In British English, how can *team* take *is* or *are*? [2]",
      "modelAnswer": "Is treats the team as one unit.\nAre treats it as the people in the team; either is fine if used consistently.",
      "form": "short"
    },
    {
      "id": "group-nouns.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What is wrong with *The class is excited about their trip*? Give two correct versions. [3]",
      "modelAnswer": "It mixes a singular verb with a plural pronoun.\nThe class is excited about its trip.\nThe class are excited about their trip.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

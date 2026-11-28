import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 1 (Everyday words and phrases). Talking about family and the people around you.

export const familyWords: Topic = {
  id: "family-words",
  ...usageLesson("family-words", {
    title: "Family and people: my elder brother, my neighbour",
    summary: "Words for family and the people around you, with phrases to use them: my elder / younger brother, my in-laws, my cousin, my neighbour and my colleague; saying how many are in your family (There are four of us); your home town; and slips like my family members are four, my cousin brother, my native place and co-brother.",
    notes: [
      {
        heading: "Five key phrases",
        text: "1. **my elder / younger** brother or sister (*older* also works)\n2. **my in-laws** = my husband's or wife's parents\n3. **my cousin** = my uncle's or aunt's child (boy or girl)\n4. **my neighbour** = the person who lives next door\n5. **my colleague** = the person I work with",
      },
      {
        heading: "Talking about your family",
        tone: "example",
        text: "**There are five of us** in my family: my parents, my **elder** sister, my **younger** brother and me. My sister is married, so she lives with her **in-laws** in Kollam. My **cousin** Arun lives near us. Our **neighbours** are very friendly.",
      },
      {
        heading: "Other useful words",
        text: "- **parents** (mother and father), **grandparents**\n- **husband / wife**, **son / daughter**, **children** (one **child**)\n- **uncle / aunt**, **nephew / niece** (your brother's or sister's son / daughter)\n- **brother-in-law / sister-in-law**\n- **home town** = the town you come from",
      },
      {
        heading: "Say it the international way",
        tone: "tip",
        text: "- *My family members are four.* → **There are four of us in my family.** / **We're a family of four.**\n- *my cousin brother* → **my cousin** (add *Arun* if you need to say who; see Unit 14)\n- *my native place* → **my home town**\n- *my co-brother* → **my wife's sister's husband** (English has no single word)",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *My family members are five.* → **There are five of us in my family.**\n- *She is my cousin sister.* → **She's my cousin.**\n- *My native is Palakkad.* → **My home town is Palakkad.** / **I'm from Palakkad.**\n- *I have two childrens.* → **I have two children.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "elder / younger", meaning: "Older / younger brother or sister." },
        { term: "in-laws", meaning: "Your husband's or wife's parents." },
        { term: "cousin", meaning: "Your uncle's or aunt's child (boy or girl)." },
        { term: "colleague", meaning: "A person you work with." },
      ],
      points: ["There are four of us in my family.", "my cousin (no brother / sister).", "home town, not native place."],
      mistakes: ["my family members are four", "cousin brother", "native place", "childrens"],
      tip: "Describe your family in three sentences, out loud.",
    },
    choose: [
      { name: "four", question: "How do you say how many people are in your family?", right: ["There are four of us in my family.", "Yes."], wrong: [["My family members are four.", "Say *There are four of us*."], ["My family is four members.", "Not natural."], ["We are four members family.", "Not natural."]] },
      { name: "cousin", question: "Your uncle's son. In international English he's:", right: ["my cousin", "Yes."], wrong: [["my cousin brother", "Just *my cousin*."], ["my uncle brother", "Not used."], ["my brother cousin", "Not used."]] },
      { name: "colleague", question: "The person who sits next to you at work is your:", right: ["colleague", "Yes."], wrong: [["neighbour", "That's the person next door at home."], ["in-law", "That's family by marriage."], ["cousin", "That's family."]] },
    ],
    speak: {
      prompt: "Listen, then say each line. Then describe your own family in three sentences.",
      lines: ["There are four of us in my family.", "I have an elder sister and a younger brother.", "My cousin lives in Dubai.", "Our neighbours are very friendly.", "My home town is Palakkad."],
    },
    orders: [
      { name: "ord1", question: "Put the words in order.", answers: ["There are four of us."], why: "Say how many: *There are four of us.*" },
      { name: "ord2", question: "Put the words in order.", answers: ["My cousin lives in Dubai."], why: "*my cousin*, no *brother*." },
    ],
    message: {
      prompt: "A message introducing your family to a new friend. Tap every sentence with a **mistake**. There are 4.",
      segments: [
        err(1, "My family members are five.", "**There are five of us in my family.**", true),
        ok("I live with my parents and my younger sister.", "Correct."),
        err(2, "My elder brother lives in Bengaluru with his wife and two childrens.", "**two children**."),
        err(3, "My cousin brother Vinod works there too.", "**My cousin Vinod**."),
        err(4, "Our native place is Kannur.", "**Our home town is Kannur.**"),
        ok("Come and visit us one day!", "Correct.", true),
      ],
      ideas: ["family members are five → There are five of us", "childrens → children", "cousin brother → cousin", "native place → home town"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *My family members are three.*", answers: ["There are three of us in my family.", "We're a family of three.", "We are a family of three.", "There are three of us."], why: "*There are three of us*." },
      { name: "fix2", question: "Correct the sentence and type it: *She is my cousin sister.*", answers: ["She is my cousin.", "She's my cousin."], why: "*my cousin*." },
    ],
    teach: {
      prompt: "Teach it: how do you talk about your family in English?",
      model: "Use phrases like my elder or younger brother, my in-laws (my husband's or wife's parents), my cousin (my uncle's or aunt's child), my neighbour and my colleague. To say how many, say There are four of us in my family, not my family members are four. Say my cousin, not cousin brother, and my home town, not my native place. The plural of child is children.",
    },
    exam: {
      sort: { question: "Family or not family?", columns: ["family", "not family"], rows: [["cousin", 0], ["colleague", 1], ["niece", 0], ["neighbour", 1]], why: "Colleagues and neighbours aren't family." },
      tap: { question: "Tap the word to remove.", text: "Rahul is my cousin [brother] from Kottayam.", why: "*my cousin*." },
      fix: { question: "Correct the sentence and type it: *My native place is Thrissur.*", answers: ["My home town is Thrissur.", "I'm from Thrissur.", "I am from Thrissur."], why: "*home town*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "family-words.p-inlaws",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Your wife's parents are your:",
      "options": [
        {
          "text": "in-laws",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "colleagues",
          "feedback": "People you work with."
        },
        {
          "text": "cousins",
          "feedback": "Your uncle's or aunt's children."
        },
        {
          "text": "neighbours",
          "feedback": "People next door."
        }
      ]
    },
    {
      "id": "family-words.p-cousin",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Your aunt's daughter is your:",
      "options": [
        {
          "text": "niece",
          "feedback": "Your brother's or sister's daughter."
        },
        {
          "text": "aunt",
          "feedback": "Your parent's sister."
        },
        {
          "text": "cousin sister",
          "feedback": "Just *cousin*."
        },
        {
          "text": "cousin",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "family-words.p-many",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is natural?",
      "options": [
        {
          "text": "We are six members.",
          "feedback": "Not natural."
        },
        {
          "text": "My family is six peoples.",
          "feedback": "Not correct."
        },
        {
          "text": "My family members are six.",
          "feedback": "Say *There are six of us*."
        },
        {
          "text": "There are six of us in my family.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "family-words.p-hometown",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is natural?",
      "options": [
        {
          "text": "My native place is Kottayam.",
          "feedback": "Indian English."
        },
        {
          "text": "My native is Kottayam.",
          "feedback": "Not natural."
        },
        {
          "text": "My place native is Kottayam.",
          "feedback": "Not natural."
        },
        {
          "text": "My home town is Kottayam.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "family-words.p-niece",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Your brother's daughter is your:",
      "options": [
        {
          "text": "in-law",
          "feedback": "Family by marriage."
        },
        {
          "text": "niece",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "cousin",
          "feedback": "Your uncle's or aunt's child."
        },
        {
          "text": "nephew",
          "feedback": "That's a son."
        }
      ]
    },
    {
      "id": "family-words.p-children",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "They have three childrens.",
          "feedback": "*children* is already plural."
        },
        {
          "text": "They have three children.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "They have three childs.",
          "feedback": "Plural: *children*."
        },
        {
          "text": "They have three child.",
          "feedback": "Plural: *children*."
        }
      ]
    },
    {
      "id": "family-words.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word to remove.",
      "text": "Anju is my cousin [sister].",
      "explanation": "*my cousin*.",
      "form": "tap"
    },
    {
      "id": "family-words.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "We have two [childrens].",
      "explanation": "*children*.",
      "form": "tap"
    },
    {
      "id": "family-words.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the words to change.",
      "text": "My [native place] is Alappuzha.",
      "explanation": "*home town*.",
      "form": "tap"
    },
    {
      "id": "family-words.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that doesn't fit: she works with you.",
      "text": "Rekha is my [neighbour] at the office.",
      "explanation": "*colleague*.",
      "form": "tap"
    },
    {
      "id": "family-words.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word: he's your sister's son.",
      "text": "My [cousin] Adi is six years old; he's my sister's son.",
      "explanation": "*nephew*.",
      "form": "tap"
    },
    {
      "id": "family-words.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word to change.",
      "text": "My family [members] are four.",
      "explanation": "*There are four of us in my family*.",
      "form": "tap"
    },
    {
      "id": "family-words.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Family or not?",
      "columns": [
        "family",
        "not family"
      ],
      "rows": [
        {
          "label": "aunt",
          "answer": [
            0
          ]
        },
        {
          "label": "colleague",
          "answer": [
            1
          ]
        },
        {
          "label": "cousin",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Colleagues aren't family.",
      "form": "table"
    },
    {
      "id": "family-words.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Natural or Indian English?",
      "columns": [
        "natural",
        "Indian English"
      ],
      "rows": [
        {
          "label": "my cousin",
          "answer": [
            0
          ]
        },
        {
          "label": "my cousin brother",
          "answer": [
            1
          ]
        },
        {
          "label": "my home town",
          "answer": [
            0
          ]
        },
        {
          "label": "my native place",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Use the natural form with international listeners.",
      "form": "table"
    },
    {
      "id": "family-words.p-sort-d",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Which word fits?",
      "columns": [
        "niece",
        "nephew",
        "in-laws"
      ],
      "rows": [
        {
          "label": "my sister's daughter",
          "answer": [
            0
          ]
        },
        {
          "label": "my brother's son",
          "answer": [
            1
          ]
        },
        {
          "label": "my husband's parents",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Family words.",
      "form": "table"
    },
    {
      "id": "family-words.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *He is my cousin brother.*",
      "fields": [
        {
          "answers": [
            "He is my cousin.",
            "He's my cousin."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*my cousin*.",
      "form": "fix"
    },
    {
      "id": "family-words.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "My sister lives with her in-laws."
      ],
      "explanation": "*in-laws* = her husband's parents.",
      "form": "fix"
    },
    {
      "id": "family-words.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *My family members are five.*",
      "fields": [
        {
          "answers": [
            "There are five of us in my family.",
            "We're a family of five.",
            "We are a family of five.",
            "There are five of us."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*There are five of us*.",
      "form": "fix"
    },
    {
      "id": "family-words.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *I have two childrens.*",
      "fields": [
        {
          "answers": [
            "I have two children."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*children*.",
      "form": "fix"
    },
    {
      "id": "family-words.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "There are four of us in my family."
      ],
      "explanation": "Say how many: *There are four of us*.",
      "form": "fix"
    },
    {
      "id": "family-words.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *My native place is Kannur and my cousin sister lives there.*",
      "fields": [
        {
          "answers": [
            "My home town is Kannur and my cousin lives there.",
            "My home town is Kannur, and my cousin lives there."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*home town*; *cousin*.",
      "form": "fix"
    },
    {
      "id": "family-words.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What do *in-laws* and *colleague* mean? [2]",
      "modelAnswer": "In-laws are your husband's or wife's parents (and family).\nA colleague is a person you work with.",
      "form": "short"
    },
    {
      "id": "family-words.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How do you say how many people are in your family? Give an example. [2]",
      "modelAnswer": "Say There are … of us in my family.\nFor example: There are four of us in my family.",
      "form": "short"
    },
    {
      "id": "family-words.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Describe your family in three sentences using words from the lesson. [3]",
      "modelAnswer": "There are five of us in my family.\nI have an elder sister and a younger brother.\nMy cousin lives near us (or our neighbours are friendly).",
      "form": "short"
    },
  ],
  // practice-bank:end
};

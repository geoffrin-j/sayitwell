import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 0 (Start here: the basics). Pronouns and possessives: I, me, my, mine.

export const pronouns: Topic = {
  id: "pronouns",
  ...usageLesson("pronouns", {
    title: "I, me, my, mine: words for people",
    summary: "The words that replace names: I, you, he, she, it, we, they before the verb; me, him, her, us, them after it; my, your, his, her, our, their before a thing; mine, yours, his, hers, ours, theirs on their own; he for a man and she for a woman; and slips like Me and my friend went, Him is my brother, This is mine pen and Myself Anu.",
    notes: [
      {
        heading: "Four forms for each person",
        text: "Each person has four forms. Learn them in a row:\n- **I** · me · my · mine\n- **you** · you · your · yours\n- **he** · him · his · his\n- **she** · her · her · hers\n- **it** · it · its · (not used)\n- **we** · us · our · ours\n- **they** · them · their · theirs",
      },
      {
        heading: "Which form where?",
        text: "1. **Before the verb** (who does it): **I** call. **She** works. **They** live here.\n2. **After the verb** or after *to, with, for*: Call **me**. I know **him**. Come with **us**.\n3. **Before a thing** (whose is it): **my** phone, **her** bag, **our** house.\n4. **On its own**, no thing after it: The phone is **mine**. Is this bag **yours**?",
      },
      {
        heading: "He for a man, she for a woman",
        tone: "tip",
        text: "Some Indian languages don't mark *he* and *she* the same way, so they get mixed in speech. Check every time:\n- My sister is a nurse. *He* works nights. ✗ → **She** works nights. ✓\n- My father called. *She* is fine. ✗ → **He** is fine. ✓\nFor things and animals, use **it**: My phone is old. **It** is slow.",
      },
      {
        heading: "Me and my friend, or my friend and I?",
        text: "Before the verb, put the other person first and use **I**:\n- *Me and my friend went to the film.* ✗ → **My friend and I went to the film.** ✓\nAfter the verb, use **me**:\n- She invited **my friend and me**. ✓",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Him is my brother* → **He is my brother.**\n- *This is mine pen* → **This is my pen.** / **This pen is mine.**\n- *Myself Anu* → **I'm Anu.**\n- *Give it to she* → **Give it to her.**\n- *The dog hurt it's leg* → **The dog hurt its leg.** (*it's* = it is; see Unit 10)",
      },
    ],
    sheet: {
      definitions: [
        { term: "I, he, she, we, they", meaning: "Before the verb: who does it." },
        { term: "me, him, her, us, them", meaning: "After the verb or after to, with, for." },
        { term: "my, his, her, our, their", meaning: "Before a thing: my phone." },
        { term: "mine, yours, hers, ours, theirs", meaning: "On their own: The phone is mine." },
      ],
      points: ["he = a man; she = a woman; it = a thing or animal.", "My friend and I went (before the verb).", "my pen, but the pen is mine."],
      mistakes: ["Him is my brother", "mine pen", "Myself Anu", "Me and my friend went"],
      tip: "Before the verb: I, he, she. After it: me, him, her.",
    },
    choose: [
      { name: "she", question: "*My aunt is a teacher. ___ teaches English.*", right: ["She", "Yes: an aunt is a woman."], wrong: [["He", "*He* is for a man."], ["Her", "*Her* comes after a verb or before a thing."], ["It", "*It* is for things and animals."]] },
      { name: "my", question: "Which is correct?", right: ["This is my bag.", "Yes: *my* before a thing."], wrong: [["This is mine bag.", "*mine* stands alone: *This bag is mine*."], ["This is me bag.", "*my bag*."], ["This is I bag.", "*my bag*."]] },
      { name: "friend", question: "Which is correct?", right: ["My friend and I went to the market.", "Yes: *I* before the verb, the other person first."], wrong: [["Me and my friend went to the market.", "Before the verb: *I*."], ["Myself and my friend went to the market.", "Not used like this."], ["I and my friend went to the market.", "Put the other person first: *My friend and I*."]] },
    ],
    speak: {
      prompt: "Listen, then say each line. Notice he, she, him, her.",
      lines: ["This is my brother. He works in Dubai.", "This is my sister. She is a nurse.", "I know him. He lives near us.", "Is this bag yours? No, it's hers.", "My friend and I went to the beach."],
    },
    message: {
      prompt: "A message to a new neighbour. Tap every sentence with the **wrong person word**. There are 4.",
      segments: [
        ok("Hello! I'm Lakshmi from flat 3B.", "Correct.", true),
        err(1, "Me and my husband moved in last week.", "**My husband and I moved in last week.**"),
        err(2, "My husband works at a bank. She leaves at eight.", "A husband is a man: **He leaves at eight.**"),
        ok("We have a son. His name is Arjun.", "Correct."),
        err(3, "Him is six years old.", "**He is six years old.**"),
        err(4, "If you find a red bicycle, it's our, so please call us.", "*our* needs a thing after it: **it's ours**."),
        ok("Thank you!", "Correct.", true),
      ],
      ideas: ["Me and my husband → My husband and I", "She leaves (a husband) → He leaves", "Him is → He is", "it's our → it's ours"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *Him is my cousin.*", answers: ["He is my cousin.", "He's my cousin."], why: "Before the verb: *he*." },
      { name: "fix2", question: "Correct the sentence and type it: *This is mine phone.*", answers: ["This is my phone.", "This phone is mine."], why: "*my phone* / *the phone is mine*." },
    ],
    teach: {
      prompt: "Teach it: how do you choose between I, me, my and mine?",
      model: "Each person has four forms: I, me, my, mine; he, him, his, his; she, her, her, hers; we, us, our, ours; they, them, their, theirs. Use I, he, she, we, they before the verb: I call. Use me, him, her, us, them after the verb or after to and with: Call me. Use my, his, her, our, their before a thing: my phone. Use mine, yours, hers, ours, theirs on their own: The phone is mine. He is for a man, she for a woman, it for a thing. And say My friend and I went, not Me and my friend went.",
    },
    exam: {
      sort: { question: "Before the verb or after it?", columns: ["before the verb", "after the verb"], rows: [["I", 0], ["me", 1], ["they", 0], ["them", 1]], why: "I, they before; me, them after." },
      tap: { question: "Tap the wrong word.", text: "My mother called. [He] said dinner is ready.", why: "A mother is a woman: *She*." },
      fix: { question: "Correct the sentence and type it: *Me and Rahul play cricket.*", answers: ["Rahul and I play cricket."], why: "*Rahul and I* before the verb." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "pronouns.p-he",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*My uncle is a farmer. ___ grows bananas.*",
      "options": [
        {
          "text": "He",
          "correct": true,
          "feedback": "Yes: an uncle is a man."
        },
        {
          "text": "Him",
          "feedback": "*Him* comes after the verb."
        },
        {
          "text": "It",
          "feedback": "*It* is for things."
        },
        {
          "text": "She",
          "feedback": "*She* is for a woman."
        }
      ]
    },
    {
      "id": "pronouns.p-me",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*Please call ___ after six.*",
      "options": [
        {
          "text": "I",
          "feedback": "*I* comes before the verb."
        },
        {
          "text": "my",
          "feedback": "*my* needs a thing after it."
        },
        {
          "text": "me",
          "correct": true,
          "feedback": "Yes: after the verb."
        },
        {
          "text": "mine",
          "feedback": "*mine* stands alone."
        }
      ]
    },
    {
      "id": "pronouns.p-our",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*This is ___ new house.*",
      "options": [
        {
          "text": "us",
          "feedback": "*us* comes after a verb."
        },
        {
          "text": "our",
          "correct": true,
          "feedback": "Yes: before a thing."
        },
        {
          "text": "ours",
          "feedback": "*ours* stands alone."
        },
        {
          "text": "we",
          "feedback": "*we* comes before a verb."
        }
      ]
    },
    {
      "id": "pronouns.p-hers",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*Is this umbrella Meena's? Yes, it's ___.*",
      "options": [
        {
          "text": "she",
          "feedback": "*she* comes before a verb."
        },
        {
          "text": "hers",
          "correct": true,
          "feedback": "Yes: on its own."
        },
        {
          "text": "his",
          "feedback": "Meena is a woman."
        },
        {
          "text": "her",
          "feedback": "*her* needs a thing after it."
        }
      ]
    },
    {
      "id": "pronouns.p-its",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "The cat is licking his paw.",
          "feedback": "For an animal, usually *its*."
        },
        {
          "text": "The cat is licking it's paw.",
          "feedback": "*it's* = it is."
        },
        {
          "text": "The cat is licking it paw.",
          "feedback": "*its paw*."
        },
        {
          "text": "The cat is licking its paw.",
          "correct": true,
          "feedback": "Yes: *its* = belonging to it."
        }
      ]
    },
    {
      "id": "pronouns.p-them",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I met Ravi and Sita and gave their the tickets.",
          "feedback": "*their* needs a thing after it."
        },
        {
          "text": "I met Ravi and Sita and gave them the tickets.",
          "correct": true,
          "feedback": "Yes: after the verb."
        },
        {
          "text": "I met Ravi and Sita and gave they the tickets.",
          "feedback": "After the verb: *them*."
        },
        {
          "text": "I met Ravi and Sita and gave theirs the tickets.",
          "feedback": "*them*."
        }
      ]
    },
    {
      "id": "pronouns.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "[Him] is my best friend.",
      "explanation": "*He*.",
      "form": "tap"
    },
    {
      "id": "pronouns.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "Is this [mine] book or yours?",
      "explanation": "*my book*.",
      "form": "tap"
    },
    {
      "id": "pronouns.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "My grandmother is 80. [He] still walks every day.",
      "explanation": "*She*.",
      "form": "tap"
    },
    {
      "id": "pronouns.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "Can you come with [we] to the temple?",
      "explanation": "*us*.",
      "form": "tap"
    },
    {
      "id": "pronouns.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "[Me] and my brother share a room.",
      "explanation": "*My brother and I*.",
      "form": "tap"
    },
    {
      "id": "pronouns.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "The company changed [it's] logo last year.",
      "explanation": "*its*.",
      "form": "tap"
    },
    {
      "id": "pronouns.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Before the verb or after it?",
      "columns": [
        "before the verb",
        "after the verb"
      ],
      "rows": [
        {
          "label": "we",
          "answer": [
            0
          ]
        },
        {
          "label": "us",
          "answer": [
            1
          ]
        },
        {
          "label": "he",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "we, he before; us after.",
      "form": "table"
    },
    {
      "id": "pronouns.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Before a thing, or on its own?",
      "columns": [
        "before a thing",
        "on its own"
      ],
      "rows": [
        {
          "label": "my",
          "answer": [
            0
          ]
        },
        {
          "label": "mine",
          "answer": [
            1
          ]
        },
        {
          "label": "their",
          "answer": [
            0
          ]
        },
        {
          "label": "theirs",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "my phone; it's mine.",
      "form": "table"
    },
    {
      "id": "pronouns.p-sort-d",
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
          "label": "My friend and I went.",
          "answer": [
            0
          ]
        },
        {
          "label": "Me and my friend went.",
          "answer": [
            1
          ]
        },
        {
          "label": "She invited my friend and me.",
          "answer": [
            0
          ]
        },
        {
          "label": "This is mine pen.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "I before the verb; me after; my pen.",
      "form": "table"
    },
    {
      "id": "pronouns.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *Her is my sister.*",
      "fields": [
        {
          "answers": [
            "She is my sister.",
            "She's my sister."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*She*.",
      "form": "fix"
    },
    {
      "id": "pronouns.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *Give the keys to he.*",
      "fields": [
        {
          "answers": [
            "Give the keys to him."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "After *to*: *him*.",
      "form": "fix"
    },
    {
      "id": "pronouns.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *Is this yours bag?*",
      "fields": [
        {
          "answers": [
            "Is this your bag?",
            "Is this bag yours?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*your bag* / *the bag is yours*.",
      "form": "fix"
    },
    {
      "id": "pronouns.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *My mother is a doctor. He works at a clinic.*",
      "fields": [
        {
          "answers": [
            "My mother is a doctor. She works at a clinic."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*She*.",
      "form": "fix"
    },
    {
      "id": "pronouns.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *Me and Anil are classmates.*",
      "fields": [
        {
          "answers": [
            "Anil and I are classmates."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Anil and I*.",
      "form": "fix"
    },
    {
      "id": "pronouns.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *The car is our, not their.*",
      "fields": [
        {
          "answers": [
            "The car is ours, not theirs."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "On their own: *ours*, *theirs*.",
      "form": "fix"
    },
    {
      "id": "pronouns.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is the difference between *my* and *mine*? Give an example of each. [2]",
      "modelAnswer": "My comes before a thing: This is my phone.\nMine stands on its own: This phone is mine.",
      "form": "short"
    },
    {
      "id": "pronouns.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "When do you use *he*, *she* and *it*? [2]",
      "modelAnswer": "He is for a man or boy, she for a woman or girl.\nIt is for a thing or an animal.",
      "form": "short"
    },
    {
      "id": "pronouns.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why is *Me and my friend went to Kochi* wrong? Correct it and give a sentence that uses *me* correctly. [3]",
      "modelAnswer": "Before the verb you need I, not me.\nPut the other person first: My friend and I went to Kochi.\nAfter the verb, me is right: She called my friend and me.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

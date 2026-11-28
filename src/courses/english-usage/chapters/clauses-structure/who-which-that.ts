import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, notes then a workshop (docs/english.md). Who / which / that / whose; no extra pronoun.

export const whoWhichThat: Topic = {
  id: "who-which-that",
  ...usageLesson("who-which-that", {
    title: "Who, which or that?",
    summary: "Joining information with who (people), which (things), that (people or things, in essential information), and whose (belonging), without repeating the pronoun (the man who he called me ✗) and with commas around extra information.",
    notes: [
      {
        heading: "Choosing the word",
        text: "- **who** for **people**: the doctor **who** treated me ✓\n- **which** for **things and animals**: the phone **which** I bought ✓\n- **that** for **people or things** in essential information: the phone **that** I bought, the man **that** called ✓\n- **whose** for **belonging**: the student **whose** bag was lost ✓\n✗ *the doctor which treated me* (people → *who*)",
      },
      {
        heading: "Don't repeat the subject or object",
        text: "The *who / which / that* already stands for the person or thing, so don't add another pronoun:\n- *The man who **he** called me was my uncle.* ✗ → **The man who called me was my uncle.** ✓\n- *The book that I read **it** was long.* ✗ → **The book that I read was long.** ✓",
      },
      {
        heading: "Commas for extra information",
        text: "- **Essential** information (which one?): no commas: *The students **who** passed got certificates.* (only those students)\n- **Extra** information (could be removed): commas and **who / which** (not *that*): *My manager, **who** is very kind, approved it.* ✓ (✗ *, that is very kind,*)",
      },
      {
        heading: "Join two sentences",
        tone: "example",
        text: "*I met a woman. She runs a bakery.* → **I met a woman who runs a bakery.**\n*This is the laptop. Its screen broke.* → **This is the laptop whose screen broke.**",
      },
      { heading: "Common mistakes", tone: "mistake", text: "- *the teacher which helped me* → **who**\n- *the man who he called* → **the man who called**\n- *My father, that is a doctor,* → **My father, who is a doctor,**\n- *the boy who his bike* → **the boy whose bike**" },
    ],
    sheet: {
      definitions: [
        { term: "who / which / that", meaning: "who = people; which = things; that = either, essential information only." },
        { term: "whose", meaning: "Belonging: the girl whose bag…" },
      ],
      points: ["No extra pronoun: the man who called (not who he called).", "Extra information: commas + who/which (never that)."],
      mistakes: ["teacher which", "who he called", ", that is…", "who his bike"],
      tip: "Person? who. Thing? which. Belonging? whose.",
    },
    choose: [
      { name: "who", question: "The nurse ___ looked after me was very kind.", right: ["who", "Yes. A person."], wrong: [["which", "Not for people."], ["whose", "That shows belonging."], ["who she", "No extra pronoun."]] },
      { name: "whose", question: "That's the colleague ___ car broke down.", right: ["whose", "Yes. Belonging."], wrong: [["who", "*who car* doesn't work."], ["who's", "*who is car*? No."], ["which", "Not for people."]] },
    ],
    message: {
      prompt: "A message. Tap every sentence with a **who / which / that / whose** mistake. There are 4.",
      segments: [
        err(1, "The engineer which fixed our network was excellent.", "Mistake: a person: **The engineer who fixed our network**.", true),
        ok("The router that he installed works perfectly.", "Correct: *that* for a thing, essential information."),
        err(2, "The cable that we bought it last month was faulty.", "Mistake: no extra *it*: **The cable that we bought last month**."),
        err(3, "Our office manager, that organised everything, deserves thanks.", "Mistake: extra information takes **who**: *Our office manager, who organised everything,*", true),
        err(4, "The intern who his laptop was stolen has a new one now.", "Mistake: belonging: **The intern whose laptop was stolen**."),
        ok("Anyone who needs help can call me.", "Correct."),
      ],
      ideas: ["engineer which → who", "that we bought it → that we bought", ", that organised → , who organised", "who his laptop → whose laptop"],
    },
    fixes: [
      { name: "fix1", question: "Join the sentences with *who* and type it: *I have a friend. She speaks five languages.*", answers: ["I have a friend who speaks five languages."], why: "*who* replaces *she*." },
      { name: "fix2", question: "Correct the sentence and type it: *The film which we watched it was boring.*", answers: ["The film which we watched was boring.", "The film that we watched was boring.", "The film we watched was boring."], why: "No extra *it*." },
    ],
    teach: {
      prompt: "Teach it: how do you choose between who, which, that and whose?",
      model: "Use who for people, which for things and animals, and that for either when the information is essential to say which one. Use whose for belonging, as in 'the student whose bag was lost'. Don't add an extra pronoun: say 'the man who called', not 'the man who he called'. For extra information that could be removed, use commas with who or which, never that.",
    },
    exam: {
      sort: { question: "Which word fits?", columns: ["who", "which", "whose"], rows: [["the singer ___ won", 0], ["the song ___ won", 1], ["the singer ___ song won", 2], ["the city ___ I love", 1]], why: "Person / thing / belonging." },
      tap: { question: "Tap the extra word.", text: "The house that we rented [it] had a garden.", why: "*that* already stands for the house." },
      fix: { question: "Correct the sentence and type it: *My sister, that lives in Goa, is visiting.*", answers: ["My sister, who lives in Goa, is visiting."], why: "Extra information: *who*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "who-which-that.p-who",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The man ___ fixed my car was friendly.",
      "options": [
        {
          "text": "whose",
          "feedback": "Belonging."
        },
        {
          "text": "which",
          "feedback": "Not for people."
        },
        {
          "text": "who he",
          "feedback": "No extra pronoun."
        },
        {
          "text": "who",
          "correct": true,
          "feedback": "Yes. A person."
        }
      ]
    },
    {
      "id": "who-which-that.p-which",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The phone ___ I bought is great.",
      "options": [
        {
          "text": "who",
          "feedback": "Not for things."
        },
        {
          "text": "which",
          "correct": true,
          "feedback": "Yes. A thing."
        },
        {
          "text": "which it",
          "feedback": "No extra pronoun."
        },
        {
          "text": "whose",
          "feedback": "Belonging."
        }
      ]
    },
    {
      "id": "who-which-that.p-whose",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "That's the girl ___ brother is a pilot.",
      "options": [
        {
          "text": "who's",
          "feedback": "*who is brother*? No."
        },
        {
          "text": "whose",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "which",
          "feedback": "Not for people."
        },
        {
          "text": "who",
          "feedback": "*who brother* doesn't work."
        }
      ]
    },
    {
      "id": "who-which-that.p-extra",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "My father, ___ is a teacher, loves books.",
      "options": [
        {
          "text": "whose",
          "feedback": "Wrong."
        },
        {
          "text": "that",
          "feedback": "Not after a comma."
        },
        {
          "text": "which",
          "feedback": "Not for people."
        },
        {
          "text": "who",
          "correct": true,
          "feedback": "Yes. Extra information: who."
        }
      ]
    },
    {
      "id": "who-which-that.p-noextra",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "The book whose I read was long.",
          "feedback": "Wrong."
        },
        {
          "text": "The book that I read was long.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The book that I read it was long.",
          "feedback": "Extra *it*."
        },
        {
          "text": "The book who I read was long.",
          "feedback": "Not for things."
        }
      ]
    },
    {
      "id": "who-which-that.p-person",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "The students who passed got prizes.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The students whose passed got prizes.",
          "feedback": "Wrong."
        },
        {
          "text": "The students who they passed got prizes.",
          "feedback": "Extra *they*."
        },
        {
          "text": "The students which passed got prizes.",
          "feedback": "People: *who*."
        }
      ]
    },
    {
      "id": "who-which-that.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "The doctor [which] treated me was kind.",
      "explanation": "*who*.",
      "form": "tap"
    },
    {
      "id": "who-which-that.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the extra word.",
      "text": "The cake that she made [it] was delicious.",
      "explanation": "No *it*.",
      "form": "tap"
    },
    {
      "id": "who-which-that.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "I met a man [who] car was stolen.",
      "explanation": "*whose*.",
      "form": "tap"
    },
    {
      "id": "who-which-that.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "My aunt, [that] lives in Delhi, is visiting.",
      "explanation": "*who*.",
      "form": "tap"
    },
    {
      "id": "who-which-that.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the extra word.",
      "text": "The people who [they] work here are kind.",
      "explanation": "No *they*.",
      "form": "tap"
    },
    {
      "id": "who-which-that.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "The company [who] I work for is growing.",
      "explanation": "A company: *which* / *that*.",
      "form": "tap"
    },
    {
      "id": "who-which-that.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "who or which?",
      "columns": [
        "who",
        "which"
      ],
      "rows": [
        {
          "label": "the teacher ___",
          "answer": [
            0
          ]
        },
        {
          "label": "the bus ___",
          "answer": [
            1
          ]
        },
        {
          "label": "the nurse ___",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "People: who.",
      "form": "table"
    },
    {
      "id": "who-which-that.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which word fits?",
      "columns": [
        "who",
        "which",
        "whose"
      ],
      "rows": [
        {
          "label": "the man ___ dog barked",
          "answer": [
            2
          ]
        },
        {
          "label": "the house ___ we rented",
          "answer": [
            1
          ]
        },
        {
          "label": "the woman ___ called",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Belonging: whose.",
      "form": "table"
    },
    {
      "id": "who-which-that.p-sort-d",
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
          "label": "My boss, who is kind, agreed.",
          "answer": [
            0
          ]
        },
        {
          "label": "My boss, that is kind, agreed.",
          "answer": [
            1
          ]
        },
        {
          "label": "The laptop that I use is old.",
          "answer": [
            0
          ]
        },
        {
          "label": "The laptop that I use it is old.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "No *that* after a comma; no extra pronoun.",
      "form": "table"
    },
    {
      "id": "who-which-that.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *The teacher which helped me retired.*",
      "fields": [
        {
          "answers": [
            "The teacher who helped me retired."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*who*.",
      "form": "fix"
    },
    {
      "id": "who-which-that.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *The pen that I lost it was new.*",
      "fields": [
        {
          "answers": [
            "The pen that I lost was new."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No *it*.",
      "form": "fix"
    },
    {
      "id": "who-which-that.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Join with *whose* and type it: *I know a boy. His father is a pilot.*",
      "fields": [
        {
          "answers": [
            "I know a boy whose father is a pilot."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*whose*.",
      "form": "fix"
    },
    {
      "id": "who-which-that.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Join with *who* and type it: *I have a cousin. She lives in Dubai.*",
      "fields": [
        {
          "answers": [
            "I have a cousin who lives in Dubai."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*who*.",
      "form": "fix"
    },
    {
      "id": "who-which-that.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *My manager, that is very strict, approved it.*",
      "fields": [
        {
          "answers": [
            "My manager, who is very strict, approved it."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*who*.",
      "form": "fix"
    },
    {
      "id": "who-which-that.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *The man who his car broke down called us.*",
      "fields": [
        {
          "answers": [
            "The man whose car broke down called us."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*whose*.",
      "form": "fix"
    },
    {
      "id": "who-which-that.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "When do we use *who* and when *which*? [2]",
      "modelAnswer": "Who is used for people, e.g. the doctor who helped me.\nWhich is used for things, e.g. the phone which I bought.",
      "form": "short"
    },
    {
      "id": "who-which-that.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is *The man who he called me* wrong? [2]",
      "modelAnswer": "Who already stands for the man.\nAdding he repeats the subject, so say The man who called me.",
      "form": "short"
    },
    {
      "id": "who-which-that.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain why we write *My sister, who lives in Goa,* and not *My sister, that lives in Goa,*. [3]",
      "modelAnswer": "The commas show the information is extra.\nExtra information uses who for people or which for things.\nThat is only used for essential information, without commas.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

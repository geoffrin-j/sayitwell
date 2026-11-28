import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, notes then a workshop (docs/english.md). Sentence fragments.

export const fragments: Topic = {
  id: "fragments",
  ...usageLesson("fragments", {
    title: "Half sentences: fragments",
    summary: "Spotting fragments, pieces of a sentence written as if they were complete (Because the bus was late. Which was annoying. For example, Delhi and Pune.), and fixing them by joining them to the sentence next to them or adding what's missing.",
    notes: [
      {
        heading: "What a fragment is",
        text: "A **fragment** is part of a sentence that starts with a capital letter and ends with a full stop, but **can't stand alone**:\n- *Because the bus was late.* ✗ (because what?)\n- *Which was very annoying.* ✗\n- *For example, Delhi and Pune.* ✗\n- *Hoping to hear from you soon.* ✗ (common at the end of emails)",
      },
      {
        heading: "Why it happens",
        text: "Fragments usually come from adding an afterthought with a full stop. In speech that's natural, but in writing it looks unfinished. Watch words that start fragments: *because, although, when, if, which, who, such as, for example, especially*, and *-ing* words.",
      },
      {
        heading: "Two fixes",
        text: "1. **Join it** to the sentence before or after: *I was late **because the bus was late**.* ✓ / *We visited two cities, **for example Delhi and Pune**.* ✓\n2. **Complete it**: *Which was very annoying.* → **This was very annoying.** ✓ / *Hoping to hear from you soon.* → **I hope to hear from you soon.** ✓",
      },
      {
        heading: "Find and fix",
        tone: "example",
        text: "*The meeting was cancelled. Because the manager was ill.*\n→ The second part can't stand alone. Join it: **The meeting was cancelled because the manager was ill.**",
      },
      { heading: "Common mistakes", tone: "mistake", text: "- *Because I was tired.* (alone) → join it to a main sentence\n- *Such as rice and dal.* → **…food such as rice and dal.**\n- *Looking forward to your reply.* → **I look forward to your reply.** (in formal emails)" },
    ],
    sheet: {
      definitions: [{ term: "Fragment", meaning: "Part of a sentence written as if complete; it can't stand alone." }],
      points: ["Fix: join it to the next sentence, or add what's missing.", "Watch: because, which, such as, for example, -ing starts."],
      mistakes: ["Because I was tired.", "Such as rice and dal.", "Hoping to hear from you."],
      tip: "Read it alone: does it make complete sense?",
    },
    choose: [
      { name: "which", question: "Which is a complete sentence?", right: ["I missed the train because I overslept.", "Yes."], wrong: [["Because I overslept.", "A fragment."], ["Which made me late.", "A fragment."], ["Missing the train because of oversleeping.", "No main verb: a fragment."]] },
      { name: "email", question: "Which email ending is a complete sentence?", right: ["I look forward to hearing from you.", "Yes."], wrong: [["Looking forward to hearing from you.", "Common, but a fragment: no subject or main verb."], ["Hoping for a reply.", "A fragment."], ["Waiting for your reply.", "A fragment."]] },
    ],
    message: {
      prompt: "An email. Tap every sentence that is a **fragment**. There are 4.",
      segments: [
        ok("I am writing about my order from last week.", "Correct: a complete sentence.", true),
        err(1, "Because it still hasn't arrived.", "Fragment: join it: **…from last week, because it still hasn't arrived.**"),
        err(2, "Which is very disappointing.", "Fragment: **This is very disappointing.**"),
        err(3, "Especially as I paid extra for express delivery.", "Fragment: join it: **…disappointing, especially as I paid extra for express delivery.**", true),
        ok("The tracking page says it was delivered on Monday.", "Correct."),
        err(4, "Hoping for a quick solution.", "Fragment: **I hope you can find a quick solution.**"),
      ],
      ideas: ["Because it still hasn't arrived.", "Which is very disappointing.", "Especially as I paid extra…", "Hoping for a quick solution."],
    },
    fixes: [
      { name: "fix1", question: "Join the fragment to the sentence and type it: *We stayed indoors. Because it was raining.*", answers: ["We stayed indoors because it was raining."], why: "One sentence." },
      { name: "fix2", question: "Make it a complete sentence and type it: *Looking forward to meeting you.*", answers: ["I look forward to meeting you.", "I am looking forward to meeting you.", "I'm looking forward to meeting you."], why: "Add a subject and verb." },
    ],
    teach: {
      prompt: "Teach it: what is a sentence fragment, and how do you fix it?",
      model: "A fragment is part of a sentence written with a capital letter and a full stop as if it were complete, but it can't stand alone, such as 'Because the bus was late.' or 'Which was annoying.'. It often starts with because, which, such as, for example or an -ing word. Fix it by joining it to the sentence before or after, or by adding the missing subject and verb, as in 'I hope to hear from you soon.'",
    },
    exam: {
      sort: { question: "Complete sentence or fragment?", columns: ["Complete", "Fragment"], rows: [["She called me last night.", 0], ["Although she was busy.", 1], ["Especially in winter.", 1], ["I prefer tea.", 0]], why: "Can it stand alone?" },
      tap: { question: "Tap the fragment.", text: "We need more chairs. [For example, for the guests.] Please order them today.", why: "It can't stand alone." },
      fix: { question: "Join the fragment and type it: *I couldn't sleep. Because of the noise.*", answers: ["I couldn't sleep because of the noise."], why: "One sentence." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "fragments.p-which",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is a complete sentence?",
      "options": [
        {
          "text": "I stayed home because I was ill.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Staying home because ill.",
          "feedback": "Fragment."
        },
        {
          "text": "Because I was ill.",
          "feedback": "Fragment."
        },
        {
          "text": "Which was a pity.",
          "feedback": "Fragment."
        }
      ]
    },
    {
      "id": "fragments.p-such",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is complete?",
      "options": [
        {
          "text": "For example, mangoes.",
          "feedback": "Fragment."
        },
        {
          "text": "Especially mangoes.",
          "feedback": "Fragment."
        },
        {
          "text": "Such as mangoes and grapes.",
          "feedback": "Fragment."
        },
        {
          "text": "We sell fruit such as mangoes and grapes.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "fragments.p-ing",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is complete?",
      "options": [
        {
          "text": "Waiting for your reply.",
          "feedback": "Fragment."
        },
        {
          "text": "Hoping to meet you.",
          "feedback": "Fragment."
        },
        {
          "text": "I look forward to meeting you.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Looking forward to meeting you.",
          "feedback": "No subject or main verb."
        }
      ]
    },
    {
      "id": "fragments.p-join",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Best fix for: *We cancelled the picnic. Because of the rain.*",
      "options": [
        {
          "text": "We cancelled the picnic because of the rain.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Because of the rain. We cancelled the picnic.",
          "feedback": "Still a fragment."
        },
        {
          "text": "We cancelled. The picnic because of the rain.",
          "feedback": "Worse."
        },
        {
          "text": "We cancelled the picnic. Because, of the rain.",
          "feedback": "Still a fragment."
        }
      ]
    },
    {
      "id": "fragments.p-although",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is complete?",
      "options": [
        {
          "text": "Although it was late, we kept working.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Although we kept.",
          "feedback": "Fragment."
        },
        {
          "text": "Although late, working.",
          "feedback": "Fragment."
        },
        {
          "text": "Although it was late.",
          "feedback": "Fragment."
        }
      ]
    },
    {
      "id": "fragments.p-complete",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Best fix for: *Which was very kind of her.*",
      "options": [
        {
          "text": "This was very kind of her.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Which, was very kind of her.",
          "feedback": "Still a fragment."
        },
        {
          "text": "Was very kind of her.",
          "feedback": "No subject."
        },
        {
          "text": "Which was very kind.",
          "feedback": "Still a fragment."
        }
      ]
    },
    {
      "id": "fragments.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the fragment.",
      "text": "I'm late. [Because the bus broke down.] Sorry!",
      "explanation": "Join it: *I'm late because…*",
      "form": "tap"
    },
    {
      "id": "fragments.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the fragment.",
      "text": "She loves sport. [Especially cricket.] She plays every week.",
      "explanation": "Join it: *…sport, especially cricket*.",
      "form": "tap"
    },
    {
      "id": "fragments.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the fragment.",
      "text": "We visited the museum. [Which was huge.]",
      "explanation": "*It was huge.*",
      "form": "tap"
    },
    {
      "id": "fragments.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the fragment.",
      "text": "Please call me. [Hoping to hear from you soon.]",
      "explanation": "*I hope to hear from you soon.*",
      "form": "tap"
    },
    {
      "id": "fragments.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the fragment.",
      "text": "The new system is faster. [For example, the reports.] They now take seconds.",
      "explanation": "Join or complete it.",
      "form": "tap"
    },
    {
      "id": "fragments.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the fragment.",
      "text": "[Although the plan was good.] We didn't have enough money.",
      "explanation": "Join: *Although the plan was good, we…*",
      "form": "tap"
    },
    {
      "id": "fragments.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Complete or fragment?",
      "columns": [
        "Complete",
        "Fragment"
      ],
      "rows": [
        {
          "label": "He laughed.",
          "answer": [
            0
          ]
        },
        {
          "label": "Because he laughed.",
          "answer": [
            1
          ]
        },
        {
          "label": "Which surprised me.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Can it stand alone?",
      "form": "table"
    },
    {
      "id": "fragments.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Complete or fragment?",
      "columns": [
        "Complete",
        "Fragment"
      ],
      "rows": [
        {
          "label": "I look forward to your reply.",
          "answer": [
            0
          ]
        },
        {
          "label": "Looking forward to your reply.",
          "answer": [
            1
          ]
        },
        {
          "label": "For example, Pune.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Subject + main verb.",
      "form": "table"
    },
    {
      "id": "fragments.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Complete or fragment?",
      "columns": [
        "Complete",
        "Fragment"
      ],
      "rows": [
        {
          "label": "Although tired, she finished the race.",
          "answer": [
            0
          ]
        },
        {
          "label": "Although she was tired.",
          "answer": [
            1
          ]
        },
        {
          "label": "Such as tea and coffee.",
          "answer": [
            1
          ]
        },
        {
          "label": "We drink tea and coffee.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Fragments need joining.",
      "form": "table"
    },
    {
      "id": "fragments.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Join and type it: *I was hungry. Because I missed lunch.*",
      "fields": [
        {
          "answers": [
            "I was hungry because I missed lunch."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "One sentence.",
      "form": "fix"
    },
    {
      "id": "fragments.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Complete it and type it: *Looking forward to your reply.*",
      "fields": [
        {
          "answers": [
            "I look forward to your reply.",
            "I'm looking forward to your reply.",
            "I am looking forward to your reply."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Add a subject.",
      "form": "fix"
    },
    {
      "id": "fragments.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Join and type it: *I like fruit. Especially mangoes.*",
      "fields": [
        {
          "answers": [
            "I like fruit, especially mangoes."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Join with a comma.",
      "form": "fix"
    },
    {
      "id": "fragments.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Complete it and type it: *Which was a big mistake.*",
      "fields": [
        {
          "answers": [
            "This was a big mistake.",
            "That was a big mistake.",
            "It was a big mistake."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Add a subject.",
      "form": "fix"
    },
    {
      "id": "fragments.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Join and type it: *Although the hotel was cheap. It was very clean.*",
      "fields": [
        {
          "answers": [
            "Although the hotel was cheap, it was very clean."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "One sentence.",
      "form": "fix"
    },
    {
      "id": "fragments.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Join and type it: *We need more staff. For example, in the kitchen.*",
      "fields": [
        {
          "answers": [
            "We need more staff, for example in the kitchen."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Join it.",
      "form": "fix"
    },
    {
      "id": "fragments.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is a sentence fragment? Give an example. [2]",
      "modelAnswer": "Part of a sentence written as if it were complete.\nFor example: Because I was late.",
      "form": "short"
    },
    {
      "id": "fragments.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two ways to fix a fragment. [2]",
      "modelAnswer": "Join it to the sentence before or after.\nAdd the missing subject and verb to make it complete.",
      "form": "short"
    },
    {
      "id": "fragments.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why is *Hoping to hear from you soon.* a fragment, and what is a complete version? [3]",
      "modelAnswer": "It has no subject.\nHoping is not a complete main verb on its own.\nA complete version is I hope to hear from you soon.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

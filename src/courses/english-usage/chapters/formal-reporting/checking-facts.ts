import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 36 (Formal: public voice). Checking facts before you publish or share.

export const checkingFacts: Topic = {
  id: "checking-facts",
  ...usageLesson("checking-facts", {
    title: "Checking facts before you publish",
    summary: "The habits of careful reporters, for anyone who posts, writes or shares in public: finding the original source (not a screenshot of a screenshot), confirming with a second independent source, checking names, numbers, dates and places, checking that a photo or video is from the right time and place, saying how sure you are (confirmed, according to, unconfirmed reports), asking the person involved for their side, correcting mistakes openly (Correction: an earlier version said 40 homes; it was 400), and slips like Breaking! (with no source), I heard that…, and deleting a mistake quietly.",
    workshop: "Sort strong and weak sources, then write an honest correction.",
    notes: [
      {
        heading: "Find the original source",
        text: "- A forwarded message, a screenshot or *my cousin heard* is **not** a source.\n- Look for the **original**: the official statement, the report itself, the person who saw it.\n- Ask: **Who said this first? How do they know?**",
      },
      {
        heading: "Confirm with a second source",
        text: "- Before publishing, confirm the key fact with **a second, independent source**: someone else who saw it, an official, a document.\n- Check **names, numbers, dates and places** one by one.\n- **Photos and videos**: is this really from today, and from here? Old pictures are often reused for new events.",
      },
      {
        heading: "Say how sure you are",
        text: "- **Confirmed**: *The council confirmed that the road will close.*\n- **According to**: *According to two residents, the fire started at 9 pm.*\n- **Unconfirmed**: *There are unconfirmed reports that…* (and say you're checking)\n- **Ask the other side**: *We contacted the company for comment.*",
      },
      {
        heading: "Correct mistakes openly",
        text: "Everyone makes mistakes. Careful writers **fix them in public**:\n- **Correction: an earlier version of this post said 40 homes were affected. The correct number is 400. We apologise for the error.**\nDeleting quietly, or pretending it never happened, damages trust more than the mistake.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Breaking!* with no source\n- *I heard that…* as if it were fact\n- One source only for a serious claim\n- An old photo shared as today's\n- Quietly deleting a mistake instead of correcting it",
      },
    ],
    sheet: {
      definitions: [
        { term: "original source", meaning: "Where information first came from." },
        { term: "independent source", meaning: "A second source that didn't get it from the first." },
        { term: "correction", meaning: "A public note fixing an earlier mistake." },
      ],
      points: ["Find the original source.", "Confirm with a second, independent source; check names, numbers, dates, photos.", "Say how sure you are; ask the other side; correct openly."],
      mistakes: ["Breaking! with no source", "one source only", "deleting quietly"],
      tip: "Who said this first, and how do they know?",
    },
    choose: [
      { name: "source", question: "Which is the strongest source?", right: ["the council's official statement", "Yes: the original."], wrong: [["a screenshot in a group chat", "Not original."], ["my cousin heard it", "Second-hand."], ["a post with 10,000 likes", "Popular isn't proof."]] },
      { name: "photo", question: "A dramatic flood photo is going round *from today*. What do you check?", right: ["whether it's really from today and from this place", "Yes."], wrong: [["how many people shared it", "Not proof."], ["whether it looks real", "Old photos look real."], ["nothing: share it fast", "Check first."]] },
      { name: "correction", question: "You posted *40 homes* but it was 400. Best action?", right: ["post a clear correction with the right number and an apology", "Yes."], wrong: [["delete it quietly", "Damages trust."], ["leave it", "Wrong information spreads."], ["change it and say nothing", "Be open."]] },
    ],
    write: {
      task: "Yesterday, your community page posted: *Breaking: the market will close for a month from Monday!* It turns out only the **fish section** will close, for **one week**, for repairs (the **market committee** confirmed this today). Write a short, honest **correction** (40–80 words).",
      target: [40, 80],
      frame: [
        { label: "Correction", hint: "*Correction: yesterday we posted that…*" },
        { label: "The right facts", hint: "*In fact, only…*" },
        { label: "Source", hint: "*The market committee confirmed…*" },
        { label: "Apology", hint: "*We apologise for…*" },
      ],
      parts: [
        { label: "Correction", pattern: /\bcorrection\b/i, missing: "Start with *Correction:*" },
        { label: "The right facts", pattern: /\bfish\b[^.]*\bweek\b|\bweek\b[^.]*\bfish\b/i, missing: "Give the right facts: only the fish section, for one week." },
        { label: "Source", pattern: /\bcommittee\b/i, missing: "Name the source: the market committee." },
        { label: "Apology", pattern: /\b(?:apologise|sorry)\b/i, missing: "Apologise for the error." },
      ],
      checklist: ["*Correction* at the start.", "What we said, and the right facts.", "The source.", "A short apology.", "No excuses."],
      model: ["Correction: yesterday we posted that the whole market would close for a month from Monday. That was wrong.", "In fact, only the fish section will close, for one week, for repairs. The rest of the market stays open as usual.", "The market committee confirmed this today.", "We apologise for the error and for any worry it caused."],
    },
    teach: {
      prompt: "Teach it: how do you check facts before you publish or share?",
      model: "Find the original source, not a forwarded screenshot, and ask who said it first and how they know. Confirm the key facts with a second, independent source, and check names, numbers, dates and places, including whether a photo is really from that time and place. Say how sure you are with confirmed, according to or unconfirmed, and ask the other side for comment. If you get something wrong, post a clear correction with the right facts and an apology; don't delete it quietly.",
    },
    exam: {
      sort: { question: "Strong or weak source?", columns: ["strong", "weak"], rows: [["the official report itself", 0], ["a forwarded screenshot", 1], ["two eyewitnesses who don't know each other", 0], ["I heard that…", 1]], why: "Original and independent sources." },
      tap: { question: "Tap the unsourced claim.", text: "[Breaking! The bridge is closing forever!] Please share.", why: "Who said so?" },
      fix: { question: "Type the word for a public note fixing an earlier mistake.", answers: ["correction"], why: "*correction*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "checking-facts.p-source",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is an original source?",
      "options": [
        {
          "text": "my cousin heard",
          "feedback": "No."
        },
        {
          "text": "a viral post",
          "feedback": "No."
        },
        {
          "text": "the council's official statement",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a screenshot of a screenshot",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "checking-facts.p-second",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Before publishing a key fact, you should:",
      "options": [
        {
          "text": "trust one forward",
          "feedback": "No."
        },
        {
          "text": "count the likes",
          "feedback": "No."
        },
        {
          "text": "publish first, check later",
          "feedback": "No."
        },
        {
          "text": "confirm it with a second, independent source",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "checking-facts.p-photo",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A flood photo is going round *from today*. What do you check?",
      "options": [
        {
          "text": "whether it looks dramatic",
          "feedback": "No."
        },
        {
          "text": "how many shared it",
          "feedback": "No."
        },
        {
          "text": "nothing",
          "feedback": "Check."
        },
        {
          "text": "whether it's really from today and this place",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "checking-facts.p-unconfirmed",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "If you can't confirm something yet, you say:",
      "options": [
        {
          "text": "Breaking!",
          "feedback": "No source."
        },
        {
          "text": "It's confirmed.",
          "feedback": "Untrue."
        },
        {
          "text": "There are unconfirmed reports that…",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Everyone knows…",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "checking-facts.p-other",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Before publishing a story about a company, you should:",
      "options": [
        {
          "text": "ask the company for comment",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "publish anonymously",
          "feedback": "Not the fix."
        },
        {
          "text": "ignore them",
          "feedback": "Ask."
        },
        {
          "text": "guess their reply",
          "feedback": "Never."
        }
      ]
    },
    {
      "id": "checking-facts.p-correct",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "You made a mistake in a post. Best action?",
      "options": [
        {
          "text": "delete it quietly",
          "feedback": "Damages trust."
        },
        {
          "text": "post a clear correction and apologise",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "blame someone else",
          "feedback": "No."
        },
        {
          "text": "leave it",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "checking-facts.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the unsourced claim.",
      "text": "[Breaking! The bridge is closing forever!] Share now.",
      "explanation": "Who says?",
      "form": "tap"
    },
    {
      "id": "checking-facts.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the strong source.",
      "text": "I checked [the council's official notice] before posting.",
      "explanation": "Original.",
      "form": "tap"
    },
    {
      "id": "checking-facts.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the weak source.",
      "text": "[My cousin heard] that the school will close.",
      "explanation": "Second-hand.",
      "form": "tap"
    },
    {
      "id": "checking-facts.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the honest uncertainty.",
      "text": "[There are unconfirmed reports] of a fire; we're checking.",
      "explanation": "How sure.",
      "form": "tap"
    },
    {
      "id": "checking-facts.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the correction.",
      "text": "[Correction: an earlier version said 40 homes. The correct number is 400.]",
      "explanation": "Open correction.",
      "form": "tap"
    },
    {
      "id": "checking-facts.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the request for the other side.",
      "text": "[We contacted the company for comment.]",
      "explanation": "The other side.",
      "form": "tap"
    },
    {
      "id": "checking-facts.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Strong or weak source?",
      "columns": [
        "strong",
        "weak"
      ],
      "rows": [
        {
          "label": "the official report",
          "answer": [
            0
          ]
        },
        {
          "label": "a forwarded screenshot",
          "answer": [
            1
          ]
        },
        {
          "label": "two independent eyewitnesses",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Sources.",
      "form": "table"
    },
    {
      "id": "checking-facts.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "How sure?",
      "columns": [
        "confirmed",
        "attributed",
        "unconfirmed"
      ],
      "rows": [
        {
          "label": "The council confirmed…",
          "answer": [
            0
          ]
        },
        {
          "label": "According to two residents…",
          "answer": [
            1
          ]
        },
        {
          "label": "There are reports, not yet checked, that…",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Certainty.",
      "form": "table"
    },
    {
      "id": "checking-facts.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good habit or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "correcting openly",
          "answer": [
            0
          ]
        },
        {
          "label": "deleting quietly",
          "answer": [
            1
          ]
        },
        {
          "label": "checking the date of a photo",
          "answer": [
            0
          ]
        },
        {
          "label": "one source for a serious claim",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "checking-facts.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for a public note fixing an earlier mistake.",
      "fields": [
        {
          "answers": [
            "correction"
          ],
          "format": "text"
        }
      ],
      "explanation": "*correction*.",
      "form": "fix"
    },
    {
      "id": "checking-facts.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Who said this first?"
      ],
      "explanation": "The source.",
      "form": "fix"
    },
    {
      "id": "checking-facts.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it honest and type it: *Breaking: there's a fire at the mill!* (not yet confirmed; start *There are unconfirmed reports*)",
      "fields": [
        {
          "answers": [
            "There are unconfirmed reports of a fire at the mill.",
            "There are unconfirmed reports of a fire at the mill. We're checking."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Honest.",
      "form": "fix"
    },
    {
      "id": "checking-facts.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Attribute it and type it: *The fire started at 9 pm.* (two residents; start *According to*)",
      "fields": [
        {
          "answers": [
            "According to two residents, the fire started at 9 pm."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Attribution.",
      "form": "fix"
    },
    {
      "id": "checking-facts.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "We contacted the company for comment."
      ],
      "explanation": "The other side.",
      "form": "fix"
    },
    {
      "id": "checking-facts.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Write a correction and type it: (you said 40 homes; it was 400; start *Correction:*)",
      "fields": [
        {
          "answers": [
            "Correction: we said 40 homes, but the correct number is 400.",
            "Correction: an earlier version said 40 homes. The correct number is 400.",
            "Correction: it was 400 homes, not 40."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Open.",
      "form": "fix"
    },
    {
      "id": "checking-facts.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is an original source? Give an example. [2]",
      "modelAnswer": "Where information first came from.\nFor example, the council's official statement.",
      "form": "short"
    },
    {
      "id": "checking-facts.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What should you check about a photo before sharing it? [2]",
      "modelAnswer": "That it's really from that time.\nThat it's really from that place.",
      "form": "short"
    },
    {
      "id": "checking-facts.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "How should you correct a mistake you published? [3]",
      "modelAnswer": "Post a clear correction, saying what was wrong.\nGive the right facts.\nApologise; don't delete it quietly.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

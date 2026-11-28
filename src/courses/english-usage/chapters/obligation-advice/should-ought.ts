import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// General English, notes then a workshop (docs/english.md). Should / ought to / should have.

export const shouldOught: Topic = {
  id: "should-ought",
  ...usageLesson("should-ought", {
    title: "Should and ought to",
    summary: "Giving advice and saying what's right with should and ought to: the forms (should + verb, ought to + verb), negatives, how they compare with must, and should have done for regrets and criticism of the past.",
    notes: [
      {
        heading: "Advice and what's right",
        text: "- **should** + base verb: You **should** see a doctor. ✓ (✗ *should to see*)\n- **ought to** + base verb: You **ought to** see a doctor. ✓ (same meaning, a little more formal; ✗ *ought see*)\n- Negatives: You **shouldn't** worry. / You **ought not to** worry. ✓\n- Questions: **Should** I tell her? ✓",
      },
      {
        heading: "How strong?",
        text: "- **should / ought to**: advice, the right thing to do. You **should** revise.\n- **must / have to**: necessary, no choice. You **must** show your ticket.\n*Should* leaves the choice to you; *must* doesn't.",
      },
      {
        heading: "Regrets about the past: should have",
        text: "**should have** + past participle: something was the right thing to do, but it **didn't happen**.\n- I **should have** studied harder. (I didn't.) ✓\n- You **shouldn't have** said that. (You did.) ✓\n- ✗ *should had*, ✗ *should of* (it sounds like *should've*, but it's *have*).",
      },
      {
        heading: "Advice or regret?",
        tone: "example",
        text: "Your friend has a toothache now → *You **should** see a dentist.*\nYour friend ignored the toothache for weeks and now it's worse → *You **should have** seen a dentist earlier.*",
      },
      { heading: "Memory trick", tone: "tip", text: "- **ought** always comes with **to**: *ought to*.\n- *should've* = **should have**, never *should of*." },
      { heading: "Common mistakes", tone: "mistake", text: "- *You should to rest* → **should rest**\n- *You ought rest* → **ought to rest**\n- *I should had called* → **should have called**\n- *You should of told me* → **should have told me**" },
    ],
    sheet: {
      definitions: [
        { term: "should / ought to", meaning: "Advice, the right thing: should + verb; ought to + verb." },
        { term: "should have done", meaning: "It was right, but it didn't happen: a regret or criticism." },
      ],
      points: ["should = advice (a choice); must = necessary.", "Negative: shouldn't / ought not to.", "should've = should have, never should of."],
      mistakes: ["should to", "ought rest", "should had", "should of"],
      tip: "ought needs *to*; should never takes *to*.",
    },
    choose: [
      { name: "advice", question: "You look tired. You ___ go to bed early.", right: ["should", "Yes. Advice."], wrong: [["should to", "No *to* after *should*."], ["ought", "Needs *to*: *ought to*."], ["must to", "No *to*, and too strong."]] },
      { name: "regret", question: "I failed the test. I ___ revised more.", right: ["should have", "Yes. A regret about the past."], wrong: [["should", "That's advice for now."], ["should had", "*should have* + past participle."], ["should of", "It's *should have*."]] },
    ],
    message: {
      prompt: "Here's a message giving advice. Tap every sentence with a **should / ought to** mistake. There are 4.",
      segments: [
        ok("Sorry to hear you're feeling ill.", "Correct.", true),
        err(1, "You should to drink plenty of water.", "Mistake: no *to* after *should*: **should drink**."),
        err(2, "You ought rest for a day or two.", "Mistake: **ought to** rest."),
        ok("You shouldn't go to training until you feel better.", "Correct: negative advice."),
        err(3, "Honestly, you should of stayed at home yesterday.", "Mistake: **should have** stayed.", true),
        err(4, "I should had warned you about the cold weather.", "Mistake: **should have** warned."),
      ],
      ideas: ["should to drink → should drink", "ought rest → ought to rest", "should of stayed → should have", "should had warned → should have"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *We ought leave now.*", answers: ["We ought to leave now."], why: "*ought to*." },
      { name: "fix2", question: "Correct the sentence and type it: *You should of asked me first.*", answers: ["You should have asked me first.", "You should've asked me first."], why: "*should have* + past participle." },
    ],
    teach: {
      prompt: "Teach it: how do you use should and ought to?",
      model: "Use should or ought to for advice or the right thing to do: should is followed by the base verb with no to, and ought always needs to, as in 'you ought to rest'. They are weaker than must, which means something is necessary. For regrets or criticism about the past, use should have with a past participle, as in 'I should have studied', never should had or should of.",
    },
    exam: {
      sort: { question: "Advice now, or a regret about the past?", columns: ["Advice now", "Regret / criticism"], rows: [["You should wear a helmet.", 0], ["You should have worn a helmet.", 1], ["I shouldn't have shouted.", 1], ["You ought to apologise.", 0]], why: "should have + past participle = past." },
      tap: { question: "Tap the wrong word.", text: "You should [of] told me earlier.", why: "*should have told*." },
      fix: { question: "Correct the sentence and type it: *She should to see a doctor.*", answers: ["She should see a doctor.", "She ought to see a doctor."], why: "*should see* (no *to*)." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "should-ought.p-advice",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "You ___ drink more water.",
      "options": [
        {
          "text": "ought",
          "feedback": "Needs *to*."
        },
        {
          "text": "should",
          "correct": true,
          "feedback": "Yes. Advice."
        },
        {
          "text": "should to",
          "feedback": "No *to*."
        },
        {
          "text": "must to",
          "feedback": "No *to*."
        }
      ]
    },
    {
      "id": "should-ought.p-ought",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "We ___ leave before it gets dark.",
      "options": [
        {
          "text": "ought",
          "feedback": "Needs *to*."
        },
        {
          "text": "should to",
          "feedback": "No *to*."
        },
        {
          "text": "ought to",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "oughts to",
          "feedback": "No *-s*."
        }
      ]
    },
    {
      "id": "should-ought.p-neg",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "You ___ eat so much sugar.",
      "options": [
        {
          "text": "ought not",
          "feedback": "Needs *to*: *ought not to*."
        },
        {
          "text": "shouldn't",
          "correct": true,
          "feedback": "Yes. Negative advice."
        },
        {
          "text": "don't should",
          "feedback": "Not a form."
        },
        {
          "text": "shouldn't to",
          "feedback": "No *to*."
        }
      ]
    },
    {
      "id": "should-ought.p-regret",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "I missed the train. I ___ left earlier.",
      "options": [
        {
          "text": "should had",
          "feedback": "*should have*."
        },
        {
          "text": "should have",
          "correct": true,
          "feedback": "Yes. A regret."
        },
        {
          "text": "should of",
          "feedback": "*should have*."
        },
        {
          "text": "should",
          "feedback": "Advice now, not a regret."
        }
      ]
    },
    {
      "id": "should-ought.p-strength",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is strongest?",
      "options": [
        {
          "text": "You must wear a seatbelt.",
          "correct": true,
          "feedback": "Yes. *must* = necessary."
        },
        {
          "text": "You ought to wear a seatbelt.",
          "feedback": "Advice."
        },
        {
          "text": "You should wear a seatbelt.",
          "feedback": "Advice."
        },
        {
          "text": "You might wear a seatbelt.",
          "feedback": "Possibility."
        }
      ]
    },
    {
      "id": "should-ought.p-criticism",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "You shouldn't had shouted at him.",
          "feedback": "*have*."
        },
        {
          "text": "You didn't should shout at him.",
          "feedback": "Not a form."
        },
        {
          "text": "You shouldn't of shouted at him.",
          "feedback": "*have*."
        },
        {
          "text": "You shouldn't have shouted at him.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "should-ought.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "You should [to] see a dentist.",
      "explanation": "No *to*.",
      "form": "tap"
    },
    {
      "id": "should-ought.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "She [oughts] to rest.",
      "explanation": "*ought to*.",
      "form": "tap"
    },
    {
      "id": "should-ought.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "I should [of] brought an umbrella.",
      "explanation": "*should have*.",
      "form": "tap"
    },
    {
      "id": "should-ought.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "We should [had] asked first.",
      "explanation": "*should have*.",
      "form": "tap"
    },
    {
      "id": "should-ought.p-tap-d1",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two wrong words.",
      "text": "You [ought] apologise, and you should [of] done it yesterday.",
      "explanation": "*ought to*; *should have*.",
      "form": "tap"
    },
    {
      "id": "should-ought.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "[Do] I should take a jacket?",
      "explanation": "*Should I take…?*",
      "form": "tap"
    },
    {
      "id": "should-ought.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "should or should have?",
      "columns": [
        "should",
        "should have"
      ],
      "rows": [
        {
          "label": "You ___ rest now.",
          "answer": [
            0
          ]
        },
        {
          "label": "You ___ rested yesterday.",
          "answer": [
            1
          ]
        },
        {
          "label": "We ___ go soon.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Now: should. Past regret: should have.",
      "form": "table"
    },
    {
      "id": "should-ought.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Advice or necessary?",
      "columns": [
        "Advice",
        "Necessary"
      ],
      "rows": [
        {
          "label": "You should try the soup.",
          "answer": [
            0
          ]
        },
        {
          "label": "You must show your passport.",
          "answer": [
            1
          ]
        },
        {
          "label": "You ought to call her.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "should/ought: advice; must: necessary.",
      "form": "table"
    },
    {
      "id": "should-ought.p-sort-d",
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
          "label": "You ought not to worry.",
          "answer": [
            0
          ]
        },
        {
          "label": "You should to relax.",
          "answer": [
            1
          ]
        },
        {
          "label": "I should've known.",
          "answer": [
            0
          ]
        },
        {
          "label": "She should of called.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "*should've* = should have.",
      "form": "table"
    },
    {
      "id": "should-ought.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *You should to sleep more.*",
      "fields": [
        {
          "answers": [
            "You should sleep more."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No *to*.",
      "form": "fix"
    },
    {
      "id": "should-ought.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *We ought go now.*",
      "fields": [
        {
          "answers": [
            "We ought to go now."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*ought to*.",
      "form": "fix"
    },
    {
      "id": "should-ought.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *I should had listened.*",
      "fields": [
        {
          "answers": [
            "I should have listened."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*should have*.",
      "form": "fix"
    },
    {
      "id": "should-ought.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *You should of told me.*",
      "fields": [
        {
          "answers": [
            "You should have told me."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*should have*.",
      "form": "fix"
    },
    {
      "id": "should-ought.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *He oughts to study, and he should of started earlier.*",
      "fields": [
        {
          "answers": [
            "He ought to study, and he should have started earlier."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*ought to*; *should have*.",
      "form": "fix"
    },
    {
      "id": "should-ought.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *Do we should bring food?*",
      "fields": [
        {
          "answers": [
            "Should we bring food?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Should we…?*",
      "form": "fix"
    },
    {
      "id": "should-ought.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How are *should* and *ought to* different in form? Give an example of each. [2]",
      "modelAnswer": "Should is followed by the base verb with no to, e.g. You should rest.\nOught always needs to, e.g. You ought to rest.",
      "form": "short"
    },
    {
      "id": "should-ought.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain *should have* + past participle, with an example. [2]",
      "modelAnswer": "It shows something was right to do but didn't happen, a regret or criticism.\nFor example: I should have studied harder.",
      "form": "short"
    },
    {
      "id": "should-ought.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Compare *You should wear a helmet* and *You must wear a helmet*, and explain why *should of* is wrong. [3]",
      "modelAnswer": "Should gives advice and leaves the choice to you.\nMust says it is necessary, with no choice.\nShould of comes from the sound of should've, which is short for should have.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

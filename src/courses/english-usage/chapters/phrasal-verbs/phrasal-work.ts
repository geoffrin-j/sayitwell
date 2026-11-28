import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 20 (Vocabulary and tone). Phrasal verbs used at work.

export const phrasalWork: Topic = {
  id: "phrasal-work",
  ...usageLesson("phrasal-work", {
    title: "Phrasal verbs at work: look into, follow up, set up",
    summary: "The phrasal verbs colleagues use every day (look into, follow up on, set up, put off, call off, bring forward, sort out, get back to, go over, hand over), where the object goes (set it up, not set up it), and Indian-English forms to swap (prepone → bring forward, cope up with → cope with, passed out → graduated).",
    notes: [
      {
        heading: "What a phrasal verb is",
        text: "A verb plus a small word (up, out, off, into…) that together mean something new:\n- **look into** a problem = investigate it\n- **call off** a meeting = cancel it\nThey sound natural in emails and meetings. A one-word verb (*investigate, cancel*) is more formal.",
      },
      {
        heading: "Twelve you'll hear every week",
        text: "|Phrasal verb|Means|Example\n|look into|investigate|I'll look into the delay.\n|follow up (on)|check again later|I'm following up on my email.\n|set up|arrange, prepare|Can we set up a call?\n|put off|delay|They put off the launch.\n|call off|cancel|The meeting was called off.\n|bring forward|move earlier|Can we bring the meeting forward?\n|sort out|solve|IT sorted out the login problem.\n|get back to|reply later|I'll get back to you by Friday.\n|go over|check, review|Let's go over the slides.\n|hand over|give responsibility|She handed over the project.\n|fill in|complete a form|Please fill in this form.\n|carry out|do (a task, test)|We carried out a survey.",
      },
      {
        heading: "Where the object goes",
        tone: "tip",
        text: "With most of these, a noun can go before or after the small word, but **it / them** must go in the middle:\n- set up **the meeting** ✓ / set **the meeting** up ✓\n- set **it** up ✓ — *set up it* ✗\n- call **it** off ✓ — *call off it* ✗\nA few never split: **look into** it, **get back to** you, **go over** it.",
      },
      {
        heading: "Indian-English forms to swap at work",
        text: "These are common in India but confuse international colleagues:\n- *prepone the meeting* → **bring the meeting forward**\n- *cope up with* → **cope with**\n- *passed out in 2020* (means fainted elsewhere) → **graduated in 2020**\n- *revert back* → **get back to you** / **reply**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *I'll look in the issue* → **I'll look into the issue**\n- *Please set up it* → **Please set it up**\n- *Can we prepone the call?* → **Can we bring the call forward?**\n- *I'll get back you* → **I'll get back to you**",
      },
    ],
    sheet: {
      definitions: [{ term: "Phrasal verb", meaning: "Verb + small word with a new meaning: look into = investigate, call off = cancel." }],
      points: ["it / them goes in the middle: set it up, call it off.", "look into, get back to, go over never split.", "bring forward (not prepone); cope with (not cope up with)."],
      mistakes: ["set up it", "prepone", "get back you", "passed out (graduated)"],
      tip: "Not sure? Use the one-word verb: investigate, cancel, postpone.",
    },
    choose: [
      { name: "cancel", question: "The client is ill, so we've ___ the meeting.", right: ["called off", "Yes: cancelled."], wrong: [["called up", "That means phoned."], ["called out", "That means shouted or criticised."], ["called in", "That means asked to come."]] },
      { name: "it", question: "Which is correct?", right: ["The projector is ready. I set it up this morning.", "Yes: *it* goes in the middle."], wrong: [["The projector is ready. I set up it this morning.", "*it* goes between set and up."], ["The projector is ready. I set it this morning up.", "Keep *it up* together."], ["The projector is ready. I up set it this morning.", "Wrong order."]] },
      { name: "earlier", question: "You want the 4 pm call to happen at 2 pm. Say:", right: ["Can we bring the call forward to 2?", "Yes: *bring forward* = move earlier."], wrong: [["Can we prepone the call to 2?", "*Prepone* is Indian English; international colleagues may not know it."], ["Can we put off the call to 2?", "*Put off* means later."], ["Can we call off the call to 2?", "That cancels it."]] },
    ],
    message: {
      prompt: "An email to an international team. Tap every sentence with a **phrasal-verb mistake**. There are 4.",
      segments: [
        ok("Hi all,", "Correct.", true),
        err(1, "I'm writing to follow on the server problem from Monday.", "Mistake: **follow up on** the server problem."),
        ok("Ravi has looked into it and found the cause.", "Correct."),
        err(2, "We need to prepone the fix to Wednesday.", "Mistake: **bring the fix forward** to Wednesday."),
        err(3, "The test team will carry it on tomorrow.", "Mistake: **carry it out** (do it); *carry on* means continue.", true),
        err(4, "If you can't cope up with the extra calls, let me know.", "Mistake: **cope with**."),
        ok("I'll get back to you once it's sorted out.", "Correct."),
      ],
      ideas: ["follow up on", "bring forward, not prepone", "carry out, not carry on", "cope with"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *I'll get back you tomorrow.*", answers: ["I'll get back to you tomorrow."], why: "*get back to* someone." },
      { name: "fix2", question: "Correct the sentence and type it: *The form is ready. Please fill up it.*", answers: ["The form is ready. Please fill it in.", "The form is ready. Please fill it out."], why: "*fill it in* (or *fill it out*); *it* in the middle." },
    ],
    teach: {
      prompt: "Teach it: what is a phrasal verb, and where does 'it' go?",
      model: "A phrasal verb is a verb with a small word like up, off or into that together have a new meaning: look into means investigate, call off means cancel, set up means arrange. With most of them, a noun can go before or after the small word, but it or them must go in the middle: set it up, not set up it. Some, like look into and get back to, never split. At work, say bring forward instead of prepone, and cope with instead of cope up with.",
    },
    exam: {
      sort: { question: "Which phrasal verb matches?", columns: ["call off", "put off", "look into"], rows: [["cancel", 0], ["postpone", 1], ["investigate", 2], ["delay until later", 1]], why: "call off = cancel; put off = postpone; look into = investigate." },
      tap: { question: "Tap the word that should change for an international team.", text: "Can we [prepone] tomorrow's review?", why: "*bring forward*: Can we bring tomorrow's review forward?" },
      fix: { question: "Correct the sentence and type it: *The meeting is on Monday, but we may call off it.*", answers: ["The meeting is on Monday, but we may call it off."], why: "*call it off*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "phrasal-work.p-into",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "I'll ___ the delay and email you.",
      "options": [
        {
          "text": "look after",
          "feedback": "That means take care of."
        },
        {
          "text": "look into",
          "correct": true,
          "feedback": "Yes: investigate."
        },
        {
          "text": "look over to",
          "feedback": "Not a phrase."
        },
        {
          "text": "look up to",
          "feedback": "That means admire."
        }
      ]
    },
    {
      "id": "phrasal-work.p-cancel",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "It's raining, so the match has been ___.",
      "options": [
        {
          "text": "called up",
          "feedback": "That means phoned."
        },
        {
          "text": "called on",
          "feedback": "That means visited or asked."
        },
        {
          "text": "called out",
          "feedback": "That means shouted or criticised."
        },
        {
          "text": "called off",
          "correct": true,
          "feedback": "Yes: cancelled."
        }
      ]
    },
    {
      "id": "phrasal-work.p-later",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "We've ___ the launch until next month.",
      "options": [
        {
          "text": "put out",
          "feedback": "That means extinguished."
        },
        {
          "text": "put off",
          "correct": true,
          "feedback": "Yes: postponed."
        },
        {
          "text": "put up",
          "feedback": "That means raised or hosted."
        },
        {
          "text": "put on",
          "feedback": "That means started (a show) or wore."
        }
      ]
    },
    {
      "id": "phrasal-work.p-it",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "The form is ready; please in fill it.",
          "feedback": "Wrong order."
        },
        {
          "text": "The form is ready; please fill it up in.",
          "feedback": "Wrong."
        },
        {
          "text": "The form is ready; please fill in it.",
          "feedback": "*it* goes between *fill* and *in*."
        },
        {
          "text": "The form is ready; please fill it in.",
          "correct": true,
          "feedback": "Yes: *it* in the middle."
        }
      ]
    },
    {
      "id": "phrasal-work.p-earlier",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Most international way to move a meeting earlier:",
      "options": [
        {
          "text": "Can we put off the meeting?",
          "feedback": "That's later."
        },
        {
          "text": "Can we bring the meeting forward?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Can we prepone the meeting?",
          "feedback": "Indian English; may confuse colleagues abroad."
        },
        {
          "text": "Can we call off the meeting?",
          "feedback": "That cancels it."
        }
      ]
    },
    {
      "id": "phrasal-work.p-carry",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The lab will ___ more tests next week.",
      "options": [
        {
          "text": "carry out",
          "correct": true,
          "feedback": "Yes: do."
        },
        {
          "text": "carry on",
          "feedback": "That means continue."
        },
        {
          "text": "carry over",
          "feedback": "That means move to later."
        },
        {
          "text": "carry off",
          "feedback": "That means win or manage."
        }
      ]
    },
    {
      "id": "phrasal-work.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "I'll get back [you] by Friday.",
      "explanation": "*get back to you*.",
      "form": "tap"
    },
    {
      "id": "phrasal-work.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word to change for an international team.",
      "text": "Can we [prepone] the call?",
      "explanation": "*bring the call forward*.",
      "form": "tap"
    },
    {
      "id": "phrasal-work.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the extra word.",
      "text": "We need to cope [up] with the extra orders.",
      "explanation": "*cope with*.",
      "form": "tap"
    },
    {
      "id": "phrasal-work.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word in the wrong place.",
      "text": "The projector? I'll set up [it] now.",
      "explanation": "*set it up*.",
      "form": "tap"
    },
    {
      "id": "phrasal-work.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "She [passed] out of IIT in 2018, so she has six years' experience.",
      "explanation": "Internationally *passed out* means fainted: *She graduated from IIT*.",
      "form": "tap"
    },
    {
      "id": "phrasal-work.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "The audit team will carry [on] the checks tomorrow.",
      "explanation": "*carry out* = do; *carry on* = continue.",
      "form": "tap"
    },
    {
      "id": "phrasal-work.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which phrasal verb matches?",
      "columns": [
        "call off",
        "put off",
        "look into"
      ],
      "rows": [
        {
          "label": "cancel",
          "answer": [
            0
          ]
        },
        {
          "label": "postpone",
          "answer": [
            1
          ]
        },
        {
          "label": "investigate",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "call off / put off / look into.",
      "form": "table"
    },
    {
      "id": "phrasal-work.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Correct or wrong?",
      "columns": [
        "Correct",
        "Wrong"
      ],
      "rows": [
        {
          "label": "set it up",
          "answer": [
            0
          ]
        },
        {
          "label": "set up it",
          "answer": [
            1
          ]
        },
        {
          "label": "go over the slides",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "*it* goes in the middle.",
      "form": "table"
    },
    {
      "id": "phrasal-work.p-sort-d",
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
          "label": "Can we bring it forward?",
          "answer": [
            0
          ]
        },
        {
          "label": "Can we prepone it?",
          "answer": [
            1
          ]
        },
        {
          "label": "I'll get back to you.",
          "answer": [
            0
          ]
        },
        {
          "label": "I'll revert back.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "International forms.",
      "form": "table"
    },
    {
      "id": "phrasal-work.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *I'll look in the problem.*",
      "fields": [
        {
          "answers": [
            "I'll look into the problem."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*look into*.",
      "form": "fix"
    },
    {
      "id": "phrasal-work.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *Please call off it.*",
      "fields": [
        {
          "answers": [
            "Please call it off."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*it* in the middle.",
      "form": "fix"
    },
    {
      "id": "phrasal-work.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Rewrite for an international team and type it: *Can we prepone the review?*",
      "fields": [
        {
          "answers": [
            "Can we bring the review forward?",
            "Can we bring forward the review?",
            "Can we move the review earlier?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*bring forward*.",
      "form": "fix"
    },
    {
      "id": "phrasal-work.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *I can't cope up with this workload.*",
      "fields": [
        {
          "answers": [
            "I can't cope with this workload."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*cope with*.",
      "form": "fix"
    },
    {
      "id": "phrasal-work.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Rewrite for an international CV and type it: *I passed out from Anna University in 2021.*",
      "fields": [
        {
          "answers": [
            "I graduated from Anna University in 2021."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*graduated from*.",
      "form": "fix"
    },
    {
      "id": "phrasal-work.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *The slides are ready; let's go them over.*",
      "fields": [
        {
          "answers": [
            "The slides are ready; let's go over them.",
            "The slides are ready; let's go over them together."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*go over* doesn't split: go over them.",
      "form": "fix"
    },
    {
      "id": "phrasal-work.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What do *look into* and *call off* mean? Give an example of one. [2]",
      "modelAnswer": "Look into means investigate; call off means cancel.\nFor example: I'll look into the delay.",
      "form": "short"
    },
    {
      "id": "phrasal-work.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Where does *it* go with *set up*? Give the correct and the wrong form. [2]",
      "modelAnswer": "It goes in the middle: set it up.\nSet up it is wrong.",
      "form": "short"
    },
    {
      "id": "phrasal-work.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three Indian-English phrasal forms to change for international colleagues, with replacements. [3]",
      "modelAnswer": "Prepone becomes bring forward.\nCope up with becomes cope with.\nPassed out (graduated) becomes graduated.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

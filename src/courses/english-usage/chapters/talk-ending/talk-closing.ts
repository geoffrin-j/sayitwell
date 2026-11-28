import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 25 (Giving a talk). Closing a talk.

export const talkClosing: Topic = {
  id: "talk-closing",
  ...usageLesson("talk-closing", {
    title: "Closing a talk: the last 30 seconds",
    summary: "Ending a talk so people remember it: signalling the end (To wrap up…, So, to sum up…); the three points again in a sentence each; the one thing to remember, or something to do (a call to action); thanking the audience (Thank you for listening, not That's all or Thank you for your patience); inviting questions; never adding a new point at the end; and giving a 30-second closing to the speaking coach.",
    workshop: "Learn the closing lines, then give a closing for a talk.",
    notes: [
      {
        heading: "Four steps",
        text: "1. **Signal:** *To wrap up, …* / *So, to sum up, …* / *Let me finish by…*\n2. **Sum up:** the three points, one short sentence each.\n3. **The one thing:** *If you remember one thing from today, let it be this: …* or a **call to action**: *Tonight, check your taps.*\n4. **Thank and invite:** *Thank you for listening. I'm happy to take any questions.*",
      },
      {
        heading: "Ending lines to avoid",
        tone: "mistake",
        text: "- *That's all.* / *That's it.* → sounds like you've run out. **Thank you for listening.**\n- *Thank you for your patience.* → suggests the talk was hard to sit through. **Thank you for listening.** / **Thank you for your time.**\n- *Any doubts?* → **Any questions?** (In most countries a *doubt* means you don't believe something.)\n- *Sorry for taking your time.* → don't apologise at the end either.",
      },
      {
        heading: "No new points",
        text: "The ending sums up; it doesn't add. A new fact at the end confuses people and makes the talk feel unfinished. If you forgot a point, leave it for the questions.",
      },
      {
        heading: "Land the last line",
        tone: "tip",
        text: "Slow down for your last sentence and let your voice **fall** at the end (18.2). Then stop, look at the audience, and pause for a second before *Thank you*. A clean ending makes even a nervous talk sound confident.",
      },
    ],
    sheet: {
      definitions: [
        { term: "To wrap up, …", meaning: "Signal the end." },
        { term: "If you remember one thing…", meaning: "The key message." },
        { term: "Thank you for listening.", meaning: "The thank-you." },
      ],
      points: ["Signal, sum up, one thing, thank and invite.", "No new points at the end.", "Slow down; let your voice fall."],
      mistakes: ["That's all", "Thank you for your patience", "Any doubts?", "a new point at the end"],
      tip: "Learn your last two sentences by heart, like your first three.",
    },
    choose: [
      { name: "signal", question: "Which line signals the end?", right: ["To wrap up, let's go back to the three points.", "Yes."], wrong: [["Let's start with the cost.", "A beginning."], ["That brings me to my second point.", "Moving on."], ["For instance, …", "An example."]] },
      { name: "thank", question: "Best final thank-you?", right: ["Thank you for listening.", "Yes."], wrong: [["That's all.", "Sounds like you ran out."], ["Thank you for your patience.", "Suggests it was hard to sit through."], ["Sorry for taking your time.", "Don't apologise."]] },
      { name: "doubts", question: "How should you invite questions?", right: ["I'm happy to take any questions.", "Yes."], wrong: [["Any doubts?", "In most countries, doubt means disbelief."], ["Don't ask anything difficult.", "No."], ["Questions? No? OK, bye.", "Give people a moment."]] },
    ],
    speak: {
      prompt: "Listen and say each line. Slow down for the last one.",
      lines: ["To wrap up, let me go back to my three points.", "Check your taps, fix the leaks, and fit aerators.", "If you remember one thing from today, let it be this: small leaks add up.", "Thank you for listening.", "I'm happy to take any questions."],
    },
    talk: {
      task: "Give a **30-second closing** for the talk on saving water (three points: check taps, fix leaks, fit aerators). Signal the end, sum up, give the one thing to remember or a call to action, thank the audience and invite questions.",
      seconds: [20, 45],
      cues: [
        { label: "Signal", hint: "*To wrap up, …*" },
        { label: "Sum up", hint: "check / fix / fit" },
        { label: "One thing", hint: "*If you remember one thing…* or *Tonight, …*" },
        { label: "Thank + invite", hint: "*Thank you for listening. I'm happy to take any questions.*" },
      ],
      parts: [
        { label: "Signal", pattern: /\b(?:to wrap up|to sum up|let me finish|in short|to finish|in conclusion|to summarise|to summarize)\b/i, missing: "No end signal heard: start with *To wrap up, …*" },
        { label: "Thank you", pattern: /\bthank you\b/i, missing: "No thank-you heard: *Thank you for listening.*" },
        { label: "Questions", pattern: /\bquestions?\b/i, missing: "Invite questions: *I'm happy to take any questions.*" },
      ],
      checklist: ["I signalled the end.", "I summed up the three points.", "I gave one thing to remember or a call to action.", "I said *Thank you for listening*, not *That's all*.", "I didn't add a new point."],
      model: ["To wrap up, let me go back to my three points.", "Check your taps, fix any leaks, and fit aerators.", "If you remember one thing from today, let it be this: small leaks add up to a lot of water.", "So tonight, when the house is quiet, listen to your taps.", "Thank you for listening. I'm happy to take any questions."],
    },
    teach: {
      prompt: "Teach it: how do you close a talk?",
      model: "Signal the end with To wrap up or So, to sum up, then repeat your three points in a short sentence each. Give the one thing to remember or something to do. Thank the audience with Thank you for listening, not That's all or Thank you for your patience, and invite questions with I'm happy to take any questions rather than Any doubts. Don't add a new point, and slow down for your last sentence.",
    },
    exam: {
      sort: { question: "Good ending line or one to avoid?", columns: ["good", "avoid"], rows: [["Thank you for listening.", 0], ["That's all.", 1], ["I'm happy to take any questions.", 0], ["Any doubts?", 1]], why: "End confidently." },
      tap: { question: "Tap the line that doesn't belong in an ending.", text: "To wrap up: sleep, water, exercise. [Also, a new study on vitamins came out last week.] Thank you for listening.", why: "No new points at the end." },
      fix: { question: "Make it a better ending and type it: *That's all. Thank you for your patience.*", answers: ["Thank you for listening.", "Thank you for your time.", "Thank you for listening. I'm happy to take any questions.", "Thank you for listening. Any questions?"], why: "*Thank you for listening.*", format: "sentence" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "talk-closing.p-steps",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What are the four steps of a closing?",
      "options": [
        {
          "text": "apologise, rush, leave",
          "feedback": "No."
        },
        {
          "text": "signal, sum up, the one thing, thank and invite questions",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "add new points, then stop",
          "feedback": "No new points."
        },
        {
          "text": "thank everyone by name",
          "feedback": "Too long."
        }
      ]
    },
    {
      "id": "talk-closing.p-signal",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which phrase signals the end?",
      "options": [
        {
          "text": "Let's start with…",
          "feedback": "A beginning."
        },
        {
          "text": "For example, …",
          "feedback": "An example."
        },
        {
          "text": "Let me finish by…",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Moving on to…",
          "feedback": "Moving on."
        }
      ]
    },
    {
      "id": "talk-closing.p-thatsall",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why avoid *That's all*?",
      "options": [
        {
          "text": "It's American.",
          "feedback": "No."
        },
        {
          "text": "It sounds like you've run out, not finished.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's too long.",
          "feedback": "No."
        },
        {
          "text": "It's rude.",
          "feedback": "Not rude, just weak."
        }
      ]
    },
    {
      "id": "talk-closing.p-patience",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why avoid *Thank you for your patience* at the end of a talk?",
      "options": [
        {
          "text": "It's too short.",
          "feedback": "No."
        },
        {
          "text": "It suggests the talk was hard to sit through.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's only for letters.",
          "feedback": "No."
        },
        {
          "text": "Patience is a rude word.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "talk-closing.p-action",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is a call to action?",
      "options": [
        {
          "text": "I talked about water.",
          "feedback": "A summary."
        },
        {
          "text": "Water is important.",
          "feedback": "A statement."
        },
        {
          "text": "Thank you.",
          "feedback": "The thank-you."
        },
        {
          "text": "Tonight, check your taps for leaks.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "talk-closing.p-voice",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "How should you say your last sentence?",
      "options": [
        {
          "text": "with a rising, questioning tone",
          "feedback": "Sounds unsure."
        },
        {
          "text": "very quietly",
          "feedback": "Keep it clear."
        },
        {
          "text": "fast, to finish quickly",
          "feedback": "Slow down."
        },
        {
          "text": "slowly, with your voice falling at the end",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "talk-closing.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the end signal.",
      "text": "[To wrap up], here are the three points again.",
      "explanation": "The signal.",
      "form": "tap"
    },
    {
      "id": "talk-closing.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the thank-you.",
      "text": "So, start small. [Thank you for listening.]",
      "explanation": "The thank-you.",
      "form": "tap"
    },
    {
      "id": "talk-closing.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the one thing to remember.",
      "text": "To sum up: plan, save, check. [If you remember one thing, let it be this: start today.]",
      "explanation": "The key message.",
      "form": "tap"
    },
    {
      "id": "talk-closing.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the weak ending.",
      "text": "So those were my three points. [That's all.]",
      "explanation": "*Thank you for listening.*",
      "form": "tap"
    },
    {
      "id": "talk-closing.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap what doesn't belong in a closing.",
      "text": "To sum up: sleep, water, exercise. [Oh, and one more thing about vitamins…] Thank you.",
      "explanation": "No new points.",
      "form": "tap"
    },
    {
      "id": "talk-closing.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the phrase that may confuse an international audience.",
      "text": "Thank you for listening. [Any doubts?]",
      "explanation": "*Any questions?*",
      "form": "tap"
    },
    {
      "id": "talk-closing.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which step?",
      "columns": [
        "signal",
        "thank and invite"
      ],
      "rows": [
        {
          "label": "To wrap up, …",
          "answer": [
            0
          ]
        },
        {
          "label": "Thank you for listening.",
          "answer": [
            1
          ]
        },
        {
          "label": "So, to sum up, …",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Closing steps.",
      "form": "table"
    },
    {
      "id": "talk-closing.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which step?",
      "columns": [
        "sum up",
        "one thing",
        "thank and invite"
      ],
      "rows": [
        {
          "label": "Plan, save, check.",
          "answer": [
            0
          ]
        },
        {
          "label": "If you remember one thing, …",
          "answer": [
            1
          ]
        },
        {
          "label": "I'm happy to take any questions.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Closing steps.",
      "form": "table"
    },
    {
      "id": "talk-closing.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good or avoid?",
      "columns": [
        "good",
        "avoid"
      ],
      "rows": [
        {
          "label": "Thank you for your time.",
          "answer": [
            0
          ]
        },
        {
          "label": "Thank you for your patience.",
          "answer": [
            1
          ]
        },
        {
          "label": "Any questions?",
          "answer": [
            0
          ]
        },
        {
          "label": "Sorry for wasting your time.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Confident endings.",
      "form": "table"
    },
    {
      "id": "talk-closing.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Complete and type it: *Thank you for ___.*",
      "fields": [
        {
          "answers": [
            "Thank you for listening.",
            "Thank you for your time."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Thank you for listening.*",
      "form": "fix"
    },
    {
      "id": "talk-closing.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Thank you for listening to my talk."
      ],
      "explanation": "The thank-you.",
      "form": "fix"
    },
    {
      "id": "talk-closing.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it better and type it: *Any doubts?*",
      "fields": [
        {
          "answers": [
            "Any questions?",
            "Do you have any questions?",
            "I'm happy to take any questions.",
            "Are there any questions?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Any questions?*",
      "form": "fix"
    },
    {
      "id": "talk-closing.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Complete and type it: *If you remember one ___ from today, let it be this.*",
      "fields": [
        {
          "answers": [
            "If you remember one thing from today, let it be this."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*one thing*.",
      "form": "fix"
    },
    {
      "id": "talk-closing.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "I'm happy to take any questions now."
      ],
      "explanation": "Inviting questions.",
      "form": "fix"
    },
    {
      "id": "talk-closing.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Write a call to action for a talk on sleep and type it (start with *Tonight,*).",
      "fields": [
        {
          "answers": [
            "Tonight, put your phone away an hour before bed.",
            "Tonight, go to bed half an hour earlier.",
            "Tonight, switch off your phone before bed.",
            "Tonight, try to sleep before eleven.",
            "Tonight, go to bed earlier.",
            "Tonight, put your phone in another room."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Something to do.",
      "form": "fix"
    },
    {
      "id": "talk-closing.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What are the four steps for closing a talk? [2]",
      "modelAnswer": "Signal the end and sum up the main points.\nGive the one thing to remember, then thank and invite questions.",
      "form": "short"
    },
    {
      "id": "talk-closing.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why avoid That's all and Thank you for your patience? [2]",
      "modelAnswer": "That's all sounds like you ran out of things to say.\nThank you for your patience suggests the talk was hard to sit through.",
      "form": "short"
    },
    {
      "id": "talk-closing.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why shouldn't you add a new point at the end? Where should it go? [3]",
      "modelAnswer": "The ending should sum up, not add.\nA new point confuses people and feels unfinished.\nKeep it for the questions instead.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

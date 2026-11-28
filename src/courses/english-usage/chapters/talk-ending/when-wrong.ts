import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 25 (Giving a talk). When things go wrong in a talk.

export const whenWrong: Topic = {
  id: "when-wrong",
  ...usageLesson("when-wrong", {
    title: "When things go wrong",
    summary: "Recovering calmly when a talk doesn't go to plan: losing your place (Let me just check my notes.); forgetting a word (describe it: It's the thing that…, 8.3); correcting a mistake (Sorry, I mean…, Let me put that another way.); technical problems (While that loads, let me tell you…); running out of time (I'll skip ahead to the main point.); a blank mind (pause, breathe, go back to your cue card); and practising a recovery out loud with the speaking coach.",
    workshop: "Learn the rescue phrases, then practise a talk with a problem in the middle.",
    notes: [
      {
        heading: "Everyone has problems; the audience remembers the recovery",
        text: "Every speaker forgets a word, loses a slide or says the wrong number. Audiences forgive that easily. What they notice is **panic**. A short, calm phrase and a pause, and the talk goes on.",
      },
      {
        heading: "Rescue phrases",
        text: "- **Lost your place:** *Let me just check my notes.* (look, find it, carry on)\n- **Forgot a word:** *It's the thing you use to…* / *What's the word… it's like a…* (8.3)\n- **Wrong word or number:** *Sorry, I mean thirty, not thirteen.*\n- **Unclear sentence:** *Let me put that another way.*\n- **Slide or projector fails:** *While that loads, let me tell you…* / *I'll describe it instead.*\n- **Running out of time:** *I'll skip ahead to the main point.* / *In the interest of time, …*",
      },
      {
        heading: "When your mind goes blank",
        tone: "tip",
        text: "1. **Stop and breathe.** A three-second pause feels long to you, but not to the audience.\n2. **Look at your cue card** for the next key word.\n3. **Repeat your last point** in a sentence; it often brings back the next one: *So, as I was saying, leaks waste a lot of water…*",
      },
      {
        heading: "What not to do",
        tone: "mistake",
        text: "- Long apologies: *Sorry, sorry, I'm very nervous, sorry…*\n- Laughing or giving up: *I forgot everything, that's it.*\n- Racing to make up time: speaking fast makes it worse.\nOne short *Sorry* is enough; then carry on.",
      },
    ],
    sheet: {
      definitions: [
        { term: "Let me just check my notes.", meaning: "Lost your place." },
        { term: "Sorry, I mean…", meaning: "Correcting yourself." },
        { term: "I'll skip ahead to the main point.", meaning: "Short of time." },
      ],
      points: ["A short phrase, a pause, carry on.", "Blank mind: breathe, cue card, repeat your last point.", "One Sorry is enough."],
      mistakes: ["long apologies", "giving up", "rushing"],
      tip: "Write your rescue phrases at the top of your cue card.",
    },
    choose: [
      { name: "number", question: "You said *thirteen* but meant *thirty*. What do you say?", right: ["Sorry, I mean thirty, not thirteen.", "Yes: quick and clear."], wrong: [["Oh no, I'm so sorry, I always make mistakes…", "Too long."], ["Say nothing and continue.", "The audience keeps the wrong number."], ["Start the talk again.", "No need."]] },
      { name: "projector", question: "The projector stops working. Best response?", right: ["While that's being fixed, let me describe the chart.", "Yes."], wrong: [["Stand silently until it works.", "Keep going."], ["Sorry, I can't continue without slides.", "You can."], ["Blame the organisers.", "Not helpful."]] },
      { name: "blank", question: "Your mind goes blank. What should you do first?", right: ["Pause and breathe, then look at your cue card.", "Yes."], wrong: [["Apologise many times.", "One sorry is enough."], ["Speak faster.", "Slow down."], ["Leave the stage.", "Give yourself a moment."]] },
    ],
    speak: {
      prompt: "Listen and say each rescue phrase calmly.",
      lines: ["Let me just check my notes.", "Sorry, I mean thirty, not thirteen.", "Let me put that another way.", "While that loads, let me tell you a quick story.", "I'll skip ahead to the main point."],
    },
    talk: {
      task: "Give a short talk on **why breakfast matters** (30–60 seconds), and **build in two problems on purpose**: say a wrong number and correct it, and pretend to lose your place and recover. Stay calm and carry on.",
      seconds: [30, 60],
      cues: [
        { label: "Open", hint: "breakfast: the most skipped meal" },
        { label: "Problem 1", hint: "say *thirteen*, then *Sorry, I mean thirty*" },
        { label: "Point", hint: "energy and focus in the morning" },
        { label: "Problem 2", hint: "*Let me just check my notes.*" },
        { label: "End", hint: "*So, to sum up…*" },
      ],
      parts: [
        { label: "Correction", pattern: /\b(?:sorry,? I mean|I mean|let me put that another way|I should say)\b/i, missing: "No correction heard: try *Sorry, I mean thirty, not thirteen.*" },
        { label: "Recovery", pattern: /\b(?:check my notes|as I was saying|where was I|let me just check)\b/i, missing: "No recovery phrase heard: try *Let me just check my notes.*" },
      ],
      checklist: ["I corrected a mistake with one short phrase.", "I recovered my place calmly.", "I didn't apologise more than once.", "I didn't speed up after the problem."],
      model: ["Good morning, everyone. Today I'd like to talk about breakfast, the meal most of us skip.", "In a survey at our college, thirteen… sorry, I mean thirty per cent of students said they never eat breakfast.", "Breakfast gives your brain energy for the morning, so you concentrate better in class.", "And… let me just check my notes. Yes. It also stops you eating snacks at eleven.", "So, to sum up: eat something small, every morning. Thank you."],
    },
    teach: {
      prompt: "Teach it: what do you do when something goes wrong in a talk?",
      model: "Stay calm: the audience remembers how you recover, not the mistake. Use a short phrase and carry on: Let me just check my notes if you lose your place, Sorry, I mean for a wrong word or number, Let me put that another way for an unclear sentence, While that loads for a technical problem, and I'll skip ahead to the main point if time runs out. If your mind goes blank, pause, breathe, look at your cue card and repeat your last point. One sorry is enough, and don't rush.",
    },
    exam: {
      sort: { question: "Which problem does the phrase fix?", columns: ["lost place", "wrong word", "no time"], rows: [["Let me just check my notes.", 0], ["Sorry, I mean Tuesday.", 1], ["I'll skip ahead to the main point.", 2], ["In the interest of time, …", 2]], why: "Rescue phrases." },
      tap: { question: "Tap the part that makes the problem worse.", text: "Sorry, I mean thirty. [Sorry, sorry, I'm so nervous, sorry everyone.] Breakfast gives us energy.", why: "One sorry is enough." },
      fix: { question: "Type the rescue phrase for losing your place: *Let me just check my ___.*", answers: ["notes"], why: "*Let me just check my notes.*", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "when-wrong.p-notice",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What does the audience remember most when something goes wrong?",
      "options": [
        {
          "text": "the time",
          "feedback": "No."
        },
        {
          "text": "the exact mistake",
          "feedback": "They forget it quickly."
        },
        {
          "text": "how calmly you recovered",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "your slides",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "when-wrong.p-lost",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "You've lost your place. What do you say?",
      "options": [
        {
          "text": "Sorry, sorry, sorry.",
          "feedback": "Too many sorries."
        },
        {
          "text": "Let me just check my notes.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Nothing, and leave.",
          "feedback": "No."
        },
        {
          "text": "I forgot everything.",
          "feedback": "Gives up."
        }
      ]
    },
    {
      "id": "when-wrong.p-word",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "You've forgotten a word (*thermos*). What do you do?",
      "options": [
        {
          "text": "Stop the talk.",
          "feedback": "No."
        },
        {
          "text": "Make up a word.",
          "feedback": "Describe it."
        },
        {
          "text": "Say it in another language without explaining.",
          "feedback": "Describe it."
        },
        {
          "text": "Describe it: the bottle that keeps tea hot.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "when-wrong.p-time",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "You're running out of time. Best line?",
      "options": [
        {
          "text": "Ignore the time limit.",
          "feedback": "Respect it."
        },
        {
          "text": "Stop without finishing.",
          "feedback": "Give the main point."
        },
        {
          "text": "I'll skip ahead to the main point.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Speak twice as fast.",
          "feedback": "Slow down."
        }
      ]
    },
    {
      "id": "when-wrong.p-blank",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Your mind goes blank. What helps bring back the next point?",
      "options": [
        {
          "text": "apologising many times",
          "feedback": "No."
        },
        {
          "text": "starting again from the beginning",
          "feedback": "Not needed."
        },
        {
          "text": "repeating your last point in a sentence",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "laughing",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "when-wrong.p-sorry",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "How many times should you say sorry for a slip?",
      "options": [
        {
          "text": "every sentence",
          "feedback": "No."
        },
        {
          "text": "five times",
          "feedback": "No."
        },
        {
          "text": "never, even for a wrong number",
          "feedback": "One short sorry is fine."
        },
        {
          "text": "once, then carry on",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "when-wrong.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the correction.",
      "text": "The fee is ₹500. [Sorry, I mean ₹50.]",
      "explanation": "A correction.",
      "form": "tap"
    },
    {
      "id": "when-wrong.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the recovery phrase.",
      "text": "And the third point is… [let me just check my notes].",
      "explanation": "Recovering.",
      "form": "tap"
    },
    {
      "id": "when-wrong.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the phrase for a technical problem.",
      "text": "[While that loads, let me tell you a quick story.]",
      "explanation": "Keep going.",
      "form": "tap"
    },
    {
      "id": "when-wrong.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the phrase for running out of time.",
      "text": "[In the interest of time], I'll go straight to the results.",
      "explanation": "Short of time.",
      "form": "tap"
    },
    {
      "id": "when-wrong.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the part that makes things worse.",
      "text": "Sorry, I mean Tuesday. [Sorry, sorry, I'm very bad at this.] The meeting is on Tuesday.",
      "explanation": "One sorry is enough.",
      "form": "tap"
    },
    {
      "id": "when-wrong.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the phrase that helps find your way back.",
      "text": "Hmm… [So, as I was saying, leaks waste water.] And that brings me to…",
      "explanation": "Repeating the last point.",
      "form": "tap"
    },
    {
      "id": "when-wrong.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which problem?",
      "columns": [
        "lost place",
        "wrong number"
      ],
      "rows": [
        {
          "label": "Let me just check my notes.",
          "answer": [
            0
          ]
        },
        {
          "label": "Sorry, I mean fifty.",
          "answer": [
            1
          ]
        },
        {
          "label": "So, as I was saying…",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Rescue phrases.",
      "form": "table"
    },
    {
      "id": "when-wrong.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which problem?",
      "columns": [
        "forgot a word",
        "projector failed",
        "no time"
      ],
      "rows": [
        {
          "label": "It's the thing you use to…",
          "answer": [
            0
          ]
        },
        {
          "label": "I'll describe the chart instead.",
          "answer": [
            1
          ]
        },
        {
          "label": "I'll skip ahead.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Rescue phrases.",
      "form": "table"
    },
    {
      "id": "when-wrong.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Helps or makes it worse?",
      "columns": [
        "helps",
        "makes it worse"
      ],
      "rows": [
        {
          "label": "a three-second pause",
          "answer": [
            0
          ]
        },
        {
          "label": "racing to catch up",
          "answer": [
            1
          ]
        },
        {
          "label": "looking at your cue card",
          "answer": [
            0
          ]
        },
        {
          "label": "saying I forgot everything",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Calm recovery.",
      "form": "table"
    },
    {
      "id": "when-wrong.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the missing word: *Let me put that another ___.*",
      "fields": [
        {
          "answers": [
            "way"
          ],
          "format": "text"
        }
      ],
      "explanation": "*another way*.",
      "form": "fix"
    },
    {
      "id": "when-wrong.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Let me just check my notes."
      ],
      "explanation": "Recovering.",
      "form": "fix"
    },
    {
      "id": "when-wrong.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct yourself and type it: you said *fifteen* but meant *fifty* (start with *Sorry, I mean*).",
      "fields": [
        {
          "answers": [
            "Sorry, I mean fifty, not fifteen.",
            "Sorry, I mean fifty.",
            "Sorry, I mean 50, not 15.",
            "Sorry, I mean 50."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Sorry, I mean…*",
      "form": "fix"
    },
    {
      "id": "when-wrong.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Describe the missing word and type it: you forgot *umbrella* (start with *It's the thing you use*).",
      "fields": [
        {
          "answers": [
            "It's the thing you use when it rains.",
            "It's the thing you use in the rain.",
            "It's the thing you use to keep dry in the rain.",
            "It's the thing you use to stay dry when it rains."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Describe it.",
      "form": "fix"
    },
    {
      "id": "when-wrong.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "I'll skip ahead to the main point."
      ],
      "explanation": "Short of time.",
      "form": "fix"
    },
    {
      "id": "when-wrong.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it calm and type it: *Sorry, sorry, the slide is gone, I can't do this.* (start with *While*)",
      "fields": [
        {
          "answers": [
            "While that's being fixed, let me describe the chart.",
            "While that loads, let me describe the chart.",
            "While that's fixed, I'll describe the chart.",
            "While that loads, I'll describe it instead.",
            "While that's being fixed, I'll describe it instead."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Keep going.",
      "form": "fix"
    },
    {
      "id": "when-wrong.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two rescue phrases and when to use them. [2]",
      "modelAnswer": "Let me just check my notes, when you lose your place.\nSorry, I mean…, when you say the wrong word or number.",
      "form": "short"
    },
    {
      "id": "when-wrong.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What should you do if the projector fails? [2]",
      "modelAnswer": "Stay calm and keep talking.\nSay While that loads, and describe the slide instead.",
      "form": "short"
    },
    {
      "id": "when-wrong.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Your mind goes blank in a talk. Give three steps. [3]",
      "modelAnswer": "Stop and breathe; a short pause is fine.\nLook at your cue card for the next key word.\nRepeat your last point to bring back the next one.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

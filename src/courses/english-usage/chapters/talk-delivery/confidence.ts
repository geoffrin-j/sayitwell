import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 25 (Giving a talk). Confidence, body language and rehearsal.

export const confidence: Topic = {
  id: "confidence",
  ...usageLesson("confidence", {
    title: "Confidence, body language and rehearsal",
    summary: "Looking and feeling confident in a talk: eye contact with three areas of the room; standing still with both feet on the floor; open hands, not pockets or folded arms; not reading from the slides or the paper; a rehearsal plan (alone aloud, then recorded, then for one friend or family member, then timed); what to do in the last five minutes before a talk (breathe slowly, say your first three sentences quietly); and rehearsing a full one-minute talk with a recording to watch yourself back.",
    workshop: "Plan your rehearsal, then record a full one-minute talk and play it back.",
    notes: [
      {
        heading: "Confidence is mostly practice",
        text: "Nobody is born a good speaker. Confident speakers have simply said their talk aloud **many times** before the day. Nerves don't go away completely, and that's fine: a little nervousness keeps you sharp.",
      },
      {
        heading: "Body language",
        text: "- **Eyes:** look at three areas of the room in turn (left, middle, right), a few seconds each. In a big hall, look just over people's heads.\n- **Feet:** stand still, weight on both feet. Don't walk back and forth or rock.\n- **Hands:** loose at your sides or holding your cue cards; use them to show size or count points. Not in pockets, not folded.\n- **Face:** a small smile at the start and the end.",
      },
      {
        heading: "A rehearsal plan",
        text: "1. **Alone, aloud**, from your cue card, three times. (Thinking it through silently doesn't count.)\n2. **Recorded**: use the coach's recording; listen for speed, fillers and unclear words.\n3. **For one person**: a friend, a family member, even a mirror. Ask: *What was my main point?*\n4. **Timed**: the full talk with a timer, standing up, as on the day.",
      },
      {
        heading: "The last five minutes",
        tone: "tip",
        text: "- **Breathe slowly**: in for four counts, out for six. Do it three times.\n- **Say your first three sentences quietly** to yourself. A strong start settles the nerves.\n- **Drink some water** and put the bottle where you can reach it.\n- When you walk up: **stand, look up, pause, smile, then start.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "eye contact", meaning: "Left, middle, right of the room, a few seconds each." },
        { term: "open posture", meaning: "Still feet, loose hands, no folded arms." },
        { term: "rehearse", meaning: "Practise aloud, as on the day." },
      ],
      points: ["Rehearse aloud: alone, recorded, for one person, timed.", "Stand still; look at three areas.", "Before you start: stand, look up, pause, smile."],
      mistakes: ["only reading it silently", "hands in pockets", "staring at the screen or the paper"],
      tip: "Record yourself once; it shows more than any advice.",
    },
    choose: [
      { name: "eyes", question: "Where should you look during a talk?", right: ["at three areas of the room in turn", "Yes."], wrong: [["only at the teacher", "Include everyone."], ["at the screen", "Face the audience."], ["at the floor", "Look up."]] },
      { name: "rehearse", question: "Which rehearsal is most useful?", right: ["saying the talk aloud, standing, with a timer", "Yes."], wrong: [["reading it silently the night before", "Say it aloud."], ["thinking about it on the bus", "Say it aloud."], ["copying it out by hand", "Say it aloud."]] },
      { name: "hands", question: "What should you do with your hands?", right: ["keep them loose or hold your cue cards; use them to count points", "Yes."], wrong: [["keep them in your pockets", "Looks too casual or nervous."], ["fold your arms", "Looks closed."], ["hold them behind your back the whole time", "Looks stiff."]] },
    ],
    speak: {
      prompt: "Say each line as you would at the start or end of a talk: look up, pause, then speak.",
      lines: ["Good morning, everyone.", "Thank you for having me.", "I'll keep this short.", "Thank you for listening.", "I'm happy to take any questions."],
    },
    talk: {
      task: "Give a complete **one-minute talk** on **a person who taught you something important** (stand up if you can). Record it, then play it back and check your speed, fillers and voice. Opening, three short points, closing.",
      seconds: [50, 80],
      cues: [
        { label: "Open", hint: "*Today I'd like to talk about…* (who)" },
        { label: "Point 1", hint: "who they are" },
        { label: "Point 2", hint: "what they taught you (a short story)" },
        { label: "Point 3", hint: "how it helps you now" },
        { label: "Close", hint: "*So, to sum up… Thank you for listening.*" },
      ],
      parts: [
        { label: "Topic", pattern: /\b(?:talk about|tell you about|going to talk)\b/i, missing: "Name the topic at the start: *Today I'd like to talk about…*" },
        { label: "Closing", pattern: /\b(?:to sum up|to wrap up|thank you)\b/i, missing: "Close the talk: *So, to sum up… Thank you for listening.*" },
      ],
      checklist: ["I recorded it and played it back.", "I stood still and looked up (if I stood).", "My speed was comfortable.", "I used pauses instead of fillers.", "I had a clear opening and closing."],
      model: ["Good morning, everyone. Today I'd like to talk about my grandmother, who taught me to save money.", "She sold fish in Chellanam market for thirty years, and she never went to school.", "But every evening she put five rupees in a small tin, whatever she'd earned. When I asked why, she said: small money, every day, becomes big money.", "Now I'm in college, and I save a hundred rupees a week. It's not much, but it's never zero.", "So, to sum up: she taught me that saving is a habit, not an amount. Thank you for listening."],
    },
    teach: {
      prompt: "Teach it: how do you prepare to give a talk confidently?",
      model: "Confidence comes from practice, so rehearse aloud: alone from your cue card, then recorded so you can hear your speed and fillers, then for one person, then timed and standing as on the day. In the talk, look at three areas of the room in turn, stand still with both feet on the floor, and keep your hands loose, not in pockets or folded. In the last five minutes, breathe slowly and say your first three sentences quietly. When you walk up, stand, look up, pause, smile, then start.",
    },
    exam: {
      sort: { question: "Confident or nervous body language?", columns: ["confident", "nervous"], rows: [["looking around the room", 0], ["hands in pockets", 1], ["standing still", 0], ["reading from the screen", 1]], why: "Body language." },
      tap: { question: "Tap the weakest rehearsal step.", text: "1. Say it aloud three times. 2. Record it. [3. Read it silently once.] 4. Time it standing up.", why: "Practise aloud." },
      fix: { question: "Type the number of areas of the room to look at in turn.", answers: ["3", "three"], why: "Left, middle, right.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "confidence.p-practice",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Where does confidence mostly come from?",
      "options": [
        {
          "text": "being born confident",
          "feedback": "It's practice."
        },
        {
          "text": "long slides",
          "feedback": "No."
        },
        {
          "text": "practising the talk aloud many times",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "speaking fast",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "confidence.p-eyes",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In a big hall, where can you look?",
      "options": [
        {
          "text": "at one person the whole time",
          "feedback": "Include everyone."
        },
        {
          "text": "just over people's heads, across the room",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "at your shoes",
          "feedback": "No."
        },
        {
          "text": "at the ceiling only",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "confidence.p-feet",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What should your feet do?",
      "options": [
        {
          "text": "stand still, weight on both feet",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "walk back and forth all the time",
          "feedback": "Distracting."
        },
        {
          "text": "cross over",
          "feedback": "Unsteady."
        },
        {
          "text": "rock from side to side",
          "feedback": "Distracting."
        }
      ]
    },
    {
      "id": "confidence.p-record",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why record a rehearsal?",
      "options": [
        {
          "text": "to post it online",
          "feedback": "Not needed."
        },
        {
          "text": "to replace the real talk",
          "feedback": "No."
        },
        {
          "text": "to hear your speed, fillers and unclear words",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "to send to the teacher",
          "feedback": "Not the point."
        }
      ]
    },
    {
      "id": "confidence.p-breathe",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A good breathing pattern before a talk?",
      "options": [
        {
          "text": "hold your breath",
          "feedback": "No."
        },
        {
          "text": "in for four counts, out for six, three times",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "don't think about it",
          "feedback": "Slow breathing helps."
        },
        {
          "text": "breathe very fast",
          "feedback": "Raises nerves."
        }
      ]
    },
    {
      "id": "confidence.p-start",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "What should you do just before your first word?",
      "options": [
        {
          "text": "stand, look up, pause, smile, then start",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "look at the floor",
          "feedback": "Look up."
        },
        {
          "text": "apologise",
          "feedback": "No."
        },
        {
          "text": "start talking while walking up",
          "feedback": "Arrive first."
        }
      ]
    },
    {
      "id": "confidence.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the nervous habit.",
      "text": "She looked around the room, [kept her hands in her pockets], and smiled.",
      "explanation": "Hands out of pockets.",
      "form": "tap"
    },
    {
      "id": "confidence.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the good habit.",
      "text": "He rushed, [looked at three areas of the room], and read the slides.",
      "explanation": "Eye contact.",
      "form": "tap"
    },
    {
      "id": "confidence.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the weakest rehearsal.",
      "text": "[Reading it silently on the bus.] / Saying it aloud standing. / Recording it.",
      "explanation": "Practise aloud.",
      "form": "tap"
    },
    {
      "id": "confidence.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the calming step.",
      "text": "Before the talk: [breathe in for four, out for six]; then check your slides.",
      "explanation": "Slow breathing.",
      "form": "tap"
    },
    {
      "id": "confidence.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap what to say quietly to yourself in the last five minutes.",
      "text": "Before you go up, say [your first three sentences] quietly.",
      "explanation": "A strong start.",
      "form": "tap"
    },
    {
      "id": "confidence.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the part of the plan that's in the wrong order.",
      "text": "Rehearse: alone aloud / recorded / [on the day, for the first time with a timer] / for one person.",
      "explanation": "Time it before the day.",
      "form": "tap"
    },
    {
      "id": "confidence.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Confident or nervous?",
      "columns": [
        "confident",
        "nervous"
      ],
      "rows": [
        {
          "label": "standing still",
          "answer": [
            0
          ]
        },
        {
          "label": "arms folded",
          "answer": [
            1
          ]
        },
        {
          "label": "a small smile",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Body language.",
      "form": "table"
    },
    {
      "id": "confidence.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Rehearsal order",
      "columns": [
        "first",
        "second",
        "third"
      ],
      "rows": [
        {
          "label": "alone, aloud",
          "answer": [
            0
          ]
        },
        {
          "label": "recorded",
          "answer": [
            1
          ]
        },
        {
          "label": "for one person",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "The plan.",
      "form": "table"
    },
    {
      "id": "confidence.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Helps or doesn't help before a talk?",
      "columns": [
        "helps",
        "doesn't help"
      ],
      "rows": [
        {
          "label": "slow breathing",
          "answer": [
            0
          ]
        },
        {
          "label": "reading new material",
          "answer": [
            1
          ]
        },
        {
          "label": "saying your opening quietly",
          "answer": [
            0
          ]
        },
        {
          "label": "drinking three cups of coffee",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "The last five minutes.",
      "form": "table"
    },
    {
      "id": "confidence.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for practising a talk aloud before the day.",
      "fields": [
        {
          "answers": [
            "rehearse",
            "rehearsing",
            "rehearsal"
          ],
          "format": "text"
        }
      ],
      "explanation": "*rehearse*.",
      "form": "fix"
    },
    {
      "id": "confidence.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Look at three areas of the room."
      ],
      "explanation": "Eye contact.",
      "form": "fix"
    },
    {
      "id": "confidence.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make the advice correct and type it: *Keep your hands in your pockets.* (start with *Keep your hands*)",
      "fields": [
        {
          "answers": [
            "Keep your hands loose at your sides.",
            "Keep your hands at your sides.",
            "Keep your hands relaxed.",
            "Keep your hands out of your pockets.",
            "Keep your hands loose."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Hands loose, not in pockets.",
      "form": "fix"
    },
    {
      "id": "confidence.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Complete and type it: *Stand, look up, pause, ___, then start.*",
      "fields": [
        {
          "answers": [
            "Stand, look up, pause, smile, then start."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*smile*.",
      "form": "fix"
    },
    {
      "id": "confidence.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Say your first three sentences quietly before you start."
      ],
      "explanation": "Before the talk.",
      "form": "fix"
    },
    {
      "id": "confidence.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Write a question to ask a friend after a rehearsal and type it (about the main point).",
      "fields": [
        {
          "answers": [
            "What was my main point?",
            "What was my main message?",
            "Can you tell me my main point?",
            "What did you think my main point was?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Check the message came across.",
      "form": "fix"
    },
    {
      "id": "confidence.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two tips for body language in a talk. [2]",
      "modelAnswer": "Look at three areas of the room in turn.\nStand still with your hands loose, not in pockets.",
      "form": "short"
    },
    {
      "id": "confidence.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Describe a four-step rehearsal plan. [2]",
      "modelAnswer": "Say it alone aloud, then record it and listen.\nThen try it for one person, and finally time it standing.",
      "form": "short"
    },
    {
      "id": "confidence.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What should you do in the last five minutes before a talk? [3]",
      "modelAnswer": "Breathe slowly, in for four and out for six.\nSay your first three sentences quietly.\nThen stand, look up, pause and smile before starting.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

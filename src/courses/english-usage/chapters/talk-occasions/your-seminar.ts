import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 25 (Giving a talk). Final task: build and rehearse your own seminar.

const SCRIPT = [
  "How many of you were standing on the 7.45 bus this morning? Most of you, I think.",
  "Good morning, everyone. I'm Anu, from the second-year B.Com class. Today I'd like to talk about why our college needs a second morning bus. This matters because more than half of us depend on that one bus. I'll cover three things: the problem, what it costs us, and a simple solution.",
  "Let's start with the problem. According to the student survey we did in June, with three hundred replies, fifty-five per cent of students come by bus. And the number of students on the 7.45 bus has gone up from about sixty in 2022 to over ninety this year. The bus has fifty seats.",
  "That brings me to my second point: what it costs us. Let me give you an example. My friend Joel lives in Kalamassery. Last month, the bus was too full to stop for him four times. Each time, he paid eighty rupees for an auto and still missed the first class. And Joel isn't the only one: in the survey, one student in five said they'd missed a class because of the bus.",
  "My last point is the solution. We're not asking for a new bus. The college already has a second bus that sits in the yard until the afternoon trip. If it ran a morning trip at 7.30, it would take about forty students off the 7.45, and the cost would be mainly fuel.",
  "So, to wrap up. The morning bus is overfull, it's costing students money and classes, and there's a bus in the yard that could fix it. If you remember one thing, let it be this: we don't need a new bus, just a new timetable.",
  "Thank you for listening. I'm happy to take any questions.",
];

export const yourSeminar: Topic = {
  id: "your-seminar",
  ...usageLesson("your-seminar", {
    title: "Build your seminar",
    summary: "Putting the whole unit together: a worked model of a three-minute talk with signposts, a chart sentence, an example, a source and a closing; a step-by-step plan to build your own (message, three points, a chart or number, an example, the opening and closing lines); writing your script in short spoken sentences and checking it with the free writing checker; turning it into a cue card; and rehearsing the full talk with the speaking coach, timed and recorded.",
    workshop: "Read the model talk, write your own script, then rehearse it with the coach.",
    notes: [
      {
        heading: "Seven steps",
        text: "1. **Message:** one sentence (lesson 25.1).\n2. **Three points**, each with an example or a number.\n3. **One chart or number sentence:** *rose from… to…* (25.3).\n4. **A source:** *According to…*\n5. **Opening:** hook, greet, name, topic, why, plan (25.2).\n6. **Closing:** signal, sum up, one thing, thanks, questions (25.4).\n7. **Rehearse:** aloud, recorded, timed (25.5).",
      },
      {
        heading: "Script, then cue card",
        text: "Write the script first, in **short spoken sentences** (25.1), about 300–400 words for two to three minutes (the model is about 300). Check it with the writing checker. Then make a **cue card** of key words, mark / and CAPITALS, and rehearse from the card, not the script. On the day, the script stays at home.",
      },
      {
        heading: "Topics that work",
        tone: "tip",
        text: "Choose something you know or care about, with a clear message:\n- *Why our college needs a second bus*\n- *Three habits that saved my exam marks*\n- *What my town can learn from…*\n- *A local business that's doing something new*\n- *Is online learning as good as the classroom?*",
      },
    ],
    sheet: {
      definitions: [
        { term: "script", meaning: "The full talk in short spoken sentences, for practice." },
        { term: "cue card", meaning: "Key words with / and CAPITALS, for the day." },
        { term: "3 minutes", meaning: "About 350–400 words." },
      ],
      points: ["Message, three points, a number, a source.", "Opening and closing learnt by heart.", "Rehearse from the cue card, timed and recorded."],
      mistakes: ["reading the script on the day", "no message", "no rehearsal aloud"],
      tip: "Rehearse the opening and closing most; the middle follows.",
    },
    read: {
      label: "Model talk (about 3 minutes)",
      title: "Why our college needs a second morning bus",
      intro: "Read the model. Notice the signposts, the number sentence, the example, the source and the closing.",
      text: SCRIPT.join("\n\n"),
    },
    choose: [
      { name: "hook", question: "What does the first line of the model do?", right: ["It's a hook: a question to the audience.", "Yes."], wrong: [["It gives the plan.", "That comes after the name."], ["It sums up.", "No."], ["It names the source.", "No."]] },
      { name: "number", question: "Which is the number sentence?", right: ["The number has gone up from about sixty in 2022 to over ninety this year.", "Yes: *from … to …*"], wrong: [["Most of you, I think.", "A guess for the hook."], ["I'm happy to take any questions.", "The close."], ["Let's start with the problem.", "A signpost."]] },
      { name: "one", question: "What is the *one thing* the speaker wants remembered?", right: ["We don't need a new bus, just a new timetable.", "Yes."], wrong: [["Joel lives in Kalamassery.", "An example."], ["The bus has fifty seats.", "A detail."], ["Good morning, everyone.", "The greeting."]] },
    ],
    write: {
      ideas: "talk",
      task: "Write the **script** for your own talk of about two to three minutes (250–400 words) on a topic you choose. Include a hook, the opening, three signposted points, one number sentence, one example, a source, and a closing. Short spoken sentences.",
      target: [250, 400],
      frame: [
        { label: "Message", hint: "one sentence" },
        { label: "Opening", hint: "hook; greet; name; topic; why; plan" },
        { label: "Point 1", hint: "*Let's start with…* + a number and source" },
        { label: "Point 2", hint: "*That brings me to…* + *Let me give you an example*" },
        { label: "Point 3", hint: "*My last point is…*" },
        { label: "Closing", hint: "*To wrap up… If you remember one thing… Thank you for listening.*" },
      ],
      parts: [
        { label: "Opening", pattern: /\b(?:talk about|tell you about)\b/i, missing: "Name your topic in the opening: *Today I'd like to talk about…*" },
        { label: "Signposts", pattern: /\b(?:let's start|that brings me to|my last point|first|next|finally)\b/i, missing: "No signposts found: *Let's start with… That brings me to… My last point is…*" },
        { label: "Example", pattern: /\b(?:for example|for instance|let me give you an example|take)\b/i, missing: "No example found: *Let me give you an example.*" },
        { label: "Source", pattern: /\b(?:according to|survey|report|found that)\b/i, missing: "No source found: *According to…*" },
        { label: "Closing", pattern: /\b(?:to wrap up|to sum up|thank you for listening)\b/i, missing: "No closing found: *To wrap up… Thank you for listening.*" },
      ],
      checklist: ["My message is clear in one sentence.", "Three points, each signposted.", "A number sentence, an example and a source.", "Short spoken sentences, with contractions.", "A closing with the one thing to remember."],
      model: SCRIPT,
    },
    talk: {
      ideas: "talk",
      task: "Now **rehearse your talk** with the coach, from a cue card, standing up (2–3½ minutes). Record it and play it back. Then rehearse again and compare.",
      seconds: [120, 210],
      cues: [
        { label: "Open", hint: "hook / greet / name / topic / plan" },
        { label: "Point 1", hint: "key words + number + source" },
        { label: "Point 2", hint: "key words + example" },
        { label: "Point 3", hint: "key words" },
        { label: "Close", hint: "wrap up / one thing / thank you / questions" },
      ],
      parts: [
        { label: "Opening", pattern: /\b(?:talk about|tell you about)\b/i, missing: "Name your topic early: *Today I'd like to talk about…*" },
        { label: "Signposts", pattern: /\b(?:let's start|that brings me to|my last point|first|next|finally)\b/i, missing: "The coach didn't hear signposts: *Let's start with… That brings me to…*" },
        { label: "Closing", pattern: /\b(?:to wrap up|to sum up|thank you)\b/i, missing: "Finish with a closing: *To wrap up… Thank you for listening.*" },
      ],
      checklist: ["I spoke from a cue card, not the script.", "Opening and closing were confident.", "Every point was signposted.", "Speed comfortable; pauses instead of fillers.", "I recorded it, played it back and rehearsed again."],
      model: ["How many of you were standing on the 7.45 bus this morning? Most of you, I think.", "Good morning, everyone. I'm Anu, from the second-year B.Com class. Today I'd like to talk about why our college needs a second morning bus. I'll cover three things: the problem, what it costs us, and a simple solution.", "Let's start with the problem. According to our student survey in June, more than half of us come by bus, and the 7.45 now carries over ninety students in fifty seats.", "That brings me to my second point: what it costs us. Let me give you an example. My friend Joel missed the bus four times last month and paid eighty rupees for an auto each time.", "My last point is the solution. The college's second bus sits in the yard every morning. A 7.30 trip would take about forty students off the 7.45.", "So, to wrap up: the bus is overfull, it's costing us money and classes, and the fix is simple. We don't need a new bus, just a new timetable. Thank you for listening. I'm happy to take any questions."],
    },
    teach: {
      prompt: "Teach it: how do you build and rehearse a seminar from start to finish?",
      model: "Start with a one-sentence message and three points, each with an example or a number, plus a source. Write an opening with a hook, your name, the topic, why it matters and the plan, and a closing that signals the end, sums up, gives the one thing to remember and thanks the audience. Write the script in short spoken sentences, check it, then turn it into a cue card with pause and stress marks. Rehearse aloud from the card, recorded and timed, and leave the script at home on the day.",
    },
    exam: {
      sort: { question: "Script or cue card?", columns: ["script", "cue card"], rows: [["full sentences for practice", 0], ["key words for the day", 1], ["checked with the writing checker", 0], ["/ and CAPITALS marks", 1]], why: "Practise from the script, speak from the card." },
      tap: { question: "Tap the source in the model talk.", text: "Let's start with the problem. [According to the student survey we did in June], fifty-five per cent come by bus.", why: "The source." },
      fix: { question: "Type the number of words in a three-minute talk (a rough figure).", answers: ["350", "375", "400", "about 350", "about 400", "350-400", "350–400", "about 375"], why: "About 350–400 words.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "your-seminar.p-first",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is the first step in building a seminar?",
      "options": [
        {
          "text": "writing your message in one sentence",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "writing the thank-you",
          "feedback": "Later."
        },
        {
          "text": "making the slides",
          "feedback": "Later."
        },
        {
          "text": "choosing a font",
          "feedback": "Later."
        }
      ]
    },
    {
      "id": "your-seminar.p-dayof",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "On the day, what do you speak from?",
      "options": [
        {
          "text": "the full script, read aloud",
          "feedback": "Practise from it; leave it at home."
        },
        {
          "text": "the slides, read aloud",
          "feedback": "No."
        },
        {
          "text": "nothing, from memory only",
          "feedback": "Risky; use a cue card."
        },
        {
          "text": "a cue card of key words",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "your-seminar.p-most",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which parts should you rehearse most?",
      "options": [
        {
          "text": "the title",
          "feedback": "No."
        },
        {
          "text": "the slides",
          "feedback": "Your words."
        },
        {
          "text": "the opening and the closing",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "the middle only",
          "feedback": "The opening and closing matter most."
        }
      ]
    },
    {
      "id": "your-seminar.p-words",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "About how long is a script for a 2–3 minute talk?",
      "options": [
        {
          "text": "about 1,500 words",
          "feedback": "Far too long."
        },
        {
          "text": "about 300–400 words",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "about 50 words",
          "feedback": "Too short."
        },
        {
          "text": "about 900 words",
          "feedback": "Too long."
        }
      ]
    },
    {
      "id": "your-seminar.p-check",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "What should you do with your written script before turning it into a cue card?",
      "options": [
        {
          "text": "check it with the writing checker and read it aloud",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "send it to everyone",
          "feedback": "No."
        },
        {
          "text": "print it in small type",
          "feedback": "No."
        },
        {
          "text": "learn it word for word",
          "feedback": "Speak from key words."
        }
      ]
    },
    {
      "id": "your-seminar.p-topic",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which topic works best for a short seminar?",
      "options": [
        {
          "text": "The history of the world",
          "feedback": "Too broad."
        },
        {
          "text": "Why our college needs a second morning bus",
          "correct": true,
          "feedback": "Yes: a clear message you know about."
        },
        {
          "text": "Everything about transport",
          "feedback": "Too broad."
        },
        {
          "text": "Some things",
          "feedback": "No message."
        }
      ]
    },
    {
      "id": "your-seminar.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the hook in the model.",
      "text": "[How many of you were standing on the 7.45 bus this morning?] Good morning, everyone.",
      "explanation": "A question.",
      "form": "tap"
    },
    {
      "id": "your-seminar.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the plan in the model.",
      "text": "Today I'd like to talk about the bus. [I'll cover three things: the problem, the cost, and a solution.]",
      "explanation": "The plan.",
      "form": "tap"
    },
    {
      "id": "your-seminar.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the example signpost.",
      "text": "That brings me to the cost. [Let me give you an example.] My friend Joel…",
      "explanation": "An example.",
      "form": "tap"
    },
    {
      "id": "your-seminar.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the number sentence.",
      "text": "[The number on the bus has gone up from about sixty to over ninety.] The bus has fifty seats.",
      "explanation": "*from … to …*",
      "form": "tap"
    },
    {
      "id": "your-seminar.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the one thing to remember.",
      "text": "So, to wrap up. [We don't need a new bus, just a new timetable.] Thank you.",
      "explanation": "The key message.",
      "form": "tap"
    },
    {
      "id": "your-seminar.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the step that should come before rehearsal.",
      "text": "1. Message 2. Points 3. [Turn the script into a cue card] 4. Rehearse",
      "explanation": "In the right place: script, then cue card, then rehearse.",
      "form": "tap"
    },
    {
      "id": "your-seminar.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Opening or closing?",
      "columns": [
        "opening",
        "closing"
      ],
      "rows": [
        {
          "label": "a hook",
          "answer": [
            0
          ]
        },
        {
          "label": "the one thing to remember",
          "answer": [
            1
          ]
        },
        {
          "label": "the plan",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "The two ends.",
      "form": "table"
    },
    {
      "id": "your-seminar.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which lesson taught it?",
      "columns": [
        "before the talk",
        "what the talk says",
        "ending"
      ],
      "rows": [
        {
          "label": "one message, three points",
          "answer": [
            0
          ]
        },
        {
          "label": "rose from … to …",
          "answer": [
            1
          ]
        },
        {
          "label": "Thank you for listening.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "The unit.",
      "form": "table"
    },
    {
      "id": "your-seminar.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Script or cue card?",
      "columns": [
        "script",
        "cue card"
      ],
      "rows": [
        {
          "label": "full spoken sentences",
          "answer": [
            0
          ]
        },
        {
          "label": "key words only",
          "answer": [
            1
          ]
        },
        {
          "label": "checked with the writing checker",
          "answer": [
            0
          ]
        },
        {
          "label": "marked with / and CAPITALS",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Two tools.",
      "form": "table"
    },
    {
      "id": "your-seminar.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type what you speak from on the day: a ___ card.",
      "fields": [
        {
          "answers": [
            "cue"
          ],
          "format": "text"
        }
      ],
      "explanation": "A cue card.",
      "form": "fix"
    },
    {
      "id": "your-seminar.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Rehearse from the cue card, not the script."
      ],
      "explanation": "Rehearsal.",
      "form": "fix"
    },
    {
      "id": "your-seminar.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Write a one-sentence message for a talk on *exam stress* and type it (use *can*).",
      "fields": [
        {
          "answers": [
            "Students can cut exam stress with three simple habits.",
            "We can reduce exam stress with a few simple habits.",
            "Exam stress can be cut with simple habits.",
            "Students can reduce exam stress by planning ahead.",
            "Simple habits can reduce exam stress.",
            "We can all reduce exam stress with better sleep and planning."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "A message makes a point.",
      "form": "fix"
    },
    {
      "id": "your-seminar.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Complete the closing and type it: *If you remember one ___, let it be this.*",
      "fields": [
        {
          "answers": [
            "If you remember one thing, let it be this."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*one thing*.",
      "form": "fix"
    },
    {
      "id": "your-seminar.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "We don't need a new bus, just a new timetable."
      ],
      "explanation": "The one thing to remember.",
      "form": "fix"
    },
    {
      "id": "your-seminar.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Write the plan sentence for a talk on exam stress and type it (start with *I'll cover three things:*).",
      "fields": [
        {
          "answers": [
            "I'll cover three things: sleep, planning and breaks.",
            "I'll cover three things: why it happens, what it does, and what helps.",
            "I'll cover three things: sleep, study plans and exercise.",
            "I'll cover three things: the causes, the effects and the solutions.",
            "I'll cover three things: sleep, food and planning."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "The plan.",
      "form": "fix"
    },
    {
      "id": "your-seminar.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What do you need before you write a seminar script? [2]",
      "modelAnswer": "A one-sentence message and three points.\nAn example, a number and a source for the points.",
      "form": "short"
    },
    {
      "id": "your-seminar.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why rehearse from a cue card instead of the script? [2]",
      "modelAnswer": "Key words make you look up and talk to people.\nOn the day, the script stays at home.",
      "form": "short"
    },
    {
      "id": "your-seminar.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "List the parts of a good opening and closing for a seminar. [3]",
      "modelAnswer": "Opening: a hook, greeting, name, topic, why it matters and the plan.\nClosing: signal the end, sum up and give the one thing to remember.\nThen thank the audience and invite questions.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

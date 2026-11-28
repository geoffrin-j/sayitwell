import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 25 (Giving a talk). Pace, pauses and stress in a talk.

export const pacePauses: Topic = {
  id: "pace-pauses",
  ...usageLesson("pace-pauses", {
    title: "Pace, pauses and stress",
    summary: "Making a talk easy to follow with your voice: a comfortable speed (about 110–160 words a minute; the coach measures it); speaking in chunks with a short pause between ideas; a longer pause before and after the key point; stressing the important word in each chunk; slowing down for numbers, names and new words; volume for the room; silent pauses instead of um, basically and you know; marking a script (/ for a pause, // for a long pause, CAPITALS for stress); and reading a marked script to the speaking coach.",
    workshop: "Mark a script for pauses and stress, then read it to the coach.",
    notes: [
      {
        heading: "Nervous speakers speed up",
        text: "Most people talk too fast when they're nervous, and listeners in a hall need more time than in a chat. Aim for **about 110–160 words a minute** (the coach measures it). Slower is almost always better in a talk.",
      },
      {
        heading: "Chunks and pauses",
        text: "Speak in **chunks**: short groups of words that belong together, with a small pause between them (18.2):\n*Last year / our ward / collected / two tonnes of plastic. //*\n- **/** a short pause, between chunks\n- **//** a longer pause, after a sentence or before the key point\nA pause before the key point makes people listen: *And the cost? // Nothing.*",
      },
      {
        heading: "Stress the word that matters",
        text: "In each chunk, one word carries the meaning; say it a little louder, longer and higher:\n*We collected TWO tonnes / not two KILOS.*\n*The problem isn't the COST. // It's the TIME.*\nStress new information and contrasts, not small words like *the*, *of*, *and*.",
      },
      {
        heading: "Slow down for these",
        text: "- **Numbers:** *forty-five per cent / of students*\n- **Names:** people, places, organisations\n- **New words** the audience may not know\n- **The key message** and the **last sentence**",
      },
      {
        heading: "Pauses instead of fillers",
        tone: "tip",
        text: "*Um*, *uh*, *basically*, *you know*, *actually* fill silence because silence feels scary. But a silent pause sounds **confident**; a filler sounds unsure. Practise replacing each filler with a breath. The coach counts the fillers it hears.",
      },
    ],
    sheet: {
      definitions: [
        { term: "/ and //", meaning: "Short and long pause marks." },
        { term: "CAPITALS", meaning: "The stressed word." },
        { term: "110–160", meaning: "Comfortable words a minute for a talk." },
      ],
      points: ["Speak in chunks; pause between ideas.", "Stress the word that matters.", "Slow down for numbers, names and the key point."],
      mistakes: ["rushing when nervous", "stressing every word (or none)", "um, basically and you know instead of pauses"],
      tip: "Mark your script with / and CAPITALS, then read it aloud three times.",
    },
    read: {
      label: "A marked script",
      title: "The opening of a talk on plastic",
      intro: "Read the marks: / short pause, // long pause, CAPITALS stressed.",
      text: "Last year / our ward / collected / TWO tonnes / of plastic. //\nThat's about / the weight / of TWO cars. //\nAnd how much / did it cost us? //\nNOTHING. //\nBecause the plastic / was SOLD / and the money / paid the workers. //\nToday / I'd like to show you / how it WORKS, / and how YOUR ward / can do the same.",
    },
    choose: [
      { name: "speed", question: "What's a comfortable speed for a talk?", right: ["about 110–160 words a minute", "Yes."], wrong: [["as fast as possible", "Listeners get lost."], ["about 250 words a minute", "Far too fast."], ["about 40 words a minute", "Too slow."]] },
      { name: "pause", question: "Where does a long pause (//) help most?", right: ["just before the key point", "Yes: it makes people listen."], wrong: [["in the middle of a name", "No."], ["between *the* and its noun", "No."], ["nowhere; pauses waste time", "Pauses help."]] },
      { name: "stress", question: "*We collected TWO tonnes, not two KILOS.* Why are those words stressed?", right: ["They carry the contrast.", "Yes."], wrong: [["They're the longest words.", "No."], ["Every word is stressed.", "No."], ["They're at the start.", "No."]] },
    ],
    speak: {
      prompt: "Listen to each marked line, then say it. Pause at / and //, stress the CAPITALS.",
      lines: ["Last year / our ward / collected / TWO tonnes / of plastic.", "That's about / the weight / of TWO cars.", "And how much / did it cost us? // NOTHING.", "The problem isn't the COST. // It's the TIME.", "Forty-five per cent / of STUDENTS / skip breakfast."],
    },
    talk: {
      task: "Read the marked script about plastic aloud (**25–45 seconds**). Pause at every / and //, stress the CAPITALS, and slow down for the numbers. Then check your speed and fillers.",
      seconds: [25, 45],
      cues: [
        { label: "Before", hint: "breathe; look up" },
        { label: "Pauses", hint: "/ short, // long (count one-two)" },
        { label: "Stress", hint: "TWO, NOTHING, SOLD, WORKS, YOUR" },
        { label: "Numbers", hint: "slow: *two tonnes*, *two cars*" },
      ],
      parts: [
        { label: "The numbers", pattern: /\b(?:two|2) tonnes\b/i, missing: "The coach didn't hear *two tonnes*: slow down for numbers." },
        { label: "The key word", pattern: /\bnothing\b/i, missing: "The coach didn't hear *Nothing*: pause before it, then stress it." },
      ],
      checklist: ["I paused at / and //.", "I stressed the CAPITALS.", "I slowed down for the numbers.", "My speed was about 110–160 words a minute.", "I used silent pauses, not fillers."],
      model: ["Last year our ward collected two tonnes of plastic.", "That's about the weight of two cars.", "And how much did it cost us? Nothing.", "Because the plastic was sold, and the money paid the workers.", "Today I'd like to show you how it works, and how your ward can do the same."],
    },
    teach: {
      prompt: "Teach it: how do you use your voice to make a talk easy to follow?",
      model: "Speak at about 110 to 160 words a minute; nervous speakers rush, so slow down. Speak in chunks with a short pause between ideas and a longer pause before the key point. Stress the word that carries the meaning in each chunk, especially new information and contrasts. Slow down for numbers, names, new words and your last sentence. Replace fillers like um and basically with silent pauses, and mark your script with slashes and capitals to practise.",
    },
    exam: {
      sort: { question: "Helps listeners or makes it harder?", columns: ["helps", "harder"], rows: [["a pause before the key point", 0], ["rushing the numbers", 1], ["stressing the contrast word", 0], ["um before every sentence", 1]], why: "Voice helps meaning." },
      tap: { question: "Tap the word to stress.", text: "The problem isn't the money. It's the [time].", why: "The contrast." },
      fix: { question: "Type the mark for a long pause on a script.", answers: ["//"], why: "// = long pause.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "pace-pauses.p-nervous",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What do most nervous speakers do?",
      "options": [
        {
          "text": "speak too quietly only",
          "feedback": "Speed is the usual problem."
        },
        {
          "text": "speak too fast",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "pause too much",
          "feedback": "Usually too little."
        },
        {
          "text": "speak too slowly",
          "feedback": "Usually the opposite."
        }
      ]
    },
    {
      "id": "pace-pauses.p-chunk",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is a chunk in speech?",
      "options": [
        {
          "text": "a whole talk",
          "feedback": "No."
        },
        {
          "text": "a short group of words that belong together",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a filler word",
          "feedback": "No."
        },
        {
          "text": "one letter",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "pace-pauses.p-slow",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Where should you slow down?",
      "options": [
        {
          "text": "the greeting only",
          "feedback": "No."
        },
        {
          "text": "numbers, names, new words and the key point",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "small words like the and of",
          "feedback": "No."
        },
        {
          "text": "everywhere equally",
          "feedback": "Slow for what matters."
        }
      ]
    },
    {
      "id": "pace-pauses.p-filler",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What should replace *um* and *basically*?",
      "options": [
        {
          "text": "speaking faster",
          "feedback": "No."
        },
        {
          "text": "you know",
          "feedback": "Another filler."
        },
        {
          "text": "a louder um",
          "feedback": "No."
        },
        {
          "text": "a silent pause",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "pace-pauses.p-stressword",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which word is stressed in *The problem isn't the COST, it's the TIME*?",
      "options": [
        {
          "text": "the and the",
          "feedback": "Small words aren't stressed."
        },
        {
          "text": "problem",
          "feedback": "Not the contrast here."
        },
        {
          "text": "isn't",
          "feedback": "Not the main contrast."
        },
        {
          "text": "cost and time",
          "correct": true,
          "feedback": "Yes: the contrast."
        }
      ]
    },
    {
      "id": "pace-pauses.p-doubleslash",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "On a marked script, what does // mean?",
      "options": [
        {
          "text": "repeat the line",
          "feedback": "No."
        },
        {
          "text": "a longer pause",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "speak twice as fast",
          "feedback": "No."
        },
        {
          "text": "stress the word",
          "feedback": "Capitals mean stress."
        }
      ]
    },
    {
      "id": "pace-pauses.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the stressed word (CAPITALS).",
      "text": "We collected [TWO] tonnes / of plastic.",
      "explanation": "Stress.",
      "form": "tap"
    },
    {
      "id": "pace-pauses.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the long pause mark.",
      "text": "And the cost? [//] Nothing.",
      "explanation": "// = long pause.",
      "form": "tap"
    },
    {
      "id": "pace-pauses.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the filler.",
      "text": "So [basically] the plan is simple.",
      "explanation": "A filler.",
      "form": "tap"
    },
    {
      "id": "pace-pauses.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that should be stressed (the contrast).",
      "text": "We need two buses, not [one].",
      "explanation": "The contrast.",
      "form": "tap"
    },
    {
      "id": "pace-pauses.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the key word that a long pause should come before.",
      "text": "And how much did it cost us? // [Nothing.]",
      "explanation": "Pause, then the key word.",
      "form": "tap"
    },
    {
      "id": "pace-pauses.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the badly placed pause.",
      "text": "Last year / our [/] ward / collected plastic.",
      "explanation": "Don't split *our ward*.",
      "form": "tap"
    },
    {
      "id": "pace-pauses.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Helps or hurts?",
      "columns": [
        "helps",
        "hurts"
      ],
      "rows": [
        {
          "label": "a pause between ideas",
          "answer": [
            0
          ]
        },
        {
          "label": "rushing",
          "answer": [
            1
          ]
        },
        {
          "label": "stressing the key word",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Voice.",
      "form": "table"
    },
    {
      "id": "pace-pauses.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Mark meaning",
      "columns": [
        "short pause",
        "long pause",
        "stress"
      ],
      "rows": [
        {
          "label": "/",
          "answer": [
            0
          ]
        },
        {
          "label": "//",
          "answer": [
            1
          ]
        },
        {
          "label": "CAPITALS",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Script marks.",
      "form": "table"
    },
    {
      "id": "pace-pauses.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Slow down or normal speed?",
      "columns": [
        "slow down",
        "normal"
      ],
      "rows": [
        {
          "label": "forty-five per cent",
          "answer": [
            0
          ]
        },
        {
          "label": "Good morning",
          "answer": [
            1
          ]
        },
        {
          "label": "Dr Lakshmi Ramachandran",
          "answer": [
            0
          ]
        },
        {
          "label": "the key message",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Slow for what matters.",
      "form": "table"
    },
    {
      "id": "pace-pauses.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the mark for a short pause on a script.",
      "fields": [
        {
          "answers": [
            "/"
          ],
          "format": "text"
        }
      ],
      "explanation": "A slash.",
      "form": "fix"
    },
    {
      "id": "pace-pauses.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Slow down for numbers and names."
      ],
      "explanation": "Delivery tip.",
      "form": "fix"
    },
    {
      "id": "pace-pauses.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Remove the fillers and type it: *So um basically the bus is late.*",
      "fields": [
        {
          "answers": [
            "The bus is late.",
            "So the bus is late.",
            "So, the bus is late."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Just say it.",
      "form": "fix"
    },
    {
      "id": "pace-pauses.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the speed range for a talk in words a minute (two numbers with a dash).",
      "fields": [
        {
          "answers": [
            "110-160",
            "110–160",
            "110 - 160",
            "110 to 160"
          ],
          "format": "text"
        }
      ],
      "explanation": "About 110–160.",
      "form": "fix"
    },
    {
      "id": "pace-pauses.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "A short pause sounds more confident than um."
      ],
      "explanation": "Pauses.",
      "form": "fix"
    },
    {
      "id": "pace-pauses.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Write the stressed words in capitals and type it: *The problem isn't the cost, it's the time.*",
      "fields": [
        {
          "answers": [
            "The problem isn't the COST, it's the TIME.",
            "The problem isn't the COST. It's the TIME."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Stress the contrast.",
      "form": "fix"
    },
    {
      "id": "pace-pauses.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why is a pause better than um or basically? [2]",
      "modelAnswer": "A silent pause sounds confident and calm.\nFillers make the speaker sound unsure.",
      "form": "short"
    },
    {
      "id": "pace-pauses.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give four things to slow down for in a talk. [2]",
      "modelAnswer": "Numbers and names.\nNew words and the key message.",
      "form": "short"
    },
    {
      "id": "pace-pauses.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "How do you mark and practise a script for delivery? [3]",
      "modelAnswer": "Mark a slash for a short pause and two for a long one.\nWrite the stressed word in each chunk in capitals.\nRead it aloud several times and record it.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

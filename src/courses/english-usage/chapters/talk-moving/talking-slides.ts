import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 25 (Giving a talk). Talking about slides.

export const talkingSlides: Topic = {
  id: "talking-slides",
  ...usageLesson("talking-slides", {
    title: "Talking about your slides",
    summary: "Guiding the audience through a slide instead of reading it: introducing it (This slide shows…, Let's look at…, Here we have…); pointing to parts (on the left, on the right, at the top, at the bottom, in the middle); drawing attention (I'd like to draw your attention to…, Notice that…, The key thing here is…); saying what it means (What this tells us is…, So the main point is…); facing the audience, not the screen; and describing a slide aloud to the speaking coach.",
    workshop: "Read a slide, then talk the audience through it.",
    notes: [
      {
        heading: "Don't read the slide; explain it",
        text: "The audience can read faster than you can speak. If you read the slide aloud, they finish before you and stop listening. Instead: **introduce it, point to what matters, and say what it means**.",
      },
      {
        heading: "Three steps for each slide",
        text: "1. **Introduce:** *This slide shows how we travel to college.* / *Let's look at the numbers.* / *Here we have last year's results.*\n2. **Point:** *On the left, you can see… At the top… In the middle… The red bar…* / *I'd like to draw your attention to…* / *Notice that…*\n3. **Meaning:** *What this tells us is…* / *So the key point here is…* / *In other words, …*",
      },
      {
        heading: "Where things are",
        text: "- **on the left / on the right**\n- **at the top / at the bottom**\n- **in the middle / in the centre**\n- **in the top left corner** / **the second row** / **the last column**\nSay *as you can see* once or twice, not with every slide.",
      },
      {
        heading: "Face the audience",
        tone: "tip",
        text: "Glance at the screen, then **turn back** to the audience to speak. If you must point, point and then face them again. Know each slide well enough that you don't need to read it.",
      },
    ],
    sheet: {
      definitions: [
        { term: "This slide shows…", meaning: "Introduce it." },
        { term: "I'd like to draw your attention to…", meaning: "Point to what matters." },
        { term: "What this tells us is…", meaning: "Say what it means." },
      ],
      points: ["Introduce, point, meaning.", "on the left / at the top / in the middle", "Face the audience."],
      mistakes: ["reading the slide aloud", "turning your back", "As you can see on every slide"],
      tip: "Every slide needs one sentence that starts *What this tells us is…*",
    },
    read: {
      label: "A slide",
      title: "How students get to St Mary's College",
      intro: "Imagine this slide is on the screen behind you. You'll talk the audience through it.",
      text: "Title: Most students come by bus\n\nOn the left, a pie chart: bus 55%, two-wheeler 20%, walk 15%, car 10%.\n\nOn the right, a short list: The 7.45 bus is always full / Two-wheelers have no parking / The road to the gate has no footpath.\n\nAt the bottom: Source: Student survey, 300 replies, June 2025.",
    },
    choose: [
      { name: "intro", question: "Best line to introduce the slide?", right: ["This slide shows how students get to college.", "Yes."], wrong: [["Title: Most students come by bus.", "Reading it aloud."], ["Sorry, this slide is a bit busy.", "Don't apologise."], ["Next slide, please.", "Says nothing."]] },
      { name: "point", question: "Which line points to the list?", right: ["On the right, you can see the three main problems.", "Yes."], wrong: [["At the bottom, the pie chart.", "The chart is on the left."], ["In the title, the problems.", "No."], ["Look everywhere.", "Point to one place."]] },
      { name: "meaning", question: "Which line says what the slide means?", right: ["What this tells us is that buses matter most, so the 7.45 bus needs help first.", "Yes."], wrong: [["Bus 55%, two-wheeler 20%, walk 15%, car 10%.", "Just reading."], ["This is a pie chart.", "Obvious."], ["That's all on this slide.", "Says nothing."]] },
    ],
    speak: {
      prompt: "Listen to each line, then say it. These lines guide people through a slide.",
      lines: ["This slide shows how students get to college.", "On the left, you can see that more than half come by bus.", "I'd like to draw your attention to the first problem on the right.", "What this tells us is that the morning bus needs help first.", "Let's look at the next slide."],
    },
    talk: {
      task: "Talk the audience through the slide about how students get to college (**30–60 seconds**). Introduce it, point to the chart and the list, and say what it means. Don't just read the numbers.",
      seconds: [30, 60],
      cues: [
        { label: "Introduce", hint: "*This slide shows…*" },
        { label: "Left", hint: "the chart: bus 55% → *more than half*" },
        { label: "Right", hint: "the problems: full bus, parking, no footpath" },
        { label: "Meaning", hint: "*What this tells us is…*" },
      ],
      parts: [
        { label: "Introducing", pattern: /\b(?:this slide shows|let's look at|here we have|this chart shows)\b/i, missing: "No introduction heard: start with *This slide shows…*" },
        { label: "Pointing", pattern: /\b(?:on the left|on the right|at the top|at the bottom|in the middle)\b/i, missing: "No pointing heard: say *On the left, … On the right, …*" },
        { label: "Meaning", pattern: /\b(?:what this tells us|this tells us|this means|the key point|so the main point|in other words)\b/i, missing: "You didn't say what it means: try *What this tells us is…*" },
      ],
      checklist: ["I introduced the slide.", "I pointed to parts (left, right, bottom).", "I didn't just read the numbers.", "I said what it means.", "I'd face the audience, not the screen."],
      model: ["This slide shows how students get to our college.", "On the left, you can see that more than half of us come by bus, and only one in ten comes by car.", "On the right are the three problems students mentioned most. I'd like to draw your attention to the first one: the 7.45 bus is always full.", "What this tells us is that the bus matters most, so fixing the morning bus would help the most students.", "These numbers come from our survey in June, with three hundred replies."],
    },
    teach: {
      prompt: "Teach it: how do you talk about a slide?",
      model: "Don't read the slide aloud, because the audience reads faster than you speak. Introduce it with This slide shows or Let's look at, then point to what matters with on the left, at the top or I'd like to draw your attention to. Then say what it means with What this tells us is. Glance at the screen but face the audience while you speak, and use As you can see only once or twice.",
    },
    exam: {
      sort: { question: "Which step?", columns: ["introduce", "point", "meaning"], rows: [["This slide shows our sales.", 0], ["At the top, you can see March.", 1], ["What this tells us is that March was our best month.", 2], ["Notice the red bar.", 1]], why: "Introduce, point, meaning." },
      tap: { question: "Tap the line that just reads the slide.", text: "This slide shows our costs. [Rent 40%, salaries 35%, other 25%.] So rent is the biggest cost.", why: "Say what it means instead." },
      fix: { question: "Complete and type it: *What this ___ us is that rent is the biggest cost.*", answers: ["What this tells us is that rent is the biggest cost.", "What this shows us is that rent is the biggest cost."], why: "*What this tells us is…*", format: "sentence" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "talking-slides.p-read",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why not read a slide aloud?",
      "options": [
        {
          "text": "It's too quiet.",
          "feedback": "No."
        },
        {
          "text": "The audience reads faster than you speak and stops listening.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Slides are secret.",
          "feedback": "No."
        },
        {
          "text": "It takes too little time.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "talking-slides.p-steps",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What are the three steps for each slide?",
      "options": [
        {
          "text": "introduce it, point to what matters, say what it means",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "read it, read it again, skip it",
          "feedback": "No."
        },
        {
          "text": "show it silently",
          "feedback": "Talk about it."
        },
        {
          "text": "apologise, read, move on",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "talking-slides.p-intro",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which line introduces a slide?",
      "options": [
        {
          "text": "Here we have last year's results.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "At the bottom…",
          "feedback": "Pointing."
        },
        {
          "text": "To sum up…",
          "feedback": "Finishing."
        },
        {
          "text": "What this tells us is…",
          "feedback": "Meaning."
        }
      ]
    },
    {
      "id": "talking-slides.p-where",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The chart is in the top left corner. What do you say?",
      "options": [
        {
          "text": "At the left top side, …",
          "feedback": "Not natural."
        },
        {
          "text": "Over there somewhere…",
          "feedback": "Be precise."
        },
        {
          "text": "In the down left, …",
          "feedback": "Not natural."
        },
        {
          "text": "In the top left corner, you can see…",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "talking-slides.p-asyou",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "How often should you say *As you can see*?",
      "options": [
        {
          "text": "never",
          "feedback": "It's fine sometimes."
        },
        {
          "text": "once or twice in the talk",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "on every slide",
          "feedback": "Too often."
        },
        {
          "text": "in every sentence",
          "feedback": "Far too often."
        }
      ]
    },
    {
      "id": "talking-slides.p-face",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Where should you face while explaining a slide?",
      "options": [
        {
          "text": "the screen",
          "feedback": "Your back is to them."
        },
        {
          "text": "your laptop only",
          "feedback": "Look up."
        },
        {
          "text": "the audience, after a quick glance at the screen",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "the floor",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "talking-slides.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the introduction.",
      "text": "[This slide shows our monthly costs.] Rent is the biggest.",
      "explanation": "Introducing.",
      "form": "tap"
    },
    {
      "id": "talking-slides.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the pointing phrase.",
      "text": "[On the right], you can see the three problems.",
      "explanation": "Pointing.",
      "form": "tap"
    },
    {
      "id": "talking-slides.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the meaning line.",
      "text": "Sales fell in June. [What this tells us is that the monsoon hurts our shop.]",
      "explanation": "Meaning.",
      "form": "tap"
    },
    {
      "id": "talking-slides.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the phrase that draws attention.",
      "text": "[I'd like to draw your attention to] the red bar.",
      "explanation": "Drawing attention.",
      "form": "tap"
    },
    {
      "id": "talking-slides.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the line that just reads the slide.",
      "text": "Let's look at the results. [Class A 72, Class B 65, Class C 80.] So Class C did best.",
      "explanation": "Just reading.",
      "form": "tap"
    },
    {
      "id": "talking-slides.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong position phrase.",
      "text": "[In the down side], you can see the source.",
      "explanation": "*At the bottom*.",
      "form": "tap"
    },
    {
      "id": "talking-slides.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which step?",
      "columns": [
        "introduce",
        "point"
      ],
      "rows": [
        {
          "label": "Let's look at the map.",
          "answer": [
            0
          ]
        },
        {
          "label": "On the left, …",
          "answer": [
            1
          ]
        },
        {
          "label": "At the top, …",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Steps for a slide.",
      "form": "table"
    },
    {
      "id": "talking-slides.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Which step?",
      "columns": [
        "introduce",
        "point",
        "meaning"
      ],
      "rows": [
        {
          "label": "Here we have the survey results.",
          "answer": [
            0
          ]
        },
        {
          "label": "Notice the second row.",
          "answer": [
            1
          ]
        },
        {
          "label": "In other words, most people agree.",
          "answer": [
            2
          ]
        },
        {
          "label": "This slide shows our team.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Introduce, point, meaning.",
      "form": "table"
    },
    {
      "id": "talking-slides.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good habit or bad?",
      "columns": [
        "good",
        "bad"
      ],
      "rows": [
        {
          "label": "glance, then face the audience",
          "answer": [
            0
          ]
        },
        {
          "label": "read every number aloud",
          "answer": [
            1
          ]
        },
        {
          "label": "say what the chart means",
          "answer": [
            0
          ]
        },
        {
          "label": "say As you can see on every slide",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Talking about slides.",
      "form": "table"
    },
    {
      "id": "talking-slides.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the position phrase for the lowest part of a slide: *at the ___*",
      "fields": [
        {
          "answers": [
            "bottom"
          ],
          "format": "text"
        }
      ],
      "explanation": "*at the bottom*.",
      "form": "fix"
    },
    {
      "id": "talking-slides.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "On the left, you can see the chart."
      ],
      "explanation": "Pointing.",
      "form": "fix"
    },
    {
      "id": "talking-slides.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Complete and type it: *This slide ___ how we spend our budget.*",
      "fields": [
        {
          "answers": [
            "This slide shows how we spend our budget."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*This slide shows…*",
      "form": "fix"
    },
    {
      "id": "talking-slides.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Complete and type it: *I'd like to ___ your attention to the last column.*",
      "fields": [
        {
          "answers": [
            "I'd like to draw your attention to the last column."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*draw your attention to*.",
      "form": "fix"
    },
    {
      "id": "talking-slides.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "What this tells us is that buses matter most."
      ],
      "explanation": "The meaning.",
      "form": "fix"
    },
    {
      "id": "talking-slides.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Say what it means and type it (start with *What this tells us is*): sales are highest in December.",
      "fields": [
        {
          "answers": [
            "What this tells us is that December is our busiest month.",
            "What this tells us is that sales are highest in December.",
            "What this tells us is that December is our best month.",
            "What this tells us is that we sell most in December."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "The meaning.",
      "form": "fix"
    },
    {
      "id": "talking-slides.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What are the three steps for talking about a slide? [2]",
      "modelAnswer": "Introduce it and point to the part that matters.\nThen say what it means.",
      "form": "short"
    },
    {
      "id": "talking-slides.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give four phrases for saying where something is on a slide. [2]",
      "modelAnswer": "On the left and on the right.\nAt the top and at the bottom.",
      "form": "short"
    },
    {
      "id": "talking-slides.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A speaker reads every number on a slide aloud. What should they do instead? [3]",
      "modelAnswer": "Introduce the slide in one sentence.\nPoint only to the number that matters most.\nSay what it means with What this tells us is.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

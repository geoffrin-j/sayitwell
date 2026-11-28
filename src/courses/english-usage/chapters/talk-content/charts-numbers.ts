import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 25 (Giving a talk). Describing charts and numbers aloud.

export const chartsNumbers: Topic = {
  id: "charts-numbers",
  ...usageLesson("charts-numbers", {
    title: "Describing charts and numbers",
    summary: "Talking about charts so listeners get the point: naming the chart (bar chart, pie chart, line graph, table); the big picture first; rise and fall words (rose sharply, fell slightly, stayed the same, reached a peak); prepositions with numbers (from 20% to 35%, by 15 percentage points, in 2023, at its peak); rounding (about, nearly, just over, roughly a third); per cent vs percentage points; slowing down for numbers; and describing a chart aloud to the speaking coach.",
    workshop: "Read the chart data, then describe it aloud.",
    notes: [
      {
        heading: "Big picture first, then one or two details",
        text: "Listeners can't hold many numbers. Say the **overall trend** first, then only the numbers that prove it:\n*Overall, more students are coming by metro. In 2021, it was about one in ten; by 2024, it was nearly one in three.*\nName the chart once: **This line graph shows…** / **This bar chart compares…** / **This pie chart shows how… is divided.**",
      },
      {
        heading: "Up, down, the same",
        text: "- **Up:** rose, went up, increased, grew (*sharply / steadily / slightly*)\n- **Down:** fell, went down, dropped, decreased (*sharply / steadily / slightly*)\n- **The same:** stayed the same, remained stable, levelled off\n- **Top and bottom:** reached a peak of…, was at its highest / lowest in…\n(More change words in 24.1.)",
      },
      {
        heading: "Small words with numbers",
        text: "- **from** 20% **to** 35% (start and end)\n- **by** 15 percentage points (the size of the change)\n- **in** 2023, **in** March; **between** 2020 **and** 2024\n- **at** its peak; **at** 35%\n**Per cent vs percentage points:** going from 20% to 30% is a rise of **10 percentage points**, but **50 per cent** more. In a talk, *went up from 20 to 30 per cent* is clearest.",
      },
      {
        heading: "Round numbers for listeners",
        tone: "tip",
        text: "*32.7%* is hard to hear; say **about a third**. *48%* → **nearly half**. *52%* → **just over half**. *₹4,96,000* → **almost five lakh rupees**. Give the exact figure on the slide; round it in your voice. Slow down for every number (Unit 2 for saying numbers).",
      },
    ],
    sheet: {
      definitions: [
        { term: "rose sharply / fell slightly", meaning: "Big rise / small fall." },
        { term: "from … to … / by …", meaning: "Start and end / size of change." },
        { term: "nearly half / just over a third", meaning: "Rounded numbers for listeners." },
      ],
      points: ["Big picture first, then a detail or two.", "Name the chart once.", "Round numbers; slow down for them."],
      mistakes: ["reading every number", "increased from 20% by 35%", "per cent when you mean percentage points"],
      tip: "Exact numbers on the slide; round numbers in your voice.",
    },
    read: {
      label: "Chart data",
      title: "How staff travel to work, 2021–2024 (line graph)",
      intro: "Imagine this line graph on a slide. You'll describe it.",
      text: "Metro: 2021: 9% · 2022: 18% · 2023: 26% · 2024: 31%\nCar: 2021: 30% · 2022: 29% · 2023: 30% · 2024: 30%\nBus: 2021: 44% · 2022: 38% · 2023: 32% · 2024: 27%\nTwo-wheeler: 2021: 17% · 2022: 15% · 2023: 12% · 2024: 12%\nSource: Staff travel survey, every January",
    },
    choose: [
      { name: "big", question: "What's the big picture?", right: ["More staff now take the metro, and fewer take the bus.", "Yes: the overall trend."], wrong: [["Two-wheeler was 15% in 2022.", "A detail."], ["Car was 29% in 2022.", "A detail."], ["There are four lines.", "Obvious."]] },
      { name: "car", question: "How would you describe car travel?", right: ["It stayed about the same, at around 30%.", "Yes."], wrong: [["It rose sharply.", "It barely changed."], ["It fell to zero.", "No."], ["It reached a peak of 90%.", "No."]] },
      { name: "prep", question: "Which is correct?", right: ["Metro use rose from 9% to 31%.", "Yes: from … to …"], wrong: [["Metro use rose from 9% by 31%.", "*from … to …*"], ["Metro use rose at 9% to 31%.", "*from … to …*"], ["Metro use rose 9% until 31%.", "*from … to …*"]] },
    ],
    speak: {
      prompt: "Listen and say each line. Slow down for the numbers.",
      lines: ["This line graph shows how staff travel to work.", "Overall, more of us now take the metro.", "Metro use rose sharply, from nine per cent to thirty-one per cent.", "Bus travel fell steadily over the same period.", "Car travel stayed about the same, at around thirty per cent."],
    },
    talk: {
      task: "Describe the travel graph aloud (**30–60 seconds**). Name the chart, give the big picture first, then two or three numbers with *from … to …*. Round where it helps, and slow down for numbers.",
      seconds: [30, 60],
      cues: [
        { label: "Name it", hint: "*This line graph shows…*" },
        { label: "Big picture", hint: "*Overall, …* metro up, bus down" },
        { label: "Metro", hint: "rose sharply, from 9 to 31" },
        { label: "Bus", hint: "fell steadily, from 44 to 27" },
        { label: "Car", hint: "stayed about the same" },
        { label: "Meaning", hint: "*What this tells us is…*" },
      ],
      parts: [
        { label: "The chart", pattern: /\b(?:line graph|graph|chart)\b/i, missing: "Name the chart: *This line graph shows…*" },
        { label: "Big picture", pattern: /\b(?:overall|in general|on the whole|the main trend)\b/i, missing: "No big picture heard: start with *Overall, …*" },
        { label: "Change words", pattern: /\b(?:rose|went up|increased|grew|fell|went down|dropped|decreased|stayed|remained)\b/i, missing: "No change words heard: try *rose*, *fell*, *stayed the same*." },
        { label: "From … to …", pattern: /\bfrom\b[\s\S]{1,40}\bto\b/i, missing: "Try *from … to …* for one of the numbers." },
      ],
      checklist: ["I named the chart.", "I gave the big picture first.", "I used rise / fall / stay words.", "I gave only two or three numbers, slowly.", "I said what it means."],
      model: ["This line graph shows how our staff have travelled to work since 2021.", "Overall, more of us now take the metro, and fewer take the bus.", "Metro use rose sharply, from nine per cent to thirty-one per cent, so it's now nearly a third.", "Bus travel fell steadily, from forty-four to twenty-seven per cent. Car travel stayed about the same, at around thirty per cent.", "What this tells us is that the metro is taking people from buses, not from cars."],
    },
    teach: {
      prompt: "Teach it: how do you describe a chart in a talk?",
      model: "Name the chart once, such as This line graph shows, then give the big picture first with Overall. Add only two or three numbers that prove it, using rise and fall words like rose sharply, fell slightly or stayed the same, and from … to … for the start and end, by for the size of the change. Round numbers for listeners, such as nearly half or about a third, keep exact figures on the slide, and slow down for every number.",
    },
    exam: {
      sort: { question: "Up, down or the same?", columns: ["up", "down", "the same"], rows: [["rose steadily", 0], ["dropped sharply", 1], ["levelled off", 2], ["grew slightly", 0]], why: "Change words." },
      tap: { question: "Tap the wrong small word.", text: "Sales rose from 20% [by] 35% between May and July.", why: "*from 20% to 35%*." },
      fix: { question: "Round it for listeners and type it: *48% of students* (two words + of students)", answers: ["nearly half of students", "almost half of students", "Nearly half of students", "Almost half of students", "nearly half of the students", "almost half of the students"], why: "*nearly half*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "charts-numbers.p-first",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What should you say first about a chart?",
      "options": [
        {
          "text": "the colour of the bars",
          "feedback": "Not the point."
        },
        {
          "text": "every number in order",
          "feedback": "Too many."
        },
        {
          "text": "the smallest detail",
          "feedback": "Big picture first."
        },
        {
          "text": "the big picture: the overall trend",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "charts-numbers.p-pie",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which chart shows how a whole is divided?",
      "options": [
        {
          "text": "a timetable",
          "feedback": "No."
        },
        {
          "text": "a map",
          "feedback": "No."
        },
        {
          "text": "a pie chart",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a line graph",
          "feedback": "Change over time."
        }
      ]
    },
    {
      "id": "charts-numbers.p-line",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which chart is best for change over time?",
      "options": [
        {
          "text": "a pie chart",
          "feedback": "Parts of a whole."
        },
        {
          "text": "a list",
          "feedback": "No."
        },
        {
          "text": "a photo",
          "feedback": "No."
        },
        {
          "text": "a line graph",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "charts-numbers.p-half",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "52% said yes. How would you say it to listeners?",
      "options": [
        {
          "text": "just over half",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "nearly half",
          "feedback": "That's under 50%."
        },
        {
          "text": "most of all",
          "feedback": "Unclear."
        },
        {
          "text": "about a quarter",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "charts-numbers.p-points",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Interest rose from 6% to 8%. That's a rise of:",
      "options": [
        {
          "text": "2 percentage points",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "14 per cent",
          "feedback": "No."
        },
        {
          "text": "2 per cent",
          "feedback": "It's about 33% more; say percentage points."
        },
        {
          "text": "8 percentage points",
          "feedback": "From 6 to 8 is 2."
        }
      ]
    },
    {
      "id": "charts-numbers.p-flat",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which phrase means no change?",
      "options": [
        {
          "text": "remained stable",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "dropped slightly",
          "feedback": "Small fall."
        },
        {
          "text": "rose sharply",
          "feedback": "Big rise."
        },
        {
          "text": "reached a peak",
          "feedback": "The highest point."
        }
      ]
    },
    {
      "id": "charts-numbers.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the big-picture sentence.",
      "text": "[Overall, more people now shop online.] In 2020 it was 20%; in 2024, 45%.",
      "explanation": "The trend first.",
      "form": "tap"
    },
    {
      "id": "charts-numbers.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the change word.",
      "text": "Prices [rose] sharply in March.",
      "explanation": "*rose*.",
      "form": "tap"
    },
    {
      "id": "charts-numbers.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong small word.",
      "text": "Sales went up [at] 20% to 35%.",
      "explanation": "*from* 20% to 35%.",
      "form": "tap"
    },
    {
      "id": "charts-numbers.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the rounded number.",
      "text": "[About a third] of the class walks to school.",
      "explanation": "Rounded for listeners.",
      "form": "tap"
    },
    {
      "id": "charts-numbers.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the phrase that should be *percentage points*.",
      "text": "Unemployment fell from 9% to 7%, a drop of two [per cent].",
      "explanation": "From 9 to 7 = 2 percentage points.",
      "form": "tap"
    },
    {
      "id": "charts-numbers.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the detail that should come after the big picture.",
      "text": "[In 2021 it was 9%.] Overall, metro use has tripled.",
      "explanation": "Big picture first.",
      "form": "tap"
    },
    {
      "id": "charts-numbers.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Up, down or the same?",
      "columns": [
        "up",
        "down",
        "the same"
      ],
      "rows": [
        {
          "label": "went up",
          "answer": [
            0
          ]
        },
        {
          "label": "fell",
          "answer": [
            1
          ]
        },
        {
          "label": "stayed the same",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Change words.",
      "form": "table"
    },
    {
      "id": "charts-numbers.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which chart?",
      "columns": [
        "pie chart",
        "line graph",
        "bar chart"
      ],
      "rows": [
        {
          "label": "how a budget is divided",
          "answer": [
            0
          ]
        },
        {
          "label": "prices over ten years",
          "answer": [
            1
          ]
        },
        {
          "label": "marks of five classes side by side",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Chart types.",
      "form": "table"
    },
    {
      "id": "charts-numbers.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Rounded way to say it",
      "columns": [
        "nearly half",
        "about a third",
        "just over half"
      ],
      "rows": [
        {
          "label": "47%",
          "answer": [
            0
          ]
        },
        {
          "label": "33%",
          "answer": [
            1
          ]
        },
        {
          "label": "53%",
          "answer": [
            2
          ]
        },
        {
          "label": "32%",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Round for listeners.",
      "form": "table"
    },
    {
      "id": "charts-numbers.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the chart that shows parts of a whole: a ___ chart.",
      "fields": [
        {
          "answers": [
            "pie"
          ],
          "format": "text"
        }
      ],
      "explanation": "A pie chart.",
      "form": "fix"
    },
    {
      "id": "charts-numbers.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Overall, more people now take the metro."
      ],
      "explanation": "Big picture.",
      "form": "fix"
    },
    {
      "id": "charts-numbers.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *Sales increased from 10% by 25%.*",
      "fields": [
        {
          "answers": [
            "Sales increased from 10% to 25%."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*from … to …*",
      "form": "fix"
    },
    {
      "id": "charts-numbers.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Round it for listeners and type it: *24.8% of staff* (start with *about*)",
      "fields": [
        {
          "answers": [
            "about a quarter of staff",
            "About a quarter of staff",
            "about a quarter of the staff",
            "About a quarter of the staff",
            "about one in four staff",
            "About one in four staff"
          ],
          "format": "text"
        }
      ],
      "explanation": "*about a quarter*.",
      "form": "fix"
    },
    {
      "id": "charts-numbers.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Bus travel fell steadily over four years."
      ],
      "explanation": "A trend.",
      "form": "fix"
    },
    {
      "id": "charts-numbers.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Describe the change and type it: rent 2022 ₹8,000 → 2024 ₹12,000 (use *rose from … to …*)",
      "fields": [
        {
          "answers": [
            "Rent rose from ₹8,000 to ₹12,000.",
            "Rent rose from ₹8,000 in 2022 to ₹12,000 in 2024.",
            "The rent rose from ₹8,000 to ₹12,000.",
            "Rent rose sharply from ₹8,000 to ₹12,000.",
            "The rent rose from ₹8,000 in 2022 to ₹12,000 in 2024.",
            "Rent rose from 8,000 to 12,000 rupees."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*rose from … to …*",
      "form": "fix"
    },
    {
      "id": "charts-numbers.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why give the big picture before the numbers? [2]",
      "modelAnswer": "Listeners can't hold many numbers at once.\nThe trend tells them what the numbers prove.",
      "form": "short"
    },
    {
      "id": "charts-numbers.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What is the difference between from … to … and by …? [2]",
      "modelAnswer": "From and to give the start and the end figures.\nBy gives the size of the change.",
      "form": "short"
    },
    {
      "id": "charts-numbers.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why round numbers in a talk, and where should the exact figures go? [3]",
      "modelAnswer": "Exact figures like 32.7% are hard to hear and remember.\nRound them in your voice, such as about a third.\nKeep the exact figures on the slide.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

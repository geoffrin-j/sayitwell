import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 23 (Writing for real life). A short report: purpose, findings, recommendation.

export const shortReport: Topic = {
  id: "short-report",
  ...usageLesson("short-report", {
    title: "A short report: what we found and what to do",
    summary: "Writing a short report for a manager, a college or a residents' group: a title; the purpose in one sentence; how you found out (a survey, a visit, the figures); the findings, with numbers, under headings or in short paragraphs; the recommendation (what should be done); a neutral, factual tone (most people, about half, 32 out of 50), not personal feelings; and writing your own report from survey results.",
    workshop: "Read a short report, then write one from survey results.",
    notes: [
      {
        heading: "The shape of a short report",
        text: "1. **Title:** *Report on the staff canteen*\n2. **Purpose:** *This report looks at… and suggests…*\n3. **Method:** how you found out: *We asked 50 staff…* / *I visited three branches…*\n4. **Findings:** what you found, with numbers. Short headings help.\n5. **Recommendation(s):** what should be done, clearly.",
      },
      {
        heading: "Numbers in words",
        text: "Reports turn numbers into plain statements:\n- 41 out of 50 → **most staff (over 80%)**\n- 26 out of 50 → **just over half**\n- 12 out of 50 → **about a quarter**\n- 3 out of 50 → **very few**\nGive the number too, at least once: *Most staff (41 out of 50) said…*",
      },
      {
        heading: "Neutral, not personal",
        tone: "tip",
        text: "A report presents facts, then a recommendation based on them.\n- *I personally feel the canteen is horrible.* → **Over half the staff rated the food as poor.**\n- *Management must do something immediately!* → **We recommend a new menu from 1 July.**\nUseful: *It was found that…*, *The survey shows…*, *We recommend…*, *It would be helpful to…*",
      },
    ],
    sheet: {
      definitions: [
        { term: "purpose", meaning: "Why the report was written: one sentence." },
        { term: "findings", meaning: "What you found, with numbers." },
        { term: "recommendation", meaning: "What should be done." },
      ],
      points: ["Title, purpose, method, findings, recommendation.", "Numbers in words and figures.", "Neutral: facts, not feelings."],
      mistakes: ["no recommendation", "I personally feel…", "findings with no numbers"],
      tip: "Every recommendation should follow from a finding.",
    },
    read: {
      label: "Model report",
      title: "Report on the staff canteen",
      intro: "Read the report. Find the purpose, the method, the findings and the recommendations.",
      text: "Purpose\nThis report looks at what staff think of the office canteen and suggests changes.\n\nMethod\nIn the first week of June, we asked 60 staff to fill in a short survey, and 52 replied.\n\nFindings\nPrice: Most staff (44 out of 52) said the prices are fair.\nFood: Just over half (28) said the lunch menu is the same every day, and 15 would like more vegetarian options.\nWaiting time: Waiting is the biggest problem. Over two thirds (36) said they wait more than 15 minutes at lunchtime, because there is only one counter.\n\nRecommendations\nWe recommend opening a second counter between 12.30 and 1.30 pm, and changing the lunch menu each day of the week, with at least two vegetarian dishes. Prices should stay the same. We suggest repeating the survey in December.",
    },
    choose: [
      { name: "purpose", question: "What is the purpose of the report?", right: ["to find out what staff think of the canteen and suggest changes", "Yes."], wrong: [["to complain about the cook", "No: it's neutral."], ["to praise the canteen", "No."], ["to list prices", "No."]] },
      { name: "biggest", question: "What does the report say is the biggest problem?", right: ["waiting time", "Yes: 36 out of 52."], wrong: [["price", "Most think prices are fair."], ["vegetarian food", "Only 15 asked for more."], ["the survey", "No."]] },
      { name: "recommend", question: "Which recommendation follows from the findings?", right: ["Open a second counter at lunchtime.", "Yes: it answers the waiting problem."], wrong: [["Raise prices.", "Most think prices are fair."], ["Close the canteen.", "Not supported."], ["Fire the staff.", "Not supported."]] },
    ],
    write: {
      ideas: "report",
      task: "Write a short report (100–170 words) for your college principal on **the college library**. Survey of 80 students: 62 say it closes too early (5 pm); 20 say there aren't enough computers (only 4); 50 say the reading room is too noisy; 70 are happy with the staff. Include the purpose, the method, the findings (with numbers) and your recommendations.",
      target: [100, 170],
      frame: [
        { label: "Purpose", hint: "*This report looks at… and suggests…*" },
        { label: "Method", hint: "*We asked 80 students…*" },
        { label: "Findings", hint: "most / over half / a quarter, with the numbers" },
        { label: "Recommendations", hint: "*We recommend…* (each one from a finding)" },
      ],
      parts: [
        { label: "Purpose", pattern: /\b(?:this report|purpose|aim)\b/i, missing: "Start with the purpose: *This report looks at…*" },
        { label: "Numbers", pattern: /\b(?:62|50|70|20|80)\b/, missing: "No survey numbers found: give at least some (62 out of 80…)." },
        { label: "Recommendation", pattern: /\b(?:recommend|suggest|should)\b/i, missing: "No recommendation found: say what should be done (*We recommend…*)." },
      ],
      checklist: ["The purpose comes first.", "I said how the information was collected.", "Findings have numbers, in words and figures.", "Each recommendation follows from a finding.", "Neutral tone: no *I personally feel*."],
      model: ["Report on the college library", "Purpose\nThis report looks at what students think of the library and suggests improvements.", "Method\nIn March, we surveyed 80 students from all years.", "Findings\nStaff: Almost all students (70 out of 80) are happy with the library staff.\nOpening hours: Most students (62) said the library closes too early at 5 pm, mainly because many have classes until 4.\nNoise: Over half (50) find the reading room too noisy.\nComputers: A quarter (20) said four computers are not enough.", "Recommendations\nWe recommend keeping the library open until 7 pm, marking the reading room as a silent area, and adding at least four computers when the budget allows."],
    },
    teach: {
      prompt: "Teach it: how do you write a short report?",
      model: "Give it a title, then say the purpose in one sentence and how you found out, such as a survey of 80 students. Present the findings with numbers, both in words like most or just over half and in figures, under short headings. End with clear recommendations, each one following from a finding. Keep the tone neutral: facts and We recommend, not I personally feel.",
    },
    exam: {
      sort: { question: "Which part of a report?", columns: ["purpose", "findings", "recommendation"], rows: [["This report looks at parking at the office.", 0], ["Most staff (40 out of 55) park on the street.", 1], ["We recommend renting the empty plot next door.", 2], ["Just over half arrive after 9.30.", 1]], why: "Purpose, findings, recommendation." },
      tap: { question: "Tap the sentence that isn't neutral.", text: "Over half the residents use the park daily. [I personally feel the park is horrible.] We recommend more lights.", why: "Use facts: *Most residents rated the lighting as poor.*" },
      fix: { question: "Type the words: 26 out of 50 is just ___ half.", answers: ["over"], why: "*just over half*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "short-report.p-parts",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which order fits a short report?",
      "options": [
        {
          "text": "recommendations, jokes, purpose",
          "feedback": "No."
        },
        {
          "text": "findings only",
          "feedback": "Also purpose and recommendations."
        },
        {
          "text": "method, then nothing",
          "feedback": "No."
        },
        {
          "text": "purpose, method, findings, recommendations",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "short-report.p-purpose",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best first sentence?",
      "options": [
        {
          "text": "Parking is horrible.",
          "feedback": "Not neutral."
        },
        {
          "text": "I am writing because I am angry.",
          "feedback": "Not neutral."
        },
        {
          "text": "This report looks at staff parking and suggests changes.",
          "correct": true,
          "feedback": "Yes: the purpose."
        },
        {
          "text": "Many cars exist.",
          "feedback": "Too general."
        }
      ]
    },
    {
      "id": "short-report.p-most",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "41 out of 50 is:",
      "options": [
        {
          "text": "very few",
          "feedback": "Far more."
        },
        {
          "text": "most (over 80%)",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a quarter",
          "feedback": "More."
        },
        {
          "text": "about half",
          "feedback": "More."
        }
      ]
    },
    {
      "id": "short-report.p-quarter",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "13 out of 52 is about:",
      "options": [
        {
          "text": "most",
          "feedback": "Less."
        },
        {
          "text": "three quarters",
          "feedback": "Less."
        },
        {
          "text": "a quarter",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "half",
          "feedback": "Less."
        }
      ]
    },
    {
      "id": "short-report.p-neutral",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which sentence is neutral?",
      "options": [
        {
          "text": "Everyone hates the water.",
          "feedback": "Too strong."
        },
        {
          "text": "The water supply is a total disaster!",
          "feedback": "Emotional."
        },
        {
          "text": "Over half the residents rated the water supply as poor.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I personally feel the water is terrible.",
          "feedback": "Personal."
        }
      ]
    },
    {
      "id": "short-report.p-follow",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The survey says the bus is often late. Which recommendation follows?",
      "options": [
        {
          "text": "We recommend more holidays.",
          "feedback": "Not connected."
        },
        {
          "text": "We recommend a new canteen.",
          "feedback": "Not connected."
        },
        {
          "text": "We recommend asking the bus company for a new timetable.",
          "correct": true,
          "feedback": "Yes: it follows from the finding."
        },
        {
          "text": "We recommend nothing.",
          "feedback": "Give a recommendation."
        }
      ]
    },
    {
      "id": "short-report.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the purpose.",
      "text": "[This report looks at how staff travel to work.] We asked 40 staff.",
      "explanation": "The purpose.",
      "form": "tap"
    },
    {
      "id": "short-report.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the method.",
      "text": "This report looks at the gym. [We asked 30 members to fill in a survey.]",
      "explanation": "How you found out.",
      "form": "tap"
    },
    {
      "id": "short-report.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the recommendation.",
      "text": "Most users find the app slow. [We recommend updating it before June.]",
      "explanation": "What should be done.",
      "form": "tap"
    },
    {
      "id": "short-report.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the number in words.",
      "text": "[Just over half] the staff (27 out of 50) eat in the canteen.",
      "explanation": "Numbers in words.",
      "form": "tap"
    },
    {
      "id": "short-report.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the sentence that isn't neutral.",
      "text": "Most staff walk to work. [Honestly, the car park is a joke.] We recommend a bike stand.",
      "explanation": "Not neutral.",
      "form": "tap"
    },
    {
      "id": "short-report.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the recommendation that doesn't follow from the findings.",
      "text": "Findings: the toilets are often dirty. Recommendations: more cleaning shifts; [a new logo for the company].",
      "explanation": "Not connected.",
      "form": "tap"
    },
    {
      "id": "short-report.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which part of a report?",
      "columns": [
        "purpose",
        "findings"
      ],
      "rows": [
        {
          "label": "This report looks at the hostel food.",
          "answer": [
            0
          ]
        },
        {
          "label": "Most students (60 out of 75) eat breakfast there.",
          "answer": [
            1
          ]
        },
        {
          "label": "About a quarter skip lunch.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Purpose and findings.",
      "form": "table"
    },
    {
      "id": "short-report.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Neutral or personal?",
      "columns": [
        "neutral",
        "personal"
      ],
      "rows": [
        {
          "label": "The survey shows that…",
          "answer": [
            0
          ]
        },
        {
          "label": "I personally think…",
          "answer": [
            1
          ]
        },
        {
          "label": "It was found that…",
          "answer": [
            0
          ]
        },
        {
          "label": "In my honest feeling…",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Reports are neutral.",
      "form": "table"
    },
    {
      "id": "short-report.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Which number phrase?",
      "columns": [
        "most",
        "about half",
        "very few"
      ],
      "rows": [
        {
          "label": "45 out of 50",
          "answer": [
            0
          ]
        },
        {
          "label": "24 out of 50",
          "answer": [
            1
          ]
        },
        {
          "label": "2 out of 50",
          "answer": [
            2
          ]
        },
        {
          "label": "40 out of 48",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Numbers in words.",
      "form": "table"
    },
    {
      "id": "short-report.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word: what should be done = the ___.",
      "fields": [
        {
          "answers": [
            "recommendation"
          ],
          "format": "text"
        }
      ],
      "explanation": "The recommendation.",
      "form": "fix"
    },
    {
      "id": "short-report.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "This report looks at the staff canteen."
      ],
      "explanation": "The purpose.",
      "form": "fix"
    },
    {
      "id": "short-report.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it neutral and type it: *I personally feel the lift is horrible.* (start with *Most residents*)",
      "fields": [
        {
          "answers": [
            "Most residents said the lift is often broken.",
            "Most residents rated the lift as poor.",
            "Most residents are unhappy with the lift.",
            "Most residents said the lift is in poor condition.",
            "Most residents find the lift unreliable."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Facts, not feelings.",
      "form": "fix"
    },
    {
      "id": "short-report.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it a recommendation and type it: *Management must fix the lights immediately!* (start with *We recommend*)",
      "fields": [
        {
          "answers": [
            "We recommend fixing the lights.",
            "We recommend repairing the lights.",
            "We recommend fixing the lights soon.",
            "We recommend fixing the lights as soon as possible.",
            "We recommend repairing the lights as soon as possible.",
            "We recommend that the lights are fixed.",
            "We recommend that the lights be fixed."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*We recommend…*",
      "form": "fix"
    },
    {
      "id": "short-report.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "We recommend opening a second counter at lunch."
      ],
      "explanation": "A recommendation.",
      "form": "fix"
    },
    {
      "id": "short-report.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Write the finding with words and the number, and type it: 38 out of 50 staff use the bus. (start with *Most staff*)",
      "fields": [
        {
          "answers": [
            "Most staff (38 out of 50) use the bus.",
            "Most staff (38 out of 50) travel by bus.",
            "Most staff, 38 out of 50, use the bus."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Words and the number.",
      "form": "fix"
    },
    {
      "id": "short-report.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What are the main parts of a short report? [2]",
      "modelAnswer": "A title, the purpose and how you found out.\nThe findings with numbers, and recommendations.",
      "form": "short"
    },
    {
      "id": "short-report.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why give numbers in words and figures in a report? [2]",
      "modelAnswer": "Words like most or about half are quick to read.\nThe figures show the finding is exact and true.",
      "form": "short"
    },
    {
      "id": "short-report.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "How should each recommendation relate to the findings? Give an example. [3]",
      "modelAnswer": "Every recommendation should follow from a finding.\nIf most staff wait too long at lunch, that's the finding.\nThen recommend a second counter at lunchtime.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 39 (Formal: studying and finding work). Statements of purpose and scholarship essays.

export const statementPurpose: Topic = {
  id: "statement-purpose",
  ...usageLesson("statement-purpose", {
    title: "A statement of purpose or scholarship essay",
    summary: "Writing the personal statement that courses and scholarships ask for: an opening that shows a real moment or question that led you here (not Since childhood I have been passionate about…), what you've already done (projects, work, results) with specific details, why this course or scholarship and what you'll do with it, what you'll bring, and a clear ending; showing instead of claiming (I volunteered at the clinic every Saturday for a year rather than I am very hard-working), honesty, the word limit, and slips like long family histories, copied templates, and Hence I request you to kindly consider my candidature.",
    workshop: "Choose strong openings and specific lines, then write a short statement.",
    notes: [
      {
        heading: "Open with something real",
        text: "Readers see hundreds of *Since childhood, I have been passionate about…*. Start with a real moment or question:\n- **When our village health centre ran out of insulin for three weeks, I started asking why medicines don't reach rural pharmacies. That question is why I'm applying for this public health course.**",
      },
      {
        heading: "Show, don't claim",
        text: "- ✗ *I am very hard-working and passionate.*\n- ✓ **For a year, I volunteered at the clinic every Saturday, keeping the stock register and talking to patients about their medicines.**\nSpecific details (what, how long, how many, what changed) do the persuading for you.",
      },
      {
        heading: "Why this course, and what next",
        text: "- **Why this course**: name what it offers that you need: *the module on supply chains, the field placement*.\n- **What you'll do with it**: *I plan to work with district health offices to…*\n- **What you'll bring**: your experience, your perspective, your languages.",
      },
      {
        heading: "Honest, short, clear",
        text: "- Keep to the **word limit**.\n- **Be honest**: never exaggerate results or copy someone else's statement.\n- End clearly, without begging: **This course would give me the skills to turn that question into practical change.**\n- Ask someone to read it and say what they remember.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Since childhood I have been passionate about…*\n- A long family history\n- Claims with no examples: *I am sincere and dedicated*\n- A template copied from the internet\n- *Hence I request you to kindly consider my candidature* → **I'd be glad of the chance to…** or simply end with your plan",
      },
    ],
    sheet: {
      definitions: [
        { term: "statement of purpose", meaning: "A personal essay explaining why you're applying and what you'll do." },
        { term: "show, don't claim", meaning: "Give examples instead of describing yourself with adjectives." },
      ],
      points: ["Open with a real moment or question.", "Show with specific examples.", "Why this course, what next, what you'll bring; honest and within the limit."],
      mistakes: ["Since childhood…", "claims with no examples", "kindly consider my candidature"],
      tip: "Would a reader remember one specific thing about you?",
    },
    choose: [
      { name: "open", question: "Best opening for a statement of purpose?", right: ["When our village health centre ran out of insulin for three weeks, I started asking why.", "Yes: a real moment."], wrong: [["Since childhood, I have been passionate about health.", "Overused."], ["My father's name is…", "Not relevant."], ["I am writing this statement of purpose.", "Says nothing."]] },
      { name: "show", question: "Which line shows rather than claims?", right: ["For a year, I volunteered at the clinic every Saturday, keeping the stock register.", "Yes."], wrong: [["I am very hard-working.", "A claim."], ["I am sincere and dedicated.", "A claim."], ["I am the best candidate.", "A claim."]] },
      { name: "end", question: "Best ending?", right: ["This course would give me the skills to turn that question into practical change.", "Yes."], wrong: [["Hence I request you to kindly consider my candidature.", "Old-fashioned."], ["Please select me, I beg you.", "Begging."], ["That's all about me.", "Flat."]] },
    ],
    write: {
      task: "Write a short statement of purpose (120–180 words) for a course or scholarship you'd like (real or imagined). Open with a real moment or question, show what you've done with specific details, say why this course and what you'll do afterwards, and end clearly.",
      target: [120, 180],
      frame: [
        { label: "Opening", hint: "a real moment or question" },
        { label: "What you've done", hint: "specific: what, how long, how many" },
        { label: "Why this course", hint: "name what it offers" },
        { label: "What next + ending", hint: "*I plan to… This course would…*" },
      ],
      parts: [
        { label: "A specific detail", pattern: /\d/, missing: "Add a specific detail with a number: how long, how many." },
        { label: "Why this course", pattern: /\b(?:this course|this programme|this program|this scholarship|the course)\b/i, missing: "Say why this course or scholarship." },
        { label: "No overused opening", pattern: /^(?![\s\S]*\bsince childhood\b)/i, missing: "Avoid *Since childhood…*: open with a real moment." },
      ],
      checklist: ["A real opening, not *Since childhood*.", "Specific things I've done.", "Why this course.", "What I'll do afterwards.", "Honest, within the limit, a clear ending."],
      model: ["When our village health centre ran out of insulin for three weeks in 2023, I started asking why medicines so often fail to reach rural pharmacies. That question is why I'm applying for the MSc in Public Health.", "For the past year, I have volunteered at the centre every Saturday, keeping the stock register and phoning suppliers when supplies ran low. I reduced the number of out-of-stock days from twelve a month to four.", "This course's module on health supply chains and its field placement with a district health office are exactly what I need to understand the problem properly.", "Afterwards, I plan to work with district health offices in Kerala to design simple stock systems for rural clinics.", "This course would give me the skills to turn that question into practical change."],
    },
    teach: {
      prompt: "Teach it: how do you write a good statement of purpose?",
      model: "Open with a real moment or question that led you here, not Since childhood I have been passionate. Show what you've done with specific details, like how long, how many and what changed, instead of claiming to be hard-working. Say why this particular course or scholarship, what you'll do with it, and what you'll bring. Keep to the word limit, be honest, never copy a template, and end clearly instead of Kindly consider my candidature.",
    },
    exam: {
      sort: { question: "Show or claim?", columns: ["show", "claim"], rows: [["I kept the clinic's stock register every Saturday for a year.", 0], ["I am very dedicated.", 1], ["I cut out-of-stock days from twelve to four.", 0], ["I am the best candidate.", 1]], why: "Show, don't claim." },
      tap: { question: "Tap the overused opening.", text: "[Since childhood, I have been passionate about engineering.] I built my first radio at twelve.", why: "Start with the radio." },
      fix: { question: "Make it a real ending and type it: *Hence I request you to kindly consider my candidature.* (start *This course would*)", answers: ["This course would give me the skills I need.", "This course would give me the skills to make that change.", "This course would help me reach that goal."], why: "End with purpose." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "statement-purpose.p-open",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best opening?",
      "options": [
        {
          "text": "I am writing a statement.",
          "feedback": "Says nothing."
        },
        {
          "text": "Since childhood, I have been passionate…",
          "feedback": "Overused."
        },
        {
          "text": "When our health centre ran out of insulin, I started asking why.",
          "correct": true,
          "feedback": "Yes: a real moment."
        },
        {
          "text": "My name is Anu.",
          "feedback": "Not an opening."
        }
      ]
    },
    {
      "id": "statement-purpose.p-show",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which line shows rather than claims?",
      "options": [
        {
          "text": "I am very hard-working.",
          "feedback": "Claim."
        },
        {
          "text": "I am the best.",
          "feedback": "Claim."
        },
        {
          "text": "I kept the clinic's stock register every Saturday for a year.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I am dedicated.",
          "feedback": "Claim."
        }
      ]
    },
    {
      "id": "statement-purpose.p-why",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What should *why this course* mention?",
      "options": [
        {
          "text": "nothing",
          "feedback": "Say why."
        },
        {
          "text": "what the course offers that you need",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "that your friend applied",
          "feedback": "No."
        },
        {
          "text": "that it's famous",
          "feedback": "Not enough."
        }
      ]
    },
    {
      "id": "statement-purpose.p-honest",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is a rule for a statement of purpose?",
      "options": [
        {
          "text": "be honest and keep to the word limit",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "write as much as possible",
          "feedback": "Keep to the limit."
        },
        {
          "text": "exaggerate your results",
          "feedback": "Never."
        },
        {
          "text": "copy a good template",
          "feedback": "Never."
        }
      ]
    },
    {
      "id": "statement-purpose.p-end",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Best ending?",
      "options": [
        {
          "text": "Hence kindly consider my candidature.",
          "feedback": "Old-fashioned."
        },
        {
          "text": "Please select me.",
          "feedback": "Begging."
        },
        {
          "text": "This course would give me the skills to turn that question into change.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "That's all.",
          "feedback": "Flat."
        }
      ]
    },
    {
      "id": "statement-purpose.p-detail",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which detail is strongest?",
      "options": [
        {
          "text": "I worked very hard.",
          "feedback": "Claim."
        },
        {
          "text": "I did many things.",
          "feedback": "Vague."
        },
        {
          "text": "I helped a lot.",
          "feedback": "Vague."
        },
        {
          "text": "I cut out-of-stock days from twelve a month to four.",
          "correct": true,
          "feedback": "Yes: a number."
        }
      ]
    },
    {
      "id": "statement-purpose.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the overused opening.",
      "text": "[Since childhood, I have been passionate about medicine.] I volunteered at a clinic.",
      "explanation": "Start with the clinic.",
      "form": "tap"
    },
    {
      "id": "statement-purpose.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the claim.",
      "text": "I volunteered every Saturday. [I am very sincere.]",
      "explanation": "Show it.",
      "form": "tap"
    },
    {
      "id": "statement-purpose.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the specific detail.",
      "text": "I [reduced out-of-stock days from twelve to four].",
      "explanation": "Specific.",
      "form": "tap"
    },
    {
      "id": "statement-purpose.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the old-fashioned ending.",
      "text": "[Hence I request you to kindly consider my candidature.]",
      "explanation": "End with purpose.",
      "form": "tap"
    },
    {
      "id": "statement-purpose.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the reason for this course.",
      "text": "I chose this course for [its module on health supply chains].",
      "explanation": "Why this course.",
      "form": "tap"
    },
    {
      "id": "statement-purpose.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the plan after the course.",
      "text": "[Afterwards, I plan to work with district health offices.]",
      "explanation": "What next.",
      "form": "tap"
    },
    {
      "id": "statement-purpose.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Show or claim?",
      "columns": [
        "show",
        "claim"
      ],
      "rows": [
        {
          "label": "I volunteered every Saturday for a year.",
          "answer": [
            0
          ]
        },
        {
          "label": "I am hard-working.",
          "answer": [
            1
          ]
        },
        {
          "label": "I trained three new volunteers.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Show.",
      "form": "table"
    },
    {
      "id": "statement-purpose.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which part?",
      "columns": [
        "opening",
        "experience",
        "why this course"
      ],
      "rows": [
        {
          "label": "When our clinic ran out of insulin…",
          "answer": [
            0
          ]
        },
        {
          "label": "I kept the stock register for a year.",
          "answer": [
            1
          ]
        },
        {
          "label": "The supply-chain module is exactly what I need.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Parts.",
      "form": "table"
    },
    {
      "id": "statement-purpose.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "a real opening moment",
          "answer": [
            0
          ]
        },
        {
          "label": "a copied template",
          "answer": [
            1
          ]
        },
        {
          "label": "keeping to the word limit",
          "answer": [
            0
          ]
        },
        {
          "label": "exaggerated results",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Honest and specific.",
      "form": "table"
    },
    {
      "id": "statement-purpose.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word: say it with examples, don't ___ it. (show, don't …)",
      "fields": [
        {
          "answers": [
            "claim"
          ],
          "format": "text"
        }
      ],
      "explanation": "*show, don't claim*.",
      "form": "fix"
    },
    {
      "id": "statement-purpose.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I volunteered at the clinic every Saturday."
      ],
      "explanation": "Show.",
      "form": "fix"
    },
    {
      "id": "statement-purpose.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it show and type it: *I am very hard-working.* (start *For a year, I*)",
      "fields": [
        {
          "answers": [
            "For a year, I volunteered at the clinic every Saturday.",
            "For a year, I kept the clinic's stock register every Saturday.",
            "For a year, I worked at the clinic every Saturday."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Show.",
      "form": "fix"
    },
    {
      "id": "statement-purpose.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it a real ending and type it: *Hence kindly consider my candidature.* (start *This course would*)",
      "fields": [
        {
          "answers": [
            "This course would give me the skills I need.",
            "This course would help me reach that goal.",
            "This course would give me the skills to make that change."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Purpose.",
      "form": "fix"
    },
    {
      "id": "statement-purpose.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Afterwards, I plan to work in rural health."
      ],
      "explanation": "What next.",
      "form": "fix"
    },
    {
      "id": "statement-purpose.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Add a number and type it: *I reduced shortages a lot.* (from twelve days to four)",
      "fields": [
        {
          "answers": [
            "I reduced shortages from twelve days a month to four.",
            "I reduced out-of-stock days from twelve to four.",
            "I reduced shortages from twelve days to four."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Specific.",
      "form": "fix"
    },
    {
      "id": "statement-purpose.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why avoid Since childhood I have been passionate…? [2]",
      "modelAnswer": "Readers see it in hundreds of statements.\nA real moment is more memorable.",
      "form": "short"
    },
    {
      "id": "statement-purpose.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What does show, don't claim mean? Give an example. [2]",
      "modelAnswer": "Give examples instead of describing yourself.\nI kept the clinic's stock register every Saturday for a year.",
      "form": "short"
    },
    {
      "id": "statement-purpose.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What should a statement of purpose include? [3]",
      "modelAnswer": "A real opening, and specific things you've done.\nWhy this course, and what you'll do afterwards.\nHonesty, the word limit, and a clear ending.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

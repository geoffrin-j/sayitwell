import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// General English, notes then a workshop (docs/english.md). Common phrase mistakes, including forms that are normal in some
// varieties of English (e.g. Indian English) but are marked wrong in exams and international writing.

export const phraseMistakes: Topic = {
  id: "phrase-mistakes",
  ...usageLesson("phrase-mistakes", {
    title: "Common phrase mistakes",
    summary: "Fixing everyday phrases that go wrong: could of / would of, on the other hand, by accident, regardless; and expressions that are normal in some varieties of English but are marked wrong in exams and international writing (prepone, out of station, do the needful, according to me).",
    notes: [
      {
        heading: "Sound-based mistakes",
        text: "- *could of, would of, should of* → **could have, would have, should have** (the short form *could've* sounds like *of*)\n- *in the other hand* → **on the other hand** (*on the one hand… on the other hand*)\n- *on accident* → **by accident**\n- *irregardless* → **regardless**\n- *for all intensive purposes* → **for all intents and purposes**",
      },
      {
        heading: "Varieties of English, and exams",
        text: "English is used differently around the world, and some expressions are normal in one variety but sound wrong elsewhere. In exams and international writing, use the standard form:\n- *prepone the meeting* → **bring the meeting forward**\n- *I am out of station* → **I'm out of town / away**\n- *Please do the needful* → **Please do what is necessary** (or say exactly what you need)\n- *According to me,* → **In my opinion,** / **I think** (*according to* is for other people's views: *according to the report*)\n- *Myself Priya* → **My name is Priya** / **I'm Priya**\n- *What is your good name?* → **What's your name?**\n- *I passed out of school in 2020* (graduated) → **I finished school / graduated in 2020** (*pass out* means faint)",
      },
      {
        heading: "Formal or informal?",
        tone: "example",
        text: "Email to a teacher: *Respected Sir, kindly do the needful and revert back.*\n→ **Dear Mr Shah, could you please send me the form? I look forward to your reply.**\nIt's clearer, says exactly what you need, and is standard everywhere.",
      },
      { heading: "Memory trick", tone: "tip", text: "- If you can say *have* instead of *of*, write **have**.\n- **according to** is for someone else's view, never your own." },
      { heading: "Common mistakes", tone: "mistake", text: "- *could of* → **could have**\n- *in the other hand* → **on the other hand**\n- *according to me* → **in my opinion**\n- *prepone* → **bring forward**\n- *out of station* → **out of town**" },
    ],
    sheet: {
      definitions: [
        { term: "Standard forms", meaning: "could have, on the other hand, by accident, in my opinion, bring forward, out of town." },
      ],
      points: ["Some expressions are normal in one variety but marked wrong in exams: use standard forms there.", "according to = someone else's view."],
      mistakes: ["could of", "in the other hand", "according to me", "prepone", "do the needful"],
      tip: "In exams and international emails, choose the form understood everywhere.",
    },
    choose: [
      { name: "have", question: "You ___ told me you were coming!", right: ["could have", "Yes."], wrong: [["could of", "It's *could have* (could've)."], ["could had", "*could have*."], ["could off", "Wrong."]] },
      { name: "opinion", question: "Which is best in an exam essay?", right: ["In my opinion, school uniforms are useful.", "Yes."], wrong: [["According to me, school uniforms are useful.", "*according to* is for other people's views."], ["As per me, school uniforms are useful.", "Not standard."], ["To my opinion, school uniforms are useful.", "*In my opinion*."]] },
    ],
    message: {
      prompt: "Here's an email to a teacher. Tap every sentence with a **phrase** mistake. There are 4.",
      segments: [
        ok("Dear Ms Mensah,", "Correct.", true),
        err(1, "I am out of station until Monday.", "Mistake: standard form: **I am away** (or *out of town*) until Monday."),
        err(2, "Could we prepone our meeting to Tuesday?", "Mistake: standard form: **bring our meeting forward**."),
        err(3, "I would of finished the essay, but I was ill.", "Mistake: **would have** finished.", true),
        err(4, "According to me, the new deadline is fair.", "Mistake: your own view: **In my opinion** / **I think**."),
        ok("Thank you for your help. I look forward to hearing from you.", "Correct."),
      ],
      ideas: ["out of station → away / out of town", "prepone → bring forward", "would of → would have", "According to me → In my opinion"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *I broke the vase on accident.*", answers: ["I broke the vase by accident."], why: "*by accident*." },
      { name: "fix2", question: "Correct the sentence and type it: *In the other hand, it is expensive.*", answers: ["On the other hand, it is expensive.", "On the other hand, it's expensive."], why: "*On the other hand*." },
    ],
    teach: {
      prompt: "Teach it: what are some common phrase mistakes, and what should you use in exams?",
      model: "Some mistakes come from sound: could of, would of and should of should be could have, would have and should have; in the other hand should be on the other hand, and on accident should be by accident. Some expressions are normal in one variety of English but are marked wrong in exams and international writing, such as prepone, out of station, do the needful and according to me; use bring forward, out of town or away, say exactly what you need, and in my opinion.",
    },
    exam: {
      sort: { question: "Standard or not?", columns: ["Standard", "Not standard"], rows: [["We should have left earlier.", 0], ["Myself Arjun, from Class 10.", 1], ["I graduated in 2022.", 0], ["Please do the needful.", 1]], why: "Use forms understood everywhere." },
      tap: { question: "Tap the wrong word.", text: "She must [of] forgotten.", why: "*must have forgotten*." },
      fix: { question: "Correct the sentence and type it: *According to me, the film was boring.*", answers: ["In my opinion, the film was boring.", "I think the film was boring.", "I thought the film was boring."], why: "Your own view: *In my opinion*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "phrase-mistakes.p-have",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "You should ___ told me.",
      "options": [
        {
          "text": "have",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "had",
          "feedback": "Wrong."
        },
        {
          "text": "of",
          "feedback": "*should have* (should've)."
        },
        {
          "text": "off",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "phrase-mistakes.p-hand",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "___, it's cheaper.",
      "options": [
        {
          "text": "From the other hand",
          "feedback": "Wrong."
        },
        {
          "text": "At the other hand",
          "feedback": "Wrong."
        },
        {
          "text": "On the other hand",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "In the other hand",
          "feedback": "*On the other hand*."
        }
      ]
    },
    {
      "id": "phrase-mistakes.p-opinion",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Best in an exam essay:",
      "options": [
        {
          "text": "To my opinion, homework helps.",
          "feedback": "*In my opinion*."
        },
        {
          "text": "As per me, homework helps.",
          "feedback": "Not standard."
        },
        {
          "text": "In my opinion, homework helps.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "According to me, homework helps.",
          "feedback": "*according to* is for others' views."
        }
      ]
    },
    {
      "id": "phrase-mistakes.p-accident",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "I deleted the file ___.",
      "options": [
        {
          "text": "on accident",
          "feedback": "*by accident*."
        },
        {
          "text": "by accident",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "with accident",
          "feedback": "Wrong."
        },
        {
          "text": "in accident",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "phrase-mistakes.p-forward",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Best in an international email:",
      "options": [
        {
          "text": "Can we prepone the meeting to Monday?",
          "feedback": "Not understood everywhere."
        },
        {
          "text": "Can we pre-pone the meeting?",
          "feedback": "Not standard."
        },
        {
          "text": "Can we put forward back the meeting?",
          "feedback": "Confused."
        },
        {
          "text": "Can we bring the meeting forward to Monday?",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "phrase-mistakes.p-name",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Best way to introduce yourself:",
      "options": [
        {
          "text": "Hello, my good name is Arjun.",
          "feedback": "Not standard."
        },
        {
          "text": "Hello, I'm Arjun.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Hello, myself Arjun.",
          "feedback": "Not standard."
        },
        {
          "text": "Hello, me Arjun.",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "phrase-mistakes.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "I would [of] come, but I was busy.",
      "explanation": "*would have*.",
      "form": "tap"
    },
    {
      "id": "phrase-mistakes.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "[In] the other hand, it's very far.",
      "explanation": "*On*.",
      "form": "tap"
    },
    {
      "id": "phrase-mistakes.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "I broke it [on] accident.",
      "explanation": "*by accident*.",
      "form": "tap"
    },
    {
      "id": "phrase-mistakes.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "[According] to me, the plan is good.",
      "explanation": "*In my opinion*.",
      "form": "tap"
    },
    {
      "id": "phrase-mistakes.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong words.",
      "text": "Sorry, I'm [out of station] this week.",
      "explanation": "*away* / *out of town*.",
      "form": "tap"
    },
    {
      "id": "phrase-mistakes.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "Let's [prepone] the exam to Monday.",
      "explanation": "*bring forward*.",
      "form": "tap"
    },
    {
      "id": "phrase-mistakes.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Standard or not?",
      "columns": [
        "Standard",
        "Not standard"
      ],
      "rows": [
        {
          "label": "could have",
          "answer": [
            0
          ]
        },
        {
          "label": "could of",
          "answer": [
            1
          ]
        },
        {
          "label": "by accident",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Sound-based mistakes.",
      "form": "table"
    },
    {
      "id": "phrase-mistakes.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Standard or not?",
      "columns": [
        "Standard",
        "Not standard"
      ],
      "rows": [
        {
          "label": "on the other hand",
          "answer": [
            0
          ]
        },
        {
          "label": "according to me",
          "answer": [
            1
          ]
        },
        {
          "label": "in my opinion",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Your own view: in my opinion.",
      "form": "table"
    },
    {
      "id": "phrase-mistakes.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Standard or not (international)?",
      "columns": [
        "Standard",
        "Not standard"
      ],
      "rows": [
        {
          "label": "I graduated in 2022.",
          "answer": [
            0
          ]
        },
        {
          "label": "Please do the needful.",
          "answer": [
            1
          ]
        },
        {
          "label": "I'm out of town.",
          "answer": [
            0
          ]
        },
        {
          "label": "Let's prepone it.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Use forms understood everywhere.",
      "form": "table"
    },
    {
      "id": "phrase-mistakes.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *You could of asked me.*",
      "fields": [
        {
          "answers": [
            "You could have asked me."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*could have*.",
      "form": "fix"
    },
    {
      "id": "phrase-mistakes.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *In the other hand, it's free.*",
      "fields": [
        {
          "answers": [
            "On the other hand, it's free."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*On*.",
      "form": "fix"
    },
    {
      "id": "phrase-mistakes.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *According to me, it was a great match.*",
      "fields": [
        {
          "answers": [
            "In my opinion, it was a great match."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*In my opinion*.",
      "form": "fix"
    },
    {
      "id": "phrase-mistakes.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *I spilt it on accident.*",
      "fields": [
        {
          "answers": [
            "I spilt it by accident."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*by accident*.",
      "form": "fix"
    },
    {
      "id": "phrase-mistakes.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *Can we prepone the meeting? I'm out of station next week.*",
      "fields": [
        {
          "answers": [
            "Can we bring the meeting forward? I'm away next week."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*bring forward*; *away*.",
      "form": "fix"
    },
    {
      "id": "phrase-mistakes.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *She must of left; irregardless, we'll start.*",
      "fields": [
        {
          "answers": [
            "She must have left; regardless, we'll start."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*must have*; *regardless*.",
      "form": "fix"
    },
    {
      "id": "phrase-mistakes.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why do people write *could of*, and what is correct? [2]",
      "modelAnswer": "Could've, short for could have, sounds like could of.\nThe correct form is could have.",
      "form": "short"
    },
    {
      "id": "phrase-mistakes.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is *According to me* not used for your own opinion? [2]",
      "modelAnswer": "According to reports what someone else says, e.g. according to the report.\nFor your own view, use in my opinion or I think.",
      "form": "short"
    },
    {
      "id": "phrase-mistakes.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain why *prepone* and *do the needful* should be avoided in exams and international emails, and give alternatives. [3]",
      "modelAnswer": "They are normal in some varieties of English but not understood everywhere.\nExams and international writing expect standard forms.\nUse bring forward, and say exactly what you need instead of do the needful.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 39 (Formal: studying and finding work). Oral exams and vivas.

export const oralExams: Topic = {
  id: "oral-exams",
  ...usageLesson("oral-exams", {
    title: "Oral exams and viva questions",
    summary: "Answering examiners in a viva, an oral exam, a practical or a project defence: listening to the whole question, checking it if needed (Do you mean…?), buying a moment to think (That's a good question. Let me think for a second), answering directly first and then explaining (Yes, mainly because…), giving an example from your own work, admitting honestly when you don't know and showing how you'd find out (I'm not sure, but I'd check…), handling a challenge calmly (That's a fair point. In my project, I chose… because…), and slips like memorised speeches, Myself…, long silences, and arguing with the examiner.",
    workshop: "Choose strong answer starts, then answer two examiner questions with the coach.",
    notes: [
      {
        heading: "Listen to the whole question, then check",
        text: "Don't start answering after the first few words. If it's unclear:\n- **Sorry, do you mean the method or the results?**\n- **Could you repeat the last part of the question, please?**",
      },
      {
        heading: "Buy a moment, then answer directly",
        text: "- **That's a good question. Let me think for a second.**\n- Then the **direct answer first**, then the reason: **Yes, mainly because the sample was small.**\n- Then an **example** from your own work: **For example, in my survey, only 30 people replied.**",
      },
      {
        heading: "When you don't know",
        text: "Examiners respect honesty more than guessing:\n- **I'm not sure, but I think it might be…**\n- **I haven't looked at that yet, but I'd start by checking…**\nNever invent a fact or a reference.",
      },
      {
        heading: "When the examiner challenges you",
        text: "A challenge is often a test of how you think, not an attack:\n- **That's a fair point. I chose this method because…, but I agree it has a limit: …**\n- **If I did it again, I would…**\nStay calm; don't argue or repeat yourself louder.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- A memorised speech that doesn't answer the question\n- *Myself Anu, my project is…* → **My project looks at…**\n- A long silence → **Let me think for a second.**\n- Guessing or inventing facts\n- Arguing: *No, you're wrong.* → **That's a fair point. I chose… because…**",
      },
    ],
    sheet: {
      definitions: [
        { term: "viva", meaning: "An oral exam, often about your project or thesis." },
        { term: "examiner", meaning: "The person who asks the questions and gives marks." },
      ],
      points: ["Listen fully; check if unclear.", "Buy a moment; answer directly, then reason and example.", "Admit what you don't know; handle challenges calmly."],
      mistakes: ["memorised speeches", "long silences", "arguing"],
      tip: "Direct answer first, then the reason.",
    },
    choose: [
      { name: "think", question: "You need a moment to think. Best line?", right: ["That's a good question. Let me think for a second.", "Yes."], wrong: [["(a long silence)", "Say something."], ["Ummmmmm…", "Better to buy time in words."], ["I don't know anything.", "Give it a moment."]] },
      { name: "direct", question: "*Was your sample large enough?* Best start?", right: ["Not really, mainly because only 30 people replied.", "Yes: direct, then the reason."], wrong: [["Well, sampling is an important concept in research…", "Answer first."], ["Myself Anu, my project…", "No."], ["Yes, definitely, it was perfect.", "Be honest."]] },
      { name: "challenge", question: "The examiner says your method was weak. Best reply?", right: ["That's a fair point. I chose it because of time, but if I did it again, I'd add interviews.", "Yes: calm and honest."], wrong: [["No, you're wrong.", "Arguing."], ["(silence)", "Respond."], ["Everyone uses this method.", "Defensive."]] },
    ],
    talk: {
      task: "You're in a viva for your final-year project on **how students in your college travel** (invent the details). Listen to each question, then answer directly, give a reason and an example, and handle the challenge calmly.",
      seconds: [40, 90],
      ask: [
        "Examiner: Tell us briefly what your project found.",
        "Examiner: Your survey had only 40 replies. Isn't that too few?",
      ],
      cues: [
        { label: "Direct answer", hint: "*The main finding was that…*" },
        { label: "An example", hint: "*For example, …*" },
        { label: "The challenge", hint: "*That's a fair point. …, but…*" },
        { label: "Next time", hint: "*If I did it again, I would…*" },
      ],
      parts: [
        { label: "A finding", pattern: /\b(?:main finding|found that|showed that)\b/i, missing: "Answer directly: *The main finding was that…*" },
        { label: "Calm with the challenge", pattern: /\b(?:fair point|good point|I agree)\b/i, missing: "Respond calmly: *That's a fair point…*" },
        { label: "Next time", pattern: /\bif I did it again\b|\bnext time\b/i, missing: "Say what you'd do differently: *If I did it again, I would…*" },
      ],
      checklist: ["I answered each question directly.", "A reason and an example.", "I handled the challenge calmly.", "No memorised speech."],
      model: ["The main finding was that most students take the bus, but nearly half arrive late at least once a week, mainly because the first bus leaves too late.", "For example, 26 of the 40 students who replied said they had missed the first class at least twice last month.", "That's a fair point. Forty replies is a small sample, because I only had two weeks for the survey.", "If I did it again, I would survey every department and add a few short interviews."],
    },
    teach: {
      prompt: "Teach it: how do you answer well in a viva or oral exam?",
      model: "Listen to the whole question and check it if it's unclear. If you need a moment, say That's a good question, let me think for a second. Answer directly first, then give the reason and an example from your own work. If you don't know, say so honestly and say how you'd find out; never invent facts. If the examiner challenges you, stay calm: That's a fair point; I chose this because…, and if I did it again, I would…",
    },
    exam: {
      sort: { question: "Good viva habit or not?", columns: ["good", "not good"], rows: [["checking an unclear question", 0], ["a memorised speech", 1], ["admitting what you don't know", 0], ["arguing with the examiner", 1]], why: "Clear and honest." },
      tap: { question: "Tap the line to replace with an honest answer.", text: "What's the latest research on this? — [It was proven in 2019 by a famous study.] (You're not sure.)", why: "*I'm not sure, but I'd check…*" },
      fix: { question: "Type the word for an oral exam about your project.", answers: ["viva"], why: "*viva*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "oral-exams.p-listen",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In a viva, when should you start answering?",
      "options": [
        {
          "text": "after hearing the whole question",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "never",
          "feedback": "Answer."
        },
        {
          "text": "before they finish",
          "feedback": "No."
        },
        {
          "text": "after the first three words",
          "feedback": "Too soon."
        }
      ]
    },
    {
      "id": "oral-exams.p-time",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "You need a moment. Best line?",
      "options": [
        {
          "text": "That's a good question. Let me think for a second.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Ummm…",
          "feedback": "Use words."
        },
        {
          "text": "(a long silence)",
          "feedback": "Say something."
        },
        {
          "text": "Skip it.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "oral-exams.p-direct",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "How should you answer?",
      "options": [
        {
          "text": "directly first, then the reason and an example",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "with a memorised speech",
          "feedback": "No."
        },
        {
          "text": "with one word only",
          "feedback": "Add a reason."
        },
        {
          "text": "with a long introduction",
          "feedback": "Answer first."
        }
      ]
    },
    {
      "id": "oral-exams.p-unknown",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "You don't know an answer. Best move?",
      "options": [
        {
          "text": "stay silent",
          "feedback": "Say something honest."
        },
        {
          "text": "change the subject",
          "feedback": "No."
        },
        {
          "text": "I'm not sure, but I'd start by checking…",
          "correct": true,
          "feedback": "Yes: honest."
        },
        {
          "text": "invent a fact",
          "feedback": "Never."
        }
      ]
    },
    {
      "id": "oral-exams.p-challenge",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The examiner challenges your method. Best reply?",
      "options": [
        {
          "text": "No, you're wrong.",
          "feedback": "Arguing."
        },
        {
          "text": "(silence)",
          "feedback": "Respond."
        },
        {
          "text": "That's a fair point. I chose it because…, but if I did it again, I'd…",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Everyone does it this way.",
          "feedback": "Defensive."
        }
      ]
    },
    {
      "id": "oral-exams.p-check",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The question is unclear. Say:",
      "options": [
        {
          "text": "What?",
          "feedback": "Rude."
        },
        {
          "text": "guess",
          "feedback": "Check."
        },
        {
          "text": "Next question.",
          "feedback": "No."
        },
        {
          "text": "Sorry, do you mean the method or the results?",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "oral-exams.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the line that buys time well.",
      "text": "[That's a good question. Let me think for a second.]",
      "explanation": "Buying time.",
      "form": "tap"
    },
    {
      "id": "oral-exams.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the direct answer.",
      "text": "Was the sample big enough? — [Not really,] mainly because only 30 replied.",
      "explanation": "Direct first.",
      "form": "tap"
    },
    {
      "id": "oral-exams.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the honest answer.",
      "text": "[I'm not sure, but I'd check the latest reports.]",
      "explanation": "Honest.",
      "form": "tap"
    },
    {
      "id": "oral-exams.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the argument.",
      "text": "Your method was weak. — [No, you're wrong.]",
      "explanation": "*That's a fair point…*",
      "form": "tap"
    },
    {
      "id": "oral-exams.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the example.",
      "text": "Students arrive late. [For example, 26 of 40 missed the first class twice.]",
      "explanation": "Example.",
      "form": "tap"
    },
    {
      "id": "oral-exams.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the improvement.",
      "text": "That's fair. [If I did it again, I'd add interviews.]",
      "explanation": "Next time.",
      "form": "tap"
    },
    {
      "id": "oral-exams.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Good viva habit or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "checking an unclear question",
          "answer": [
            0
          ]
        },
        {
          "label": "a memorised speech",
          "answer": [
            1
          ]
        },
        {
          "label": "an example from your work",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "oral-exams.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which part of a good answer?",
      "columns": [
        "direct answer",
        "reason",
        "example"
      ],
      "rows": [
        {
          "label": "Not really.",
          "answer": [
            0
          ]
        },
        {
          "label": "Mainly because the sample was small.",
          "answer": [
            1
          ]
        },
        {
          "label": "For example, only 30 replied.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Parts.",
      "form": "table"
    },
    {
      "id": "oral-exams.p-sort-d",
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
          "label": "admitting what you don't know",
          "answer": [
            0
          ]
        },
        {
          "label": "inventing a reference",
          "answer": [
            1
          ]
        },
        {
          "label": "staying calm when challenged",
          "answer": [
            0
          ]
        },
        {
          "label": "arguing with the examiner",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Honest and calm.",
      "form": "table"
    },
    {
      "id": "oral-exams.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for an oral exam about your project.",
      "fields": [
        {
          "answers": [
            "viva"
          ],
          "format": "text"
        }
      ],
      "explanation": "*viva*.",
      "form": "fix"
    },
    {
      "id": "oral-exams.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Let me think about that for a second."
      ],
      "explanation": "Buying time.",
      "form": "fix"
    },
    {
      "id": "oral-exams.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Buy time and type it: (start *That's a good question*)",
      "fields": [
        {
          "answers": [
            "That's a good question. Let me think for a second.",
            "That's a good question. Let me think.",
            "That's a good question."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Buying time.",
      "form": "fix"
    },
    {
      "id": "oral-exams.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Respond calmly and type it: *No, you're wrong.* (start *That's a fair point*)",
      "fields": [
        {
          "answers": [
            "That's a fair point.",
            "That's a fair point. I chose it because of time."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Calm.",
      "form": "fix"
    },
    {
      "id": "oral-exams.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "If I did it again, I would add interviews."
      ],
      "explanation": "Next time.",
      "form": "fix"
    },
    {
      "id": "oral-exams.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Be honest and type it: (you don't know; start *I'm not sure, but*)",
      "fields": [
        {
          "answers": [
            "I'm not sure, but I'd check the latest research.",
            "I'm not sure, but I think it might be the sample.",
            "I'm not sure, but I'd start by checking."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Honest.",
      "form": "fix"
    },
    {
      "id": "oral-exams.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What can you say if you need a moment to think in a viva? [2]",
      "modelAnswer": "That's a good question.\nLet me think for a second.",
      "form": "short"
    },
    {
      "id": "oral-exams.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How should you structure an answer in an oral exam? [2]",
      "modelAnswer": "Answer directly first.\nThen give a reason and an example from your work.",
      "form": "short"
    },
    {
      "id": "oral-exams.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "How should you handle a challenge from an examiner? [3]",
      "modelAnswer": "Stay calm and say it's a fair point.\nExplain why you made your choice.\nSay what you'd do differently next time.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

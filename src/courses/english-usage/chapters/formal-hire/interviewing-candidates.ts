import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 35 (Formal: leading people). Interviewing candidates.

export const interviewingCandidates: Topic = {
  id: "interviewing-candidates",
  ...usageLesson("interviewing-candidates", {
    title: "Interviewing candidates: the other side of the table",
    summary: "Running a fair, useful job interview: putting the candidate at ease (Thanks for coming. Did you find us easily?), explaining the plan, asking open and behavioural questions (Tell me about a time when you had to deal with an angry customer. What did you do? What was the result?), following up (What exactly did you say? What would you do differently?), avoiding questions about age, marriage, children, religion or caste, letting them ask questions, and closing with clear next steps (We'll let you know by Friday), with slips like Tell me about yourself (and nothing else), yes/no questions only, and Are you planning to get married soon?",
    workshop: "Choose fair, useful questions, then run the start of an interview with the coach.",
    notes: [
      {
        heading: "Start well",
        text: "- **Thanks for coming in. Did you find us easily?**\n- **Here's the plan: I'll tell you a little about the role, then ask some questions, and then you can ask yours. It'll take about 40 minutes.**\nA nervous candidate can't show what they're good at.",
      },
      {
        heading: "Behavioural questions",
        text: "Past behaviour is the best guide to future behaviour. Ask for a real example:\n- **Tell me about a time when you had to deal with an angry customer.**\n- **Describe a time you made a mistake at work. What happened next?**\nListen for: **the situation, what they did, and the result.**",
      },
      {
        heading: "Follow up",
        text: "The first answer is often general. Dig deeper:\n- **What exactly did you say to the customer?**\n- **What was the result?**\n- **What would you do differently now?**\nOpen questions (*how, what, tell me about*) beat yes/no questions.",
      },
      {
        heading: "Questions not to ask",
        tone: "mistake",
        text: "Ask only about the **job**. Don't ask about **age, marriage plans, children, pregnancy, religion, caste or family background**: they're unfair, and in many countries illegal.\n- ✗ *Are you planning to get married soon?*\n- ✓ **This role needs some evening shifts. Would that work for you?** (about the job, asked of everyone)",
      },
      {
        heading: "Close clearly",
        text: "- **What questions do you have for us?**\n- **Thank you. We're seeing two more people this week, and we'll let you know by Friday.**\nThen do it, even if the answer is no.",
      },
    ],
    sheet: {
      definitions: [
        { term: "behavioural question", meaning: "A question asking for a real past example: *Tell me about a time when…*" },
        { term: "candidate", meaning: "A person applying for a job." },
      ],
      points: ["Put them at ease; explain the plan.", "Behavioural questions, then follow-ups.", "Only job-related questions; close with next steps and keep the promise."],
      mistakes: ["only yes/no questions", "questions about marriage or religion", "no next steps"],
      tip: "*Tell me about a time when…*",
    },
    choose: [
      { name: "behavioural", question: "Which is a behavioural question?", right: ["Tell me about a time when you had to deal with an angry customer.", "Yes."], wrong: [["Are you good with customers?", "Yes/no: they'll say yes."], ["Do you like people?", "Yes/no."], ["What's your star sign?", "Irrelevant."]] },
      { name: "unfair", question: "Which question should you NOT ask?", right: ["Are you planning to get married soon?", "Yes: personal and unfair."], wrong: [["This role needs some evening shifts. Would that work for you?", "About the job: fine."], ["Tell me about a project you're proud of.", "Fine."], ["What questions do you have for us?", "Fine."]] },
      { name: "follow", question: "The candidate says *I handled it well.* Best follow-up?", right: ["What exactly did you say, and what was the result?", "Yes: dig deeper."], wrong: [["Great, next question.", "Too quick."], ["Really? I don't believe you.", "Hostile."], ["Are you sure?", "Not helpful."]] },
    ],
    talk: {
      task: "Start an interview with **Divya**, a candidate for a **customer service** role. Welcome her, explain the plan, then ask **one behavioural question** and **one follow-up**.",
      seconds: [30, 75],
      cues: [
        { label: "Welcome", hint: "*Thanks for coming in…*" },
        { label: "The plan", hint: "*Here's the plan: …about 40 minutes.*" },
        { label: "Behavioural question", hint: "*Tell me about a time when…*" },
        { label: "Follow-up", hint: "*What exactly did you…? What was the result?*" },
      ],
      parts: [
        { label: "A welcome", pattern: /\b(?:thanks for coming|thank you for coming|welcome)\b/i, missing: "Welcome her: *Thanks for coming in.*" },
        { label: "The plan", pattern: /\b(?:here's the plan|first,|then you can|about \d+ minutes|about forty minutes)\b/i, missing: "Explain the plan." },
        { label: "A behavioural question", pattern: /\btell me about a time\b|\bdescribe a time\b/i, missing: "Ask a behavioural question: *Tell me about a time when…*" },
      ],
      checklist: ["A warm welcome.", "The plan and the time.", "One behavioural question.", "One follow-up.", "Nothing personal or unfair."],
      model: ["Good morning, Divya. Thanks for coming in. Did you find us easily?", "Here's the plan: I'll tell you a little about the role, then ask some questions, and then you can ask yours. It'll take about forty minutes.", "Let's start. Tell me about a time when you had to deal with an angry customer.", "And what exactly did you say to her, and what was the result?"],
    },
    teach: {
      prompt: "Teach it: how do you interview a job candidate well?",
      model: "Put the candidate at ease and explain the plan and the time. Ask behavioural questions, like Tell me about a time when you had to deal with an angry customer, and listen for the situation, what they did and the result. Follow up with What exactly did you say? and What would you do differently? Ask only about the job, never about age, marriage, children, religion or caste. Let them ask questions, and close with clear next steps that you keep.",
    },
    exam: {
      sort: { question: "Fine to ask, or not?", columns: ["fine", "not fine"], rows: [["Tell me about a project you're proud of.", 0], ["How old are you?", 1], ["This role needs evening shifts. Would that work?", 0], ["What's your religion?", 1]], why: "Only about the job." },
      tap: { question: "Tap the yes/no question to replace.", text: "[Are you good at teamwork?] I'd like to hear an example.", why: "*Tell me about a time you worked in a team.*" },
      fix: { question: "Type the word for a person applying for a job.", answers: ["candidate", "applicant"], why: "*candidate*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "interviewing-candidates.p-ease",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why put a candidate at ease?",
      "options": [
        {
          "text": "To waste time.",
          "feedback": "No."
        },
        {
          "text": "A nervous candidate can't show what they're good at.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's a trick.",
          "feedback": "No."
        },
        {
          "text": "It doesn't matter.",
          "feedback": "It does."
        }
      ]
    },
    {
      "id": "interviewing-candidates.p-behaviour",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is a behavioural question?",
      "options": [
        {
          "text": "What's your favourite colour?",
          "feedback": "Irrelevant."
        },
        {
          "text": "Do you like deadlines?",
          "feedback": "Yes/no."
        },
        {
          "text": "Tell me about a time when you missed a deadline.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Are you hard-working?",
          "feedback": "Yes/no."
        }
      ]
    },
    {
      "id": "interviewing-candidates.p-listen",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In an answer to a behavioural question, listen for:",
      "options": [
        {
          "text": "their clothes",
          "feedback": "No."
        },
        {
          "text": "the situation, what they did, and the result",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "their accent",
          "feedback": "Not relevant."
        },
        {
          "text": "big words",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "interviewing-candidates.p-unfair",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which question should you NOT ask?",
      "options": [
        {
          "text": "Would evening shifts work for you?",
          "feedback": "Job-related: fine."
        },
        {
          "text": "Tell me about a project you're proud of.",
          "feedback": "Fine."
        },
        {
          "text": "What questions do you have?",
          "feedback": "Fine."
        },
        {
          "text": "How old are you?",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "interviewing-candidates.p-follow",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Best follow-up to *I handled it well*?",
      "options": [
        {
          "text": "Great, next.",
          "feedback": "Too quick."
        },
        {
          "text": "I don't believe you.",
          "feedback": "Hostile."
        },
        {
          "text": "What exactly did you do, and what was the result?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Are you sure?",
          "feedback": "Not useful."
        }
      ]
    },
    {
      "id": "interviewing-candidates.p-close",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Best close?",
      "options": [
        {
          "text": "Don't call us.",
          "feedback": "Rude."
        },
        {
          "text": "We're seeing two more people, and we'll let you know by Friday.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "We'll call you sometime.",
          "feedback": "Vague."
        },
        {
          "text": "Bye.",
          "feedback": "No next steps."
        }
      ]
    },
    {
      "id": "interviewing-candidates.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the welcome.",
      "text": "[Thanks for coming in. Did you find us easily?]",
      "explanation": "At ease.",
      "form": "tap"
    },
    {
      "id": "interviewing-candidates.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the unfair question.",
      "text": "You have good experience. [Are you planning to get married soon?]",
      "explanation": "Never ask.",
      "form": "tap"
    },
    {
      "id": "interviewing-candidates.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the behavioural question.",
      "text": "[Tell me about a time when you had to calm an angry customer.]",
      "explanation": "Behavioural.",
      "form": "tap"
    },
    {
      "id": "interviewing-candidates.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the yes/no question.",
      "text": "[Are you good at teamwork?] Tell me more.",
      "explanation": "Ask for an example.",
      "form": "tap"
    },
    {
      "id": "interviewing-candidates.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the follow-up.",
      "text": "I solved it. — [What exactly did you say to her?]",
      "explanation": "Follow-up.",
      "form": "tap"
    },
    {
      "id": "interviewing-candidates.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the job-related question asked of everyone.",
      "text": "[This role needs some weekend shifts. Would that work for you?]",
      "explanation": "Fair.",
      "form": "tap"
    },
    {
      "id": "interviewing-candidates.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Fine to ask or not?",
      "columns": [
        "fine",
        "not fine"
      ],
      "rows": [
        {
          "label": "Tell me about a project you're proud of.",
          "answer": [
            0
          ]
        },
        {
          "label": "What's your religion?",
          "answer": [
            1
          ]
        },
        {
          "label": "What questions do you have?",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Fair.",
      "form": "table"
    },
    {
      "id": "interviewing-candidates.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Open or yes/no?",
      "columns": [
        "open",
        "yes/no"
      ],
      "rows": [
        {
          "label": "Tell me about a time…",
          "answer": [
            0
          ]
        },
        {
          "label": "Are you organised?",
          "answer": [
            1
          ]
        },
        {
          "label": "How did you handle it?",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Open questions.",
      "form": "table"
    },
    {
      "id": "interviewing-candidates.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Fine to ask or not?",
      "columns": [
        "fine",
        "not fine"
      ],
      "rows": [
        {
          "label": "Would evening shifts work for you?",
          "answer": [
            0
          ]
        },
        {
          "label": "Do you have children?",
          "answer": [
            1
          ]
        },
        {
          "label": "What would you do differently now?",
          "answer": [
            0
          ]
        },
        {
          "label": "Which caste are you?",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Only about the job.",
      "form": "table"
    },
    {
      "id": "interviewing-candidates.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for a person applying for a job.",
      "fields": [
        {
          "answers": [
            "candidate",
            "applicant"
          ],
          "format": "text"
        }
      ],
      "explanation": "*candidate*.",
      "form": "fix"
    },
    {
      "id": "interviewing-candidates.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Thanks for coming in today."
      ],
      "explanation": "Welcome.",
      "form": "fix"
    },
    {
      "id": "interviewing-candidates.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it behavioural and type it: *Are you good with customers?* (start *Tell me about a time*)",
      "fields": [
        {
          "answers": [
            "Tell me about a time when you helped a difficult customer.",
            "Tell me about a time when you dealt with an angry customer.",
            "Tell me about a time you helped a customer."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Behavioural.",
      "form": "fix"
    },
    {
      "id": "interviewing-candidates.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Follow up and type it: (start *What exactly did you*)",
      "fields": [
        {
          "answers": [
            "What exactly did you do?",
            "What exactly did you say?",
            "What exactly did you do, and what was the result?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Follow-up.",
      "form": "fix"
    },
    {
      "id": "interviewing-candidates.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Tell me about a time when you missed a deadline."
      ],
      "explanation": "Behavioural.",
      "form": "fix"
    },
    {
      "id": "interviewing-candidates.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Close clearly and type it: (you'll tell them by Friday; start *We'll let you know*)",
      "fields": [
        {
          "answers": [
            "We'll let you know by Friday.",
            "We'll let you know by Friday. Thank you for coming.",
            "We'll let you know our decision by Friday."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Next steps.",
      "form": "fix"
    },
    {
      "id": "interviewing-candidates.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How do you put a candidate at ease? [2]",
      "modelAnswer": "Welcome them warmly and ask a friendly question.\nExplain the plan and how long it will take.",
      "form": "short"
    },
    {
      "id": "interviewing-candidates.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What is a behavioural question? Give an example. [2]",
      "modelAnswer": "A question asking for a real past example.\nTell me about a time when you dealt with an angry customer.",
      "form": "short"
    },
    {
      "id": "interviewing-candidates.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Which questions should you never ask in an interview, and why? [3]",
      "modelAnswer": "Questions about age, marriage, children, religion or caste.\nThey aren't about the job and are unfair.\nIn many countries they are illegal.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

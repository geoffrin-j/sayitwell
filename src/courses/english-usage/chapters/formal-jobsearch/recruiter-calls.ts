import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 39 (Formal: studying and finding work). A call from a recruiter or HR.

export const recruiterCalls: Topic = {
  id: "recruiter-calls",
  ...usageLesson("recruiter-calls", {
    title: "A call from a recruiter or HR",
    summary: "The short screening call that often comes before an interview: answering professionally when you don't know the number (Hello, this is Anu speaking), asking for a moment if you're somewhere noisy (Could I call you back in ten minutes?), answering the usual questions briefly (current role, notice period, expected salary, why you're looking), asking good questions (What are the next steps? Who would I be working with?), noting names, dates and times, confirming by email, and slips like Who is this?, My expected is 40k, I can join tomorrow itself, and agreeing to an interview time you didn't hear clearly.",
    workshop: "Listen to a recruiter's call, then choose clear answers and questions.",
    notes: [
      {
        heading: "Answer, or ask for a moment",
        text: "- **Hello, this is Anu speaking.**\n- In a noisy place: **Thanks for calling. I'm on a bus right now. Could I call you back in ten minutes?**\n- Note the **name, company and role** at once.",
      },
      {
        heading: "The usual questions, briefly",
        text: "- **Current role**: *I'm a staff nurse in the cardiac ward at City Hospital.*\n- **Why are you looking?** Positive: *I'd like more experience in critical care.* (not complaints about your boss)\n- **Notice period**: *My notice period is one month.*\n- **Expected salary**: *I'm looking for around ₹45,000 a month, but I'm open to discussing it.*",
      },
      {
        heading: "Ask good questions",
        text: "- **Could you tell me a little more about the role?**\n- **Who would I be working with?**\n- **What are the next steps?**\n- **When would the interview be, and will it be online or in person?**",
      },
      {
        heading: "Note, repeat, confirm",
        text: "- Repeat key details: **So that's an online interview on Thursday the 14th at 3 pm, with Ms Rao. Is that right?**\n- **Could you send me the details by email, please?**\n- Thank them: **Thank you for calling. I look forward to it.**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Who is this?* → **Hello, this is Anu speaking.**\n- *My expected is 40k* → **I'm looking for around ₹40,000 a month.**\n- *I can join tomorrow itself* (when you have a notice period) → **My notice period is one month.**\n- Complaining about your current employer\n- Agreeing to a time you didn't hear clearly",
      },
    ],
    sheet: {
      definitions: [
        { term: "recruiter", meaning: "A person who finds candidates for jobs." },
        { term: "notice period", meaning: "How long you must stay in your job after resigning." },
        { term: "screening call", meaning: "A short first call before a full interview." },
      ],
      points: ["Answer professionally, or ask to call back.", "Brief answers: role, why, notice period, salary.", "Ask about next steps; repeat details; ask for an email."],
      mistakes: ["Who is this?", "My expected is 40k", "complaining about your boss"],
      tip: "*So that's Thursday at 3 pm, online. Is that right?*",
    },
    listen: {
      title: "A screening call",
      intro: "Play the call. Note the role, the interview time and the format.",
      rate: 0.95,
      lines: [
        "Recruiter: Hello, is that Anu Thomas? This is Kavya from CareFirst Hospitals, about the critical care nurse role.",
        "Anu: Yes, this is Anu speaking. Thanks for calling.",
        "Recruiter: Could you tell me your notice period and your expected salary?",
        "Anu: My notice period is one month, and I'm looking for around forty-five thousand a month, but I'm open to discussing it.",
        "Recruiter: That's fine. We'd like to invite you to an online interview on Thursday the fourteenth at three pm, with Ms Rao.",
        "Anu: So that's an online interview on Thursday the fourteenth at three pm, with Ms Rao. Is that right?",
        "Recruiter: Exactly. I'll send you the link by email today.",
      ],
    },
    choose: [
      { name: "when", question: "When is the interview?", right: ["Thursday the 14th at 3 pm, online", "Yes."], wrong: [["Thursday the 4th at 3 pm", "The 14th."], ["Friday at 3 pm, in person", "No."], ["today", "No."]] },
      { name: "salary", question: "How did Anu answer about salary?", right: ["around ₹45,000 a month, open to discussing it", "Yes: clear and flexible."], wrong: [["My expected is 45k.", "She said it more clearly."], ["She refused to answer.", "No."], ["She said anything is fine.", "No."]] },
      { name: "why", question: "Best answer to *Why are you looking for a new job?*", right: ["I'd like more experience in critical care.", "Yes: positive."], wrong: [["My boss is terrible.", "Never complain."], ["I hate my hospital.", "Negative."], ["No reason.", "Give one."]] },
    ],
    fixes: [
      { name: "expected", question: "Make it clear and type it: *My expected is 40k.* (start *I'm looking for*)", answers: ["I'm looking for around ₹40,000 a month.", "I'm looking for around 40,000 rupees a month.", "I'm looking for about ₹40,000 a month."], why: "Clear." },
      { name: "confirm", question: "Confirm the details and type it: (Thursday the 14th, 3 pm, online; start *So that's*)", answers: ["So that's Thursday the 14th at 3 pm, online?", "So that's an online interview on Thursday the 14th at 3 pm?", "So that's Thursday the 14th at 3 pm, online. Is that right?"], why: "Repeat key details." },
    ],
    teach: {
      prompt: "Teach it: how do you handle a call from a recruiter?",
      model: "Answer professionally, Hello, this is Anu speaking, or ask to call back if you're somewhere noisy, and note the name, company and role. Answer the usual questions briefly: your current role, a positive reason for looking, your notice period, and expected salary as a clear monthly figure with some flexibility. Ask about the role and the next steps. Repeat the interview details back, ask for them by email, and thank them. Never complain about your current employer.",
    },
    exam: {
      sort: { question: "Good answer or not?", columns: ["good", "not good"], rows: [["My notice period is one month.", 0], ["I can join tomorrow itself. (You can't.)", 1], ["I'd like more experience in critical care.", 0], ["My boss is useless.", 1]], why: "Brief, positive, true." },
      tap: { question: "Tap the unprofessional answer.", text: "Hello? [Who is this?]", why: "*Hello, this is Anu speaking.*" },
      fix: { question: "Type the missing word: how long you must stay after resigning. *notice ___*", answers: ["period"], why: "*notice period*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "recruiter-calls.p-answer",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best way to answer an unknown number?",
      "options": [
        {
          "text": "Tell me.",
          "feedback": "Rough."
        },
        {
          "text": "Yes?",
          "feedback": "Abrupt."
        },
        {
          "text": "Hello, this is Anu speaking.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Who is this?",
          "feedback": "Rough."
        }
      ]
    },
    {
      "id": "recruiter-calls.p-noisy",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "You're on a noisy bus. Best line?",
      "options": [
        {
          "text": "Thanks for calling. Could I call you back in ten minutes?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "shout over the noise",
          "feedback": "Call back."
        },
        {
          "text": "hang up",
          "feedback": "No."
        },
        {
          "text": "pretend to hear",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "recruiter-calls.p-salary",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Best way to give expected salary?",
      "options": [
        {
          "text": "Anything is fine.",
          "feedback": "Too vague."
        },
        {
          "text": "around ₹45,000 a month, but I'm open to discussing it",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "My expected is 45k.",
          "feedback": "Unclear."
        },
        {
          "text": "I won't say.",
          "feedback": "Not helpful."
        }
      ]
    },
    {
      "id": "recruiter-calls.p-why",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*Why are you looking?* Best answer?",
      "options": [
        {
          "text": "I'd like more experience in critical care.",
          "correct": true,
          "feedback": "Yes: positive."
        },
        {
          "text": "I hate my job.",
          "feedback": "Negative."
        },
        {
          "text": "My boss is terrible.",
          "feedback": "Never complain."
        },
        {
          "text": "No reason.",
          "feedback": "Give one."
        }
      ]
    },
    {
      "id": "recruiter-calls.p-confirm",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "After hearing the interview time, you should:",
      "options": [
        {
          "text": "just say OK",
          "feedback": "Repeat it."
        },
        {
          "text": "hang up quickly",
          "feedback": "Confirm."
        },
        {
          "text": "repeat it back and ask for it by email",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "guess later",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "recruiter-calls.p-notice",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Notice period means:",
      "options": [
        {
          "text": "your salary",
          "feedback": "No."
        },
        {
          "text": "your holiday",
          "feedback": "No."
        },
        {
          "text": "a warning letter",
          "feedback": "No."
        },
        {
          "text": "how long you must stay after resigning",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "recruiter-calls.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the rough answer.",
      "text": "Hello? [Who is this?]",
      "explanation": "*Hello, this is Anu speaking.*",
      "form": "tap"
    },
    {
      "id": "recruiter-calls.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the clear salary answer.",
      "text": "[I'm looking for around ₹45,000 a month.]",
      "explanation": "Clear.",
      "form": "tap"
    },
    {
      "id": "recruiter-calls.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the complaint to avoid.",
      "text": "Why are you leaving? — [My manager is useless.]",
      "explanation": "Positive reason.",
      "form": "tap"
    },
    {
      "id": "recruiter-calls.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the confirmation.",
      "text": "[So that's Thursday the 14th at 3 pm, online?]",
      "explanation": "Repeat back.",
      "form": "tap"
    },
    {
      "id": "recruiter-calls.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the untrue promise.",
      "text": "My notice period is one month, but [I can join tomorrow itself].",
      "explanation": "Be truthful.",
      "form": "tap"
    },
    {
      "id": "recruiter-calls.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the good question.",
      "text": "[What are the next steps?]",
      "explanation": "Next steps.",
      "form": "tap"
    },
    {
      "id": "recruiter-calls.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Good answer or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "Hello, this is Anu speaking.",
          "answer": [
            0
          ]
        },
        {
          "label": "Who is this?",
          "answer": [
            1
          ]
        },
        {
          "label": "My notice period is one month.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Professional.",
      "form": "table"
    },
    {
      "id": "recruiter-calls.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which question does it answer?",
      "columns": [
        "current role",
        "notice period",
        "expected salary"
      ],
      "rows": [
        {
          "label": "I'm a staff nurse at City Hospital.",
          "answer": [
            0
          ]
        },
        {
          "label": "One month.",
          "answer": [
            1
          ]
        },
        {
          "label": "Around ₹45,000 a month.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Questions.",
      "form": "table"
    },
    {
      "id": "recruiter-calls.p-sort-d",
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
          "label": "asking for details by email",
          "answer": [
            0
          ]
        },
        {
          "label": "agreeing to a time you didn't hear",
          "answer": [
            1
          ]
        },
        {
          "label": "a positive reason for leaving",
          "answer": [
            0
          ]
        },
        {
          "label": "complaining about your boss",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "recruiter-calls.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the missing word: *notice ___*.",
      "fields": [
        {
          "answers": [
            "period"
          ],
          "format": "text"
        }
      ],
      "explanation": "*period*.",
      "form": "fix"
    },
    {
      "id": "recruiter-calls.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Hello, this is Anu speaking."
      ],
      "explanation": "Answering.",
      "form": "fix"
    },
    {
      "id": "recruiter-calls.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it clear and type it: *My expected is 40k.* (start *I'm looking for*)",
      "fields": [
        {
          "answers": [
            "I'm looking for around ₹40,000 a month.",
            "I'm looking for around 40,000 rupees a month.",
            "I'm looking for about ₹40,000 a month."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Clear.",
      "form": "fix"
    },
    {
      "id": "recruiter-calls.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Answer professionally and type it: *Who is this?* (start *Hello, this is*)",
      "fields": [
        {
          "answers": [
            "Hello, this is Anu speaking.",
            "Hello, this is Anu."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Professional.",
      "form": "fix"
    },
    {
      "id": "recruiter-calls.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "What are the next steps?"
      ],
      "explanation": "A question.",
      "form": "fix"
    },
    {
      "id": "recruiter-calls.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Ask for the details by email and type it: (start *Could you send*)",
      "fields": [
        {
          "answers": [
            "Could you send me the details by email, please?",
            "Could you send me the details by email?",
            "Could you send the details by email, please?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "In writing.",
      "form": "fix"
    },
    {
      "id": "recruiter-calls.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How should you answer a call from an unknown number? [2]",
      "modelAnswer": "Hello, this is Anu speaking.\nOr ask to call back if it's noisy.",
      "form": "short"
    },
    {
      "id": "recruiter-calls.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How should you answer a question about expected salary? [2]",
      "modelAnswer": "Give a clear monthly figure.\nSay you're open to discussing it.",
      "form": "short"
    },
    {
      "id": "recruiter-calls.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What should you do before a recruiter's call ends? [3]",
      "modelAnswer": "Ask about the next steps.\nRepeat the interview date, time and format.\nAsk for the details by email, and thank them.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well at work (docs/english.md): job interviews.

export const interviews: Topic = {
  id: "interviews",
  ...usageLesson("interviews", {
    title: "Job interviews: tell me about yourself",
    summary: "Answering common interview questions in clear English: a short 'tell me about yourself' (present, past, future), strengths with an example, a weakness you're working on, why you want the job, and questions to ask at the end, avoiding answers that just list your CV or start with Myself….",
    notes: [
      {
        heading: "Tell me about yourself",
        text: "Keep it to about a minute: **present → past → future**.\n1. **Present**: *I'm a customer support executive at Zenith Telecom.*\n2. **Past**: *Over three years, I've handled about 50 calls a day and trained four new team members.*\n3. **Future**: *Now I'm looking for a team-lead role where I can use those skills.*\nDon't start with *Myself Arjun*, and don't list your marks or family details.",
      },
      {
        heading: "Strengths and weaknesses",
        text: "- **Strength + example**: *I'm good at staying calm under pressure. For example, during a system outage I handled the angry calls and kept the team updated.*\n- **Weakness + what you're doing about it**: *I used to find public speaking hard, so I joined a speaking club and now present at our monthly meetings.* (not *I'm a perfectionist* or *I have no weaknesses*)",
      },
      {
        heading: "Why this job?",
        text: "Link **them** to **you**: *I've read about your expansion into rural markets, and my experience with Hindi- and Marathi-speaking customers would help there.*\nAt the end, **ask a question**: *What would success look like in the first six months?* · *What are the next steps?*",
      },
      {
        heading: "Before and after",
        tone: "example",
        text: "*Myself Rahul. I have done B.Com from Pune University with 68%. My father is a businessman and I have one sister.*\n→ **I'm Rahul, and I'm an accounts assistant at Kiran Traders. For two years I've managed invoices and supplier payments, and I cut payment delays by half. Now I'd like to move into a larger finance team, which is why this role interests me.**",
      },
      { heading: "Common mistakes", tone: "mistake", text: "- *Myself…* → **I'm…**\n- Reciting your CV or family details\n- Strengths with no example\n- *I have no weaknesses*\n- No questions at the end" },
    ],
    sheet: {
      definitions: [{ term: "Tell me about yourself", meaning: "About one minute: present role → past achievements → what you want next." }],
      points: ["Strength + a real example.", "Weakness + what you're doing about it.", "Ask a question at the end."],
      mistakes: ["Myself…", "reciting the CV", "no example", "no weaknesses", "no questions"],
      tip: "Every claim needs an example.",
    },
    choose: [
      { name: "start", question: "Which is the best opening to *Tell me about yourself*?", right: ["I'm a sales executive with three years' experience in retail.", "Yes. Present role first."], wrong: [["Myself Neha, from Indore.", "*Myself* isn't standard; start with your role."], ["I was born in 1998 in Indore.", "Too far back."], ["My father is an engineer.", "Not relevant."]] },
      { name: "weakness", question: "Which weakness answer is strongest?", right: ["I used to rush my reports, so now I always check them the next morning.", "Yes. Honest, with a fix."], wrong: [["I have no weaknesses.", "Not believable."], ["I'm a perfectionist.", "Overused and vague."], ["I'm always late.", "Honest, but no fix, and it hurts you."]] },
    ],
    speak: {
      prompt: "Listen to each line, then say it as if you were in an interview: clear, calm and not too fast.",
      lines: ["I'm a customer support executive with three years' experience.", "For example, I trained four new team members last year.", "I used to find public speaking hard, so I joined a speaking club.", "What would success look like in the first six months?", "Thank you for your time. I look forward to hearing from you."],
    },
    message: {
      prompt: "A candidate's answers. Tap every sentence that should be improved. There are 4.",
      segments: [
        err(1, "Myself Kiran, I am from Nagpur.", "Better: **I'm Kiran, a graphic designer…** (start with your role).", true),
        ok("I've designed packaging for three food brands.", "Good: a specific achievement."),
        err(2, "My strength is that I am very hard-working.", "Add an example: **…For example, I delivered a full rebrand in two weeks when a colleague left.**"),
        err(3, "I don't have any weaknesses.", "Better: a real weakness and what you're doing about it."),
        ok("I'd love to work on your new product range.", "Good: links you to the job.", true),
        err(4, "No, I don't have any questions.", "Better: **Yes: what are the next steps in the process?**"),
      ],
      ideas: ["Myself Kiran → I'm Kiran, a…", "hard-working (no example) → add one", "no weaknesses → a real one + fix", "no questions → ask one"],
    },
    talk: {
      task: "A short mock interview. Listen to each question and answer, in about **a minute** in total: tell me about yourself (present, past, future), and why you want this job.",
      seconds: [30, 75],
      ask: [
        "Interviewer: Good morning. Please have a seat. So, tell me about yourself.",
        "Interviewer: And why do you want to work with us?",
      ],
      cues: [
        { label: "Now", hint: "*I'm a… / I currently work as…*" },
        { label: "Before", hint: "*Before that, I…*" },
        { label: "Next", hint: "*Now I'd like to…*" },
        { label: "Why this job", hint: "*I'd like to work here because…*" },
      ],
      parts: [
        { label: "Present", pattern: /\b(?:I'm|I am|I currently|I work)\b/i, missing: "Start with what you do now." },
        { label: "Why this job", pattern: /\bbecause\b/i, missing: "Say why you want the job: *because…*" },
      ],
      checklist: ["Present, past, future: not a list of my CV.", "No *Myself…*", "A real reason for wanting this job.", "Calm and clear."],
      model: ["Good morning. I'm a commerce graduate, and I currently work as an accounts assistant at a small trading company.", "Before that, I did a six-month internship at a bank, where I learnt to handle customer queries.", "Now I'd like to move into a larger team where I can learn more.", "I'd like to work with you because your company is growing fast, and I've heard you train new staff well."],
    },
    teach: {
      prompt: "Teach it: how do you answer common interview questions well?",
      model: "For 'Tell me about yourself', speak for about a minute: your present role, then past achievements, then what you want next, starting with 'I'm…' not 'Myself'. Give each strength with a real example, and a real weakness with what you're doing about it. Explain why you want the job by linking the company to your skills, and ask a question at the end, such as what the next steps are.",
    },
    exam: {
      sort: { question: "Strong or weak interview answer?", columns: ["Strong", "Weak"], rows: [["I cut delivery times by 20% by changing suppliers.", 0], ["I am very hard-working and sincere.", 1], ["What would my first project be?", 0], ["No questions.", 1]], why: "Specific examples and questions show interest." },
      tap: { question: "Tap the phrase to replace.", text: "[Myself Arjun], and I am a software tester.", why: "*I'm Arjun*." },
      fix: { question: "Rewrite the opening and type it: *Myself Sana, a nurse.*", answers: ["I'm Sana, a nurse.", "I am Sana, a nurse.", "I'm Sana, and I'm a nurse.", "I am Sana, and I am a nurse."], why: "*I'm Sana*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "interviews.p-myself",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best start to *Tell me about yourself*:",
      "options": [
        {
          "text": "I was born in 1998 in…",
          "feedback": "Too far back."
        },
        {
          "text": "I'm a software tester with three years' experience.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "My good name is Arun.",
          "feedback": "Not standard."
        },
        {
          "text": "Myself Arun, from Chennai.",
          "feedback": "Not standard."
        }
      ]
    },
    {
      "id": "interviews.p-order",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A good order for *Tell me about yourself*:",
      "options": [
        {
          "text": "Hobbies, family, job",
          "feedback": "Not the focus."
        },
        {
          "text": "Present, past, future",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Salary, notice period, role",
          "feedback": "Not now."
        },
        {
          "text": "Birth, school, college",
          "feedback": "Like a CV list."
        }
      ]
    },
    {
      "id": "interviews.p-strength",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Best answer about a strength:",
      "options": [
        {
          "text": "I'm perfect for everything.",
          "feedback": "Not believable."
        },
        {
          "text": "I have many strengths.",
          "feedback": "Vague."
        },
        {
          "text": "I'm hard-working.",
          "feedback": "No example."
        },
        {
          "text": "I'm organised: I set up a tracker that cut our missed deadlines by half.",
          "correct": true,
          "feedback": "Yes. With an example."
        }
      ]
    },
    {
      "id": "interviews.p-weak",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Best answer about a weakness:",
      "options": [
        {
          "text": "I'm too much of a perfectionist.",
          "feedback": "Overused."
        },
        {
          "text": "I have no weaknesses.",
          "feedback": "Not believable."
        },
        {
          "text": "I used to avoid public speaking, so I've joined a speaking club.",
          "correct": true,
          "feedback": "Yes. Shows action."
        },
        {
          "text": "I'm always late.",
          "feedback": "Worrying."
        }
      ]
    },
    {
      "id": "interviews.p-why",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Best answer to *Why do you want this job?*",
      "options": [
        {
          "text": "Your work in rural health matches what I've done, and I want to grow in that area.",
          "correct": true,
          "feedback": "Yes. Specific."
        },
        {
          "text": "I need a job.",
          "feedback": "About you only."
        },
        {
          "text": "The salary is good.",
          "feedback": "Not the focus."
        },
        {
          "text": "My friend works here.",
          "feedback": "Not a reason."
        }
      ]
    },
    {
      "id": "interviews.p-ask",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Good question to ask at the end:",
      "options": [
        {
          "text": "How many holidays do I get?",
          "feedback": "Better later."
        },
        {
          "text": "What would success look like in the first six months?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "No questions.",
          "feedback": "Shows little interest."
        },
        {
          "text": "Did I get the job?",
          "feedback": "Too early."
        }
      ]
    },
    {
      "id": "interviews.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the phrase that's not standard.",
      "text": "[Myself Kavya] and I'm a designer.",
      "explanation": "*I'm Kavya*.",
      "form": "tap"
    },
    {
      "id": "interviews.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the phrase that's not standard.",
      "text": "My [good name] is Rohit.",
      "explanation": "*My name is*.",
      "form": "tap"
    },
    {
      "id": "interviews.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the vague claim.",
      "text": "I'm a [hard-working person].",
      "explanation": "Give an example.",
      "form": "tap"
    },
    {
      "id": "interviews.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the answer to avoid.",
      "text": "My weakness? [I have none].",
      "explanation": "Not believable.",
      "form": "tap"
    },
    {
      "id": "interviews.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the part that's too far back.",
      "text": "[I did my schooling at St Mary's], and now I lead a team of five.",
      "explanation": "Start with the present.",
      "form": "tap"
    },
    {
      "id": "interviews.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the question to save for later.",
      "text": "Two questions: what are the team's goals, and [how much leave do I get]?",
      "explanation": "Ask about benefits after an offer.",
      "form": "tap"
    },
    {
      "id": "interviews.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Good interview phrase or not?",
      "columns": [
        "Good",
        "Not good"
      ],
      "rows": [
        {
          "label": "I'm an accountant with five years' experience.",
          "answer": [
            0
          ]
        },
        {
          "label": "Myself Ravi.",
          "answer": [
            1
          ]
        },
        {
          "label": "In my current role, I…",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Standard phrases.",
      "form": "table"
    },
    {
      "id": "interviews.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which part of *Tell me about yourself*?",
      "columns": [
        "present",
        "past",
        "future"
      ],
      "rows": [
        {
          "label": "I'm a nurse at City Hospital.",
          "answer": [
            0
          ]
        },
        {
          "label": "Before that, I trained in Mumbai.",
          "answer": [
            1
          ]
        },
        {
          "label": "I'd like to move into teaching.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Present, past, future.",
      "form": "table"
    },
    {
      "id": "interviews.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Strong or weak answer?",
      "columns": [
        "Strong",
        "Weak"
      ],
      "rows": [
        {
          "label": "I cut costs by 10% by changing suppliers.",
          "answer": [
            0
          ]
        },
        {
          "label": "I am very good at everything.",
          "answer": [
            1
          ]
        },
        {
          "label": "I'm working on delegation by sharing tasks weekly.",
          "answer": [
            0
          ]
        },
        {
          "label": "I'm too perfect.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Specific and honest.",
      "form": "table"
    },
    {
      "id": "interviews.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Rewrite and type it: *Myself Deepa.*",
      "fields": [
        {
          "answers": [
            "I'm Deepa.",
            "I am Deepa.",
            "My name is Deepa."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*I'm*.",
      "form": "fix"
    },
    {
      "id": "interviews.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Rewrite and type it: *My good name is Arjun.*",
      "fields": [
        {
          "answers": [
            "My name is Arjun.",
            "I'm Arjun."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*My name is*.",
      "form": "fix"
    },
    {
      "id": "interviews.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Rewrite with the experience first and type it: *I am having three years experience.*",
      "fields": [
        {
          "answers": [
            "I have three years' experience.",
            "I have three years of experience."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*I have … years'*.",
      "form": "fix"
    },
    {
      "id": "interviews.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Rewrite and type it: *I am doing a job in Infosys.*",
      "fields": [
        {
          "answers": [
            "I work at Infosys.",
            "I work for Infosys."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*I work at*.",
      "form": "fix"
    },
    {
      "id": "interviews.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct and type it: *I did my graduation from Delhi University.*",
      "fields": [
        {
          "answers": [
            "I graduated from Delhi University."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*I graduated from*.",
      "form": "fix"
    },
    {
      "id": "interviews.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct and type it: *I am passionate to learn.*",
      "fields": [
        {
          "answers": [
            "I am keen to learn.",
            "I'm keen to learn.",
            "I am passionate about learning.",
            "I'm passionate about learning.",
            "I am eager to learn.",
            "I'm eager to learn."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*keen to learn* (or *passionate about learning*).",
      "form": "fix"
    },
    {
      "id": "interviews.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why should you avoid starting with *Myself…*? [2]",
      "modelAnswer": "It isn't standard English.\nSay I'm… or My name is…",
      "form": "short"
    },
    {
      "id": "interviews.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What makes a strength answer strong? [2]",
      "modelAnswer": "Name one strength.\nBack it up with a short example or result.",
      "form": "short"
    },
    {
      "id": "interviews.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Describe a good structure for *Tell me about yourself*. [3]",
      "modelAnswer": "Present: your current role or study.\nPast: one or two relevant experiences.\nFuture: why this job is the next step.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

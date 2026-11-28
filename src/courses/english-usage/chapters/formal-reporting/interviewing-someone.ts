import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 36 (Formal: public voice). Interviewing someone for a story.

export const interviewingSomeone: Topic = {
  id: "interviewing-someone",
  ...usageLesson("interviewing-someone", {
    title: "Interviewing someone for a story",
    summary: "Getting a good interview for a news story, a newsletter, a podcast or a college magazine: asking permission and explaining where it will appear, preparing five questions but listening more than you planned, open questions (What happened that morning? How did you feel?), follow-ups (What do you mean by…? Can you give me an example?), letting silence work, checking names, ages and numbers (How do you spell your name? Is it OK to use your age?), quoting accurately (word for word, or not as a quote at all), and slips like leading questions (Wasn't it terrible?), asking two questions at once, and changing someone's words.",
    workshop: "Choose good interview questions, then interview someone with the coach.",
    notes: [
      {
        heading: "Before you start",
        text: "- **Ask permission and explain**: *I'm writing a piece for the college magazine about the new bus service. Could I ask you a few questions? It'll take ten minutes.*\n- **Is it OK if I record this, so I quote you accurately?**\n- Prepare **five questions**, most important first.",
      },
      {
        heading: "Open questions, one at a time",
        text: "- **What happened that morning?** / **How did you feel when…?** / **Why did you decide to…?**\n- **One question at a time.** Two at once gets half an answer.\n- **Not leading**: *Wasn't it terrible?* pushes them to agree. Ask **What was it like?**",
      },
      {
        heading: "Follow up, and use silence",
        text: "The best material often comes after the first answer:\n- **What do you mean by \"chaos\"?**\n- **Can you give me an example?**\n- **What happened next?**\nAfter an answer, wait two or three seconds. People often add the most interesting part to fill the silence.",
      },
      {
        heading: "Check the facts, quote accurately",
        text: "- **How do you spell your name? Is it OK to use your age and job?**\n- Repeat numbers: **So that's 45 minutes every morning?**\n- A **quote** in quotation marks must be **their exact words**. If you're not sure of the words, report it without quotation marks: *She said the bus was often late.*\n- **Can I call you if I need to check anything?**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- Leading questions: *Wasn't it terrible?* → **What was it like?**\n- Two questions at once\n- Changing their words inside quotation marks\n- Not checking spelling of names\n- Talking more than they do",
      },
    ],
    sheet: {
      definitions: [
        { term: "leading question", meaning: "A question that pushes someone towards an answer: *Wasn't it terrible?*" },
        { term: "quote", meaning: "Someone's exact words, in quotation marks." },
      ],
      points: ["Permission, purpose, recording.", "Open questions, one at a time; follow up; use silence.", "Check names and numbers; quote exactly."],
      mistakes: ["leading questions", "two questions at once", "changing quoted words"],
      tip: "Listen more than you talk.",
    },
    choose: [
      { name: "open", question: "Which is the best interview question?", right: ["What was it like waiting for the bus that morning?", "Yes: open, not leading."], wrong: [["Wasn't it terrible?", "Leading."], ["Was it bad?", "Yes/no."], ["Was it terrible and how long and who was there?", "Three at once."]] },
      { name: "follow", question: "She says *It was chaos.* Best follow-up?", right: ["What do you mean by chaos?", "Yes."], wrong: [["OK, next question.", "Missed a good moment."], ["I'm sure it was.", "Agreeing, not asking."], ["Chaos is a strong word.", "Arguing."]] },
      { name: "quote", question: "You're not sure of her exact words. What do you do?", right: ["report it without quotation marks: *She said the bus was often late.*", "Yes."], wrong: [["make up a quote that sounds right", "Never."], ["put your words in quotation marks", "Never."], ["leave out her name", "Not the fix."]] },
    ],
    talk: {
      task: "Interview **Mrs Lakshmi**, who has sold vegetables at the town market for **30 years**, for your local newsletter. Ask permission, then ask **three open questions**, one **follow-up**, and **check one fact**.",
      seconds: [40, 90],
      cues: [
        { label: "Permission", hint: "*I'm writing… Could I ask you a few questions?*" },
        { label: "Open questions", hint: "*What…? How…? Why…?*" },
        { label: "Follow-up", hint: "*What do you mean by…? / Can you give me an example?*" },
        { label: "Check a fact", hint: "*So that's 30 years? How do you spell…?*" },
      ],
      parts: [
        { label: "Permission", pattern: /\b(?:could I ask|may I ask|would you mind)\b/i, missing: "Ask permission first: *Could I ask you a few questions?*" },
        { label: "An open question", pattern: /\b(?:what|how|why)\b[^?]*\?/i, missing: "Ask open questions: *What…? How…?*" },
        { label: "A follow-up", pattern: /\b(?:what do you mean|can you give me an example|what happened next|tell me more)\b/i, missing: "Ask a follow-up: *Can you give me an example?*" },
        { label: "Checking a fact", pattern: /\b(?:so that's|how do you spell|is that right|just to check)\b/i, missing: "Check a fact: *So that's 30 years?*" },
      ],
      checklist: ["I asked permission and explained the purpose.", "Open questions, one at a time.", "A follow-up.", "I checked a fact.", "No leading questions."],
      model: ["Good morning, Mrs Lakshmi. I'm writing a short piece for the Riverside residents' newsletter about the market. Could I ask you a few questions?", "How did you start selling vegetables here?", "What has changed most in the market over the years?", "You said customers are different now. What do you mean by that? Can you give me an example?", "And just to check: so that's 30 years at this same spot? How do you spell your name for the newsletter?"],
    },
    teach: {
      prompt: "Teach it: how do you interview someone for a story?",
      model: "Ask permission, explain where it will appear, and ask if you can record it. Prepare about five questions, but listen more than you talk. Ask open questions, one at a time, and never leading ones like Wasn't it terrible? Follow up with What do you mean by…? or Can you give me an example?, and let a short silence work. Check names, ages and numbers. Anything in quotation marks must be their exact words; if you're not sure, report it without quotation marks.",
    },
    exam: {
      sort: { question: "Good interview question or not?", columns: ["good", "not good"], rows: [["What was it like?", 0], ["Wasn't it awful?", 1], ["Can you give me an example?", 0], ["How long, who, and why?", 1]], why: "Open, one at a time, not leading." },
      tap: { question: "Tap the leading question.", text: "Thanks for talking to me. [Wasn't the new bus timetable a disaster?]", why: "*What do you think of the new timetable?*" },
      fix: { question: "Type the word for a question that pushes someone towards an answer: *a ___ question*.", answers: ["leading"], why: "*leading question*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "interviewing-someone.p-permission",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Before an interview, you should:",
      "options": [
        {
          "text": "ask permission and explain where it will appear",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "start recording secretly",
          "feedback": "Never."
        },
        {
          "text": "make up the answers",
          "feedback": "Never."
        },
        {
          "text": "skip the introduction",
          "feedback": "Explain first."
        }
      ]
    },
    {
      "id": "interviewing-someone.p-open",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is an open question?",
      "options": [
        {
          "text": "Did you go?",
          "feedback": "Yes/no."
        },
        {
          "text": "Wasn't it terrible?",
          "feedback": "Leading."
        },
        {
          "text": "Was it bad?",
          "feedback": "Yes/no."
        },
        {
          "text": "What was it like?",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "interviewing-someone.p-leading",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why avoid *Wasn't it terrible?*",
      "options": [
        {
          "text": "It's rude.",
          "feedback": "Not exactly."
        },
        {
          "text": "It's too open.",
          "feedback": "Opposite."
        },
        {
          "text": "It pushes them towards an answer.",
          "correct": true,
          "feedback": "Yes: a leading question."
        },
        {
          "text": "It's too long.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "interviewing-someone.p-two",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why ask one question at a time?",
      "options": [
        {
          "text": "It's a rule.",
          "feedback": "No."
        },
        {
          "text": "It doesn't matter.",
          "feedback": "It does."
        },
        {
          "text": "Two at once usually gets half an answer.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "To save time.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "interviewing-someone.p-silence",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why wait two or three seconds after an answer?",
      "options": [
        {
          "text": "To end the interview.",
          "feedback": "No."
        },
        {
          "text": "People often add the most interesting part.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "To look serious.",
          "feedback": "No."
        },
        {
          "text": "To check your phone.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "interviewing-someone.p-quote",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Words in quotation marks must be:",
      "options": [
        {
          "text": "improved grammar",
          "feedback": "No."
        },
        {
          "text": "roughly what they meant",
          "feedback": "No."
        },
        {
          "text": "your summary",
          "feedback": "Not in quotation marks."
        },
        {
          "text": "the person's exact words",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "interviewing-someone.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the leading question.",
      "text": "Thanks for talking to me. [Wasn't the new timetable a disaster?]",
      "explanation": "*What do you think of it?*",
      "form": "tap"
    },
    {
      "id": "interviewing-someone.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the follow-up.",
      "text": "It was chaos. — [What do you mean by chaos?]",
      "explanation": "Follow-up.",
      "form": "tap"
    },
    {
      "id": "interviewing-someone.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the permission request.",
      "text": "[Is it OK if I record this, so I quote you accurately?]",
      "explanation": "Permission.",
      "form": "tap"
    },
    {
      "id": "interviewing-someone.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the double question.",
      "text": "[How long have you worked here, and why, and what's changed?]",
      "explanation": "One at a time.",
      "form": "tap"
    },
    {
      "id": "interviewing-someone.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the fact check.",
      "text": "[So that's 30 years at the same spot?] And how do you spell your name?",
      "explanation": "Checking.",
      "form": "tap"
    },
    {
      "id": "interviewing-someone.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the safe way to report unsure words.",
      "text": "[She said the bus was often late.]",
      "explanation": "No quotation marks.",
      "form": "tap"
    },
    {
      "id": "interviewing-someone.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Good interview question or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "What was it like?",
          "answer": [
            0
          ]
        },
        {
          "label": "Wasn't it awful?",
          "answer": [
            1
          ]
        },
        {
          "label": "How did you start?",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Open, not leading.",
      "form": "table"
    },
    {
      "id": "interviewing-someone.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Open or leading?",
      "columns": [
        "open",
        "leading"
      ],
      "rows": [
        {
          "label": "How do you feel about the change?",
          "answer": [
            0
          ]
        },
        {
          "label": "Don't you hate the change?",
          "answer": [
            1
          ]
        },
        {
          "label": "What happened next?",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Questions.",
      "form": "table"
    },
    {
      "id": "interviewing-someone.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good habit or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "checking the spelling of names",
          "answer": [
            0
          ]
        },
        {
          "label": "changing words inside quotation marks",
          "answer": [
            1
          ]
        },
        {
          "label": "listening more than talking",
          "answer": [
            0
          ]
        },
        {
          "label": "asking three questions at once",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "interviewing-someone.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word: *a ___ question* (pushes towards an answer).",
      "fields": [
        {
          "answers": [
            "leading"
          ],
          "format": "text"
        }
      ],
      "explanation": "*leading*.",
      "form": "fix"
    },
    {
      "id": "interviewing-someone.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "What happened that morning?"
      ],
      "explanation": "Open.",
      "form": "fix"
    },
    {
      "id": "interviewing-someone.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it open and type it: *Wasn't it terrible?* (start *What was*)",
      "fields": [
        {
          "answers": [
            "What was it like?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Open.",
      "form": "fix"
    },
    {
      "id": "interviewing-someone.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Ask permission and type it: (start *Could I ask you*)",
      "fields": [
        {
          "answers": [
            "Could I ask you a few questions?",
            "Could I ask you a few questions, please?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Permission.",
      "form": "fix"
    },
    {
      "id": "interviewing-someone.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Can you give me an example?"
      ],
      "explanation": "Follow-up.",
      "form": "fix"
    },
    {
      "id": "interviewing-someone.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Check a fact and type it: (30 years; start *So that's*)",
      "fields": [
        {
          "answers": [
            "So that's 30 years?",
            "So that's thirty years?",
            "So that's 30 years at this spot?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Checking.",
      "form": "fix"
    },
    {
      "id": "interviewing-someone.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What should you do before an interview starts? [2]",
      "modelAnswer": "Ask permission and explain where it will appear.\nAsk if you can record it, to quote accurately.",
      "form": "short"
    },
    {
      "id": "interviewing-someone.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What is a leading question? Give a better version. [2]",
      "modelAnswer": "A question that pushes someone towards an answer: Wasn't it terrible?\nBetter: What was it like?",
      "form": "short"
    },
    {
      "id": "interviewing-someone.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What are the rules for quoting someone? [3]",
      "modelAnswer": "Quotation marks mean their exact words.\nIf you're unsure, report it without quotation marks.\nCheck names, ages and numbers before you publish.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

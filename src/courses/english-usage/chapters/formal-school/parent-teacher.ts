import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 32 (Formal: school and community). Parent–teacher meetings.

export const parentTeacher: Topic = {
  id: "parent-teacher",
  ...usageLesson("parent-teacher", {
    title: "Parent–teacher meetings",
    summary: "Getting the most from a short meeting with your child's teacher: preparing two or three questions, starting warmly (Thank you for your time. I'm Arjun's mother), asking open questions (How is he doing in class? What does he find difficult? How can we help at home?), raising a concern calmly and specifically (He's been upset about going to school since the seating change), listening to difficult news without arguing, agreeing next steps (So we'll practise reading every evening, and you'll let me know in two weeks?), and slips like Why my son is getting less marks?, He is very good at home, and talking only about marks.",
    workshop: "Choose good questions, then practise a meeting with the coach: the teacher speaks first.",
    notes: [
      {
        heading: "Prepare two or three questions",
        text: "Meetings are short. Decide what matters most:\n- **How is she doing in class, not just in tests?**\n- **What does she find difficult?**\n- **How does she get on with other children?**\n- **How can we help at home?**",
      },
      {
        heading: "Start warmly",
        text: "- **Good morning. Thank you for your time. I'm Arjun's mother.**\n- Start with something positive if you can: **Arjun really enjoys your science lessons.**\nTeachers are on your side; a warm start makes the meeting easier for both of you.",
      },
      {
        heading: "Raise a concern calmly",
        text: "Be specific, and describe what you've noticed:\n- **He's been upset about going to school since the seating change two weeks ago. Have you noticed anything?**\n- **She says she can't see the board from the back row.**\nNot: *Why my son is getting less marks?* (sounds like blame, and isn't natural English)",
      },
      {
        heading: "Listen, then agree next steps",
        text: "If the teacher says something hard to hear: **Thank you for telling me. Can you give me an example?**\nBefore you leave, agree what happens next:\n- **So we'll practise reading for ten minutes every evening, and you'll let me know how he's doing in two weeks?**\n- **Is it all right if I email you if anything changes?**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Why my son is getting less marks?* → **I'm a bit worried about his maths marks. What does he find difficult?**\n- *He is very good at home* (arguing) → **That's interesting; he's different at home. What do you see in class?**\n- Talking only about marks → ask about learning, friends, confidence\n- Leaving without next steps\n- Interrupting the teacher",
      },
    ],
    sheet: {
      definitions: [{ term: "next steps", meaning: "What each person will do after the meeting." }],
      points: ["Prepare two or three questions.", "Start warmly; raise concerns specifically and calmly.", "Listen; agree next steps before you leave."],
      mistakes: ["Why my son is getting less marks?", "arguing", "no next steps"],
      tip: "Ask *How can we help at home?*",
    },
    choose: [
      { name: "concern", question: "You're worried about your son's maths. Best way to raise it?", right: ["I'm a bit worried about his maths. What does he find difficult?", "Yes: calm and open."], wrong: [["Why my son is getting less marks?", "Sounds like blame; not natural."], ["You are not teaching properly.", "Blame."], ["Give him more marks.", "No."]] },
      { name: "open", question: "Which is the most useful question?", right: ["How can we help at home?", "Yes."], wrong: [["Is he first in class?", "Only about rank."], ["Why don't you give more homework?", "Sounds like a complaint."], ["Is the exam easy?", "Not useful."]] },
      { name: "hard", question: "The teacher says your daughter often doesn't finish her work. Best reply?", right: ["Thank you for telling me. Can you give me an example?", "Yes."], wrong: [["That's not true, she's very good at home.", "Arguing."], ["You must be wrong.", "Arguing."], ["silence, then leave", "Ask and agree next steps."]] },
    ],
    talk: {
      task: "You're at a parent–teacher meeting about your son **Arjun** (Class 5). Listen to the teacher, then respond: thank her, raise your concern (he says he can't **see the board** from the back), ask how you can help at home, and agree a next step.",
      seconds: [25, 70],
      ask: [
        "Teacher: Good morning! Please sit down. Arjun is a cheerful boy, but his work has been a bit careless lately. Is everything all right at home?",
      ],
      cues: [
        { label: "Thanks", hint: "*Thank you for your time…*" },
        { label: "Your concern", hint: "*He says he can't see the board…*" },
        { label: "Help at home", hint: "*How can we help at home?*" },
        { label: "Next step", hint: "*So… and you'll let me know…?*" },
      ],
      parts: [
        { label: "The board", pattern: /\bboard\b/i, missing: "Raise your concern: he can't see the board." },
        { label: "Help at home", pattern: /\bhelp\b[^.?]*\bhome\b/i, missing: "Ask how you can help at home." },
        { label: "A next step", pattern: /\b(?:so we'll|so I'll|could he|could you|shall we|let me know)\b/i, missing: "Agree a next step before you finish." },
      ],
      checklist: ["I thanked the teacher.", "I raised my concern calmly and specifically.", "I asked how to help at home.", "We agreed a next step."],
      model: ["Good morning, and thank you for your time. Yes, everything's fine at home, thank you.", "Actually, Arjun told me last week that he can't see the board clearly from the back row. I wonder if that's why his work looks careless.", "We'll get his eyes tested this Saturday. Could he sit nearer the front until then?", "And how can we help at home? So we'll check his homework together every evening, and you'll let me know how he's doing in two weeks?"],
    },
    teach: {
      prompt: "Teach it: how do you make the most of a parent–teacher meeting?",
      model: "Prepare two or three questions: how your child is doing in class, what they find difficult, and how you can help at home. Start warmly and thank the teacher. Raise any concern calmly and specifically, describing what you've noticed, not blaming. If you hear something difficult, say thank you and ask for an example instead of arguing. Before you leave, agree next steps: what you'll do at home and when the teacher will update you.",
    },
    exam: {
      sort: { question: "Helpful or unhelpful?", columns: ["helpful", "unhelpful"], rows: [["How can we help at home?", 0], ["Why my son is getting less marks?", 1], ["Can you give me an example?", 0], ["He is very good at home, so you're wrong.", 1]], why: "Calm, open, specific." },
      tap: { question: "Tap the blaming question.", text: "Good morning. [Why my daughter is getting less marks?]", why: "*I'm a bit worried about her marks. What does she find difficult?*" },
      fix: { question: "Make it calm and type it: *Why my son is getting less marks?* (start *I'm a bit worried*)", answers: ["I'm a bit worried about his marks.", "I'm a bit worried about my son's marks.", "I'm a bit worried about his marks. What does he find difficult?"], why: "Calm and open." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "parent-teacher.p-prep",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Before a parent–teacher meeting, you should:",
      "options": [
        {
          "text": "prepare two or three questions",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "prepare a list of complaints",
          "feedback": "Start positively."
        },
        {
          "text": "ask only about rank",
          "feedback": "Ask about learning."
        },
        {
          "text": "prepare nothing",
          "feedback": "Meetings are short."
        }
      ]
    },
    {
      "id": "parent-teacher.p-start",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best way to start?",
      "options": [
        {
          "text": "You must help my son.",
          "feedback": "Demanding."
        },
        {
          "text": "I'm very busy, be quick.",
          "feedback": "Rude."
        },
        {
          "text": "Why my son is getting less marks?",
          "feedback": "Blaming."
        },
        {
          "text": "Thank you for your time. I'm Arjun's mother.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "parent-teacher.p-concern",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Best way to raise a concern?",
      "options": [
        {
          "text": "Change the class!",
          "feedback": "Demanding."
        },
        {
          "text": "You are not teaching properly.",
          "feedback": "Blame."
        },
        {
          "text": "He's been upset about school since the seating change. Have you noticed anything?",
          "correct": true,
          "feedback": "Yes: specific and calm."
        },
        {
          "text": "Something is wrong.",
          "feedback": "Vague."
        }
      ]
    },
    {
      "id": "parent-teacher.p-hard",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The teacher says something hard to hear. First reply?",
      "options": [
        {
          "text": "leave",
          "feedback": "Stay and listen."
        },
        {
          "text": "That's not true.",
          "feedback": "Arguing."
        },
        {
          "text": "He's very good at home.",
          "feedback": "Arguing."
        },
        {
          "text": "Thank you for telling me. Can you give me an example?",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "parent-teacher.p-help",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Most useful question to ask?",
      "options": [
        {
          "text": "How can we help at home?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Is the exam easy?",
          "feedback": "Not useful."
        },
        {
          "text": "Is he first?",
          "feedback": "Rank only."
        },
        {
          "text": "Why so much homework?",
          "feedback": "Complaint."
        }
      ]
    },
    {
      "id": "parent-teacher.p-next",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Before you leave, you should:",
      "options": [
        {
          "text": "leave quickly",
          "feedback": "Agree next steps."
        },
        {
          "text": "agree next steps",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "argue",
          "feedback": "No."
        },
        {
          "text": "ask for more marks",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "parent-teacher.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the blaming question.",
      "text": "Good morning. [Why my son is getting less marks?]",
      "explanation": "*I'm a bit worried about his marks.*",
      "form": "tap"
    },
    {
      "id": "parent-teacher.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the warm start.",
      "text": "[Thank you for your time.] I'm Meera's father.",
      "explanation": "Warm.",
      "form": "tap"
    },
    {
      "id": "parent-teacher.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the arguing reply.",
      "text": "Teacher: *She doesn't finish her work.* You: [That's not true, she's very good at home.]",
      "explanation": "*Can you give me an example?*",
      "form": "tap"
    },
    {
      "id": "parent-teacher.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the specific concern.",
      "text": "[She says she can't see the board from the back row.]",
      "explanation": "Specific.",
      "form": "tap"
    },
    {
      "id": "parent-teacher.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the next step.",
      "text": "[So we'll read together every evening, and you'll update me in two weeks?]",
      "explanation": "Next steps.",
      "form": "tap"
    },
    {
      "id": "parent-teacher.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the useful question.",
      "text": "Thanks. [How can we help at home?]",
      "explanation": "Useful.",
      "form": "tap"
    },
    {
      "id": "parent-teacher.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Helpful or unhelpful?",
      "columns": [
        "helpful",
        "unhelpful"
      ],
      "rows": [
        {
          "label": "How can we help at home?",
          "answer": [
            0
          ]
        },
        {
          "label": "Why my son is getting less marks?",
          "answer": [
            1
          ]
        },
        {
          "label": "Thank you for your time.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Calm and open.",
      "form": "table"
    },
    {
      "id": "parent-teacher.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Specific or vague concern?",
      "columns": [
        "specific",
        "vague"
      ],
      "rows": [
        {
          "label": "He can't see the board from the back row.",
          "answer": [
            0
          ]
        },
        {
          "label": "Something is wrong.",
          "answer": [
            1
          ]
        },
        {
          "label": "She's been upset since the seating change.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Specific.",
      "form": "table"
    },
    {
      "id": "parent-teacher.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good meeting habit or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "agreeing next steps",
          "answer": [
            0
          ]
        },
        {
          "label": "interrupting the teacher",
          "answer": [
            1
          ]
        },
        {
          "label": "asking for an example",
          "answer": [
            0
          ]
        },
        {
          "label": "talking only about rank",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "parent-teacher.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the missing word: what each person will do after a meeting. *next ___*",
      "fields": [
        {
          "answers": [
            "steps"
          ],
          "format": "text"
        }
      ],
      "explanation": "*next steps*.",
      "form": "fix"
    },
    {
      "id": "parent-teacher.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Thank you for your time."
      ],
      "explanation": "Warm start.",
      "form": "fix"
    },
    {
      "id": "parent-teacher.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it calm and type it: *Why my son is getting less marks?* (start *I'm a bit worried*)",
      "fields": [
        {
          "answers": [
            "I'm a bit worried about his marks.",
            "I'm a bit worried about my son's marks.",
            "I'm a bit worried about his marks. What does he find difficult?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Calm.",
      "form": "fix"
    },
    {
      "id": "parent-teacher.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Reply well and type it: *That's not true.* (start *Thank you*)",
      "fields": [
        {
          "answers": [
            "Thank you for telling me. Can you give me an example?",
            "Thank you for telling me.",
            "Thank you. Can you give me an example?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Listen.",
      "form": "fix"
    },
    {
      "id": "parent-teacher.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "How can we help at home?"
      ],
      "explanation": "Useful question.",
      "form": "fix"
    },
    {
      "id": "parent-teacher.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Agree a next step and type it: (you'll practise reading; the teacher updates you in two weeks; start *So we'll*)",
      "fields": [
        {
          "answers": [
            "So we'll practise reading every evening, and you'll update me in two weeks?",
            "So we'll practise reading every evening, and you'll let me know in two weeks?",
            "So we'll practise reading at home, and you'll update me in two weeks?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Next steps.",
      "form": "fix"
    },
    {
      "id": "parent-teacher.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two good questions for a parent–teacher meeting. [2]",
      "modelAnswer": "How is she doing in class, not just in tests?\nHow can we help at home?",
      "form": "short"
    },
    {
      "id": "parent-teacher.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How should you raise a concern with a teacher? [2]",
      "modelAnswer": "Describe what you've noticed, specifically and calmly.\nAsk if they've noticed it too, instead of blaming.",
      "form": "short"
    },
    {
      "id": "parent-teacher.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What should happen before you leave a parent–teacher meeting? [3]",
      "modelAnswer": "Agree what you'll do at home.\nAgree what the teacher will do or watch for.\nAgree when you'll hear how it's going.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

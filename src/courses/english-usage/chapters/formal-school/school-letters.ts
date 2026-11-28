import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 32 (Formal: school and community). Writing to a school.

export const schoolLetters: Topic = {
  id: "school-letters",
  ...usageLesson("school-letters", {
    title: "Writing to your child's school",
    summary: "Short, clear emails and notes to a class teacher or principal: who you are and which child (I'm the mother of Arjun Nair, Class 5B), the reason in one or two sentences, what you're asking for, and a polite close; for an absence, a concern (bullying, safety on the school bus, a health need), or a request for a meeting; staying factual and calm, with dates; and slips like Respected Madam, my ward is suffering from fever, Kindly grant leave for the same, and angry emails written late at night.",
    workshop: "Choose clear openings, fix old-fashioned phrases, then write a concern to a school.",
    notes: [
      {
        heading: "Who you are, which child",
        text: "Schools have hundreds of children. Start with:\n- **I'm the mother of Arjun Nair, Class 5B.**\n- **I'm writing about my daughter, Meera Joseph (Class 8A).**",
      },
      {
        heading: "Reason, request, close",
        text: "- **Reason**: *Arjun has a fever and won't be at school on Monday and Tuesday.*\n- **Request**: *Could you please let me know what homework he should catch up on?*\n- **Close**: *Thank you, Anitha Nair (mother of Arjun, 5B), 98470 …*\nModern, plain English is fine: *Dear Ms Mathew* is better than *Respected Madam*.",
      },
      {
        heading: "Raising a concern",
        text: "Describe facts, with dates, calmly:\n- *On Tuesday and Wednesday this week, the school bus left the stop before 7:45, and children ran after it on the main road. I'm worried about their safety.*\n- *Meera has told me that two older children took her lunch three times last week. I'd be grateful if we could talk about this.*\nWrite it, **sleep on it**, then send it: angry emails at midnight rarely help.",
      },
      {
        heading: "Asking for a meeting",
        text: "- **Would it be possible to meet for ten minutes this week? I'm free after 4 pm on Wednesday or Thursday.**\nGive times that work for you; it makes it easy to say yes.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Respected Madam, my ward is suffering from fever* → **Dear Ms Mathew, Arjun has a fever.**\n- *Kindly grant leave for the same* → **Please excuse his absence on Monday and Tuesday.**\n- No child's name or class\n- Shouting or blaming: describe what happened\n- Writing and sending in anger",
      },
    ],
    sheet: {
      definitions: [{ term: "absence", meaning: "Not being at school or work." }],
      points: ["Who you are and which child, first.", "Reason, request, polite close.", "Concerns: facts, dates, calm; ask for a meeting with times."],
      mistakes: ["Respected Madam, my ward…", "for the same", "no name or class"],
      tip: "Sleep on an angry email before sending.",
    },
    choose: [
      { name: "open", question: "Best opening for an email to a class teacher?", right: ["Dear Ms Mathew, I'm the mother of Arjun Nair, Class 5B.", "Yes."], wrong: [["Respected Madam, my ward…", "Old-fashioned, and which child?"], ["To the teacher,", "Cold; no name."], ["URGENT!!!", "Shouting."]] },
      { name: "absence", question: "Plain way to explain an absence?", right: ["Arjun has a fever and won't be at school on Monday and Tuesday.", "Yes."], wrong: [["My ward is suffering from fever, kindly grant leave for the same.", "Old-fashioned."], ["He is not coming.", "Too short."], ["Leave please.", "No detail."]] },
      { name: "concern", question: "Best way to raise a bus safety concern?", right: ["On Tuesday, the bus left before 7:45 and children ran after it on the main road. I'm worried about their safety.", "Yes: facts, date, calm."], wrong: [["Your bus drivers are useless!", "Blame."], ["FIX THE BUS", "Shouting."], ["Something is wrong with the bus.", "Vague."]] },
    ],
    write: {
      ideas: "request",
      task: "Write an email (70–120 words) to **Ms Mathew**, class teacher of your daughter **Meera Joseph, Class 8A**. Meera says two older students **took her lunch three times last week**. Describe what happened calmly, and ask to **meet this week** (you're free after 4 pm on Wednesday or Thursday).",
      target: [70, 120],
      work: true,
      frame: [
        { label: "Who and which child", hint: "*I'm the mother of Meera Joseph, Class 8A.*" },
        { label: "What happened", hint: "facts, when, calmly" },
        { label: "Request", hint: "*Would it be possible to meet…?*" },
        { label: "Times + close", hint: "*I'm free after 4 pm on…*" },
      ],
      parts: [
        { label: "Which child", pattern: /\b8A\b/, missing: "Say which child and class: Meera Joseph, Class 8A." },
        { label: "What happened", pattern: /\blunch\b/i, missing: "Describe what happened: her lunch was taken." },
        { label: "A meeting with times", pattern: /\b(?:Wednesday|Thursday)\b/i, missing: "Ask to meet and give times: Wednesday or Thursday after 4 pm." },
      ],
      checklist: ["Who I am and which child.", "Facts, with when, calmly.", "A clear request to meet.", "Times that work for me.", "No blaming or capitals."],
      model: ["Dear Ms Mathew,", "I'm the mother of Meera Joseph, Class 8A. I'm writing because Meera has told me that two older students took her lunch three times last week, during the morning break. She's now worried about going to school.", "I'd be grateful if we could talk about this. Would it be possible to meet for ten minutes this week? I'm free after 4 pm on Wednesday or Thursday.", "Thank you for your help.", "Best regards,\nAnnie Joseph"],
    },
    teach: {
      prompt: "Teach it: how do you write to your child's school?",
      model: "Start with who you are and which child, with the class: I'm the mother of Arjun Nair, Class 5B. Give the reason in a sentence or two, then your request, and close politely with your name. For a concern, describe the facts with dates, calmly, and say why you're worried; don't blame or shout, and sleep on an angry email before sending. To ask for a meeting, offer times that work for you. Plain English like Dear Ms Mathew is better than Respected Madam, my ward…",
    },
    exam: {
      sort: { question: "Modern and clear, or old-fashioned?", columns: ["modern", "old-fashioned"], rows: [["Dear Ms Mathew,", 0], ["Respected Madam,", 1], ["Please excuse his absence on Monday.", 0], ["Kindly grant leave for the same.", 1]], why: "Plain English." },
      tap: { question: "Tap the missing information's place.", text: "Dear Ms Mathew, [my son] was absent yesterday because of a fever.", why: "Which child? Name and class." },
      fix: { question: "Make it plain and type it: *My ward is suffering from fever.* (your son Arjun)", answers: ["Arjun has a fever.", "My son Arjun has a fever.", "Arjun has got a fever."], why: "Plain English." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "school-letters.p-open",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best opening for an email to a class teacher?",
      "options": [
        {
          "text": "Respected Madam, my ward…",
          "feedback": "Old-fashioned; which child?"
        },
        {
          "text": "URGENT!!!",
          "feedback": "Shouting."
        },
        {
          "text": "To the teacher,",
          "feedback": "Cold."
        },
        {
          "text": "Dear Ms Mathew, I'm the mother of Arjun Nair, Class 5B.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "school-letters.p-absence",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Plain way to explain an absence?",
      "options": [
        {
          "text": "He is not coming.",
          "feedback": "Too short."
        },
        {
          "text": "Arjun has a fever and won't be at school on Monday.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "My ward is suffering from fever, kindly grant leave for the same.",
          "feedback": "Old-fashioned."
        },
        {
          "text": "Leave please.",
          "feedback": "No detail."
        }
      ]
    },
    {
      "id": "school-letters.p-facts",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A good concern email includes:",
      "options": [
        {
          "text": "blame",
          "feedback": "No."
        },
        {
          "text": "facts with dates, written calmly",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "no dates",
          "feedback": "Give dates."
        },
        {
          "text": "angry words in capitals",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "school-letters.p-meeting",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Best way to ask for a meeting?",
      "options": [
        {
          "text": "Call me.",
          "feedback": "Vague."
        },
        {
          "text": "Would it be possible to meet this week? I'm free after 4 pm on Wednesday or Thursday.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I want a meeting.",
          "feedback": "Blunt."
        },
        {
          "text": "Meet me tomorrow.",
          "feedback": "Demanding."
        }
      ]
    },
    {
      "id": "school-letters.p-anger",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "You're angry about something at school at midnight. Best move?",
      "options": [
        {
          "text": "post it on social media",
          "feedback": "No."
        },
        {
          "text": "send it at once",
          "feedback": "Rarely helps."
        },
        {
          "text": "write it, sleep on it, then send it calmly",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "write in capitals",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "school-letters.p-which",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why give your child's class?",
      "options": [
        {
          "text": "It's a rule.",
          "feedback": "No."
        },
        {
          "text": "Schools have hundreds of children.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "To fill space.",
          "feedback": "No."
        },
        {
          "text": "It doesn't matter.",
          "feedback": "It does."
        }
      ]
    },
    {
      "id": "school-letters.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the old-fashioned phrase.",
      "text": "[Respected Madam, my ward] has a fever.",
      "explanation": "*Dear Ms Mathew, Arjun…*",
      "form": "tap"
    },
    {
      "id": "school-letters.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the old-fashioned request.",
      "text": "He was ill on Monday. [Kindly grant leave for the same.]",
      "explanation": "*Please excuse his absence.*",
      "form": "tap"
    },
    {
      "id": "school-letters.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the missing detail's place.",
      "text": "Dear Ms Mathew, [my son] was absent yesterday.",
      "explanation": "Name and class.",
      "form": "tap"
    },
    {
      "id": "school-letters.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the fact with a date.",
      "text": "[On Tuesday, the bus left before 7:45.] Children ran after it.",
      "explanation": "Facts and dates.",
      "form": "tap"
    },
    {
      "id": "school-letters.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the blaming line.",
      "text": "The bus left early. [Your drivers are useless.]",
      "explanation": "Describe, don't blame.",
      "form": "tap"
    },
    {
      "id": "school-letters.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the times offered.",
      "text": "Could we meet? [I'm free after 4 pm on Wednesday or Thursday.]",
      "explanation": "Offer times.",
      "form": "tap"
    },
    {
      "id": "school-letters.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Modern or old-fashioned?",
      "columns": [
        "modern",
        "old-fashioned"
      ],
      "rows": [
        {
          "label": "Dear Ms Mathew,",
          "answer": [
            0
          ]
        },
        {
          "label": "Respected Madam,",
          "answer": [
            1
          ]
        },
        {
          "label": "Arjun has a fever.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Plain English.",
      "form": "table"
    },
    {
      "id": "school-letters.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Fact or blame?",
      "columns": [
        "fact",
        "blame"
      ],
      "rows": [
        {
          "label": "The bus left before 7:45 on Tuesday.",
          "answer": [
            0
          ]
        },
        {
          "label": "Your drivers don't care.",
          "answer": [
            1
          ]
        },
        {
          "label": "Meera's lunch was taken three times.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Facts.",
      "form": "table"
    },
    {
      "id": "school-letters.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good school email habit or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "naming the child and class",
          "answer": [
            0
          ]
        },
        {
          "label": "sending an angry email at midnight",
          "answer": [
            1
          ]
        },
        {
          "label": "offering times to meet",
          "answer": [
            0
          ]
        },
        {
          "label": "*Kindly grant leave for the same*",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "school-letters.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for not being at school.",
      "fields": [
        {
          "answers": [
            "absence"
          ],
          "format": "text"
        }
      ],
      "explanation": "*absence*.",
      "form": "fix"
    },
    {
      "id": "school-letters.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Please excuse his absence on Monday."
      ],
      "explanation": "Absence.",
      "form": "fix"
    },
    {
      "id": "school-letters.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it plain and type it: *My ward is suffering from fever.* (your son Arjun)",
      "fields": [
        {
          "answers": [
            "Arjun has a fever.",
            "My son Arjun has a fever.",
            "Arjun has got a fever."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Plain.",
      "form": "fix"
    },
    {
      "id": "school-letters.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it plain and type it: *Kindly grant leave for the same.* (start *Please excuse*)",
      "fields": [
        {
          "answers": [
            "Please excuse his absence.",
            "Please excuse his absence on Monday.",
            "Please excuse her absence."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Plain.",
      "form": "fix"
    },
    {
      "id": "school-letters.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "I'm the mother of Arjun Nair, Class 5B."
      ],
      "explanation": "Who you are.",
      "form": "fix"
    },
    {
      "id": "school-letters.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Ask for a meeting and type it: *Meet me tomorrow.* (start *Would it be possible*)",
      "fields": [
        {
          "answers": [
            "Would it be possible to meet tomorrow?",
            "Would it be possible to meet this week?",
            "Would it be possible to meet for ten minutes this week?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Polite.",
      "form": "fix"
    },
    {
      "id": "school-letters.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What should the first line of an email to a school say? [2]",
      "modelAnswer": "Who you are, as the parent.\nWhich child, with their class.",
      "form": "short"
    },
    {
      "id": "school-letters.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How should you raise a concern with a school? [2]",
      "modelAnswer": "Describe the facts, with dates, calmly.\nSay why you're worried and ask to talk.",
      "form": "short"
    },
    {
      "id": "school-letters.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Rewrite in plain English: Respected Madam, my ward is suffering from fever, kindly grant leave for the same. [3]",
      "modelAnswer": "Start with Dear Ms Mathew, not Respected Madam.\nArjun has a fever and won't be at school today.\nPlease excuse his absence today.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

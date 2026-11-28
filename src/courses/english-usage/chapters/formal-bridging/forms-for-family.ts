import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 33 (Formal: bridging and explaining). Helping a relative fill in a form.

export const formsForFamily: Topic = {
  id: "forms-for-family",
  ...usageLesson("forms-for-family", {
    title: "Helping a relative fill in a form",
    summary: "Filling in an English form for or with a relative, fairly and accurately: reading each box and turning it into a simple question for them (Date of birth? / Who should get the money if something happens to you? That's the nominee), never answering for them from guesswork, copying names and numbers exactly from documents, explaining what they're signing before they sign (This says the information is true), reading it back before handing it in, and keeping a photo or copy, with slips like filling it in yourself without asking and signing for them.",
    workshop: "Turn form boxes into simple questions, then put the steps in order.",
    notes: [
      {
        heading: "Turn each box into a question",
        text: "Forms use formal labels. Ask your relative a simple question instead:\n- *Occupation* → **What work do you do, or did you do?**\n- *Marital status* → **Are you married?**\n- *Nominee* → **If something happens to you, who should get this money?**\n- *Correspondence address* → **Where should letters be sent?**\nAt home you may ask in your own language; the skill is the same.",
      },
      {
        heading: "Never answer for them",
        text: "Even if you think you know, **ask**. It's their form and their information. Don't guess a date of birth, an income or a nominee.",
      },
      {
        heading: "Copy exactly from documents",
        text: "- Names exactly as on the **ID proof**, letter for letter.\n- Numbers (Aadhaar, account, pension) **digit by digit**, then check again.\n- Dates in the format the form asks: **DD/MM/YYYY**.",
      },
      {
        heading: "Explain before they sign",
        text: "A signature means *I agree that this is true*. Before they sign, explain what the declaration says:\n- **This part says that everything on the form is true, and that you agree to the bank's rules.**\nThey sign themselves (or give a thumb impression where allowed). **Never sign for someone.**",
      },
      {
        heading: "Read it back, and keep a copy",
        text: "- Read the whole form back: **Name: Thomas Mathew. Date of birth: 14 March 1958…**\n- Take a photo or a copy before handing it in, and keep the acknowledgement.",
      },
    ],
    sheet: {
      definitions: [
        { term: "declaration", meaning: "The part of a form that says the information is true." },
        { term: "thumb impression", meaning: "A thumbprint used instead of a signature, where allowed." },
      ],
      points: ["Turn each box into a simple question.", "Never answer or sign for them; copy exactly from documents.", "Explain the declaration; read it back; keep a copy."],
      mistakes: ["guessing answers", "signing for someone", "no copy"],
      tip: "It's their form: ask, don't assume.",
    },
    choose: [
      { name: "nominee", question: "How do you explain *Nominee* simply?", right: ["If something happens to you, who should get this money?", "Yes."], wrong: [["Who is your favourite person?", "Not the meaning."], ["Who nominated you?", "No."], ["Just write my name.", "Never answer for them."]] },
      { name: "guess", question: "You're not sure of your aunt's exact date of birth. What do you do?", right: ["ask her, or check her ID", "Yes."], wrong: [["guess a date", "Never."], ["leave it and hope", "Ask."], ["write today's date", "No."]] },
      { name: "sign", question: "Your father has hurt his hand. Can you sign the form for him?", right: ["No: ask the office what he can do instead, such as a thumb impression", "Yes."], wrong: [["Yes, just copy his signature.", "Never."], ["Yes, if no one sees.", "Never."], ["Sign your own name in his box.", "No."]] },
    ],
    orders: [
      { name: "steps", question: "Put the words in order.", answers: ["Read the form back before you hand it in."], why: "The last check." },
    ],
    fixes: [
      { name: "occupation", question: "Turn the box into a simple question and type it: *Occupation* (start *What work*)", answers: ["What work do you do?", "What work do you do, or did you do?", "What work did you do?"], why: "Simple question." },
    ],
    teach: {
      prompt: "Teach it: how do you help a relative fill in an English form?",
      model: "Turn each box into a simple question: Occupation becomes What work do you do? and Nominee becomes If something happens to you, who should get this money? Never answer for them or guess. Copy names and numbers exactly from their documents, digit by digit. Before they sign, explain the declaration: it says the information is true. They sign themselves; never sign for someone. Read the whole form back, and keep a copy and the acknowledgement.",
    },
    exam: {
      sort: { question: "Right or wrong way to help?", columns: ["right", "wrong"], rows: [["asking each question", 0], ["guessing the date of birth", 1], ["copying the name from the ID", 0], ["signing for them", 1]], why: "Their form, their answers." },
      tap: { question: "Tap the step that's wrong.", text: "I asked each question, copied his Aadhaar number, and [signed it for him to save time].", why: "Never sign for someone." },
      fix: { question: "Type the word for the part of a form that says the information is true.", answers: ["declaration"], why: "*declaration*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "forms-for-family.p-question",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How do you help with a box labelled *Occupation*?",
      "options": [
        {
          "text": "leave it",
          "feedback": "Ask."
        },
        {
          "text": "write anything",
          "feedback": "Ask."
        },
        {
          "text": "write your own job",
          "feedback": "No."
        },
        {
          "text": "Ask: *What work do you do, or did you do?*",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "forms-for-family.p-guess",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "You're not sure of your uncle's date of birth. What do you do?",
      "options": [
        {
          "text": "leave it",
          "feedback": "Ask."
        },
        {
          "text": "ask him, or check his ID",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "write today's date",
          "feedback": "No."
        },
        {
          "text": "guess",
          "feedback": "Never."
        }
      ]
    },
    {
      "id": "forms-for-family.p-copy",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "How should you copy his Aadhaar number?",
      "options": [
        {
          "text": "roughly",
          "feedback": "Never."
        },
        {
          "text": "digit by digit from the card, then check again",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "from memory",
          "feedback": "Risky."
        },
        {
          "text": "ask a neighbour",
          "feedback": "Use the card."
        }
      ]
    },
    {
      "id": "forms-for-family.p-declaration",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What does the declaration usually say?",
      "options": [
        {
          "text": "your opinion",
          "feedback": "No."
        },
        {
          "text": "that the information is true",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "the office hours",
          "feedback": "No."
        },
        {
          "text": "that the form is optional",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "forms-for-family.p-sign",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Who signs the form?",
      "options": [
        {
          "text": "you, in their name",
          "feedback": "Never."
        },
        {
          "text": "the neighbour",
          "feedback": "No."
        },
        {
          "text": "nobody",
          "feedback": "It must be signed."
        },
        {
          "text": "your relative, or their thumb impression where allowed",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "forms-for-family.p-copy2",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Before handing it in, you should:",
      "options": [
        {
          "text": "throw away the documents",
          "feedback": "No."
        },
        {
          "text": "change answers",
          "feedback": "No."
        },
        {
          "text": "hand it in quickly",
          "feedback": "Check first."
        },
        {
          "text": "read it back and keep a copy",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "forms-for-family.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong step.",
      "text": "I asked each question and [signed it for him to save time].",
      "explanation": "Never sign for someone.",
      "form": "tap"
    },
    {
      "id": "forms-for-family.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the simple question for *Nominee*.",
      "text": "[If something happens to you, who should get this money?]",
      "explanation": "Nominee.",
      "form": "tap"
    },
    {
      "id": "forms-for-family.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the guess.",
      "text": "Date of birth: [around 1958, I think].",
      "explanation": "Ask or check the ID.",
      "form": "tap"
    },
    {
      "id": "forms-for-family.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the check.",
      "text": "[Name: Thomas Mathew. Date of birth: 14 March 1958.] Is that right?",
      "explanation": "Reading back.",
      "form": "tap"
    },
    {
      "id": "forms-for-family.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the explanation before signing.",
      "text": "[This part says everything on the form is true.] Now you can sign.",
      "explanation": "Explaining.",
      "form": "tap"
    },
    {
      "id": "forms-for-family.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the copy step.",
      "text": "Handed in, and [I took a photo of it first].",
      "explanation": "Keep a copy.",
      "form": "tap"
    },
    {
      "id": "forms-for-family.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Right or wrong way to help?",
      "columns": [
        "right",
        "wrong"
      ],
      "rows": [
        {
          "label": "asking each question",
          "answer": [
            0
          ]
        },
        {
          "label": "guessing",
          "answer": [
            1
          ]
        },
        {
          "label": "copying from the ID",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Their answers.",
      "form": "table"
    },
    {
      "id": "forms-for-family.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Match the box to the question.",
      "columns": [
        "Occupation",
        "Marital status",
        "Nominee"
      ],
      "rows": [
        {
          "label": "What work do you do?",
          "answer": [
            0
          ]
        },
        {
          "label": "Are you married?",
          "answer": [
            1
          ]
        },
        {
          "label": "Who should get the money?",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Simple questions.",
      "form": "table"
    },
    {
      "id": "forms-for-family.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Right or wrong way to help?",
      "columns": [
        "right",
        "wrong"
      ],
      "rows": [
        {
          "label": "explaining the declaration",
          "answer": [
            0
          ]
        },
        {
          "label": "signing for them",
          "answer": [
            1
          ]
        },
        {
          "label": "keeping a copy",
          "answer": [
            0
          ]
        },
        {
          "label": "answering without asking",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Fair help.",
      "form": "table"
    },
    {
      "id": "forms-for-family.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for the part that says the information is true.",
      "fields": [
        {
          "answers": [
            "declaration"
          ],
          "format": "text"
        }
      ],
      "explanation": "*declaration*.",
      "form": "fix"
    },
    {
      "id": "forms-for-family.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "What work do you do?"
      ],
      "explanation": "Occupation.",
      "form": "fix"
    },
    {
      "id": "forms-for-family.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Turn the box into a question and type it: *Marital status* (start *Are you*)",
      "fields": [
        {
          "answers": [
            "Are you married?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Simple.",
      "form": "fix"
    },
    {
      "id": "forms-for-family.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Turn the box into a question and type it: *Correspondence address* (start *Where should*)",
      "fields": [
        {
          "answers": [
            "Where should letters be sent?",
            "Where should letters be sent to?",
            "Where should they send letters?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Simple.",
      "form": "fix"
    },
    {
      "id": "forms-for-family.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Read the form back before you hand it in."
      ],
      "explanation": "Checking.",
      "form": "fix"
    },
    {
      "id": "forms-for-family.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Turn the box into a question and type it: *Nominee* (start *If something happens*)",
      "fields": [
        {
          "answers": [
            "If something happens to you, who should get this money?",
            "If something happens to you, who should get the money?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Simple.",
      "form": "fix"
    },
    {
      "id": "forms-for-family.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How do you help a relative with a box like *Occupation*? [2]",
      "modelAnswer": "Turn it into a simple question.\nWhat work do you do, or did you do?",
      "form": "short"
    },
    {
      "id": "forms-for-family.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why must you never answer or sign for a relative? [2]",
      "modelAnswer": "It's their form and their information.\nA signature says it's true, so they must sign it themselves.",
      "form": "short"
    },
    {
      "id": "forms-for-family.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What should you do before handing a form in? [3]",
      "modelAnswer": "Explain the declaration before they sign.\nRead the whole form back to them.\nKeep a copy and the acknowledgement.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

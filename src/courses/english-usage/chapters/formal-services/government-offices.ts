import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 28 (Formal: running a life). Government offices: applications and follow-ups.

export const governmentOffices: Topic = {
  id: "government-offices",
  ...usageLesson("government-offices", {
    title: "Government offices: applications and follow-ups",
    summary: "Getting things done at a government or municipal office in English: asking where to go and what to bring (Which counter is this for? What documents do I need?), checking the status of an application with its application or acknowledgement number, polite persistence (I applied on 4 June and haven't heard anything yet), asking for something in writing, and writing a short follow-up letter for a delayed certificate, with slips like I want my certificate today itself and Kindly do the needful at the earliest.",
    workshop: "Choose polite and clear phrases, fix the slips, then write a follow-up letter about a delayed application.",
    notes: [
      {
        heading: "Before you go",
        text: "Ask, or check the office's website or helpline:\n- **Which office handles birth certificates / property tax / ration cards?**\n- **What documents do I need to bring?** (originals and photocopies)\n- **Is there a fee? Can I pay online?**\n- **What are the office hours?**",
      },
      {
        heading: "At the counter",
        text: "- **Excuse me, which counter is this for?**\n- **I'd like to apply for a copy of my birth certificate.**\n- **Could you tell me what's missing from my application?**\n- **Could I have an acknowledgement, please?** (a receipt with a number, proving you applied)\nStay calm and polite, even in a long queue. Clear, short sentences work best.",
      },
      {
        heading: "Checking the status",
        text: "Always give **the application number** and **the date you applied**:\n- **I'm calling to check the status of my application, number KL-0438, submitted on 4 June.**\n- **It's been six weeks. Is there anything else you need from me?**\n- **When can I expect it?**\nPolite persistence works: ask again, calmly, with the number.",
      },
      {
        heading: "A follow-up letter",
        text: "If calls don't help, write. Short and factual:\n1. **What** you applied for, **when**, and **the number**.\n2. **What's happened** (nothing yet, or a missing step).\n3. **What you need** and **why it matters** (*I need it for a passport application on 20 August*).\n4. **A polite close**: *I would be grateful if you could look into this.*\nKeep a copy, and ask for an acknowledgement.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *I want my certificate today itself* → **Could I get it today, if possible?**\n- *Kindly do the needful at the earliest* → say exactly what you need: **Could you please issue the certificate by 15 August?**\n- *What is the status of my file?* with no number → **give the number and the date**\n- Arguing with the counter staff instead of asking **Who can help me with this?**",
      },
    ],
    sheet: {
      definitions: [
        { term: "acknowledgement", meaning: "A receipt with a number that proves you applied." },
        { term: "status", meaning: "Where your application is now: received, in progress, approved." },
        { term: "submit", meaning: "Hand in an application or a form." },
      ],
      points: ["Ask what to bring before you go.", "Always give the number and the date you applied.", "Follow-up letter: what, when, number; what's happened; what you need and why; polite close."],
      mistakes: ["*today itself*", "*do the needful*", "no number or date"],
      tip: "Polite persistence: ask again, calmly, with the number.",
    },
    choose: [
      { name: "status", question: "Best way to check on an application by phone?", right: ["I'm calling to check the status of my application, number KL-0438, submitted on 4 June.", "Yes: number and date."], wrong: [["What happened to my file?", "No number or date."], ["Why is it so slow?", "Rude and vague."], ["Do the needful.", "Vague."]] },
      { name: "ack", question: "You've handed in a form. What should you ask for?", right: ["an acknowledgement with a number", "Yes: proof you applied."], wrong: [["a cup of tea", "No."], ["the officer's phone number", "Ask for the office helpline instead."], ["nothing", "Get proof."]] },
      { name: "why", question: "In a follow-up letter, why say *I need it for a passport application on 20 August*?", right: ["it explains why it matters and gives a date", "Yes."], wrong: [["to sound important", "No: it gives a reason."], ["it's required by law", "No."], ["to make it longer", "No."]] },
    ],
    fixes: [
      { name: "itself", question: "Make it polite and type it: *I want my certificate today itself.*", answers: ["Could I get my certificate today, if possible?", "Could I get my certificate today, please?", "Could I have my certificate today, if possible?", "Could I have my certificate today, please?"], why: "A polite request." },
    ],
    write: {
      ideas: "request",
      task: "Write a follow-up letter (80–140 words) to the **Secretary, Kumarakom Grama Panchayat**. You applied for a **residence certificate** on **4 June** (application No. **KP-2291**). It's now late July and you haven't received it. You need it for a **job application due on 14 August**.",
      target: [80, 140],
      work: true,
      frame: [
        { label: "What, when, number", hint: "*I applied for… on 4 June (application No. KP-2291).*" },
        { label: "What's happened", hint: "*I have not yet received…*" },
        { label: "What you need, and why", hint: "*I need it for… due on 14 August.*" },
        { label: "Close", hint: "*I would be grateful if you could…*" },
      ],
      parts: [
        { label: "Application number", pattern: /KP-?2291/i, missing: "Give the application number (KP-2291) so they can find it." },
        { label: "The date you applied", pattern: /\b4\s+June\b|\bJune\s+4\b/i, missing: "Say when you applied: 4 June." },
        { label: "Why it matters", pattern: /\b14\s+August\b/i, missing: "Say why you need it soon: the job application due on 14 August." },
      ],
      checklist: ["What I applied for, when, and the number.", "What has happened so far.", "What I need, by when, and why.", "Polite and calm: no *do the needful*.", "A formal greeting and close."],
      model: ["Dear Sir or Madam,", "I am writing about my application for a residence certificate, which I submitted at the panchayat office on 4 June (application No. KP-2291).", "Unfortunately, I have not yet received the certificate, and when I called the office on 18 July, I was told it was still in progress.", "I need the certificate for a job application, which is due on 14 August. Could you please let me know if any documents are missing, and when I can expect to collect it?", "I would be grateful if you could look into this.", "Yours faithfully,\nAnitha Kurian"],
    },
    teach: {
      prompt: "Teach it: how do you get things done at a government office?",
      model: "Before you go, ask which office handles it, what documents to bring, and whether there's a fee. At the counter, say clearly what you'd like and ask for an acknowledgement with a number. To check the status, always give the application number and the date you applied, and ask calmly again if needed. If that doesn't work, write a short follow-up letter: what you applied for, when and the number; what has happened; what you need and why; and a polite close.",
    },
    exam: {
      sort: { question: "Clear and polite, or vague?", columns: ["clear and polite", "vague"], rows: [["Could you tell me what's missing from my application?", 0], ["Do the needful.", 1], ["I applied on 4 June, number KL-0438.", 0], ["Why is my file not moving?", 1]], why: "Be specific." },
      tap: { question: "Tap the vague part.", text: "I applied for a ration card on 3 May. [Kindly do the needful at the earliest.]", why: "Say what you need and by when." },
      fix: { question: "Type the word for a receipt that proves you applied.", answers: ["acknowledgement", "acknowledgment"], why: "*acknowledgement*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "government-offices.p-before",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Before going to a government office, what should you find out?",
      "options": [
        {
          "text": "the canteen menu",
          "feedback": "No."
        },
        {
          "text": "what documents to bring, the fee and the office hours",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "nothing: just go",
          "feedback": "You may have to come back."
        },
        {
          "text": "the officer's salary",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "government-offices.p-ack",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is an acknowledgement?",
      "options": [
        {
          "text": "a fine",
          "feedback": "No."
        },
        {
          "text": "a thank-you letter",
          "feedback": "No."
        },
        {
          "text": "a receipt with a number that proves you applied",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "the certificate itself",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "government-offices.p-status",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "To check the status of an application, always give:",
      "options": [
        {
          "text": "nothing: they'll know",
          "feedback": "They won't."
        },
        {
          "text": "the application number and the date you applied",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "your age",
          "feedback": "Not usually."
        },
        {
          "text": "your opinion of the office",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "government-offices.p-persist",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "It's been six weeks and nothing has happened. Best approach?",
      "options": [
        {
          "text": "send ten messages a day",
          "feedback": "Too much."
        },
        {
          "text": "ask again, calmly, with the number",
          "correct": true,
          "feedback": "Yes: polite persistence."
        },
        {
          "text": "give up",
          "feedback": "Ask again."
        },
        {
          "text": "shout at the counter",
          "feedback": "It won't help."
        }
      ]
    },
    {
      "id": "government-offices.p-why",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why add *I need it for a passport application on 20 August* to a follow-up letter?",
      "options": [
        {
          "text": "to make it longer",
          "feedback": "No."
        },
        {
          "text": "it shows why it matters, with a date",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "to sound important",
          "feedback": "No."
        },
        {
          "text": "it's a rule",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "government-offices.p-close",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is a polite close for a follow-up letter?",
      "options": [
        {
          "text": "Hurry up.",
          "feedback": "Rude."
        },
        {
          "text": "I would be grateful if you could look into this.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Do the needful at the earliest.",
          "feedback": "Vague."
        },
        {
          "text": "Or I will complain everywhere.",
          "feedback": "A threat."
        }
      ]
    },
    {
      "id": "government-offices.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the vague part.",
      "text": "I applied on 3 May. [Kindly do the needful.]",
      "explanation": "Say what you need.",
      "form": "tap"
    },
    {
      "id": "government-offices.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the detail that helps them find your file.",
      "text": "I'm calling about [application number KL-0438].",
      "explanation": "The number.",
      "form": "tap"
    },
    {
      "id": "government-offices.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the translated phrase.",
      "text": "I want my certificate [today itself].",
      "explanation": "*today, if possible*.",
      "form": "tap"
    },
    {
      "id": "government-offices.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the document that proves you applied.",
      "text": "I submitted the form and got [an acknowledgement with a number].",
      "explanation": "Keep it safe.",
      "form": "tap"
    },
    {
      "id": "government-offices.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the part that says why it matters.",
      "text": "I applied on 4 June. [I need it for a job application due on 14 August.]",
      "explanation": "Why, with a date.",
      "form": "tap"
    },
    {
      "id": "government-offices.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the part missing from this status question.",
      "text": "What is the status of my file? [(no number, no date)]",
      "explanation": "Give the number and the date.",
      "form": "tap"
    },
    {
      "id": "government-offices.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Clear or vague?",
      "columns": [
        "clear",
        "vague"
      ],
      "rows": [
        {
          "label": "I applied on 4 June, number KP-2291.",
          "answer": [
            0
          ]
        },
        {
          "label": "Do the needful.",
          "answer": [
            1
          ]
        },
        {
          "label": "Could you tell me what's missing?",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Be specific.",
      "form": "table"
    },
    {
      "id": "government-offices.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which part of a follow-up letter?",
      "columns": [
        "what, when, number",
        "what's happened",
        "what you need and why"
      ],
      "rows": [
        {
          "label": "I applied for a residence certificate on 4 June (No. KP-2291).",
          "answer": [
            0
          ]
        },
        {
          "label": "I have not yet received it.",
          "answer": [
            1
          ]
        },
        {
          "label": "I need it for a job application due on 14 August.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Parts of the letter.",
      "form": "table"
    },
    {
      "id": "government-offices.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Polite and firm, or rude?",
      "columns": [
        "polite and firm",
        "rude"
      ],
      "rows": [
        {
          "label": "It's been six weeks. Is there anything else you need from me?",
          "answer": [
            0
          ]
        },
        {
          "label": "Why is this office so slow?",
          "answer": [
            1
          ]
        },
        {
          "label": "Who can help me with this?",
          "answer": [
            0
          ]
        },
        {
          "label": "I'm not leaving until you do it.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Polite persistence.",
      "form": "table"
    },
    {
      "id": "government-offices.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for a receipt that proves you applied.",
      "fields": [
        {
          "answers": [
            "acknowledgement",
            "acknowledgment"
          ],
          "format": "text"
        }
      ],
      "explanation": "*acknowledgement*.",
      "form": "fix"
    },
    {
      "id": "government-offices.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "What documents do I need to bring?"
      ],
      "explanation": "Before you go.",
      "form": "fix"
    },
    {
      "id": "government-offices.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it polite and type it: *I want my certificate today itself.*",
      "fields": [
        {
          "answers": [
            "Could I get my certificate today, if possible?",
            "Could I get my certificate today, please?",
            "Could I have my certificate today, if possible?",
            "Could I have my certificate today, please?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "A polite request.",
      "form": "fix"
    },
    {
      "id": "government-offices.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *I have applied on 4 June.*",
      "fields": [
        {
          "answers": [
            "I applied on 4 June."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Past simple with a date.",
      "form": "fix"
    },
    {
      "id": "government-offices.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "I would be grateful if you could look into this."
      ],
      "explanation": "A polite close.",
      "form": "fix"
    },
    {
      "id": "government-offices.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it specific and type it: *Kindly do the needful.* (ask them to issue the certificate by 15 August; start *Could you please*)",
      "fields": [
        {
          "answers": [
            "Could you please issue the certificate by 15 August?",
            "Could you please issue my certificate by 15 August?",
            "Could you please issue the certificate by 15 August, if possible?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Say what you need and by when.",
      "form": "fix"
    },
    {
      "id": "government-offices.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two questions to ask before visiting a government office. [2]",
      "modelAnswer": "What documents do I need to bring?\nIs there a fee, and what are the office hours?",
      "form": "short"
    },
    {
      "id": "government-offices.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What should you always give when checking the status of an application? [2]",
      "modelAnswer": "The application number.\nThe date you applied.",
      "form": "short"
    },
    {
      "id": "government-offices.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What are the four parts of a follow-up letter? [3]",
      "modelAnswer": "What you applied for, when, and the number; what has happened.\nWhat you need and why it matters, with a date.\nA polite close, like I would be grateful if you could look into this.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

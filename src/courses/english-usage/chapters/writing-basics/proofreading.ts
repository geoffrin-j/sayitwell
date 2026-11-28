import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 23 (Writing for real life). Proofreading your own writing before you send it.

export const proofreading: Topic = {
  id: "proofreading",
  ...usageLesson("proofreading", {
    title: "Proofreading: catch your mistakes before they do",
    summary: "Checking your own writing before you send it: a pause, then reading it aloud (slowly, word by word), then checking the things that cause real trouble (names, numbers, dates, attachments, the greeting and close), then the slips you know you make (your own list), then the free writing checker; and practising on a draft email full of mistakes, then correcting it yourself.",
    workshop: "Find the mistakes in a draft, then write a corrected version and check it.",
    notes: [
      {
        heading: "Why your own mistakes hide",
        text: "When you read your own writing, your brain reads what you **meant**, not what you **wrote**. That's why mistakes survive. Proofreading means slowing down on purpose.",
      },
      {
        heading: "A five-step check",
        text: "1. **Pause**: even one minute away helps you see it fresh.\n2. **Read it aloud**, slowly. Your ear catches what your eye skips.\n3. **Check what causes real trouble**: names (spelt right?), numbers, dates, times, amounts, the attachment.\n4. **Check your own slips**: keep a short list of the mistakes you often make (*since two days*, *I am having*…) and look for those.\n5. **Run the checker** (`Writing checker` in the menu), then read it once more.",
      },
      {
        heading: "Keep your own list",
        tone: "tip",
        text: "Everyone has three or four favourite mistakes. Write yours down (the checker and Review will show you which), and check for them every time. That list is worth more than any rule book.",
      },
      {
        heading: "Small things that matter at work",
        text: "- The person's **name** spelt correctly (and the right title: Ms, Mr, Dr).\n- **Dates with days**: *Monday, 18 November* (so a mismatch shows).\n- The **attachment** really attached.\n- **Reply all** only if everyone needs it.",
      },
    ],
    sheet: {
      definitions: [
        { term: "proofread", meaning: "Check writing carefully before you send it." },
        { term: "read aloud", meaning: "Your ear catches what your eye skips." },
        { term: "your own list", meaning: "The 3–4 mistakes you often make." },
      ],
      points: ["Pause, read aloud, check names / numbers / dates.", "Look for your own usual slips.", "Run the checker, then read once more."],
      mistakes: ["sending straight after writing", "a misspelt name", "a missing attachment"],
      tip: "Read it aloud once, slowly, before every important send.",
    },
    read: {
      label: "A draft email",
      title: "To: Ms Rekha Nair, HR",
      intro: "Read this draft. It has several mistakes. Don't fix them yet: just notice them.",
      text: "Dear Ms Rekha Nayar,\n\nI am writing to ask for leave from monday, 18 November to Wednesday, 21 November. My sister's wedding is on 20 November in Kollam.\n\ni have completed the sales report and attached it to this email. Arun will handle my calls while I am away, I will check messages once a day.\n\nPlease let me know if this is ok.\n\nKind regards,\nAnil Kumar",
    },
    choose: [
      { name: "name", question: "What's wrong with the greeting?", right: ["The name is spelt differently from the To line (Nair / Nayar).", "Yes: check names carefully."], wrong: [["Dear is too formal.", "Dear is right."], ["It should say Respected Madam.", "Old-fashioned."], ["Nothing.", "Look at the spelling."]] },
      { name: "date", question: "What's wrong with the dates?", right: ["18 November to Wednesday, 21 November doesn't match: if the 18th is Monday, the 21st is Thursday.", "Yes: dates with days catch this."], wrong: [["Dates shouldn't have days.", "Days help catch mistakes."], ["November is spelt wrong.", "It's right."], ["Nothing.", "Check the days."]] },
      { name: "comma", question: "What's wrong with *Arun will handle my calls while I am away, I will check messages once a day*?", right: ["Two sentences joined by a comma: use a full stop.", "Yes: a comma splice (Unit 16)."], wrong: [["Arun should be Arun's.", "No."], ["It's too short.", "No."], ["Nothing.", "Two full sentences with only a comma."]] },
    ],
    message: {
      prompt: "The same draft, sentence by sentence. Tap every sentence with a **mistake**. There are 4.",
      segments: [
        err(1, "Dear Ms Rekha Nayar,", "The name: **Dear Ms Nair,**", true),
        err(2, "I am writing to ask for leave from monday, 18 November to Wednesday, 21 November.", "**Monday** (capital), and check the day: 21 November is a **Thursday**."),
        ok("My sister's wedding is on 20 November in Kollam.", "Correct."),
        err(3, "i have completed the sales report and attached it to this email.", "**I have completed…** (and check it's really attached)", true),
        err(4, "Arun will handle my calls while I am away, I will check messages once a day.", "Comma splice: **…while I am away. I will check…**"),
        ok("Please let me know if this is ok.", "Fine (*OK* is also common).", true),
      ],
      ideas: ["Nayar → Nair (match the To line)", "monday → Monday; check 21 November's day", "i → I", "comma splice → full stop"],
    },
    write: {
      task: "Write the corrected email (50–90 words). Fix the name, the dates, the capitals and the comma splice. Then run the check and read it aloud once.",
      target: [50, 90],
      work: true,
      parts: [
        { label: "Name", pattern: /\bDear\s+Ms\s+(?:Rekha\s+)?Nair\b/i, missing: "Check the name in the greeting: the To line says *Rekha Nair*." },
        { label: "Dates", pattern: /\b(?:Monday,?\s+18\s+November|Thursday,?\s+21\s+November|Wednesday,?\s+20\s+November)\b/i, missing: "Check the dates and days: 18 November is a Monday, so 21 November is a Thursday." },
      ],
      checklist: ["The name matches the To line.", "Each date matches its day.", "Every sentence starts with a capital; I is a capital.", "No comma splice.", "I read it aloud once."],
      model: ["Dear Ms Nair,", "I am writing to ask for leave from Monday, 18 November to Thursday, 21 November. My sister's wedding is on 20 November in Kollam.", "I have completed the sales report and attached it to this email. Arun will handle my calls while I am away. I will check messages once a day.", "Please let me know if this is OK.", "Kind regards,\nAnil Kumar"],
    },
    teach: {
      prompt: "Teach it: how do you proofread your own writing?",
      model: "Your brain reads what you meant, not what you wrote, so slow down on purpose. Pause for a minute, then read it aloud slowly. Check the things that cause real trouble: names, numbers, dates with their days, amounts and the attachment. Look for your own usual mistakes from a short list you keep. Then run the writing checker and read it once more before sending.",
    },
    exam: {
      sort: { question: "Check before sending: real trouble, or small?", columns: ["can cause real trouble", "small"], rows: [["a wrong date", 0], ["a missing attachment", 0], ["a misspelt name", 0], ["OK or ok", 1]], why: "Names, dates, numbers and attachments first." },
      tap: { question: "Tap the date that doesn't match its day (18 November is a Monday).", text: "Leave from Monday, 18 November to [Wednesday, 21 November].", why: "21 November is a Thursday." },
      fix: { question: "Type the first step of proofreading after you finish writing (one word).", answers: ["pause", "wait", "stop"], why: "Pause, then read aloud.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "proofreading.p-why",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why do we miss our own mistakes?",
      "options": [
        {
          "text": "We type too slowly.",
          "feedback": "No."
        },
        {
          "text": "We read what we meant, not what we wrote.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Our eyes are tired.",
          "feedback": "Not the main reason."
        },
        {
          "text": "Mistakes are invisible.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "proofreading.p-first",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What should you do first after writing an important email?",
      "options": [
        {
          "text": "Pause, even for a minute.",
          "correct": true,
          "feedback": "Yes: then read it fresh."
        },
        {
          "text": "Send it at once.",
          "feedback": "Check first."
        },
        {
          "text": "Delete it.",
          "feedback": "No."
        },
        {
          "text": "Add more words.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "proofreading.p-aloud",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why read your writing aloud?",
      "options": [
        {
          "text": "It sounds more formal.",
          "feedback": "No."
        },
        {
          "text": "It is faster.",
          "feedback": "It's slower, and that helps."
        },
        {
          "text": "To learn it by heart.",
          "feedback": "No."
        },
        {
          "text": "Your ear catches what your eye skips.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "proofreading.p-trouble",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which mistake can cause the most trouble at work?",
      "options": [
        {
          "text": "an extra space",
          "feedback": "Small."
        },
        {
          "text": "a wrong date in a meeting invite",
          "correct": true,
          "feedback": "Yes: people turn up on the wrong day."
        },
        {
          "text": "ok instead of OK",
          "feedback": "Small."
        },
        {
          "text": "Hi instead of Hello",
          "feedback": "Small."
        }
      ]
    },
    {
      "id": "proofreading.p-list",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "What is *your own list* in proofreading?",
      "options": [
        {
          "text": "a list of rules from a book",
          "feedback": "Your own slips."
        },
        {
          "text": "a dictionary",
          "feedback": "No."
        },
        {
          "text": "a list of everyone you email",
          "feedback": "No."
        },
        {
          "text": "the three or four mistakes you often make",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "proofreading.p-days",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why write a day with a date (*Monday, 18 November*)?",
      "options": [
        {
          "text": "It's required by law.",
          "feedback": "No."
        },
        {
          "text": "Days are more polite.",
          "feedback": "No."
        },
        {
          "text": "It looks longer.",
          "feedback": "No."
        },
        {
          "text": "A mismatch shows, so you catch a wrong date.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "proofreading.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the small *i* that should be a capital.",
      "text": "Thank you for your help. [i] will send the file today.",
      "explanation": "*I*.",
      "form": "tap"
    },
    {
      "id": "proofreading.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the day that needs a capital.",
      "text": "The meeting is on [tuesday] at 10.",
      "explanation": "*Tuesday*.",
      "form": "tap"
    },
    {
      "id": "proofreading.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the name that doesn't match. (To: Mr Suresh Pillai)",
      "text": "Dear Mr [Pilai],",
      "explanation": "*Pillai*.",
      "form": "tap"
    },
    {
      "id": "proofreading.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the comma that should be a full stop.",
      "text": "I have sent the report[,] it is in the shared folder.",
      "explanation": "A comma splice.",
      "form": "tap"
    },
    {
      "id": "proofreading.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the date that doesn't match its day. (1 December is a Tuesday.)",
      "text": "From Tuesday, 1 December to [Friday, 3 December].",
      "explanation": "3 December is a Thursday.",
      "form": "tap"
    },
    {
      "id": "proofreading.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the sentence that promises something missing. (Nothing is attached.)",
      "text": "Hi Sana, [Please find the bill attached.] Thanks, Vivek",
      "explanation": "Check the attachment.",
      "form": "tap"
    },
    {
      "id": "proofreading.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Big trouble or small?",
      "columns": [
        "big trouble",
        "small"
      ],
      "rows": [
        {
          "label": "a wrong amount on an invoice",
          "answer": [
            0
          ]
        },
        {
          "label": "an extra space",
          "answer": [
            1
          ]
        },
        {
          "label": "a wrong meeting time",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Check names, numbers and dates first.",
      "form": "table"
    },
    {
      "id": "proofreading.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which step?",
      "columns": [
        "pause",
        "read aloud",
        "check facts"
      ],
      "rows": [
        {
          "label": "Wait a minute before you read it.",
          "answer": [
            0
          ]
        },
        {
          "label": "Say each word slowly.",
          "answer": [
            1
          ]
        },
        {
          "label": "Check names, dates and amounts.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Part of the five-step check.",
      "form": "table"
    },
    {
      "id": "proofreading.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Correct or a mistake?",
      "columns": [
        "correct",
        "mistake"
      ],
      "rows": [
        {
          "label": "Dear Ms Nair,",
          "answer": [
            0
          ]
        },
        {
          "label": "i will call you.",
          "answer": [
            1
          ]
        },
        {
          "label": "I'll come on monday.",
          "answer": [
            1
          ]
        },
        {
          "label": "Please find the report attached.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Capitals and the lone *i*.",
      "form": "table"
    },
    {
      "id": "proofreading.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *i will join the call.*",
      "fields": [
        {
          "answers": [
            "I will join the call.",
            "I'll join the call."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*I* is always a capital.",
      "form": "fix"
    },
    {
      "id": "proofreading.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Read your email aloud before you send it."
      ],
      "explanation": "Read it aloud.",
      "form": "fix"
    },
    {
      "id": "proofreading.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *The meeting is on friday.*",
      "fields": [
        {
          "answers": [
            "The meeting is on Friday."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Days take a capital.",
      "form": "fix"
    },
    {
      "id": "proofreading.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the punctuation and type it: *I called the office, nobody answered.*",
      "fields": [
        {
          "answers": [
            "I called the office. Nobody answered.",
            "I called the office, but nobody answered.",
            "I called the office; nobody answered.",
            "I called the office but nobody answered."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "A comma splice.",
      "form": "fix"
    },
    {
      "id": "proofreading.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Please check that the file is attached."
      ],
      "explanation": "Check the attachment.",
      "form": "fix"
    },
    {
      "id": "proofreading.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct all the mistakes and type it: *dear ms rekha, i am on leave on monday.*",
      "fields": [
        {
          "answers": [
            "Dear Ms Rekha, I am on leave on Monday.",
            "Dear Ms Rekha, I'm on leave on Monday."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Capitals for *Dear*, *Ms*, names, *I* and days.",
      "form": "fix"
    },
    {
      "id": "proofreading.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two steps for proofreading your own writing. [2]",
      "modelAnswer": "Pause for a minute, then read it aloud slowly.\nCheck names, numbers, dates and the attachment.",
      "form": "short"
    },
    {
      "id": "proofreading.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why should you keep a list of your own usual mistakes? [2]",
      "modelAnswer": "Everyone repeats the same three or four mistakes.\nChecking your own list catches them before you send.",
      "form": "short"
    },
    {
      "id": "proofreading.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Name three things to check before sending a leave email. [3]",
      "modelAnswer": "The manager's name is spelt correctly in the greeting.\nThe leave dates match their days of the week.\nCapitals, the lone i and comma splices are fixed.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

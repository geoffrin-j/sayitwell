import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 45 (Work pack: teaching). Circulars to parents and emails to colleagues and the principal.

export const schoolMessages: Topic = {
  id: "school-messages",
  ...usageLesson("school-messages", {
    title: "Circulars, class messages and staff emails",
    summary: "The writing a teacher does outside the lesson: circulars and class-group messages to parents that answer what, when, where, what to bring, how much and by when (with a consent form for trips), in plain English parents can read quickly; reminders without pressure; emails to the principal or a coordinator with a clear request and a reason (to cover a class, to ask for resources, to report a concern); and handover notes for a substitute teacher, with slips like All the parents are hereby informed, Kindly co-operate, Your ward, Respected Madam and circulars with no date or deadline.",
    workshop: "Fix old-fashioned circular lines, then write a circular about a class trip.",
    notes: [
      {
        heading: "A circular parents can act on",
        text: "Answer the questions parents will ask, in order:\n1. **What**: *a class trip to the Science Museum*\n2. **When and where**: *Friday 4 December, leaving school at 8:30 am, back by 3 pm*\n3. **What to bring**: *a packed lunch, water, the school ID card*\n4. **How much**: *₹250, for the bus and tickets*\n5. **By when**: *Please return the signed **consent form** and the money by Monday 30 November.*\n6. **Who to contact**: *the class teacher, through the school diary*",
      },
      {
        heading: "Plain, modern wording",
        text: "- *All the parents are hereby informed that…* → **We're taking Class 6 on a trip to…**\n- *Kindly co-operate* → say exactly what parents need to do\n- *Your ward* → **your child**\n- Short paragraphs or a list; many parents read on a phone, some in their second language.",
      },
      {
        heading: "Class-group messages",
        text: "- **One clear message**, not five: *Reminder: the science project is due on Thursday. Students can bring it in any day this week.*\n- Answer questions in private when they're about one child.\n- Keep the group for school matters only, and reply in school hours.",
      },
      {
        heading: "Emails to the principal and colleagues",
        text: "A clear request, a reason, and what you've already done:\n- **Dear Ms Mathew, could someone cover my Class 8 English lesson on Thursday at 11? I have a hospital appointment. I've left the lesson plan and worksheets on my desk.**\n- **Handover notes** for a substitute: what the class has done, what to do, any students who need extra help.\n*Dear Ms Mathew* is better than *Respected Madam*.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *All the parents are hereby informed* → start with the news\n- *Kindly co-operate* → say what to do, and by when\n- A circular with no date, cost or deadline\n- *Your ward* → **your child**\n- Five messages in the class group for one point",
      },
    ],
    sheet: {
      definitions: [
        { term: "circular", meaning: "A letter or notice sent to all parents or staff." },
        { term: "consent form", meaning: "A form a parent signs to say yes, for example to a trip." },
      ],
      points: ["What, when, where, what to bring, how much, by when, who to contact.", "Plain English: no *hereby*, no *your ward*.", "Staff emails: a request, a reason, what you've done."],
      mistakes: ["All the parents are hereby informed.", "Kindly co-operate.", "Respected Madam."],
      tip: "Could a busy parent act on it after reading it once, on a phone?",
    },
    choose: [
      { name: "open", question: "Best first line for a trip circular?", right: ["We're taking Class 6 on a trip to the Science Museum on Friday 4 December.", "Yes: the news first."], wrong: [["All the parents are hereby informed that…", "Old-fashioned."], ["Respected parents, kindly co-operate.", "With what?"], ["Trip.", "Too short."]] },
      { name: "missing", question: "A circular gives the date and the place. What else must it say?", right: ["what to bring, the cost, and the deadline for the consent form", "Yes."], wrong: [["the history of the museum", "Not needed."], ["nothing else", "Parents need more."], ["the teacher's salary", "No."]] },
      { name: "cover", question: "Best email asking the principal for cover?", right: ["Could someone cover my Class 8 lesson on Thursday at 11? I have a hospital appointment, and I've left the lesson plan on my desk.", "Yes: request, reason, what you've done."], wrong: [["Respected Madam, kindly grant me leave and do the needful.", "Old-fashioned and vague."], ["I won't come Thursday.", "Ask."], ["Someone take my class.", "Rough."]] },
    ],
    write: {
      task: "Write a circular (70–120 words) to the parents of **Class 6**. The class is going on a trip to the **Science Museum** on **Friday 4 December**, leaving school at **8:30 am** and back by **3 pm**. Children should bring a **packed lunch, water and their school ID card**. The cost is **₹250** (bus and tickets). Parents must return the **signed consent form and the money by Monday 30 November**. Questions: the class teacher, through the school diary.",
      target: [70, 120],
      work: true,
      frame: [
        { label: "The news", hint: "*We're taking Class 6 on a trip to…*" },
        { label: "When", hint: "*We'll leave school at… and be back by…*" },
        { label: "What to bring, the cost", hint: "*Please send your child with… The cost is…*" },
        { label: "The deadline, and who to ask", hint: "*Please return the signed consent form and… by… If you have any questions…*" },
      ],
      parts: [
        { label: "The date", pattern: /\b4 December\b/i, missing: "Give the date: Friday 4 December." },
        { label: "The cost", pattern: /\b250\b/, missing: "Give the cost: ₹250." },
        { label: "The consent form", pattern: /\bconsent\b/i, missing: "Ask for the signed consent form." },
        { label: "The deadline", pattern: /\b30 November\b/i, missing: "Give the deadline: Monday 30 November." },
      ],
      checklist: ["The news first, in plain English.", "When, where and what to bring.", "The cost and what it covers.", "The consent form and the deadline.", "Who to ask; no *hereby*, no *your ward*."],
      model: [
        "Dear Parents,",
        "We're taking Class 6 on a trip to the Science Museum on Friday 4 December. We'll leave school at 8:30 am and be back by 3 pm.",
        "Please send your child with a packed lunch, a bottle of water and their school ID card.",
        "The cost is ₹250, which covers the bus and the museum tickets. Please return the signed consent form and the money by Monday 30 November.",
        "If you have any questions, please write to the class teacher in the school diary.",
        "Thank you,\nMs Anitha Nair\nClass Teacher, Class 6",
      ],
    },
    teach: {
      prompt: "Teach it: how do you write a good circular to parents?",
      model: "Start with the news in plain English, not All the parents are hereby informed. Then answer the questions parents will ask, in order: what, when, where, what to bring, how much and what it covers, what they must do and by when, and who to contact. For a trip, ask for a signed consent form with a deadline. Keep it short, because many parents read it on a phone, and say your child, not your ward. Emails to the principal need a clear request, a reason and what you've already done.",
    },
    exam: {
      sort: { question: "Good circular wording or not?", columns: ["good", "not good"], rows: [["We're taking Class 6 on a trip.", 0], ["All the parents are hereby informed.", 1], ["Please return the form by Monday 30 November.", 0], ["Kindly co-operate.", 1]], why: "Plain and specific." },
      tap: { question: "Tap the old-fashioned phrase.", text: "Please send [your ward] with a packed lunch.", why: "*your child*." },
      fix: { question: "Make it modern and type it: *Respected Madam,* (an email to Ms Mathew; start *Dear*)", answers: ["Dear Ms Mathew,", "Dear Ms Mathew"], why: "*Dear Ms Mathew,*", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "school-messages.p-first",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best first line for a trip circular?",
      "options": [
        {
          "text": "Kindly co-operate.",
          "feedback": "With what?"
        },
        {
          "text": "All the parents are hereby informed…",
          "feedback": "Old-fashioned."
        },
        {
          "text": "We're taking Class 6 on a trip to the Science Museum.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Respected parents…",
          "feedback": "Start with the news."
        }
      ]
    },
    {
      "id": "school-messages.p-include",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A trip circular must include:",
      "options": [
        {
          "text": "the museum's history",
          "feedback": "Not needed."
        },
        {
          "text": "the teacher's phone bill",
          "feedback": "No."
        },
        {
          "text": "the date, what to bring, the cost and the deadline",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "only the date",
          "feedback": "Not enough."
        }
      ]
    },
    {
      "id": "school-messages.p-consent",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A *consent form* is:",
      "options": [
        {
          "text": "a report card",
          "feedback": "No."
        },
        {
          "text": "a fee receipt",
          "feedback": "No."
        },
        {
          "text": "an attendance list",
          "feedback": "No."
        },
        {
          "text": "a form a parent signs to say yes",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "school-messages.p-group",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In a class parents' group, you should:",
      "options": [
        {
          "text": "send five messages for one point",
          "feedback": "One."
        },
        {
          "text": "discuss one child in the group",
          "feedback": "Private."
        },
        {
          "text": "reply at midnight",
          "feedback": "School hours."
        },
        {
          "text": "send one clear message and answer private questions privately",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "school-messages.p-cover",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "An email asking for cover should include:",
      "options": [
        {
          "text": "the request, the reason and what you've already prepared",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "*Respected Madam, do the needful*",
          "feedback": "Old-fashioned."
        },
        {
          "text": "only *I won't come*",
          "feedback": "Ask."
        },
        {
          "text": "nothing: just don't come",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "school-messages.p-ward",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Modern English for *your ward*:",
      "options": [
        {
          "text": "your student",
          "feedback": "Not quite."
        },
        {
          "text": "your hospital",
          "feedback": "No."
        },
        {
          "text": "your child",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "your guard",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "school-messages.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the old-fashioned phrase.",
      "text": "[All the parents are hereby informed] that the school will close early.",
      "explanation": "Start with the news.",
      "form": "tap"
    },
    {
      "id": "school-messages.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the deadline.",
      "text": "Please return the consent form [by Monday 30 November].",
      "explanation": "Deadline.",
      "form": "tap"
    },
    {
      "id": "school-messages.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the vague request.",
      "text": "The trip is on Friday. [Kindly co-operate.]",
      "explanation": "Say exactly what to do.",
      "form": "tap"
    },
    {
      "id": "school-messages.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap what the cost covers.",
      "text": "The cost is ₹250, [which covers the bus and the tickets].",
      "explanation": "Covers.",
      "form": "tap"
    },
    {
      "id": "school-messages.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the greeting to change.",
      "text": "[Respected Madam,] could someone cover my lesson?",
      "explanation": "*Dear Ms Mathew,*",
      "form": "tap"
    },
    {
      "id": "school-messages.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap what you've prepared.",
      "text": "I have an appointment. [I've left the lesson plan on my desk.]",
      "explanation": "Prepared.",
      "form": "tap"
    },
    {
      "id": "school-messages.p-sort-e",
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
          "label": "We're taking Class 6 on a trip.",
          "answer": [
            0
          ]
        },
        {
          "label": "All are hereby informed.",
          "answer": [
            1
          ]
        },
        {
          "label": "your child",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Wording.",
      "form": "table"
    },
    {
      "id": "school-messages.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which part of a circular?",
      "columns": [
        "what",
        "bring",
        "deadline"
      ],
      "rows": [
        {
          "label": "a trip to the Science Museum",
          "answer": [
            0
          ]
        },
        {
          "label": "a packed lunch and water",
          "answer": [
            1
          ]
        },
        {
          "label": "by Monday 30 November",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Parts.",
      "form": "table"
    },
    {
      "id": "school-messages.p-sort-d",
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
          "label": "one clear group message",
          "answer": [
            0
          ]
        },
        {
          "label": "five messages for one point",
          "answer": [
            1
          ]
        },
        {
          "label": "handover notes for a substitute",
          "answer": [
            0
          ]
        },
        {
          "label": "a circular with no deadline",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "school-messages.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word: a notice sent to all parents.",
      "fields": [
        {
          "answers": [
            "circular"
          ],
          "format": "text"
        }
      ],
      "explanation": "*circular*.",
      "form": "fix"
    },
    {
      "id": "school-messages.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Please return the consent form by Monday."
      ],
      "explanation": "Deadline.",
      "form": "fix"
    },
    {
      "id": "school-messages.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it modern and type it: *Please send your ward with lunch.* (start *Please send your child*)",
      "fields": [
        {
          "answers": [
            "Please send your child with lunch.",
            "Please send your child with a packed lunch."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Modern.",
      "form": "fix"
    },
    {
      "id": "school-messages.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Start with the news and type it: *All parents are hereby informed about the trip.* (start *We're taking*)",
      "fields": [
        {
          "answers": [
            "We're taking Class 6 on a trip to the Science Museum.",
            "We're taking Class 6 on a trip."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "News first.",
      "form": "fix"
    },
    {
      "id": "school-messages.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "We're taking Class 6 on a trip."
      ],
      "explanation": "News.",
      "form": "fix"
    },
    {
      "id": "school-messages.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Ask for cover clearly and type it: (start *Could someone cover my*)",
      "fields": [
        {
          "answers": [
            "Could someone cover my Class 8 lesson on Thursday at 11?",
            "Could someone cover my lesson on Thursday?",
            "Could someone cover my Class 8 English lesson on Thursday?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Clear.",
      "form": "fix"
    },
    {
      "id": "school-messages.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What must a trip circular tell parents? [2]",
      "modelAnswer": "What, when, where, and what to bring.\nThe cost, the consent form and the deadline.",
      "form": "short"
    },
    {
      "id": "school-messages.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why write circulars in plain, modern English? [2]",
      "modelAnswer": "Many parents read quickly on a phone.\nSome read English as a second or third language.",
      "form": "short"
    },
    {
      "id": "school-messages.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What should an email asking the principal for cover include? [3]",
      "modelAnswer": "A clear request with the class, day and time.\nThe reason you need cover, briefly.\nWhat you've prepared, like the lesson plan.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

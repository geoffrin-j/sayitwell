import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 28 (Formal: running a life). Understanding official letters and notices.

export const officialLetters: Topic = {
  id: "official-letters",
  ...usageLesson("official-letters", {
    title: "Understanding official letters and notices",
    summary: "Reading the formal letters and notices that arrive from electricity boards, banks, housing societies and offices: finding the four things that matter (who it's from, what they want, by when, and what happens if you don't), the words they use (hereby, with effect from, within 15 days of receipt, failing which, overdue, liable, in accordance with, kindly ignore if already paid), and asking about anything you don't understand, with a sample disconnection notice to read.",
    workshop: "Read a sample notice, find what it wants and by when, then match the formal words to plain English.",
    notes: [
      {
        heading: "Find the four things that matter",
        text: "Official letters are long, but you need four things:\n1. **Who** it's from, and the reference number.\n2. **What** they want (pay, reply, bring a document, attend).\n3. **By when**: the deadline.\n4. **What happens if you don't**: a fine, disconnection, cancellation.\nUnderline these first. Read the rest afterwards.",
      },
      {
        heading: "Formal words in plain English",
        text: "- **hereby** = by this letter\n- **with effect from 1 April** = starting on 1 April\n- **within 15 days of receipt** = within 15 days of getting this letter\n- **failing which** = if you don't\n- **overdue / outstanding** = not paid yet, late\n- **liable to** = may have to (pay, face)\n- **in accordance with** = following (a rule)\n- **kindly ignore if already paid** = if you've paid, you can forget this",
      },
      {
        heading: "Dates and deadlines",
        text: "Check the **date of the letter** and the **date you received it**. *Within 15 days of receipt* counts from when you got it, but keep proof (the envelope, the email date). A **due date** is the last day; pay or reply **before** it if you can.",
      },
      {
        heading: "Ask if you're not sure",
        text: "Never guess about money or legal matters. Call or visit, with the letter and its number:\n- **I've received a notice, reference EB/2291. Could you explain what I need to do?**\n- **Could you tell me exactly how much is outstanding?**\n- **Is there a way to pay in instalments?**\nAnd if a message asks for payment through a link or to a personal number, check with the office first: it may be a fraud.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- Reading only the first line and missing the deadline at the bottom\n- Thinking *liable to* means *will definitely*: it means **may**\n- Ignoring a letter because the words are hard\n- Paying through a link in a message without checking it's real",
      },
    ],
    sheet: {
      definitions: [
        { term: "outstanding", meaning: "Not paid yet." },
        { term: "failing which", meaning: "If you don't (do this)." },
        { term: "with effect from", meaning: "Starting on (a date)." },
        { term: "receipt (of a letter)", meaning: "Getting it: *within 15 days of receipt*." },
      ],
      points: ["Find who, what, by when, and what happens if you don't.", "Learn the formal words: hereby, failing which, liable to, outstanding.", "Ask, with the reference number, if you're not sure."],
      mistakes: ["missing the deadline", "*liable to* = *will*", "paying through a link without checking"],
      tip: "Underline the deadline first.",
    },
    read: {
      label: "Sample notice",
      title: "Riverside Electricity Board: notice of disconnection",
      intro: "Read this sample notice. Find who it's from, what it wants, by when, and what happens if the customer doesn't act.",
      text: "Riverside Electricity Board, Section Office, Changanassery\n\nRef: REB/CHG/2291\nDate: 2 September\n\nTo: Mr Thomas Mathew, Consumer No. 1145023\n\nSubject: Notice of disconnection for non-payment\n\nDear Consumer,\n\nOur records show that an amount of ₹3,460 for the billing period June to July is outstanding on the above consumer number. The due date for this bill was 20 August.\n\nYou are hereby requested to pay the outstanding amount within 15 days of receipt of this notice, failing which your supply is liable to be disconnected without further notice, in accordance with the Board's supply rules. A reconnection fee of ₹250 will be charged after disconnection.\n\nPayment can be made at the section office or through the Board's official website. Kindly ignore this notice if payment has already been made.\n\nAssistant Engineer",
    },
    choose: [
      { name: "what", question: "What does the notice want Mr Mathew to do?", right: ["pay ₹3,460", "Yes."], wrong: [["pay ₹250", "That's the reconnection fee, only after disconnection."], ["visit the office", "Only one way to pay."], ["send his consumer number", "They already have it."]] },
      { name: "when", question: "By when must he pay?", right: ["within 15 days of getting the notice", "Yes: *within 15 days of receipt*."], wrong: [["by 20 August", "That was the old due date."], ["by 2 September", "That's the date of the letter."], ["any time", "There's a deadline."]] },
      { name: "if-not", question: "What may happen if he doesn't pay?", right: ["His electricity may be cut off, and reconnecting costs ₹250.", "Yes: *liable to be disconnected*."], wrong: [["He'll go to prison.", "Not in the notice."], ["Nothing.", "Read *failing which*."], ["His bill will be cancelled.", "No."]] },
    ],
    fixes: [
      { name: "plain", question: "Say it in plain English and type it: *Failing which, your supply is liable to be disconnected.* (start *If you don't pay,*)", answers: ["If you don't pay, your electricity may be cut off.", "If you don't pay, your supply may be disconnected.", "If you don't pay, your power may be cut off.", "If you don't pay, your electricity may be disconnected."], why: "*failing which* = if you don't; *liable to* = may." },
    ],
    teach: {
      prompt: "Teach it: how do you read an official letter or notice?",
      model: "Look for four things first: who it's from and its reference number, what they want you to do, by when, and what happens if you don't. Learn the formal words: hereby means by this letter, with effect from means starting on, failing which means if you don't, outstanding means not paid, and liable to means may. Check the date of the letter and when you received it. If you're not sure, call or visit with the reference number and ask, and never pay through a link without checking it's real.",
    },
    exam: {
      sort: { question: "Match the formal word to its meaning.", columns: ["not paid yet", "if you don't", "starting on"], rows: [["outstanding", 0], ["failing which", 1], ["with effect from", 2], ["overdue", 0]], why: "Formal words in plain English." },
      tap: { question: "Tap the deadline.", text: "You are requested to submit the form [within 10 days of receipt of this letter].", why: "Find the deadline first." },
      fix: { question: "Type the plain-English word for *liable to* in *liable to be fined*.", answers: ["may", "might"], why: "*liable to* = may.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "official-letters.p-four",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which four things should you find first in an official letter?",
      "options": [
        {
          "text": "the first line only",
          "feedback": "Read for the four things."
        },
        {
          "text": "who it's from, what they want, by when, what happens if you don't",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "the font, the colour, the logo, the address",
          "feedback": "No."
        },
        {
          "text": "the officer's name only",
          "feedback": "Not enough."
        }
      ]
    },
    {
      "id": "official-letters.p-outstanding",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*An amount of ₹3,460 is outstanding* means:",
      "options": [
        {
          "text": "₹3,460 is excellent",
          "feedback": "Not here."
        },
        {
          "text": "₹3,460 hasn't been paid yet",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "you've overpaid ₹3,460",
          "feedback": "No."
        },
        {
          "text": "you'll get ₹3,460",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "official-letters.p-failing",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*Failing which* means:",
      "options": [
        {
          "text": "after that",
          "feedback": "No."
        },
        {
          "text": "if you fail an exam",
          "feedback": "No."
        },
        {
          "text": "because",
          "feedback": "No."
        },
        {
          "text": "if you don't",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "official-letters.p-liable",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*Your supply is liable to be disconnected* means:",
      "options": [
        {
          "text": "it may be cut off",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "it will be upgraded",
          "feedback": "No."
        },
        {
          "text": "it's already off",
          "feedback": "No."
        },
        {
          "text": "it will certainly be cut off today",
          "feedback": "*liable to* = may."
        }
      ]
    },
    {
      "id": "official-letters.p-receipt",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*Within 15 days of receipt* counts from:",
      "options": [
        {
          "text": "the day it was printed",
          "feedback": "No."
        },
        {
          "text": "the old due date",
          "feedback": "No."
        },
        {
          "text": "the day you got the letter",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "1 January",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "official-letters.p-link",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A message says *Pay your overdue bill now* with a link. What should you do first?",
      "options": [
        {
          "text": "forward it to friends",
          "feedback": "No."
        },
        {
          "text": "check with the office, using its official number or website",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "click and pay quickly",
          "feedback": "It may be a fraud."
        },
        {
          "text": "ignore all bills forever",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "official-letters.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the deadline.",
      "text": "Please pay the amount [within 15 days of receipt of this notice].",
      "explanation": "Find the deadline first.",
      "form": "tap"
    },
    {
      "id": "official-letters.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap what happens if you don't act.",
      "text": "Pay by 20 May, failing which [a late fee of ₹100 will be charged].",
      "explanation": "The consequence.",
      "form": "tap"
    },
    {
      "id": "official-letters.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that means *not paid yet*.",
      "text": "The [overdue] amount is ₹1,240.",
      "explanation": "*overdue / outstanding*.",
      "form": "tap"
    },
    {
      "id": "official-letters.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that means *by this letter*.",
      "text": "You are [hereby] informed of the new charges.",
      "explanation": "*hereby*.",
      "form": "tap"
    },
    {
      "id": "official-letters.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the phrase that means *starting on*.",
      "text": "The new rates apply [with effect from] 1 April.",
      "explanation": "*with effect from*.",
      "form": "tap"
    },
    {
      "id": "official-letters.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the line you can ignore if you've paid.",
      "text": "Amount due: ₹980. [Kindly ignore if already paid.]",
      "explanation": "If you've paid, forget it.",
      "form": "tap"
    },
    {
      "id": "official-letters.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Match the formal word.",
      "columns": [
        "not paid yet",
        "if you don't"
      ],
      "rows": [
        {
          "label": "outstanding",
          "answer": [
            0
          ]
        },
        {
          "label": "failing which",
          "answer": [
            1
          ]
        },
        {
          "label": "overdue",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Formal words.",
      "form": "table"
    },
    {
      "id": "official-letters.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which of the four things?",
      "columns": [
        "who",
        "what they want",
        "by when"
      ],
      "rows": [
        {
          "label": "Riverside Electricity Board",
          "answer": [
            0
          ]
        },
        {
          "label": "pay ₹3,460",
          "answer": [
            1
          ]
        },
        {
          "label": "within 15 days of receipt",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "The four things.",
      "form": "table"
    },
    {
      "id": "official-letters.p-sort-d",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Match the formal word.",
      "columns": [
        "starting on",
        "may",
        "following (a rule)"
      ],
      "rows": [
        {
          "label": "with effect from",
          "answer": [
            0
          ]
        },
        {
          "label": "liable to",
          "answer": [
            1
          ]
        },
        {
          "label": "in accordance with",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Formal words in plain English.",
      "form": "table"
    },
    {
      "id": "official-letters.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the plain-English word for *liable to* in *liable to be fined*.",
      "fields": [
        {
          "answers": [
            "may",
            "might"
          ],
          "format": "text"
        }
      ],
      "explanation": "*liable to* = may.",
      "form": "fix"
    },
    {
      "id": "official-letters.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Please pay within fifteen days."
      ],
      "explanation": "A deadline.",
      "form": "fix"
    },
    {
      "id": "official-letters.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Say it in plain English and type it: *Failing which, your supply is liable to be disconnected.* (start *If you don't pay,*)",
      "fields": [
        {
          "answers": [
            "If you don't pay, your electricity may be cut off.",
            "If you don't pay, your supply may be disconnected.",
            "If you don't pay, your power may be cut off.",
            "If you don't pay, your electricity may be disconnected."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*failing which* = if you don't; *liable to* = may.",
      "form": "fix"
    },
    {
      "id": "official-letters.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the formal word that means *not paid yet* (starts with *out*).",
      "fields": [
        {
          "answers": [
            "outstanding"
          ],
          "format": "text"
        }
      ],
      "explanation": "*outstanding*.",
      "form": "fix"
    },
    {
      "id": "official-letters.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Could you explain what I need to do?"
      ],
      "explanation": "Asking about a notice.",
      "form": "fix"
    },
    {
      "id": "official-letters.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Say it in plain English and type it: *The new charges apply with effect from 1 April.* (use *start on*)",
      "fields": [
        {
          "answers": [
            "The new charges start on 1 April."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*with effect from* = starting on.",
      "form": "fix"
    },
    {
      "id": "official-letters.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Name the four things to find first in an official letter. [2]",
      "modelAnswer": "Who it's from and what they want.\nBy when, and what happens if you don't.",
      "form": "short"
    },
    {
      "id": "official-letters.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give the plain meaning of *failing which* and *liable to*. [2]",
      "modelAnswer": "Failing which means if you don't.\nLiable to means may.",
      "form": "short"
    },
    {
      "id": "official-letters.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What should you do if you don't understand an official letter? [3]",
      "modelAnswer": "Don't guess about money or legal matters.\nCall or visit with the letter and its reference number.\nAsk exactly what you need to do and how much is outstanding.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

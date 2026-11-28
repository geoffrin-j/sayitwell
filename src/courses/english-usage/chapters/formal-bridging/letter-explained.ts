import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 33 (Formal: bridging and explaining). Explaining an official letter simply.

export const letterExplained: Topic = {
  id: "letter-explained",
  ...usageLesson("letter-explained", {
    title: "Explaining an official letter in plain words",
    summary: "Turning a formal English letter into a short, plain explanation for a parent or relative: finding what it's about, what they must do, by when, and what happens if they don't; leaving out the formal padding (We wish to inform you that…, in accordance with…); keeping every number, date and amount exactly; saying clearly what you're not sure about; and writing a short note they can keep, with slips like copying the formal sentences, rounding numbers, and adding I think it's nothing.",
    workshop: "Read a formal letter, sort what matters from padding, then write a plain explanation.",
    notes: [
      {
        heading: "Find the four things",
        text: "As in Unit 28: **who it's from**, **what they want**, **by when**, **what happens if not**. Everything else is usually padding. Underline those four first.",
      },
      {
        heading: "Cut the padding",
        text: "Formal letters wrap a simple message in long phrases:\n- *We wish to inform you that…* → (cut)\n- *in accordance with the provisions of…* → (cut, or *because of the rules*)\n- *You are hereby requested to submit…* → **You need to send…**\n- *failing which, the benefit is liable to be discontinued* → **If you don't, the payments may stop.**",
      },
      {
        heading: "Keep numbers exact",
        text: "Never round or change: **₹1,240**, not *about a thousand*; **by 15 March**, not *in March*; **reference PEN/2291**, exactly. Numbers are what people act on.",
      },
      {
        heading: "Say what you're not sure about",
        text: "- **I'm not sure what *life certificate* means here. Let's call the office and ask.**\n- Never fill a gap with a guess, and never say *It's nothing* about an official letter.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- Reading the formal sentences aloud word for word\n- Rounding numbers or dates\n- Leaving out the consequence (*the payments may stop*)\n- *I think it's nothing, ignore it*\n- Guessing a word instead of asking",
      },
    ],
    sheet: {
      definitions: [
        { term: "padding", meaning: "Words that make a letter longer but add no information." },
        { term: "plain", meaning: "Simple and clear: *plain English*." },
      ],
      points: ["Who, what, by when, what if not.", "Cut the padding; keep numbers exact.", "Say what you're not sure about; ask."],
      mistakes: ["reading it word for word", "rounding numbers", "It's nothing"],
      tip: "If you're not sure, call and ask: never guess.",
    },
    read: {
      label: "A formal letter",
      title: "District Treasury: annual life certificate",
      intro: "Read this letter to a retired teacher, Mr K. Joseph. His son needs to explain it to him simply.",
      text: "District Treasury Office, Kottayam\n\nRef: PEN/2291/2026\nDate: 2 November\n\nTo: Shri K. Joseph, Retired Headmaster, Pension No. 44718\n\nSir,\n\nWe wish to inform you that, in accordance with the pension rules, all pensioners are required to submit an annual life certificate to confirm that they continue to be eligible for pension.\n\nYou are hereby requested to submit your life certificate at this office, or online through the official pension portal, on or before 30 November, along with a copy of your pension book.\n\nKindly note that failing which, the payment of pension is liable to be suspended from January until the certificate is received.\n\nThe office is open from 10 am to 4 pm, Monday to Friday.\n\nTreasury Officer",
    },
    choose: [
      { name: "do", question: "What must Mr Joseph do?", right: ["give a life certificate, with a copy of his pension book", "Yes."], wrong: [["pay a fee", "Not in the letter."], ["retire again", "No."], ["nothing", "Read *requested to submit*."]] },
      { name: "when", question: "By when?", right: ["30 November", "Yes."], wrong: [["2 November", "That's the letter's date."], ["January", "That's when payment may stop."], ["any time", "There's a deadline."]] },
      { name: "plain", question: "Best plain explanation of *failing which, the payment of pension is liable to be suspended from January*?", right: ["If you don't do it by 30 November, your pension may stop from January until you do.", "Yes: plain and complete."], wrong: [["Your pension will stop.", "Too strong and incomplete."], ["It's nothing to worry about.", "Never."], ["Failing which, liable to suspend.", "Still formal."]] },
    ],
    write: {
      task: "Write a short note (50–90 words) to your father, **Mr K. Joseph**, explaining the treasury letter in plain words: what he needs to do, how (office or online), by when, what to take, and what happens if he doesn't. Keep every number exact.",
      target: [50, 90],
      frame: [
        { label: "What it's about", hint: "*Appa, the treasury needs your yearly life certificate.*" },
        { label: "How and when", hint: "*at the office or online, by 30 November*" },
        { label: "What to take", hint: "*a copy of your pension book*" },
        { label: "If not", hint: "*If not, your pension may stop from January.*" },
      ],
      parts: [
        { label: "The deadline", pattern: /\b30 November\b/i, missing: "Give the deadline exactly: 30 November." },
        { label: "What to take", pattern: /\bpension book\b/i, missing: "Say what to take: a copy of his pension book." },
        { label: "What happens if not", pattern: /\b(?:stop|suspended|January)\b/i, missing: "Say what happens if he doesn't: the pension may stop from January." },
      ],
      checklist: ["What it's about, in one line.", "How and by when, exactly.", "What to take.", "What happens if he doesn't.", "No formal padding; no guesses."],
      model: ["Appa, the treasury sent a letter about your pension.", "Every year, you need to give them a life certificate, to show you're still entitled to your pension. You can do it at the treasury office in Kottayam (10 am to 4 pm, Monday to Friday) or online, before 30 November.", "Take a copy of your pension book.", "If it isn't done by then, your pension may stop from January until it's done. I can take you on Saturday the 15th if you like."],
    },
    teach: {
      prompt: "Teach it: how do you explain an official letter to a family member?",
      model: "First find the four things: who it's from, what they want, by when, and what happens if you don't. Cut the formal padding, like We wish to inform you that, and turn the rest into short plain sentences. Keep every number, date, amount and reference exactly, because people act on them. If you're not sure what a word means, say so and ask the office; never guess, and never say it's nothing. A short written note helps them remember.",
    },
    exam: {
      sort: { question: "Keep it or cut it?", columns: ["keep", "cut (padding)"], rows: [["by 30 November", 0], ["We wish to inform you that", 1], ["a copy of your pension book", 0], ["in accordance with the pension rules", 1]], why: "Keep what people act on." },
      tap: { question: "Tap the change that makes the explanation wrong.", text: "Appa, you need to send the certificate [sometime in December].", why: "Keep dates exact: by 30 November." },
      fix: { question: "Say it plainly and type it: *You are hereby requested to submit the form.* (start *You need to*)", answers: ["You need to send the form.", "You need to submit the form.", "You need to hand in the form."], why: "Plain." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "letter-explained.p-four",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which four things should you find first in an official letter?",
      "options": [
        {
          "text": "only the date",
          "feedback": "Not enough."
        },
        {
          "text": "who it's from, what they want, by when, what happens if not",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "the font, logo, colour, paper",
          "feedback": "No."
        },
        {
          "text": "only the signature",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "letter-explained.p-padding",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*We wish to inform you that…* is usually:",
      "options": [
        {
          "text": "a threat",
          "feedback": "No."
        },
        {
          "text": "a deadline",
          "feedback": "No."
        },
        {
          "text": "padding you can cut",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "the most important part",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "letter-explained.p-numbers",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "How should you explain amounts and dates?",
      "options": [
        {
          "text": "roughly",
          "feedback": "Never."
        },
        {
          "text": "exactly, as in the letter",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "rounded",
          "feedback": "Never."
        },
        {
          "text": "leave them out",
          "feedback": "Never."
        }
      ]
    },
    {
      "id": "letter-explained.p-unsure",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "You don't know what *life certificate* means. What do you do?",
      "options": [
        {
          "text": "guess",
          "feedback": "Never."
        },
        {
          "text": "say so, and ask the office",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "say it's nothing",
          "feedback": "Never."
        },
        {
          "text": "skip it",
          "feedback": "It matters."
        }
      ]
    },
    {
      "id": "letter-explained.p-plain",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Plain version of *failing which, the pension is liable to be suspended*?",
      "options": [
        {
          "text": "Failing which, liable.",
          "feedback": "Still formal."
        },
        {
          "text": "Your pension will stop.",
          "feedback": "Too strong."
        },
        {
          "text": "It doesn't matter.",
          "feedback": "Wrong."
        },
        {
          "text": "If you don't, your pension may stop.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "letter-explained.p-note",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why write a short note for your relative?",
      "options": [
        {
          "text": "so they can remember the key details",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "to replace the letter",
          "feedback": "Keep the letter too."
        },
        {
          "text": "it's a rule",
          "feedback": "No."
        },
        {
          "text": "to show off",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "letter-explained.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the padding.",
      "text": "[We wish to inform you that] your bill is due on 15 March.",
      "explanation": "Cut it.",
      "form": "tap"
    },
    {
      "id": "letter-explained.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the deadline.",
      "text": "Please submit the certificate [on or before 30 November].",
      "explanation": "The deadline.",
      "form": "tap"
    },
    {
      "id": "letter-explained.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the rounded number.",
      "text": "Appa, you need to pay [about a thousand rupees]. (The letter says ₹1,240.)",
      "explanation": "Keep it exact.",
      "form": "tap"
    },
    {
      "id": "letter-explained.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the dangerous advice.",
      "text": "It's from the treasury. [I think it's nothing, just ignore it.]",
      "explanation": "Never.",
      "form": "tap"
    },
    {
      "id": "letter-explained.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the consequence.",
      "text": "Submit it by 30 November. [If not, your pension may stop from January.]",
      "explanation": "What happens if not.",
      "form": "tap"
    },
    {
      "id": "letter-explained.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the honest uncertainty.",
      "text": "[I'm not sure what this word means. Let's call the office.]",
      "explanation": "Honest.",
      "form": "tap"
    },
    {
      "id": "letter-explained.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Keep or cut?",
      "columns": [
        "keep",
        "cut"
      ],
      "rows": [
        {
          "label": "by 30 November",
          "answer": [
            0
          ]
        },
        {
          "label": "We wish to inform you that",
          "answer": [
            1
          ]
        },
        {
          "label": "₹1,240",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Keep what matters.",
      "form": "table"
    },
    {
      "id": "letter-explained.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Formal or plain?",
      "columns": [
        "formal",
        "plain"
      ],
      "rows": [
        {
          "label": "You are hereby requested to submit…",
          "answer": [
            0
          ]
        },
        {
          "label": "You need to send…",
          "answer": [
            1
          ]
        },
        {
          "label": "failing which",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Plain words.",
      "form": "table"
    },
    {
      "id": "letter-explained.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good explaining or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "keeping the reference number exact",
          "answer": [
            0
          ]
        },
        {
          "label": "saying *sometime in December*",
          "answer": [
            1
          ]
        },
        {
          "label": "saying what you're not sure about",
          "answer": [
            0
          ]
        },
        {
          "label": "*It's nothing, ignore it*",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Faithful.",
      "form": "table"
    },
    {
      "id": "letter-explained.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for words that add no information.",
      "fields": [
        {
          "answers": [
            "padding"
          ],
          "format": "text"
        }
      ],
      "explanation": "*padding*.",
      "form": "fix"
    },
    {
      "id": "letter-explained.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "You need to send it by 30 November."
      ],
      "explanation": "Plain.",
      "form": "fix"
    },
    {
      "id": "letter-explained.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Say it plainly and type it: *You are hereby requested to submit the form.* (start *You need to*)",
      "fields": [
        {
          "answers": [
            "You need to send the form.",
            "You need to submit the form.",
            "You need to hand in the form."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Plain.",
      "form": "fix"
    },
    {
      "id": "letter-explained.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Say it plainly and type it: *Failing which, the pension is liable to be suspended.* (start *If you don't*)",
      "fields": [
        {
          "answers": [
            "If you don't, the pension may stop.",
            "If you don't, your pension may stop.",
            "If you don't do it, your pension may stop."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Plain.",
      "form": "fix"
    },
    {
      "id": "letter-explained.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "If you don't, your pension may stop."
      ],
      "explanation": "The consequence.",
      "form": "fix"
    },
    {
      "id": "letter-explained.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Be honest and type it: *(you don't know a word)* (start *I'm not sure*)",
      "fields": [
        {
          "answers": [
            "I'm not sure what this word means. Let's call the office.",
            "I'm not sure what this means. Let's ask the office.",
            "I'm not sure what this word means."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Honest.",
      "form": "fix"
    },
    {
      "id": "letter-explained.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What are the four things to find in an official letter? [2]",
      "modelAnswer": "Who it's from, and what they want.\nBy when, and what happens if you don't.",
      "form": "short"
    },
    {
      "id": "letter-explained.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why must numbers and dates stay exact? [2]",
      "modelAnswer": "People act on them: pay, send or go by that date.\nA rounded number or date can cause real problems.",
      "form": "short"
    },
    {
      "id": "letter-explained.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain plainly: failing which, the payment is liable to be suspended from January. [3]",
      "modelAnswer": "If you don't do it in time, there's a problem.\nThe payments may stop from January.\nThey start again once it's done.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

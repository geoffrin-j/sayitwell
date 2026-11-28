import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// General English, notes then a workshop (docs/english.md). Doubled words: return back, repeat again, reply back…

export const returnBack: Topic = {
  id: "return-back",
  ...usageLesson("return-back", {
    title: "Return back, repeat again and other doubles",
    summary: "Spotting words that repeat a meaning already in the sentence (return back, repeat again, reply back, revert back, join together, the reason is because) and cutting them, which makes writing shorter and more correct.",
    notes: [
      {
        heading: "When the meaning is already there",
        text: "Some verbs already contain *back* or *again*, so adding it says the same thing twice:\n- **return** = go or come back: *return back* → **return**\n- **repeat** = say or do again: *repeat again* → **repeat** (unless it's the third time)\n- **reply** = answer back: *reply back* → **reply**\n- **revert** = go back: *revert back* → **revert**\n- **join** = put together: *join together* → **join**\n- **enter** = go into: *enter into the room* → **enter the room**",
      },
      {
        heading: "Doubles in phrases",
        text: "- *the reason is because* → **the reason is that** (or just *because…*)\n- *each and every* → **each** or **every**\n- *free gift* → **gift**\n- *past history*, *future plans* → **history**, **plans**\n- *PIN number*, *ATM machine* (the N and M already mean *number* and *machine*): common in speech, but cut them in formal writing.",
      },
      {
        heading: "Cut and check",
        tone: "example",
        text: "*Please reply back to this email and return back the form.*\n→ **Please reply to this email and return the form.**\nRead it again: nothing is lost, and it's shorter.",
      },
      { heading: "Memory trick", tone: "tip", text: "Look for **re-** words (*return, repeat, reply, revert*): *re-* already means **again** or **back**." },
      { heading: "Common mistakes", tone: "mistake", text: "- *return back* → **return**\n- *repeat again* → **repeat**\n- *reply back* → **reply**\n- *enter into the room* → **enter the room**\n- *The reason is because…* → **The reason is that…**" },
    ],
    sheet: {
      definitions: [
        { term: "Doubled words", meaning: "Words that repeat a meaning already in the sentence: return back, repeat again." },
      ],
      points: ["re- words already mean back or again.", "the reason is that (not because).", "Cut doubles: shorter and more correct."],
      mistakes: ["return back", "repeat again", "reply back", "enter into the room", "the reason is because"],
      tip: "*re-* = again / back: don't add *back* or *again*.",
    },
    choose: [
      { name: "return", question: "Which is correct?", right: ["Please return the book by Friday.", "Yes."], wrong: [["Please return back the book by Friday.", "*return* already means give back."], ["Please return again the book by Friday.", "Doubled."], ["Please back return the book by Friday.", "Wrong."]] },
      { name: "reason", question: "Which is correct?", right: ["The reason I'm late is that the bus broke down.", "Yes."], wrong: [["The reason I'm late is because the bus broke down.", "*reason* and *because* say the same thing."], ["The reason why I'm late is because the bus broke down.", "Doubled."], ["Because the reason I'm late is the bus.", "Confused."]] },
    ],
    message: {
      prompt: "Here's an email. Tap every sentence with a **doubled-word** mistake. There are 4.",
      segments: [
        ok("Dear Mr Okoro,", "Correct.", true),
        err(1, "Thank you for your email; I am sorry I did not reply back sooner.", "Mistake: **reply** (not *reply back*)."),
        err(2, "I will return back the signed form tomorrow.", "Mistake: **return** the signed form."),
        ok("I have read the instructions carefully.", "Correct."),
        err(3, "Could you please repeat again the time of the meeting?", "Mistake: **repeat** the time (unless it's the third time).", true),
        err(4, "The reason I missed it last week is because I was ill.", "Mistake: **The reason… is that** I was ill."),
      ],
      ideas: ["reply back → reply", "return back → return", "repeat again → repeat", "the reason is because → that"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *We will return back home on Sunday.*", answers: ["We will return home on Sunday.", "We'll return home on Sunday."], why: "*return* already means come back." },
      { name: "fix2", question: "Correct the sentence and type it: *Please enter into the room quietly.*", answers: ["Please enter the room quietly."], why: "*enter* already means go into." },
    ],
    teach: {
      prompt: "Teach it: what is wrong with 'return back' and 'repeat again'?",
      model: "They say the same thing twice. Return already means go or come back, repeat means say or do again, reply means answer back, and enter means go into, so adding back, again or into is unnecessary. Words starting with re- often already contain the idea of again or back. In phrases, say 'the reason is that' rather than 'the reason is because'. Cutting doubles makes writing shorter and more correct.",
    },
    exam: {
      sort: { question: "Correct or doubled?", columns: ["Correct", "Doubled"], rows: [["Please reply soon.", 0], ["Let's join together the two pieces.", 1], ["She returned to her village.", 0], ["Can you repeat again your name?", 1]], why: "join together, repeat again: doubled." },
      tap: { question: "Tap the extra word.", text: "The flight will return [back] to the airport.", why: "*return* already means go back." },
      fix: { question: "Correct the sentence and type it: *I will reply back to you later.*", answers: ["I will reply to you later.", "I'll reply to you later."], why: "*reply* already means answer back." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "return-back.p-return",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Please ___ the form by Friday.",
      "options": [
        {
          "text": "return again",
          "feedback": "Doubled."
        },
        {
          "text": "back return",
          "feedback": "Wrong."
        },
        {
          "text": "return back",
          "feedback": "*return* already means give back."
        },
        {
          "text": "return",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "return-back.p-reply",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "I'll ___ to your message tonight.",
      "options": [
        {
          "text": "reply",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "reply back",
          "feedback": "*reply* already means answer back."
        },
        {
          "text": "reply again back",
          "feedback": "Wrong."
        },
        {
          "text": "back reply",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "return-back.p-repeat",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Could you ___ the question? I didn't hear it.",
      "options": [
        {
          "text": "repeat again",
          "feedback": "*repeat* already means say again."
        },
        {
          "text": "repeat back again",
          "feedback": "Wrong."
        },
        {
          "text": "repeat",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "again repeat",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "return-back.p-enter",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "He ___ the room quietly.",
      "options": [
        {
          "text": "entered",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "entered inside",
          "feedback": "Doubled."
        },
        {
          "text": "entered in",
          "feedback": "No *in*."
        },
        {
          "text": "entered into",
          "feedback": "*enter* already means go into."
        }
      ]
    },
    {
      "id": "return-back.p-reason",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is best?",
      "options": [
        {
          "text": "The reason I left is because I was tired.",
          "feedback": "*reason… because* doubles the idea."
        },
        {
          "text": "Because the reason I left was tired.",
          "feedback": "Confused."
        },
        {
          "text": "The reason why I left is because I was tired.",
          "feedback": "Doubled."
        },
        {
          "text": "The reason I left is that I was tired.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "return-back.p-join",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Join the two ropes.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Join together both two ropes.",
          "feedback": "Doubled twice."
        },
        {
          "text": "Together join the two ropes.",
          "feedback": "Wrong."
        },
        {
          "text": "Join together the two ropes.",
          "feedback": "*join* already means put together."
        }
      ]
    },
    {
      "id": "return-back.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the extra word.",
      "text": "We will return [back] next week.",
      "explanation": "*return*.",
      "form": "tap"
    },
    {
      "id": "return-back.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the extra word.",
      "text": "Please reply [back] soon.",
      "explanation": "*reply*.",
      "form": "tap"
    },
    {
      "id": "return-back.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the extra word.",
      "text": "Can you repeat that [again] slowly?",
      "explanation": "*repeat that*.",
      "form": "tap"
    },
    {
      "id": "return-back.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the extra word.",
      "text": "The thief entered [into] the house at night.",
      "explanation": "*entered the house*.",
      "form": "tap"
    },
    {
      "id": "return-back.p-tap-d1",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two extra words.",
      "text": "I'll return [back] the book and revert [back] to the old plan.",
      "explanation": "*return*; *revert*.",
      "form": "tap"
    },
    {
      "id": "return-back.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the extra word.",
      "text": "The reason is [because] the shop was closed.",
      "explanation": "*The reason is that…*",
      "form": "tap"
    },
    {
      "id": "return-back.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Correct or doubled?",
      "columns": [
        "Correct",
        "Doubled"
      ],
      "rows": [
        {
          "label": "return back",
          "answer": [
            1
          ]
        },
        {
          "label": "return",
          "answer": [
            0
          ]
        },
        {
          "label": "reply back",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "*re-* already means back.",
      "form": "table"
    },
    {
      "id": "return-back.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Correct or doubled?",
      "columns": [
        "Correct",
        "Doubled"
      ],
      "rows": [
        {
          "label": "join the pieces",
          "answer": [
            0
          ]
        },
        {
          "label": "enter into the hall",
          "answer": [
            1
          ]
        },
        {
          "label": "each and every student",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Cut doubles.",
      "form": "table"
    },
    {
      "id": "return-back.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Correct or doubled?",
      "columns": [
        "Correct",
        "Doubled"
      ],
      "rows": [
        {
          "label": "The reason is that it rained.",
          "answer": [
            0
          ]
        },
        {
          "label": "a free gift",
          "answer": [
            1
          ]
        },
        {
          "label": "future plans",
          "answer": [
            1
          ]
        },
        {
          "label": "She revised the essay.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "*gift*, *plans* are enough.",
      "form": "table"
    },
    {
      "id": "return-back.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *I returned back home late.*",
      "fields": [
        {
          "answers": [
            "I returned home late."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*returned*.",
      "form": "fix"
    },
    {
      "id": "return-back.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *He didn't reply back.*",
      "fields": [
        {
          "answers": [
            "He didn't reply."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*reply*.",
      "form": "fix"
    },
    {
      "id": "return-back.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *Please repeat again your address.*",
      "fields": [
        {
          "answers": [
            "Please repeat your address."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*repeat*.",
      "form": "fix"
    },
    {
      "id": "return-back.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *We entered into the museum at ten.*",
      "fields": [
        {
          "answers": [
            "We entered the museum at ten."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*entered*.",
      "form": "fix"
    },
    {
      "id": "return-back.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *The reason I'm late is because I missed the bus.*",
      "fields": [
        {
          "answers": [
            "The reason I'm late is that I missed the bus."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*is that*.",
      "form": "fix"
    },
    {
      "id": "return-back.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *Each and every student must return back the books.*",
      "fields": [
        {
          "answers": [
            "Every student must return the books."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Every* (or *Each*); *return*.",
      "form": "fix"
    },
    {
      "id": "return-back.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why is *return back* wrong? [2]",
      "modelAnswer": "Return already means come back or give back.\nAdding back repeats the meaning, so just say return.",
      "form": "short"
    },
    {
      "id": "return-back.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two more doubled phrases like *return back*, with corrections. [2]",
      "modelAnswer": "Repeat again should be repeat, and reply back should be reply.\nEnter into the room should be enter the room.",
      "form": "short"
    },
    {
      "id": "return-back.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain what is wrong with *The reason why I left is because I was ill*, and correct it. [3]",
      "modelAnswer": "Reason and because both express the cause, so the idea is doubled.\nWhy is also unnecessary after reason.\nCorrect: The reason I left is that I was ill.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

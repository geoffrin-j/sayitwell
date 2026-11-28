import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 39 (Formal: studying and finding work). After the interview: thanks, offers, rejection.

export const afterInterview: Topic = {
  id: "after-interview",
  ...usageLesson("after-interview", {
    title: "After the interview: thanks, offers and rejection",
    summary: "What to write once the interview is over: a short thank-you email the same day (Thank you for meeting me today. I enjoyed hearing about…), a polite follow-up if you hear nothing by the date they gave, accepting an offer in writing and confirming the details (start date, salary, documents), declining an offer kindly (Thank you for the offer. After careful thought, I've decided to accept another role), and replying to a rejection with grace and a request for feedback (Would you be able to share any feedback?), with slips like Kindly let me know the status, ignoring an offer you don't want, and angry replies to rejection.",
    workshop: "Choose good lines for each situation, then reply to a rejection.",
    notes: [
      {
        heading: "Thank you, the same day",
        text: "- **Thank you for meeting me today. I enjoyed hearing about the new critical care unit, and I'm even more interested in the role.**\nShort, specific, sent the same day.",
      },
      {
        heading: "Following up",
        text: "If they said *You'll hear by Friday* and you haven't:\n- **I'm writing to follow up on my interview for the staff nurse role on 3 March. Is there any update on the next steps?**\nNot *Kindly let me know the status.*",
      },
      {
        heading: "Accepting or declining an offer",
        text: "- **Accept**: **I'm delighted to accept the offer of Staff Nurse, starting on 1 April, at ₹45,000 a month. Please let me know which documents you need.**\n- **Decline, kindly**: **Thank you very much for the offer. After careful thought, I've decided to accept another role that's closer to home. I really appreciated your time.**\nNever just ignore an offer.",
      },
      {
        heading: "Handling rejection",
        text: "It hurts, but a gracious reply leaves the door open:\n- **Thank you for letting me know. I'm disappointed, but I enjoyed learning about the hospital. Would you be able to share any feedback that could help me in future applications? I'd be glad to be considered for future roles.**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- No thank-you after the interview\n- *Kindly let me know the status* → **Is there any update on the next steps?**\n- Ignoring an offer you don't want\n- An angry reply to a rejection\n- Accepting by phone only: **confirm in writing**",
      },
    ],
    sheet: {
      definitions: [
        { term: "offer", meaning: "A formal invitation to take a job." },
        { term: "decline", meaning: "Say no politely." },
      ],
      points: ["Thank-you email the same day.", "Follow up politely after the given date.", "Accept in writing with details; decline kindly; reply to rejection with grace."],
      mistakes: ["Kindly let me know the status", "ignoring an offer", "angry replies"],
      tip: "A gracious no keeps the door open.",
    },
    choose: [
      { name: "thanks", question: "Best thank-you line after an interview?", right: ["Thank you for meeting me today. I enjoyed hearing about the new unit.", "Yes: specific."], wrong: [["Kindly select me.", "Pushy."], ["Thanks.", "Too short."], ["When will I get the job?", "Too soon and pushy."]] },
      { name: "decline", question: "You've accepted another job. Best reply to the second offer?", right: ["Thank you very much for the offer. After careful thought, I've decided to accept another role.", "Yes."], wrong: [["ignore it", "Never."], ["Not interested.", "Too blunt."], ["Your offer was too low anyway.", "Unkind."]] },
      { name: "reject", question: "You weren't selected. Best reply?", right: ["Thank you for letting me know. Would you be able to share any feedback?", "Yes: gracious."], wrong: [["Your process was unfair!", "Angry."], ["(no reply)", "A reply keeps the door open."], ["Please reconsider, I need this job.", "Not helpful."]] },
    ],
    write: {
      task: "You weren't selected for the **Staff Nurse role at CareFirst Hospitals** (interview on **3 March**). Write a short, gracious reply (50–90 words) to **Ms Rao**: thank her, say you're disappointed but enjoyed learning about the hospital, ask for feedback, and say you'd like to be considered for future roles.",
      target: [50, 90],
      work: true,
      frame: [
        { label: "Thanks", hint: "*Thank you for letting me know.*" },
        { label: "Feeling, briefly", hint: "*I'm disappointed, but…*" },
        { label: "Feedback", hint: "*Would you be able to share any feedback…?*" },
        { label: "Future", hint: "*I'd be glad to be considered for…*" },
      ],
      parts: [
        { label: "Thanks", pattern: /\bthank you for letting me know\b/i, missing: "Start with *Thank you for letting me know.*" },
        { label: "Feedback", pattern: /\bfeedback\b/i, missing: "Ask for feedback." },
        { label: "Future roles", pattern: /\bfuture\b/i, missing: "Say you'd like to be considered for future roles." },
      ],
      checklist: ["Thanks first.", "Disappointment, briefly and calmly.", "A request for feedback.", "Interest in future roles.", "No anger, no begging."],
      model: ["Dear Ms Rao,", "Thank you for letting me know about the Staff Nurse role. I'm disappointed, but I really enjoyed learning about the new critical care unit during my interview on 3 March.", "Would you be able to share any feedback that could help me in future applications?", "I'd be glad to be considered for future roles at CareFirst.", "Best regards,\nAnu Thomas"],
    },
    teach: {
      prompt: "Teach it: what should you write after a job interview?",
      model: "Send a short, specific thank-you email the same day. If you hear nothing by the date they gave, follow up politely: Is there any update on the next steps? Accept an offer in writing and confirm the role, start date and salary. Decline other offers kindly instead of ignoring them. If you're rejected, thank them, say you're disappointed but enjoyed learning about them, ask for feedback, and ask to be considered for future roles. Never reply angrily.",
    },
    exam: {
      sort: { question: "Good or not?", columns: ["good", "not good"], rows: [["a thank-you email the same day", 0], ["ignoring an offer", 1], ["asking for feedback after a rejection", 0], ["an angry reply", 1]], why: "Professional and gracious." },
      tap: { question: "Tap the line to change.", text: "Dear Ms Rao, [kindly let me know the status] of my application.", why: "*Is there any update on the next steps?*" },
      fix: { question: "Type the word: say no politely to an offer.", answers: ["decline"], why: "*decline*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "after-interview.p-thanks",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "When should you send a thank-you email?",
      "options": [
        {
          "text": "only if you get the job",
          "feedback": "Send one anyway."
        },
        {
          "text": "never",
          "feedback": "Send one."
        },
        {
          "text": "the same day",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "next month",
          "feedback": "Too late."
        }
      ]
    },
    {
      "id": "after-interview.p-followup",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best follow-up line?",
      "options": [
        {
          "text": "Kindly let me know the status.",
          "feedback": "Old-fashioned."
        },
        {
          "text": "Why haven't you called?",
          "feedback": "Rude."
        },
        {
          "text": "Is there any update on the next steps?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Reply now.",
          "feedback": "Rude."
        }
      ]
    },
    {
      "id": "after-interview.p-accept",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Accepting an offer, you should:",
      "options": [
        {
          "text": "only say OK by phone",
          "feedback": "Confirm in writing."
        },
        {
          "text": "ask for a holiday first",
          "feedback": "No."
        },
        {
          "text": "confirm in writing with the role, start date and salary",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "say nothing",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "after-interview.p-decline",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "You've accepted another job. The second offer should be:",
      "options": [
        {
          "text": "declined kindly, with thanks",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "ignored",
          "feedback": "Never."
        },
        {
          "text": "accepted too",
          "feedback": "No."
        },
        {
          "text": "criticised",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "after-interview.p-reject",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Best reply to a rejection?",
      "options": [
        {
          "text": "(no reply)",
          "feedback": "Reply."
        },
        {
          "text": "Your process was unfair!",
          "feedback": "Angry."
        },
        {
          "text": "Thank you for letting me know. Would you be able to share any feedback?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Please reconsider, I need it.",
          "feedback": "Not helpful."
        }
      ]
    },
    {
      "id": "after-interview.p-door",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why reply graciously to a rejection?",
      "options": [
        {
          "text": "It doesn't matter.",
          "feedback": "It does."
        },
        {
          "text": "To change their mind today.",
          "feedback": "Unlikely."
        },
        {
          "text": "It keeps the door open for future roles.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's a rule.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "after-interview.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the specific thanks.",
      "text": "Thank you for meeting me. [I enjoyed hearing about the new unit.]",
      "explanation": "Specific.",
      "form": "tap"
    },
    {
      "id": "after-interview.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the old-fashioned line.",
      "text": "Dear Ms Rao, [kindly let me know the status].",
      "explanation": "*Is there any update…?*",
      "form": "tap"
    },
    {
      "id": "after-interview.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the acceptance details.",
      "text": "I'm delighted to accept, [starting on 1 April at ₹45,000 a month].",
      "explanation": "Details.",
      "form": "tap"
    },
    {
      "id": "after-interview.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the kind decline.",
      "text": "[After careful thought, I've decided to accept another role.]",
      "explanation": "Kind.",
      "form": "tap"
    },
    {
      "id": "after-interview.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the request for feedback.",
      "text": "I'm disappointed. [Would you be able to share any feedback?]",
      "explanation": "Feedback.",
      "form": "tap"
    },
    {
      "id": "after-interview.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the angry reply.",
      "text": "Thank you for letting me know. [Your interview was unfair.]",
      "explanation": "Stay gracious.",
      "form": "tap"
    },
    {
      "id": "after-interview.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Good or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "a thank-you the same day",
          "answer": [
            0
          ]
        },
        {
          "label": "ignoring an offer",
          "answer": [
            1
          ]
        },
        {
          "label": "asking for feedback",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "after-interview.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which situation?",
      "columns": [
        "thanking",
        "accepting",
        "declining"
      ],
      "rows": [
        {
          "label": "Thank you for meeting me today.",
          "answer": [
            0
          ]
        },
        {
          "label": "I'm delighted to accept.",
          "answer": [
            1
          ]
        },
        {
          "label": "I've decided to accept another role.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Situations.",
      "form": "table"
    },
    {
      "id": "after-interview.p-sort-d",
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
          "label": "confirming an offer in writing",
          "answer": [
            0
          ]
        },
        {
          "label": "an angry reply to rejection",
          "answer": [
            1
          ]
        },
        {
          "label": "asking to be considered for future roles",
          "answer": [
            0
          ]
        },
        {
          "label": "Kindly let me know the status",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Professional.",
      "form": "table"
    },
    {
      "id": "after-interview.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word: say no politely.",
      "fields": [
        {
          "answers": [
            "decline"
          ],
          "format": "text"
        }
      ],
      "explanation": "*decline*.",
      "form": "fix"
    },
    {
      "id": "after-interview.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Thank you for meeting me today."
      ],
      "explanation": "Thanks.",
      "form": "fix"
    },
    {
      "id": "after-interview.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Follow up politely and type it: *Kindly let me know the status.* (start *Is there any*)",
      "fields": [
        {
          "answers": [
            "Is there any update on the next steps?",
            "Is there any update?",
            "Is there any update on my application?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Polite.",
      "form": "fix"
    },
    {
      "id": "after-interview.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Reply to a rejection and type it: (start *Thank you for letting me know*)",
      "fields": [
        {
          "answers": [
            "Thank you for letting me know.",
            "Thank you for letting me know. Would you be able to share any feedback?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Gracious.",
      "form": "fix"
    },
    {
      "id": "after-interview.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Would you be able to share any feedback?"
      ],
      "explanation": "Feedback.",
      "form": "fix"
    },
    {
      "id": "after-interview.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Decline kindly and type it: (start *Thank you very much for the offer*)",
      "fields": [
        {
          "answers": [
            "Thank you very much for the offer, but I've decided to accept another role.",
            "Thank you very much for the offer. After careful thought, I've decided to accept another role.",
            "Thank you very much for the offer."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Kind.",
      "form": "fix"
    },
    {
      "id": "after-interview.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What should a thank-you email after an interview include? [2]",
      "modelAnswer": "Thanks for their time.\nOne specific thing you enjoyed hearing about.",
      "form": "short"
    },
    {
      "id": "after-interview.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How should you decline a job offer? [2]",
      "modelAnswer": "Thank them for the offer.\nSay kindly that you've accepted another role; never ignore it.",
      "form": "short"
    },
    {
      "id": "after-interview.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "How should you reply to a rejection? [3]",
      "modelAnswer": "Thank them for letting you know.\nSay briefly that you're disappointed but enjoyed learning about them.\nAsk for feedback and to be considered for future roles.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

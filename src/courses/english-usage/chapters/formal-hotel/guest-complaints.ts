import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 42 (Work pack: hotels and hospitality). Putting guest problems right.

export const guestComplaints: Topic = {
  id: "guest-complaints",
  ...usageLesson("guest-complaints", {
    title: "Guest complaints: putting things right",
    summary: "Handling the problems guests bring to the desk or the table, in a hotel, a restaurant or a resort: listening fully, apologising for the experience, offering a fix you're allowed to give now (a room move, maintenance in 15 minutes, a fresh dish, something on the house), knowing when to bring in the duty manager (refunds, very angry guests, safety), moving a loud conversation out of the lobby, checking back later, and replying to a bad online review calmly, with slips like Calm down, sir, Other guests are not complaining, Kindly adjust, and promising a refund you can't approve.",
    workshop: "Choose the best replies to unhappy guests, then put a problem right with the coach.",
    notes: [
      {
        heading: "Listen, apologise, act",
        text: "Three steps work in every hotel and restaurant:\n1. **Listen** to the whole problem, without interrupting.\n2. **Apologise for the experience**: **I'm so sorry about the noise.**\n3. **Say what you'll do, now**: **Let me see what I can do right away.**\nGuests forgive a problem; they don't forgive being ignored.",
      },
      {
        heading: "Fixes you can offer",
        text: "Offer what you're **allowed** to give, and say when:\n- **I can move you to a quieter room on the fifth floor right now.**\n- **I'll send someone from maintenance to look at the air conditioning within 15 minutes.**\n- **I'll ask the kitchen to make you a fresh one.**\n- **The dessert is on the house tonight.** (free: the hotel pays, if your manager allows it)",
      },
      {
        heading: "Bringing in the duty manager",
        text: "Some things need a senior person: **money and refunds**, a guest who stays very angry, anything about **safety**, or anything you aren't allowed to decide.\n- **I'd like to bring in our duty manager, Mr Thomas, who can look at this with you.**\n- If voices are rising in the lobby: **Shall we sit down over here, where it's quieter?**\nNot *Go to the manager* or *Not my problem*: you stay with the guest until the manager arrives.",
      },
      {
        heading: "Check back, and online reviews",
        text: "- Later: **I'm calling to check the new room is quieter. Is everything all right now?**\n- A bad online review: thank them, apologise for the specific problem, say what you've changed, and invite them back. Never argue, and never share a guest's private details.\n*Thank you for your feedback. We're sorry the air conditioning failed during your stay; we've now replaced the unit in that room. We hope to welcome you again.*",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Calm down, sir* → **I'm so sorry about this.**\n- *Other guests are not complaining* → never compare\n- *Kindly adjust* → **I'm sorry. Here's what I can do.**\n- Promising a refund you can't approve → **Let me bring in the duty manager.**\n- Arguing in front of other guests\n- Forgetting to check back",
      },
    ],
    sheet: {
      definitions: [
        { term: "duty manager", meaning: "The senior manager in charge during a shift." },
        { term: "on the house", meaning: "Free: the hotel or restaurant pays." },
        { term: "maintenance", meaning: "The team that repairs things in a building." },
      ],
      points: ["Listen, apologise for the experience, act now.", "Offer only what you're allowed to; say when.", "Money, safety or a very angry guest: the duty manager."],
      mistakes: ["Calm down, sir.", "Other guests are not complaining.", "Kindly adjust."],
      tip: "Always check back: a call later turns a complaint into a good review.",
    },
    choose: [
      { name: "noise", question: "A guest says their room is too noisy to sleep. You have a quiet room free. Best reply?", right: ["I'm so sorry. I can move you to a quieter room on the fifth floor right now.", "Yes: sorry plus a fix, now."], wrong: [["Other guests are not complaining.", "Never compare."], ["Kindly adjust tonight.", "No fix."], ["It's a city, sir.", "Dismissive."]] },
      { name: "refund", question: "A guest demands a full refund. You aren't allowed to approve refunds. Best reply?", right: ["I understand. Let me bring in our duty manager, who can look at the bill with you.", "Yes: honest, and you stay with them."], wrong: [["Okay, full refund.", "You can't promise that."], ["No refunds.", "Too blunt."], ["Go to the manager.", "Stay with the guest."]] },
      { name: "review", question: "Best start to a reply to a bad online review?", right: ["Thank you for your feedback. We're sorry the air conditioning failed during your stay.", "Yes: thanks and a specific apology."], wrong: [["You are lying.", "Never argue."], ["Other guests loved it.", "Never compare."], ["Mr Kumar in room 210 was rude.", "Never share guests' details."]] },
    ],
    talk: {
      task: "A guest comes to the front desk, upset. Listen, then respond: apologise, offer a fix you can give now, and say when you'll check back.",
      seconds: [20, 60],
      ask: [
        "Guest: The air conditioning in room 210 isn't working, and it's so hot that my children can't sleep. This is the second time I've come down!",
      ],
      cues: [
        { label: "Apologise", hint: "*I'm so sorry, especially as…*" },
        { label: "A fix, now", hint: "*I can move your family to… right now.*" },
        { label: "Help", hint: "*I'll send someone up to help with your bags.*" },
        { label: "Check back", hint: "*I'll call your new room in ten minutes…*" },
      ],
      parts: [
        { label: "An apology", pattern: /\b(?:I'm (?:so |really |very )?sorry|I am (?:so |really |very )?sorry|apologise)\b/i, missing: "Apologise for the experience: *I'm so sorry…*" },
        { label: "A fix", pattern: /\b(?:move|send|fix|repair|change)\b/i, missing: "Offer a fix you can give now: *I can move you to…*" },
        { label: "Checking back", pattern: /\b(?:call|check)\b[^.]*\b(?:minutes|an hour|later|tonight)\b/i, missing: "Say when you'll check back: *I'll call you in ten minutes.*" },
      ],
      checklist: ["I didn't argue or say *calm down*.", "I apologised for the experience.", "I offered a fix I'm allowed to give.", "I said when I'll check back."],
      model: [
        "I'm so sorry, especially as this is the second time you've had to come down.",
        "I can move your family to room 412 right now. It's the same type of room, and the air conditioning there was checked this morning.",
        "I'll send someone up with you to help with your bags, and I'll call your new room in ten minutes to make sure everything is fine.",
      ],
    },
    teach: {
      prompt: "Teach it: how do you handle a guest's complaint in a hotel?",
      model: "Listen to the whole problem without interrupting, then apologise for the experience. Offer a fix you're allowed to give, and say when: a room move now, or maintenance within 15 minutes. If it's about money, safety or the guest stays very angry, bring in the duty manager, and stay with the guest until they arrive. Never say calm down or compare them with other guests. Check back later to make sure it's fixed. When you reply to a bad review online, thank them, apologise for the specific problem and say what you've changed.",
    },
    exam: {
      sort: { question: "Good reply to a complaint or not?", columns: ["good", "not good"], rows: [["I'm so sorry about this.", 0], ["Calm down, sir.", 1], ["Let me bring in our duty manager.", 0], ["Other guests are not complaining.", 1]], why: "Calm, sorry and helpful." },
      tap: { question: "Tap the reply that makes it worse.", text: "Guest: My soup is cold. Server: [Kindly adjust, madam.]", why: "*I'm so sorry. I'll ask the kitchen to make you a fresh one.*" },
      fix: { question: "Make it calming and type it: *Calm down, sir.* (start *I'm so sorry*)", answers: ["I'm so sorry about this.", "I'm so sorry about this, sir.", "I'm so sorry.", "I'm so sorry about the problem."], why: "*I'm so sorry about this.*" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "guest-complaints.p-first",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A guest complains. First step?",
      "options": [
        {
          "text": "say *calm down*",
          "feedback": "Never."
        },
        {
          "text": "listen to the whole problem",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "explain the rules",
          "feedback": "Listen first."
        },
        {
          "text": "call security",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "guest-complaints.p-fix",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is a fix you can offer now?",
      "options": [
        {
          "text": "I can move you to a quieter room right now.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Kindly adjust.",
          "feedback": "No fix."
        },
        {
          "text": "Maybe tomorrow.",
          "feedback": "Vague."
        },
        {
          "text": "Other guests are fine.",
          "feedback": "Never compare."
        }
      ]
    },
    {
      "id": "guest-complaints.p-manager",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "When should you bring in the duty manager?",
      "options": [
        {
          "text": "only at night",
          "feedback": "No."
        },
        {
          "text": "never",
          "feedback": "Sometimes you must."
        },
        {
          "text": "for every small request",
          "feedback": "Not needed."
        },
        {
          "text": "for refunds, safety or a very angry guest",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "guest-complaints.p-house",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*On the house* means:",
      "options": [
        {
          "text": "delivered to your house",
          "feedback": "No."
        },
        {
          "text": "expensive",
          "feedback": "No."
        },
        {
          "text": "in the building",
          "feedback": "No."
        },
        {
          "text": "free: the hotel pays",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "guest-complaints.p-lobby",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Voices are rising in the lobby. You say:",
      "options": [
        {
          "text": "Shall we sit down over here, where it's quieter?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Calm down!",
          "feedback": "Never."
        },
        {
          "text": "Leave the hotel.",
          "feedback": "No."
        },
        {
          "text": "Don't shout here.",
          "feedback": "Rude."
        }
      ]
    },
    {
      "id": "guest-complaints.p-review",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Replying to a bad online review, never:",
      "options": [
        {
          "text": "say what you've changed",
          "feedback": "Do that."
        },
        {
          "text": "share the guest's private details",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "apologise",
          "feedback": "Do that."
        },
        {
          "text": "thank them",
          "feedback": "Do that."
        }
      ]
    },
    {
      "id": "guest-complaints.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the line that makes it worse.",
      "text": "Guest: My room is noisy. Receptionist: [Calm down, sir.]",
      "explanation": "*I'm so sorry about the noise.*",
      "form": "tap"
    },
    {
      "id": "guest-complaints.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the apology.",
      "text": "[I'm so sorry about the noise.] Let me see what I can do.",
      "explanation": "Apology.",
      "form": "tap"
    },
    {
      "id": "guest-complaints.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the fix with a time.",
      "text": "[I'll send someone from maintenance within 15 minutes.]",
      "explanation": "Fix and time.",
      "form": "tap"
    },
    {
      "id": "guest-complaints.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the comparison to avoid.",
      "text": "Sorry, but [other guests are not complaining].",
      "explanation": "Never compare.",
      "form": "tap"
    },
    {
      "id": "guest-complaints.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the promise you may not be allowed to make.",
      "text": "[I'll give you a full refund.] Let me just check.",
      "explanation": "Bring in the duty manager.",
      "form": "tap"
    },
    {
      "id": "guest-complaints.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the check-back.",
      "text": "[I'm calling to check the new room is quieter.]",
      "explanation": "Checking back.",
      "form": "tap"
    },
    {
      "id": "guest-complaints.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Good reply or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "I'm so sorry about this.",
          "answer": [
            0
          ]
        },
        {
          "label": "Calm down, sir.",
          "answer": [
            1
          ]
        },
        {
          "label": "Let me see what I can do.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Calm and kind.",
      "form": "table"
    },
    {
      "id": "guest-complaints.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "You, or the duty manager?",
      "columns": [
        "you",
        "duty manager"
      ],
      "rows": [
        {
          "label": "extra towels",
          "answer": [
            0
          ]
        },
        {
          "label": "a full refund",
          "answer": [
            1
          ]
        },
        {
          "label": "a room move to a free room",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Authority.",
      "form": "table"
    },
    {
      "id": "guest-complaints.p-sort-d",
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
          "label": "checking back later",
          "answer": [
            0
          ]
        },
        {
          "label": "arguing in front of guests",
          "answer": [
            1
          ]
        },
        {
          "label": "thanking a reviewer",
          "answer": [
            0
          ]
        },
        {
          "label": "Kindly adjust.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "guest-complaints.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the missing word: the senior manager in charge during a shift. *the ___ manager*",
      "fields": [
        {
          "answers": [
            "duty"
          ],
          "format": "text"
        }
      ],
      "explanation": "*duty manager*.",
      "form": "fix"
    },
    {
      "id": "guest-complaints.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I'm so sorry about the noise."
      ],
      "explanation": "Apology.",
      "form": "fix"
    },
    {
      "id": "guest-complaints.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it calming and type it: *Calm down, sir.* (start *I'm so sorry*)",
      "fields": [
        {
          "answers": [
            "I'm so sorry about this.",
            "I'm so sorry.",
            "I'm so sorry about this, sir."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Calming.",
      "form": "fix"
    },
    {
      "id": "guest-complaints.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Offer a fix and type it: *Kindly adjust.* (start *I can move you*)",
      "fields": [
        {
          "answers": [
            "I can move you to a quieter room right now.",
            "I can move you to another room right now.",
            "I can move you to a quieter room."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "A fix.",
      "form": "fix"
    },
    {
      "id": "guest-complaints.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Let me bring in our duty manager."
      ],
      "explanation": "Help.",
      "form": "fix"
    },
    {
      "id": "guest-complaints.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Bring in help and type it: *Go to the manager.* (start *Let me bring in*)",
      "fields": [
        {
          "answers": [
            "Let me bring in our duty manager.",
            "Let me bring in our duty manager, who can help.",
            "Let me bring in the duty manager."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Stay with them.",
      "form": "fix"
    },
    {
      "id": "guest-complaints.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What are the first steps with a guest's complaint? [2]",
      "modelAnswer": "Listen to the whole problem without interrupting.\nApologise for the experience and act now.",
      "form": "short"
    },
    {
      "id": "guest-complaints.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "When should you bring in the duty manager? [2]",
      "modelAnswer": "For money, refunds or anything about safety.\nWhen a guest stays very angry or you can't decide.",
      "form": "short"
    },
    {
      "id": "guest-complaints.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "How should you reply to a bad online review? [3]",
      "modelAnswer": "Thank them for their feedback, calmly.\nApologise for the specific problem they had.\nSay what you've changed, and invite them back.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

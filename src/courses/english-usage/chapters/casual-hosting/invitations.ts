import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 41 (Casual: hosting and later life). Invitations and replies (RSVPs).

export const invitations: Topic = {
  id: "invitations",
  ...usageLesson("invitations", {
    title: "Invitations and replies",
    summary: "Inviting people and replying, casually and formally: a casual invitation (We're having a few friends over on Saturday for dinner. Would you like to come?), a formal invitation card (Mr and Mrs Joseph request the pleasure of your company at…), what RSVP means (please reply), replying yes or no quickly and clearly, saying no kindly with a reason (We'd love to, but we're away that weekend), asking what to bring (Can I bring anything?), checking details (Is it OK if I bring my husband?), and slips like replying Maybe and then not coming, I will try to come (when you won't), never replying to an RSVP, and bringing extra guests without asking.",
    workshop: "Sort casual and formal invitation lines, then reply to a formal invitation.",
    notes: [
      {
        heading: "Casual invitations",
        text: "- **We're having a few friends over on Saturday for dinner. Would you like to come?**\n- **Are you free on Sunday? We're going to the beach.**\nInclude **what, when, where** and, if needed, **what to bring**.",
      },
      {
        heading: "Formal invitations",
        text: "Wedding and function cards often say:\n- *Mr and Mrs Joseph request the pleasure of your company at the marriage of their daughter…*\n- **RSVP** (from French: *please reply*) **by 10 May** to…\nAn RSVP means **reply, yes or no, by that date**: the hosts are counting chairs and plates.",
      },
      {
        heading: "Replying",
        text: "- **Yes**: **Thank you for the invitation! We'd love to come.** / **Can I bring anything?**\n- **No, kindly**: **Thank you so much for inviting us. We'd love to, but we're away that weekend. I hope it's a wonderful day.**\n- **Formal**: **Mr and Mrs Thomas thank Mr and Mrs Joseph for their kind invitation and are delighted to accept.**\nReply **quickly** and **clearly**.",
      },
      {
        heading: "Checking details",
        text: "- **Is it OK if I bring my husband?** (ask; don't just bring extra guests)\n- **What time should we come?** / **Is there a dress code?**\n- **Can I bring anything?**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Maybe* (then not coming) → a clear yes or no\n- *I will try to come* (when you won't) → **I'm sorry, I can't make it.**\n- Not replying to an RSVP\n- Bringing extra guests without asking\n- Replying the day before",
      },
    ],
    sheet: {
      definitions: [
        { term: "RSVP", meaning: "Please reply (from French), usually by a date." },
        { term: "request the pleasure of your company", meaning: "Formal: we invite you." },
      ],
      points: ["Casual: what, when, where, what to bring.", "RSVP = reply by the date, yes or no.", "Reply quickly and clearly; ask before bringing extra guests."],
      mistakes: ["Maybe (then not coming)", "I will try (meaning no)", "no reply"],
      tip: "A clear no is kinder than a maybe.",
    },
    choose: [
      { name: "rsvp", question: "*RSVP by 10 May* means:", right: ["Please reply, yes or no, by 10 May.", "Yes."], wrong: [["Arrive by 10 May.", "No."], ["Bring a gift by 10 May.", "No."], ["Only reply if you're coming.", "Reply either way."]] },
      { name: "no", question: "Best way to decline a friend's dinner invitation?", right: ["We'd love to, but we're away that weekend. Thank you so much for asking.", "Yes."], wrong: [["I will try to come. (You won't.)", "Misleading."], ["Maybe.", "Unclear."], ["(no reply)", "Always reply."]] },
      { name: "extra", question: "You'd like to bring your cousin to a friend's party. You should:", right: ["ask first: *Is it OK if I bring my cousin?*", "Yes."], wrong: [["just bring her", "Ask first."], ["bring three cousins", "No."], ["not mention it", "Ask."]] },
    ],
    write: {
      task: "Reply to this invitation (40–80 words): *Mr and Mrs Joseph request the pleasure of your company at the marriage of their daughter Meera to Arun on Sunday 18 May at 11 am, St Mary's Church, Kottayam. RSVP by 10 May.* You **can't attend** (you'll be abroad). Decline kindly, give a reason, and send your good wishes.",
      target: [40, 80],
      frame: [
        { label: "Thanks", hint: "*Thank you so much for…*" },
        { label: "The no, with a reason", hint: "*We're sorry that we can't…, because…*" },
        { label: "Good wishes", hint: "*We wish Meera and Arun…*" },
      ],
      parts: [
        { label: "Thanks", pattern: /\bthank/i, missing: "Thank them for the invitation." },
        { label: "A clear no", pattern: /\b(?:can't|cannot|won't be able|unable)\b/i, missing: "Say clearly that you can't attend." },
        { label: "Good wishes", pattern: /\b(?:wish|hope)\b/i, missing: "Send good wishes to the couple." },
      ],
      checklist: ["Thanks first.", "A clear no, with a short reason.", "Warm wishes for the couple.", "Sent before the RSVP date."],
      model: ["Dear Mr and Mrs Joseph,", "Thank you so much for the kind invitation to Meera and Arun's wedding on 18 May.", "We're very sorry that we can't attend, because we'll be in Dubai visiting our son that week.", "We wish Meera and Arun every happiness together, and we hope it's a wonderful day for the whole family.", "With love,\nThomas and Annie"],
    },
    teach: {
      prompt: "Teach it: how do you invite people and reply to invitations?",
      model: "A casual invitation says what, when and where, and what to bring if needed. Formal cards may say request the pleasure of your company, and RSVP means please reply, yes or no, by the date given. Reply quickly and clearly: We'd love to come, or We'd love to, but we're away that weekend. Don't say maybe or I will try when you mean no. Ask before bringing extra guests, and ask Can I bring anything?",
    },
    exam: {
      sort: { question: "Casual or formal?", columns: ["casual", "formal"], rows: [["Would you like to come for dinner on Saturday?", 0], ["Mr and Mrs Joseph request the pleasure of your company…", 1], ["Are you free on Sunday?", 0], ["RSVP by 10 May.", 1]], why: "Two styles." },
      tap: { question: "Tap the misleading reply.", text: "Can you come on Saturday? — [I will try to come.] (You know you can't.)", why: "*I'm sorry, I can't make it.*" },
      fix: { question: "Type the four letters that mean *please reply*.", answers: ["RSVP"], why: "*RSVP*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "invitations.p-rsvp",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*RSVP* means:",
      "options": [
        {
          "text": "dress code",
          "feedback": "No."
        },
        {
          "text": "bring a gift",
          "feedback": "No."
        },
        {
          "text": "please reply",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "please come early",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "invitations.p-casual",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A casual invitation should include:",
      "options": [
        {
          "text": "what, when, where, and what to bring if needed",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "the menu in detail",
          "feedback": "Not needed."
        },
        {
          "text": "only the date",
          "feedback": "Not enough."
        },
        {
          "text": "nothing",
          "feedback": "Details."
        }
      ]
    },
    {
      "id": "invitations.p-maybe",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why avoid replying *Maybe* and not coming?",
      "options": [
        {
          "text": "It doesn't matter.",
          "feedback": "It does."
        },
        {
          "text": "It's rude to say maybe ever.",
          "feedback": "Not exactly."
        },
        {
          "text": "Hosts need to plan chairs and food.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's illegal.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "invitations.p-decline",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Best way to decline?",
      "options": [
        {
          "text": "We'd love to, but we're away that weekend. Thank you for asking.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "No.",
          "feedback": "Too blunt."
        },
        {
          "text": "(no reply)",
          "feedback": "Always reply."
        },
        {
          "text": "I will try to come. (You won't.)",
          "feedback": "Misleading."
        }
      ]
    },
    {
      "id": "invitations.p-extra",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "You want to bring a friend. You should:",
      "options": [
        {
          "text": "ask the host first",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "bring three friends",
          "feedback": "No."
        },
        {
          "text": "tell them after",
          "feedback": "Ask first."
        },
        {
          "text": "just bring them",
          "feedback": "Ask."
        }
      ]
    },
    {
      "id": "invitations.p-formal",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*request the pleasure of your company* means:",
      "options": [
        {
          "text": "please don't come",
          "feedback": "No."
        },
        {
          "text": "bring your company's staff",
          "feedback": "No."
        },
        {
          "text": "pay to attend",
          "feedback": "No."
        },
        {
          "text": "we invite you (formal)",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "invitations.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the misleading reply.",
      "text": "Can you come Saturday? — [I will try to come.] (You can't.)",
      "explanation": "Be clear.",
      "form": "tap"
    },
    {
      "id": "invitations.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the reply deadline.",
      "text": "RSVP [by 10 May] to Meera.",
      "explanation": "Reply by then.",
      "form": "tap"
    },
    {
      "id": "invitations.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the kind decline.",
      "text": "[We'd love to, but we're away that weekend.]",
      "explanation": "Kind.",
      "form": "tap"
    },
    {
      "id": "invitations.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the useful question.",
      "text": "Thanks for inviting us! [Can I bring anything?]",
      "explanation": "Offering.",
      "form": "tap"
    },
    {
      "id": "invitations.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the polite check.",
      "text": "[Is it OK if I bring my husband?]",
      "explanation": "Asking.",
      "form": "tap"
    },
    {
      "id": "invitations.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the formal phrase.",
      "text": "Mr and Mrs Joseph [request the pleasure of your company] at…",
      "explanation": "Formal.",
      "form": "tap"
    },
    {
      "id": "invitations.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Casual or formal?",
      "columns": [
        "casual",
        "formal"
      ],
      "rows": [
        {
          "label": "Would you like to come for dinner?",
          "answer": [
            0
          ]
        },
        {
          "label": "request the pleasure of your company",
          "answer": [
            1
          ]
        },
        {
          "label": "Are you free Sunday?",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Styles.",
      "form": "table"
    },
    {
      "id": "invitations.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Clear or unclear reply?",
      "columns": [
        "clear",
        "unclear"
      ],
      "rows": [
        {
          "label": "We'd love to come!",
          "answer": [
            0
          ]
        },
        {
          "label": "Maybe.",
          "answer": [
            1
          ]
        },
        {
          "label": "Sorry, we can't make it.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Clear.",
      "form": "table"
    },
    {
      "id": "invitations.p-sort-d",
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
          "label": "replying before the RSVP date",
          "answer": [
            0
          ]
        },
        {
          "label": "bringing extra guests without asking",
          "answer": [
            1
          ]
        },
        {
          "label": "asking what to bring",
          "answer": [
            0
          ]
        },
        {
          "label": "never replying",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "invitations.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the four letters for *please reply*.",
      "fields": [
        {
          "answers": [
            "RSVP"
          ],
          "format": "text"
        }
      ],
      "explanation": "*RSVP*.",
      "form": "fix"
    },
    {
      "id": "invitations.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "We'd love to come!"
      ],
      "explanation": "Accepting.",
      "form": "fix"
    },
    {
      "id": "invitations.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it clear and type it: *I will try to come.* (you can't; start *I'm sorry*)",
      "fields": [
        {
          "answers": [
            "I'm sorry, I can't make it.",
            "I'm sorry, but I can't come.",
            "I'm sorry, we can't make it."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Clear.",
      "form": "fix"
    },
    {
      "id": "invitations.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Ask before bringing someone and type it: (your husband; start *Is it OK if*)",
      "fields": [
        {
          "answers": [
            "Is it OK if I bring my husband?",
            "Is it okay if I bring my husband?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Polite.",
      "form": "fix"
    },
    {
      "id": "invitations.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Is it OK if I bring my husband?"
      ],
      "explanation": "Asking.",
      "form": "fix"
    },
    {
      "id": "invitations.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Accept warmly and type it: (start *Thank you for the invitation*)",
      "fields": [
        {
          "answers": [
            "Thank you for the invitation! We'd love to come.",
            "Thank you for the invitation. We'd love to come.",
            "Thank you for the invitation!"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Warm.",
      "form": "fix"
    },
    {
      "id": "invitations.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What does RSVP mean, and what should you do? [2]",
      "modelAnswer": "RSVP means please reply.\nReply yes or no by the date given.",
      "form": "short"
    },
    {
      "id": "invitations.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How do you decline an invitation kindly? [2]",
      "modelAnswer": "Thank them and say you'd love to, but…\nGive a short reason and good wishes.",
      "form": "short"
    },
    {
      "id": "invitations.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three rules for replying to invitations. [3]",
      "modelAnswer": "Reply quickly and clearly, yes or no.\nDon't say maybe or I'll try when you mean no.\nAsk before bringing extra guests.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

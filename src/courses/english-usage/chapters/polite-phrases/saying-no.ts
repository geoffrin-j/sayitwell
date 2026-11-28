import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 22 (Phrases and idioms). Saying no politely and clearly.

export const sayingNo: Topic = {
  id: "saying-no",
  ...usageLesson("saying-no", {
    title: "Saying no politely: I'm afraid I can't",
    summary: "Turning down invitations, requests and offers kindly but clearly: thanks, a softener (I'm afraid, Unfortunately, I'd love to, but), a short reason and, if you can, another option (Maybe another time? Could we look at it next week?); saying no at work without sounding rude; and habits that confuse listeners: I'll try when you mean no, a blunt Not possible, Kindly excuse me, and saying yes and then not doing it.",
    notes: [
      {
        heading: "A kind no has four parts",
        text: "1. **Thanks:** Thanks for asking. / That's kind of you.\n2. **Softener:** **I'm afraid** … / **Unfortunately** … / **I'd love to, but** …\n3. **A short reason** (optional, and short): I'm busy that evening.\n4. **Another option** (if you can): **Maybe another time?** / **Could we do it next week?**\n- *Thanks for inviting me. I'd love to, but I'm working that day. Maybe next time?*",
      },
      {
        heading: "Five key phrases",
        text: "- **I'm afraid I can't.** (polite, clear)\n- **I'd love to, but…** (for invitations)\n- **Thanks for asking, but I'll pass this time.** (casual)\n- **That's kind of you, but I'll manage.** (turning down help)\n- **I won't be able to take this on right now.** (work)",
      },
      {
        heading: "At work",
        text: "Saying no to extra work is normal; say it early and offer what you can:\n- *I won't be able to finish it by Friday. I could have it ready by Tuesday.*\n- *I'm afraid I'm fully booked this week. Could we look at it next Monday?*\nThis is far better than saying yes and then missing the deadline.",
      },
      {
        heading: "Be kind, but be clear",
        tone: "tip",
        text: "- *I'll try* sounds like a maybe-yes to many listeners. If you mean no, say **I'm afraid I can't** (kindly).\n- *Not possible.* on its own sounds cold: **I'm afraid that won't be possible.**\n- *Kindly excuse me* is stiff: **I'm sorry, I can't make it.**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Not possible.* → **I'm afraid that won't be possible.**\n- *I'll try to come.* (you know you won't) → **I'm afraid I can't come, but thanks for asking.**\n- *Kindly excuse me from the party.* → **I'm sorry, I can't make it to the party.**\n- *No, no, I don't want.* (offered help) → **That's kind of you, but I'll manage.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "I'm afraid I can't.", meaning: "Polite, clear no." },
        { term: "I'd love to, but…", meaning: "No to an invitation." },
        { term: "Maybe another time?", meaning: "Offer another option." },
        { term: "I won't be able to take this on.", meaning: "No to extra work." },
      ],
      points: ["Thanks + softener + short reason + option.", "Kind, but clear.", "Say no early at work."],
      mistakes: ["Not possible.", "I'll try (meaning no)", "Kindly excuse me", "No, no, I don't want."],
      tip: "Next time you need to say no, use all four parts.",
    },
    choose: [
      { name: "invite", question: "A colleague invites you to a wedding, but you'll be away. Best reply?", right: ["Thanks so much for inviting me. I'd love to, but I'll be in Chennai that week.", "Yes: thanks, softener, reason."], wrong: [["Not possible.", "Too cold."], ["I'll try to come.", "Sounds like a maybe-yes."], ["Kindly excuse me.", "Stiff."]] },
      { name: "work", question: "Your manager asks you to take on a new task, but you're full this week. Best reply?", right: ["I'm afraid I'm fully booked this week. Could I start on it next Monday?", "Yes: clear, with an option."], wrong: [["Yes, sure. (and then not doing it)", "Worse than a clear no."], ["Impossible.", "Too blunt."], ["I am not able, kindly see.", "Unclear and stiff."]] },
      { name: "help", question: "A neighbour offers to carry your bags, but you're fine. Best reply?", right: ["That's kind of you, but I'll manage. Thanks!", "Yes."], wrong: [["No, no, I don't want.", "Sounds rude."], ["Not needed.", "Cold."], ["Don't help me.", "Rude."]] },
    ],
    speak: {
      prompt: "Listen, then say each line warmly. A kind voice matters as much as the words.",
      lines: ["Thanks for asking, but I'm afraid I can't.", "I'd love to, but I'm working that day.", "Maybe another time?", "That's kind of you, but I'll manage.", "I won't be able to take this on right now."],
    },
    orders: [
      { name: "ord1", question: "Put the words in order.", answers: ["I'm afraid I can't come."], why: "*I'm afraid* softens a no." },
      { name: "ord2", question: "Put the words in order.", answers: ["I'd love to, but I'm busy."], why: "*I'd love to, but…* for invitations." },
    ],
    message: {
      prompt: "Replies to a friend's invitation. Tap every reply that is **too blunt or unclear**. There are 4.",
      segments: [
        ok("Anu: Come for my birthday dinner on Saturday!", "Message.", true),
        err(1, "Ravi: Not possible.", "Cold: **I'd love to, but I'm working on Saturday. Happy birthday!**", true),
        err(2, "Meera: I'll try. (she knows she can't)", "Sounds like yes: **I'm afraid I can't, but have a lovely evening!**", true),
        ok("Joseph: I'd love to! See you there.", "Correct.", true),
        err(3, "Sana: Kindly excuse me.", "Stiff: **I'm so sorry, I can't make it. Let's celebrate next week?**", true),
        err(4, "Vinod: No, I don't want.", "Rude: **Thanks for asking, but I'll pass this time.**", true),
      ],
      ideas: ["Not possible → I'd love to, but…", "I'll try (meaning no) → I'm afraid I can't", "Kindly excuse me → I'm sorry, I can't make it", "No, I don't want → Thanks, but I'll pass"],
    },
    fixes: [
      { name: "fix1", question: "Make it polite and type it: *Not possible.*", answers: ["I'm afraid that won't be possible.", "I'm afraid it won't be possible.", "I'm afraid I can't.", "Sorry, I'm afraid that won't be possible."], why: "*I'm afraid that won't be possible.*" },
      { name: "fix2", question: "Make it natural and type it: *Kindly excuse me from the meeting.*", answers: ["I'm sorry, I can't make it to the meeting.", "I'm afraid I can't make it to the meeting.", "I'm sorry, I won't be able to come to the meeting.", "I'm afraid I won't be able to attend the meeting."], why: "*I'm sorry, I can't make it…*" },
    ],
    teach: {
      prompt: "Teach it: how do you say no politely in English?",
      model: "A kind no has four parts: thanks, a softener, a short reason, and another option if you can. For example: Thanks for asking. I'd love to, but I'm working that day. Maybe another time? Useful softeners are I'm afraid, Unfortunately and I'd love to, but. Be kind but clear: I'll try sounds like a maybe-yes, so if you mean no, say I'm afraid I can't. Not possible on its own sounds cold. At work, say no early and offer what you can.",
    },
    exam: {
      sort: { question: "Polite or too blunt?", columns: ["polite", "too blunt"], rows: [["I'm afraid I can't.", 0], ["Not possible.", 1], ["I'd love to, but I'm busy.", 0], ["No, I don't want.", 1]], why: "Softeners make a no polite." },
      tap: { question: "Tap the stiff phrase.", text: "[Kindly excuse me], I have another meeting.", why: "*I'm sorry, I can't make it.*" },
      fix: { question: "Make it a kind no with an option and type it: *Can't come Saturday.*", answers: ["I'm afraid I can't come on Saturday. Maybe another time?", "I'd love to, but I can't come on Saturday. Maybe another time?", "Sorry, I can't make it on Saturday. Maybe another time?", "I'm afraid I can't make it on Saturday. Maybe another time?", "I'm afraid I can't come on Saturday. How about Sunday?"], why: "Softener + option." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "saying-no.p-afraid",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Most polite way to refuse?",
      "options": [
        {
          "text": "Can't, sorry, no.",
          "feedback": "Abrupt."
        },
        {
          "text": "No.",
          "feedback": "Too blunt alone."
        },
        {
          "text": "Not possible.",
          "feedback": "Too cold."
        },
        {
          "text": "I'm afraid I can't.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "saying-no.p-invite",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best way to turn down an invitation?",
      "options": [
        {
          "text": "Kindly excuse me.",
          "feedback": "Stiff."
        },
        {
          "text": "I don't want to come.",
          "feedback": "Unkind."
        },
        {
          "text": "I'd love to, but I'm busy that day.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I'll try. (meaning no)",
          "feedback": "Sounds like a maybe-yes."
        }
      ]
    },
    {
      "id": "saying-no.p-option",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which offers another option?",
      "options": [
        {
          "text": "Never.",
          "feedback": "No option."
        },
        {
          "text": "Kindly excuse.",
          "feedback": "No option."
        },
        {
          "text": "Not possible.",
          "feedback": "No option."
        },
        {
          "text": "Maybe another time?",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "saying-no.p-try",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why can *I'll try* cause problems when you mean no?",
      "options": [
        {
          "text": "It's rude.",
          "feedback": "Not rude; just unclear."
        },
        {
          "text": "It's wrong grammar.",
          "feedback": "The grammar is fine."
        },
        {
          "text": "Listeners may think you'll probably come.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It means yes for sure.",
          "feedback": "Not quite."
        }
      ]
    },
    {
      "id": "saying-no.p-help",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A colleague offers help you don't need. Best reply?",
      "options": [
        {
          "text": "That's kind of you, but I'll manage.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Don't help.",
          "feedback": "Rude."
        },
        {
          "text": "No, no, I don't want.",
          "feedback": "Sounds rude."
        },
        {
          "text": "Not needed.",
          "feedback": "Cold."
        }
      ]
    },
    {
      "id": "saying-no.p-work",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Your manager gives you extra work, but you're full. Best?",
      "options": [
        {
          "text": "I won't be able to take this on right now, but I could start next week.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Kindly give it to someone.",
          "feedback": "Stiff."
        },
        {
          "text": "Ok. (then missing the deadline)",
          "feedback": "Worse than a clear no."
        },
        {
          "text": "Impossible.",
          "feedback": "Blunt."
        }
      ]
    },
    {
      "id": "saying-no.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the cold reply.",
      "text": "Can you come on Sunday? — [Not possible.]",
      "explanation": "*I'm afraid I can't.*",
      "form": "tap"
    },
    {
      "id": "saying-no.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the stiff phrase.",
      "text": "[Kindly excuse me] from the dinner.",
      "explanation": "*I'm sorry, I can't make it to the dinner.*",
      "form": "tap"
    },
    {
      "id": "saying-no.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the unclear reply: she knows she can't come.",
      "text": "Will you join us? — [I'll try.]",
      "explanation": "*I'm afraid I can't, but thanks!*",
      "form": "tap"
    },
    {
      "id": "saying-no.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the rude reply.",
      "text": "Shall I carry that for you? — [No, I don't want.]",
      "explanation": "*That's kind of you, but I'll manage.*",
      "form": "tap"
    },
    {
      "id": "saying-no.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that makes the no too blunt.",
      "text": "That's [impossible], sorry.",
      "explanation": "*I'm afraid that won't be possible.*",
      "form": "tap"
    },
    {
      "id": "saying-no.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the part that should be an option.",
      "text": "I can't finish it by Friday. [That's all.]",
      "explanation": "*I could have it ready by Tuesday.*",
      "form": "tap"
    },
    {
      "id": "saying-no.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Polite or too blunt?",
      "columns": [
        "polite",
        "too blunt"
      ],
      "rows": [
        {
          "label": "I'm afraid I can't.",
          "answer": [
            0
          ]
        },
        {
          "label": "Not possible.",
          "answer": [
            1
          ]
        },
        {
          "label": "Maybe another time?",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Softeners make it polite.",
      "form": "table"
    },
    {
      "id": "saying-no.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Which part of a kind no?",
      "columns": [
        "thanks",
        "softener",
        "option"
      ],
      "rows": [
        {
          "label": "Thanks for asking.",
          "answer": [
            0
          ]
        },
        {
          "label": "I'm afraid…",
          "answer": [
            1
          ]
        },
        {
          "label": "Maybe next week?",
          "answer": [
            2
          ]
        },
        {
          "label": "I'd love to, but…",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Thanks, softener, reason, option.",
      "form": "table"
    },
    {
      "id": "saying-no.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Clear or unclear?",
      "columns": [
        "clear and kind",
        "unclear"
      ],
      "rows": [
        {
          "label": "I'm afraid I can't come.",
          "answer": [
            0
          ]
        },
        {
          "label": "I'll try. (meaning no)",
          "answer": [
            1
          ]
        },
        {
          "label": "I won't be able to, sorry.",
          "answer": [
            0
          ]
        },
        {
          "label": "Let's see. (meaning no)",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Kind, but clear.",
      "form": "table"
    },
    {
      "id": "saying-no.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Make it polite and type it: *Not possible.*",
      "fields": [
        {
          "answers": [
            "I'm afraid that won't be possible.",
            "I'm afraid it won't be possible.",
            "I'm afraid I can't."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*I'm afraid…*",
      "form": "fix"
    },
    {
      "id": "saying-no.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Maybe another time?"
      ],
      "explanation": "Offer another option.",
      "form": "fix"
    },
    {
      "id": "saying-no.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it kind and type it: *No, I don't want help.*",
      "fields": [
        {
          "answers": [
            "That's kind of you, but I'll manage.",
            "Thanks, but I'll manage.",
            "That's kind of you, but I'm fine.",
            "Thanks for offering, but I'll manage."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*That's kind of you, but…*",
      "form": "fix"
    },
    {
      "id": "saying-no.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it natural and type it: *Kindly excuse me from the party.*",
      "fields": [
        {
          "answers": [
            "I'm sorry, I can't make it to the party.",
            "I'm afraid I can't make it to the party.",
            "I'm sorry, I can't come to the party.",
            "I'm afraid I can't come to the party."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*I'm sorry, I can't make it…*",
      "form": "fix"
    },
    {
      "id": "saying-no.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Thanks for asking, but I can't."
      ],
      "explanation": "Thanks + a clear no.",
      "form": "fix"
    },
    {
      "id": "saying-no.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Refuse extra work with an option and type it: (you can start next Monday)",
      "fields": [
        {
          "answers": [
            "I won't be able to take this on right now, but I could start next Monday.",
            "I'm afraid I can't take this on right now, but I could start next Monday.",
            "I'm afraid I'm busy this week, but I could start next Monday.",
            "I won't be able to start this week, but I could start next Monday."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Clear no + option.",
      "form": "fix"
    },
    {
      "id": "saying-no.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two polite ways to say no. [2]",
      "modelAnswer": "I'm afraid I can't.\nI'd love to, but I'm busy that day.",
      "form": "short"
    },
    {
      "id": "saying-no.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is *I'll try* a problem when you mean no? [2]",
      "modelAnswer": "Many listeners hear it as a maybe-yes and expect you to come.\nIf you mean no, say I'm afraid I can't, kindly.",
      "form": "short"
    },
    {
      "id": "saying-no.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Write a kind no to a wedding invitation, with all four parts. [3]",
      "modelAnswer": "Thanks: Thank you so much for inviting me.\nSoftener and reason: I'd love to, but I'll be in Chennai that week.\nOption: Let's celebrate together when I'm back.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

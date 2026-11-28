import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 41 (Casual: hosting and later life). Being a good guest and a good host.

export const guestHost: Topic = {
  id: "guest-host",
  ...usageLesson("guest-host", {
    title: "Being a good guest and a good host",
    summary: "The small phrases that make visits easy, at home or abroad: as a host, welcoming (Come in! Make yourself at home), offering (Can I get you something to drink? Help yourself), checking needs (Do you eat everything, or is there anything you don't eat?), and saying goodbye warmly (Thanks so much for coming); as a guest, arriving (Thank you for having me), accepting and declining politely (Yes, please / No, thank you, I'm fine), praising specifically, offering to help, saying when you need to leave, and thanking afterwards (Thanks again for a lovely evening), with slips like refusing three times to be polite (English speakers take the first no), Take, take! and leaving without thanking.",
    workshop: "Choose host and guest lines, then put a thank-you message in order.",
    notes: [
      {
        heading: "As a host",
        text: "- **Come in! Make yourself at home.**\n- **Can I get you something to drink? Tea, coffee, juice?**\n- **Help yourself** (take what you like).\n- **Do you eat everything, or is there anything you don't eat?** (ask before cooking)\n- **Thanks so much for coming. Get home safely!**",
      },
      {
        heading: "As a guest",
        text: "- **Thank you for having me.** / **What a lovely home!**\n- **Yes, please. / No, thank you, I'm fine.**\n- **This is delicious. Did you make it yourself?** (specific praise)\n- **Can I help with anything?**\n- **I'd better get going; I have an early start. Thank you for a lovely evening.**",
      },
      {
        heading: "Yes means yes, no means no",
        text: "In many Indian homes, guests refuse food two or three times to be polite, and hosts keep insisting. In many English-speaking homes, **the first *No, thank you* is taken as a real no**, and the host won't offer again. So:\n- If you want it, say **Yes, please**, the first time.\n- As a host, offer once or twice, not five times: **Are you sure? There's plenty.**",
      },
      {
        heading: "Afterwards",
        text: "A short message the next day:\n- **Thanks again for a lovely evening. The fish curry was amazing, and it was so good to meet your parents.**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- Refusing three times when you actually want it\n- *Take, take!* (pushing food) → **Help yourself. There's plenty.**\n- Not asking about food before cooking for guests\n- Leaving without thanking the host\n- *Thanks for the beautiful hospitality* (stiff) → **Thank you for a lovely evening.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "make yourself at home", meaning: "Relax as if this were your home." },
        { term: "help yourself", meaning: "Take what you like, without asking." },
      ],
      points: ["Host: welcome, offer, ask about food, thank them for coming.", "Guest: thank, accept or decline clearly, praise, offer to help, thank again.", "The first *No, thank you* is usually a real no."],
      mistakes: ["refusing three times", "Take, take!", "leaving without thanks"],
      tip: "Want it? Say *Yes, please* the first time.",
    },
    choose: [
      { name: "welcome", question: "Best welcome for a guest?", right: ["Come in! Make yourself at home.", "Yes."], wrong: [["Sit.", "Too short."], ["Why are you late?", "Unwelcoming."], ["Remove shoes.", "Say *Would you mind taking your shoes off?*"]] },
      { name: "accept", question: "Your host in London offers tea. You'd like some. Say:", right: ["Yes, please. That would be lovely.", "Yes: the first time."], wrong: [["No, no, no. (hoping they insist)", "They'll take it as no."], ["Maybe.", "Unclear."], ["Give.", "Too direct."]] },
      { name: "praise", question: "Best compliment to your host?", right: ["This is delicious. Did you make it yourself?", "Yes: specific."], wrong: [["Nice.", "Short."], ["Thanks for the beautiful hospitality.", "Stiff."], ["My mother makes it better.", "Unkind."]] },
    ],
    fixes: [
      { name: "push", question: "Make it a relaxed offer and type it: *Take, take!* (start *Help yourself*)", answers: ["Help yourself. There's plenty.", "Help yourself!", "Help yourself, there's plenty."], why: "Relaxed." },
    ],
    orders: [
      { name: "thanks", question: "Put the words in order.", answers: ["Thank you for a lovely evening."], why: "Thanking the host." },
    ],
    teach: {
      prompt: "Teach it: how do you be a good guest and a good host in English?",
      model: "As a host, welcome guests with Come in, make yourself at home, offer drinks, say Help yourself, and ask before cooking whether there's anything they don't eat. As a guest, thank them for having you, accept with Yes, please or decline with No, thank you, give specific praise, offer to help, and say when you need to leave. In many English-speaking homes the first no is taken as a real no, so say yes the first time if you want something. Send a thank-you message the next day.",
    },
    exam: {
      sort: { question: "Host or guest?", columns: ["host", "guest"], rows: [["Make yourself at home.", 0], ["Thank you for having me.", 1], ["Help yourself.", 0], ["Can I help with anything?", 1]], why: "Who says it?" },
      tap: { question: "Tap the line that may cost you your tea.", text: "Would you like some tea? — [No, no, no, I'm fine.] (You'd love some.)", why: "Say *Yes, please*." },
      fix: { question: "Type the phrase: take what you like. *Help ___*", answers: ["yourself"], why: "*Help yourself*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "guest-host.p-welcome",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best welcome?",
      "options": [
        {
          "text": "Why are you late?",
          "feedback": "Unwelcoming."
        },
        {
          "text": "Come in! Make yourself at home.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Sit.",
          "feedback": "Short."
        },
        {
          "text": "Shoes off.",
          "feedback": "Ask politely."
        }
      ]
    },
    {
      "id": "guest-host.p-helpyourself",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*Help yourself* means:",
      "options": [
        {
          "text": "take what you like",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "leave now",
          "feedback": "No."
        },
        {
          "text": "pay for it",
          "feedback": "No."
        },
        {
          "text": "help me in the kitchen",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "guest-host.p-first",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In many English-speaking homes, the first *No, thank you* is:",
      "options": [
        {
          "text": "rude",
          "feedback": "No."
        },
        {
          "text": "ignored",
          "feedback": "No."
        },
        {
          "text": "taken as a real no",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a polite way to say yes",
          "feedback": "Not usually."
        }
      ]
    },
    {
      "id": "guest-host.p-ask",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Before cooking for guests, a host should ask:",
      "options": [
        {
          "text": "How much will you eat?",
          "feedback": "Odd."
        },
        {
          "text": "Is there anything you don't eat?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Are you hungry?",
          "feedback": "Not enough."
        },
        {
          "text": "Nothing; just cook",
          "feedback": "Ask."
        }
      ]
    },
    {
      "id": "guest-host.p-praise",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Best compliment?",
      "options": [
        {
          "text": "Nice.",
          "feedback": "Short."
        },
        {
          "text": "Thanks for the beautiful hospitality.",
          "feedback": "Stiff."
        },
        {
          "text": "This is delicious. Did you make it yourself?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "My mother cooks better.",
          "feedback": "Unkind."
        }
      ]
    },
    {
      "id": "guest-host.p-leave",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Best way to leave?",
      "options": [
        {
          "text": "I'd better get going. Thank you for a lovely evening.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "leave without a word",
          "feedback": "Rude."
        },
        {
          "text": "I'm bored.",
          "feedback": "Rude."
        },
        {
          "text": "Bye.",
          "feedback": "Too short."
        }
      ]
    },
    {
      "id": "guest-host.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the welcome.",
      "text": "[Come in! Make yourself at home.] Tea?",
      "explanation": "Welcome.",
      "form": "tap"
    },
    {
      "id": "guest-host.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the pushy offer.",
      "text": "Have more rice! [Take, take!]",
      "explanation": "*Help yourself. There's plenty.*",
      "form": "tap"
    },
    {
      "id": "guest-host.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the line that may cost you your tea.",
      "text": "Tea? — [No, no, no, I'm fine.] (You want some.)",
      "explanation": "Say *Yes, please*.",
      "form": "tap"
    },
    {
      "id": "guest-host.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the specific praise.",
      "text": "[This fish curry is delicious.] Did you make it?",
      "explanation": "Specific.",
      "form": "tap"
    },
    {
      "id": "guest-host.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the offer to help.",
      "text": "Lovely meal. [Can I help with the dishes?]",
      "explanation": "Helping.",
      "form": "tap"
    },
    {
      "id": "guest-host.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the thank-you message.",
      "text": "[Thanks again for a lovely evening!]",
      "explanation": "Afterwards.",
      "form": "tap"
    },
    {
      "id": "guest-host.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Host or guest?",
      "columns": [
        "host",
        "guest"
      ],
      "rows": [
        {
          "label": "Make yourself at home.",
          "answer": [
            0
          ]
        },
        {
          "label": "Thank you for having me.",
          "answer": [
            1
          ]
        },
        {
          "label": "Help yourself.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Who says it.",
      "form": "table"
    },
    {
      "id": "guest-host.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Good or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "Yes, please (when you want it)",
          "answer": [
            0
          ]
        },
        {
          "label": "refusing three times when you want it",
          "answer": [
            1
          ]
        },
        {
          "label": "asking about food before cooking",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "guest-host.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good guest or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "offering to help",
          "answer": [
            0
          ]
        },
        {
          "label": "leaving without thanking",
          "answer": [
            1
          ]
        },
        {
          "label": "a thank-you message next day",
          "answer": [
            0
          ]
        },
        {
          "label": "criticising the food",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Guest habits.",
      "form": "table"
    },
    {
      "id": "guest-host.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the missing word: *Help ___*.",
      "fields": [
        {
          "answers": [
            "yourself"
          ],
          "format": "text"
        }
      ],
      "explanation": "*yourself*.",
      "form": "fix"
    },
    {
      "id": "guest-host.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Make yourself at home."
      ],
      "explanation": "Host.",
      "form": "fix"
    },
    {
      "id": "guest-host.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it relaxed and type it: *Take, take!* (start *Help yourself*)",
      "fields": [
        {
          "answers": [
            "Help yourself. There's plenty.",
            "Help yourself!",
            "Help yourself, there's plenty."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Relaxed.",
      "form": "fix"
    },
    {
      "id": "guest-host.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Accept clearly and type it: (you want tea; start *Yes, please*)",
      "fields": [
        {
          "answers": [
            "Yes, please. That would be lovely.",
            "Yes, please.",
            "Yes, please, that would be lovely."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Clear yes.",
      "form": "fix"
    },
    {
      "id": "guest-host.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Thank you for a lovely evening."
      ],
      "explanation": "Guest.",
      "form": "fix"
    },
    {
      "id": "guest-host.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Thank your host and type it: (start *Thanks again for*)",
      "fields": [
        {
          "answers": [
            "Thanks again for a lovely evening.",
            "Thanks again for a lovely evening!",
            "Thanks again for dinner."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Thanks.",
      "form": "fix"
    },
    {
      "id": "guest-host.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two things a good host says. [2]",
      "modelAnswer": "Come in! Make yourself at home.\nCan I get you something to drink?",
      "form": "short"
    },
    {
      "id": "guest-host.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why say Yes, please the first time if you want something? [2]",
      "modelAnswer": "In many English-speaking homes, the first no is taken as real.\nThe host may not offer again.",
      "form": "short"
    },
    {
      "id": "guest-host.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What does a good guest do? [3]",
      "modelAnswer": "Thanks the host and accepts or declines clearly.\nPraises something specific and offers to help.\nSays when they're leaving and thanks the host again later.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

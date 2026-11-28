import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 29 (Casual: messages and social media). Slang and short forms: fine, risky, rude.

export const slangShortforms: Topic = {
  id: "slang-shortforms",
  ...usageLesson("slang-shortforms", {
    title: "Slang and short forms: lol, btw, gonna",
    summary: "The short forms and casual words you'll see in chats, comments and videos, what they mean and where they fit: btw (by the way), lol (laughing), tbh (to be honest), idk (I don't know), brb (be right back), gonna / wanna / gotta (going to / want to / got to), dm (direct message), ngl (not going to lie); casual words (cool, awesome, no worries, my bad, I'm in); which are fine with friends, which are never for work, school or official messages, which can be rude or crude, and why it's fine to understand more slang than you use.",
    workshop: "Match short forms to their meanings, then decide where each one fits.",
    notes: [
      {
        heading: "Common short forms",
        text: "- **btw** = by the way\n- **lol** = (I'm) laughing; often just means *that's funny*\n- **tbh** = to be honest\n- **idk** = I don't know\n- **brb** = be right back\n- **dm** = direct message (a private message): *DM me the address.*\n- **ngl** = not going to lie (honestly)\n- **asap** = as soon as possible (can sound pushy)",
      },
      {
        heading: "Spoken forms in writing",
        text: "- **gonna** = going to, **wanna** = want to, **gotta** = got to / have to\n- *I'm gonna be late.* is fine in a chat with a friend.\n- In anything formal (an email to a teacher, a manager, an office), write the full form: **I'm going to be late.**",
      },
      {
        heading: "Casual words",
        text: "- **cool / awesome** = good, great\n- **no worries** = no problem, it's fine\n- **my bad** = my mistake, sorry (very casual)\n- **I'm in** = I'll join: *Movie on Friday? I'm in!*\n- **sorted** = arranged, fixed (British)",
      },
      {
        heading: "Where they fit",
        text: "- **Fine**: close friends, cousins your age, casual groups.\n- **Not for**: managers, clients, teachers, officials, older relatives who may not know them, job applications.\n- **Risky**: some slang is rude or crude, and some is offensive to a group of people. If you're not sure what it means, **don't use it**: look it up first.\nIt's normal to **understand** much more slang than you **use**.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *gonna*, *wanna*, *idk* in an email to a manager → full words\n- *lol* after bad news → never\n- Using slang you've only heard in films without knowing its meaning\n- *asap* to someone senior → **as soon as you can** / **by Friday, if possible**\n- Text-speak in a job application",
      },
    ],
    sheet: {
      definitions: [
        { term: "slang", meaning: "Very informal words, used mostly with friends." },
        { term: "DM", meaning: "A direct (private) message." },
      ],
      points: ["btw, lol, tbh, idk, brb: fine with friends.", "gonna, wanna: full forms in anything formal.", "Not sure what it means? Don't use it."],
      mistakes: ["slang to a manager", "lol after bad news", "using slang you don't understand"],
      tip: "Understand lots, use little.",
    },
    choose: [
      { name: "btw", question: "*btw* means:", right: ["by the way", "Yes."], wrong: [["be there waiting", "No."], ["better than worse", "No."], ["back to work", "No."]] },
      { name: "where", question: "Where is *I'm gonna be late* fine?", right: ["in a chat with a close friend", "Yes."], wrong: [["in an email to your manager", "Use *going to*."], ["in a job application", "Never."], ["in a letter to a bank", "No."]] },
      { name: "unsure", question: "You see a slang word in a video and don't know what it means. What should you do?", right: ["look it up before you use it", "Yes: some slang is rude."], wrong: [["use it with your boss to sound modern", "Risky."], ["use it in a job interview", "No."], ["use it everywhere", "No."]] },
    ],
    fixes: [
      { name: "formal", question: "Rewrite for an email to a teacher and type it: *idk if I'm gonna make it tmrw.*", answers: ["I don't know if I'm going to make it tomorrow.", "I'm not sure if I'll be able to come tomorrow.", "I'm not sure if I'm going to make it tomorrow."], why: "Full words." },
    ],
    orders: [
      { name: "worries", question: "Put the words in order.", answers: ["No worries, I'm in!"], why: "Casual: no problem, I'll join." },
    ],
    teach: {
      prompt: "Teach it: how do you handle slang and short forms?",
      model: "Know the common ones: btw means by the way, lol means that's funny, tbh means to be honest, idk means I don't know, brb means be right back, and DM is a private message. Gonna, wanna and gotta are spoken forms of going to, want to and got to. They're fine with close friends, but not with managers, teachers, officials or in job applications, where you use full words. Some slang is rude or offensive, so if you don't know exactly what a word means, look it up before using it.",
    },
    exam: {
      sort: { question: "Fine with a close friend, or only full words?", columns: ["fine with a friend", "use full words"], rows: [["a chat about Friday's film", 0], ["an email to your manager", 1], ["a family cousins' group", 0], ["a job application", 1]], why: "Match the reader." },
      tap: { question: "Tap the short form that doesn't fit this message.", text: "Dear Ms Varghese, I am writing to apply for the post, [btw] I have five years' experience.", why: "Formal: no slang." },
      fix: { question: "Type the full words for *idk*.", answers: ["I don't know", "I do not know"], why: "*I don't know*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "slang-shortforms.p-btw",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*btw* means:",
      "options": [
        {
          "text": "by the way",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "be there waiting",
          "feedback": "No."
        },
        {
          "text": "better than worse",
          "feedback": "No."
        },
        {
          "text": "back to work",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "slang-shortforms.p-idk",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*idk* means:",
      "options": [
        {
          "text": "in due course",
          "feedback": "No."
        },
        {
          "text": "I do know",
          "feedback": "Opposite."
        },
        {
          "text": "I'd kill",
          "feedback": "No."
        },
        {
          "text": "I don't know",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "slang-shortforms.p-gonna",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*gonna* is a spoken form of:",
      "options": [
        {
          "text": "gone",
          "feedback": "No."
        },
        {
          "text": "got to",
          "feedback": "That's *gotta*."
        },
        {
          "text": "going to",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "want to",
          "feedback": "That's *wanna*."
        }
      ]
    },
    {
      "id": "slang-shortforms.p-dm",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*DM me the address* means:",
      "options": [
        {
          "text": "Drive me to the address.",
          "feedback": "No."
        },
        {
          "text": "Delete the message.",
          "feedback": "No."
        },
        {
          "text": "Post the address publicly.",
          "feedback": "No."
        },
        {
          "text": "Send me the address in a private message.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "slang-shortforms.p-where",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Where is slang like *lol* and *btw* fine?",
      "options": [
        {
          "text": "in an email to a bank",
          "feedback": "No."
        },
        {
          "text": "with a new manager",
          "feedback": "No."
        },
        {
          "text": "in a job application",
          "feedback": "Never."
        },
        {
          "text": "with close friends",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "slang-shortforms.p-unknown",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "You hear slang in a video and aren't sure what it means. What do you do?",
      "options": [
        {
          "text": "use it everywhere",
          "feedback": "Risky."
        },
        {
          "text": "use it in an interview",
          "feedback": "No."
        },
        {
          "text": "look it up before using it",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "use it with your manager",
          "feedback": "Risky."
        }
      ]
    },
    {
      "id": "slang-shortforms.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the short form that means *by the way*.",
      "text": "[btw], the meeting moved to 4.",
      "explanation": "*by the way*.",
      "form": "tap"
    },
    {
      "id": "slang-shortforms.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that's too casual for a manager.",
      "text": "Hi Mr Joseph, I'm [gonna] be late today.",
      "explanation": "*going to*.",
      "form": "tap"
    },
    {
      "id": "slang-shortforms.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the short form that never fits after bad news.",
      "text": "Sorry about your accident [lol].",
      "explanation": "Never.",
      "form": "tap"
    },
    {
      "id": "slang-shortforms.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the casual phrase for *I'll join*.",
      "text": "Movie on Friday? [I'm in!]",
      "explanation": "*I'm in*.",
      "form": "tap"
    },
    {
      "id": "slang-shortforms.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the slang in a formal letter.",
      "text": "Dear Sir, I am applying for the post. [tbh] I have the skills.",
      "explanation": "Formal: no slang.",
      "form": "tap"
    },
    {
      "id": "slang-shortforms.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the pushy short form.",
      "text": "Sir, please send the report [asap].",
      "explanation": "*as soon as you can*.",
      "form": "tap"
    },
    {
      "id": "slang-shortforms.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Match the meaning.",
      "columns": [
        "by the way",
        "I don't know",
        "to be honest"
      ],
      "rows": [
        {
          "label": "btw",
          "answer": [
            0
          ]
        },
        {
          "label": "idk",
          "answer": [
            1
          ]
        },
        {
          "label": "tbh",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Short forms.",
      "form": "table"
    },
    {
      "id": "slang-shortforms.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Fine with a friend, or full words?",
      "columns": [
        "fine with a friend",
        "full words"
      ],
      "rows": [
        {
          "label": "a chat about a film",
          "answer": [
            0
          ]
        },
        {
          "label": "an email to a teacher",
          "answer": [
            1
          ]
        },
        {
          "label": "a cousins' group",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Match the reader.",
      "form": "table"
    },
    {
      "id": "slang-shortforms.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Match the spoken form.",
      "columns": [
        "going to",
        "want to",
        "got to"
      ],
      "rows": [
        {
          "label": "gonna",
          "answer": [
            0
          ]
        },
        {
          "label": "wanna",
          "answer": [
            1
          ]
        },
        {
          "label": "gotta",
          "answer": [
            2
          ]
        },
        {
          "label": "I'm gonna",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Spoken forms.",
      "form": "table"
    },
    {
      "id": "slang-shortforms.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the full words for *idk*.",
      "fields": [
        {
          "answers": [
            "I don't know",
            "I do not know"
          ],
          "format": "text"
        }
      ],
      "explanation": "*I don't know*.",
      "form": "fix"
    },
    {
      "id": "slang-shortforms.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "No worries, I'm in!"
      ],
      "explanation": "Casual.",
      "form": "fix"
    },
    {
      "id": "slang-shortforms.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Rewrite for an email to a teacher and type it: *idk if I'm gonna make it tmrw.*",
      "fields": [
        {
          "answers": [
            "I don't know if I'm going to make it tomorrow.",
            "I'm not sure if I'll be able to come tomorrow.",
            "I'm not sure if I'm going to make it tomorrow."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Full words.",
      "form": "fix"
    },
    {
      "id": "slang-shortforms.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the full words for *gonna*.",
      "fields": [
        {
          "answers": [
            "going to"
          ],
          "format": "text"
        }
      ],
      "explanation": "*going to*.",
      "form": "fix"
    },
    {
      "id": "slang-shortforms.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "DM me the address, please."
      ],
      "explanation": "A private message.",
      "form": "fix"
    },
    {
      "id": "slang-shortforms.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Rewrite for a manager and type it: *pls send asap.* (start *Could you*)",
      "fields": [
        {
          "answers": [
            "Could you send it as soon as you can, please?",
            "Could you please send it as soon as you can?",
            "Could you send it by Friday, please?",
            "Could you send it as soon as possible, please?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Full words, polite.",
      "form": "fix"
    },
    {
      "id": "slang-shortforms.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give the meanings of btw, idk and tbh. [2]",
      "modelAnswer": "btw means by the way, and idk means I don't know.\ntbh means to be honest.",
      "form": "short"
    },
    {
      "id": "slang-shortforms.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Where should you never use slang and short forms? [2]",
      "modelAnswer": "With managers, teachers, officials and clients.\nIn job applications and formal emails.",
      "form": "short"
    },
    {
      "id": "slang-shortforms.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why should you be careful with slang you've heard in films or videos? [3]",
      "modelAnswer": "Some slang is rude, crude or offensive.\nYou may not know its full meaning.\nLook it up first; it's fine to understand more than you use.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

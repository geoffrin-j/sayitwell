import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 24 (Say it better: precise words). Replies beyond "ok" and "nice", and replacing vague fillers.

export const replyWords: Topic = {
  id: "reply-words",
  ...usageLesson("reply-words", {
    title: "Replies and vague words: better than “ok” and “and all”",
    summary: "Short replies that fit the message: Sounds good, Got it, Will do, Noted, thanks; That's great news! and Congratulations! for good news; Sorry to hear that for bad news; You're welcome and No problem for thanks; Fair enough when you accept a point; and replacing vague fillers (thing, stuff, and all, etc. at the end of every list) with the actual words.",
    notes: [
      {
        heading: "One-word replies can sound cold",
        text: "*Ok* is fine for a quick yes, but to good news or a request it can sound uninterested. Match the reply to the message:\n- A plan: **Sounds good.** / **Works for me.**\n- An instruction: **Got it.** / **Will do.** / **Noted, thanks.**\n- Good news: **That's great news!** / **Congratulations!** / **Well done!**\n- Bad news: **Sorry to hear that.** / **I hope she feels better soon.**\n- Thanks: **You're welcome.** / **No problem.** / **Glad I could help.**\n- A fair point: **Fair enough.** / **Good point.**",
      },
      {
        heading: "Small differences that matter",
        tone: "tip",
        text: "- **Noted** alone can sound cold to a colleague; **Noted, thanks!** is warmer.\n- *Nice* or *Ok* to sad news sounds careless: always **Sorry to hear that.**\n- **Welcome** alone after *thank you* is common in India; **You're welcome** is clear everywhere.\n- **K** and **kk** are text-speak: fine with friends, not at work (see Unit 20).",
      },
      {
        heading: "Vague words: say the actual thing",
        text: "Fillers hide what you mean. Replace them with the real words:\n- *We had food and all* → **We had dinner, music and games.**\n- *Bring your stuff* → **Bring your ID card and laptop.**\n- *There are some things wrong with the report* → **Two figures in the report are wrong.**\n- *Pens, paper, etc. etc.* → **pens, paper and a stapler**\nUse **etc.** once, at the end of a list that really goes on, and only in writing. (For *like that only*, see Unit 14.)",
      },
      {
        heading: "Does this sound natural?",
        tone: "example",
        text: "- *Thanks for the update. Sounds good!* Natural.\n- *My grandmother is in hospital. — Oh ok.* Odd: **Sorry to hear that. I hope she feels better soon.**\n- *I got the job! — Nice.* A bit flat: **Congratulations! That's great news!**\n- *Please send the file by 5. — Will do.* Natural.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *I passed! — Ok.* → **Congratulations!** / **Well done!**\n- *My father is unwell. — Nice.* → **Sorry to hear that.**\n- *We went shopping and all* → **We went shopping and had lunch.** (say what)\n- *I bought vegetables, fruits, etc., etc.* → **I bought vegetables, fruit and some bread.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "Sounds good / Works for me", meaning: "Agreeing to a plan." },
        { term: "Got it / Will do / Noted, thanks", meaning: "Accepting an instruction." },
        { term: "Sorry to hear that", meaning: "For any bad news." },
        { term: "You're welcome / No problem", meaning: "Answering thanks." },
      ],
      points: ["Match the reply to the message.", "Never ok or nice to bad news.", "Say the actual thing, not and all or stuff."],
      mistakes: ["Ok to good news", "Nice to bad news", "and all", "etc., etc."],
      tip: "Before you send ok, ask: is this good news, bad news, a plan or thanks?",
    },
    choose: [
      { name: "good", question: "Your friend messages: *I got into the MBA course!* Best reply?", right: ["Congratulations! That's great news!", "Yes: warm and fitting."], wrong: [["Ok.", "Sounds uninterested."], ["Noted.", "Too cold for a friend's news."], ["Sorry to hear that.", "That's for bad news."]] },
      { name: "bad", question: "A colleague writes: *I'll be out today; my mother is in hospital.* Best reply?", right: ["Sorry to hear that. I hope she feels better soon.", "Yes."], wrong: [["Ok, nice.", "Careless for bad news."], ["Sounds good!", "That's for plans."], ["Congratulations!", "That's for good news."]] },
      { name: "task", question: "Your manager writes: *Please send the invoice by 4 pm.* Best reply?", right: ["Will do.", "Yes: you'll do it."], wrong: [["Fair enough.", "That accepts a point, not a task."], ["Congratulations!", "Doesn't fit."], ["Sorry to hear that.", "Doesn't fit."]] },
    ],
    speak: {
      prompt: "Listen, then say each reply with the right feeling in your voice.",
      lines: ["Congratulations! That's great news!", "Sorry to hear that. I hope she feels better soon.", "Sounds good. See you at six.", "Got it, thanks.", "You're welcome. Glad I could help."],
    },
    message: {
      prompt: "A family WhatsApp chat. Tap every reply that **doesn't fit** or is **too vague**. There are 4.",
      segments: [
        ok("Anu: I cleared the bank interview!", "Message.", true),
        err(1, "Vinod: Ok.", "Flat for good news: **Congratulations! That's great news!**"),
        ok("Amma: Well done, Anu! So proud of you.", "Correct."),
        ok("Anu: Thanks! But Appa has a fever today.", "Message.", true),
        err(2, "Vinod: Nice.", "Careless for bad news: **Sorry to hear that. Get well soon, Appa.**"),
        ok("Anu: Can someone bring the medicines tonight?", "Message.", true),
        err(3, "Vinod: Sure, I'll bring the stuff.", "Vague: **I'll bring the paracetamol and the cough syrup.**"),
        err(4, "Anu: Thanks a lot! — Vinod: Noted.", "Cold for family thanks: **You're welcome!** / **No problem!**"),
      ],
      ideas: ["Ok (good news) → Congratulations!", "Nice (bad news) → Sorry to hear that", "the stuff → name the medicines", "Noted (to thanks) → You're welcome"],
    },
    fixes: [
      { name: "fix1", question: "Write a reply to bad news and type it: *My laptop was stolen at the station.*", answers: ["Sorry to hear that.", "Oh no, sorry to hear that.", "I'm sorry to hear that.", "Oh no, I'm sorry to hear that.", "That's terrible, sorry to hear that."], why: "*Sorry to hear that.*" },
      { name: "fix2", question: "Make it specific and type it: *We had food and all at the party.* (biryani, cake and ice cream)", answers: ["We had biryani, cake and ice cream at the party.", "We had biryani, cake, and ice cream at the party.", "At the party we had biryani, cake and ice cream."], why: "Say the actual things." },
    ],
    teach: {
      prompt: "Teach it: how do you reply well to short messages, and why avoid vague words?",
      model: "Match the reply to the message. For a plan, say Sounds good. For an instruction, Got it or Will do. For good news, Congratulations or That's great news. For bad news, always Sorry to hear that, never ok or nice. For thanks, You're welcome or No problem. Noted alone can sound cold, so add thanks. Vague words like stuff, things or and all hide what you mean, so say the actual thing: I'll bring the cough syrup, not I'll bring the stuff.",
    },
    exam: {
      sort: { question: "Which reply fits?", columns: ["Congratulations!", "Sorry to hear that.", "Will do."], rows: [["I passed my driving test!", 0], ["Our flight is cancelled.", 1], ["Please call the client today.", 2], ["We're getting married!", 0]], why: "Good news, bad news, instruction." },
      tap: { question: "Tap the vague words.", text: "Please bring your [stuff] for the trip.", why: "Say what: *your ID, a jacket and water*." },
      fix: { question: "Reply to thanks and type it: *Thanks for picking me up!*", answers: ["You're welcome.", "You're welcome!", "No problem.", "No problem!", "Glad I could help.", "Glad I could help!", "Any time.", "Any time!"], why: "*You're welcome* / *No problem*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "reply-words.p-plan",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*Let's meet at 6 at the café.* Best reply?",
      "options": [
        {
          "text": "Sorry to hear that.",
          "feedback": "For bad news."
        },
        {
          "text": "You're welcome.",
          "feedback": "For thanks."
        },
        {
          "text": "Sounds good!",
          "correct": true,
          "feedback": "Yes: agreeing to a plan."
        },
        {
          "text": "Congratulations!",
          "feedback": "For good news."
        }
      ]
    },
    {
      "id": "reply-words.p-thanks",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*Thanks for the lift!* Best reply?",
      "options": [
        {
          "text": "No problem!",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Got it.",
          "feedback": "For instructions."
        },
        {
          "text": "Fair enough.",
          "feedback": "For accepting a point."
        },
        {
          "text": "Sounds good!",
          "feedback": "For plans."
        }
      ]
    },
    {
      "id": "reply-words.p-sad",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*My dog died this morning.* Best reply?",
      "options": [
        {
          "text": "Noted.",
          "feedback": "Cold."
        },
        {
          "text": "Ok.",
          "feedback": "Careless for bad news."
        },
        {
          "text": "I'm so sorry to hear that.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Nice.",
          "feedback": "Careless for bad news."
        }
      ]
    },
    {
      "id": "reply-words.p-noted",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is the warmest reply to a colleague's update?",
      "options": [
        {
          "text": "Noted.",
          "feedback": "Can sound cold alone."
        },
        {
          "text": "Noted, thanks!",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "K.",
          "feedback": "Text-speak."
        },
        {
          "text": "Hmm.",
          "feedback": "Unclear."
        }
      ]
    },
    {
      "id": "reply-words.p-vague",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is most specific?",
      "options": [
        {
          "text": "Please bring your documents and all.",
          "feedback": "Vague."
        },
        {
          "text": "Please bring your Aadhaar card and two photos.",
          "correct": true,
          "feedback": "Yes: names the things."
        },
        {
          "text": "Please bring your stuff.",
          "feedback": "Vague."
        },
        {
          "text": "Please bring things etc. etc.",
          "feedback": "Vague."
        }
      ]
    },
    {
      "id": "reply-words.p-fair",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Your friend says the flight is cheaper on Tuesday, so you should go then. You accept. Best reply?",
      "options": [
        {
          "text": "Sorry to hear that.",
          "feedback": "For bad news."
        },
        {
          "text": "Fair enough.",
          "correct": true,
          "feedback": "Yes: accepting a point."
        },
        {
          "text": "You're welcome.",
          "feedback": "For thanks."
        },
        {
          "text": "Congratulations!",
          "feedback": "For good news."
        }
      ]
    },
    {
      "id": "reply-words.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the reply that doesn't fit good news.",
      "text": "I got the job! — [Ok.]",
      "explanation": "*Congratulations!*",
      "form": "tap"
    },
    {
      "id": "reply-words.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the reply that doesn't fit bad news.",
      "text": "My father is in hospital. — [Nice.]",
      "explanation": "*Sorry to hear that.*",
      "form": "tap"
    },
    {
      "id": "reply-words.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the vague word.",
      "text": "Don't forget your [stuff] for the gym.",
      "explanation": "Say what: *your shoes and towel*.",
      "form": "tap"
    },
    {
      "id": "reply-words.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the vague words.",
      "text": "At the wedding we had food [and all].",
      "explanation": "Say what: *food, music and dancing*.",
      "form": "tap"
    },
    {
      "id": "reply-words.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the reply that doesn't fit an instruction.",
      "text": "Please call the courier before noon. — [Congratulations!]",
      "explanation": "*Will do.* / *Got it.*",
      "form": "tap"
    },
    {
      "id": "reply-words.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the cold reply.",
      "text": "Thanks so much for helping me move! — [Noted.]",
      "explanation": "*You're welcome!* / *No problem!*",
      "form": "tap"
    },
    {
      "id": "reply-words.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which reply fits?",
      "columns": [
        "Congratulations!",
        "Sorry to hear that."
      ],
      "rows": [
        {
          "label": "We had a baby girl!",
          "answer": [
            0
          ]
        },
        {
          "label": "I lost my wallet.",
          "answer": [
            1
          ]
        },
        {
          "label": "I passed!",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Good news vs bad news.",
      "form": "table"
    },
    {
      "id": "reply-words.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which reply fits?",
      "columns": [
        "Sounds good.",
        "Will do.",
        "You're welcome."
      ],
      "rows": [
        {
          "label": "Let's have lunch at 1.",
          "answer": [
            0
          ]
        },
        {
          "label": "Please send the photos.",
          "answer": [
            1
          ]
        },
        {
          "label": "Thanks for your help!",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Plan, instruction, thanks.",
      "form": "table"
    },
    {
      "id": "reply-words.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Specific or vague?",
      "columns": [
        "specific",
        "vague"
      ],
      "rows": [
        {
          "label": "Bring water and a torch.",
          "answer": [
            0
          ]
        },
        {
          "label": "Bring your things.",
          "answer": [
            1
          ]
        },
        {
          "label": "We had dosa and coffee.",
          "answer": [
            0
          ]
        },
        {
          "label": "We had food and all.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Say the actual thing.",
      "form": "table"
    },
    {
      "id": "reply-words.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Reply to good news and type it: *I won the quiz!*",
      "fields": [
        {
          "answers": [
            "Congratulations!",
            "Congratulations! That's great news!",
            "Well done!",
            "That's great news!",
            "Congratulations, well done!"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Congratulations!*",
      "form": "fix"
    },
    {
      "id": "reply-words.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Reply to bad news and type it: *Our flight is cancelled.*",
      "fields": [
        {
          "answers": [
            "Sorry to hear that.",
            "Oh no, sorry to hear that.",
            "I'm sorry to hear that.",
            "Oh no, I'm sorry to hear that."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Sorry to hear that.*",
      "form": "fix"
    },
    {
      "id": "reply-words.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it warmer and type it: *Noted.* (to a colleague's update)",
      "fields": [
        {
          "answers": [
            "Noted, thanks!",
            "Noted, thanks.",
            "Thanks for the update!",
            "Thanks for the update.",
            "Got it, thanks!",
            "Got it, thanks."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Add thanks.",
      "form": "fix"
    },
    {
      "id": "reply-words.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it specific and type it: *I'll bring the stuff.* (plates and cups)",
      "fields": [
        {
          "answers": [
            "I'll bring the plates and cups.",
            "I will bring the plates and cups."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Name the things.",
      "form": "fix"
    },
    {
      "id": "reply-words.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it specific and type it: *We went to the beach and all.* (we swam and had lunch)",
      "fields": [
        {
          "answers": [
            "We went to the beach, swam and had lunch.",
            "We went to the beach, swam, and had lunch.",
            "We went to the beach, where we swam and had lunch."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Say what you did.",
      "form": "fix"
    },
    {
      "id": "reply-words.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Reply to an instruction and type it: *Please share the slides before the meeting.*",
      "fields": [
        {
          "answers": [
            "Will do.",
            "Will do!",
            "Got it.",
            "Got it!",
            "Sure, will do.",
            "Sure, I'll share them before the meeting.",
            "Will do, thanks.",
            "Got it, thanks."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Will do.* / *Got it.*",
      "form": "fix"
    },
    {
      "id": "reply-words.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give a good reply to good news and one to bad news. [2]",
      "modelAnswer": "Good news: Congratulations! That's great news!\nBad news: Sorry to hear that.",
      "form": "short"
    },
    {
      "id": "reply-words.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why can *Noted* or *Ok* sound cold? What's warmer? [2]",
      "modelAnswer": "One word can sound uninterested, especially to news or thanks.\nAdd warmth: Noted, thanks! or That's great news!",
      "form": "short"
    },
    {
      "id": "reply-words.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What are vague words? Give two and fix a sentence that uses one. [3]",
      "modelAnswer": "Vague words hide what you mean instead of naming it.\nFor example: stuff, things, and all.\nBring your stuff becomes Bring your ID card and laptop.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

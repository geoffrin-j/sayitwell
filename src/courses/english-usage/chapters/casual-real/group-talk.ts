import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 37 (Casual: fast natural speech). Following and joining a group conversation.

export const groupTalk: Topic = {
  id: "group-talk",
  ...usageLesson("group-talk", {
    title: "Keeping up when everyone talks at once",
    summary: "Following and joining a fast group conversation with friends or colleagues: catching the topic first (listen for names, places and times), not translating every word, catching up without stopping everything (Sorry, who's Rahul?, Wait, are we talking about Friday?), getting a turn in a lively group (So, about Friday…, Can I just say…, Oh, that reminds me…), timing (jump in at a pause or after a laugh), handing over (What do you think, Meera?), and slips like waiting for total silence before speaking, interrupting in the middle of someone's story, and pretending to understand.",
    workshop: "Listen to a lively group chat, then choose ways to catch up and get a turn.",
    notes: [
      {
        heading: "Catch the topic first",
        text: "In a group, people talk fast and sometimes at the same time. First catch **the topic**: listen for **names, places, days and numbers**. If you know it's about *Saturday's trip to Varkala*, the rest is much easier to follow.",
      },
      {
        heading: "Catch up without stopping everything",
        text: "Short, quick questions keep you in:\n- **Sorry, who's Rahul?**\n- **Wait, are we talking about Friday or Saturday?**\n- **Sorry, I missed that. Where?**\nDon't pretend to understand: you'll get lost and agree to things by mistake.",
      },
      {
        heading: "Getting a turn",
        text: "Lively groups rarely go silent. Jump in at **a pause, after a laugh, or when a story ends**:\n- **Can I just say…**\n- **Oh, that reminds me…**\n- **So, about Friday…**\nSay it a little louder, and keep the first sentence short.",
      },
      {
        heading: "Hand over, and include others",
        text: "- **What do you think, Meera?**\n- **Sorry, Arun, you were saying?** (giving a turn back to someone who was cut off)\nIncluding quieter people makes you the person everyone wants in the group.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- Waiting for total silence before speaking (it may never come)\n- Interrupting in the middle of someone's story\n- Pretending to understand\n- Long speeches when you finally get a turn\n- Translating every word in your head and falling behind",
      },
    ],
    sheet: {
      definitions: [
        { term: "jump in", meaning: "Start speaking in a lively conversation." },
        { term: "catch up", meaning: "Understand what you missed." },
      ],
      points: ["Catch the topic: names, places, days, numbers.", "Quick catch-up questions; don't pretend.", "Jump in at a pause; hand over to others."],
      mistakes: ["waiting for silence", "interrupting a story", "pretending to understand"],
      tip: "*Wait, are we talking about Friday?* keeps you in.",
    },
    listen: {
      title: "Planning a trip",
      intro: "Play the group chat. Who is going, where, and when?",
      rate: 1.0,
      lines: [
        "Arun: So, Varkala on Saturday, yes?",
        "Meera: Saturday's fine, but Rahul can't come till the afternoon.",
        "Divya: Who's driving? My car only takes four.",
        "Arun: I'll drive. Leave at seven?",
        "Meera: Seven? On a Saturday? Make it eight!",
        "Divya: Eight, then. Anu, you're coming, right?",
      ],
    },
    choose: [
      { name: "where", question: "Where and when is the trip?", right: ["Varkala, on Saturday", "Yes."], wrong: [["Varkala, on Sunday", "Saturday."], ["Kochi, on Saturday", "Varkala."], ["Varkala, at seven on Friday", "Saturday."]] },
      { name: "time", question: "What time will they leave?", right: ["eight", "Yes: they changed it from seven."], wrong: [["seven", "It changed."], ["in the afternoon", "That's Rahul."], ["four", "That's the car seats."]] },
      { name: "catch", question: "You missed who Rahul is. Best move?", right: ["Sorry, who's Rahul?", "Yes: quick."], wrong: [["nod and pretend", "You'll get lost."], ["Stop! Everyone explain from the start.", "Too much."], ["say nothing all evening", "Ask."]] },
    ],
    fixes: [
      { name: "catch-up", question: "Make it a quick catch-up question and type it: *I did not understand which day.* (start *Wait, are we*)", answers: ["Wait, are we talking about Friday or Saturday?", "Wait, are we talking about Saturday?", "Wait, are we talking about Friday?"], why: "Quick and clear." },
    ],
    orders: [
      { name: "reminds", question: "Put the words in order.", answers: ["Oh, that reminds me, I can bring snacks."], why: "Getting a turn." },
    ],
    teach: {
      prompt: "Teach it: how do you keep up with and join a fast group conversation?",
      model: "First catch the topic by listening for names, places, days and numbers, instead of translating every word. If you miss something, ask a quick question like Sorry, who's Rahul? or Wait, are we talking about Friday?, and don't pretend to understand. Lively groups rarely go silent, so jump in at a pause or after a laugh with Can I just say… or Oh, that reminds me…, and keep your first sentence short. Hand over to others with What do you think, Meera?",
    },
    exam: {
      sort: { question: "Good group habit or not?", columns: ["good", "not good"], rows: [["asking a quick catch-up question", 0], ["waiting for total silence", 1], ["jumping in after a laugh", 0], ["pretending to understand", 1]], why: "Keep up, join in." },
      tap: { question: "Tap the line that hands over to someone.", text: "That's my plan. [What do you think, Meera?]", why: "Including others." },
      fix: { question: "Type the two words: start speaking in a lively conversation. *___ ___*", answers: ["jump in"], why: "*jump in*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "group-talk.p-topic",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In a fast group chat, what should you catch first?",
      "options": [
        {
          "text": "every word",
          "feedback": "Too much."
        },
        {
          "text": "only the last word",
          "feedback": "No."
        },
        {
          "text": "the topic: names, places, days, numbers",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "the speakers' accents",
          "feedback": "Not first."
        }
      ]
    },
    {
      "id": "group-talk.p-pretend",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why not pretend to understand?",
      "options": [
        {
          "text": "No reason.",
          "feedback": "There is."
        },
        {
          "text": "It's illegal.",
          "feedback": "No."
        },
        {
          "text": "You'll get lost and might agree to things by mistake.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's rude.",
          "feedback": "Not the main reason."
        }
      ]
    },
    {
      "id": "group-talk.p-catch",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Quick way to catch up?",
      "options": [
        {
          "text": "Wait, are we talking about Friday?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Stop! Explain from the start.",
          "feedback": "Too much."
        },
        {
          "text": "say nothing",
          "feedback": "Ask."
        },
        {
          "text": "leave the group",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "group-talk.p-turn",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "When should you jump in?",
      "options": [
        {
          "text": "at a pause, after a laugh, or when a story ends",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "never",
          "feedback": "Join in."
        },
        {
          "text": "only in total silence",
          "feedback": "May never come."
        },
        {
          "text": "in the middle of someone's story",
          "feedback": "Interrupting."
        }
      ]
    },
    {
      "id": "group-talk.p-first",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Your first sentence when you jump in should be:",
      "options": [
        {
          "text": "a question about the weather",
          "feedback": "Stay on topic."
        },
        {
          "text": "short",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a long speech",
          "feedback": "No."
        },
        {
          "text": "in a whisper",
          "feedback": "Speak up a little."
        }
      ]
    },
    {
      "id": "group-talk.p-include",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "How do you include a quiet friend?",
      "options": [
        {
          "text": "speak for her",
          "feedback": "No."
        },
        {
          "text": "What do you think, Meera?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "ignore her",
          "feedback": "No."
        },
        {
          "text": "Why are you quiet?",
          "feedback": "Puts her on the spot."
        }
      ]
    },
    {
      "id": "group-talk.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the catch-up question.",
      "text": "[Sorry, who's Rahul?] Oh, Arun's cousin.",
      "explanation": "Catching up.",
      "form": "tap"
    },
    {
      "id": "group-talk.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the way of getting a turn.",
      "text": "[Oh, that reminds me,] I can bring snacks.",
      "explanation": "Getting a turn.",
      "form": "tap"
    },
    {
      "id": "group-talk.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the hand-over.",
      "text": "That's my plan. [What do you think, Meera?]",
      "explanation": "Including others.",
      "form": "tap"
    },
    {
      "id": "group-talk.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the check about the day.",
      "text": "[Wait, are we talking about Friday or Saturday?]",
      "explanation": "Checking.",
      "form": "tap"
    },
    {
      "id": "group-talk.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the giving back of a turn.",
      "text": "[Sorry, Arun, you were saying?]",
      "explanation": "Giving the turn back.",
      "form": "tap"
    },
    {
      "id": "group-talk.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the key information.",
      "text": "Varkala, then! [Saturday at eight], from Arun's house.",
      "explanation": "Day and time.",
      "form": "tap"
    },
    {
      "id": "group-talk.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Good group habit or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "asking a quick question",
          "answer": [
            0
          ]
        },
        {
          "label": "pretending to understand",
          "answer": [
            1
          ]
        },
        {
          "label": "jumping in after a laugh",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "group-talk.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Catching up or getting a turn?",
      "columns": [
        "catching up",
        "getting a turn"
      ],
      "rows": [
        {
          "label": "Sorry, who's Rahul?",
          "answer": [
            0
          ]
        },
        {
          "label": "Can I just say…",
          "answer": [
            1
          ]
        },
        {
          "label": "Wait, which day?",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Phrases.",
      "form": "table"
    },
    {
      "id": "group-talk.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good group habit or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "handing over to a quiet friend",
          "answer": [
            0
          ]
        },
        {
          "label": "interrupting in the middle of a story",
          "answer": [
            1
          ]
        },
        {
          "label": "catching names and numbers",
          "answer": [
            0
          ]
        },
        {
          "label": "translating every word in your head",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "group-talk.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the two words: start speaking in a lively conversation.",
      "fields": [
        {
          "answers": [
            "jump in"
          ],
          "format": "text"
        }
      ],
      "explanation": "*jump in*.",
      "form": "fix"
    },
    {
      "id": "group-talk.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Sorry, who's Rahul?"
      ],
      "explanation": "Catching up.",
      "form": "fix"
    },
    {
      "id": "group-talk.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it a quick catch-up question and type it: *I did not understand who is Rahul.* (start *Sorry, who's*)",
      "fields": [
        {
          "answers": [
            "Sorry, who's Rahul?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Quick.",
      "form": "fix"
    },
    {
      "id": "group-talk.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Hand over and type it: (to Meera; start *What do you*)",
      "fields": [
        {
          "answers": [
            "What do you think, Meera?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Including.",
      "form": "fix"
    },
    {
      "id": "group-talk.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Oh, that reminds me, I can bring snacks."
      ],
      "explanation": "Getting a turn.",
      "form": "fix"
    },
    {
      "id": "group-talk.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Give the turn back and type it: (Arun was cut off; start *Sorry, Arun*)",
      "fields": [
        {
          "answers": [
            "Sorry, Arun, you were saying?",
            "Sorry, Arun, go on.",
            "Sorry, Arun, what were you saying?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Giving back.",
      "form": "fix"
    },
    {
      "id": "group-talk.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What should you listen for first in a group conversation? [2]",
      "modelAnswer": "The topic of the conversation first.\nNames, places, days and numbers help you find it.",
      "form": "short"
    },
    {
      "id": "group-talk.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two quick catch-up questions. [2]",
      "modelAnswer": "Sorry, who's Rahul?\nWait, are we talking about Friday?",
      "form": "short"
    },
    {
      "id": "group-talk.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "How do you get a turn in a lively group? [3]",
      "modelAnswer": "Wait for a pause, a laugh, or the end of a story.\nUse Can I just say… or Oh, that reminds me…\nKeep your first sentence short and a little louder.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

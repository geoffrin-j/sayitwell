import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 27 (Casual: conversation skills). Changing the subject, silences, getting away.

export const changingSubject: Topic = {
  id: "changing-subject",
  ...usageLesson("changing-subject", {
    title: "By the way: changing the subject and getting away",
    summary: "Steering a casual conversation: moving to a new topic smoothly (By the way, Speaking of…, That reminds me, Oh, before I forget), coming back after an interruption (Anyway, as I was saying, Where was I?), getting out of an awkward topic (Let's talk about something happier), handling a short silence without panic, and ending a chat with a friend or neighbour kindly (I'll let you get on, I'd better get going, Lovely to see you), with slips like walking off mid-sentence and an abrupt Okay, bye.",
    workshop: "Choose the right linking phrase, end chats kindly, then put a goodbye in order.",
    notes: [
      {
        heading: "Moving to a new topic",
        text: "A smooth change has a **signal phrase**:\n- **By the way, …** (a new, unconnected topic): *By the way, did you hear about the bus strike?*\n- **Speaking of…** (linked to the last thing): *Speaking of food, have you tried the new biryani place?*\n- **That reminds me…** (something they said made you think of it)\n- **Oh, before I forget…** (something you must say)\nWithout a signal, a sudden new topic can sound as if you weren't listening.",
      },
      {
        heading: "Coming back",
        text: "After an interruption, a phone call or a side story:\n- **Anyway, as I was saying, …**\n- **Where was I? / Sorry, what were we saying?**\n- **Anyway, you were telling me about…** (kind: you bring it back to *them*)",
      },
      {
        heading: "Awkward topics and silences",
        text: "If a topic gets uncomfortable, steer away gently: **Anyway, let's talk about something happier. How's your sister?**\nA short silence is normal. Don't panic. Pick up something from earlier (*So, are you going to the festival?*) or something around you (*This tea's really good.*).",
      },
      {
        heading: "Ending a chat kindly",
        text: "Casual goodbyes have three steps:\n1. **A signal**: *Right… / Anyway…* (voice going down)\n2. **A reason, or a kind line**: *I'd better get going. / I'll let you get on. / I don't want to keep you.*\n3. **A warm close**: *Lovely to see you. / Say hi to your mum. / See you at the wedding!*\n*I'll let you get on* is kind: it suggests *they* are busy, not that you're bored.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- A new topic with no signal → **By the way, …**\n- *Okay, bye* in the middle of their story → wait, then **Right, I'd better get going.**\n- Walking away while they're still talking\n- *By the way* for something linked → **Speaking of…**\n- *I will make a move* (fine) but *I am going to make move* → **I'd better make a move.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "by the way", meaning: "Signal for a new, unconnected topic." },
        { term: "speaking of…", meaning: "Signal for a topic linked to the last one." },
        { term: "I'll let you get on", meaning: "A kind way to end a chat: you're busy, I won't keep you." },
      ],
      points: ["Signal a new topic.", "Bring the conversation back to them.", "End in three steps: signal, reason, warm close."],
      mistakes: ["a sudden topic change", "*Okay, bye* mid-story", "walking away while they talk"],
      tip: "End on a warm line: *Lovely to see you.*",
    },
    choose: [
      { name: "linked", question: "You're talking about cricket. You want to mention a cricket match on TV tonight. Best start?", right: ["Speaking of cricket, …", "Yes: it's linked."], wrong: [["By the way, …", "Fine, but *speaking of* is better for a linked topic."], ["Stop. …", "Too abrupt."], ["Anyway, as I was saying, …", "That's for coming back."]] },
      { name: "end", question: "Your neighbour is chatting, and you need to go. Kindest way?", right: ["Right, I'll let you get on. Lovely to see you!", "Yes: signal, kind line, warm close."], wrong: [["Okay, bye.", "Too abrupt."], ["I'm bored, I'm going.", "Unkind."], ["walk away while they talk", "Rude."]] },
      { name: "back", question: "Your friend's phone rang while they were telling you about their interview. Kind thing to say after?", right: ["Anyway, you were telling me about the interview.", "Yes: back to them."], wrong: [["So, about me…", "Bring it back to them."], ["Where was I?", "That's for your own story."], ["Okay, bye.", "They hadn't finished."]] },
    ],
    fixes: [
      { name: "move", question: "Correct it and type it: *I am going to make move now.*", answers: ["I'd better make a move now.", "I'd better make a move.", "I'm going to make a move now.", "I am going to make a move now."], why: "*make a move*." },
    ],
    orders: [
      { name: "get-on", question: "Put the words in order.", answers: ["I'll let you get on."], why: "A kind way to end a chat." },
    ],
    teach: {
      prompt: "Teach it: how do you change the subject and end a chat politely?",
      model: "Use a signal before a new topic: By the way for something unconnected, Speaking of for something linked, or That reminds me. After an interruption, say Anyway, as I was saying, or bring it back to the other person. If a topic gets uncomfortable, say Let's talk about something happier. End a chat in three steps: a signal like Right, a kind line like I'll let you get on, and a warm close like Lovely to see you.",
    },
    exam: {
      sort: { question: "New topic, coming back, or ending?", columns: ["new topic", "coming back", "ending"], rows: [["By the way, …", 0], ["Anyway, as I was saying, …", 1], ["I'd better get going.", 2], ["That reminds me, …", 0]], why: "Signal phrases." },
      tap: { question: "Tap the abrupt part.", text: "A: *…and then the doctor said—* B: [Okay, bye.]", why: "Wait for them to finish, then end kindly." },
      fix: { question: "Type the missing word: *___ of food, have you tried the new café?*", answers: ["Speaking"], why: "*Speaking of…* for a linked topic.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "changing-subject.p-btw",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which phrase signals a new, unconnected topic?",
      "options": [
        {
          "text": "I'll let you get on.",
          "feedback": "That's for ending."
        },
        {
          "text": "Speaking of…",
          "feedback": "That's for a linked topic."
        },
        {
          "text": "By the way, …",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Anyway, as I was saying, …",
          "feedback": "That's for coming back."
        }
      ]
    },
    {
      "id": "changing-subject.p-speaking",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "You're talking about the rain. You want to mention that your roof is leaking. Best start?",
      "options": [
        {
          "text": "Stop. …",
          "feedback": "Abrupt."
        },
        {
          "text": "By the way, …",
          "feedback": "Fine, but it's linked."
        },
        {
          "text": "Speaking of rain, …",
          "correct": true,
          "feedback": "Yes: linked."
        },
        {
          "text": "Right, I'd better go.",
          "feedback": "That ends the chat."
        }
      ]
    },
    {
      "id": "changing-subject.p-back",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "After a phone interruption, which line brings the conversation back kindly?",
      "options": [
        {
          "text": "So, about my week…",
          "feedback": "Back to them, not you."
        },
        {
          "text": "Anyway, you were telling me about your sister's wedding.",
          "correct": true,
          "feedback": "Yes: back to them."
        },
        {
          "text": "Okay, bye.",
          "feedback": "Too soon."
        },
        {
          "text": "What were we doing?",
          "feedback": "Unclear."
        }
      ]
    },
    {
      "id": "changing-subject.p-get-on",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why is *I'll let you get on* kind?",
      "options": [
        {
          "text": "it suggests they're busy, not that you're bored",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "it's very formal",
          "feedback": "It isn't."
        },
        {
          "text": "it asks them to leave",
          "feedback": "It's you leaving."
        },
        {
          "text": "it means you're angry",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "changing-subject.p-silence",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "There's a short silence in a chat with a neighbour. What's a good move?",
      "options": [
        {
          "text": "leave without a word",
          "feedback": "Rude."
        },
        {
          "text": "panic and apologise",
          "feedback": "Silence is normal."
        },
        {
          "text": "pick up something from earlier: *So, are you going to the festival?*",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "start talking about your salary",
          "feedback": "Too personal."
        }
      ]
    },
    {
      "id": "changing-subject.p-awkward",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A conversation turns to a friend's painful divorce, and they look uncomfortable. Kind move?",
      "options": [
        {
          "text": "Tell me everything.",
          "feedback": "Pushes them."
        },
        {
          "text": "Divorce is common.",
          "feedback": "Unhelpful."
        },
        {
          "text": "Anyway, let's talk about something happier. How's your new flat?",
          "correct": true,
          "feedback": "Yes: steer gently."
        },
        {
          "text": "Okay, bye.",
          "feedback": "Abrupt."
        }
      ]
    },
    {
      "id": "changing-subject.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the signal for a new topic.",
      "text": "[By the way], did you hear about the bus strike?",
      "explanation": "A signal phrase.",
      "form": "tap"
    },
    {
      "id": "changing-subject.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the abrupt ending.",
      "text": "A: *…and then my brother said—* B: [Okay, bye.]",
      "explanation": "Wait, then end kindly.",
      "form": "tap"
    },
    {
      "id": "changing-subject.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the phrase that ends the chat kindly.",
      "text": "Right, [I'll let you get on]. Lovely to see you!",
      "explanation": "A kind line.",
      "form": "tap"
    },
    {
      "id": "changing-subject.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the missing article's place.",
      "text": "I'd better make [move] now.",
      "explanation": "*make a move*.",
      "form": "tap"
    },
    {
      "id": "changing-subject.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the warm close.",
      "text": "Right, I'd better get going. [Say hi to your mum!]",
      "explanation": "Step 3: a warm close.",
      "form": "tap"
    },
    {
      "id": "changing-subject.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the phrase that should be *Speaking of*.",
      "text": "We were talking about food. [By the way], have you tried the new dosa place?",
      "explanation": "It's linked, so *Speaking of food*.",
      "form": "tap"
    },
    {
      "id": "changing-subject.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "New topic or ending?",
      "columns": [
        "new topic",
        "ending"
      ],
      "rows": [
        {
          "label": "By the way, …",
          "answer": [
            0
          ]
        },
        {
          "label": "I'd better get going.",
          "answer": [
            1
          ]
        },
        {
          "label": "That reminds me, …",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Signal phrases.",
      "form": "table"
    },
    {
      "id": "changing-subject.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which step of a goodbye?",
      "columns": [
        "signal",
        "kind line",
        "warm close"
      ],
      "rows": [
        {
          "label": "Right…",
          "answer": [
            0
          ]
        },
        {
          "label": "I don't want to keep you.",
          "answer": [
            1
          ]
        },
        {
          "label": "Lovely to see you.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Signal, reason, close.",
      "form": "table"
    },
    {
      "id": "changing-subject.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Linked topic or unconnected topic?",
      "columns": [
        "linked: Speaking of…",
        "unconnected: By the way…"
      ],
      "rows": [
        {
          "label": "talking about cricket → a cricket match tonight",
          "answer": [
            0
          ]
        },
        {
          "label": "talking about cricket → your new phone",
          "answer": [
            1
          ]
        },
        {
          "label": "talking about exams → exam results day",
          "answer": [
            0
          ]
        },
        {
          "label": "talking about exams → a wedding next week",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Pick the signal.",
      "form": "table"
    },
    {
      "id": "changing-subject.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the missing word: *By the ___, did you hear the news?*",
      "fields": [
        {
          "answers": [
            "way"
          ],
          "format": "text"
        }
      ],
      "explanation": "*By the way*.",
      "form": "fix"
    },
    {
      "id": "changing-subject.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I'll let you get on."
      ],
      "explanation": "A kind way to end.",
      "form": "fix"
    },
    {
      "id": "changing-subject.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *I am going to make move now.*",
      "fields": [
        {
          "answers": [
            "I'd better make a move now.",
            "I'd better make a move.",
            "I'm going to make a move now.",
            "I am going to make a move now."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*make a move*.",
      "form": "fix"
    },
    {
      "id": "changing-subject.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the missing word: *___ of exams, when are your results?*",
      "fields": [
        {
          "answers": [
            "Speaking"
          ],
          "format": "text"
        }
      ],
      "explanation": "*Speaking of…*.",
      "form": "fix"
    },
    {
      "id": "changing-subject.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Anyway, as I was saying, the bus never came."
      ],
      "explanation": "Coming back to your story.",
      "form": "fix"
    },
    {
      "id": "changing-subject.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct it and type it: *Anyway, as I was told, the bus was late.* (you're coming back to your own story)",
      "fields": [
        {
          "answers": [
            "Anyway, as I was saying, the bus was late."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*as I was saying*.",
      "form": "fix"
    },
    {
      "id": "changing-subject.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two phrases for starting a new topic. [2]",
      "modelAnswer": "By the way, for a new, unconnected topic.\nSpeaking of…, or That reminds me, for a linked topic.",
      "form": "short"
    },
    {
      "id": "changing-subject.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What are the three steps of ending a casual chat? [2]",
      "modelAnswer": "A signal like Right… and a kind line or reason like I'll let you get on.\nA warm close like Lovely to see you.",
      "form": "short"
    },
    {
      "id": "changing-subject.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three ways to handle a silence or an awkward topic. [3]",
      "modelAnswer": "Pick up something from earlier.\nComment on something around you.\nSteer gently: Let's talk about something happier.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

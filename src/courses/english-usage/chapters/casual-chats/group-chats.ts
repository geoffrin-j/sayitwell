import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 29 (Casual: messages and social media). Group chats.

export const groupChats: Topic = {
  id: "group-chats",
  ...usageLesson("group-chats", {
    title: "Group chats: joining in without flooding the group",
    summary: "Taking part in family, class, building and work group chats in English: one clear message instead of five short ones, replying to the right message (swipe to reply, or name the person: @Meera, yes, I can bring chairs), answering what was asked, organising something (a poll, a clear question with a deadline), wishes in a group (Happy birthday, Ravi! Have a great year), knowing when to move to a private chat, muting without leaving rudely, and slips like Noted, Ok, ok, ok, Good morning images every day and Please all confirm fast.",
    workshop: "Choose good group replies, fix the slips, then write a message that organises your group.",
    notes: [
      {
        heading: "One clear message",
        text: "Five short messages buzz everyone's phone five times. Put it in **one**:\n- ✗ *Hi* / *Guys* / *Saturday* / *Lunch?* / *My place*\n- ✓ **Hi all, lunch at my place on Saturday at 1? Let me know by Thursday so I can plan the food.**",
      },
      {
        heading: "Reply to the right thing",
        text: "In a busy group, it's unclear what *Yes!* answers. Make it clear:\n- **Swipe to reply** to the exact message, or\n- **Name the person**: *@Meera, yes, I can bring the chairs.*\n- Answer what was asked: if the question was *Who can come?*, say **I can come, but only after 4.**",
      },
      {
        heading: "Organising the group",
        text: "- One question, with a deadline: **Can everyone reply by Friday evening?**\n- Choices: **Option 1: Saturday. Option 2: Sunday.** (or a poll)\n- Summarise at the end: **So, Sunday at 5 at the park. See you all there!**",
      },
      {
        heading: "Wishes, and when to go private",
        text: "- Group wishes: **Happy birthday, Ravi! Have a wonderful year.** One message is enough.\n- Private things (money, a problem with one person, health news) go to a **private chat**: *I'll message you separately about that.*\n- Too many messages? **Mute** the group. Leaving suddenly can seem rude; if you leave, say a short goodbye.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- Five messages for one idea → **one message**\n- *Ok, ok, ok* / *Noted* to friends → **Sounds good!** / **Perfect, thanks!**\n- *Please all confirm fast* → **Could everyone reply by Friday, please?**\n- A good-morning image every day to a work group → keep work groups for work\n- Arguing with one person in front of everyone → **move to a private chat**",
      },
    ],
    sheet: {
      definitions: [
        { term: "mute (a group)", meaning: "Stop notifications without leaving." },
        { term: "swipe to reply", meaning: "Reply to one exact message so people know what you're answering." },
      ],
      points: ["One clear message, not five.", "Reply to the right message; answer what was asked.", "One question with a deadline; summarise; private things in private."],
      mistakes: ["five short messages", "Please all confirm fast", "arguing in the group"],
      tip: "Before sending: will this make sense to someone who just opened the chat?",
    },
    choose: [
      { name: "one", question: "You want to invite your class group for lunch. Best way?", right: ["Hi all, lunch at my place on Saturday at 1? Let me know by Thursday.", "Yes: one clear message with a deadline."], wrong: [["Hi / Guys / Lunch / Saturday?", "Four buzzes, unclear."], ["Lunch.", "Too unclear."], ["Please all confirm fast.", "Bossy, and confirm what?"]] },
      { name: "reply", question: "In a busy group, Meera asked who can bring chairs. Your clearest reply?", right: ["@Meera, I can bring four chairs.", "Yes: named, and it answers the question."], wrong: [["Yes", "Yes to what?"], ["Ok, ok", "Unclear."], ["a thumbs-up emoji", "Unclear in a busy chat."]] },
      { name: "private", question: "Your cousin hasn't paid you back ₹2,000. Where do you mention it?", right: ["in a private chat with your cousin", "Yes."], wrong: [["in the family group", "Embarrassing for everyone."], ["in a public post", "Never."], ["in the building group", "No."]] },
    ],
    write: {
      task: "Write one message (40–80 words) to your **building's residents' group**. The water tank will be **cleaned on Sunday from 9 am to 2 pm**, so there'll be no water then. Ask people to **store water on Saturday night**, and ask anyone with a problem to **message you privately**.",
      target: [40, 80],
      frame: [
        { label: "Greeting", hint: "*Hello everyone,*" },
        { label: "The news", hint: "*The water tank will be cleaned on Sunday…*" },
        { label: "What to do", hint: "*Please store some water on Saturday night.*" },
        { label: "Private contact + close", hint: "*If this is a problem, message me privately. Thanks!*" },
      ],
      parts: [
        { label: "When", pattern: /\bSunday\b/i, missing: "Say when: Sunday, 9 am to 2 pm." },
        { label: "What to do", pattern: /\bstore\b|\bkeep some water\b|\bfill\b/i, missing: "Tell people what to do: store water on Saturday night." },
        { label: "Private", pattern: /\bprivate(?:ly)?\b|\bmessage me\b|\bcall me\b/i, missing: "Ask people with a problem to message you privately." },
      ],
      checklist: ["One message, not several.", "When, clearly.", "What people should do.", "Private contact for problems.", "Friendly, no *Please all confirm fast*."],
      model: ["Hello everyone, the building water tank will be cleaned on Sunday from 9 am to 2 pm, so there will be no water during that time.", "Please store enough water on Saturday night for cooking and washing.", "If this is a problem for you, for example because of a family function, please message me privately and we'll work something out.", "Thanks, Suresh (2B)"],
    },
    teach: {
      prompt: "Teach it: how do you take part well in a group chat?",
      model: "Send one clear message instead of five short ones, because each message buzzes everyone's phone. Reply to the right message by swiping to reply or naming the person, and answer what was actually asked. When you organise something, ask one question with a deadline and summarise at the end. Wish someone once, keep private things like money or problems for a private chat, and mute a busy group instead of leaving suddenly.",
    },
    exam: {
      sort: { question: "Good group-chat habit or not?", columns: ["good", "not good"], rows: [["one clear message", 0], ["five short messages", 1], ["swiping to reply", 0], ["arguing with one person in the group", 1]], why: "Clear and considerate." },
      tap: { question: "Tap the bossy line.", text: "Hi all, picnic on Sunday. [Please all confirm fast.]", why: "*Could everyone reply by Friday, please?*" },
      fix: { question: "Type the word: stop notifications from a group without leaving it.", answers: ["mute"], why: "*mute*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "group-chats.p-one",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why send one message instead of five short ones in a group?",
      "options": [
        {
          "text": "Groups allow only one message.",
          "feedback": "No."
        },
        {
          "text": "Short messages are rude.",
          "feedback": "Not the reason."
        },
        {
          "text": "It's cheaper.",
          "feedback": "No."
        },
        {
          "text": "Each message buzzes everyone's phone.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "group-chats.p-reply",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In a busy group, how do you show what you're answering?",
      "options": [
        {
          "text": "type *Yes* only",
          "feedback": "Yes to what?"
        },
        {
          "text": "send a sticker",
          "feedback": "Unclear."
        },
        {
          "text": "swipe to reply, or name the person",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "reply in capitals",
          "feedback": "Shouting."
        }
      ]
    },
    {
      "id": "group-chats.p-deadline",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Best way to organise a group?",
      "options": [
        {
          "text": "no deadline",
          "feedback": "Hard to plan."
        },
        {
          "text": "ten reminders a day",
          "feedback": "Too many."
        },
        {
          "text": "Please all confirm fast.",
          "feedback": "Bossy and vague."
        },
        {
          "text": "one question with a deadline: *Can everyone reply by Friday?*",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "group-chats.p-private",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Where should you raise money a friend owes you?",
      "options": [
        {
          "text": "in the building group",
          "feedback": "No."
        },
        {
          "text": "in a private chat",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "in the class group",
          "feedback": "Embarrassing."
        },
        {
          "text": "in a public post",
          "feedback": "Never."
        }
      ]
    },
    {
      "id": "group-chats.p-mute",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The family group is too busy. Kindest option?",
      "options": [
        {
          "text": "tell everyone to stop",
          "feedback": "Rude."
        },
        {
          "text": "delete your account",
          "feedback": "Too much."
        },
        {
          "text": "leave suddenly without a word",
          "feedback": "Can seem rude."
        },
        {
          "text": "mute it",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "group-chats.p-wish",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "How many birthday messages should you send in a group?",
      "options": [
        {
          "text": "one every hour",
          "feedback": "No."
        },
        {
          "text": "five",
          "feedback": "Too many."
        },
        {
          "text": "none, ever",
          "feedback": "One is kind."
        },
        {
          "text": "one",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "group-chats.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the bossy line.",
      "text": "Hi all, picnic on Sunday. [Please all confirm fast.]",
      "explanation": "*Could everyone reply by Friday?*",
      "form": "tap"
    },
    {
      "id": "group-chats.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the unclear reply.",
      "text": "Meera: *Who can bring chairs?* You: [Yes]",
      "explanation": "*@Meera, I can bring four chairs.*",
      "form": "tap"
    },
    {
      "id": "group-chats.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the summary.",
      "text": "Thanks, everyone. [So, Sunday at 5 at the park.] See you all!",
      "explanation": "Summarise at the end.",
      "form": "tap"
    },
    {
      "id": "group-chats.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the private matter.",
      "text": "Hi all, see you Saturday. [Also, Ravi still owes me ₹2,000.]",
      "explanation": "Keep money private.",
      "form": "tap"
    },
    {
      "id": "group-chats.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the reply that sounds cold to friends.",
      "text": "Anu: *Lunch at my place Saturday?* You: [Noted.]",
      "explanation": "*Sounds good!*",
      "form": "tap"
    },
    {
      "id": "group-chats.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the deadline.",
      "text": "Can everyone reply [by Friday evening]?",
      "explanation": "A deadline.",
      "form": "tap"
    },
    {
      "id": "group-chats.p-sort-e",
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
          "label": "one clear message",
          "answer": [
            0
          ]
        },
        {
          "label": "five short messages",
          "answer": [
            1
          ]
        },
        {
          "label": "a question with a deadline",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "group-chats.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Group or private?",
      "columns": [
        "group",
        "private"
      ],
      "rows": [
        {
          "label": "a picnic plan",
          "answer": [
            0
          ]
        },
        {
          "label": "money someone owes you",
          "answer": [
            1
          ]
        },
        {
          "label": "a birthday wish",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Private things in private.",
      "form": "table"
    },
    {
      "id": "group-chats.p-sort-d",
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
          "label": "muting a busy group",
          "answer": [
            0
          ]
        },
        {
          "label": "arguing with one person in the group",
          "answer": [
            1
          ]
        },
        {
          "label": "naming the person you're answering",
          "answer": [
            0
          ]
        },
        {
          "label": "good-morning images every day in a work group",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Considerate habits.",
      "form": "table"
    },
    {
      "id": "group-chats.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word: stop notifications from a group without leaving it.",
      "fields": [
        {
          "answers": [
            "mute"
          ],
          "format": "text"
        }
      ],
      "explanation": "*mute*.",
      "form": "fix"
    },
    {
      "id": "group-chats.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Can everyone reply by Friday?"
      ],
      "explanation": "A deadline.",
      "form": "fix"
    },
    {
      "id": "group-chats.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it polite and type it: *Please all confirm fast.* (start *Could everyone*)",
      "fields": [
        {
          "answers": [
            "Could everyone reply by Friday, please?",
            "Could everyone please reply by Friday?",
            "Could everyone confirm by Friday, please?",
            "Could everyone let me know by Friday, please?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "A deadline, politely.",
      "form": "fix"
    },
    {
      "id": "group-chats.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it warmer and type it: *Noted.* (reply to a friend's lunch invitation; start *Sounds*)",
      "fields": [
        {
          "answers": [
            "Sounds good!",
            "Sounds great!",
            "Sounds good, thanks!",
            "Sounds great, see you there!"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Warmer.",
      "form": "fix"
    },
    {
      "id": "group-chats.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "I'll message you separately about that."
      ],
      "explanation": "Going private.",
      "form": "fix"
    },
    {
      "id": "group-chats.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it one clear message and type it: *Hi. Lunch. Saturday. My place.* (start *Hi all, lunch at my place*)",
      "fields": [
        {
          "answers": [
            "Hi all, lunch at my place on Saturday?",
            "Hi all, lunch at my place on Saturday!",
            "Hi all, lunch at my place on Saturday at 1?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "One message.",
      "form": "fix"
    },
    {
      "id": "group-chats.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two good group-chat habits. [2]",
      "modelAnswer": "Send one clear message instead of several short ones.\nReply to the right message, or name the person.",
      "form": "short"
    },
    {
      "id": "group-chats.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What should go in a private chat instead of the group? [2]",
      "modelAnswer": "Money, health news, or a problem with one person.\nAnything that could embarrass someone in front of others.",
      "form": "short"
    },
    {
      "id": "group-chats.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "How do you organise something in a group chat? [3]",
      "modelAnswer": "Ask one clear question with a deadline.\nGive options, or use a poll.\nSummarise the decision at the end.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

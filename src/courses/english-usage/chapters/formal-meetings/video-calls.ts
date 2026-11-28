import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 30 (Formal: work beyond the basics). Video calls with clients abroad.

export const videoCalls: Topic = {
  id: "video-calls",
  ...usageLesson("video-calls", {
    title: "Video calls with clients abroad",
    summary: "Video calls with clients and colleagues in other countries: time zones (Does 4 pm your time work? That's 9:30 pm for me), technical problems (You're on mute. I think you froze. Could you share your screen?), different accents and fast speech (Sorry, could you say that a bit more slowly? Just to check, you mean…?), checking understanding without saying Did you understand?, small talk across cultures (the weather, the weekend, not salary or religion), confirming decisions in writing afterwards, and slips like Are you getting me?, I am not able to listen you and What is the time there now? asked late.",
    workshop: "Listen to the start of a client call, then choose the best lines for problems and checking.",
    notes: [
      {
        heading: "Before the call: time zones",
        text: "- **Does 4 pm your time work for you? That's 9:30 pm for me, which is fine.**\n- Write times with the zone: **3 pm IST / 9:30 am GMT**.\n- Send the link and the agenda in advance.",
      },
      {
        heading: "Technical problems",
        text: "- **You're on mute.** / **I think you're on mute.**\n- **Sorry, you froze for a moment. Could you repeat the last part?**\n- **Your voice is breaking up. Shall I call you back?**\n- **Could you share your screen?** / **Can you see my screen now?**\n- **Sorry, I'll turn my camera off; the connection is weak.**",
      },
      {
        heading: "Accents and fast speech",
        text: "Everyone has an accent, including you. It's normal to ask:\n- **Sorry, could you say that a bit more slowly?**\n- **Sorry, I didn't catch the last part.**\n- **Just to check, you mean the March deadline, not April?**\nCheck *what you heard*, not whether they understood you. Not *Are you getting me?*: say **Does that make sense?** or **Is that clear, or shall I explain it another way?**",
      },
      {
        heading: "Small talk, and after the call",
        text: "- Safe: **How's the weather there? / Did you have a good weekend? / Is it the end of your day?**\n- Avoid: salary, religion, politics, age, marriage.\n- After the call, confirm in writing: **Thanks for the call today. To confirm: we'll deliver the first draft by 15 March, and you'll send feedback within a week.**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Are you getting me?* → **Does that make sense?**\n- *I am not able to listen you* → **Sorry, I can't hear you.**\n- *Did you understand?* (sounds like a teacher) → **Is that clear?**\n- Nodding when you didn't understand → **Sorry, could you repeat that?**\n- No written follow-up after a decision",
      },
    ],
    sheet: {
      definitions: [
        { term: "on mute", meaning: "Your microphone is off." },
        { term: "share your screen", meaning: "Let others see your computer screen." },
        { term: "time zone", meaning: "The local time in a region: IST, GMT." },
      ],
      points: ["Agree times in both zones.", "Name tech problems calmly.", "Check what you heard; confirm decisions in writing."],
      mistakes: ["Are you getting me?", "not able to listen you", "nodding without understanding"],
      tip: "*Just to check, you mean…?*",
    },
    listen: {
      title: "The start of a client call",
      intro: "Play the call. Listen for the problems, how Anu checks, and what they agree.",
      rate: 0.92,
      lines: [
        "Anu: Good morning, Daniel. Can you hear me?",
        "Daniel: Morning, Anu. Yes, but I think your camera is off.",
        "Anu: Sorry, the connection is weak, so I'll keep it off. Is that all right?",
        "Daniel: No problem. So, we'd like to move the launch from March to the end of April.",
        "Anu: Sorry, you broke up for a moment. Just to check, you'd like to launch at the end of April, not in March?",
        "Daniel: Exactly. Can your team manage that?",
        "Anu: Yes, that works for us. I'll send you an email today to confirm the new date.",
      ],
    },
    choose: [
      { name: "move", question: "What does Daniel want?", right: ["to move the launch to the end of April", "Yes."], wrong: [["to launch in March", "That was the old plan."], ["to cancel the launch", "No."], ["to turn the camera on", "He accepted it off."]] },
      { name: "check", question: "How did Anu check what she heard?", right: ["Just to check, you'd like to launch at the end of April, not in March?", "Yes."], wrong: [["Are you getting me?", "She didn't say that."], ["Did you understand?", "No."], ["She nodded.", "She checked aloud."]] },
      { name: "after", question: "What will Anu do after the call?", right: ["send an email to confirm the new date", "Yes: confirm in writing."], wrong: [["nothing", "She'll email."], ["call again tomorrow", "No."], ["post it in a group chat", "No."]] },
    ],
    fixes: [
      { name: "hear", question: "Correct it and type it: *I am not able to listen you.*", answers: ["Sorry, I can't hear you.", "I can't hear you.", "I cannot hear you.", "Sorry, I can't hear you very well."], why: "*hear*, not *listen*." },
      { name: "sense", question: "Make it polite and type it: *Are you getting me?* (start *Does that*)", answers: ["Does that make sense?"], why: "*Does that make sense?*" },
    ],
    teach: {
      prompt: "Teach it: how do you handle a video call with a client abroad?",
      model: "Agree the time in both time zones and send the link and agenda first. Name technical problems calmly: You're on mute, you froze, could you share your screen? Everyone has an accent, so it's normal to ask Could you say that a bit more slowly? and to check what you heard: Just to check, you mean the end of April? Ask Does that make sense? instead of Are you getting me? Keep small talk safe, and confirm every decision in a short email after the call.",
    },
    exam: {
      sort: { question: "Tech problem or checking understanding?", columns: ["tech problem", "checking"], rows: [["You're on mute.", 0], ["Just to check, you mean Friday?", 1], ["I think you froze.", 0], ["Sorry, could you say that more slowly?", 1]], why: "Two kinds of phrase." },
      tap: { question: "Tap the line that sounds like a teacher.", text: "So that's the plan. [Did you understand?]", why: "*Does that make sense?*" },
      fix: { question: "Type the missing word: your microphone is off. *You're on ___.*", answers: ["mute"], why: "*on mute*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "video-calls.p-mute",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Your client is talking but you hear nothing. Say:",
      "options": [
        {
          "text": "I am not able to listen you.",
          "feedback": "Not natural."
        },
        {
          "text": "Speak!",
          "feedback": "Rude."
        },
        {
          "text": "Your voice is not coming.",
          "feedback": "Not natural."
        },
        {
          "text": "I think you're on mute.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "video-calls.p-zone",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best way to suggest a time to a client in London?",
      "options": [
        {
          "text": "Does 4 pm your time work? That's 9:30 pm for me.",
          "correct": true,
          "feedback": "Yes: both zones."
        },
        {
          "text": "4 pm, Indian time only.",
          "feedback": "Give theirs too."
        },
        {
          "text": "Come at 4.",
          "feedback": "Which 4?"
        },
        {
          "text": "Join whenever.",
          "feedback": "Vague."
        }
      ]
    },
    {
      "id": "video-calls.p-slow",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The client speaks fast. Polite request?",
      "options": [
        {
          "text": "nod and hope",
          "feedback": "Ask."
        },
        {
          "text": "Your accent is bad.",
          "feedback": "Rude."
        },
        {
          "text": "Sorry, could you say that a bit more slowly?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Speak slowly.",
          "feedback": "Too direct."
        }
      ]
    },
    {
      "id": "video-calls.p-check",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Best way to check what you heard?",
      "options": [
        {
          "text": "Okay okay.",
          "feedback": "Checks nothing."
        },
        {
          "text": "Just to check, you mean the end of April, not March?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Did you understand?",
          "feedback": "Sounds like a teacher."
        },
        {
          "text": "Are you getting me?",
          "feedback": "Checks the wrong thing."
        }
      ]
    },
    {
      "id": "video-calls.p-smalltalk",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Safe small talk with a new foreign client?",
      "options": [
        {
          "text": "Why aren't you married?",
          "feedback": "Avoid."
        },
        {
          "text": "Did you have a good weekend?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "What's your religion?",
          "feedback": "Avoid."
        },
        {
          "text": "What's your salary?",
          "feedback": "Too personal."
        }
      ]
    },
    {
      "id": "video-calls.p-after",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "After a call where you agreed a new date, you should:",
      "options": [
        {
          "text": "wait for them to email",
          "feedback": "You confirm."
        },
        {
          "text": "do nothing",
          "feedback": "Confirm in writing."
        },
        {
          "text": "post it on social media",
          "feedback": "No."
        },
        {
          "text": "send a short email confirming it",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "video-calls.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the unnatural phrase.",
      "text": "Sorry, [I am not able to listen you].",
      "explanation": "*I can't hear you*.",
      "form": "tap"
    },
    {
      "id": "video-calls.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the tech-problem line.",
      "text": "[I think you froze.] Could you repeat the last part?",
      "explanation": "A tech problem.",
      "form": "tap"
    },
    {
      "id": "video-calls.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the checking phrase.",
      "text": "[Just to check, you mean Friday the 14th?]",
      "explanation": "Checking.",
      "form": "tap"
    },
    {
      "id": "video-calls.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the line that checks the wrong thing.",
      "text": "That's the plan. [Are you getting me?]",
      "explanation": "*Does that make sense?*",
      "form": "tap"
    },
    {
      "id": "video-calls.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the time with both zones.",
      "text": "Shall we meet at [4 pm your time, 9:30 pm mine]?",
      "explanation": "Both zones.",
      "form": "tap"
    },
    {
      "id": "video-calls.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the written confirmation.",
      "text": "[Thanks for the call. To confirm: first draft by 15 March.]",
      "explanation": "Confirm in writing.",
      "form": "tap"
    },
    {
      "id": "video-calls.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Tech problem or checking?",
      "columns": [
        "tech problem",
        "checking"
      ],
      "rows": [
        {
          "label": "You're on mute.",
          "answer": [
            0
          ]
        },
        {
          "label": "Just to check, you mean Friday?",
          "answer": [
            1
          ]
        },
        {
          "label": "You froze.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Phrases.",
      "form": "table"
    },
    {
      "id": "video-calls.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Natural or not?",
      "columns": [
        "natural",
        "not natural"
      ],
      "rows": [
        {
          "label": "Sorry, I can't hear you.",
          "answer": [
            0
          ]
        },
        {
          "label": "I am not able to listen you.",
          "answer": [
            1
          ]
        },
        {
          "label": "Does that make sense?",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Phrases.",
      "form": "table"
    },
    {
      "id": "video-calls.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Safe small talk or avoid?",
      "columns": [
        "safe",
        "avoid"
      ],
      "rows": [
        {
          "label": "the weather there",
          "answer": [
            0
          ]
        },
        {
          "label": "their salary",
          "answer": [
            1
          ]
        },
        {
          "label": "their weekend",
          "answer": [
            0
          ]
        },
        {
          "label": "their religion",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Small talk.",
      "form": "table"
    },
    {
      "id": "video-calls.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word: your microphone is off. *You're on ___.*",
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
      "id": "video-calls.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I think you're on mute."
      ],
      "explanation": "A tech problem.",
      "form": "fix"
    },
    {
      "id": "video-calls.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *I am not able to listen you.*",
      "fields": [
        {
          "answers": [
            "Sorry, I can't hear you.",
            "I can't hear you.",
            "I cannot hear you.",
            "Sorry, I can't hear you very well."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*hear*.",
      "form": "fix"
    },
    {
      "id": "video-calls.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it polite and type it: *Are you getting me?* (start *Does that*)",
      "fields": [
        {
          "answers": [
            "Does that make sense?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Does that make sense?*",
      "form": "fix"
    },
    {
      "id": "video-calls.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Just to check, you mean the end of April?"
      ],
      "explanation": "Checking.",
      "form": "fix"
    },
    {
      "id": "video-calls.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it a checking question and type it: *You said April.* (start *Just to check*)",
      "fields": [
        {
          "answers": [
            "Just to check, you said April?",
            "Just to check, you mean April?",
            "Just to check, did you say April?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Checking.",
      "form": "fix"
    },
    {
      "id": "video-calls.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two phrases for technical problems on a call. [2]",
      "modelAnswer": "I think you're on mute.\nSorry, you froze. Could you repeat that?",
      "form": "short"
    },
    {
      "id": "video-calls.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How do you check what you heard without sounding like a teacher? [2]",
      "modelAnswer": "Repeat it as a question: Just to check, you mean April?\nAsk Does that make sense? instead of Did you understand?",
      "form": "short"
    },
    {
      "id": "video-calls.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What should you do before and after a call with a client abroad? [3]",
      "modelAnswer": "Before: agree the time in both time zones.\nSend the link and the agenda in advance.\nAfter: confirm the decisions in a short email.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

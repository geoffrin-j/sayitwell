import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 12 (Listening). Phone messages and voicemail: who, why, what to do, how to reply.

export const phoneMessages: Topic = {
  id: "phone-messages",
  ...usageLesson("phone-messages", {
    title: "Phone messages and voicemail: who, why, call back when?",
    summary: "Catching what matters in a voicemail or phone message: who called, why, what they want you to do, and how to reach them (a number, a time); noting numbers and names as you listen (write while you listen, then play again to check); the phrases messages use (I'm calling about, could you get back to me, you can reach me on, any time after); and what to do if you missed something, with a sample voicemail from a clinic.",
    workshop: "Play the voicemail (as often as you like) and note the details, then answer.",
    notes: [
      {
        heading: "Four things in every message",
        text: "1. **Who** is calling (a name, a place)\n2. **Why** (*I'm calling about…*)\n3. **What to do** (*Please call back*, *Bring your report*, *No need to reply*)\n4. **How and when** to reach them (*You can reach me on 98470…*, *any time after 3*)",
      },
      {
        heading: "Write while you listen",
        tone: "tip",
        text: "Keep a pen or your notes app ready. Write **numbers** and **names** the moment you hear them, even half of them. Then play it again to **check and fill the gaps**. Numbers are usually said in groups: *nine eight four, seven zero, one two three four five*.",
      },
      {
        heading: "Phrases you'll hear",
        text: "- **I'm calling about** your appointment / the parcel\n- **Could you get back to me** = please call me back\n- **You can reach me on** … = my number is …\n- **any time after** 3 / **before** 6\n- **There's no need to call back** = you don't have to reply\n- **Just to let you know** … = information only",
      },
      {
        heading: "If you missed something",
        text: "Call back and ask: **I got your message, but I didn't catch the time. Could you tell me again?** That's normal and polite (see Unit 1).",
      },
    ],
    sheet: {
      definitions: [
        { term: "get back to me", meaning: "Call or reply to me." },
        { term: "you can reach me on", meaning: "My number is…" },
        { term: "no need to call back", meaning: "You don't have to reply." },
      ],
      points: ["Who, why, what to do, how and when.", "Write numbers and names as you hear them.", "Play again to check."],
      mistakes: ["trying to remember numbers without writing", "missing the action", "not calling back to check"],
      tip: "Numbers come in groups: write each group as you hear it.",
    },
    listen: {
      title: "Voicemail from a clinic",
      intro: "Play the voicemail. Note who called, why, what to do, and how to reach them.",
      rate: 0.9,
      lines: [
        "Hello, this is Deepa from Lakeside Clinic.",
        "I'm calling about your appointment with Doctor Mathew on Thursday.",
        "The doctor will be away that day, so we'd like to move it to Friday at eleven thirty.",
        "Could you get back to me to confirm? You can reach me on nine eight four seven zero, five five two one eight, any time after two pm.",
        "Please bring your blood test report with you. Thank you.",
      ],
    },
    choose: [
      { name: "who", question: "Who called?", right: ["Deepa from Lakeside Clinic", "Yes."], wrong: [["Doctor Mathew", "He's the doctor; Deepa called."], ["the hospital manager", "Not mentioned."], ["a pharmacy", "A clinic."]] },
      { name: "new", question: "What is the new appointment time?", right: ["Friday at 11:30", "Yes."], wrong: [["Thursday at 11:30", "Thursday was the old day."], ["Friday at 2 pm", "Two pm is when to call."], ["Friday at 1:30", "Eleven thirty."]] },
      { name: "do", question: "What two things must you do?", right: ["call back to confirm, and bring your blood test report", "Yes."], wrong: [["go on Thursday", "The appointment moved."], ["nothing; it's just information", "She asks you to call back."], ["call Doctor Mathew", "Call Deepa."]] },
    ],
    teach: {
      prompt: "Teach it: how do you catch what matters in a voicemail?",
      model: "Listen for four things: who is calling, why, what they want you to do, and how and when to reach them. Write numbers and names the moment you hear them, then play the message again to check and fill the gaps. Numbers usually come in groups. Know the phrases: I'm calling about, could you get back to me, you can reach me on, and there's no need to call back. If you missed something, call back and ask politely.",
    },
    exam: {
      sort: { question: "What does each phrase tell you?", columns: ["call back", "my number", "no reply needed"], rows: [["Could you get back to me?", 0], ["You can reach me on 98470…", 1], ["There's no need to call back.", 2], ["Please return my call.", 0]], why: "Message phrases." },
      tap: { question: "Tap what the caller wants you to do.", text: "Hi, it's Ravi. [Please send me the photos] when you can. Thanks!", why: "The action." },
      fix: { question: "From the clinic voicemail: what time can you call back after? Type it.", answers: ["2 pm", "2pm", "2", "2:00 pm", "two pm", "2 p.m."], why: "*any time after two pm*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "phone-messages.p-who",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Listen. Who is calling?",
      "options": [
        {
          "text": "the delivery boy",
          "feedback": "No."
        },
        {
          "text": "Rahul from the bank",
          "feedback": "The gas agency."
        },
        {
          "text": "Rahul from the gas agency",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a doctor",
          "feedback": "No."
        }
      ],
      "say": "Hi, this is Rahul from Sunrise Gas Agency, about your cylinder booking."
    },
    {
      "id": "phone-messages.p-why",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Listen. Why is she calling?",
      "options": [
        {
          "text": "to invite you",
          "feedback": "No."
        },
        {
          "text": "about a parcel that couldn't be delivered",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "about a bill",
          "feedback": "No."
        },
        {
          "text": "to sell something",
          "feedback": "No."
        }
      ],
      "say": "Hello, I'm calling about your parcel. We couldn't deliver it today because nobody was home."
    },
    {
      "id": "phone-messages.p-number",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Listen. What's the number to call back?",
      "options": [
        {
          "text": "89950 44321",
          "feedback": "Nine eight."
        },
        {
          "text": "98590 44321",
          "feedback": "Nine eight nine five zero."
        },
        {
          "text": "98950 44312",
          "feedback": "Listen again: four four three two one."
        },
        {
          "text": "98950 44321",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "say": "You can reach me on nine eight nine five zero, four four three two one."
    },
    {
      "id": "phone-messages.p-when",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Listen. When should you call back?",
      "options": [
        {
          "text": "before 4 pm",
          "feedback": "After."
        },
        {
          "text": "tomorrow",
          "feedback": "Today, after four."
        },
        {
          "text": "at 4 am",
          "feedback": "Pm."
        },
        {
          "text": "any time after 4 pm",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "say": "Could you get back to me any time after four pm today?"
    },
    {
      "id": "phone-messages.p-noneed",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Listen. Do you need to reply?",
      "options": [
        {
          "text": "Yes, by email.",
          "feedback": "No need."
        },
        {
          "text": "Only if you're free.",
          "feedback": "No need at all."
        },
        {
          "text": "No: it's just information.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Yes, today.",
          "feedback": "No need."
        }
      ],
      "say": "Just to let you know, your order has been shipped. There's no need to call back."
    },
    {
      "id": "phone-messages.p-missed",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "You missed the time in a voicemail. Best reply when you call back?",
      "options": [
        {
          "text": "Repeat your message.",
          "feedback": "Too blunt."
        },
        {
          "text": "I got your message, but I didn't catch the time. Could you tell me again?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "What time? Tell.",
          "feedback": "Too blunt."
        },
        {
          "text": "I didn't listen.",
          "feedback": "Not helpful."
        }
      ]
    },
    {
      "id": "phone-messages.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap who called.",
      "text": "Hello, this is [Priya] from the school office.",
      "explanation": "The name.",
      "form": "tap"
    },
    {
      "id": "phone-messages.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap why they called.",
      "text": "I'm calling about [your daughter's bus pass].",
      "explanation": "The reason.",
      "form": "tap"
    },
    {
      "id": "phone-messages.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap what you must do.",
      "text": "Your form is ready. [Please collect it from Room 4] before Friday.",
      "explanation": "The action.",
      "form": "tap"
    },
    {
      "id": "phone-messages.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap when to call.",
      "text": "Call me back [after six] today.",
      "explanation": "The time.",
      "form": "tap"
    },
    {
      "id": "phone-messages.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the words that mean you don't have to reply.",
      "text": "Your refund is done. [There's no need to call back].",
      "explanation": "No reply needed.",
      "form": "tap"
    },
    {
      "id": "phone-messages.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the number.",
      "text": "You can reach me on [98470 33219] any time.",
      "explanation": "The number.",
      "form": "tap"
    },
    {
      "id": "phone-messages.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "What does it tell you?",
      "columns": [
        "who",
        "why"
      ],
      "rows": [
        {
          "label": "This is Arun from the bank.",
          "answer": [
            0
          ]
        },
        {
          "label": "I'm calling about your loan.",
          "answer": [
            1
          ]
        },
        {
          "label": "It's Meena here.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Who and why.",
      "form": "table"
    },
    {
      "id": "phone-messages.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "What does the phrase mean?",
      "columns": [
        "call me back",
        "my number",
        "no reply needed"
      ],
      "rows": [
        {
          "label": "Could you get back to me?",
          "answer": [
            0
          ]
        },
        {
          "label": "You can reach me on…",
          "answer": [
            1
          ]
        },
        {
          "label": "Just to let you know…",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Message phrases.",
      "form": "table"
    },
    {
      "id": "phone-messages.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Which of the four things?",
      "columns": [
        "who",
        "why",
        "what to do",
        "how and when"
      ],
      "rows": [
        {
          "label": "This is Deepa from Lakeside Clinic.",
          "answer": [
            0
          ]
        },
        {
          "label": "about your appointment",
          "answer": [
            1
          ]
        },
        {
          "label": "please bring your report",
          "answer": [
            2
          ]
        },
        {
          "label": "any time after two",
          "answer": [
            3
          ]
        }
      ],
      "explanation": "Who, why, what, how and when.",
      "form": "table"
    },
    {
      "id": "phone-messages.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "*Hi, it's Kiran from Metro Movers.* Type who called (the company).",
      "fields": [
        {
          "answers": [
            "Metro Movers"
          ],
          "format": "text"
        }
      ],
      "explanation": "The company.",
      "form": "fix"
    },
    {
      "id": "phone-messages.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the phrase that means *call me back*: could you get ___ to me?",
      "fields": [
        {
          "answers": [
            "back"
          ],
          "format": "text"
        }
      ],
      "explanation": "*get back to me*.",
      "form": "fix"
    },
    {
      "id": "phone-messages.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "*You can reach me on 98470 61234.* Type the number.",
      "fields": [
        {
          "answers": [
            "98470 61234",
            "9847061234"
          ],
          "format": "text"
        }
      ],
      "explanation": "The number.",
      "form": "fix"
    },
    {
      "id": "phone-messages.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "*Please call any time before five.* Type the latest time to call.",
      "fields": [
        {
          "answers": [
            "5",
            "five",
            "5 pm",
            "5pm"
          ],
          "format": "text"
        }
      ],
      "explanation": "Before five.",
      "form": "fix"
    },
    {
      "id": "phone-messages.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "*I'm calling about your passport appointment on the 14th.* Type the date.",
      "fields": [
        {
          "answers": [
            "14th",
            "14",
            "the 14th"
          ],
          "format": "text"
        }
      ],
      "explanation": "The 14th.",
      "form": "fix"
    },
    {
      "id": "phone-messages.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "*Bring two photos and your old passport.* How many photos? Type the number.",
      "fields": [
        {
          "answers": [
            "2",
            "two"
          ],
          "format": "text"
        }
      ],
      "explanation": "Two.",
      "form": "fix"
    },
    {
      "id": "phone-messages.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What four things should you note from a voicemail? [2]",
      "modelAnswer": "Who is calling and why.\nWhat they want you to do, and how and when to reach them.",
      "form": "short"
    },
    {
      "id": "phone-messages.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why should you write numbers while you listen? [2]",
      "modelAnswer": "Numbers are hard to remember and come in quick groups.\nWrite each group as you hear it, then play again to check.",
      "form": "short"
    },
    {
      "id": "phone-messages.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "You missed part of a voicemail. What do you say when you call back? [3]",
      "modelAnswer": "Say who you are and that you got their message.\nSay what you didn't catch, like the time.\nAsk politely: Could you tell me again?",
      "form": "short"
    },
  ],
  // practice-bank:end
};

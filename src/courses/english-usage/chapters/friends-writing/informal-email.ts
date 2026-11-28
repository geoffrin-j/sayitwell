import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 10 (Sound-alikes and apostrophes), gap check 4. An informal email to a friend or relative.

export const informalEmail: Topic = {
  id: "informal-email",
  ...usageLesson("informal-email", {
    title: "An email to a friend or relative",
    summary: "Writing a friendly email or long message to someone you know: a warm greeting (Hi Meera, Dear Uncle), a friendly first line (Thanks for your message! / It was so good to see you last week), your news in short paragraphs, a question or two about them, any plan or invitation, a warm close (Take care, Love, See you soon), how it differs from a work email, and slips like Hope you are fine here also, Rest all fine, Convey my regards to all and Yours faithfully to a cousin.",
    workshop: "Choose friendly openings and closes, fix the slips, then write an email to a cousin.",
    notes: [
      {
        heading: "Open warmly",
        text: "- **Hi Meera,** / **Dear Uncle Joseph,** / **Hello Ravi,**\n- First line: **Thanks for your message!** / **It was so good to see you at the wedding.** / **Sorry I haven't written for so long.**\nNot *Respected Sir* or *Dear Sir/Madam*: those are for strangers and offices.",
      },
      {
        heading: "Your news, their news",
        text: "- **Your news**, in one or two short paragraphs: *I started my new job last month. It's busy, but the people are lovely.*\n- **Ask about them**: *How's your new flat? Is Appu enjoying school?*\nA question shows you care and gives them something to reply to.",
      },
      {
        heading: "A plan, then close warmly",
        text: "- A plan or an invitation: **We're coming to Kottayam in May. Are you free on the 12th?**\n- Close: **Take care,** / **Love,** (family, close friends) / **Best wishes,** / **See you soon,** then your name.\n- *Say hi to Amma for me.* (a warm extra)",
      },
      {
        heading: "Friendly, not careless",
        text: "Friendly emails can use short forms (*I'm*, *it's*) and exclamation marks, but still need full sentences, capitals and one ! at a time. *Yours faithfully* and *Kindly* belong in formal letters, not to your cousin.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Hope you are fine here also* → **I hope you're well.** / **How are you?**\n- *Rest all fine* → **Everything else is fine here.**\n- *Convey my regards to all* → **Say hi to everyone for me.**\n- *Yours faithfully* to a cousin → **Take care,** / **Love,**\n- No question about them at all",
      },
    ],
    sheet: {
      definitions: [{ term: "Take care", meaning: "A warm way to end a friendly email or message." }],
      points: ["Hi / Dear + name; a warm first line.", "Your news, a question about them, a plan.", "Close: Take care, Love, Best wishes."],
      mistakes: ["Hope you are fine here also", "Rest all fine", "Yours faithfully to family"],
      tip: "Ask at least one question about them.",
    },
    choose: [
      { name: "open", question: "Best opening for an email to your cousin?", right: ["Hi Meera, thanks for your message!", "Yes: warm."], wrong: [["Respected Madam,", "For offices."], ["Dear Sir/Madam,", "For strangers."], ["To Meera,", "Cold."]] },
      { name: "close", question: "Best close for an email to your aunt?", right: ["Take care, and see you in May! Love, Anu", "Yes."], wrong: [["Yours faithfully, Anu", "Formal letters only."], ["Regards, Ms Anu Thomas", "Too formal."], ["Kindly revert.", "Office language."]] },
      { name: "fine", question: "Natural way to say everyone at home is fine?", right: ["Everyone here is fine.", "Yes."], wrong: [["Rest all fine.", "Not natural."], ["All are fine here also.", "Not natural."], ["Here everybody fine only.", "No."]] },
    ],
    write: {
      task: "Write an email (70–120 words) to your cousin **Meera**. Thank her for her message, share **two pieces of news** (for example, a new job, a trip, a new pet), **ask her two questions**, and invite her to visit in **May**. Close warmly.",
      target: [70, 120],
      frame: [
        { label: "Greeting and first line", hint: "*Hi Meera, thanks for your message!*" },
        { label: "Your news", hint: "two pieces, short paragraphs" },
        { label: "Questions", hint: "*How's…? Are you…?*" },
        { label: "Invitation and close", hint: "*Can you come in May? Take care, …*" },
      ],
      parts: [
        { label: "A question", pattern: /\?/, missing: "Ask Meera at least one question about her." },
        { label: "May", pattern: /\bMay\b/, missing: "Invite her to visit in May." },
        { label: "A warm close", pattern: /\b(?:take care|love|best wishes|see you)\b/i, missing: "Close warmly: *Take care, / Love, / See you soon,*" },
      ],
      checklist: ["A warm greeting and first line.", "Two pieces of my news.", "At least two questions about her.", "An invitation for May.", "A warm close, not *Yours faithfully*."],
      model: ["Hi Meera,", "Thanks for your message, and congratulations on your exam results!", "I've got some news too. I started a new job at a travel agency last month, and I'm really enjoying it. Also, we've got a puppy! His name is Kuttan, and he chews everything.", "How's your new flat? Have you started your driving lessons yet?", "We'd love to see you. Can you come and stay for a few days in May?", "Take care, and say hi to everyone for me.", "Love,\nAnu"],
    },
    teach: {
      prompt: "Teach it: how do you write a friendly email?",
      model: "Start warmly with Hi or Dear and the name, and a friendly first line like Thanks for your message! Share your news in short paragraphs, ask at least one question about them, and add a plan or an invitation. Close with Take care, Love or Best wishes. Friendly is fine, but still use full sentences and capitals. Don't use Respected Sir, Kindly or Yours faithfully with family, and say Everyone here is fine, not Rest all fine.",
    },
    exam: {
      sort: { question: "Friendly email or formal letter?", columns: ["friendly email", "formal letter"], rows: [["Take care,", 0], ["Yours faithfully,", 1], ["Hi Meera,", 0], ["Dear Sir or Madam,", 1]], why: "Match the reader." },
      tap: { question: "Tap the unnatural phrase.", text: "We are all well. [Rest all fine.] How is your family?", why: "*Everything else is fine.*" },
      fix: { question: "Make it natural and type it: *Hope you are fine here also.*", answers: ["I hope you're well.", "I hope you are well.", "Hope you're well.", "I hope you're doing well."], why: "*I hope you're well.*" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "informal-email.p-open",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best opening for an email to your cousin?",
      "options": [
        {
          "text": "Hi Meera, thanks for your message!",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "To Meera,",
          "feedback": "Cold."
        },
        {
          "text": "Dear Sir/Madam,",
          "feedback": "For strangers."
        },
        {
          "text": "Respected Madam,",
          "feedback": "For offices."
        }
      ]
    },
    {
      "id": "informal-email.p-close",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best close for an email to your aunt?",
      "options": [
        {
          "text": "Love, Anu",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Yours faithfully, Anu",
          "feedback": "Formal letters."
        },
        {
          "text": "Regards, Ms Anu Thomas",
          "feedback": "Too formal."
        },
        {
          "text": "Kindly revert.",
          "feedback": "Office."
        }
      ]
    },
    {
      "id": "informal-email.p-question",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why ask a question about them?",
      "options": [
        {
          "text": "It shows you care and gives them something to reply to.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It isn't needed.",
          "feedback": "It helps."
        },
        {
          "text": "It's a rule.",
          "feedback": "No."
        },
        {
          "text": "It makes the email longer.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "informal-email.p-fine",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Natural way to say everyone at home is fine?",
      "options": [
        {
          "text": "Everyone here is fine.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Fine only.",
          "feedback": "No."
        },
        {
          "text": "Rest all fine.",
          "feedback": "Not natural."
        },
        {
          "text": "All are fine here also.",
          "feedback": "Not natural."
        }
      ]
    },
    {
      "id": "informal-email.p-hope",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Natural way to hope they're well?",
      "options": [
        {
          "text": "Hope you are fine here also.",
          "feedback": "Not natural."
        },
        {
          "text": "I hope you're well.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "You fine?",
          "feedback": "Too short."
        },
        {
          "text": "I am hoping you are being fine.",
          "feedback": "Not natural."
        }
      ]
    },
    {
      "id": "informal-email.p-regards",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Natural way to send greetings to the family?",
      "options": [
        {
          "text": "Convey my regards to all.",
          "feedback": "Stiff for family."
        },
        {
          "text": "All say hi.",
          "feedback": "Unclear."
        },
        {
          "text": "Regards to all members.",
          "feedback": "Stiff."
        },
        {
          "text": "Say hi to everyone for me.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "informal-email.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the greeting that's too formal for a cousin.",
      "text": "[Respected Madam,] How are you?",
      "explanation": "*Hi Meera,*",
      "form": "tap"
    },
    {
      "id": "informal-email.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the close that's too formal.",
      "text": "See you in May! [Yours faithfully,] Anu",
      "explanation": "*Love, / Take care,*",
      "form": "tap"
    },
    {
      "id": "informal-email.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the unnatural phrase.",
      "text": "We're all well. [Rest all fine.]",
      "explanation": "*Everything else is fine.*",
      "form": "tap"
    },
    {
      "id": "informal-email.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the question about them.",
      "text": "I started a new job. [How's your new flat?]",
      "explanation": "A question.",
      "form": "tap"
    },
    {
      "id": "informal-email.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the stiff phrase.",
      "text": "[Convey my regards to all.] Take care!",
      "explanation": "*Say hi to everyone for me.*",
      "form": "tap"
    },
    {
      "id": "informal-email.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the invitation.",
      "text": "[Can you come and stay in May?] We'd love to see you.",
      "explanation": "An invitation.",
      "form": "tap"
    },
    {
      "id": "informal-email.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Friendly email or formal letter?",
      "columns": [
        "friendly",
        "formal"
      ],
      "rows": [
        {
          "label": "Take care,",
          "answer": [
            0
          ]
        },
        {
          "label": "Yours faithfully,",
          "answer": [
            1
          ]
        },
        {
          "label": "Hi Meera,",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Match the reader.",
      "form": "table"
    },
    {
      "id": "informal-email.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which part of the email?",
      "columns": [
        "opening",
        "news",
        "close"
      ],
      "rows": [
        {
          "label": "Thanks for your message!",
          "answer": [
            0
          ]
        },
        {
          "label": "I started a new job last month.",
          "answer": [
            1
          ]
        },
        {
          "label": "Take care, and see you soon!",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Parts.",
      "form": "table"
    },
    {
      "id": "informal-email.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Natural or not?",
      "columns": [
        "natural",
        "not natural"
      ],
      "rows": [
        {
          "label": "I hope you're well.",
          "answer": [
            0
          ]
        },
        {
          "label": "Hope you are fine here also.",
          "answer": [
            1
          ]
        },
        {
          "label": "Say hi to everyone for me.",
          "answer": [
            0
          ]
        },
        {
          "label": "Rest all fine.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Natural phrases.",
      "form": "table"
    },
    {
      "id": "informal-email.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Make it natural and type it: *Rest all fine.*",
      "fields": [
        {
          "answers": [
            "Everything else is fine.",
            "Everyone else is fine.",
            "Everything else is fine here."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Natural.",
      "form": "fix"
    },
    {
      "id": "informal-email.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Thanks for your message!"
      ],
      "explanation": "A friendly first line.",
      "form": "fix"
    },
    {
      "id": "informal-email.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it natural and type it: *Hope you are fine here also.*",
      "fields": [
        {
          "answers": [
            "I hope you're well.",
            "I hope you are well.",
            "Hope you're well.",
            "I hope you're doing well."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Natural.",
      "form": "fix"
    },
    {
      "id": "informal-email.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it warm and type it: *Convey my regards to all.* (start *Say hi*)",
      "fields": [
        {
          "answers": [
            "Say hi to everyone for me.",
            "Say hi to everyone."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Warmer.",
      "form": "fix"
    },
    {
      "id": "informal-email.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Say hi to everyone for me."
      ],
      "explanation": "A warm extra.",
      "form": "fix"
    },
    {
      "id": "informal-email.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it an invitation and type it: *You come in May.* (start *Can you*)",
      "fields": [
        {
          "answers": [
            "Can you come in May?",
            "Can you come and stay in May?",
            "Can you come and visit in May?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "A friendly invitation.",
      "form": "fix"
    },
    {
      "id": "informal-email.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give a friendly opening and a friendly close for an email to a cousin. [2]",
      "modelAnswer": "Hi Meera, thanks for your message!\nTake care, or Love, and your name.",
      "form": "short"
    },
    {
      "id": "informal-email.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why ask questions in a friendly email? [2]",
      "modelAnswer": "It shows you care about them.\nIt gives them something to reply to.",
      "form": "short"
    },
    {
      "id": "informal-email.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What should a friendly email include? [3]",
      "modelAnswer": "A warm greeting and first line.\nYour news, and a question or two about them.\nA plan or invitation, and a warm close.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

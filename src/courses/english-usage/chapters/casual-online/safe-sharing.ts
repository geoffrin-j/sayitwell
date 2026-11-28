import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 29 (Casual: messages and social media). What's safe to share online.

export const safeSharing: Topic = {
  id: "safe-sharing",
  ...usageLesson("safe-sharing", {
    title: "What's safe to share, and what to forward",
    summary: "Staying safe and fair online, with the English to do it: what never to post (home address, phone number in public, ID cards, boarding passes, OTPs, travel dates while your house is empty), asking before posting a photo of someone else (Is it okay if I post this?), the language of scam messages (urgent, limited time, click here, you have won, your account will be blocked), checking before forwarding (Where is this from? Is it on an official site?), kindly asking a relative to stop forwarding false news, and reporting and blocking.",
    workshop: "Spot the scam signs, sort safe and unsafe posts, then write a kind reply to a false forward.",
    notes: [
      {
        heading: "Never post publicly",
        text: "- Your **home address**, your **phone number** in a public post\n- Photos of **ID cards**, **bank cards**, **boarding passes** or **tickets** (they have codes and numbers)\n- **OTPs, PINs, passwords**: never, to anyone\n- **Travel dates** while your home is empty: post the photos **after** you're back\n- Children's **school name and uniform** in public photos",
      },
      {
        heading: "Ask before posting someone else",
        text: "- **Is it okay if I post this photo of you?**\n- **Could you take down that photo of me, please? I'd rather it wasn't public.**\nAlways ask before posting photos of children who aren't yours.",
      },
      {
        heading: "The language of scams",
        text: "Scam messages use the same words again and again:\n- **URGENT**, **immediately**, **within 24 hours**, **last chance**\n- **You have won** a prize / a lottery you never entered\n- **Your account will be blocked** unless you click here / share your OTP\n- **Click this link** to claim / verify / update KYC\n- A friend's number asking for **money urgently** (call them on their usual number to check)\nReal banks and offices don't ask for OTPs or passwords by message.",
      },
      {
        heading: "Before you forward",
        text: "Ask: **Who wrote this? Where is it from? Is it on an official website or a trusted news site? Does it try to make me angry or scared?** If you can't check it, **don't forward it**.\nTo a relative who forwards false news, kindly:\n- *Thanks, Chechi, but I checked, and this one isn't true. The health department's website says… Maybe we shouldn't forward it.*",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- Posting a boarding pass photo (it has a code)\n- *Going to Goa for a week, house empty!* → post **after** the trip\n- Forwarding first, checking later\n- Replying to a scam to argue with it → **don't reply; block and report**\n- Telling a relative *You are stupid to forward this* → **kindly, with a source**",
      },
    ],
    sheet: {
      definitions: [
        { term: "scam", meaning: "A trick to steal money or information." },
        { term: "forward", meaning: "Send a message you received on to other people." },
        { term: "block / report", meaning: "Stop someone contacting you / tell the app about them." },
      ],
      points: ["Never post addresses, ID, tickets, OTPs, or travel dates while away.", "Ask before posting other people.", "Scam words: urgent, you have won, click here; check before forwarding."],
      mistakes: ["boarding-pass photos", "forwarding first", "arguing with scammers"],
      tip: "Can't check it? Don't forward it.",
    },
    choose: [
      { name: "scam", question: "Which message is most likely a scam?", right: ["URGENT: Your account will be blocked in 24 hours. Click here and enter your OTP.", "Yes: urgent, a link and an OTP."], wrong: [["Your electricity bill for March is ₹840. Pay at the office or on the official website.", "Normal information."], ["Hi, it's Meera. Running late, see you at 6.", "Normal."], ["Your parcel will arrive tomorrow.", "Normal, if you ordered something."]] },
      { name: "photo", question: "You want to post a group photo from a friend's wedding. What first?", right: ["ask the people in it: *Is it okay if I post this?*", "Yes."], wrong: [["post it and tag everyone", "Ask first."], ["post it with the venue address", "Ask, and skip details."], ["post only the children", "Ask the parents first."]] },
      { name: "forward", question: "Your uncle forwards a scary health message with no source. Kind reply?", right: ["Thanks, Uncle, but I checked and this one isn't true. Maybe we shouldn't forward it.", "Yes: kind, with a reason."], wrong: [["You are stupid to forward this.", "Unkind."], ["forward it to 20 more people", "No."], ["ignore it forever", "A kind reply can help."]] },
    ],
    write: {
      task: "Your aunt sent this to the family group: *URGENT!!! Drinking hot water with lemon cures all fevers in one day. Forward to everyone!* Write a kind reply (40–80 words) that thanks her, says it isn't true or isn't proven, suggests where to check (a doctor, an official health website), and asks gently not to forward it.",
      target: [40, 80],
      frame: [
        { label: "Thanks", hint: "*Thanks, Aunty, I know you're trying to help.*" },
        { label: "Not true / not proven", hint: "*But I checked, and…*" },
        { label: "Where to check", hint: "*a doctor, the health department's website*" },
        { label: "Gentle request", hint: "*Maybe we shouldn't forward this one?*" },
      ],
      parts: [
        { label: "Thanks", pattern: /\bthank/i, missing: "Start kindly: thank her." },
        { label: "Not true", pattern: /\b(?:not true|isn't true|isn't proven|not proven|no evidence|false)\b/i, missing: "Say gently that it isn't true or proven." },
        { label: "Where to check", pattern: /\b(?:doctor|official|website|health department|ministry)\b/i, missing: "Suggest where to check: a doctor or an official health website." },
      ],
      checklist: ["I thanked her kindly.", "I said it isn't true or proven.", "I suggested where to check.", "A gentle request not to forward.", "No capitals, no *stupid*."],
      model: ["Thanks, Aunty, I know you're trying to help everyone. But I checked, and this isn't true: hot water with lemon is fine to drink, but it doesn't cure fevers. If someone has a fever for more than a day or two, it's best to see a doctor or check the health department's website. Maybe we shouldn't forward this one?"],
    },
    teach: {
      prompt: "Teach it: how do you stay safe and fair online?",
      model: "Never post your address, ID cards, tickets or boarding passes, or your travel dates while your home is empty, and never share OTPs or passwords. Ask before posting photos of other people, especially children. Learn the language of scams: urgent, you have won, your account will be blocked, click here. Before forwarding, ask who wrote it and whether an official or trusted source says the same; if you can't check it, don't forward it. If a relative forwards false news, reply kindly with a reliable source.",
    },
    exam: {
      sort: { question: "Safe to post publicly, or not?", columns: ["safe", "not safe"], rows: [["a photo of a sunset", 0], ["a photo of your boarding pass", 1], ["*Back from a lovely trip to Goa!*", 0], ["*Away for two weeks, house empty!*", 1]], why: "Codes, addresses and empty homes stay private." },
      tap: { question: "Tap the scam sign.", text: "Dear customer, [you have won ₹50,000]. Reply with your bank details.", why: "You didn't enter: a scam." },
      fix: { question: "Type the word: a trick to steal money or information.", answers: ["scam"], why: "*scam*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "safe-sharing.p-never",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which should you never post publicly?",
      "options": [
        {
          "text": "a plate of food",
          "feedback": "Safe."
        },
        {
          "text": "a photo of your boarding pass",
          "correct": true,
          "feedback": "Yes: it has a code."
        },
        {
          "text": "a flower",
          "feedback": "Safe."
        },
        {
          "text": "a sunset",
          "feedback": "Safe."
        }
      ]
    },
    {
      "id": "safe-sharing.p-travel",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "When should you post holiday photos?",
      "options": [
        {
          "text": "with your address",
          "feedback": "Never."
        },
        {
          "text": "before you leave, with dates",
          "feedback": "Risky."
        },
        {
          "text": "after you're back home",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "while your house is empty",
          "feedback": "Risky."
        }
      ]
    },
    {
      "id": "safe-sharing.p-photo",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Before posting a photo of a friend, you should:",
      "options": [
        {
          "text": "add their address",
          "feedback": "Never."
        },
        {
          "text": "post it anyway",
          "feedback": "Ask."
        },
        {
          "text": "ask: *Is it okay if I post this?*",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "tag them without asking",
          "feedback": "Ask first."
        }
      ]
    },
    {
      "id": "safe-sharing.p-scam",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which words often appear in scam messages?",
      "options": [
        {
          "text": "happy birthday",
          "feedback": "Normal."
        },
        {
          "text": "meeting at 6",
          "feedback": "Normal."
        },
        {
          "text": "thank you, see you soon",
          "feedback": "Normal."
        },
        {
          "text": "URGENT, you have won, click here",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "safe-sharing.p-forward",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Before forwarding a message, ask:",
      "options": [
        {
          "text": "Who wrote it, and does an official or trusted source say the same?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Is it long?",
          "feedback": "No."
        },
        {
          "text": "Is it in capitals?",
          "feedback": "Not the test."
        },
        {
          "text": "Will it get lots of likes?",
          "feedback": "Not the point."
        }
      ]
    },
    {
      "id": "safe-sharing.p-money",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A friend's number messages you asking for money urgently. What do you do?",
      "options": [
        {
          "text": "forward it to the group",
          "feedback": "No."
        },
        {
          "text": "call them on their usual number to check",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "send money at once",
          "feedback": "It may be a scam."
        },
        {
          "text": "send your OTP",
          "feedback": "Never."
        }
      ]
    },
    {
      "id": "safe-sharing.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the unsafe part of the post.",
      "text": "Lovely trip! [Away until the 20th, house empty!]",
      "explanation": "Post after you're back.",
      "form": "tap"
    },
    {
      "id": "safe-sharing.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the scam sign.",
      "text": "Dear customer, [you have won ₹50,000]. Reply with your bank details.",
      "explanation": "You didn't enter.",
      "form": "tap"
    },
    {
      "id": "safe-sharing.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the request to share an OTP.",
      "text": "Your account will be blocked. [Share the OTP to stop this.]",
      "explanation": "Never share an OTP.",
      "form": "tap"
    },
    {
      "id": "safe-sharing.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the polite request about a photo.",
      "text": "[Could you take down that photo of me, please?] I'd rather it wasn't public.",
      "explanation": "Polite.",
      "form": "tap"
    },
    {
      "id": "safe-sharing.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the kind correction.",
      "text": "[Thanks, Chechi, but I checked, and this one isn't true.] Maybe we shouldn't forward it.",
      "explanation": "Kind, with a check.",
      "form": "tap"
    },
    {
      "id": "safe-sharing.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the unkind reply.",
      "text": "Uncle forwarded a false message. Reply: [You are stupid to forward this.]",
      "explanation": "Be kind, give a source.",
      "form": "tap"
    },
    {
      "id": "safe-sharing.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Safe to post publicly, or not?",
      "columns": [
        "safe",
        "not safe"
      ],
      "rows": [
        {
          "label": "a photo of a sunset",
          "answer": [
            0
          ]
        },
        {
          "label": "a photo of your ID card",
          "answer": [
            1
          ]
        },
        {
          "label": "a recipe",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "IDs stay private.",
      "form": "table"
    },
    {
      "id": "safe-sharing.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Scam sign or normal?",
      "columns": [
        "scam sign",
        "normal"
      ],
      "rows": [
        {
          "label": "URGENT: click within 24 hours",
          "answer": [
            0
          ]
        },
        {
          "label": "Your bill is ₹840, pay at the office",
          "answer": [
            1
          ]
        },
        {
          "label": "You have won a lottery you never entered",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Scam language.",
      "form": "table"
    },
    {
      "id": "safe-sharing.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good habit or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "checking before forwarding",
          "answer": [
            0
          ]
        },
        {
          "label": "forwarding first, checking later",
          "answer": [
            1
          ]
        },
        {
          "label": "blocking and reporting a scammer",
          "answer": [
            0
          ]
        },
        {
          "label": "arguing with a scammer",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Safe habits.",
      "form": "table"
    },
    {
      "id": "safe-sharing.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word: a trick to steal money or information.",
      "fields": [
        {
          "answers": [
            "scam"
          ],
          "format": "text"
        }
      ],
      "explanation": "*scam*.",
      "form": "fix"
    },
    {
      "id": "safe-sharing.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Is it okay if I post this?"
      ],
      "explanation": "Ask first.",
      "form": "fix"
    },
    {
      "id": "safe-sharing.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it a polite request and type it: *Remove my photo.* (start *Could you*)",
      "fields": [
        {
          "answers": [
            "Could you take down that photo of me, please?",
            "Could you remove that photo of me, please?",
            "Could you please take down that photo of me?",
            "Could you please remove my photo?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Polite.",
      "form": "fix"
    },
    {
      "id": "safe-sharing.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it kind and type it: *Stop forwarding fake news.* (start *Maybe we*)",
      "fields": [
        {
          "answers": [
            "Maybe we shouldn't forward this one.",
            "Maybe we shouldn't forward this.",
            "Maybe we should check before forwarding."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Kind.",
      "form": "fix"
    },
    {
      "id": "safe-sharing.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "If you can't check it, don't forward it."
      ],
      "explanation": "The rule.",
      "form": "fix"
    },
    {
      "id": "safe-sharing.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Ask before posting and type it: *I'm posting your photo.* (start *Is it okay*)",
      "fields": [
        {
          "answers": [
            "Is it okay if I post this photo of you?",
            "Is it okay if I post your photo?",
            "Is it okay if I post this photo?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Ask first.",
      "form": "fix"
    },
    {
      "id": "safe-sharing.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give four things you should never post publicly. [2]",
      "modelAnswer": "Your home address and your ID cards.\nBoarding passes or tickets, and your OTP or passwords.",
      "form": "short"
    },
    {
      "id": "safe-sharing.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give three words or phrases often found in scam messages. [2]",
      "modelAnswer": "URGENT, or your account will be blocked.\nYou have won, and click here.",
      "form": "short"
    },
    {
      "id": "safe-sharing.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "How do you check a message before forwarding it? [3]",
      "modelAnswer": "Ask who wrote it and where it's from.\nCheck an official website or a trusted news site.\nIf you can't check it, don't forward it.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

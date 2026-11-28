import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 12 (Listening). Following spoken instructions and directions in order.

export const instructionsListen: Topic = {
  id: "instructions",
  ...usageLesson("instructions", {
    title: "Following instructions you hear",
    summary: "Following spoken instructions and directions in the right order: listening for the order words (first, then, after that, once, finally), the action verbs (press, enter, select, turn, wait), the warnings (don't, make sure, before you), and numbers; checking back with So first I…, then…?; with a phone helpline's instructions for resetting a password.",
    workshop: "Play the instructions. Listen for the steps in order, then answer.",
    notes: [
      {
        heading: "Listen for order, action, warning",
        text: "- **Order words:** first, then, next, after that, once you've…, finally\n- **Action verbs:** press, enter, select, tap, turn, wait, keep\n- **Warnings:** **don't**, **make sure**, **before you**, **never**\nA warning often matters more than any step.",
      },
      {
        heading: "Check back",
        tone: "tip",
        text: "When someone gives you steps, repeat them back briefly:\n- **So first I… then… and finally…?**\n- **Sorry, what comes after entering the number?**\nIt's normal and polite, and it catches mistakes before they happen.",
      },
      {
        heading: "Common instruction phrases",
        text: "- **Once you've** done X, … = after X is finished\n- **Make sure** you … = don't forget to\n- **Hold** / **press and hold** = keep pressing\n- **Hang up** = end the call\n- **Within** 10 minutes = before 10 minutes have passed",
      },
    ],
    sheet: {
      definitions: [
        { term: "once you've…", meaning: "After you've finished…" },
        { term: "make sure", meaning: "Don't forget to." },
        { term: "within 10 minutes", meaning: "Before 10 minutes pass." },
      ],
      points: ["Order words, action verbs, warnings.", "Warnings can matter most.", "Check back: So first I…?"],
      mistakes: ["doing steps out of order", "missing a don't", "not checking back"],
      tip: "Count the steps on your fingers as you listen.",
    },
    listen: {
      title: "Bank helpline: resetting your password",
      intro: "Play the instructions. How many steps, in what order, and what's the warning?",
      rate: 0.9,
      lines: [
        "To reset your net banking password, please follow these steps.",
        "First, open the Lakeside Bank app and tap Forgot password.",
        "Then enter your customer ID and your registered mobile number.",
        "You will get a one-time password by text message. Enter it within ten minutes.",
        "Once you've done that, choose a new password with at least eight characters.",
        "Please note: never share your one-time password with anyone, even if they say they are from the bank.",
      ],
    },
    choose: [
      { name: "first", question: "What's the first step?", right: ["Open the app and tap Forgot password.", "Yes."], wrong: [["Enter your customer ID.", "That's second."], ["Choose a new password.", "That's last."], ["Call the bank.", "Not a step."]] },
      { name: "within", question: "How long do you have to enter the one-time password?", right: ["10 minutes", "Yes: *within ten minutes*."], wrong: [["8 minutes", "Eight is the password length."], ["1 hour", "No."], ["as long as you like", "Within ten minutes."]] },
      { name: "warning", question: "What's the warning?", right: ["Never share your one-time password with anyone.", "Yes."], wrong: [["Never use the app.", "No."], ["Never change your password.", "No."], ["Never call the bank.", "No."]] },
    ],
    teach: {
      prompt: "Teach it: how do you follow spoken instructions?",
      model: "Listen for three things: order words like first, then, once you've and finally; action verbs like press, enter, select and wait; and warnings with don't, make sure, before you and never, because a warning can matter more than any step. Count the steps as you listen. Then check back: So first I…, then…? Within ten minutes means before ten minutes pass.",
    },
    exam: {
      sort: { question: "Order word, action or warning?", columns: ["order word", "action", "warning"], rows: [["First,", 0], ["press", 1], ["never share", 2], ["once you've…", 0]], why: "Three things to hear." },
      tap: { question: "Tap the warning.", text: "Fill the tank, then switch it on. [Don't switch it on when it's empty.]", why: "*Don't* = a warning." },
      fix: { question: "From the helpline: how many characters must the new password have, at least? Type the number.", answers: ["8", "eight"], why: "*at least eight characters*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "instructions.p-first",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Listen. What's the first step?",
      "options": [
        {
          "text": "plug in the machine",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "wait two minutes",
          "feedback": "Last."
        },
        {
          "text": "press the start button",
          "feedback": "That's later."
        },
        {
          "text": "add water",
          "feedback": "Second."
        }
      ],
      "say": "First, plug in the machine. Then add water up to the line. Press the start button and wait two minutes."
    },
    {
      "id": "instructions.p-warning",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Listen. What's the warning?",
      "options": [
        {
          "text": "Don't add water.",
          "feedback": "You do add water."
        },
        {
          "text": "Don't plug it in.",
          "feedback": "You do."
        },
        {
          "text": "Don't wait.",
          "feedback": "You do."
        },
        {
          "text": "Don't open the lid while it's running.",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "say": "Close the lid and press start. Don't open the lid while it's running."
    },
    {
      "id": "instructions.p-within",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Listen. How long do you have?",
      "options": [
        {
          "text": "fifty minutes",
          "feedback": "Fifteen."
        },
        {
          "text": "five minutes",
          "feedback": "Fifteen."
        },
        {
          "text": "an hour",
          "feedback": "No."
        },
        {
          "text": "fifteen minutes",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "say": "Please complete the payment within fifteen minutes, or the booking will be cancelled."
    },
    {
      "id": "instructions.p-once",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*Once you've saved the file, close the program.* What do you do first?",
      "options": [
        {
          "text": "delete the file",
          "feedback": "No."
        },
        {
          "text": "close the program",
          "feedback": "After saving."
        },
        {
          "text": "save the file",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "open the file",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "instructions.p-check",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Best way to check you understood spoken steps?",
      "options": [
        {
          "text": "Ask them to write a book.",
          "feedback": "No."
        },
        {
          "text": "Do them in any order.",
          "feedback": "Order matters."
        },
        {
          "text": "Say nothing and hope.",
          "feedback": "Risky."
        },
        {
          "text": "Repeat them back: So first I…, then…?",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "instructions.p-hold",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*Press and hold the button* means:",
      "options": [
        {
          "text": "press it once",
          "feedback": "Hold = keep pressing."
        },
        {
          "text": "don't touch it",
          "feedback": "No."
        },
        {
          "text": "press another button",
          "feedback": "No."
        },
        {
          "text": "keep pressing it",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "instructions.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the order word.",
      "text": "[First], switch off the power.",
      "explanation": "*First*.",
      "form": "tap"
    },
    {
      "id": "instructions.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the action verb.",
      "text": "Then [enter] your PIN.",
      "explanation": "*enter*.",
      "form": "tap"
    },
    {
      "id": "instructions.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the warning.",
      "text": "Fill it to the line. [Don't overfill it.]",
      "explanation": "*Don't*.",
      "form": "tap"
    },
    {
      "id": "instructions.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the words that mean after you've finished.",
      "text": "[Once you've] paid, keep the receipt.",
      "explanation": "*Once you've*.",
      "form": "tap"
    },
    {
      "id": "instructions.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the time limit.",
      "text": "Enter the code [within five minutes].",
      "explanation": "*within*.",
      "form": "tap"
    },
    {
      "id": "instructions.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the warning.",
      "text": "Charge it overnight. [Make sure you use the original charger.]",
      "explanation": "*Make sure*.",
      "form": "tap"
    },
    {
      "id": "instructions.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Order word or action?",
      "columns": [
        "order word",
        "action"
      ],
      "rows": [
        {
          "label": "first",
          "answer": [
            0
          ]
        },
        {
          "label": "press",
          "answer": [
            1
          ]
        },
        {
          "label": "then",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Order and action.",
      "form": "table"
    },
    {
      "id": "instructions.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Order word, action or warning?",
      "columns": [
        "order word",
        "action",
        "warning"
      ],
      "rows": [
        {
          "label": "after that",
          "answer": [
            0
          ]
        },
        {
          "label": "select",
          "answer": [
            1
          ]
        },
        {
          "label": "never",
          "answer": [
            2
          ]
        },
        {
          "label": "make sure",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Three things to hear.",
      "form": "table"
    },
    {
      "id": "instructions.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Step order: *Open the app. Then log in. Once you've logged in, tap Pay. Finally, enter the amount.*",
      "columns": [
        "step 1",
        "step 2",
        "step 3",
        "step 4"
      ],
      "rows": [
        {
          "label": "open the app",
          "answer": [
            0
          ]
        },
        {
          "label": "log in",
          "answer": [
            1
          ]
        },
        {
          "label": "tap Pay",
          "answer": [
            2
          ]
        },
        {
          "label": "enter the amount",
          "answer": [
            3
          ]
        }
      ],
      "explanation": "Follow the order words.",
      "form": "table"
    },
    {
      "id": "instructions.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for the first step: ___, open the app.",
      "fields": [
        {
          "answers": [
            "First",
            "first"
          ],
          "format": "text"
        }
      ],
      "explanation": "*First*.",
      "form": "fix"
    },
    {
      "id": "instructions.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word that starts a warning: ___ share your OTP.",
      "fields": [
        {
          "answers": [
            "Never",
            "never",
            "Don't",
            "don't"
          ],
          "format": "text"
        }
      ],
      "explanation": "*Never*.",
      "form": "fix"
    },
    {
      "id": "instructions.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "*Wait two minutes, then press start.* How many minutes? Type the number.",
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
      "id": "instructions.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the phrase-word meaning *don't forget to*: ___ sure you lock it.",
      "fields": [
        {
          "answers": [
            "make",
            "Make"
          ],
          "format": "text"
        }
      ],
      "explanation": "*make sure*.",
      "form": "fix"
    },
    {
      "id": "instructions.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "*First pay, then collect your token, and finally wait for your number.* Type the second step (one word).",
      "fields": [
        {
          "answers": [
            "collect",
            "token"
          ],
          "format": "text"
        }
      ],
      "explanation": "Collect your token.",
      "form": "fix"
    },
    {
      "id": "instructions.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type the word meaning *before 10 minutes pass*: ___ 10 minutes.",
      "fields": [
        {
          "answers": [
            "within"
          ],
          "format": "text"
        }
      ],
      "explanation": "*within*.",
      "form": "fix"
    },
    {
      "id": "instructions.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What three things should you listen for in instructions? [2]",
      "modelAnswer": "Order words and action verbs.\nWarnings with don't, never or make sure.",
      "form": "short"
    },
    {
      "id": "instructions.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why should you check back after hearing instructions? [2]",
      "modelAnswer": "It catches mistakes before they happen.\nSay: So first I…, then…?",
      "form": "short"
    },
    {
      "id": "instructions.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain *once you've*, *within* and *make sure* in instructions. [3]",
      "modelAnswer": "Once you've means after you've finished.\nWithin ten minutes means before ten minutes pass.\nMake sure means don't forget to.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

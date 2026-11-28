import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 44 (Work pack: office and IT). Explaining technology to people who aren't technical.

export const explainingTech: Topic = {
  id: "explaining-tech",
  ...usageLesson("explaining-tech", {
    title: "Explaining tech to people who aren't technical",
    summary: "Explaining a technical change or idea to a colleague, a client or a family member so they understand and act: starting with what it means for them, not how it works; cutting jargon or explaining it the first time (the cloud: files kept on the company's servers, online); using a comparison they know (two-factor authentication is a bit like a bank's OTP); short steps and a check (Can you try it now while I'm here?); and slips like a list of technical terms, It's very simple, anyone can do it, Did you understand? and As I told you already.",
    workshop: "Choose the clearest explanations, then explain a new login rule to a colleague with the coach.",
    notes: [
      {
        heading: "Start with what it means for them",
        text: "People want to know **what changes for them**, not how it works:\n- ✗ *We're implementing TOTP-based MFA across the tenant.*\n- ✓ **From Monday, after your password, you'll also type a code from your phone. It keeps your account safe even if someone steals your password.**",
      },
      {
        heading: "No jargon, or explain it",
        text: "**Jargon** is the special words only experts know. Swap it, or explain it once:\n- *the cloud* → **files kept online, on the company's servers**\n- *clear the cache* → **delete the saved copies of web pages**\n- *update the firmware* → **update the printer's own software**\nIf you're not sure: **Have you heard of a VPN before?**",
      },
      {
        heading: "Use a comparison",
        text: "Link the new idea to something they already know:\n- **A VPN is like a private tunnel from your laptop to the office.**\n- **Two-factor authentication is a bit like a bank's OTP: the password alone isn't enough.**\n- **A backup is a spare copy, like keeping a photocopy of your certificates.**",
      },
      {
        heading: "Steps, then check",
        text: "- **First, install the app. Then scan the code on your screen.**\n- **Can you try it now while I'm here?** (better than *Did you understand?*)\n- Be patient: **No problem, let's do that step again.**\nNever *It's very simple*: if they find it hard, it makes them feel slow.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- A list of technical terms → what it means for them\n- *It's very simple, anyone can do it* → **It takes about five minutes.**\n- *Did you understand?* → **Can you try it now while I'm here?**\n- *As I told you already…* → **No problem, let's go through it again.**\n- Speaking faster when they look confused",
      },
    ],
    sheet: {
      definitions: [
        { term: "jargon", meaning: "Special words that only experts in a subject understand." },
        { term: "two-factor authentication", meaning: "Logging in with a password plus a second check, like a code on your phone." },
      ],
      points: ["What it means for them, first.", "Swap jargon, or explain it once.", "A comparison; short steps; let them try."],
      mistakes: ["It's very simple.", "Did you understand?", "As I told you already."],
      tip: "*It's a bit like…* is the most useful phrase for explaining tech.",
    },
    choose: [
      { name: "start", question: "Best first line to explain a new login rule to a colleague?", right: ["From Monday, after your password, you'll also type a code from your phone.", "Yes: what changes for them."], wrong: [["We're implementing TOTP-based MFA.", "Jargon."], ["It's very simple, anyone can do it.", "Not an explanation."], ["Read the IT email.", "No help."]] },
      { name: "cloud", question: "Plain way to explain *the cloud*?", right: ["files kept online, on the company's servers", "Yes."], wrong: [["the weather system", "No."], ["a type of virus", "No."], ["Just say *the cloud*, they'll know", "Explain it."]] },
      { name: "check", question: "Best way to check they can do it?", right: ["Can you try it now while I'm here?", "Yes: they show you."], wrong: [["Did you understand?", "They'll say yes."], ["Okay?", "Checks nothing."], ["It's easy, no?", "Makes them feel slow."]] },
    ],
    talk: {
      task: "A colleague in accounts isn't technical. IT is turning on **two-factor authentication** from Monday. Listen, then explain what it means for them, use a comparison they know, and give the first step.",
      seconds: [25, 60],
      ask: [
        "Colleague: IT says we need two-factor authentication from Monday. What does that even mean?",
      ],
      cues: [
        { label: "What it means for them", hint: "*It means that when you log in, you'll…*" },
        { label: "A comparison", hint: "*It's a bit like a bank's OTP…*" },
        { label: "Why", hint: "*Even if someone steals your password…*" },
        { label: "The first step", hint: "*So the first step is to install… I can help you…*" },
      ],
      parts: [
        { label: "What changes", pattern: /\b(?:code|phone)\b/i, missing: "Say what changes: a code from their phone after the password." },
        { label: "A comparison", pattern: /\b(?:a bit like|it's like|similar to|just like)\b/i, missing: "Use a comparison: *It's a bit like a bank's OTP.*" },
        { label: "The first step", pattern: /\b(?:first step|first, |install)\b/i, missing: "Give the first step: install the app." },
      ],
      checklist: ["I started with what changes for them.", "I used no unexplained jargon.", "I used a comparison.", "I gave the first step and offered help."],
      model: [
        "It means that when you log in, you'll type your password as usual, and then a six-digit code from an app on your phone.",
        "It's a bit like a bank sending you an OTP. Even if someone steals your password, they can't get in without your phone.",
        "So the first step is to install the app before Monday. I can help you set it up this afternoon, if you like. It only takes about five minutes.",
      ],
    },
    teach: {
      prompt: "Teach it: how do you explain technology to someone who isn't technical?",
      model: "Start with what it means for them, not how it works. Avoid jargon, or explain each term the first time, like the cloud meaning files kept online on the company's servers. Use a comparison they already know, for example two-factor authentication is a bit like a bank's OTP. Give short steps, then ask them to try it while you're there instead of asking Did you understand? Be patient, and never say It's very simple.",
    },
    exam: {
      sort: { question: "Clear explanation or not?", columns: ["clear", "not clear"], rows: [["It's a bit like a bank's OTP.", 0], ["We're implementing TOTP-based MFA.", 1], ["Can you try it now while I'm here?", 0], ["It's very simple, anyone can do it.", 1]], why: "Plain and patient." },
      tap: { question: "Tap the jargon a beginner won't know.", text: "To fix it, just [clear the cache] and log in again.", why: "*Delete the saved copies of web pages.*" },
      fix: { question: "Make it patient and type it: *As I told you already, click here.* (start *No problem*)", answers: ["No problem, let's go through it again.", "No problem. Let's go through it again.", "No problem, let's do that step again."], why: "Patient." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "explaining-tech.p-start",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "When explaining tech, start with:",
      "options": [
        {
          "text": "what it means for them",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "the history of computers",
          "feedback": "No."
        },
        {
          "text": "the technical name",
          "feedback": "Jargon."
        },
        {
          "text": "how it works inside",
          "feedback": "Later, if at all."
        }
      ]
    },
    {
      "id": "explaining-tech.p-jargon",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*Jargon* is:",
      "options": [
        {
          "text": "special words only experts understand",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a type of software",
          "feedback": "No."
        },
        {
          "text": "slang",
          "feedback": "Not quite."
        },
        {
          "text": "a mistake",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "explaining-tech.p-compare",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Best comparison for two-factor authentication?",
      "options": [
        {
          "text": "It's a bit like a bank's OTP.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's like TOTP-based MFA.",
          "feedback": "Jargon."
        },
        {
          "text": "It's like nothing else.",
          "feedback": "No help."
        },
        {
          "text": "It's like a password.",
          "feedback": "Not quite."
        }
      ]
    },
    {
      "id": "explaining-tech.p-check",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Best way to check they can do it?",
      "options": [
        {
          "text": "Okay?",
          "feedback": "Checks nothing."
        },
        {
          "text": "Can you try it now while I'm here?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Did you understand?",
          "feedback": "They'll say yes."
        },
        {
          "text": "It's easy, no?",
          "feedback": "Unkind."
        }
      ]
    },
    {
      "id": "explaining-tech.p-simple",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why avoid *It's very simple*?",
      "options": [
        {
          "text": "If they find it hard, it makes them feel slow.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's too long.",
          "feedback": "No."
        },
        {
          "text": "It's American.",
          "feedback": "No."
        },
        {
          "text": "It's rude to experts.",
          "feedback": "Not the reason."
        }
      ]
    },
    {
      "id": "explaining-tech.p-cloud",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Plain English for *the cloud*:",
      "options": [
        {
          "text": "a virus",
          "feedback": "No."
        },
        {
          "text": "a printer",
          "feedback": "No."
        },
        {
          "text": "files kept online, on the company's servers",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "the weather",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "explaining-tech.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the jargon.",
      "text": "To fix it, [clear the cache] and log in again.",
      "explanation": "*Delete the saved copies of web pages.*",
      "form": "tap"
    },
    {
      "id": "explaining-tech.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the comparison.",
      "text": "A VPN is [like a private tunnel] from your laptop to the office.",
      "explanation": "Comparison.",
      "form": "tap"
    },
    {
      "id": "explaining-tech.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the line that makes people feel slow.",
      "text": "[It's very simple, anyone can do it.] Click here.",
      "explanation": "*It takes about five minutes.*",
      "form": "tap"
    },
    {
      "id": "explaining-tech.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap what it means for them.",
      "text": "[From Monday, you'll also type a code from your phone.]",
      "explanation": "For them.",
      "form": "tap"
    },
    {
      "id": "explaining-tech.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the impatient phrase.",
      "text": "[As I told you already], click Settings.",
      "explanation": "*No problem, let's go through it again.*",
      "form": "tap"
    },
    {
      "id": "explaining-tech.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the check.",
      "text": "First, install the app. [Can you try it now while I'm here?]",
      "explanation": "Check.",
      "form": "tap"
    },
    {
      "id": "explaining-tech.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Clear or not clear?",
      "columns": [
        "clear",
        "not clear"
      ],
      "rows": [
        {
          "label": "It's a bit like a bank's OTP.",
          "answer": [
            0
          ]
        },
        {
          "label": "We're implementing MFA on the tenant.",
          "answer": [
            1
          ]
        },
        {
          "label": "It takes about five minutes.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Plain.",
      "form": "table"
    },
    {
      "id": "explaining-tech.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Jargon or plain?",
      "columns": [
        "jargon",
        "plain"
      ],
      "rows": [
        {
          "label": "update the firmware",
          "answer": [
            0
          ]
        },
        {
          "label": "update the printer's own software",
          "answer": [
            1
          ]
        },
        {
          "label": "clear the cache",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Words.",
      "form": "table"
    },
    {
      "id": "explaining-tech.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "letting them try while you watch",
          "answer": [
            0
          ]
        },
        {
          "label": "speaking faster when they look lost",
          "answer": [
            1
          ]
        },
        {
          "label": "explaining a term the first time",
          "answer": [
            0
          ]
        },
        {
          "label": "Did you understand?",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "explaining-tech.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word: special words only experts understand.",
      "fields": [
        {
          "answers": [
            "jargon"
          ],
          "format": "text"
        }
      ],
      "explanation": "*jargon*.",
      "form": "fix"
    },
    {
      "id": "explaining-tech.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Can you try it now?"
      ],
      "explanation": "Check.",
      "form": "fix"
    },
    {
      "id": "explaining-tech.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it a real check and type it: *Did you understand?* (start *Can you try*)",
      "fields": [
        {
          "answers": [
            "Can you try it now while I'm here?",
            "Can you try it now?",
            "Can you try it while I'm here?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "They show you.",
      "form": "fix"
    },
    {
      "id": "explaining-tech.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it patient and type it: *As I told you already.* (start *No problem*)",
      "fields": [
        {
          "answers": [
            "No problem, let's go through it again.",
            "No problem. Let's go through it again."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Patient.",
      "form": "fix"
    },
    {
      "id": "explaining-tech.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "It's a bit like a bank's OTP."
      ],
      "explanation": "Comparison.",
      "form": "fix"
    },
    {
      "id": "explaining-tech.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Add a comparison and type it: (a VPN; start *A VPN is like*)",
      "fields": [
        {
          "answers": [
            "A VPN is like a private tunnel from your laptop to the office.",
            "A VPN is like a private tunnel to the office.",
            "A VPN is like a private tunnel."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Comparison.",
      "form": "fix"
    },
    {
      "id": "explaining-tech.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How should you start explaining a tech change? [2]",
      "modelAnswer": "Say what it means for the person and what changes.\nLeave out how it works inside, unless they ask.",
      "form": "short"
    },
    {
      "id": "explaining-tech.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What should you do with jargon? [2]",
      "modelAnswer": "Swap it for plain words when you can.\nOr explain each term the first time you use it.",
      "form": "short"
    },
    {
      "id": "explaining-tech.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three tips for explaining tech clearly. [3]",
      "modelAnswer": "Start with what it means for them, without jargon.\nUse a comparison they already know.\nGive short steps and let them try while you watch.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 33 (Formal: bridging and explaining). Speaking on behalf of a relative.

export const speakingFor: Topic = {
  id: "speaking-for",
  ...usageLesson("speaking-for", {
    title: "Speaking for a relative at a hospital or office",
    summary: "Going with a parent or grandparent and speaking for them in English: saying who you are and your role (I'm her son. She understands a little English, so I'll explain for her), passing on their words faithfully (She says the pain started on Monday, not I think it's nothing serious), passing questions both ways, letting them answer for themselves, not deciding for them, asking for time to explain (Could you give us a minute? I'll explain to her), and checking you've understood before you leave, with slips like answering for them, she is telling that, and leaving out things they said because they seem unimportant.",
    workshop: "Choose faithful versions of what a relative said, then speak for a relative with the coach.",
    notes: [
      {
        heading: "Say who you are",
        text: "- **Good morning. I'm Anu, her daughter. She understands a little English, so I'll explain for her.**\n- **Is it all right if I translate for my father?**\nThis helps the doctor or officer speak to **your relative**, through you.",
      },
      {
        heading: "Pass on their words faithfully",
        text: "Say what **they** said, not what you think:\n- They say: *It hurts at night, and I can't sleep.* → **She says it hurts at night, and she can't sleep.**\n- Not: *She's fine, it's nothing serious.*\nUse **She says… / He's asking…**: not *She is telling that…*",
      },
      {
        heading: "Let them answer",
        text: "When the doctor asks a question, **ask your relative** and pass on their answer, even if you think you know.\n- Doctor: *Does she take any other medicines?* → (ask her) → **She says she takes a tablet for blood pressure, every morning.**\nDecisions (an operation, a loan, a form) are **theirs**: explain, then let them choose.",
      },
      {
        heading: "Take time, and check",
        text: "- **Could you give us a minute? I'll explain to her.**\n- **She'd like to ask: will she need to stay in hospital?**\n- Before you leave: **So, just to check: the test is on Thursday at 9, and she shouldn't eat after midnight?**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- Answering for them without asking\n- *She is telling that…* → **She says…**\n- Leaving out things they said because they seem small\n- Adding your opinion: *She always exaggerates*\n- Deciding for them",
      },
    ],
    sheet: {
      definitions: [
        { term: "on behalf of", meaning: "For someone, in their place: *I'm speaking on behalf of my mother.*" },
        { term: "faithfully", meaning: "Exactly and honestly, without changing the meaning." },
      ],
      points: ["Say who you are and that you'll explain.", "Pass on their words faithfully: She says…", "Let them answer and decide; take time; check before leaving."],
      mistakes: ["answering for them", "She is telling that…", "leaving things out"],
      tip: "Ask them, even when you think you know.",
    },
    choose: [
      { name: "role", question: "Best way to start at the doctor's with your mother?", right: ["Good morning. I'm her son. She understands a little English, so I'll explain for her.", "Yes."], wrong: [["She doesn't know anything, talk to me.", "Disrespectful."], ["start answering every question yourself", "Let her answer."], ["Myself her son.", "Not natural."]] },
      { name: "faithful", question: "Your grandfather says *The pain is worse at night.* Faithful version?", right: ["He says the pain is worse at night.", "Yes."], wrong: [["He's fine, really.", "Changes it."], ["He is telling that pain is there.", "Loses detail; not natural."], ["He always complains.", "Your opinion."]] },
      { name: "ask", question: "The doctor asks if your mother takes other medicines. You think you know. What do you do?", right: ["ask her, then pass on her answer", "Yes."], wrong: [["answer from memory without asking", "Ask her."], ["say no to save time", "Never."], ["say *I don't know*", "Ask her."]] },
    ],
    talk: {
      task: "You're at a doctor's appointment with your **father**, who speaks little English. Listen to the doctor, then: say who you are, pass on what your father said (**pain in his knee for two weeks, worse when climbing stairs**), and ask the doctor his question (**Can he still go for his morning walk?**).",
      seconds: [25, 60],
      ask: [
        "Doctor: Good morning. What seems to be the problem?",
      ],
      cues: [
        { label: "Who you are", hint: "*I'm his son/daughter. I'll explain for him.*" },
        { label: "His words", hint: "*He says…*" },
        { label: "His question", hint: "*He'd like to ask…*" },
      ],
      parts: [
        { label: "Your role", pattern: /\b(?:his son|his daughter|I'll explain|I will explain|translate)\b/i, missing: "Say who you are and that you'll explain for him." },
        { label: "His words", pattern: /\b(?:he says|he said)\b/i, missing: "Pass on his words with *He says…*" },
        { label: "His question", pattern: /\b(?:he'd like to ask|he wants to ask|he's asking|he is asking)\b/i, missing: "Pass on his question: *He'd like to ask…*" },
      ],
      checklist: ["I said who I am and my role.", "I passed on his words faithfully with *He says…*", "I added nothing of my own.", "I passed on his question."],
      model: ["Good morning, doctor. I'm his daughter. He understands a little English, so I'll explain for him.", "He says he's had pain in his right knee for about two weeks, and it's worse when he climbs stairs.", "He'd like to ask: can he still go for his morning walk?"],
    },
    teach: {
      prompt: "Teach it: how do you speak for a relative at a hospital or office?",
      model: "Start by saying who you are and that you'll explain for them, so the doctor or officer still speaks to your relative. Pass on their words faithfully with She says… or He's asking…, without changing, shortening or adding your opinion. When there's a question, ask your relative and pass on their answer, even if you think you know, and let them make their own decisions. Ask for a minute to explain when you need it, and check the key details before you leave.",
    },
    exam: {
      sort: { question: "Faithful or not?", columns: ["faithful", "not faithful"], rows: [["She says it hurts at night.", 0], ["She's fine, it's nothing.", 1], ["He's asking if he can still walk.", 0], ["He always exaggerates.", 1]], why: "Their words, not yours." },
      tap: { question: "Tap the unnatural phrase.", text: "Doctor, [she is telling that] the pain started on Monday.", why: "*She says…*" },
      fix: { question: "Type the missing word: for someone, in their place. *I'm speaking on ___ of my mother.*", answers: ["behalf"], why: "*on behalf of*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "speaking-for.p-role",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best start at the doctor's with your mother?",
      "options": [
        {
          "text": "Myself her son.",
          "feedback": "Not natural."
        },
        {
          "text": "I'm her son. She understands a little English, so I'll explain for her.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "She knows nothing, talk to me.",
          "feedback": "Disrespectful."
        },
        {
          "text": "answer every question yourself",
          "feedback": "Let her answer."
        }
      ]
    },
    {
      "id": "speaking-for.p-says",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Natural way to pass on her words?",
      "options": [
        {
          "text": "She's fine.",
          "feedback": "Changes it."
        },
        {
          "text": "Pain is there for her.",
          "feedback": "Not natural."
        },
        {
          "text": "She says it hurts at night.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "She is telling that it hurts.",
          "feedback": "Not natural."
        }
      ]
    },
    {
      "id": "speaking-for.p-ask",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The doctor asks a question you think you can answer. What do you do?",
      "options": [
        {
          "text": "say *I don't know*",
          "feedback": "Ask."
        },
        {
          "text": "change the subject",
          "feedback": "No."
        },
        {
          "text": "answer without asking",
          "feedback": "Ask."
        },
        {
          "text": "ask your relative, then pass on the answer",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "speaking-for.p-decide",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Who decides whether to have the operation?",
      "options": [
        {
          "text": "the neighbour",
          "feedback": "No."
        },
        {
          "text": "your relative, after you explain",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "nobody",
          "feedback": "They decide."
        },
        {
          "text": "you",
          "feedback": "Not your decision."
        }
      ]
    },
    {
      "id": "speaking-for.p-time",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "You need a moment to explain something to your father. Say:",
      "options": [
        {
          "text": "Stop talking.",
          "feedback": "Rude."
        },
        {
          "text": "say nothing and leave",
          "feedback": "Ask."
        },
        {
          "text": "Could you give us a minute? I'll explain to him.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Wait!",
          "feedback": "Rude."
        }
      ]
    },
    {
      "id": "speaking-for.p-behalf",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*On behalf of* means:",
      "options": [
        {
          "text": "against someone",
          "feedback": "No."
        },
        {
          "text": "about someone",
          "feedback": "Not exactly."
        },
        {
          "text": "for someone, in their place",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "behind someone",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "speaking-for.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the unnatural phrase.",
      "text": "Doctor, [she is telling that] the pain started on Monday.",
      "explanation": "*She says…*",
      "form": "tap"
    },
    {
      "id": "speaking-for.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the role.",
      "text": "[I'm his daughter. I'll explain for him.]",
      "explanation": "Your role.",
      "form": "tap"
    },
    {
      "id": "speaking-for.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the opinion added.",
      "text": "He says his knee hurts. [He always exaggerates.]",
      "explanation": "Don't add opinions.",
      "form": "tap"
    },
    {
      "id": "speaking-for.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the question passed on.",
      "text": "[He'd like to ask: can he still walk every morning?]",
      "explanation": "His question.",
      "form": "tap"
    },
    {
      "id": "speaking-for.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the request for time.",
      "text": "[Could you give us a minute?] I'll explain to her.",
      "explanation": "Taking time.",
      "form": "tap"
    },
    {
      "id": "speaking-for.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the check before leaving.",
      "text": "[So, just to check: the test is Thursday at 9?]",
      "explanation": "Checking.",
      "form": "tap"
    },
    {
      "id": "speaking-for.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Faithful or not?",
      "columns": [
        "faithful",
        "not faithful"
      ],
      "rows": [
        {
          "label": "She says it hurts at night.",
          "answer": [
            0
          ]
        },
        {
          "label": "She's fine, really.",
          "answer": [
            1
          ]
        },
        {
          "label": "He's asking about walking.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Faithful.",
      "form": "table"
    },
    {
      "id": "speaking-for.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Good or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "letting them answer",
          "answer": [
            0
          ]
        },
        {
          "label": "deciding for them",
          "answer": [
            1
          ]
        },
        {
          "label": "saying who you are",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Respect.",
      "form": "table"
    },
    {
      "id": "speaking-for.p-sort-d",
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
          "label": "passing on everything they said",
          "answer": [
            0
          ]
        },
        {
          "label": "leaving out small details",
          "answer": [
            1
          ]
        },
        {
          "label": "checking the key details before leaving",
          "answer": [
            0
          ]
        },
        {
          "label": "*She is telling that…*",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Faithful and clear.",
      "form": "table"
    },
    {
      "id": "speaking-for.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the missing word: *I'm speaking on ___ of my mother.*",
      "fields": [
        {
          "answers": [
            "behalf"
          ],
          "format": "text"
        }
      ],
      "explanation": "*behalf*.",
      "form": "fix"
    },
    {
      "id": "speaking-for.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "She says it hurts at night."
      ],
      "explanation": "Faithful.",
      "form": "fix"
    },
    {
      "id": "speaking-for.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it natural and type it: *She is telling that the pain started on Monday.* (start *She says*)",
      "fields": [
        {
          "answers": [
            "She says the pain started on Monday.",
            "She says that the pain started on Monday."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*She says*.",
      "form": "fix"
    },
    {
      "id": "speaking-for.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Pass on his question and type it: (can he still drive? start *He'd like to ask*)",
      "fields": [
        {
          "answers": [
            "He'd like to ask: can he still drive?",
            "He'd like to ask if he can still drive.",
            "He'd like to ask whether he can still drive."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "His question.",
      "form": "fix"
    },
    {
      "id": "speaking-for.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "He'd like to ask if he can still drive."
      ],
      "explanation": "His question.",
      "form": "fix"
    },
    {
      "id": "speaking-for.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Ask for time and type it: *Wait, I explain.* (start *Could you give us*)",
      "fields": [
        {
          "answers": [
            "Could you give us a minute? I'll explain to her.",
            "Could you give us a minute? I'll explain to him.",
            "Could you give us a minute, please?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Polite.",
      "form": "fix"
    },
    {
      "id": "speaking-for.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How should you start when speaking for a relative? [2]",
      "modelAnswer": "Say who you are: I'm her son.\nSay you'll explain for them, so they're still included.",
      "form": "short"
    },
    {
      "id": "speaking-for.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why ask your relative instead of answering for them? [2]",
      "modelAnswer": "You might be wrong or out of date.\nIt's their health or business, and their answer.",
      "form": "short"
    },
    {
      "id": "speaking-for.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What does passing on someone's words faithfully mean? [3]",
      "modelAnswer": "Saying what they said, with She says or He's asking.\nNot shortening, softening or leaving things out.\nNot adding your own opinion.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 33 (Formal: bridging and explaining). Explaining a doctor's instructions to a family member.
// Communication only: never medical advice.

export const doctorExplained: Topic = {
  id: "doctor-explained",
  ...usageLesson("doctor-explained", {
    title: "Explaining what the doctor said",
    summary: "Being the bridge between a doctor and a family member who doesn't follow the English: listening for the four things that matter (what the problem is, what to take or do, how often and for how long, and what to watch out for), asking the doctor to slow down or explain a word, writing it down, explaining it simply and in order (at home, in your own language, with the same skill), never adding, guessing or leaving things out, checking they've understood by asking them to say it back, and what to say when you're not sure (Let me ask the doctor again). This lesson teaches the communication only, never medical advice.",
    workshop: "Listen to a doctor, pick out the four key things, then explain them simply with the coach.",
    notes: [
      {
        heading: "Listen for four things",
        text: "1. **What the problem is**: *a chest infection*\n2. **What to take or do**: *one antibiotic tablet; drink plenty of water; rest*\n3. **How often, how long**: *twice a day, after food, for five days*\n4. **What to watch out for**: *come back if the fever goes above 102 or she finds it hard to breathe*\nWrite these four down while the doctor is speaking.",
      },
      {
        heading: "Ask the doctor",
        text: "You can't explain what you didn't understand. Ask:\n- **Sorry, could you say that more slowly? I'm explaining to my mother.**\n- **What does *nebuliser* mean, in simple words?**\n- **So that's twice a day for five days, after food. Is that right?**",
      },
      {
        heading: "Explain simply, in order",
        text: "- **Short sentences, everyday words**: not *antibiotic course*, but *these tablets, until they're finished*.\n- **The same order every time**: what it is, what to take, how often, what to watch for.\n- **Numbers and times exactly**: *one in the morning after breakfast, one at night after dinner*.\nAt home you may do this in your own language; the skill is the same.",
      },
      {
        heading: "Don't add, don't guess, don't leave out",
        text: "- Don't add your own opinion: *I think you don't really need the tablets.*\n- Don't soften bad news on your own, or hide it; ask the doctor how to share it if you're worried.\n- If you're not sure: **Let me ask the doctor again.**\n- Check: **Can you tell me in your own words what you'll take, and when?**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- Nodding at the doctor without understanding\n- Explaining only part: forgetting *for five days* or *after food*\n- Adding your own advice\n- Using the doctor's hard words again instead of simple ones\n- Not checking: they say *yes* to be polite",
      },
    ],
    sheet: {
      definitions: [
        { term: "mediate", meaning: "Pass on what someone said to another person, clearly and fairly." },
        { term: "say it back", meaning: "Repeat in your own words, to check understanding." },
      ],
      points: ["Four things: problem, what to take or do, how often and how long, what to watch for.", "Ask the doctor; write it down.", "Explain simply; don't add or leave out; ask them to say it back."],
      mistakes: ["nodding without understanding", "leaving out *for five days*", "adding your own advice"],
      tip: "*Let me ask the doctor again* is always a good answer.",
    },
    listen: {
      title: "At the clinic",
      intro: "Play what the doctor tells Ravi about his grandmother. Note the four key things.",
      rate: 0.9,
      lines: [
        "Doctor: So, your grandmother has a chest infection.",
        "Doctor: I'm giving her an antibiotic. One tablet twice a day, after food, for five days. She must finish the whole course, even if she feels better.",
        "Ravi: Sorry, what does finish the course mean?",
        "Doctor: Take all the tablets, until the strip is empty. Also, she should drink plenty of water and rest.",
        "Doctor: If her fever goes above 102, or she finds it hard to breathe, bring her back at once.",
        "Ravi: So that's one tablet twice a day after food for five days, and come back if the fever is over 102 or her breathing is difficult. Is that right?",
        "Doctor: Exactly.",
      ],
    },
    choose: [
      { name: "how", question: "How should the grandmother take the tablets?", right: ["one tablet twice a day, after food, for five days", "Yes."], wrong: [["two tablets once a day", "One, twice a day."], ["only when she feels ill", "Finish the course."], ["before food", "After food."]] },
      { name: "watch", question: "When should they go back to the doctor at once?", right: ["if the fever goes above 102 or breathing is hard", "Yes."], wrong: [["after five days, always", "Not what he said."], ["if she feels tired", "Not what he said."], ["never", "No."]] },
      { name: "check", question: "What did Ravi do well?", right: ["He asked about a word he didn't know and repeated the instructions back.", "Yes."], wrong: [["He nodded and left.", "He checked."], ["He added his own advice.", "No."], ["He changed the dose.", "Never."]] },
    ],
    talk: {
      task: "Now explain the doctor's instructions to your **grandmother**, in simple English (as you would at home in your own language). Cover the four key things, in order, and finish by asking her to say it back.",
      seconds: [30, 70],
      cues: [
        { label: "What it is", hint: "*The doctor says you have a chest infection.*" },
        { label: "What to take", hint: "*one tablet…*" },
        { label: "How often, how long", hint: "*morning and night, after food, for five days, until…*" },
        { label: "What to watch for", hint: "*If…, we go back at once.*" },
        { label: "Check", hint: "*Can you tell me…?*" },
      ],
      parts: [
        { label: "How long", pattern: /\b(?:five days|5 days)\b/i, missing: "Say how long: for five days." },
        { label: "After food", pattern: /\bafter (?:food|breakfast|dinner|eating|meals?)\b/i, missing: "Say when: after food." },
        { label: "What to watch for", pattern: /\b(?:102|breath|breathe|breathing)\b/i, missing: "Say what to watch for: a fever over 102, or difficulty breathing." },
        { label: "Checking", pattern: /\bcan you tell me\b|\bsay it back\b|\bin your own words\b/i, missing: "Finish by asking her to say it back." },
      ],
      checklist: ["The problem, simply.", "What to take, how often, how long.", "What to watch for.", "No hard words, nothing added.", "I asked her to say it back."],
      model: ["Ammachi, the doctor says you have an infection in your chest.", "You take one of these tablets in the morning after breakfast, and one at night after dinner, for five days, until the strip is empty, even if you feel better.", "Drink lots of water and rest.", "If your fever goes over 102, or it's hard to breathe, we go back to the doctor at once.", "Can you tell me in your own words when you'll take them?"],
    },
    teach: {
      prompt: "Teach it: how do you explain a doctor's instructions to a family member?",
      model: "Listen for four things and write them down: what the problem is, what to take or do, how often and for how long, and what to watch out for. Ask the doctor to slow down or explain hard words, and repeat the instructions back to check. Then explain them simply, in the same order, with exact times and numbers. Don't add your own advice, guess or leave things out; if you're unsure, ask the doctor again. Finally, ask your relative to say it back in their own words.",
    },
    exam: {
      sort: { question: "Which of the four things?", columns: ["what to take", "how long", "what to watch for"], rows: [["one tablet after food", 0], ["for five days", 1], ["if the fever goes above 102", 2], ["until the strip is empty", 1]], why: "The four things." },
      tap: { question: "Tap what the helper should NOT say.", text: "Take one tablet twice a day. [I think you can stop after two days.]", why: "Never add your own advice." },
      fix: { question: "Type the missing word in this check of understanding: *Can you tell me in your ___ words?*", answers: ["own"], why: "*in your own words*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "doctor-explained.p-four",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which four things should you listen for at the doctor's?",
      "options": [
        {
          "text": "the doctor's name, age, college, fees",
          "feedback": "Not the key things."
        },
        {
          "text": "the problem, what to take or do, how often and how long, what to watch for",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "only the next date",
          "feedback": "Not enough."
        },
        {
          "text": "only the medicine name",
          "feedback": "Not enough."
        }
      ]
    },
    {
      "id": "doctor-explained.p-ask",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "You don't understand a word the doctor used. What do you do?",
      "options": [
        {
          "text": "look it up next week",
          "feedback": "Ask now."
        },
        {
          "text": "nod and guess later",
          "feedback": "Never."
        },
        {
          "text": "ignore it",
          "feedback": "It may matter."
        },
        {
          "text": "ask: *What does that mean, in simple words?*",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "doctor-explained.p-simple",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is the simplest way to explain *finish the antibiotic course*?",
      "options": [
        {
          "text": "Stop when you feel better.",
          "feedback": "Wrong."
        },
        {
          "text": "Take all these tablets until the strip is empty, even if you feel better.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Take some tablets.",
          "feedback": "Incomplete."
        },
        {
          "text": "Complete the antibiotic course.",
          "feedback": "Still the hard words."
        }
      ]
    },
    {
      "id": "doctor-explained.p-add",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "While explaining, what must you never do?",
      "options": [
        {
          "text": "check understanding",
          "feedback": "That's good."
        },
        {
          "text": "use simple words",
          "feedback": "That's good."
        },
        {
          "text": "add your own advice",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "keep numbers exact",
          "feedback": "That's good."
        }
      ]
    },
    {
      "id": "doctor-explained.p-check",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "How do you check your relative understood?",
      "options": [
        {
          "text": "Say it louder.",
          "feedback": "No."
        },
        {
          "text": "Assume they did.",
          "feedback": "Check."
        },
        {
          "text": "Ask them to say it back in their own words.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Ask *Did you understand?*",
          "feedback": "They may just say yes."
        }
      ]
    },
    {
      "id": "doctor-explained.p-unsure",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "You're not sure what the doctor said about a dose. Best move?",
      "options": [
        {
          "text": "guess",
          "feedback": "Never."
        },
        {
          "text": "Let me ask the doctor again.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "give half",
          "feedback": "Never."
        },
        {
          "text": "ask a neighbour",
          "feedback": "Ask the doctor."
        }
      ]
    },
    {
      "id": "doctor-explained.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap what the helper should never say.",
      "text": "One tablet twice a day. [I think you can stop after two days.]",
      "explanation": "Never add advice.",
      "form": "tap"
    },
    {
      "id": "doctor-explained.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the check.",
      "text": "Morning and night, after food. [Can you tell me in your own words?]",
      "explanation": "Checking.",
      "form": "tap"
    },
    {
      "id": "doctor-explained.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the missing detail's place.",
      "text": "Take one tablet twice a day [(how long?)].",
      "explanation": "For five days.",
      "form": "tap"
    },
    {
      "id": "doctor-explained.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the question to the doctor.",
      "text": "[Sorry, what does nebuliser mean, in simple words?]",
      "explanation": "Asking.",
      "form": "tap"
    },
    {
      "id": "doctor-explained.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the warning sign.",
      "text": "Drink water and rest. [If the fever goes above 102, come back at once.]",
      "explanation": "What to watch for.",
      "form": "tap"
    },
    {
      "id": "doctor-explained.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the hard words to simplify.",
      "text": "You must [complete the course] of antibiotics.",
      "explanation": "*take them all until the strip is empty*.",
      "form": "tap"
    },
    {
      "id": "doctor-explained.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which of the four things?",
      "columns": [
        "what to take",
        "how long",
        "what to watch for"
      ],
      "rows": [
        {
          "label": "one tablet after food",
          "answer": [
            0
          ]
        },
        {
          "label": "for five days",
          "answer": [
            1
          ]
        },
        {
          "label": "if breathing is hard",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "The four things.",
      "form": "table"
    },
    {
      "id": "doctor-explained.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Good bridging or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "asking the doctor about a word",
          "answer": [
            0
          ]
        },
        {
          "label": "nodding without understanding",
          "answer": [
            1
          ]
        },
        {
          "label": "writing the four things down",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "doctor-explained.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good bridging or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "keeping times exact",
          "answer": [
            0
          ]
        },
        {
          "label": "leaving out *after food*",
          "answer": [
            1
          ]
        },
        {
          "label": "asking your relative to say it back",
          "answer": [
            0
          ]
        },
        {
          "label": "adding *It's nothing serious*",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Faithful and complete.",
      "form": "table"
    },
    {
      "id": "doctor-explained.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the missing word: *Can you tell me in your ___ words?*",
      "fields": [
        {
          "answers": [
            "own"
          ],
          "format": "text"
        }
      ],
      "explanation": "*own*.",
      "form": "fix"
    },
    {
      "id": "doctor-explained.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Could you say that more slowly, please?"
      ],
      "explanation": "Asking the doctor.",
      "form": "fix"
    },
    {
      "id": "doctor-explained.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Simplify and type it: *Complete the course of antibiotics.* (start *Take all*)",
      "fields": [
        {
          "answers": [
            "Take all the tablets until the strip is empty.",
            "Take all the tablets, even if you feel better.",
            "Take all these tablets until they're finished."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Simple.",
      "form": "fix"
    },
    {
      "id": "doctor-explained.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it a question to the doctor and type it: *I don't know nebuliser.* (start *Sorry, what does*)",
      "fields": [
        {
          "answers": [
            "Sorry, what does nebuliser mean?",
            "Sorry, what does nebuliser mean, in simple words?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Ask.",
      "form": "fix"
    },
    {
      "id": "doctor-explained.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Let me ask the doctor again."
      ],
      "explanation": "When unsure.",
      "form": "fix"
    },
    {
      "id": "doctor-explained.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Check back with the doctor and type it: (one tablet twice a day for five days; start *So that's*)",
      "fields": [
        {
          "answers": [
            "So that's one tablet twice a day for five days?",
            "So that's one tablet twice a day for five days. Is that right?",
            "So that's one tablet twice a day, for five days?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Check.",
      "form": "fix"
    },
    {
      "id": "doctor-explained.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What four things should you listen for at a doctor's appointment? [2]",
      "modelAnswer": "The problem, and what to take or do.\nHow often and how long, and what to watch out for.",
      "form": "short"
    },
    {
      "id": "doctor-explained.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why ask your relative to say the instructions back? [2]",
      "modelAnswer": "People often say yes to be polite.\nSaying it back shows whether they really understood.",
      "form": "short"
    },
    {
      "id": "doctor-explained.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What must you never do when explaining a doctor's words? [3]",
      "modelAnswer": "Never add your own advice or opinion.\nNever guess, change or round numbers and times.\nNever leave out a warning: ask the doctor again if unsure.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

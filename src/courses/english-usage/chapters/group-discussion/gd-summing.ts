import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 25 (Giving a talk). Group discussions: bringing others in, keeping on track, summing up.

export const gdSumming: Topic = {
  id: "gd-summing",
  ...usageLesson("gd-summing", {
    title: "Bringing others in and summing up",
    summary: "Leading a discussion without dominating it: bringing in quiet people (Sana, what do you think?); handling someone who talks too much (That's a good point; maybe we could hear from others too.); bringing the discussion back to the topic (Coming back to the question…); moving it forward (So we seem to agree on…; what about…?); and summing up at the end, fairly, without adding your own new points (So, to sum up the discussion: most of us felt…, some felt…, and we agreed that…); then summing up a short discussion aloud with the speaking coach.",
    workshop: "Learn the phrases, then sum up a discussion.",
    notes: [
      {
        heading: "Leading is helping the group",
        text: "Panels notice people who **help the discussion work**: bringing others in, keeping it on topic and summing up. That's leadership, not talking the most.",
      },
      {
        heading: "Bringing people in, and handling a dominator",
        text: "- **Quiet person:** *Sana, we haven't heard from you. What do you think?*\n- **Someone talking too long:** *That's a good point, Vivek. Maybe we could hear what others think too.*\n- **Two people arguing:** *Both of those points are important. Could we look at what the others think?*\nSay names; it's friendlier and clearer.",
      },
      {
        heading: "Keeping it on track and moving forward",
        text: "- **Off topic:** *That's interesting, but coming back to the question of…*\n- **Stuck:** *We seem to agree on the cost. What about the time?*\n- **Too general:** *Could we look at an example?*",
      },
      {
        heading: "Summing up",
        text: "Near the end, someone may be asked (or may offer) to sum up. A good summary is **fair**: it reports the group, not just your view, and adds **no new points**.\n*So, to sum up the discussion: most of us felt that a mix of home and office works best. Some felt full-time home working is better for saving money, while others worried about space at home. We agreed that the choice should depend on the job.*\nShape: **most felt… / some felt… while others… / we agreed that…**",
      },
    ],
    sheet: {
      definitions: [
        { term: "Sana, what do you think?", meaning: "Bringing someone in." },
        { term: "Coming back to the question…", meaning: "Back on topic." },
        { term: "Most of us felt… some felt… we agreed that…", meaning: "A fair summary." },
      ],
      points: ["Lead by helping the group.", "Use names to bring people in.", "Sum up fairly; no new points."],
      mistakes: ["a summary of only your own view", "new points in the summary", "telling someone to stop talking rudely"],
      tip: "Keep a few notes during the GD: who said what. It makes summing up easy.",
    },
    choose: [
      { name: "quiet", question: "Best way to bring in a quiet member?", right: ["Sana, we haven't heard from you. What do you think?", "Yes."], wrong: [["Why are you not talking?", "Sounds like blame."], ["Someone else must talk now.", "Use a name, kindly."], ["Ignore it.", "Bring them in."]] },
      { name: "track", question: "The group has drifted onto cricket. What do you say?", right: ["That's interesting, but coming back to the question of fees…", "Yes."], wrong: [["Cricket is boring, stop.", "Rude."], ["Join the cricket talk.", "Off topic."], ["Wait silently.", "Bring it back."]] },
      { name: "summary", question: "What makes a summary fair?", right: ["It reports what most and some people said, and what was agreed.", "Yes."], wrong: [["It repeats only your view.", "Not fair."], ["It adds a new strong point.", "No new points."], ["It names who was wrong.", "Not fair."]] },
    ],
    speak: {
      prompt: "Listen and say each line.",
      lines: ["Sana, we haven't heard from you. What do you think?", "That's a good point, Vivek. Maybe we could hear from others too.", "Coming back to the question of cost…", "We seem to agree on the cost. What about the time?", "So, to sum up the discussion, most of us felt that a mix works best."],
    },
    talk: {
      task: "Play the end of a discussion on **Should colleges ban mobile phones in class?**, then **sum it up** (30–60 seconds): most felt…, some felt… while others…, we agreed that…. Report the group fairly and add no new points.",
      ask: ["Neha: I still think phones distract most students.", "Rahul: But they're useful for notes and quizzes.", "Sana: Maybe phones could be allowed only when the teacher says so.", "Vivek: Yes, I think most of us could agree with that."],
      seconds: [25, 60],
      cues: [
        { label: "Signal", hint: "*So, to sum up the discussion…*" },
        { label: "Most / some", hint: "most felt phones distract; some felt they're useful" },
        { label: "Agreed", hint: "allowed only when the teacher asks" },
        { label: "No new points", hint: "report, don't add" },
      ],
      parts: [
        { label: "Signal", pattern: /\b(?:to sum up|to summarise|to summarize|in summary|to wrap up)\b/i, missing: "Start with *So, to sum up the discussion…*" },
        { label: "Different views", pattern: /\b(?:some|others|while|whereas)\b/i, missing: "Report the different views: *Some felt… while others…*" },
        { label: "Agreement", pattern: /\b(?:we agreed|agreed that|most of us|everyone agreed)\b/i, missing: "Say what the group agreed: *We agreed that…*" },
      ],
      checklist: ["I signalled the summary.", "I reported both sides fairly.", "I said what was agreed.", "I added no new points of my own.", "I used names or most / some."],
      model: ["So, to sum up the discussion.", "Some of us, like Neha, felt that phones distract most students, while others, like Rahul, felt they're useful for notes and quizzes.", "Sana suggested allowing phones only when the teacher asks, and most of us agreed that this was a fair middle way.", "So we agreed that a complete ban goes too far, but phones should be used in class only for class work."],
    },
    teach: {
      prompt: "Teach it: how do you lead and sum up a group discussion?",
      model: "Leading means helping the group, not talking most. Bring quiet people in by name, such as Sana, what do you think, and handle someone who talks too long with That's a good point; maybe we could hear from others too. Bring the group back with Coming back to the question, and move it on with We seem to agree on this; what about that. When you sum up, be fair: most of us felt, some felt while others, and we agreed that, with no new points of your own.",
    },
    exam: {
      sort: { question: "Which job does the phrase do?", columns: ["bring someone in", "back on track", "sum up"], rows: [["Sana, what do you think?", 0], ["Coming back to the question…", 1], ["So, to sum up the discussion…", 2], ["We haven't heard from Vivek yet.", 0]], why: "Leading phrases." },
      tap: { question: "Tap what doesn't belong in a summary.", text: "To sum up: most felt fees are fair; some disagreed. [And I personally think fees should be cut by half.]", why: "No new points of your own." },
      fix: { question: "Bring Arjun in politely and type it (use his name and *what do you think*).", answers: ["Arjun, what do you think?", "Arjun, we haven't heard from you. What do you think?", "What do you think, Arjun?"], why: "Name + question.", format: "sentence" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "gd-summing.p-lead",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What does leading a GD mean?",
      "options": [
        {
          "text": "deciding for everyone",
          "feedback": "No."
        },
        {
          "text": "talking the most",
          "feedback": "No."
        },
        {
          "text": "helping the group: bringing people in, keeping on track, summing up",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "speaking first and last only",
          "feedback": "Not just that."
        }
      ]
    },
    {
      "id": "gd-summing.p-quiet",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best way to bring in a quiet member?",
      "options": [
        {
          "text": "Point at them.",
          "feedback": "Not friendly."
        },
        {
          "text": "Say Someone else talk.",
          "feedback": "Use names."
        },
        {
          "text": "Use their name and ask what they think.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Ignore them.",
          "feedback": "Bring them in."
        }
      ]
    },
    {
      "id": "gd-summing.p-dominator",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Vivek has talked for three minutes. What do you say?",
      "options": [
        {
          "text": "Vivek, shut up.",
          "feedback": "Rude."
        },
        {
          "text": "That's a good point, Vivek. Maybe we could hear from others too.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Leave the room.",
          "feedback": "No."
        },
        {
          "text": "Talk over him.",
          "feedback": "Rude."
        }
      ]
    },
    {
      "id": "gd-summing.p-stuck",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The group keeps repeating the same point. How do you move on?",
      "options": [
        {
          "text": "Change to a new topic entirely.",
          "feedback": "Stay on the question."
        },
        {
          "text": "Stay silent.",
          "feedback": "Move it forward."
        },
        {
          "text": "Repeat it again.",
          "feedback": "No."
        },
        {
          "text": "We seem to agree on cost. What about time?",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "gd-summing.p-fair",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which summary is fair?",
      "options": [
        {
          "text": "Nobody said anything useful.",
          "feedback": "Not fair."
        },
        {
          "text": "I said… and I was right.",
          "feedback": "Not fair."
        },
        {
          "text": "Everyone agreed with me.",
          "feedback": "Probably not true."
        },
        {
          "text": "Most felt…, some felt… while others…, and we agreed that…",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "gd-summing.p-new",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Should a summary add new points?",
      "options": [
        {
          "text": "Yes, your best ones.",
          "feedback": "No new points."
        },
        {
          "text": "Only numbers.",
          "feedback": "No new points."
        },
        {
          "text": "Yes, to win.",
          "feedback": "It's not a contest."
        },
        {
          "text": "No: it reports the discussion.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "gd-summing.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the phrase that brings someone in.",
      "text": "[Sana, what do you think?] We haven't heard from you.",
      "explanation": "Bringing in.",
      "form": "tap"
    },
    {
      "id": "gd-summing.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the summary signal.",
      "text": "[So, to sum up the discussion], most of us felt…",
      "explanation": "Summing up.",
      "form": "tap"
    },
    {
      "id": "gd-summing.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the phrase that brings the group back.",
      "text": "Interesting, [but coming back to the question of fees], …",
      "explanation": "On track.",
      "form": "tap"
    },
    {
      "id": "gd-summing.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the phrase that moves it forward.",
      "text": "[We seem to agree on cost. What about time?]",
      "explanation": "Moving forward.",
      "form": "tap"
    },
    {
      "id": "gd-summing.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the new point that doesn't belong in a summary.",
      "text": "To sum up: some felt fees are fair, others didn't. [Also, I think uniforms should go.]",
      "explanation": "No new points.",
      "form": "tap"
    },
    {
      "id": "gd-summing.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the unfair summary line.",
      "text": "To sum up, [everyone agreed with my view], though Kiran disagreed.",
      "explanation": "Report fairly.",
      "form": "tap"
    },
    {
      "id": "gd-summing.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which job?",
      "columns": [
        "bring in",
        "sum up"
      ],
      "rows": [
        {
          "label": "Arjun, what do you think?",
          "answer": [
            0
          ]
        },
        {
          "label": "So, to sum up…",
          "answer": [
            1
          ]
        },
        {
          "label": "We haven't heard from Neha.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Leading.",
      "form": "table"
    },
    {
      "id": "gd-summing.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which job?",
      "columns": [
        "bring in",
        "back on track",
        "move forward"
      ],
      "rows": [
        {
          "label": "Divya, any thoughts?",
          "answer": [
            0
          ]
        },
        {
          "label": "Coming back to the question…",
          "answer": [
            1
          ]
        },
        {
          "label": "We agree on cost; what about time?",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Leading.",
      "form": "table"
    },
    {
      "id": "gd-summing.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Fair summary or not?",
      "columns": [
        "fair",
        "not fair"
      ],
      "rows": [
        {
          "label": "Most of us felt…",
          "answer": [
            0
          ]
        },
        {
          "label": "I was right, as usual.",
          "answer": [
            1
          ]
        },
        {
          "label": "Some felt…, while others…",
          "answer": [
            0
          ]
        },
        {
          "label": "Nobody made sense except me.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Fair summaries.",
      "form": "table"
    },
    {
      "id": "gd-summing.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Complete and type it: *Coming ___ to the question of fees…*",
      "fields": [
        {
          "answers": [
            "Coming back to the question of fees...",
            "Coming back to the question of fees."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Coming back to…*",
      "form": "fix"
    },
    {
      "id": "gd-summing.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "We haven't heard from you, Sana."
      ],
      "explanation": "Bringing in.",
      "form": "fix"
    },
    {
      "id": "gd-summing.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Handle a dominator politely and type it: Vivek has talked a lot (start with *That's a good point, Vivek*).",
      "fields": [
        {
          "answers": [
            "That's a good point, Vivek. Maybe we could hear from others too.",
            "That's a good point, Vivek. Maybe we could hear what others think too.",
            "That's a good point, Vivek. Could we hear from others too?",
            "That's a good point, Vivek. Let's hear from others too."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Polite and fair.",
      "form": "fix"
    },
    {
      "id": "gd-summing.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Move the discussion forward and type it: the group agrees on cost (start with *We seem to agree on cost*).",
      "fields": [
        {
          "answers": [
            "We seem to agree on cost. What about time?",
            "We seem to agree on cost. What about safety?",
            "We seem to agree on cost. What about the time?",
            "We seem to agree on cost. Shall we look at time?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Move forward.",
      "form": "fix"
    },
    {
      "id": "gd-summing.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "So, to sum up the discussion, most of us agreed."
      ],
      "explanation": "Summing up.",
      "form": "fix"
    },
    {
      "id": "gd-summing.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Write a fair summary line and type it: most felt the fee is fair, some felt it's too high (start with *Most of us felt*).",
      "fields": [
        {
          "answers": [
            "Most of us felt the fee is fair, while some felt it's too high.",
            "Most of us felt the fee is fair, but some felt it's too high.",
            "Most of us felt that the fee is fair, while some felt it was too high.",
            "Most of us felt the fee was fair, while some felt it was too high.",
            "Most of us felt that the fee is fair, but some felt it is too high."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Most… some…",
      "form": "fix"
    },
    {
      "id": "gd-summing.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What does leading a group discussion mean? [2]",
      "modelAnswer": "Helping the group, not talking the most.\nBringing people in, keeping on track and summing up.",
      "form": "short"
    },
    {
      "id": "gd-summing.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How do you handle someone who talks too much? [2]",
      "modelAnswer": "Thank them for the point, using their name.\nThen suggest hearing from others too.",
      "form": "short"
    },
    {
      "id": "gd-summing.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What makes a fair summary of a group discussion? [3]",
      "modelAnswer": "It reports what most people and some people felt.\nIt says what the group agreed.\nIt adds no new points of your own.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

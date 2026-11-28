import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well at work (docs/english.md): phone calls, video calls and meetings.

export const callsMeetings: Topic = {
  id: "calls-meetings",
  ...usageLesson("calls-meetings", {
    title: "Phone calls, video calls and meetings",
    summary: "The phrases that make calls and meetings go smoothly: starting a call, asking someone to repeat or slow down, checking you've understood, giving an opinion, agreeing and disagreeing politely, interrupting, and ending with clear next steps.",
    notes: [
      {
        heading: "Starting and ending a call",
        text: "- *Hello, this is Priya from Sunrise Exports. Is this a good time to talk?*\n- *Could I speak to Mr Mehta, please?* (not *I want Mr Mehta*)\n- Ending: *So, to sum up, you'll send the quote by Friday. Thanks for your time.*",
      },
      {
        heading: "When you don't understand",
        text: "It's professional to check, not to guess:\n- *Sorry, could you repeat that?*\n- *Could you speak a little more slowly, please?*\n- *Sorry, the line isn't clear. Could you say that again?*\n- *Just to check: you mean the meeting is on Thursday, not Tuesday?*",
      },
      {
        heading: "Opinions, agreeing and disagreeing",
        text: "- Opinion: *In my view…* · *I think we should…*\n- Agree: *I agree.* · *That's a good point.*\n- Disagree politely: *I see your point, but…* · *I'm not sure about that, because…*\n- Interrupt politely: *Sorry to interrupt, but…* · *Could I just add something?*\n- On video: *Sorry, you're on mute.* · *Can everyone see my screen?*",
      },
      {
        heading: "End with next steps",
        tone: "example",
        text: "*So, to confirm: Ravi will update the budget, I'll email the client, and we'll meet again on Monday at 10. Does that work for everyone?*",
      },
      { heading: "Common mistakes", tone: "mistake", text: "- *What? / Come again?* → **Sorry, could you repeat that?**\n- *I want to talk to the manager* → **Could I speak to the manager, please?**\n- *You are wrong* → **I see your point, but…**\n- Ending without next steps" },
    ],
    sheet: {
      definitions: [{ term: "Clarifying", meaning: "Sorry, could you repeat that? · Just to check: you mean…?" }],
      points: ["Start: This is… from… Is this a good time?", "Disagree: I see your point, but…", "End: So, to confirm… + next steps."],
      mistakes: ["What?", "I want to talk to…", "You are wrong", "no next steps"],
      tip: "Checking is professional; guessing isn't.",
    },
    choose: [
      { name: "repeat", question: "You didn't hear a number on a call. What do you say?", right: ["Sorry, could you repeat that number?", "Yes."], wrong: [["What?", "Too abrupt."], ["Come again?", "Informal; can sound rude."], ["Say it once more.", "An order."]] },
      { name: "disagree", question: "Which is the best way to disagree in a meeting?", right: ["I see your point, but I think the deadline is too short.", "Yes."], wrong: [["You are wrong about the deadline.", "Too direct."], ["That's a stupid idea.", "Rude."], ["No, no, no.", "Rude and unclear."]] },
    ],
    speak: {
      prompt: "Listen to each phrase, then say it. These are the phrases you'll use most on calls.",
      lines: ["Hello, this is Priya. Is this a good time to talk?", "Sorry, could you repeat that?", "Could you speak a little more slowly, please?", "I see your point, but I'm not sure that will work.", "So, to confirm, we'll meet again on Monday."],
    },
    message: {
      prompt: "Notes of what someone said in a meeting. Tap every line that should be said more professionally. There are 4.",
      segments: [
        ok("Hello everyone, thanks for joining.", "Professional.", true),
        err(1, "What? I didn't get you.", "Say: **Sorry, could you repeat that?**"),
        err(2, "You are wrong, the budget is too small.", "Say: **I see your point, but I think the budget is too small.**"),
        err(3, "Wait, I want to say something.", "Say: **Sorry to interrupt, but could I add something?**", true),
        ok("That's a good point, Ravi.", "Professional."),
        err(4, "OK, bye.", "End with next steps: **So, to confirm, Ravi will update the budget by Friday. Thanks, everyone.**"),
      ],
      ideas: ["What? I didn't get you → Sorry, could you repeat that?", "You are wrong → I see your point, but…", "Wait, I want to say → Sorry to interrupt…", "OK, bye → confirm next steps"],
    },
    talk: {
      task: "A client calls you about a delayed order. Listen, check you've understood, give an update, and end with clear next steps.",
      seconds: [20, 60],
      ask: [
        "Client: Hello, this is Rekha from Green Leaf Foods. I'm calling about our order, number 4471. It was due yesterday.",
        "Client: Sorry, the line was bad. When exactly will it arrive?",
      ],
      cues: [
        { label: "Greet and check", hint: "*Hello, Rekha. So you're calling about order 4471?*" },
        { label: "Update", hint: "*I'm sorry about the delay. It will arrive on…*" },
        { label: "Next steps", hint: "*I'll send you the tracking details by…*" },
      ],
      parts: [
        { label: "Checking", pattern: /\bso you're\b|\bjust to check\b|\bif I understand\b|\bto confirm\b/i, missing: "Check you've understood: *So you're calling about…?*" },
        { label: "Next steps", pattern: /\bI'll\b|\bI will\b/i, missing: "End with what you'll do: *I'll send you…*" },
      ],
      checklist: ["I checked I'd understood.", "I said sorry and gave a clear update.", "I repeated the key detail when asked.", "Clear next steps, with a time."],
      model: ["Hello, Rekha. So you're calling about order 4471? I'm sorry about the delay.", "It left our warehouse this morning and will arrive on Friday, before twelve.", "Just to confirm, that's this Friday, the fourteenth.", "I'll email you the tracking details within the hour."],
    },
    teach: {
      prompt: "Teach it: what phrases help calls and meetings go well?",
      model: "Start calls by saying who you are and asking if it's a good time. When you don't understand, check rather than guess: 'Sorry, could you repeat that?' or 'Just to check, you mean…?'. Give opinions with 'I think' or 'In my view', disagree politely with 'I see your point, but…', and interrupt with 'Sorry to interrupt'. End by confirming the next steps: who does what, by when.",
    },
    exam: {
      sort: { question: "Professional or not?", columns: ["Professional", "Not professional"], rows: [["Could I speak to Ms Ali, please?", 0], ["I want Ms Ali.", 1], ["Sorry, you're on mute.", 0], ["Hello? Hello? Can't hear!", 1]], why: "Polite, clear phrases." },
      tap: { question: "Tap the phrase to replace with something more polite.", text: "[You are wrong], the client wants it sooner.", why: "*I see your point, but…*" },
      fix: { question: "Make it polite and type it: *Speak slowly.*", answers: ["Could you speak more slowly, please?", "Could you speak a little more slowly, please?", "Could you speak more slowly?", "Could you speak slowly, please?"], why: "A polite question." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "calls-meetings.p-start",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best way to start a work call:",
      "options": [
        {
          "text": "Hello, who is this?",
          "feedback": "Introduce yourself first."
        },
        {
          "text": "Priya speaking, tell me.",
          "feedback": "Blunt."
        },
        {
          "text": "Hi, this is Priya from Acme. Is now a good time?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Hello, myself Priya.",
          "feedback": "Not standard."
        }
      ]
    },
    {
      "id": "calls-meetings.p-repeat",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "You didn't hear. Say:",
      "options": [
        {
          "text": "What?",
          "feedback": "Too blunt."
        },
        {
          "text": "Come again?",
          "feedback": "Casual."
        },
        {
          "text": "Pardon me, kindly repeat it once more again.",
          "feedback": "Too much."
        },
        {
          "text": "Sorry, could you repeat that?",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "calls-meetings.p-slow",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Someone talks too fast. Say:",
      "options": [
        {
          "text": "Speak slowly!",
          "feedback": "An order."
        },
        {
          "text": "I'm not understanding.",
          "feedback": "Not standard."
        },
        {
          "text": "You're too fast.",
          "feedback": "Blunt."
        },
        {
          "text": "Could you slow down a little, please?",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "calls-meetings.p-check",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "To check you've understood:",
      "options": [
        {
          "text": "Friday, no?",
          "feedback": "Not standard."
        },
        {
          "text": "Deadline Friday, okay okay.",
          "feedback": "Unclear."
        },
        {
          "text": "So, just to confirm, the deadline is Friday?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "You said Friday only?",
          "feedback": "Not standard."
        }
      ]
    },
    {
      "id": "calls-meetings.p-interrupt",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Polite way to interrupt:",
      "options": [
        {
          "text": "Stop, my turn.",
          "feedback": "Rude."
        },
        {
          "text": "Sorry to interrupt, but can I add something?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Wait, wait, listen.",
          "feedback": "Rude."
        },
        {
          "text": "Hello, one minute!",
          "feedback": "Abrupt."
        }
      ]
    },
    {
      "id": "calls-meetings.p-end",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Best way to end a meeting:",
      "options": [
        {
          "text": "Done, done.",
          "feedback": "Unclear."
        },
        {
          "text": "Let's see what happens.",
          "feedback": "Vague."
        },
        {
          "text": "Okay, bye.",
          "feedback": "No next steps."
        },
        {
          "text": "So, next steps: Ravi sends the draft by Tuesday.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "calls-meetings.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the phrase that's not standard.",
      "text": "Hello, [myself Arjun] from the sales team.",
      "explanation": "*this is Arjun*.",
      "form": "tap"
    },
    {
      "id": "calls-meetings.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the blunt word.",
      "text": "[What]? I didn't hear.",
      "explanation": "*Sorry, could you repeat that?*",
      "form": "tap"
    },
    {
      "id": "calls-meetings.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the phrase that's not standard.",
      "text": "Sorry, I am [not getting] you.",
      "explanation": "*I didn't quite follow*.",
      "form": "tap"
    },
    {
      "id": "calls-meetings.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the rude phrase.",
      "text": "[Wait, listen to me], I have a point.",
      "explanation": "*Sorry to interrupt…*",
      "form": "tap"
    },
    {
      "id": "calls-meetings.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the blunt disagreement.",
      "text": "[That's totally wrong]; the numbers changed.",
      "explanation": "*I see it differently: the numbers changed.*",
      "form": "tap"
    },
    {
      "id": "calls-meetings.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the vague ending.",
      "text": "Good meeting, everyone. [Let's see].",
      "explanation": "Give next steps.",
      "form": "tap"
    },
    {
      "id": "calls-meetings.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Good phrase or not?",
      "columns": [
        "Good",
        "Not good"
      ],
      "rows": [
        {
          "label": "Is now a good time?",
          "answer": [
            0
          ]
        },
        {
          "label": "Myself Ravi.",
          "answer": [
            1
          ]
        },
        {
          "label": "Could you repeat that?",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Clear and polite.",
      "form": "table"
    },
    {
      "id": "calls-meetings.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which job does the phrase do?",
      "columns": [
        "checking",
        "interrupting",
        "disagreeing"
      ],
      "rows": [
        {
          "label": "Just to confirm, …?",
          "answer": [
            0
          ]
        },
        {
          "label": "Sorry to cut in, …",
          "answer": [
            1
          ]
        },
        {
          "label": "I see it a bit differently.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Meeting phrases.",
      "form": "table"
    },
    {
      "id": "calls-meetings.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good phrase or not?",
      "columns": [
        "Good",
        "Not good"
      ],
      "rows": [
        {
          "label": "So, to sum up, …",
          "answer": [
            0
          ]
        },
        {
          "label": "I'm not getting you.",
          "answer": [
            1
          ]
        },
        {
          "label": "Could you put that in an email?",
          "answer": [
            0
          ]
        },
        {
          "label": "You are not clear.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Polite and clear.",
      "form": "table"
    },
    {
      "id": "calls-meetings.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Rewrite and type it: *Hello, myself Neha.*",
      "fields": [
        {
          "answers": [
            "Hello, this is Neha.",
            "Hello, I'm Neha.",
            "Hi, this is Neha.",
            "Hello, it's Neha."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*this is*.",
      "form": "fix"
    },
    {
      "id": "calls-meetings.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Rewrite politely and type it: *Repeat.*",
      "fields": [
        {
          "answers": [
            "Sorry, could you repeat that?",
            "Sorry, could you repeat that, please?",
            "Could you repeat that, please?",
            "Sorry, could you say that again?",
            "Sorry, could you say that again, please?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Ask, don't order.",
      "form": "fix"
    },
    {
      "id": "calls-meetings.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Rewrite and type it: *I am not getting you.*",
      "fields": [
        {
          "answers": [
            "Sorry, I didn't quite follow.",
            "Sorry, I didn't follow.",
            "Sorry, I don't quite follow.",
            "Sorry, I didn't understand.",
            "Sorry, I don't understand."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Standard phrase.",
      "form": "fix"
    },
    {
      "id": "calls-meetings.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Rewrite politely and type it: *Speak slowly.*",
      "fields": [
        {
          "answers": [
            "Could you speak a bit more slowly, please?",
            "Could you speak more slowly, please?",
            "Could you slow down a little, please?",
            "Could you slow down, please?",
            "Could you speak a little more slowly, please?",
            "Could you please speak more slowly?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Polite.",
      "form": "fix"
    },
    {
      "id": "calls-meetings.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Rewrite as a polite disagreement and type it: *That is wrong.*",
      "fields": [
        {
          "answers": [
            "I see it a bit differently.",
            "I see it differently.",
            "I'm not sure that's right.",
            "I'm not sure I agree.",
            "I see it a little differently."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Soften.",
      "form": "fix"
    },
    {
      "id": "calls-meetings.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Rewrite as a check and type it: *Deadline is Monday, no?*",
      "fields": [
        {
          "answers": [
            "Just to confirm, the deadline is Monday?",
            "Just to confirm, is the deadline Monday?",
            "So, just to confirm, the deadline is Monday?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Just to confirm*.",
      "form": "fix"
    },
    {
      "id": "calls-meetings.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two phrases to use when you don't understand on a call. [2]",
      "modelAnswer": "Sorry, could you repeat that?\nCould you slow down a little, please?",
      "form": "short"
    },
    {
      "id": "calls-meetings.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How do you disagree politely in a meeting? Give an example. [2]",
      "modelAnswer": "Show you've heard the other view first.\nFor example: I see your point, but I think we need more time.",
      "form": "short"
    },
    {
      "id": "calls-meetings.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why should a meeting end with next steps? Give an example. [3]",
      "modelAnswer": "Everyone knows what happens next.\nEach task has a person and a date.\nFor example: Ravi sends the draft by Tuesday; we meet again on Friday.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

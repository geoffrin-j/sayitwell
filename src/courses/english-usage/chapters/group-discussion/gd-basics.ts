import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 25 (Giving a talk). Group discussions: what they test, starting, getting a turn.

export const gdBasics: Topic = {
  id: "gd-basics",
  ...usageLesson("gd-basics", {
    title: "Group discussions: starting and getting a turn",
    summary: "What a group discussion (GD) in a job or college selection is and what the panel looks for (clear points, listening, building on others, leading without dominating, not volume or long speeches); starting a discussion (Shall I start? I think the key question is…); getting a turn politely (Can I add something here? If I could come in here…); making a point in three parts (point, reason, example); keeping turns to 20–40 seconds; and joining a discussion read aloud by browser voices, with the speaking coach.",
    workshop: "Learn the phrases, then join a discussion.",
    notes: [
      {
        heading: "What the panel is looking for",
        text: "In a selection GD, 6–10 people discuss a topic for 10–20 minutes while a panel watches. They are **not** counting who talks most or loudest. They look for:\n- **clear, relevant points** with reasons and examples\n- **listening**: responding to what others said\n- **taking the discussion forward**, sometimes summing up\n- **respect**: no interrupting rudely, no personal attacks",
      },
      {
        heading: "Starting",
        text: "If nobody starts, you can, but only if you have something clear to say:\n- *Shall I start? I think the key question here is whether…*\n- *Maybe we could begin by asking what we mean by…*\nA good start **frames** the topic; it doesn't try to say everything.",
      },
      {
        heading: "Getting a turn",
        text: "Wait for a small pause, or for a speaker to finish a point, then:\n- *Can I add something here?*\n- *If I could come in here…*\n- *Building on what Priya said, …*\n- *Sorry to interrupt, but I'd like to pick up on that point.*\nIf two people start together: *Please, go ahead.* Then take the next turn.",
      },
      {
        heading: "One point, three parts, 20–40 seconds",
        text: "**Point** → **reason** → **example**:\n*I think working from home suits most office jobs* (point), *because people save two or three hours of travel* (reason). *My brother in Infopark now uses that time to exercise* (example).\nThen stop and let others in. Long speeches lose the group.",
      },
      {
        heading: "Things that lose marks",
        tone: "mistake",
        text: "- Shouting over people, or talking non-stop.\n- Repeating someone else's point as if it's new.\n- Saying nothing for the first ten minutes.\n- Attacking a person (*That's a silly idea*) instead of an idea.\n- Reading prepared lines or quoting numbers you're not sure of.",
      },
    ],
    sheet: {
      definitions: [
        { term: "GD", meaning: "Group discussion: a selection round where a panel watches a group discuss a topic." },
        { term: "If I could come in here…", meaning: "Getting a turn politely." },
        { term: "point, reason, example", meaning: "A clear contribution." },
      ],
      points: ["Quality, not quantity.", "Wait for a pause, then use a turn phrase.", "Point, reason, example; 20–40 seconds."],
      mistakes: ["shouting over people", "long speeches", "silence for ten minutes", "attacking a person"],
      tip: "Speak in the first few minutes, even briefly; it gets easier after that.",
    },
    choose: [
      { name: "panel", question: "What does a GD panel mainly look for?", right: ["clear points, listening and respect", "Yes."], wrong: [["who talks the most", "Quality, not quantity."], ["who is loudest", "No."], ["who uses the longest words", "No."]] },
      { name: "turn", question: "Polite way to get a turn?", right: ["If I could come in here…", "Yes."], wrong: [["Stop, stop, listen to me.", "Rude."], ["You are wrong, let me talk.", "Rude."], ["Raise your voice until others stop.", "Rude."]] },
      { name: "shape", question: "Which is a complete contribution?", right: ["I think metro fares should be lower, because more people would use it, like in Delhi.", "Yes: point, reason, example."], wrong: [["Metro.", "Just a word."], ["I agree.", "Agree with what, and why?"], ["Yes, yes, correct.", "Adds nothing."]] },
    ],
    speak: {
      prompt: "Listen and say each line. These get you into a discussion.",
      lines: ["Shall I start? I think the key question is whether it works for everyone.", "Can I add something here?", "If I could come in here, I'd like to pick up on that point.", "Building on what Priya said, I think cost matters too.", "Please, go ahead."],
    },
    talk: {
      task: "The topic is **Should offices allow working from home?** Play the start of the discussion, then **take a turn** (20–40 seconds): use a turn phrase, then make one point with a reason and an example.",
      ask: ["Priya: I think working from home is better for everyone. People save time and money.", "Arjun: But not everyone has a quiet place at home. My flat is tiny, and my kids are always around."],
      seconds: [20, 45],
      cues: [
        { label: "Turn phrase", hint: "*If I could come in here…* / *Building on what Arjun said…*" },
        { label: "Point", hint: "*I think…*" },
        { label: "Reason", hint: "*because…*" },
        { label: "Example", hint: "*For example, …*" },
      ],
      parts: [
        { label: "Turn phrase", pattern: /\b(?:if I could come in|can I add|building on|I'd like to add|I'd like to pick up|sorry to interrupt|picking up on)\b/i, missing: "Start with a turn phrase: *If I could come in here…*" },
        { label: "Reason", pattern: /\b(?:because|since|as a result|so)\b/i, missing: "Give a reason: *because…*" },
        { label: "Example", pattern: /\b(?:for example|for instance|like|such as|take)\b/i, missing: "Give an example: *For example, …*" },
      ],
      checklist: ["I used a polite turn phrase.", "I made one clear point.", "I gave a reason and an example.", "I responded to what someone said.", "I stopped after about half a minute."],
      model: ["If I could come in here, I'd like to pick up on Arjun's point.", "I think a mix works better than full-time home working, because not everyone has the space Priya is talking about.", "For example, my cousin shares a two-room flat with four people, so she goes to the office three days a week and works from home on the other two.", "So maybe the question isn't home or office, but how much choice people get."],
    },
    teach: {
      prompt: "Teach it: how do you do well in a group discussion?",
      model: "The panel looks for clear points, listening and respect, not who talks most or loudest. Get a turn politely after a pause with phrases like If I could come in here or Building on what Priya said. Make each contribution point, reason, example, in about twenty to forty seconds, then let others in. Speak early, respond to what others said, and never shout over people or attack a person instead of an idea.",
    },
    exam: {
      sort: { question: "Gains marks or loses marks in a GD?", columns: ["gains", "loses"], rows: [["building on someone's point", 0], ["shouting over others", 1], ["a point with a reason and example", 0], ["talking for five minutes non-stop", 1]], why: "Quality and respect." },
      tap: { question: "Tap the polite turn phrase.", text: "[If I could come in here], I think costs matter too.", why: "Getting a turn." },
      fix: { question: "Make it polite and type it: *Stop, I want to speak.* (start with *Can I*)", answers: ["Can I add something here?", "Can I come in here?", "Can I say something here?", "Can I add something?", "Can I come in?"], why: "*Can I add something here?*", format: "sentence" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "gd-basics.p-what",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is a GD in a job selection?",
      "options": [
        {
          "text": "a one-to-one interview",
          "feedback": "No."
        },
        {
          "text": "a debate with a winner",
          "feedback": "Not a debate."
        },
        {
          "text": "a written exam",
          "feedback": "No."
        },
        {
          "text": "a group discussion on a topic, watched by a panel",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "gd-basics.p-most",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Does the person who talks most usually do best?",
      "options": [
        {
          "text": "Only if they start.",
          "feedback": "No."
        },
        {
          "text": "Yes, always.",
          "feedback": "Quality, not quantity."
        },
        {
          "text": "No: clear points, listening and respect matter more.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Yes, if they're loud.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "gd-basics.p-start",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "When should you start the discussion?",
      "options": [
        {
          "text": "never",
          "feedback": "You can, if ready."
        },
        {
          "text": "after everyone else",
          "feedback": "Not necessarily."
        },
        {
          "text": "always, to impress",
          "feedback": "Only if you're ready."
        },
        {
          "text": "only if you have something clear to say",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "gd-basics.p-length",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "How long should one turn usually be?",
      "options": [
        {
          "text": "about 20–40 seconds",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "until the panel stops you",
          "feedback": "Too long."
        },
        {
          "text": "five minutes",
          "feedback": "Far too long."
        },
        {
          "text": "two words",
          "feedback": "Too short."
        }
      ]
    },
    {
      "id": "gd-basics.p-both",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "You and another person start talking at once. What do you say?",
      "options": [
        {
          "text": "Keep talking louder.",
          "feedback": "Rude."
        },
        {
          "text": "Me first!",
          "feedback": "Rude."
        },
        {
          "text": "Say nothing for the rest of the GD.",
          "feedback": "Take the next turn."
        },
        {
          "text": "Please, go ahead.",
          "correct": true,
          "feedback": "Yes: then take the next turn."
        }
      ]
    },
    {
      "id": "gd-basics.p-lose",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which loses marks?",
      "options": [
        {
          "text": "building on someone's point",
          "feedback": "Gains marks."
        },
        {
          "text": "repeating someone's point as if it were new",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "giving an example",
          "feedback": "Gains marks."
        },
        {
          "text": "summing up fairly",
          "feedback": "Gains marks."
        }
      ]
    },
    {
      "id": "gd-basics.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the turn phrase.",
      "text": "[Can I add something here?] I think cost matters.",
      "explanation": "Getting a turn.",
      "form": "tap"
    },
    {
      "id": "gd-basics.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the reason.",
      "text": "Fares should be lower, [because more people would use the metro].",
      "explanation": "The reason.",
      "form": "tap"
    },
    {
      "id": "gd-basics.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the example.",
      "text": "Cycling lanes help. [For example, Pune added lanes and more people cycle now.]",
      "explanation": "The example.",
      "form": "tap"
    },
    {
      "id": "gd-basics.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the phrase that responds to someone.",
      "text": "[Building on what Arjun said], space at home matters.",
      "explanation": "Responding.",
      "form": "tap"
    },
    {
      "id": "gd-basics.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the rude way to get a turn.",
      "text": "[Stop talking, it's my turn.] I think buses are better.",
      "explanation": "*If I could come in here…*",
      "form": "tap"
    },
    {
      "id": "gd-basics.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the personal attack.",
      "text": "[That's a silly idea from a silly person.] I think the cost is too high.",
      "explanation": "Attack ideas, not people.",
      "form": "tap"
    },
    {
      "id": "gd-basics.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Gains or loses marks?",
      "columns": [
        "gains",
        "loses"
      ],
      "rows": [
        {
          "label": "a clear point with a reason",
          "answer": [
            0
          ]
        },
        {
          "label": "shouting",
          "answer": [
            1
          ]
        },
        {
          "label": "listening and responding",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "GD marks.",
      "form": "table"
    },
    {
      "id": "gd-basics.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which part of a contribution?",
      "columns": [
        "point",
        "reason",
        "example"
      ],
      "rows": [
        {
          "label": "I think fees should be lower",
          "answer": [
            0
          ]
        },
        {
          "label": "because many families struggle",
          "answer": [
            1
          ]
        },
        {
          "label": "my neighbour's son dropped out last year",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Point, reason, example.",
      "form": "table"
    },
    {
      "id": "gd-basics.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Polite turn phrase or not?",
      "columns": [
        "polite",
        "not polite"
      ],
      "rows": [
        {
          "label": "If I could come in here…",
          "answer": [
            0
          ]
        },
        {
          "label": "Let me talk now.",
          "answer": [
            1
          ]
        },
        {
          "label": "Sorry to interrupt, but…",
          "answer": [
            0
          ]
        },
        {
          "label": "Be quiet for a minute.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Getting a turn.",
      "form": "table"
    },
    {
      "id": "gd-basics.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the two-letter short form for *group discussion*.",
      "fields": [
        {
          "answers": [
            "GD",
            "gd"
          ],
          "format": "text"
        }
      ],
      "explanation": "GD.",
      "form": "fix"
    },
    {
      "id": "gd-basics.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Can I add something here?"
      ],
      "explanation": "Getting a turn.",
      "form": "fix"
    },
    {
      "id": "gd-basics.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Complete and type it: *If I could come ___ here, I'd like to add something.*",
      "fields": [
        {
          "answers": [
            "If I could come in here, I'd like to add something."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*come in*.",
      "form": "fix"
    },
    {
      "id": "gd-basics.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Add a reason and type it: *Fares should be lower.* (more people would use buses)",
      "fields": [
        {
          "answers": [
            "Fares should be lower, because more people would use buses.",
            "Fares should be lower because more people would use buses.",
            "Fares should be lower, so more people would use buses."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Point + reason.",
      "form": "fix"
    },
    {
      "id": "gd-basics.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Building on what Priya said, cost matters too."
      ],
      "explanation": "Responding.",
      "form": "fix"
    },
    {
      "id": "gd-basics.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Start a GD on *Online classes* and type it (start with *Shall I start?*).",
      "fields": [
        {
          "answers": [
            "Shall I start? I think the key question is whether online classes work for everyone.",
            "Shall I start? I think the key question is whether online classes are as good as real ones.",
            "Shall I start? Maybe we could begin by asking what we mean by online classes.",
            "Shall I start? I think the key question is who online classes help."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Frame the topic.",
      "form": "fix"
    },
    {
      "id": "gd-basics.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What does a GD panel look for? [2]",
      "modelAnswer": "Clear points with reasons and examples.\nListening, responding to others, and respect.",
      "form": "short"
    },
    {
      "id": "gd-basics.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How should you make a point in a GD? [2]",
      "modelAnswer": "Give the point, a reason and an example.\nKeep it to about twenty to forty seconds.",
      "form": "short"
    },
    {
      "id": "gd-basics.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Name three things that lose marks in a GD. [3]",
      "modelAnswer": "Shouting over others or talking non-stop.\nRepeating someone else's point as if it's new.\nAttacking a person instead of an idea.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

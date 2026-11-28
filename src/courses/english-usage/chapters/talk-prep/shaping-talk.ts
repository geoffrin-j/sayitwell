import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 25 (Giving a talk). Shaping a talk: one message, three points, a summary.

export const shapingTalk: Topic = {
  id: "shaping-talk",
  ...usageLesson("shaping-talk", {
    title: "Shaping a talk: one message, three points",
    summary: "Planning a short talk or seminar that listeners can follow: one main message you can say in a sentence; the shape opening, three points, summary; choosing what to leave out; how long a talk is in words (a 3-minute talk is about 350–400 words); turning a broad topic (Plastic waste in Kerala) into a title and three points; and giving a one-minute talk to the speaking coach.",
    workshop: "Plan a talk from a topic, then give a one-minute version to the speaking coach.",
    notes: [
      {
        heading: "Listeners can't go back",
        text: "A reader can look back at the last paragraph; a listener can't. So a talk needs a **simpler shape** than writing, and it **repeats the plan**: say what you'll say, say it, then say what you said.",
      },
      {
        heading: "One message",
        text: "Before anything else, write your main message in **one sentence**: *Kerala can cut plastic waste by half if homes sort it at source.* If you can't say it in one sentence, the audience won't remember it either. Everything in the talk should support that sentence.",
      },
      {
        heading: "Opening, three points, summary",
        text: "1. **Opening:** who you are, the topic, why it matters, the plan (*I'll cover three things*).\n2. **Three points:** each with one example, fact or short story.\n3. **Summary:** the three points again, in a sentence each, and the one thing to remember.\nThree is easy to follow and easy to remember. Two can feel thin; five is too many for a short talk.",
      },
      {
        heading: "From topic to title and points",
        text: "A topic is too broad: *Plastic waste in Kerala.* Narrow it with a question: *What can families do about plastic waste?* Then three points:\n- how much we throw away\n- where it ends up\n- three things a family can do\nTitle: **Less plastic, starting at home.**",
      },
      {
        heading: "How long is a talk?",
        tone: "tip",
        text: "Most people speak about 120–130 words a minute in a talk. So:\n- 1 minute ≈ 120 words\n- 3 minutes ≈ 350–400 words\n- 5 minutes ≈ 600–650 words\nLeave things out. A good short talk says less, clearly.",
      },
    ],
    sheet: {
      definitions: [
        { term: "main message", meaning: "The talk in one sentence." },
        { term: "the shape", meaning: "Opening → three points → summary." },
        { term: "3 minutes", meaning: "About 350–400 words." },
      ],
      points: ["Write the message in one sentence first.", "Three points, each with an example.", "Say the plan, then sum up."],
      mistakes: ["a topic with no message", "too many points", "no summary at the end"],
      tip: "Narrow a topic with a question, then answer it in three points.",
    },
    choose: [
      { name: "message", question: "Which is a main message (not just a topic)?", right: ["Families can halve their plastic waste by sorting it at home.", "Yes: a point you can remember."], wrong: [["Plastic waste.", "A topic."], ["Plastic in Kerala.", "A topic."], ["Some facts about plastic.", "Still a topic."]] },
      { name: "points", question: "How many main points suit a 3-minute talk?", right: ["three", "Yes."], wrong: [["one long one", "Hard to follow."], ["eight", "Too many to remember."], ["as many as possible", "Less is clearer."]] },
      { name: "words", question: "About how many words is a 3-minute talk?", right: ["350–400", "Yes: about 120–130 a minute."], wrong: [["50", "Far too few."], ["1,000", "That's about 8 minutes."], ["2,000", "Far too many."]] },
    ],
    speak: {
      prompt: "Listen to each line, then say it. These lines set up a talk.",
      lines: ["Good morning, everyone. I'm Anu.", "Today I'd like to talk about plastic waste at home.", "I'll cover three things.", "First, how much we throw away.", "So, to sum up, sort it, reduce it, and reuse it."],
    },
    talk: {
      task: "Give a **one-minute** talk on **one thing you'd change in your town**. Say your main message in the first few sentences, give three short points, and sum up.",
      seconds: [45, 90],
      cues: [
        { label: "Opening", hint: "*Today I'd like to talk about…* + your message" },
        { label: "Point 1", hint: "one word or two, e.g. *the problem*" },
        { label: "Point 2", hint: "e.g. *the idea*" },
        { label: "Point 3", hint: "e.g. *who can help*" },
        { label: "Summary", hint: "*So, to sum up…*" },
      ],
      parts: [
        { label: "Topic", pattern: /\b(?:talk about|tell you about|going to talk|I'd like to talk|i would like to talk)\b/i, missing: "The coach didn't hear you name the topic: try *Today I'd like to talk about…*" },
        { label: "Summary", pattern: /\b(?:to sum up|in short|so in summary|to summarise|to summarize|to wrap up|to finish|in conclusion)\b/i, missing: "No summary heard: end with *So, to sum up, …*" },
      ],
      checklist: ["I said my main message near the start.", "I gave three points.", "I summed up at the end.", "I spoke for about a minute."],
      model: ["Good morning, everyone. Today I'd like to talk about one change I'd make in my town: safe footpaths.", "First, the problem. On our main road, people walk on the road because the footpath is broken or full of parked bikes.", "Second, the idea. A clear footpath on both sides, with railings near the school.", "Third, who can help. The town council, the shops on the road, and all of us, by not parking there.", "So, to sum up: broken footpaths are dangerous, clear ones are simple, and we can all help. Thank you."],
    },
    teach: {
      prompt: "Teach it: how do you plan a short talk?",
      model: "First write your main message in one sentence; if you can't, the audience won't remember it. Then use a simple shape: an opening that gives the topic and the plan, three points each with one example, and a summary that repeats the points and the message. Narrow a broad topic with a question and answer it in three points. A 3-minute talk is only about 350 to 400 words, so leave things out.",
    },
    exam: {
      sort: { question: "Topic or main message?", columns: ["topic", "main message"], rows: [["Road safety", 0], ["Helmets would save most of the lives lost on our roads.", 1], ["Water", 0], ["Rainwater harvesting can solve our summer shortage.", 1]], why: "A message is a point you can remember." },
      tap: { question: "Tap the part of the talk that tells the audience the plan.", text: "Good morning. Today I'd like to talk about saving water. [I'll cover three things.] First, …", why: "The plan." },
      fix: { question: "Type the number of words in about one minute of a talk (a round number).", answers: ["120", "130", "125", "one hundred and twenty", "a hundred and twenty"], why: "About 120–130 words a minute.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "shaping-talk.p-back",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why does a talk need a simpler shape than writing?",
      "options": [
        {
          "text": "Talks have no rules.",
          "feedback": "No."
        },
        {
          "text": "Talks are less important.",
          "feedback": "No."
        },
        {
          "text": "Listeners can't go back and re-read.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Listeners are less clever.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "shaping-talk.p-first",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What should you write first when planning a talk?",
      "options": [
        {
          "text": "the slides",
          "feedback": "Later."
        },
        {
          "text": "your main message in one sentence",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a long introduction",
          "feedback": "No."
        },
        {
          "text": "the thank-you line",
          "feedback": "Later."
        }
      ]
    },
    {
      "id": "shaping-talk.p-shape",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which shape is easiest to follow?",
      "options": [
        {
          "text": "summary only",
          "feedback": "Needs points."
        },
        {
          "text": "opening, three points, summary",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "ten points, no summary",
          "feedback": "Too many."
        },
        {
          "text": "points in any order",
          "feedback": "Give a plan."
        }
      ]
    },
    {
      "id": "shaping-talk.p-narrow",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "How do you narrow a broad topic like *Mobile phones*?",
      "options": [
        {
          "text": "Talk about everything.",
          "feedback": "Too broad."
        },
        {
          "text": "Ask a question: How can students use phones for learning?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Make the title longer.",
          "feedback": "No."
        },
        {
          "text": "Add more topics.",
          "feedback": "Wider, not narrower."
        }
      ]
    },
    {
      "id": "shaping-talk.p-five",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "About how many words is a 5-minute talk?",
      "options": [
        {
          "text": "2,000",
          "feedback": "Too many."
        },
        {
          "text": "300",
          "feedback": "About 2½ minutes."
        },
        {
          "text": "600–650",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "100",
          "feedback": "Too few."
        }
      ]
    },
    {
      "id": "shaping-talk.p-leave",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Your 3-minute talk plan has six points. What should you do?",
      "options": [
        {
          "text": "Keep all six briefly.",
          "feedback": "Too many to remember."
        },
        {
          "text": "Speak faster.",
          "feedback": "Listeners get lost."
        },
        {
          "text": "Keep the three strongest and leave out the rest.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Skip the summary.",
          "feedback": "Keep the summary."
        }
      ]
    },
    {
      "id": "shaping-talk.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the main message.",
      "text": "Topic: buses. [Free bus passes would get more girls to college.] Three points follow.",
      "explanation": "A message, not a topic.",
      "form": "tap"
    },
    {
      "id": "shaping-talk.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the plan.",
      "text": "Today I'm talking about sleep. [I'll cover why it matters, how much we need, and three tips.]",
      "explanation": "The plan.",
      "form": "tap"
    },
    {
      "id": "shaping-talk.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the summary signal.",
      "text": "[So, to sum up], sleep earlier, switch off screens, and keep a routine.",
      "explanation": "The summary.",
      "form": "tap"
    },
    {
      "id": "shaping-talk.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the point that doesn't support the message.",
      "text": "Message: cycling is good for the city. Points: less traffic; cleaner air; [my favourite film].",
      "explanation": "Off the message.",
      "form": "tap"
    },
    {
      "id": "shaping-talk.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the topic that is still too broad.",
      "text": "Title options: [Health] / Ten minutes of walking after lunch / Why we should drink more water",
      "explanation": "Too broad.",
      "form": "tap"
    },
    {
      "id": "shaping-talk.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that tells listeners a point is starting.",
      "text": "Thanks for coming. [First], let's look at the numbers.",
      "explanation": "A signpost.",
      "form": "tap"
    },
    {
      "id": "shaping-talk.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Topic or message?",
      "columns": [
        "topic",
        "message"
      ],
      "rows": [
        {
          "label": "Exams",
          "answer": [
            0
          ]
        },
        {
          "label": "Open-book exams test understanding better.",
          "answer": [
            1
          ]
        },
        {
          "label": "Traffic",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "A message makes a point.",
      "form": "table"
    },
    {
      "id": "shaping-talk.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which part of the talk?",
      "columns": [
        "opening",
        "point",
        "summary"
      ],
      "rows": [
        {
          "label": "Today I'd like to talk about…",
          "answer": [
            0
          ]
        },
        {
          "label": "First, the cost.",
          "answer": [
            1
          ]
        },
        {
          "label": "To sum up, …",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "The shape.",
      "form": "table"
    },
    {
      "id": "shaping-talk.p-sort-d",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Talk length and words (about 120–130 a minute)",
      "columns": [
        "about 120",
        "about 375",
        "about 625"
      ],
      "rows": [
        {
          "label": "1 minute",
          "answer": [
            0
          ]
        },
        {
          "label": "3 minutes",
          "answer": [
            1
          ]
        },
        {
          "label": "5 minutes",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Words a minute.",
      "form": "table"
    },
    {
      "id": "shaping-talk.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the number of main points that suits a short talk.",
      "fields": [
        {
          "answers": [
            "3",
            "three"
          ],
          "format": "text"
        }
      ],
      "explanation": "Three.",
      "form": "fix"
    },
    {
      "id": "shaping-talk.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Today I'd like to talk about sleep."
      ],
      "explanation": "The opening.",
      "form": "fix"
    },
    {
      "id": "shaping-talk.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make the topic into a message and type it (use *should*): *Rainwater.*",
      "fields": [
        {
          "answers": [
            "Every home should collect rainwater.",
            "Every house should collect rainwater.",
            "We should all collect rainwater.",
            "Every home should harvest rainwater.",
            "Schools should collect rainwater.",
            "Homes should collect rainwater.",
            "We should collect rainwater."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "A message makes a point.",
      "form": "fix"
    },
    {
      "id": "shaping-talk.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Complete the plan sentence and type it: *I'll ___ three things.*",
      "fields": [
        {
          "answers": [
            "I'll cover three things.",
            "I'll talk about three things.",
            "I'll discuss three things.",
            "I'll look at three things."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*I'll cover three things.*",
      "form": "fix"
    },
    {
      "id": "shaping-talk.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "So, to sum up, sleep matters more than we think."
      ],
      "explanation": "The summary.",
      "form": "fix"
    },
    {
      "id": "shaping-talk.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Write a summary opener and type it: *So, to ___ up, …* (one word)",
      "fields": [
        {
          "answers": [
            "sum"
          ],
          "format": "text"
        }
      ],
      "explanation": "*to sum up*.",
      "form": "fix"
    },
    {
      "id": "shaping-talk.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is the main message of a talk, and why write it first? [2]",
      "modelAnswer": "The whole talk said in one sentence.\nIt keeps every point focused, and listeners remember it.",
      "form": "short"
    },
    {
      "id": "shaping-talk.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why do talks usually have three main points? [2]",
      "modelAnswer": "Three points are easy to follow and to remember.\nTwo can feel thin, and five is too many.",
      "form": "short"
    },
    {
      "id": "shaping-talk.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Plan a 1-minute talk on *Saving electricity at home*: a message and three points. [3]",
      "modelAnswer": "Message: small habits can cut our power bill a lot.\nPoints: switch off at the wall and use LED bulbs.\nAlso set the AC at 24 degrees, then sum up.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

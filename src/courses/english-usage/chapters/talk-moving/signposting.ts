import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 25 (Giving a talk). Signposting: telling listeners where they are.

export const signposting: Topic = {
  id: "signposting",
  ...usageLesson("signposting", {
    title: "Signposting: tell listeners where you are",
    summary: "Using signposts so listeners always know where they are in a talk: starting a point (First, To begin with), moving on (Next, Moving on to, That brings me to, Turning to), going back (As I mentioned earlier, Let's go back to), giving an example (Let me give you an example, For instance), adding and contrasting (Also, In addition, However, On the other hand), and summing up (So, In short, To sum up); a short pause after each signpost; and giving a one-minute talk with clear signposts to the speaking coach.",
    workshop: "Learn the signposts, then give a signposted talk.",
    notes: [
      {
        heading: "Why signposts matter more in speech",
        text: "In writing, readers see headings and paragraphs. In a talk, **signposts are the headings**: they tell listeners a new point is starting, where it fits and when you're finishing. Use more of them than you would in writing.",
      },
      {
        heading: "The signposts",
        text: "- **Starting:** *First, …* / *To begin with, …* / *Let's start with…*\n- **Moving on:** *Next, …* / *Moving on to…* / *That brings me to my second point.* / *Turning to…*\n- **Going back:** *As I mentioned earlier, …* / *Let's go back to…*\n- **Example:** *Let me give you an example.* / *For instance, …*\n- **Adding / contrasting:** *Also, …* / *In addition, …* / *However, …* / *On the other hand, …*\n- **Finishing:** *So, …* / *In short, …* / *To sum up, …* / *Finally, …*",
      },
      {
        heading: "Pause after a signpost",
        tone: "tip",
        text: "Say the signpost, then **pause for a moment** before the point: *That brings me to my second point. / Cost.* The pause tells listeners something new is coming, and gives you a breath.",
      },
      {
        heading: "Count your points aloud",
        text: "*My second point is…* and *My last point is…* help listeners keep count, especially in a long talk. Don't number past three or four in a short talk.",
      },
    ],
    sheet: {
      definitions: [
        { term: "That brings me to…", meaning: "Moving to the next point." },
        { term: "As I mentioned earlier, …", meaning: "Going back." },
        { term: "Let me give you an example.", meaning: "An example." },
      ],
      points: ["Signposts are a talk's headings.", "Pause after each signpost.", "Count points aloud: My second point is…"],
      mistakes: ["no signposts at all", "the same signpost every time (and then… and then…)", "no signal that you're finishing"],
      tip: "Mark each signpost on your cue card in a different colour.",
    },
    choose: [
      { name: "next", question: "Which signpost moves to the next point?", right: ["That brings me to my second point.", "Yes."], wrong: [["As I mentioned earlier, …", "Going back."], ["To sum up, …", "Finishing."], ["For instance, …", "An example."]] },
      { name: "back", question: "Which signpost goes back to an earlier point?", right: ["As I mentioned earlier, …", "Yes."], wrong: [["Moving on to…", "Moving forward."], ["Let me give you an example.", "An example."], ["First, …", "Starting."]] },
      { name: "pause", question: "What should you do right after a signpost?", right: ["Pause for a moment.", "Yes: it signals something new."], wrong: [["Speed up.", "Pause instead."], ["Say it twice.", "No."], ["Change the slide without speaking.", "Pause, then speak."]] },
    ],
    speak: {
      prompt: "Listen to each signpost, then say it. Pause briefly at the end of each one.",
      lines: ["Let's start with the cost.", "That brings me to my second point.", "Let me give you an example.", "As I mentioned earlier, the bus is always full.", "So, to sum up, there are three simple steps."],
    },
    talk: {
      task: "Give a **one-minute** talk on **three tips for doing well in exams** (or three tips on any topic you know). Use a signpost for every point, one example, and a finishing signpost. Pause after each signpost.",
      seconds: [45, 90],
      cues: [
        { label: "Start", hint: "*Let's start with…*" },
        { label: "Next", hint: "*That brings me to my second point.*" },
        { label: "Example", hint: "*Let me give you an example.*" },
        { label: "Last", hint: "*My last point is…*" },
        { label: "Finish", hint: "*So, to sum up, …*" },
      ],
      parts: [
        { label: "Starting", pattern: /\b(?:first|to begin with|let's start with|let us start with)\b/i, missing: "No starting signpost heard: try *First, …* or *Let's start with…*" },
        { label: "Moving on", pattern: /\b(?:next|moving on|brings me to|turning to|second point|my last point|secondly|finally)\b/i, missing: "No moving-on signpost heard: try *That brings me to my second point.*" },
        { label: "Example", pattern: /\b(?:for example|for instance|let me give you an example|an example)\b/i, missing: "No example signpost heard: try *Let me give you an example.*" },
        { label: "Finishing", pattern: /\b(?:to sum up|in short|so to sum up|to summarise|to summarize|to wrap up|in conclusion)\b/i, missing: "No finishing signpost heard: try *So, to sum up, …*" },
      ],
      checklist: ["Every point started with a signpost.", "I used one example.", "I paused after each signpost.", "I signalled the end."],
      model: ["Here are three tips for doing well in exams.", "Let's start with sleep. A tired brain forgets, so sleep at least seven hours the night before.", "That brings me to my second point: practice papers. Let me give you an example. My cousin did one old paper every day for a month, and her marks went up by twenty.", "My last point is time. In the exam, spend the first five minutes reading every question.", "So, to sum up: sleep well, practise with old papers, and read the whole paper first."],
    },
    teach: {
      prompt: "Teach it: what are signposts, and how do you use them in a talk?",
      model: "Signposts are words that tell listeners where they are, like headings in writing. Use First or Let's start with to begin a point, That brings me to or Moving on to for the next one, As I mentioned earlier to go back, Let me give you an example for an example, and To sum up or In short to finish. Pause briefly after each signpost, and count your points aloud, such as My second point is, so listeners keep track.",
    },
    exam: {
      sort: { question: "What does the signpost do?", columns: ["moves on", "gives an example", "finishes"], rows: [["Moving on to…", 0], ["For instance, …", 1], ["In short, …", 2], ["That brings me to…", 0]], why: "Signposts tell listeners where they are." },
      tap: { question: "Tap the signpost that goes back.", text: "[As I mentioned earlier], the hall is small. So we need two sessions.", why: "Going back." },
      fix: { question: "Complete and type it: *That ___ me to my second point.*", answers: ["That brings me to my second point."], why: "*That brings me to…*", format: "sentence" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "signposting.p-why",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why do talks need more signposts than writing?",
      "options": [
        {
          "text": "Talks are longer.",
          "feedback": "No."
        },
        {
          "text": "Signposts fill time.",
          "feedback": "No."
        },
        {
          "text": "Writing has no structure.",
          "feedback": "No."
        },
        {
          "text": "Listeners have no headings or paragraphs to see.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "signposting.p-start",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which signpost starts the first point?",
      "options": [
        {
          "text": "To sum up, …",
          "feedback": "Finishing."
        },
        {
          "text": "Let's start with…",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "On the other hand, …",
          "feedback": "Contrast."
        },
        {
          "text": "As I mentioned earlier, …",
          "feedback": "Going back."
        }
      ]
    },
    {
      "id": "signposting.p-example",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which signpost introduces an example?",
      "options": [
        {
          "text": "That brings me to…",
          "feedback": "Moving on."
        },
        {
          "text": "Turning to…",
          "feedback": "Moving on."
        },
        {
          "text": "Let me give you an example.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "In short, …",
          "feedback": "Finishing."
        }
      ]
    },
    {
      "id": "signposting.p-contrast",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which signpost shows the other side?",
      "options": [
        {
          "text": "For instance, …",
          "feedback": "An example."
        },
        {
          "text": "First, …",
          "feedback": "Starts."
        },
        {
          "text": "In addition, …",
          "feedback": "Adds."
        },
        {
          "text": "On the other hand, …",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "signposting.p-count",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why say *My second point is…*?",
      "options": [
        {
          "text": "It fills time.",
          "feedback": "No."
        },
        {
          "text": "It helps listeners keep count.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It sounds formal.",
          "feedback": "Not the reason."
        },
        {
          "text": "It's required.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "signposting.p-andthen",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A speaker says *and then… and then… and then…* What's better?",
      "options": [
        {
          "text": "Say nothing between points.",
          "feedback": "Listeners get lost."
        },
        {
          "text": "Use only So.",
          "feedback": "Vary them."
        },
        {
          "text": "Vary the signposts: Next, That brings me to, Finally.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Say and then more loudly.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "signposting.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the signpost that moves on.",
      "text": "That's the cost. [Moving on to] the timing.",
      "explanation": "Moving on.",
      "form": "tap"
    },
    {
      "id": "signposting.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the finishing signpost.",
      "text": "[To sum up], start early and check twice.",
      "explanation": "Finishing.",
      "form": "tap"
    },
    {
      "id": "signposting.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the signpost that goes back.",
      "text": "[As I mentioned earlier], parking is the main problem.",
      "explanation": "Going back.",
      "form": "tap"
    },
    {
      "id": "signposting.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the example signpost.",
      "text": "Small habits help. [For instance], switching off the geyser.",
      "explanation": "An example.",
      "form": "tap"
    },
    {
      "id": "signposting.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the signpost that counts points.",
      "text": "[My last point is] safety.",
      "explanation": "Counting.",
      "form": "tap"
    },
    {
      "id": "signposting.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong signpost (the speaker is just starting).",
      "text": "Good morning. [To sum up], let's look at the first idea.",
      "explanation": "*Let's start with…*",
      "form": "tap"
    },
    {
      "id": "signposting.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "What does it do?",
      "columns": [
        "starts",
        "moves on",
        "finishes"
      ],
      "rows": [
        {
          "label": "First, …",
          "answer": [
            0
          ]
        },
        {
          "label": "Next, …",
          "answer": [
            1
          ]
        },
        {
          "label": "In short, …",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Signposts.",
      "form": "table"
    },
    {
      "id": "signposting.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "What does it do?",
      "columns": [
        "example",
        "going back",
        "contrast"
      ],
      "rows": [
        {
          "label": "For instance, …",
          "answer": [
            0
          ]
        },
        {
          "label": "Let's go back to…",
          "answer": [
            1
          ]
        },
        {
          "label": "However, …",
          "answer": [
            2
          ]
        },
        {
          "label": "As I mentioned earlier, …",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "More signposts.",
      "form": "table"
    },
    {
      "id": "signposting.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Where in the talk?",
      "columns": [
        "beginning",
        "middle",
        "end"
      ],
      "rows": [
        {
          "label": "Let's start with the problem.",
          "answer": [
            0
          ]
        },
        {
          "label": "That brings me to my second point.",
          "answer": [
            1
          ]
        },
        {
          "label": "So, to sum up, …",
          "answer": [
            2
          ]
        },
        {
          "label": "Turning to costs, …",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Signposts follow the shape.",
      "form": "table"
    },
    {
      "id": "signposting.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the missing word: *Let's ___ with the problem.*",
      "fields": [
        {
          "answers": [
            "start",
            "begin"
          ],
          "format": "text"
        }
      ],
      "explanation": "*Let's start with…*",
      "form": "fix"
    },
    {
      "id": "signposting.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "That brings me to my second point."
      ],
      "explanation": "Moving on.",
      "form": "fix"
    },
    {
      "id": "signposting.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Complete and type it: *As I ___ earlier, the hall is small.*",
      "fields": [
        {
          "answers": [
            "As I mentioned earlier, the hall is small.",
            "As I said earlier, the hall is small."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*As I mentioned earlier*.",
      "form": "fix"
    },
    {
      "id": "signposting.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Complete and type it: *Let me ___ you an example.*",
      "fields": [
        {
          "answers": [
            "Let me give you an example."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*give you an example*.",
      "form": "fix"
    },
    {
      "id": "signposting.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Let me give you an example from last year."
      ],
      "explanation": "An example.",
      "form": "fix"
    },
    {
      "id": "signposting.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Replace *and then* with a better signpost and type it: *And then, my third point is safety.*",
      "fields": [
        {
          "answers": [
            "My last point is safety.",
            "Finally, my third point is safety.",
            "That brings me to my third point: safety.",
            "My third point is safety.",
            "Finally, safety.",
            "That brings me to my last point: safety."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Count or move on clearly.",
      "form": "fix"
    },
    {
      "id": "signposting.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is a signpost in a talk? Give an example. [2]",
      "modelAnswer": "Words that tell listeners where they are in the talk.\nFor example: That brings me to my second point.",
      "form": "short"
    },
    {
      "id": "signposting.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why pause after a signpost? [2]",
      "modelAnswer": "The pause tells listeners something new is coming.\nIt also gives you a moment to breathe.",
      "form": "short"
    },
    {
      "id": "signposting.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three signposts for three different jobs. [3]",
      "modelAnswer": "Let's start with begins the first point.\nFor instance introduces an example.\nTo sum up tells listeners you are finishing.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

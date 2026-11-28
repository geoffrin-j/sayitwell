import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 1 (Everyday words and phrases), gap check 3. Basic feelings; bored or boring.

export const feelingsBasic: Topic = {
  id: "feelings-basic",
  ...usageLesson("feelings-basic", {
    title: "I'm bored, it's boring: saying how you feel",
    summary: "Everyday feeling words: happy, sad, angry, worried, scared, tired, excited, nervous, upset, fed up; bored or boring, interested or interesting, tired or tiring (the -ed word is how you feel, the -ing word is what makes you feel it); feel + a describing word (I feel tired, not I am feeling tiredness); asking (Are you okay? What's wrong?); and slips like I am boring in this class, I am very tension and I am interesting in music.",
    notes: [
      {
        heading: "Feeling words",
        text: "- **happy / glad**, **sad**, **upset** (sad and a bit hurt)\n- **angry / annoyed**, **fed up** (tired of something that keeps happening)\n- **worried / nervous / stressed**, **scared**\n- **tired**, **excited**, **surprised**, **relaxed**\n*I'm worried about my exam. She's excited about the trip.*",
      },
      {
        heading: "bored or boring?",
        text: "- **-ed** = how **you** feel: *I'm **bored**. I'm **interested** in music. I'm **tired**.*\n- **-ing** = the thing that **makes** you feel it: *The film is **boring**. Music is **interesting**. The journey was **tiring**.*\n*I'm boring* means *I make other people bored*. You probably don't mean that!",
      },
      {
        heading: "How to say it",
        text: "- **I'm** + feeling: *I'm stressed.*\n- **I feel** + feeling: *I feel tired today.*\n- **I'm worried about** + thing: *I'm worried about the rent.*\n- **I'm excited about / looking forward to** + thing.\n- **It makes me** + feeling: *Traffic makes me angry.*",
      },
      {
        heading: "Asking someone",
        text: "- **Are you okay?** / **You look tired. Everything all right?**\n- **What's wrong?** / **What's the matter?**\n- **How are you feeling?** (after illness or bad news)",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *I am boring in this class* → **I'm bored in this class.**\n- *I am interesting in music* → **I'm interested in music.**\n- *I am very tension* → **I'm very stressed / worried.**\n- *I am feeling tiredness* → **I feel tired.**\n- *I am having fear* → **I'm scared.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "fed up", meaning: "Tired of something that keeps happening." },
        { term: "stressed", meaning: "Worried and under pressure." },
      ],
      points: ["-ed = how you feel; -ing = what causes it.", "I'm / I feel + feeling; worried about + thing.", "Are you okay? What's wrong?"],
      mistakes: ["I am boring", "I am very tension", "I am interesting in"],
      tip: "*I'm bored* (you); *it's boring* (the thing).",
    },
    choose: [
      { name: "bored", question: "The lecture is long and dull. How do you feel?", right: ["I'm bored.", "Yes: how you feel."], wrong: [["I'm boring.", "That means you make others bored."], ["I'm boredom.", "That's a noun."], ["I'm bore.", "No."]] },
      { name: "interesting", question: "Which is correct?", right: ["The book is interesting.", "Yes: the thing."], wrong: [["The book is interested.", "Books don't feel."], ["I'm interesting in the book.", "*interested in*."], ["The book is interest.", "No."]] },
      { name: "tension", question: "Natural way to say you're worried and under pressure?", right: ["I'm really stressed.", "Yes."], wrong: [["I'm very tension.", "*tension* is a noun."], ["I'm having tension.", "Say *I'm stressed*."], ["Tension is coming.", "No."]] },
    ],
    fixes: [
      { name: "interested", question: "Correct it and type it: *I am interesting in photography.*", answers: ["I am interested in photography.", "I'm interested in photography."], why: "*interested in*." },
      { name: "tired", question: "Correct it and type it: *The journey was very tired.*", answers: ["The journey was very tiring.", "The journey was really tiring."], why: "The thing: *tiring*." },
    ],
    teach: {
      prompt: "Teach it: how do you say how you feel?",
      model: "Use I'm or I feel with a feeling word: happy, sad, upset, worried, stressed, scared, tired, excited, fed up. The -ed word is how you feel, and the -ing word is the thing that makes you feel it: I'm bored because the film is boring; I'm interested in music because it's interesting. I'm boring means you make other people bored. Say I'm stressed, not I am very tension.",
    },
    exam: {
      sort: { question: "-ed or -ing?", columns: ["how you feel (-ed)", "what causes it (-ing)"], rows: [["I'm ___ (bored / boring).", 0], ["The match was ___ (excited / exciting).", 1], ["She's ___ (tired / tiring).", 0], ["The trip was ___ (tired / tiring).", 1]], why: "-ed for people's feelings; -ing for the cause." },
      tap: { question: "Tap the mistake.", text: "This class is long, and [I am boring].", why: "*I'm bored*." },
      fix: { question: "Type the phrase: tired of something that keeps happening (two words).", answers: ["fed up"], why: "*fed up*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "feelings-basic.p-bored",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The class is dull. You say:",
      "options": [
        {
          "text": "I bore.",
          "feedback": "No."
        },
        {
          "text": "I'm boredom.",
          "feedback": "Noun."
        },
        {
          "text": "I'm bored.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I'm boring.",
          "feedback": "Means you make others bored."
        }
      ]
    },
    {
      "id": "feelings-basic.p-interested",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I'm interested in music.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I'm interesting in music.",
          "feedback": "*interested*."
        },
        {
          "text": "I'm interest in music.",
          "feedback": "No."
        },
        {
          "text": "Music is interested.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "feelings-basic.p-tiring",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "The journey tired was.",
          "feedback": "No."
        },
        {
          "text": "The journey was tired.",
          "feedback": "Journeys don't feel."
        },
        {
          "text": "I was tiring after the journey.",
          "feedback": "*tired*."
        },
        {
          "text": "The journey was tiring.",
          "correct": true,
          "feedback": "Yes: the thing."
        }
      ]
    },
    {
      "id": "feelings-basic.p-stressed",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Natural way to say you're under pressure?",
      "options": [
        {
          "text": "I'm having tension.",
          "feedback": "Not natural."
        },
        {
          "text": "Tension is there.",
          "feedback": "No."
        },
        {
          "text": "I'm stressed.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I am very tension.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "feelings-basic.p-fed-up",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*I'm fed up with the traffic* means:",
      "options": [
        {
          "text": "I'm tired of the traffic that keeps happening.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I like the traffic.",
          "feedback": "No."
        },
        {
          "text": "I've eaten in traffic.",
          "feedback": "No."
        },
        {
          "text": "I'm stuck in traffic now.",
          "feedback": "Not exactly."
        }
      ]
    },
    {
      "id": "feelings-basic.p-ask",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Your friend looks sad. What do you ask?",
      "options": [
        {
          "text": "What happened to you, tell.",
          "feedback": "Rude."
        },
        {
          "text": "Are you okay? What's wrong?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "You are sad, no?",
          "feedback": "Less kind."
        },
        {
          "text": "Why you are sad?",
          "feedback": "Order."
        }
      ]
    },
    {
      "id": "feelings-basic.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "This lecture is long, and [I'm boring].",
      "explanation": "*I'm bored*.",
      "form": "tap"
    },
    {
      "id": "feelings-basic.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "My sister is [interesting in] dance.",
      "explanation": "*interested in*.",
      "form": "tap"
    },
    {
      "id": "feelings-basic.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the mistake.",
      "text": "Before exams, [I am very tension].",
      "explanation": "*I'm very stressed*.",
      "form": "tap"
    },
    {
      "id": "feelings-basic.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the mistake.",
      "text": "It was a [tired] day at work.",
      "explanation": "*tiring*.",
      "form": "tap"
    },
    {
      "id": "feelings-basic.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the mistake.",
      "text": "[I am feeling tiredness] today.",
      "explanation": "*I feel tired*.",
      "form": "tap"
    },
    {
      "id": "feelings-basic.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the mistake.",
      "text": "The children [are having fear] of the dog.",
      "explanation": "*are scared of*.",
      "form": "tap"
    },
    {
      "id": "feelings-basic.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "How you feel (-ed) or what causes it (-ing)?",
      "columns": [
        "-ed",
        "-ing"
      ],
      "rows": [
        {
          "label": "bored",
          "answer": [
            0
          ]
        },
        {
          "label": "boring",
          "answer": [
            1
          ]
        },
        {
          "label": "excited",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "People feel -ed.",
      "form": "table"
    },
    {
      "id": "feelings-basic.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Natural or not?",
      "columns": [
        "natural",
        "not natural"
      ],
      "rows": [
        {
          "label": "I'm worried about the rent.",
          "answer": [
            0
          ]
        },
        {
          "label": "I'm very tension.",
          "answer": [
            1
          ]
        },
        {
          "label": "I feel tired.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Feeling phrases.",
      "form": "table"
    },
    {
      "id": "feelings-basic.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Correct or wrong?",
      "columns": [
        "correct",
        "wrong"
      ],
      "rows": [
        {
          "label": "The film was exciting.",
          "answer": [
            0
          ]
        },
        {
          "label": "I was exciting about the trip.",
          "answer": [
            1
          ]
        },
        {
          "label": "She's interested in science.",
          "answer": [
            0
          ]
        },
        {
          "label": "The news was shocked.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "-ed / -ing.",
      "form": "table"
    },
    {
      "id": "feelings-basic.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the phrase: tired of something that keeps happening (two words).",
      "fields": [
        {
          "answers": [
            "fed up"
          ],
          "format": "text"
        }
      ],
      "explanation": "*fed up*.",
      "form": "fix"
    },
    {
      "id": "feelings-basic.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I'm worried about my exam."
      ],
      "explanation": "worried about.",
      "form": "fix"
    },
    {
      "id": "feelings-basic.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *I am interesting in photography.*",
      "fields": [
        {
          "answers": [
            "I am interested in photography.",
            "I'm interested in photography."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*interested in*.",
      "form": "fix"
    },
    {
      "id": "feelings-basic.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *The journey was very tired.*",
      "fields": [
        {
          "answers": [
            "The journey was very tiring.",
            "The journey was really tiring."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*tiring*.",
      "form": "fix"
    },
    {
      "id": "feelings-basic.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "The film was so boring that I fell asleep."
      ],
      "explanation": "-ing for the cause.",
      "form": "fix"
    },
    {
      "id": "feelings-basic.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct it and type it: *I am very tension about the interview.*",
      "fields": [
        {
          "answers": [
            "I'm very stressed about the interview.",
            "I am very stressed about the interview.",
            "I'm really worried about the interview.",
            "I'm very worried about the interview.",
            "I am very worried about the interview.",
            "I'm very nervous about the interview.",
            "I am very nervous about the interview."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*stressed / worried / nervous*.",
      "form": "fix"
    },
    {
      "id": "feelings-basic.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What's the difference between bored and boring? [2]",
      "modelAnswer": "Bored is how you feel: I'm bored.\nBoring is the thing that causes it: the film is boring.",
      "form": "short"
    },
    {
      "id": "feelings-basic.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two ways to ask if someone is all right. [2]",
      "modelAnswer": "Are you okay? You look a bit tired.\nWhat's wrong? or Is everything all right?",
      "form": "short"
    },
    {
      "id": "feelings-basic.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Correct these: I am boring in class. I am very tension. I am interesting in music. [3]",
      "modelAnswer": "I'm bored in class.\nI'm very stressed, or very worried.\nI'm interested in music.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

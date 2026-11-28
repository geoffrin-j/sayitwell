import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 45 (Work pack: teaching). Explaining a topic and asking good questions.

export const explainingTopics: Topic = {
  id: "explaining-topics",
  ...usageLesson("explaining-topics", {
    title: "Explaining a topic and asking good questions",
    summary: "Teaching a new idea in English so students understand it, not just copy it: starting from what they already know, one idea at a time in short sentences, an example from their own lives, key words written on the board and explained, open questions (Why do you think…? What would happen if…?) instead of only yes/no ones, wait time (three to five seconds before taking an answer), building on wrong answers kindly (Interesting, why do you think that?), and checking at the end, with slips like reading the textbook aloud as the explanation, Learn this by heart, Any doubts? and answering your own question straight away.",
    workshop: "Choose better explanations and questions, then explain a topic to a class with the coach.",
    notes: [
      {
        heading: "Start from what they know",
        text: "Link the new idea to something familiar:\n- **You know that we need food to live. Plants need food too, but they can't go to a shop. Today we'll find out how they make their own.**\nThen **one idea at a time**, in short sentences. Write the **key words** on the board and explain each one.",
      },
      {
        heading: "An example from their lives",
        text: "An example students can see or touch beats a definition:\n- **Think of the plant on your windowsill. If you put it in a dark cupboard for a week, what happens?**\n- **A fraction is part of a whole: if four of you share a pizza equally, each of you gets one quarter.**",
      },
      {
        heading: "Open questions and wait time",
        text: "- Yes/no questions (*Is it green?*) get one word. **Open questions** make students think: **Why do you think the leaves are green? What would happen if there were no sunlight?**\n- **Wait time**: after asking, wait three to five seconds before taking an answer. More students think, and more hands go up.\n- Ask a name **after** the question, so everyone thinks first.",
      },
      {
        heading: "Wrong answers and the final check",
        text: "- Build on a wrong answer: **Interesting. Why do you think that?** / **Nearly. Who can add to Ravi's answer?**\n- At the end, check: **In one sentence, tell your partner how a plant makes food.**\nNot *Any doubts?*: few students will admit they have one in front of everyone.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- Reading the textbook aloud as the explanation\n- *Learn this by heart* → explain it, then check they can say it in their own words\n- *Any doubts?* → **Tell your partner…** / a real question\n- Answering your own question after one second\n- Only asking the students who always know",
      },
    ],
    sheet: {
      definitions: [
        { term: "open question", meaning: "A question with no one-word answer: *Why…? What would happen if…?*" },
        { term: "wait time", meaning: "A few seconds of silence after a question, before taking an answer." },
      ],
      points: ["From what they know, one idea at a time.", "An example from their own lives.", "Open questions, wait time, then a final check."],
      mistakes: ["Learn this by heart.", "Any doubts?", "Answering your own question."],
      tip: "Ask the question first, wait, then say the name.",
    },
    choose: [
      { name: "start", question: "Best way to begin a lesson on how plants make food?", right: ["You know we need food to live. Plants do too, but they can't go to a shop. Today we'll find out how they make their own.", "Yes: from what they know."], wrong: [["Write down the definition from page 52.", "Copying, not understanding."], ["Learn this by heart for the test.", "No understanding."], ["Today is a very important chapter.", "Says nothing."]] },
      { name: "open", question: "Which is an open question?", right: ["What would happen if there were no sunlight?", "Yes: it makes students think."], wrong: [["Is the leaf green?", "Yes/no."], ["Did you read it?", "Yes/no."], ["Understood?", "Yes/no, and checks nothing."]] },
      { name: "wrong", question: "Ravi gives a wrong answer. Best reply?", right: ["Interesting. Why do you think that?", "Yes: it keeps him thinking."], wrong: [["Wrong. Sit down.", "He'll stop answering."], ["No! Anyone else?", "Harsh."], ["Ha, ha, no.", "Never laugh."]] },
    ],
    talk: {
      task: "Explain to a **Class 6** group how plants make their own food (about a minute). Start from what they know, give an example from their lives, explain one key word, and finish with an open question.",
      seconds: [40, 90],
      cues: [
        { label: "From what they know", hint: "*You know that we need food… Plants…*" },
        { label: "One idea at a time", hint: "*Plants take in water through their roots, and air through their leaves…*" },
        { label: "A key word", hint: "*This is called photosynthesis: photo means light…*" },
        { label: "An example and a question", hint: "*Think of the plant at home… What would happen if…?*" },
      ],
      parts: [
        { label: "Starting from what they know", pattern: /\byou know\b|\bwe all\b|\byou've seen\b|\bthink of\b/i, missing: "Start from what they know: *You know that we need food…*" },
        { label: "The key word", pattern: /\bphotosynthesis\b/i, missing: "Explain the key word: photosynthesis." },
        { label: "An open question", pattern: /\b(?:what would happen|why do you think|what do you think|how do you think)\b/i, missing: "Finish with an open question: *What would happen if…?*" },
      ],
      checklist: ["I started from what they know.", "I used short sentences, one idea at a time.", "I explained the key word.", "I gave an example from their lives.", "I ended with an open question."],
      model: [
        "You know that we need food to live. Plants need food too, but they can't go to a shop, so they make their own.",
        "They take in water through their roots and air through their leaves. Then they use sunlight to turn the water and air into food, and they give out oxygen, which we breathe.",
        "This is called photosynthesis. Photo means light, so it means making something with light.",
        "Think of the plant on your windowsill at home. What would happen if you put it in a dark cupboard for a week?",
      ],
    },
    teach: {
      prompt: "Teach it: how do you explain a new topic so students really understand?",
      model: "Start from what the students already know, then give one idea at a time in short sentences. Write the key words on the board and explain each one. Use an example from their own lives. Ask open questions like Why do you think…? or What would happen if…?, wait a few seconds before taking an answer, and say a name after the question so everyone thinks. Build on wrong answers kindly, and check at the end by asking students to explain it in their own words, not Any doubts?",
    },
    exam: {
      sort: { question: "Good teaching move or not?", columns: ["good", "not good"], rows: [["waiting five seconds after a question", 0], ["answering your own question at once", 1], ["Why do you think that?", 0], ["Learn this by heart.", 1]], why: "Thinking first." },
      tap: { question: "Tap the yes/no question.", text: "Look at the leaf. [Is it green?] Why do you think it's green?", why: "Yes/no: try an open question." },
      fix: { question: "Make it an open question and type it: *Is sunlight important?* (start *What would happen if*)", answers: ["What would happen if there were no sunlight?", "What would happen if there was no sunlight?", "What would happen if a plant had no sunlight?"], why: "Open." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "explaining-topics.p-start",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Start explaining a new topic from:",
      "options": [
        {
          "text": "what students already know",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "the test date",
          "feedback": "No."
        },
        {
          "text": "the hardest part",
          "feedback": "Later."
        },
        {
          "text": "a definition to copy",
          "feedback": "Copying, not learning."
        }
      ]
    },
    {
      "id": "explaining-topics.p-open",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is an open question?",
      "options": [
        {
          "text": "Why do you think the leaves are green?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Is the leaf green?",
          "feedback": "Yes/no."
        },
        {
          "text": "Understood?",
          "feedback": "Yes/no."
        },
        {
          "text": "Did you read it?",
          "feedback": "Yes/no."
        }
      ]
    },
    {
      "id": "explaining-topics.p-wait",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*Wait time* means:",
      "options": [
        {
          "text": "waiting for the bell",
          "feedback": "No."
        },
        {
          "text": "a break",
          "feedback": "No."
        },
        {
          "text": "waiting a few seconds before taking an answer",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "waiting for the principal",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "explaining-topics.p-name",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "When should you say a student's name?",
      "options": [
        {
          "text": "never",
          "feedback": "Use names."
        },
        {
          "text": "only for the best students",
          "feedback": "Ask everyone."
        },
        {
          "text": "after the question, so everyone thinks first",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "before the question",
          "feedback": "Others stop thinking."
        }
      ]
    },
    {
      "id": "explaining-topics.p-wrong",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A student gives a wrong answer. Best reply?",
      "options": [
        {
          "text": "Interesting. Why do you think that?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "No! Anyone else?",
          "feedback": "Harsh."
        },
        {
          "text": "Ha, ha.",
          "feedback": "Never."
        },
        {
          "text": "Wrong. Sit down.",
          "feedback": "Harsh."
        }
      ]
    },
    {
      "id": "explaining-topics.p-end",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Best final check?",
      "options": [
        {
          "text": "Any doubts?",
          "feedback": "Few will say."
        },
        {
          "text": "In one sentence, tell your partner how a plant makes food.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Learn it by heart.",
          "feedback": "No understanding."
        },
        {
          "text": "Okay, done.",
          "feedback": "No check."
        }
      ]
    },
    {
      "id": "explaining-topics.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the yes/no question.",
      "text": "[Is it green?] Why is it green?",
      "explanation": "Yes/no.",
      "form": "tap"
    },
    {
      "id": "explaining-topics.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the link to what they know.",
      "text": "[You know we need food to live.] Plants do too.",
      "explanation": "Link.",
      "form": "tap"
    },
    {
      "id": "explaining-topics.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the open question.",
      "text": "Look at the plant. [What would happen if there were no sunlight?]",
      "explanation": "Open.",
      "form": "tap"
    },
    {
      "id": "explaining-topics.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the example from their lives.",
      "text": "[Think of the plant on your windowsill at home.]",
      "explanation": "Example.",
      "form": "tap"
    },
    {
      "id": "explaining-topics.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the weak final check.",
      "text": "That's photosynthesis. [Any doubts?]",
      "explanation": "*Tell your partner…*",
      "form": "tap"
    },
    {
      "id": "explaining-topics.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the kind reply to a wrong answer.",
      "text": "Ravi: The sun. Teacher: [Nearly. Who can add to Ravi's answer?]",
      "explanation": "Building on it.",
      "form": "tap"
    },
    {
      "id": "explaining-topics.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Open or yes/no?",
      "columns": [
        "open",
        "yes/no"
      ],
      "rows": [
        {
          "label": "Why do you think that?",
          "answer": [
            0
          ]
        },
        {
          "label": "Is it green?",
          "answer": [
            1
          ]
        },
        {
          "label": "What would happen if…?",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Questions.",
      "form": "table"
    },
    {
      "id": "explaining-topics.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Good teaching move or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "waiting five seconds",
          "answer": [
            0
          ]
        },
        {
          "label": "answering your own question at once",
          "answer": [
            1
          ]
        },
        {
          "label": "explaining key words",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Moves.",
      "form": "table"
    },
    {
      "id": "explaining-topics.p-sort-d",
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
          "label": "an example from students' lives",
          "answer": [
            0
          ]
        },
        {
          "label": "reading the textbook aloud as the lesson",
          "answer": [
            1
          ]
        },
        {
          "label": "asking the quiet students too",
          "answer": [
            0
          ]
        },
        {
          "label": "Learn this by heart.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "explaining-topics.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the missing word: a few seconds of silence after a question. *___ time*",
      "fields": [
        {
          "answers": [
            "wait"
          ],
          "format": "text"
        }
      ],
      "explanation": "*wait time*.",
      "form": "fix"
    },
    {
      "id": "explaining-topics.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Why do you think that?"
      ],
      "explanation": "Open.",
      "form": "fix"
    },
    {
      "id": "explaining-topics.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it open and type it: *Is sunlight important?* (start *What would happen if*)",
      "fields": [
        {
          "answers": [
            "What would happen if there were no sunlight?",
            "What would happen if there was no sunlight?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Open.",
      "form": "fix"
    },
    {
      "id": "explaining-topics.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Reply kindly and type it: *Wrong. Sit down.* (start *Interesting*)",
      "fields": [
        {
          "answers": [
            "Interesting. Why do you think that?",
            "Interesting, why do you think that?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Kind.",
      "form": "fix"
    },
    {
      "id": "explaining-topics.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Tell your partner how a plant makes food."
      ],
      "explanation": "Check.",
      "form": "fix"
    },
    {
      "id": "explaining-topics.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make a real final check and type it: *Any doubts?* (start *Tell your partner*)",
      "fields": [
        {
          "answers": [
            "Tell your partner how a plant makes food.",
            "Tell your partner in one sentence how a plant makes food.",
            "Tell your partner what photosynthesis means."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Real check.",
      "form": "fix"
    },
    {
      "id": "explaining-topics.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How should you start explaining a new topic? [2]",
      "modelAnswer": "Link it to something students already know.\nThen give one idea at a time in short sentences.",
      "form": "short"
    },
    {
      "id": "explaining-topics.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why use wait time after a question? [2]",
      "modelAnswer": "More students have time to think of an answer.\nMore hands go up, not just the quickest ones.",
      "form": "short"
    },
    {
      "id": "explaining-topics.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three ways to ask better questions in class. [3]",
      "modelAnswer": "Ask open questions like Why do you think…?\nWait a few seconds, then say a name.\nBuild on wrong answers kindly.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

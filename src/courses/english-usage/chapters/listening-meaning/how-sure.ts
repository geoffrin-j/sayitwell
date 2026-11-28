import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 12 (Listening). Hearing how sure or how polite a speaker is, from their words.

export const howSure: Topic = {
  id: "how-sure",
  ...usageLesson("how-sure", {
    title: "How sure, how polite? Hearing between the words",
    summary: "Understanding not just what people say but how sure and how willing they are, from the words they choose: certain (definitely, I'm sure), unsure (I think, probably, might, I'm not sure), a polite no (I'd love to, but…, I'm afraid…, That might be difficult), a real yes (Sure, no problem) versus a reluctant one (I suppose so, If I have to); with two colleagues talking about a deadline, two voices.",
    workshop: "Play the conversation. Listen for how sure and how willing each person is.",
    notes: [
      {
        heading: "How sure?",
        text: "- **Sure:** definitely, certainly, I'm sure, of course, it will\n- **Not sure:** I think, probably, maybe, might, could, I'm not sure, as far as I know\nThe same fact sounds very different: *It'll be ready Friday.* (sure) / *It might be ready by Friday.* (not sure)",
      },
      {
        heading: "Polite no and reluctant yes",
        text: "People often say no without saying *no* (see Unit 22):\n- **I'm afraid…**, **I'd love to, but…**, **That might be difficult**, **Let me see** = probably no\nAnd some yeses aren't happy ones:\n- **Sure, no problem!** = a real yes\n- **I suppose so** / **If I have to** / **I'll try** = a reluctant or unsure yes",
      },
      {
        heading: "Listen to the words, not just the voice",
        tone: "tip",
        text: "The voices here are computer voices, so they sound calm whatever they say. That makes this good practice: in real life tone helps, but on calls, in noisy places and in writing, the **words** carry how sure and how willing someone is.",
      },
    ],
    sheet: {
      definitions: [
        { term: "might / probably", meaning: "Not sure." },
        { term: "I'm afraid… / That might be difficult", meaning: "Probably no, said politely." },
        { term: "I suppose so", meaning: "A reluctant yes." },
      ],
      points: ["Listen for definitely vs might.", "A polite no often avoids the word no.", "Sure, no problem! is a real yes."],
      mistakes: ["hearing That might be difficult as yes", "hearing I'll try as a promise", "missing might"],
      tip: "After a reply, ask yourself: how sure? how willing?",
    },
    listen: {
      title: "Two colleagues and a deadline",
      intro: "Meera asks Joseph about a report. Listen to how sure and how willing he is.",
      rate: 0.93,
      lines: [
        "Meera: Joseph, will the sales report be ready by Thursday?",
        "Joseph: I think so, but it might be Friday. I'm still waiting for the figures from Kochi.",
        "Meera: The client definitely needs it on Friday morning.",
        "Joseph: OK. I'll try to finish it on Thursday night.",
        "Meera: Could you also add the charts from last year?",
        "Joseph: That might be difficult. The old files are on the other system.",
        "Meera: I see. Then just this year's charts.",
        "Joseph: Sure, no problem.",
      ],
    },
    choose: [
      { name: "thursday", question: "How sure is Joseph that the report will be ready by Thursday?", right: ["not sure: it might be Friday", "Yes: *I think so, but it might be…*"], wrong: [["completely sure", "He says *might*."], ["sure it won't be ready", "He thinks it might."], ["he didn't answer", "He did."]] },
      { name: "charts", question: "Does Joseph agree to add last year's charts?", right: ["No, politely: *That might be difficult.*", "Yes: a polite no."], wrong: [["Yes, happily.", "*That might be difficult* = probably no."], ["Yes, but slowly.", "No."], ["He didn't hear.", "He answered."]] },
      { name: "real", question: "Which reply is a real, happy yes?", right: ["Sure, no problem.", "Yes."], wrong: [["I'll try to finish it.", "Unsure."], ["I think so, but…", "Unsure."], ["That might be difficult.", "A polite no."]] },
    ],
    teach: {
      prompt: "Teach it: how can you tell how sure or willing someone is?",
      model: "Listen to the words they choose. Definitely, certainly and I'm sure mean they're sure; I think, probably, maybe and might mean they're not. A polite no often avoids the word no: I'm afraid, I'd love to, but, That might be difficult, or Let me see. A real yes sounds like Sure, no problem, while I suppose so, If I have to and I'll try are reluctant or unsure. On calls and in noisy places, the words carry this more than the tone.",
    },
    exam: {
      sort: { question: "Sure or not sure?", columns: ["sure", "not sure"], rows: [["It'll definitely arrive today.", 0], ["It might arrive today.", 1], ["I'm sure it's on the desk.", 0], ["Probably by noon.", 1]], why: "Certainty words." },
      tap: { question: "Tap the words that mean probably no.", text: "Can you cover my shift? — [That might be difficult], I'm afraid.", why: "A polite no." },
      fix: { question: "From the conversation: which city are the figures coming from? Type it.", answers: ["Kochi"], why: "*the figures from Kochi*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "how-sure.p-sure1",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Listen. How sure is the speaker?",
      "options": [
        {
          "text": "not sure",
          "feedback": "She says definitely."
        },
        {
          "text": "not at all",
          "feedback": "No."
        },
        {
          "text": "she doesn't say",
          "feedback": "She does."
        },
        {
          "text": "very sure",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "say": "The parcel will definitely arrive tomorrow."
    },
    {
      "id": "how-sure.p-sure2",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Listen. How sure is the speaker?",
      "options": [
        {
          "text": "very sure",
          "feedback": "He says might."
        },
        {
          "text": "he refuses",
          "feedback": "No."
        },
        {
          "text": "not sure",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "certain",
          "feedback": "No."
        }
      ],
      "say": "It might be ready by Friday, but I'm not sure."
    },
    {
      "id": "how-sure.p-no",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Listen. What does she really mean?",
      "options": [
        {
          "text": "she didn't hear",
          "feedback": "No."
        },
        {
          "text": "definitely yes",
          "feedback": "No."
        },
        {
          "text": "a happy yes",
          "feedback": "No."
        },
        {
          "text": "probably no",
          "correct": true,
          "feedback": "Yes: a polite no."
        }
      ],
      "say": "Hmm, that might be difficult this week, I'm afraid."
    },
    {
      "id": "how-sure.p-yes",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Listen. What does he really mean?",
      "options": [
        {
          "text": "a reluctant yes",
          "feedback": "No."
        },
        {
          "text": "a real, happy yes",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a polite no",
          "feedback": "No."
        },
        {
          "text": "not sure",
          "feedback": "No."
        }
      ],
      "say": "Sure, no problem! I'll do it right now."
    },
    {
      "id": "how-sure.p-reluctant",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*I suppose so.* means:",
      "options": [
        {
          "text": "I don't know",
          "feedback": "No."
        },
        {
          "text": "a happy yes",
          "feedback": "No."
        },
        {
          "text": "definitely no",
          "feedback": "No."
        },
        {
          "text": "a reluctant yes",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "how-sure.p-try",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Your colleague says *I'll try* about a deadline. Should you plan as if it's certain?",
      "options": [
        {
          "text": "It means no.",
          "feedback": "Not quite: unsure."
        },
        {
          "text": "Yes, it means definitely.",
          "feedback": "No."
        },
        {
          "text": "Yes, it's a promise.",
          "feedback": "*I'll try* is unsure."
        },
        {
          "text": "No: it's unsure; check again.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "how-sure.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that shows certainty.",
      "text": "It will [definitely] rain today.",
      "explanation": "*definitely*.",
      "form": "tap"
    },
    {
      "id": "how-sure.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that shows doubt.",
      "text": "The train [might] be late.",
      "explanation": "*might*.",
      "form": "tap"
    },
    {
      "id": "how-sure.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the polite no.",
      "text": "Can you lend me ₹5,000? — [I'm afraid I can't right now.]",
      "explanation": "A polite no.",
      "form": "tap"
    },
    {
      "id": "how-sure.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the reluctant yes.",
      "text": "Can you work on Sunday? — [I suppose so.]",
      "explanation": "Reluctant.",
      "form": "tap"
    },
    {
      "id": "how-sure.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the words that mean probably no.",
      "text": "Could we finish by noon? — [That might be difficult.]",
      "explanation": "A polite no.",
      "form": "tap"
    },
    {
      "id": "how-sure.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the unsure promise.",
      "text": "Will you send it today? — [I'll try.]",
      "explanation": "Unsure.",
      "form": "tap"
    },
    {
      "id": "how-sure.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Sure or not sure?",
      "columns": [
        "sure",
        "not sure"
      ],
      "rows": [
        {
          "label": "definitely",
          "answer": [
            0
          ]
        },
        {
          "label": "maybe",
          "answer": [
            1
          ]
        },
        {
          "label": "certainly",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Certainty words.",
      "form": "table"
    },
    {
      "id": "how-sure.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Real yes, reluctant yes or polite no?",
      "columns": [
        "real yes",
        "reluctant yes",
        "polite no"
      ],
      "rows": [
        {
          "label": "Sure, no problem!",
          "answer": [
            0
          ]
        },
        {
          "label": "If I have to.",
          "answer": [
            1
          ]
        },
        {
          "label": "I'm afraid I can't.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Hear between the words.",
      "form": "table"
    },
    {
      "id": "how-sure.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Real yes, reluctant yes or polite no?",
      "columns": [
        "real yes",
        "reluctant yes",
        "polite no"
      ],
      "rows": [
        {
          "label": "Of course!",
          "answer": [
            0
          ]
        },
        {
          "label": "I suppose so.",
          "answer": [
            1
          ]
        },
        {
          "label": "That might be difficult.",
          "answer": [
            2
          ]
        },
        {
          "label": "Let me see…",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Hear between the words.",
      "form": "table"
    },
    {
      "id": "how-sure.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type a word that shows the speaker is sure: It will ___ arrive today.",
      "fields": [
        {
          "answers": [
            "definitely",
            "certainly",
            "surely"
          ],
          "format": "text"
        }
      ],
      "explanation": "*definitely*.",
      "form": "fix"
    },
    {
      "id": "how-sure.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type a word that shows the speaker is unsure: It ___ be late.",
      "fields": [
        {
          "answers": [
            "might",
            "may",
            "could"
          ],
          "format": "text"
        }
      ],
      "explanation": "*might*.",
      "form": "fix"
    },
    {
      "id": "how-sure.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the reluctant yes: I ___ so.",
      "fields": [
        {
          "answers": [
            "suppose",
            "guess"
          ],
          "format": "text"
        }
      ],
      "explanation": "*I suppose so*.",
      "form": "fix"
    },
    {
      "id": "how-sure.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the start of a polite no: I'm ___ I can't.",
      "fields": [
        {
          "answers": [
            "afraid",
            "sorry"
          ],
          "format": "text"
        }
      ],
      "explanation": "*I'm afraid*.",
      "form": "fix"
    },
    {
      "id": "how-sure.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type what *That might be difficult* usually means: probably ___.",
      "fields": [
        {
          "answers": [
            "no",
            "not"
          ],
          "format": "text"
        }
      ],
      "explanation": "Probably no.",
      "form": "fix"
    },
    {
      "id": "how-sure.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type a real, happy yes (two words): Sure, no ___!",
      "fields": [
        {
          "answers": [
            "problem"
          ],
          "format": "text"
        }
      ],
      "explanation": "*no problem*.",
      "form": "fix"
    },
    {
      "id": "how-sure.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two words that show someone is sure and two that show they're not. [2]",
      "modelAnswer": "Sure: definitely, certainly.\nNot sure: might, probably (or maybe, I think).",
      "form": "short"
    },
    {
      "id": "how-sure.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How can someone say no without saying *no*? Give an example. [2]",
      "modelAnswer": "They use polite phrases that soften the refusal.\nFor example: That might be difficult, or I'm afraid I can't.",
      "form": "short"
    },
    {
      "id": "how-sure.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why do the words matter more than the voice on calls and in noisy places? [3]",
      "modelAnswer": "Tone can be hard to hear on a call or in noise.\nThe words still show how sure and willing someone is.\nFor example, might, I'll try and I suppose so all signal doubt.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

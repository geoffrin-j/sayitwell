import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 25 (Giving a talk). Answering questions after a talk.

export const answeringQuestions: Topic = {
  id: "answering-questions",
  ...usageLesson("answering-questions", {
    title: "Answering questions",
    summary: "Handling questions after a talk calmly: asking for a repeat (Sorry, could you say that again?); checking you've understood (So you're asking whether…?); buying a moment to think (That's a good question. Let me think about that.); answering short, then giving a reason or example; saying you don't know honestly (I'm not sure, but I'll find out and let you know.); checking the answer worked (Does that answer your question?); asking good questions yourself when you're in the audience; and answering a question read aloud by the browser, with the speaking coach.",
    workshop: "Learn the phrases, then answer a question from the audience aloud.",
    notes: [
      {
        heading: "A shape for every answer",
        text: "1. **Check** (if needed): *So you're asking whether the metro is cheaper over a month?*\n2. **Answer first, short:** *Yes, it is, for most people.*\n3. **Reason or example:** *Because the monthly pass is ₹1,200, whereas bus fares come to about ₹1,400.*\n4. **Check back:** *Does that answer your question?*",
      },
      {
        heading: "When you didn't hear or understand",
        text: "- *Sorry, could you say that again?* / *Sorry, I didn't catch the last part.*\n- *Could you say a little more about what you mean by…?*\n- *Just to check: are you asking about the cost or the time?*\nAsking is normal and polite; guessing and answering the wrong question is worse.",
      },
      {
        heading: "Buying time and not knowing",
        text: "- **Time to think:** *That's a good question. Let me think for a second.* (then pause; silence is fine)\n- **Not sure:** *I'm not sure, but I'll find out and let you know.* / *I don't have that figure with me, but I can email it to you.*\n- **Outside your topic:** *That's a bit beyond what I looked at, but it's an interesting point.*\nNever invent an answer. *I don't know* said calmly sounds more professional than a guess.",
      },
      {
        heading: "In the audience",
        tone: "tip",
        text: "Good questions are short and polite: *Thank you for the talk. I have a question about the cost. Is the monthly pass available for students?* One question at a time; don't give a second speech.",
      },
    ],
    sheet: {
      definitions: [
        { term: "So you're asking whether…?", meaning: "Checking the question." },
        { term: "That's a good question. Let me think…", meaning: "Buying a moment." },
        { term: "I'm not sure, but I'll find out.", meaning: "Not knowing, honestly." },
      ],
      points: ["Check, answer short, reason or example, check back.", "Ask for a repeat rather than guess.", "Never invent an answer."],
      mistakes: ["answering a question you didn't understand", "inventing a figure", "a long speech instead of an answer"],
      tip: "Answer in one sentence first; then add the reason.",
    },
    choose: [
      { name: "repeat", question: "You didn't hear the question. What do you say?", right: ["Sorry, could you say that again?", "Yes."], wrong: [["What?", "Too abrupt."], ["Come again, what you said?", "Not natural."], ["I'll just answer something.", "Don't guess."]] },
      { name: "dontknow", question: "You don't know the answer. Best reply?", right: ["I'm not sure, but I'll find out and let you know.", "Yes: honest and helpful."], wrong: [["Make up a number that sounds right.", "Never invent."], ["That's a stupid question.", "Rude."], ["Ignore it and take the next question.", "Rude."]] },
      { name: "short", question: "What should come first in your answer?", right: ["the short answer", "Yes: then the reason."], wrong: [["a long history of the topic", "Answer first."], ["an apology", "No."], ["a new talk", "Keep it short."]] },
    ],
    speak: {
      prompt: "Listen and say each line. These are the most useful question-time phrases.",
      lines: ["Sorry, could you say that again?", "So you're asking whether the pass is cheaper?", "That's a good question. Let me think for a second.", "I'm not sure, but I'll find out and let you know.", "Does that answer your question?"],
    },
    talk: {
      task: "Play the question from the audience, then **answer it aloud** (20–45 seconds). Check the question, answer short, give a reason or example, and check back. Your talk was about saving water at home.",
      ask: ["Rahul: Thanks for the talk. You said aerators save water. But aren't they expensive for ordinary families?"],
      seconds: [20, 45],
      cues: [
        { label: "Check", hint: "*So you're asking whether…?*" },
        { label: "Answer", hint: "*Not really…* (one sentence)" },
        { label: "Reason", hint: "about ₹150 each; save more than that on the bill" },
        { label: "Check back", hint: "*Does that answer your question?*" },
      ],
      parts: [
        { label: "Check", pattern: /\b(?:so you're asking|so you are asking|you mean|if I understand|just to check)\b/i, missing: "Try checking the question first: *So you're asking whether…?*" },
        { label: "Reason", pattern: /\b(?:because|since|for example|for instance|so)\b/i, missing: "Add a reason or example: *because they cost about ₹150…*" },
        { label: "Check back", pattern: /\b(?:does that answer|is that clear|does that help|I hope that answers)\b/i, missing: "Check back at the end: *Does that answer your question?*" },
      ],
      checklist: ["I checked the question.", "I gave a short answer first.", "I gave a reason or example.", "I didn't invent figures I don't know.", "I checked back."],
      model: ["So you're asking whether aerators are too expensive for ordinary families?", "Not really. A basic aerator costs about a hundred and fifty rupees, and you just screw it onto the tap.", "Because it cuts the flow without you noticing, most families save more than that on their water bill within a few months.", "Does that answer your question?"],
    },
    teach: {
      prompt: "Teach it: how do you answer questions after a talk?",
      model: "If you didn't hear or understand, ask: Sorry, could you say that again, or check with So you're asking whether. Then give a short answer first, add a reason or an example, and check back with Does that answer your question. If you need time, say That's a good question, let me think, and pause. If you don't know, say I'm not sure, but I'll find out and let you know; never invent an answer.",
    },
    exam: {
      sort: { question: "What does the phrase do?", columns: ["asks for a repeat", "buys time", "admits not knowing"], rows: [["Sorry, I didn't catch that.", 0], ["Let me think for a second.", 1], ["I don't have that figure with me.", 2], ["Could you say that again?", 0]], why: "Question-time phrases." },
      tap: { question: "Tap the check-back phrase.", text: "Yes, the pass covers weekends too. [Does that answer your question?]", why: "Checking back." },
      fix: { question: "Make it polite and type it: *What? Repeat.*", answers: ["Sorry, could you say that again?", "Sorry, could you repeat that?", "Sorry, could you repeat the question?", "Sorry, I didn't catch that. Could you say it again?", "Could you say that again, please?", "Could you repeat that, please?"], why: "*Sorry, could you say that again?*", format: "sentence" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "answering-questions.p-shape",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What's a good shape for an answer?",
      "options": [
        {
          "text": "check, short answer, reason or example, check back",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "apologise, then guess",
          "feedback": "Don't guess."
        },
        {
          "text": "answer a different question",
          "feedback": "Check first."
        },
        {
          "text": "a second talk",
          "feedback": "Keep it short."
        }
      ]
    },
    {
      "id": "answering-questions.p-check",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which line checks you understood?",
      "options": [
        {
          "text": "So you're asking whether the course is free?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Yes, yes.",
          "feedback": "Unclear."
        },
        {
          "text": "Why are you asking?",
          "feedback": "Defensive."
        },
        {
          "text": "Good question, next.",
          "feedback": "Rude."
        }
      ]
    },
    {
      "id": "answering-questions.p-time",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "You need a moment to think. What do you say?",
      "options": [
        {
          "text": "Wait, wait, wait.",
          "feedback": "Abrupt."
        },
        {
          "text": "Silence for a minute without a word.",
          "feedback": "Say something first."
        },
        {
          "text": "That's a good question. Let me think for a second.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I don't want to answer.",
          "feedback": "Rude."
        }
      ]
    },
    {
      "id": "answering-questions.p-invent",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "You don't know the exact figure. What should you do?",
      "options": [
        {
          "text": "Change the subject.",
          "feedback": "Rude."
        },
        {
          "text": "Say you don't have it and offer to send it.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Make up a likely figure.",
          "feedback": "Never invent."
        },
        {
          "text": "Say it's secret.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "answering-questions.p-outside",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The question is outside your topic. Best reply?",
      "options": [
        {
          "text": "That's not my problem.",
          "feedback": "Rude."
        },
        {
          "text": "Wrong question.",
          "feedback": "Rude."
        },
        {
          "text": "Pretend to know.",
          "feedback": "Be honest."
        },
        {
          "text": "That's a bit beyond what I looked at, but it's an interesting point.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "answering-questions.p-ask",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "You're in the audience. Which is a good question?",
      "options": [
        {
          "text": "Three questions at once",
          "feedback": "One at a time."
        },
        {
          "text": "Thank you. Is the monthly pass available for students?",
          "correct": true,
          "feedback": "Yes: short and polite."
        },
        {
          "text": "A five-minute speech with no question",
          "feedback": "Ask one question."
        },
        {
          "text": "Why is your talk so bad?",
          "feedback": "Rude."
        }
      ]
    },
    {
      "id": "answering-questions.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the request for a repeat.",
      "text": "[Sorry, could you say that again?] The fan was very loud.",
      "explanation": "Asking for a repeat.",
      "form": "tap"
    },
    {
      "id": "answering-questions.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the check-back.",
      "text": "Yes, it's free on Sundays. [Does that answer your question?]",
      "explanation": "Checking back.",
      "form": "tap"
    },
    {
      "id": "answering-questions.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the phrase that buys time.",
      "text": "[That's a good question. Let me think for a second.] Yes, I think it would work.",
      "explanation": "Buying time.",
      "form": "tap"
    },
    {
      "id": "answering-questions.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the honest answer.",
      "text": "How many schools joined? [I don't have that figure with me, but I can email it to you.]",
      "explanation": "Honest.",
      "form": "tap"
    },
    {
      "id": "answering-questions.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the rude reply.",
      "text": "Q: Is it safe for children? A: [Obviously, I already said that.]",
      "explanation": "*Yes, it is. As I mentioned, …*",
      "form": "tap"
    },
    {
      "id": "answering-questions.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the check.",
      "text": "[Just to check: are you asking about the cost or the time?] The cost. OK, it's ₹40.",
      "explanation": "Checking.",
      "form": "tap"
    },
    {
      "id": "answering-questions.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "What does it do?",
      "columns": [
        "asks for a repeat",
        "checks back"
      ],
      "rows": [
        {
          "label": "Sorry, I didn't catch that.",
          "answer": [
            0
          ]
        },
        {
          "label": "Does that answer your question?",
          "answer": [
            1
          ]
        },
        {
          "label": "Could you say that again?",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Question time.",
      "form": "table"
    },
    {
      "id": "answering-questions.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "What does it do?",
      "columns": [
        "checks",
        "buys time",
        "admits not knowing"
      ],
      "rows": [
        {
          "label": "So you're asking whether…?",
          "answer": [
            0
          ]
        },
        {
          "label": "Let me think for a second.",
          "answer": [
            1
          ]
        },
        {
          "label": "I'm not sure, but I'll find out.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Question-time phrases.",
      "form": "table"
    },
    {
      "id": "answering-questions.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good reply or poor reply?",
      "columns": [
        "good",
        "poor"
      ],
      "rows": [
        {
          "label": "I'm not sure, but I'll find out.",
          "answer": [
            0
          ]
        },
        {
          "label": "A made-up number",
          "answer": [
            1
          ]
        },
        {
          "label": "Yes, because the pass is cheaper.",
          "answer": [
            0
          ]
        },
        {
          "label": "Wrong question, next.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Honest and helpful.",
      "form": "table"
    },
    {
      "id": "answering-questions.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Complete and type it: *Sorry, could you say that ___?*",
      "fields": [
        {
          "answers": [
            "Sorry, could you say that again?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*again*.",
      "form": "fix"
    },
    {
      "id": "answering-questions.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Does that answer your question?"
      ],
      "explanation": "Checking back.",
      "form": "fix"
    },
    {
      "id": "answering-questions.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it honest and polite and type it: *I don't know. Next question.* (start with *I'm not sure, but*)",
      "fields": [
        {
          "answers": [
            "I'm not sure, but I'll find out and let you know.",
            "I'm not sure, but I'll find out.",
            "I'm not sure, but I can find out for you.",
            "I'm not sure, but I'll check and get back to you."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Offer to find out.",
      "form": "fix"
    },
    {
      "id": "answering-questions.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Check the question and type it (start with *So you're asking whether*): the questioner wants to know if the course is free.",
      "fields": [
        {
          "answers": [
            "So you're asking whether the course is free?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Checking.",
      "form": "fix"
    },
    {
      "id": "answering-questions.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "That's a good question. Let me think."
      ],
      "explanation": "Buying time.",
      "form": "fix"
    },
    {
      "id": "answering-questions.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Write a short, polite audience question and type it: you want to know if the bus runs on Sundays (start with *Thank you for the talk.*).",
      "fields": [
        {
          "answers": [
            "Thank you for the talk. Does the bus run on Sundays?",
            "Thank you for the talk. Does the bus also run on Sundays?",
            "Thank you for the talk. I have a question: does the bus run on Sundays?",
            "Thank you for the talk. Is there a bus on Sundays?",
            "Thank you for the talk. Does the bus run on Sunday?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Short and polite.",
      "form": "fix"
    },
    {
      "id": "answering-questions.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What should you do if you didn't hear a question? [2]",
      "modelAnswer": "Ask politely: Sorry, could you say that again?\nDon't guess and answer the wrong question.",
      "form": "short"
    },
    {
      "id": "answering-questions.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What's a good shape for answering a question? [2]",
      "modelAnswer": "Check the question, then give a short answer first.\nAdd a reason or example, then check back.",
      "form": "short"
    },
    {
      "id": "answering-questions.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why is I don't know better than inventing an answer? What should you add? [3]",
      "modelAnswer": "An invented answer can be wrong and lose people's trust.\nSaying it calmly sounds honest and professional.\nAdd that you'll find out and let them know.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

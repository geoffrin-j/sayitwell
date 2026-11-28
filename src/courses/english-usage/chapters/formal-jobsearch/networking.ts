import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 39 (Formal: studying and finding work). Networking and asking for leads.

export const networking: Topic = {
  id: "networking",
  ...usageLesson("networking", {
    title: "Networking: asking for leads and advice",
    summary: "Using people you know, and people they know, to find work, without feeling like you're begging: a short introduction of what you do and what you're looking for (I'm a staff nurse with three years' experience, looking for a job in a hospital in Bengaluru), asking for advice rather than a job (Could I ask your advice about…?), asking for a name (Is there anyone you think I should talk to?), a message to someone you've been introduced to, thanking people and keeping them updated, and slips like Please arrange a job for me, Any vacancy?, sending your CV to strangers with no message, and forgetting to say thank you.",
    workshop: "Choose good networking lines, then introduce yourself and ask for advice with the coach.",
    notes: [
      {
        heading: "Your two-sentence introduction",
        text: "Have it ready for any conversation:\n- **I'm a staff nurse with three years' experience in a cardiac ward. I'm looking for a hospital job in Bengaluru, ideally in critical care.**\nWho you are, what you've done, what you're looking for.",
      },
      {
        heading: "Ask for advice, not a job",
        text: "People are happy to give advice; asking for a job puts them on the spot:\n- **Could I ask your advice about moving into critical care?**\n- **What do you think hospitals in Bengaluru look for?**\n- **Is there anyone you think I should talk to?** (the most useful question)",
      },
      {
        heading: "A message after an introduction",
        text: "*Hello Ms Fernandes, Ravi Kumar suggested I get in touch. I'm a staff nurse with three years' experience in cardiac care, and I'm hoping to move to Bengaluru. Could I ask your advice for ten minutes, by phone or over coffee, at a time that suits you? Thank you, Anu Thomas*\nShort, polite, with the name of the person who introduced you.",
      },
      {
        heading: "Thank and update",
        text: "- **Thank you so much for your time. Your tip about the hospital's training programme was really helpful.**\n- Later: **Just to let you know, I got the job at St Mary's! Thank you again for the advice.**\nPeople remember those who come back to say thank you.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Please arrange a job for me* → **Could I ask your advice about…?**\n- *Any vacancy?* (to a stranger) → introduce yourself first\n- Sending a CV with no message\n- Talking only about yourself: ask about them too\n- Forgetting to thank and update",
      },
    ],
    sheet: {
      definitions: [
        { term: "networking", meaning: "Building contacts with people who can help your career, and helping them too." },
        { term: "lead", meaning: "Information that might lead to a job." },
      ],
      points: ["Two-sentence introduction ready.", "Ask for advice and names, not a job.", "Short message with the introducer's name; thank and update."],
      mistakes: ["Please arrange a job for me", "CV with no message", "no thank-you"],
      tip: "*Is there anyone you think I should talk to?*",
    },
    choose: [
      { name: "ask", question: "Best way to ask an experienced nurse for help?", right: ["Could I ask your advice about moving into critical care?", "Yes."], wrong: [["Please arrange a job for me.", "Puts them on the spot."], ["Any vacancy?", "Too blunt."], ["Give me your manager's number.", "Too direct."]] },
      { name: "name", question: "Most useful networking question?", right: ["Is there anyone you think I should talk to?", "Yes: it opens new doors."], wrong: [["How much do you earn?", "Too personal."], ["Can you do my interview for me?", "No."], ["Why didn't you call me?", "No."]] },
      { name: "message", question: "Best start to a message to someone you've been introduced to?", right: ["Hello Ms Fernandes, Ravi Kumar suggested I get in touch.", "Yes."], wrong: [["Hi, any job?", "No introduction."], ["(just the CV, no message)", "Add a message."], ["Respected Madam, kindly arrange a job.", "Old-fashioned and pushy."]] },
    ],
    talk: {
      task: "At a friend's wedding, you meet **Mr Fernandes**, who manages a hotel in **Kochi**. Introduce yourself in two sentences (invent your job), ask for his advice, and ask if there's anyone he thinks you should talk to.",
      seconds: [25, 60],
      ask: [
        "Mr Fernandes: Nice to meet you. So, what do you do?",
      ],
      cues: [
        { label: "Who you are", hint: "*I'm a… with… years' experience…*" },
        { label: "What you're looking for", hint: "*I'm looking for…*" },
        { label: "Ask for advice", hint: "*Could I ask your advice about…?*" },
        { label: "Ask for a name", hint: "*Is there anyone you think I should talk to?*" },
      ],
      parts: [
        { label: "What you're looking for", pattern: /\blooking for\b/i, missing: "Say what you're looking for." },
        { label: "Asking for advice", pattern: /\badvice\b/i, missing: "Ask for advice, not a job." },
        { label: "Asking for a name", pattern: /\banyone you think\b|\bsomeone I should\b|\bwho I should\b/i, missing: "Ask: *Is there anyone you think I should talk to?*" },
      ],
      checklist: ["A two-sentence introduction.", "What I'm looking for.", "I asked for advice, not a job.", "I asked for a name.", "Friendly, not pushy."],
      model: ["Nice to meet you too. I'm a front-office executive with two years' experience at a resort in Kumarakom.", "I'm looking for a role in a bigger hotel in Kochi, ideally in guest relations.", "Could I ask your advice? What do hotels in Kochi look for in guest-relations staff?", "And is there anyone you think I should talk to?"],
    },
    teach: {
      prompt: "Teach it: how do you network to find work?",
      model: "Have a two-sentence introduction ready: who you are, what you've done and what you're looking for. Ask people for advice rather than a job, and ask the most useful question: Is there anyone you think I should talk to? When someone introduces you, send a short polite message that mentions their name. Ask about the other person too, thank everyone who helps, and let them know when you find a job. Don't say Please arrange a job for me or send a CV with no message.",
    },
    exam: {
      sort: { question: "Good networking or not?", columns: ["good", "not good"], rows: [["Could I ask your advice about…?", 0], ["Please arrange a job for me.", 1], ["Is there anyone I should talk to?", 0], ["(a CV with no message)", 1]], why: "Advice and names, politely." },
      tap: { question: "Tap the pushy line.", text: "Hello, I'm Anu, a staff nurse. [Any vacancy in your hospital?]", why: "*Could I ask your advice about…?*" },
      fix: { question: "Type the word: information that might lead to a job.", answers: ["lead"], why: "*lead*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "networking.p-ask",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best way to ask an experienced person for help?",
      "options": [
        {
          "text": "Could I ask your advice about…?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Please arrange a job for me.",
          "feedback": "Puts them on the spot."
        },
        {
          "text": "Any vacancy?",
          "feedback": "Blunt."
        },
        {
          "text": "Give me a job.",
          "feedback": "Too direct."
        }
      ]
    },
    {
      "id": "networking.p-name",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Most useful networking question?",
      "options": [
        {
          "text": "Is there anyone you think I should talk to?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Why don't you hire me?",
          "feedback": "Pushy."
        },
        {
          "text": "Can you write my CV?",
          "feedback": "No."
        },
        {
          "text": "How much do you earn?",
          "feedback": "Too personal."
        }
      ]
    },
    {
      "id": "networking.p-intro",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A good two-sentence introduction includes:",
      "options": [
        {
          "text": "only your name",
          "feedback": "Not enough."
        },
        {
          "text": "who you are, what you've done and what you're looking for",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "your whole life story",
          "feedback": "Too long."
        },
        {
          "text": "your salary",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "networking.p-message",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A message after an introduction should mention:",
      "options": [
        {
          "text": "nothing about them",
          "feedback": "Mention them."
        },
        {
          "text": "the person who introduced you",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "your salary",
          "feedback": "No."
        },
        {
          "text": "your problems",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "networking.p-thank",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "After someone helps you, you should:",
      "options": [
        {
          "text": "thank them and update them later",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "ask for more at once",
          "feedback": "Thank first."
        },
        {
          "text": "say nothing",
          "feedback": "Thank them."
        },
        {
          "text": "forget them",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "networking.p-cv",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Sending a CV to a stranger with no message is:",
      "options": [
        {
          "text": "perfect",
          "feedback": "No."
        },
        {
          "text": "not a good idea: add a short, polite message",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "polite",
          "feedback": "Not without a message."
        },
        {
          "text": "required",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "networking.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the pushy line.",
      "text": "Hello, I'm Anu. [Any vacancy in your hospital?]",
      "explanation": "*Could I ask your advice…?*",
      "form": "tap"
    },
    {
      "id": "networking.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the request for advice.",
      "text": "[Could I ask your advice about moving into critical care?]",
      "explanation": "Advice.",
      "form": "tap"
    },
    {
      "id": "networking.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the introducer's name.",
      "text": "Hello Ms Fernandes, [Ravi Kumar suggested I get in touch].",
      "explanation": "Mention them.",
      "form": "tap"
    },
    {
      "id": "networking.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the most useful question.",
      "text": "Thanks! [Is there anyone you think I should talk to?]",
      "explanation": "Names.",
      "form": "tap"
    },
    {
      "id": "networking.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the update.",
      "text": "[Just to let you know, I got the job! Thank you again.]",
      "explanation": "Update.",
      "form": "tap"
    },
    {
      "id": "networking.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap what you're looking for.",
      "text": "I'm a staff nurse, and [I'm looking for a role in critical care].",
      "explanation": "What you want.",
      "form": "tap"
    },
    {
      "id": "networking.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Good networking or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "asking for advice",
          "answer": [
            0
          ]
        },
        {
          "label": "Please arrange a job.",
          "answer": [
            1
          ]
        },
        {
          "label": "thanking people",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "networking.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which part of your introduction?",
      "columns": [
        "who you are",
        "what you've done",
        "what you're looking for"
      ],
      "rows": [
        {
          "label": "I'm a staff nurse.",
          "answer": [
            0
          ]
        },
        {
          "label": "I've worked three years in cardiac care.",
          "answer": [
            1
          ]
        },
        {
          "label": "I'm looking for a job in Bengaluru.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Parts.",
      "form": "table"
    },
    {
      "id": "networking.p-sort-d",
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
          "label": "a short message mentioning the introducer",
          "answer": [
            0
          ]
        },
        {
          "label": "a CV with no message",
          "answer": [
            1
          ]
        },
        {
          "label": "asking about the other person too",
          "answer": [
            0
          ]
        },
        {
          "label": "talking only about yourself",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "networking.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word: information that might lead to a job.",
      "fields": [
        {
          "answers": [
            "lead"
          ],
          "format": "text"
        }
      ],
      "explanation": "*lead*.",
      "form": "fix"
    },
    {
      "id": "networking.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Could I ask your advice?"
      ],
      "explanation": "Advice.",
      "form": "fix"
    },
    {
      "id": "networking.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it advice-seeking and type it: *Please arrange a job for me.* (start *Could I ask*)",
      "fields": [
        {
          "answers": [
            "Could I ask your advice about finding a job?",
            "Could I ask your advice?",
            "Could I ask your advice about jobs in Bengaluru?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Advice.",
      "form": "fix"
    },
    {
      "id": "networking.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Ask for a name and type it: (start *Is there anyone*)",
      "fields": [
        {
          "answers": [
            "Is there anyone you think I should talk to?",
            "Is there anyone I should talk to?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Names.",
      "form": "fix"
    },
    {
      "id": "networking.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Is there anyone you think I should talk to?"
      ],
      "explanation": "Names.",
      "form": "fix"
    },
    {
      "id": "networking.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Mention the introducer and type it: (Ravi Kumar; start *Ravi Kumar suggested*)",
      "fields": [
        {
          "answers": [
            "Ravi Kumar suggested I get in touch.",
            "Ravi Kumar suggested that I get in touch.",
            "Ravi Kumar suggested I contact you."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Introducer.",
      "form": "fix"
    },
    {
      "id": "networking.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What should a two-sentence introduction include? [2]",
      "modelAnswer": "Who you are and what you've done.\nWhat you're looking for.",
      "form": "short"
    },
    {
      "id": "networking.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why ask for advice rather than a job? [2]",
      "modelAnswer": "People are happy to give advice.\nAsking for a job puts them on the spot.",
      "form": "short"
    },
    {
      "id": "networking.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "How do you follow up after someone helps you network? [3]",
      "modelAnswer": "Thank them soon, mentioning what helped.\nKeep them updated on your search.\nTell them when you get a job.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

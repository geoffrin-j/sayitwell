import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 27 (Casual: conversation skills). Follow-up questions and sharing back.

export const followUpQuestions: Topic = {
  id: "follow-up-questions",
  ...usageLesson("follow-up-questions", {
    title: "Tell me more: follow-up questions",
    summary: "What keeps a friendly conversation alive: the second question. Listening for a hook in what someone says and asking about it (How did you get into that? What was the best part? What happened next?), sharing a little of your own in return so it isn't an interview, the give-and-take rhythm of answer + detail + question, and slips like firing unrelated questions, turning every answer back to yourself, and yes/no questions that close the topic.",
    workshop: "Find the hooks, choose follow-ups that fit, then keep a short chat going.",
    notes: [
      {
        heading: "The second question matters most",
        text: "Anyone can ask *How are you?* or *What do you do?* The conversation lives or dies on the **next** question: one that shows you heard the answer.\n- *I work at a bakery.* → **Oh nice, what time do you have to start?**\n- *We went to Munnar.* → **How was it? Was it cold?**\nA follow-up says: *I'm interested in you*, not just *I'm being polite*.",
      },
      {
        heading: "Listen for the hook",
        text: "Most answers contain a **hook**: a detail you can pick up.\n- *I'm tired, I was up till two finishing a project.* Hooks: **tired**, **till two**, **project**.\n- Follow-ups: *What's the project? / Did you finish it? / Was it worth it?*\nThe best hooks are about **feelings**, **plans**, **firsts** and **problems**: *I've just started…*, *I'm thinking of…*, *I'm a bit worried about…*",
      },
      {
        heading: "Five follow-ups that work almost anywhere",
        text: "- **How did you get into that?** (a job, a hobby)\n- **What was the best part?** (a trip, an event)\n- **What happened next? / And then?** (a story)\n- **How's that going?** (something new: a course, a job, a baby)\n- **What made you choose…?** (a place, a course, a phone)",
      },
      {
        heading: "Share back: it's not an interview",
        text: "Question after question feels like a police interview. After two or three exchanges, **give a little of your own**, then hand it back.\n- *Oh, I went to Munnar last year too. We got completely lost looking for the tea museum. Where did you stay?*\nThe rhythm is **answer + a detail + a question**, from both sides, roughly half and half.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- **Jumping topics**: *I work at a bakery.* → *Do you like cricket?* (you didn't hear them)\n- **Taking every story**: *My bike broke down.* → *Mine broke down last year, it was terrible, I…* (bring it back to them)\n- **Closed questions only**: *Was it good?* → *Yes.* Try **What was it like?**\n- **Interviewing**: five questions and no sharing\n- *What is your good name?* → **What's your name?** / **Sorry, I didn't catch your name.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "follow-up question", meaning: "A question about what someone has just said." },
        { term: "hook", meaning: "A detail in an answer that you can ask about." },
        { term: "share back", meaning: "Give a little of your own experience, then hand the conversation back." },
      ],
      points: ["The second question shows you listened.", "Hooks: feelings, plans, firsts, problems.", "Answer + a detail + a question, from both sides."],
      mistakes: ["jumping to an unrelated topic", "turning every story back to yourself", "five questions and no sharing"],
      tip: "Ask about the most interesting word in their last sentence.",
    },
    choose: [
      { name: "hook", question: "Your neighbour says *I've just started learning to drive.* Best follow-up?", right: ["Oh, how's it going so far?", "Yes: it picks up *just started*."], wrong: [["Do you like movies?", "A new topic: they'll feel unheard."], ["I can drive already.", "About you, and it ends the topic."], ["Okay.", "Nothing to answer."]] },
      { name: "open", question: "A friend is back from a wedding in Thrissur. Which question gets the most back?", right: ["What was it like?", "Yes: an open question."], wrong: [["Was it good?", "Yes/no: likely just *Yes*."], ["Was it in Thrissur?", "They've just told you."], ["Did you go?", "They've just told you."]] },
      { name: "share", question: "You've asked three questions about your colleague's trip. What next?", right: ["share a short bit of your own, then ask another", "Yes: give and take."], wrong: [["ask three more questions", "It starts to feel like an interview."], ["tell a long story about your own trip", "Keep it short and hand it back."], ["say nothing and wait", "Keep it going."]] },
    ],
    fixes: [
      { name: "good-name", question: "Make it natural and type it: *What is your good name?*", answers: ["What's your name?", "What is your name?", "Sorry, what's your name?", "Sorry, what was your name?"], why: "*good name* is a translation." },
      { name: "how-get", question: "Correct it and type it: *How you got into photography?*", answers: ["How did you get into photography?"], why: "Past question: *How did you get…?*" },
    ],
    teach: {
      prompt: "Teach it: how do you keep a friendly conversation going?",
      model: "Listen for a hook in what the other person says, like a feeling, a plan, something new or a problem, and ask a follow-up about it: How's that going? What was the best part? What happened next? Use open questions, not yes/no ones. After two or three questions, share a little of your own and hand it back, so it's a conversation, not an interview. Don't jump to a new topic or take over their story.",
    },
    exam: {
      sort: { question: "Follow-up or topic jump? Someone says: *I've just moved to Kochi.*", columns: ["follow-up", "topic jump"], rows: [["How are you finding it?", 0], ["Do you play chess?", 1], ["What made you choose Kochi?", 0], ["What's your favourite film?", 1]], why: "A follow-up picks up what they said." },
      tap: { question: "Tap the reply that takes over the story.", text: "A: *My phone fell in the river.* B: [Mine fell in a bucket once, it was so funny, and then I…]", why: "Bring it back to them: *Oh no! Did you get it out?*" },
      fix: { question: "Turn it into an open question and type it: *Was the trip good?* (start with *What*)", answers: ["What was the trip like?"], why: "*What was it like?* invites a real answer." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "follow-up-questions.p-hook",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A colleague says *I've just started a cooking class.* Best follow-up?",
      "options": [
        {
          "text": "Oh, how's it going so far?",
          "correct": true,
          "feedback": "Yes: it picks up *just started*."
        },
        {
          "text": "Okay.",
          "feedback": "Nothing to answer."
        },
        {
          "text": "I don't cook.",
          "feedback": "About you, and it ends the topic."
        },
        {
          "text": "Do you like cricket?",
          "feedback": "A topic jump."
        }
      ]
    },
    {
      "id": "follow-up-questions.p-open",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which question gets the longest answer?",
      "options": [
        {
          "text": "What was the wedding like?",
          "correct": true,
          "feedback": "Yes: open."
        },
        {
          "text": "Did you go?",
          "feedback": "Yes/no."
        },
        {
          "text": "Was it on Sunday?",
          "feedback": "Yes/no."
        },
        {
          "text": "Was the wedding good?",
          "feedback": "Yes/no."
        }
      ]
    },
    {
      "id": "follow-up-questions.p-best-part",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Your friend is back from a trip to Goa. Which follow-up works well?",
      "options": [
        {
          "text": "Why didn't you take me?",
          "feedback": "Sounds like a complaint."
        },
        {
          "text": "What was the best part?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Goa is in India.",
          "feedback": "Not a question."
        },
        {
          "text": "How much did it cost exactly?",
          "feedback": "Too personal for a first question."
        }
      ]
    },
    {
      "id": "follow-up-questions.p-interview",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "You've asked five questions in a row and shared nothing. How might it feel to the other person?",
      "options": [
        {
          "text": "very relaxed",
          "feedback": "Probably not."
        },
        {
          "text": "like a lecture from you",
          "feedback": "You've been asking, not telling."
        },
        {
          "text": "like an interview",
          "correct": true,
          "feedback": "Yes: share back."
        },
        {
          "text": "like a joke",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "follow-up-questions.p-share",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which reply shares back and hands it on?",
      "options": [
        {
          "text": "I've been to Munnar too.",
          "feedback": "Shares, but doesn't hand it back."
        },
        {
          "text": "Oh, I've been to Munnar too, but it rained all week. Where did you stay?",
          "correct": true,
          "feedback": "Yes: a detail, then a question."
        },
        {
          "text": "Munnar is boring.",
          "feedback": "Unkind and ends it."
        },
        {
          "text": "Where did you stay? What did you eat? Who went?",
          "feedback": "Three questions, no sharing."
        }
      ]
    },
    {
      "id": "follow-up-questions.p-hooks",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*I'm exhausted. I was up till two finishing a project for my new job.* Which is **not** a good hook?",
      "options": [
        {
          "text": "a project",
          "feedback": "A good hook."
        },
        {
          "text": "my new job",
          "feedback": "A first: a good hook."
        },
        {
          "text": "exhausted",
          "feedback": "A feeling: a good hook."
        },
        {
          "text": "the word *I'm*",
          "correct": true,
          "feedback": "Yes: nothing to ask about."
        }
      ]
    },
    {
      "id": "follow-up-questions.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the topic jump.",
      "text": "A: *I work at a bakery.* B: [Do you like football?]",
      "explanation": "Ask about the bakery.",
      "form": "tap"
    },
    {
      "id": "follow-up-questions.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the closed question.",
      "text": "So you moved last month. [Was it hard?]",
      "explanation": "*What was it like?* gets more.",
      "form": "tap"
    },
    {
      "id": "follow-up-questions.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the reply that takes over the story.",
      "text": "A: *My bike broke down.* B: [Mine broke down last year, and it took three weeks to fix, and…]",
      "explanation": "Bring it back to them.",
      "form": "tap"
    },
    {
      "id": "follow-up-questions.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the translated phrase.",
      "text": "Hi, nice to meet you. [What is your good name?]",
      "explanation": "*What's your name?*",
      "form": "tap"
    },
    {
      "id": "follow-up-questions.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the best hook in what Priya says.",
      "text": "Priya: *Not much news. Oh, [I'm thinking of moving to Bengaluru].*",
      "explanation": "Plans are good hooks.",
      "form": "tap"
    },
    {
      "id": "follow-up-questions.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "How [you got] into photography?",
      "explanation": "*How did you get…?*",
      "form": "tap"
    },
    {
      "id": "follow-up-questions.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Open or closed question?",
      "columns": [
        "open",
        "closed"
      ],
      "rows": [
        {
          "label": "What was it like?",
          "answer": [
            0
          ]
        },
        {
          "label": "Was it good?",
          "answer": [
            1
          ]
        },
        {
          "label": "How did you get into that?",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Open questions get more.",
      "form": "table"
    },
    {
      "id": "follow-up-questions.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Follow-up or topic jump? Someone says *I've started a new job.*",
      "columns": [
        "follow-up",
        "topic jump"
      ],
      "rows": [
        {
          "label": "How's it going so far?",
          "answer": [
            0
          ]
        },
        {
          "label": "Do you like films?",
          "answer": [
            1
          ]
        },
        {
          "label": "What made you choose it?",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Follow-ups pick up what they said.",
      "form": "table"
    },
    {
      "id": "follow-up-questions.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good hook to ask about, or not?",
      "columns": [
        "good hook",
        "not much to ask"
      ],
      "rows": [
        {
          "label": "I'm a bit worried about my exam.",
          "answer": [
            0
          ]
        },
        {
          "label": "It is what it is.",
          "answer": [
            1
          ]
        },
        {
          "label": "We've just had a baby.",
          "answer": [
            0
          ]
        },
        {
          "label": "Yeah.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Feelings, plans, firsts, problems.",
      "form": "table"
    },
    {
      "id": "follow-up-questions.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Make it natural and type it: *What is your good name?*",
      "fields": [
        {
          "answers": [
            "What's your name?",
            "What is your name?",
            "Sorry, what's your name?",
            "Sorry, what was your name?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*good name* is a translation.",
      "form": "fix"
    },
    {
      "id": "follow-up-questions.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "What was the best part?"
      ],
      "explanation": "A follow-up for a trip or event.",
      "form": "fix"
    },
    {
      "id": "follow-up-questions.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *How you got into teaching?*",
      "fields": [
        {
          "answers": [
            "How did you get into teaching?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*How did you get…?*",
      "form": "fix"
    },
    {
      "id": "follow-up-questions.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Turn it into an open question and type it: *Was the festival good?* (start with *What*)",
      "fields": [
        {
          "answers": [
            "What was the festival like?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*What was it like?*",
      "form": "fix"
    },
    {
      "id": "follow-up-questions.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "What made you choose that course?"
      ],
      "explanation": "A follow-up about a choice.",
      "form": "fix"
    },
    {
      "id": "follow-up-questions.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct it and type it: *How it is going with the new course?*",
      "fields": [
        {
          "answers": [
            "How is it going with the new course?",
            "How's it going with the new course?",
            "How is the new course going?",
            "How's the new course going?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*How's it going?*",
      "form": "fix"
    },
    {
      "id": "follow-up-questions.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two follow-up questions that work almost anywhere. [2]",
      "modelAnswer": "What was the best part? (for a trip or an event)\nHow's that going? (for something new)",
      "form": "short"
    },
    {
      "id": "follow-up-questions.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What is a hook, and which hooks are best? [2]",
      "modelAnswer": "A detail in someone's answer that you can ask about.\nFeelings, plans, firsts and problems.",
      "form": "short"
    },
    {
      "id": "follow-up-questions.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why should you share back, and how? [3]",
      "modelAnswer": "Question after question feels like an interview.\nGive a short bit of your own experience.\nThen hand it back with another question.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

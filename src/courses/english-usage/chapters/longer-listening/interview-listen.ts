import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 12 (Listening). Listening to an interview: questions, answers, follow-ups.

export const interviewListen: Topic = {
  id: "interview-listen",
  ...usageLesson("interview-listen", {
    title: "Listening to an interview",
    summary: "Following a radio-style interview: who is asking and who is answering, what each question wants, the main point of each answer, and the follow-up questions that dig deeper (So you're saying…?, Can you give an example?, What happens next?); telling facts from the guest's opinions; and noticing how a good interviewer listens and follows up (a first step towards interviewing like a journalist), with an interview with a small-business owner, two voices.",
    workshop: "Play the interview. Listen for the questions, the main point of each answer, and the follow-ups.",
    notes: [
      {
        heading: "Questions and answers",
        text: "In an interview, each **question** asks for something specific; each **answer** has a main point and some detail. For each question, ask yourself: **What did they want to know? What was the answer, in a few words?**",
      },
      {
        heading: "Follow-up questions",
        text: "Good interviewers don't just read a list. They **listen** and **follow up**:\n- **So you're saying…?** (checking)\n- **Can you give an example?** (asking for detail)\n- **Why was that?** / **What happened next?** (digging deeper)\nNotice these: you'll ask them yourself when you interview people later in the course.",
      },
      {
        heading: "Facts and opinions in answers",
        tone: "tip",
        text: "Guests mix facts (*We started in 2021 with two people*) and opinions (*It's the best decision I made*). Note which is which (see Unit 11): a journalist reports the facts and says clearly whose opinion is whose.",
      },
    ],
    sheet: {
      definitions: [
        { term: "follow-up question", meaning: "A question that digs deeper into an answer." },
        { term: "So you're saying…?", meaning: "Checking you've understood." },
        { term: "main point", meaning: "The answer in a few words." },
      ],
      points: ["For each question: what did they want, what was the answer?", "Notice the follow-ups.", "Separate facts from the guest's opinions."],
      mistakes: ["mixing up who said what", "taking an opinion as a fact", "missing the follow-up"],
      tip: "Write each question as Q1, Q2… and the answer in three words.",
    },
    listen: {
      title: "Radio interview: a small business",
      intro: "Asha interviews Vinod, who runs a tiffin service. Two voices.",
      rate: 0.94,
      lines: [
        "Asha: Vinod, you started a tiffin service three years ago. How did it begin?",
        "Vinod: In 2022 my mother and I started cooking lunch for six office workers near our house. Now we deliver to about two hundred people a day.",
        "Asha: Two hundred! What's the hardest part?",
        "Vinod: Finding good staff. Cooking is easy compared with that.",
        "Asha: Can you give an example?",
        "Vinod: Last month two delivery boys left in the same week, so I delivered lunches on my scooter for ten days.",
        "Asha: So you're saying the business depends on a few people?",
        "Vinod: Exactly. Next year we want to train ten more people. I honestly think it's the best job in the world.",
      ],
    },
    choose: [
      { name: "start", question: "How did the business begin?", right: ["Vinod and his mother cooked lunch for six office workers.", "Yes."], wrong: [["With two hundred customers.", "That's now."], ["With a restaurant.", "Not mentioned."], ["With ten staff.", "That's next year's plan."]] },
      { name: "followup", question: "Which is a follow-up question?", right: ["Can you give an example?", "Yes: it digs into the last answer."], wrong: [["How did it begin?", "The first question."], ["What's the hardest part?", "A new question."], ["Two hundred!", "A reaction."]] },
      { name: "opinion", question: "Which is Vinod's opinion, not a fact?", right: ["It's the best job in the world.", "Yes."], wrong: [["They started in 2022.", "A fact."], ["They deliver to about 200 people.", "A fact."], ["Two delivery boys left last month.", "A fact."]] },
    ],
    teach: {
      prompt: "Teach it: how do you follow an interview, and what makes a good interviewer?",
      model: "For each question, ask what the interviewer wanted to know and what the answer was in a few words. Notice the follow-up questions that dig deeper: So you're saying…? to check, Can you give an example? for detail, and Why was that? or What happened next? Separate the guest's facts, like dates and numbers, from their opinions. A good interviewer listens to each answer and follows up instead of just reading a list.",
    },
    exam: {
      sort: { question: "First question or follow-up?", columns: ["first question", "follow-up"], rows: [["How did it begin?", 0], ["Can you give an example?", 1], ["So you're saying…?", 1], ["What do you do?", 0]], why: "Follow-ups dig into the last answer." },
      tap: { question: "Tap the follow-up question.", text: "We lost money in our first year. — [Why was that?]", why: "It digs deeper." },
      fix: { question: "From the interview: how many people does the service deliver to now, about? Type the number.", answers: ["200", "two hundred"], why: "*about two hundred*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "interview-listen.p-q",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Listen. What does the interviewer want to know?",
      "options": [
        {
          "text": "why she started the business",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "how much money she makes",
          "feedback": "No."
        },
        {
          "text": "where she lives",
          "feedback": "No."
        },
        {
          "text": "her age",
          "feedback": "No."
        }
      ],
      "say": "Why did you decide to start your own bakery?"
    },
    {
      "id": "interview-listen.p-followup",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is a follow-up question?",
      "options": [
        {
          "text": "Thanks for coming.",
          "feedback": "Not a question."
        },
        {
          "text": "What's your name?",
          "feedback": "A first question."
        },
        {
          "text": "Where are you from?",
          "feedback": "A first question."
        },
        {
          "text": "Can you give an example?",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "interview-listen.p-check",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*So you're saying…?* is used to:",
      "options": [
        {
          "text": "end the interview",
          "feedback": "No."
        },
        {
          "text": "disagree",
          "feedback": "No."
        },
        {
          "text": "check you've understood",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "change the topic",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "interview-listen.p-fact",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Listen. Which part is a fact?",
      "options": [
        {
          "text": "I think we're lucky.",
          "feedback": "Opinion."
        },
        {
          "text": "Everyone loves our cakes.",
          "feedback": "Opinion."
        },
        {
          "text": "It's the best bakery in town.",
          "feedback": "Opinion."
        },
        {
          "text": "We opened in 2020.",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "say": "We opened in 2020. Honestly, it's the best bakery in town, and everyone loves our cakes."
    },
    {
      "id": "interview-listen.p-main",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Listen. What's the main point of the answer?",
      "options": [
        {
          "text": "She likes cakes.",
          "feedback": "No."
        },
        {
          "text": "Prices are high.",
          "feedback": "No."
        },
        {
          "text": "Baking is easy.",
          "feedback": "A detail."
        },
        {
          "text": "Finding customers was the hardest part.",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "say": "Baking was easy for me. The hardest part was finding customers in the first year."
    },
    {
      "id": "interview-listen.p-good",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "What makes a good interviewer?",
      "options": [
        {
          "text": "agreeing with everything",
          "feedback": "No."
        },
        {
          "text": "listening and asking follow-up questions",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "talking more than the guest",
          "feedback": "No."
        },
        {
          "text": "reading a list without listening",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "interview-listen.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the follow-up question.",
      "text": "We nearly closed in 2021. — [Why was that?]",
      "explanation": "It digs deeper.",
      "form": "tap"
    },
    {
      "id": "interview-listen.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the checking question.",
      "text": "Sales doubled online. — [So you're saying online saved you?]",
      "explanation": "Checking.",
      "form": "tap"
    },
    {
      "id": "interview-listen.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the fact.",
      "text": "[We have twelve staff.] I think they're the best team anywhere.",
      "explanation": "Can be checked.",
      "form": "tap"
    },
    {
      "id": "interview-listen.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the opinion.",
      "text": "We started in 2019. [It was the bravest thing I've done.]",
      "explanation": "A judgement.",
      "form": "tap"
    },
    {
      "id": "interview-listen.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the request for detail.",
      "text": "It was a hard year. — [Can you give an example?]",
      "explanation": "Asks for detail.",
      "form": "tap"
    },
    {
      "id": "interview-listen.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the question about the future.",
      "text": "We grew fast. — [What happens next?]",
      "explanation": "Digging deeper.",
      "form": "tap"
    },
    {
      "id": "interview-listen.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "First question or follow-up?",
      "columns": [
        "first question",
        "follow-up"
      ],
      "rows": [
        {
          "label": "What do you do?",
          "answer": [
            0
          ]
        },
        {
          "label": "Why was that?",
          "answer": [
            1
          ]
        },
        {
          "label": "Can you give an example?",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Follow-ups dig deeper.",
      "form": "table"
    },
    {
      "id": "interview-listen.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Fact or opinion?",
      "columns": [
        "fact",
        "opinion"
      ],
      "rows": [
        {
          "label": "We started in 2022.",
          "answer": [
            0
          ]
        },
        {
          "label": "It's the best job.",
          "answer": [
            1
          ]
        },
        {
          "label": "We have 200 customers.",
          "answer": [
            0
          ]
        },
        {
          "label": "Our food is delicious.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Can it be checked?",
      "form": "table"
    },
    {
      "id": "interview-listen.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "What does the follow-up do?",
      "columns": [
        "checks",
        "asks for detail",
        "digs deeper"
      ],
      "rows": [
        {
          "label": "So you're saying…?",
          "answer": [
            0
          ]
        },
        {
          "label": "Can you give an example?",
          "answer": [
            1
          ]
        },
        {
          "label": "Why was that?",
          "answer": [
            2
          ]
        },
        {
          "label": "What happened next?",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Three kinds.",
      "form": "table"
    },
    {
      "id": "interview-listen.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the follow-up that asks for detail: Can you give an ___?",
      "fields": [
        {
          "answers": [
            "example"
          ],
          "format": "text"
        }
      ],
      "explanation": "*example*.",
      "form": "fix"
    },
    {
      "id": "interview-listen.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the checking question start: So you're ___…?",
      "fields": [
        {
          "answers": [
            "saying"
          ],
          "format": "text"
        }
      ],
      "explanation": "*So you're saying…?*",
      "form": "fix"
    },
    {
      "id": "interview-listen.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "*We now have 15 branches.* Fact or opinion? Type one word.",
      "fields": [
        {
          "answers": [
            "fact"
          ],
          "format": "text"
        }
      ],
      "explanation": "A fact.",
      "form": "fix"
    },
    {
      "id": "interview-listen.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "*It's the friendliest shop in Kochi.* Fact or opinion? Type one word.",
      "fields": [
        {
          "answers": [
            "opinion"
          ],
          "format": "text"
        }
      ],
      "explanation": "An opinion.",
      "form": "fix"
    },
    {
      "id": "interview-listen.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type a follow-up to dig deeper: ___ was that?",
      "fields": [
        {
          "answers": [
            "Why",
            "why"
          ],
          "format": "text"
        }
      ],
      "explanation": "*Why was that?*",
      "form": "fix"
    },
    {
      "id": "interview-listen.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type a follow-up about the future: What happens ___?",
      "fields": [
        {
          "answers": [
            "next"
          ],
          "format": "text"
        }
      ],
      "explanation": "*What happens next?*",
      "form": "fix"
    },
    {
      "id": "interview-listen.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What two things should you note for each interview question? [2]",
      "modelAnswer": "What the interviewer wanted to know.\nThe main point of the answer, in a few words.",
      "form": "short"
    },
    {
      "id": "interview-listen.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two follow-up questions and what each does. [2]",
      "modelAnswer": "Can you give an example? asks for detail.\nSo you're saying…? checks that you've understood.",
      "form": "short"
    },
    {
      "id": "interview-listen.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why should you separate facts from opinions when you listen to an interview? [3]",
      "modelAnswer": "Guests mix facts, like dates and numbers, with opinions.\nFacts can be checked; opinions show the guest's view.\nA journalist reports the facts and says clearly whose opinion is whose.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

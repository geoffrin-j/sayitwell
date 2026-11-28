import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 0 (Start here: the basics). Introducing yourself in daily life: name, home, work, family, likes.

export const introduceYourself: Topic = {
  id: "introduce-yourself",
  ...usageLesson("introduce-yourself", {
    title: "Introducing yourself: I'm Anu, I live in Kochi",
    summary: "Saying who you are in five short sentences you build yourself: your name (I'm Anu), where you're from and where you live (I'm from Thrissur. I live in Kochi), your work or studies (I work at a bank. I'm studying commerce), your family and what you like; asking back (And you?); and slips like Myself Anu, I am coming from Thrissur (for your home town), I am having two brothers and I am doing job.",
    notes: [
      {
        heading: "Five things to say",
        text: "You can introduce yourself with five short sentences. Build each one from the pattern; don't learn a speech by heart:\n1. **Name:** I'm Anu. / My name is Anu.\n2. **Home:** I'm from Thrissur. I live in Kochi.\n3. **Work or study:** I work at a bank. / I'm a nurse. / I'm studying commerce.\n4. **Family:** I'm married. I have two children. / I live with my parents.\n5. **Likes:** I like cricket. / I like cooking.\nThen ask back: **And you?** / **What about you?**",
      },
      {
        heading: "Use the simple present for facts about you",
        tone: "tip",
        text: "Facts about your life don't change every day, so use the simple present:\n- *I am living in Kochi.* (your permanent home) → **I live in Kochi.**\n- *I am having two brothers.* → **I have two brothers.**\n- *I am coming from Thrissur.* (meaning your home town) → **I'm from Thrissur.**\nUse *-ing* only for now or for a short time: **I'm studying for an exam this month.**",
      },
      {
        heading: "Talking about work",
        text: "- With a job title: **I'm a** nurse / driver / teacher / software engineer.\n- With a place: **I work at** a bank / a hotel. **I work for** Infosys.\n- Studying: **I'm studying** commerce. **I'm in** my final year.\n- Not working now: **I'm looking for a job.** / **I'm a homemaker.** / **I'm retired.**\nAvoid *I am doing job*: say **I work at…** or **I have a job at…**",
      },
      {
        heading: "Starting and ending",
        text: "- Start: **Hi, I'm Anu.** / **Hello, my name is Anu.**\n- When they tell you their name: **Nice to meet you.** (they reply: **Nice to meet you too.**)\n- End: **It was nice talking to you.**\nFor job interviews, see the longer version in Unit 19.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Myself Anu* → **I'm Anu.** / **My name is Anu.**\n- *I am coming from Thrissur* (home town) → **I'm from Thrissur.**\n- *I am living in Kochi* (your permanent home) → **I live in Kochi.**\n- *I am doing job in a bank* → **I work at a bank.**\n- *I am having one brother* → **I have one brother.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "I'm from…", meaning: "Your home town or country." },
        { term: "I live in…", meaning: "Where you live now." },
        { term: "I work at… / I'm a…", meaning: "Your job." },
        { term: "And you?", meaning: "Ask back to keep the talk going." },
      ],
      points: ["Five sentences: name, home, work, family, likes.", "Simple present for facts: I live, I have, I work.", "Ask back: And you?"],
      mistakes: ["Myself Anu", "I am coming from (home town)", "I am having (possession)", "I am doing job"],
      tip: "Build each sentence from the pattern; don't recite a memorised speech.",
    },
    choose: [
      { name: "name", question: "Best way to start?", right: ["Hi, I'm Anu.", "Yes."], wrong: [["Myself Anu.", "Say *I'm Anu*."], ["Me Anu.", "Needs a verb: *I'm Anu*."], ["I am Anu myself.", "Not natural."]] },
      { name: "live", question: "Which is correct?", right: ["I live in Kochi.", "Yes: a fact about your life."], wrong: [["I am living in Kochi since five years.", "*I live in Kochi* (or *I have lived in Kochi for five years*)."], ["I am live in Kochi.", "No *am*."], ["I living in Kochi.", "Needs *live*."]] },
      { name: "job", question: "Which is correct?", right: ["I work at a bank.", "Yes."], wrong: [["I am doing job in a bank.", "Say *I work at a bank*."], ["I am working job at a bank.", "Not natural."], ["I do bank job.", "Say *I work at a bank*."]] },
    ],
    speak: {
      prompt: "Listen, then say each line. Then say the five lines again with your own name, town, work, family and likes.",
      lines: ["Hi, I'm Anu.", "I'm from Thrissur, but I live in Kochi.", "I work at a bank.", "I live with my parents and my brother.", "I like cooking and watching cricket. And you?"],
    },
    message: {
      prompt: "A self-introduction in a new class group. Tap every sentence with a **mistake**. There are 4.",
      segments: [
        err(1, "Hi everyone, myself Rahul.", "**Hi everyone, I'm Rahul.**", true),
        err(2, "I am coming from Kannur.", "Home town: **I'm from Kannur.**"),
        err(3, "I am having one younger brother.", "**I have one younger brother.**"),
        err(4, "I am doing job in a mobile shop.", "**I work at a mobile shop.**"),
        ok("I like football and music.", "Correct."),
        ok("Nice to meet you all!", "Correct.", true),
      ],
      ideas: ["myself Rahul → I'm Rahul", "I am coming from → I'm from", "I am having → I have", "I am doing job → I work at"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *Myself Priya.*", answers: ["I'm Priya.", "I am Priya.", "My name is Priya.", "My name's Priya."], why: "*I'm Priya* / *My name is Priya*." },
      { name: "fix2", question: "Correct the sentence and type it: *I am having two sisters.*", answers: ["I have two sisters.", "I've got two sisters."], why: "*have* for facts." },
    ],
    talk: {
      task: "Introduce yourself to a new group in about **30 seconds**: your name, where you're from and where you live, your work or studies, and one thing you like.",
      seconds: [20, 45],
      cues: [
        { label: "Name", hint: "*Hi, I'm… / My name is…*" },
        { label: "From and live", hint: "*I'm from…, and I live in…*" },
        { label: "Work or studies", hint: "*I work at… / I'm studying…*" },
        { label: "Something you like", hint: "*I like… / In my free time, I…*" },
      ],
      parts: [
        { label: "Your name", pattern: /\b(?:I'm|I am|my name is)\b/i, missing: "Start with your name: *Hi, I'm…*" },
        { label: "Where you live", pattern: /\blive\b/i, missing: "Say where you live: *I live in…*" },
      ],
      checklist: ["I said my name without *Myself*.", "I said where I'm from and where I live.", "I said my work or studies.", "I said one thing I like.", "I spoke in full sentences."],
      model: ["Hi, I'm Anu.", "I'm from Thrissur, and I live in Kochi now.", "I work at a bank near the bus stand.", "In my free time, I like cooking and watching cricket."],
    },
    teach: {
      prompt: "Teach it: how do you introduce yourself simply and correctly?",
      model: "Say five short sentences, built from patterns: your name (I'm Anu), where you're from and where you live (I'm from Thrissur. I live in Kochi), your work or studies (I work at a bank, I'm a nurse, I'm studying commerce), your family (I have two children) and what you like (I like cricket). Then ask back: And you? Use the simple present for facts about your life: I live, I have, I work, not I am living or I am having. Avoid Myself Anu, I am coming from (for your home town) and I am doing job.",
    },
    exam: {
      sort: { question: "Correct or wrong?", columns: ["Correct", "Wrong"], rows: [["I'm from Kollam.", 0], ["I am coming from Kollam.", 1], ["I have a brother.", 0], ["I am having a brother.", 1]], why: "For facts about your life, use the simple present." },
      tap: { question: "Tap the word to change.", text: "Hello, [myself] Joseph.", why: "*Hello, I'm Joseph.*" },
      fix: { question: "Correct the sentence and type it: *I am doing job in a hotel.*", answers: ["I work at a hotel.", "I work in a hotel.", "I have a job at a hotel.", "I have a job in a hotel."], why: "*I work at…*" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "introduce-yourself.p-start",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best way to start in a new group?",
      "options": [
        {
          "text": "Hi, I'm Sneha.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Me Sneha.",
          "feedback": "Needs a verb."
        },
        {
          "text": "Sneha is me.",
          "feedback": "Not natural."
        },
        {
          "text": "Myself Sneha.",
          "feedback": "Say *I'm Sneha*."
        }
      ]
    },
    {
      "id": "introduce-yourself.p-from",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Your home town is Palakkad. Which is correct?",
      "options": [
        {
          "text": "I am belong to Palakkad.",
          "feedback": "No *am*; say *I'm from*."
        },
        {
          "text": "I from Palakkad.",
          "feedback": "Needs *am*: *I'm from*."
        },
        {
          "text": "I'm from Palakkad.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I am coming from Palakkad.",
          "feedback": "Sounds like you're travelling now."
        }
      ]
    },
    {
      "id": "introduce-yourself.p-work",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I am doing driver job.",
          "feedback": "Say *I'm a driver*."
        },
        {
          "text": "I'm a driver.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Myself driver.",
          "feedback": "Say *I'm a driver*."
        },
        {
          "text": "I am driver.",
          "feedback": "Needs *a*: *I'm a driver*."
        }
      ]
    },
    {
      "id": "introduce-yourself.p-have",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I am have two children.",
          "feedback": "No *am*."
        },
        {
          "text": "I am having two children.",
          "feedback": "Not for possession."
        },
        {
          "text": "I having two children.",
          "feedback": "Needs *have*."
        },
        {
          "text": "I have two children.",
          "correct": true,
          "feedback": "Yes: *have* for facts."
        }
      ]
    },
    {
      "id": "introduce-yourself.p-meet",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Someone says *I'm Joseph.* Best reply?",
      "options": [
        {
          "text": "Nice to meet you, Joseph.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I am also meeting you.",
          "feedback": "Not natural."
        },
        {
          "text": "Same to you.",
          "feedback": "Doesn't fit."
        },
        {
          "text": "Ok Joseph.",
          "feedback": "Sounds cold."
        }
      ]
    },
    {
      "id": "introduce-yourself.p-ask",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "You've said your five sentences. Best way to keep the talk going?",
      "options": [
        {
          "text": "Finished.",
          "feedback": "Ends the talk."
        },
        {
          "text": "Now you tell yourself.",
          "feedback": "Not natural."
        },
        {
          "text": "And you? What do you do?",
          "correct": true,
          "feedback": "Yes: ask back."
        },
        {
          "text": "That's all.",
          "feedback": "Ends the talk."
        }
      ]
    },
    {
      "id": "introduce-yourself.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word to change.",
      "text": "Good morning, [myself] Fatima.",
      "explanation": "*I'm Fatima*.",
      "form": "tap"
    },
    {
      "id": "introduce-yourself.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word to change.",
      "text": "I am [having] one sister.",
      "explanation": "*I have one sister*.",
      "form": "tap"
    },
    {
      "id": "introduce-yourself.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the words to change: it's his home town.",
      "text": "Hi, I'm Vinod. I am [coming from] Kottayam.",
      "explanation": "*I'm from Kottayam*.",
      "form": "tap"
    },
    {
      "id": "introduce-yourself.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the words to change.",
      "text": "I am [doing job] in a supermarket.",
      "explanation": "*I work at a supermarket*.",
      "form": "tap"
    },
    {
      "id": "introduce-yourself.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the missing-word mistake.",
      "text": "I'm [nurse] at the district hospital.",
      "explanation": "*I'm a nurse*.",
      "form": "tap"
    },
    {
      "id": "introduce-yourself.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word to change: Kochi is her permanent home.",
      "text": "I'm Divya. I [am living] in Kochi with my family.",
      "explanation": "*I live in Kochi*.",
      "form": "tap"
    },
    {
      "id": "introduce-yourself.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Correct or wrong?",
      "columns": [
        "Correct",
        "Wrong"
      ],
      "rows": [
        {
          "label": "I'm Arun.",
          "answer": [
            0
          ]
        },
        {
          "label": "Myself Arun.",
          "answer": [
            1
          ]
        },
        {
          "label": "My name is Arun.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "I'm / My name is.",
      "form": "table"
    },
    {
      "id": "introduce-yourself.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Which sentence goes with which topic?",
      "columns": [
        "home",
        "work",
        "likes"
      ],
      "rows": [
        {
          "label": "I live in Thrissur.",
          "answer": [
            0
          ]
        },
        {
          "label": "I work at a hotel.",
          "answer": [
            1
          ]
        },
        {
          "label": "I like badminton.",
          "answer": [
            2
          ]
        },
        {
          "label": "I'm from Kannur.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "The five things to say.",
      "form": "table"
    },
    {
      "id": "introduce-yourself.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Correct or wrong?",
      "columns": [
        "Correct",
        "Wrong"
      ],
      "rows": [
        {
          "label": "I'm a homemaker.",
          "answer": [
            0
          ]
        },
        {
          "label": "I am doing job.",
          "answer": [
            1
          ]
        },
        {
          "label": "I'm studying commerce.",
          "answer": [
            0
          ]
        },
        {
          "label": "I am having a bike.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "I work at / I have.",
      "form": "table"
    },
    {
      "id": "introduce-yourself.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *Myself Kiran.*",
      "fields": [
        {
          "answers": [
            "I'm Kiran.",
            "I am Kiran.",
            "My name is Kiran.",
            "My name's Kiran."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*I'm Kiran*.",
      "form": "fix"
    },
    {
      "id": "introduce-yourself.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *I am having one brother.*",
      "fields": [
        {
          "answers": [
            "I have one brother.",
            "I've got one brother."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*I have*.",
      "form": "fix"
    },
    {
      "id": "introduce-yourself.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *I am coming from Kollam.* (your home town)",
      "fields": [
        {
          "answers": [
            "I'm from Kollam.",
            "I am from Kollam."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*I'm from*.",
      "form": "fix"
    },
    {
      "id": "introduce-yourself.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *I am teacher.*",
      "fields": [
        {
          "answers": [
            "I am a teacher.",
            "I'm a teacher."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*a teacher*.",
      "form": "fix"
    },
    {
      "id": "introduce-yourself.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *I am doing job in a bank.*",
      "fields": [
        {
          "answers": [
            "I work at a bank.",
            "I work in a bank.",
            "I have a job at a bank.",
            "I have a job in a bank."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*I work at…*",
      "form": "fix"
    },
    {
      "id": "introduce-yourself.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *Hi, myself Anu, I am coming from Thrissur.* (home town)",
      "fields": [
        {
          "answers": [
            "Hi, I'm Anu. I'm from Thrissur.",
            "Hi, I'm Anu, and I'm from Thrissur.",
            "Hi, I'm Anu from Thrissur.",
            "Hi, my name is Anu. I'm from Thrissur."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*I'm Anu. I'm from Thrissur.*",
      "form": "fix"
    },
    {
      "id": "introduce-yourself.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Write two sentences to introduce yourself: your name and where you live. [2]",
      "modelAnswer": "A sentence with your name, such as My name is Anu or I'm Anu.\nA sentence with where you live, such as I live in Kochi.",
      "form": "short"
    },
    {
      "id": "introduce-yourself.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is *I live in Kochi* better than *I am living in Kochi* for your permanent home? [2]",
      "modelAnswer": "Facts about your life that don't change use the simple present.\nI am living is for a short time, like I'm living with my aunt this month.",
      "form": "short"
    },
    {
      "id": "introduce-yourself.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Write three more sentences for an introduction: work, family and likes. [3]",
      "modelAnswer": "I work at a bank (or I'm a nurse, I'm studying commerce).\nI have two children (or I live with my parents).\nI like cricket (or cooking, music).",
      "form": "short"
    },
  ],
  // practice-bank:end
};

import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 8 (Longer sentences and stories), gap check 4. First writing: a paragraph about yourself.

export const aboutMeParagraph: Topic = {
  id: "about-me-paragraph",
  ...usageLesson("about-me-paragraph", {
    title: "A paragraph about yourself",
    summary: "Writing five to eight joined sentences about yourself for a form, a profile, a class or a new contact: a first sentence that says who you are, then where you live, your work or studies, your family and what you enjoy, joined with and, but, so and because; a last sentence about a hope or a plan; capital letters for names and places; and slips like Myself Anu, I am having two sisters, My native is Thrissur and a list of short sentences with no joining words.",
    workshop: "Order a paragraph, fix the slips, then write about yourself with the checker.",
    notes: [
      {
        heading: "The shape of the paragraph",
        text: "1. **Who you are**: *My name is Anu Thomas, and I'm 24.*\n2. **Where**: *I'm from Thrissur, but I live in Kochi now.*\n3. **Work or studies**: *I work as a receptionist at a hotel.*\n4. **Family or people**: *I live with my parents and my younger sister.*\n5. **What you enjoy**: *In my free time, I like cooking and watching cricket.*\n6. **A hope or plan**: *I'm learning English because I'd like to work abroad one day.*",
      },
      {
        heading: "Join your sentences",
        text: "A list of short sentences sounds like a form. Join some of them:\n- *I'm from Thrissur. I live in Kochi.* → *I'm from Thrissur, **but** I live in Kochi now.*\n- *I like cooking. I cook every Sunday.* → *I like cooking, **so** I cook for my family every Sunday.*\n- *I'm learning English. I want to work abroad.* → *I'm learning English **because** I'd like to work abroad.*",
      },
      {
        heading: "Capital letters",
        text: "Capitals for **I**, names of **people** (Anu), **places** (Kochi, Kerala, India), **languages** (English, Malayalam) and **days and months** (Sunday, March). Not for jobs or hobbies: *a nurse*, *cooking*.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Myself Anu* → **My name is Anu.** / **I'm Anu.**\n- *I am having two sisters* → **I have two sisters.**\n- *My native is Thrissur* → **I'm from Thrissur.** / **My home town is Thrissur.**\n- *i like cricket* → **I like cricket.**\n- Eight short sentences with no *and*, *but*, *so* or *because*",
      },
    ],
    sheet: {
      definitions: [{ term: "home town", meaning: "The town or city you come from." }],
      points: ["Who, where, work, people, likes, a plan.", "Join with and, but, so, because.", "Capitals for I, names, places, languages."],
      mistakes: ["Myself Anu", "I am having two sisters", "My native is…"],
      tip: "End with a hope or a plan.",
    },
    choose: [
      { name: "start", question: "Best first sentence?", right: ["My name is Anu Thomas, and I'm 24.", "Yes."], wrong: [["Myself Anu Thomas.", "Not natural."], ["Anu Thomas is my good name.", "Not natural."], ["I am Anu Thomas, age 24 years old.", "Repeats age / years old."]] },
      { name: "join", question: "Which joins the ideas best?", right: ["I'm from Thrissur, but I live in Kochi now.", "Yes: *but* shows the contrast."], wrong: [["I'm from Thrissur. Kochi. Live now.", "Broken."], ["I'm from Thrissur and but I live in Kochi.", "One joining word."], ["From Thrissur, Kochi living.", "No verb."]] },
      { name: "capital", question: "Which is correct?", right: ["I speak Malayalam and English.", "Yes: capitals for languages."], wrong: [["I speak malayalam and english.", "Capitals."], ["i speak Malayalam and English.", "Capital I."], ["I Speak Malayalam And English.", "Not every word."]] },
    ],
    write: {
      task: "Write a paragraph about yourself (50–90 words) for a new English class. Say who you are, where you're from and where you live, your work or studies, the people you live with, what you enjoy, and why you're learning English. Join some sentences with *and*, *but*, *so* or *because*.",
      target: [50, 90],
      frame: [
        { label: "Who", hint: "*My name is…, and I'm…*" },
        { label: "Where", hint: "*I'm from…, but I live in…*" },
        { label: "Work or studies", hint: "*I work as… / I'm studying…*" },
        { label: "People and likes", hint: "*I live with… In my free time, I…*" },
        { label: "Plan", hint: "*I'm learning English because…*" },
      ],
      parts: [
        { label: "A joining word", pattern: /\b(?:but|so|because)\b/i, missing: "Join two sentences with *but*, *so* or *because*." },
        { label: "Why English", pattern: /\bEnglish\b/, missing: "Say why you're learning English (with a capital E)." },
      ],
      checklist: ["I said who I am first.", "I joined some sentences.", "Capitals for I, names and places.", "I ended with a hope or a plan.", "No *Myself…* or *I am having…*"],
      model: ["My name is Anu Thomas, and I'm 24. I'm from Thrissur, but I live in Kochi now because of my job. I work as a receptionist at a hotel near the airport. I live with my aunt and my younger sister. In my free time, I like cooking, so I make lunch for everyone on Sundays. I'm learning English because I'd like to work in a hotel abroad one day."],
    },
    teach: {
      prompt: "Teach it: how do you write a paragraph about yourself?",
      model: "Start with who you are: My name is Anu, and I'm 24. Then say where you're from and where you live, your work or studies, who you live with and what you enjoy, and end with a hope or a plan. Join some sentences with and, but, so or because, so it doesn't sound like a list. Use capitals for I, names, places and languages. Don't write Myself Anu, I am having two sisters or My native is Thrissur.",
    },
    exam: {
      sort: { question: "Natural or not?", columns: ["natural", "not natural"], rows: [["I have two sisters.", 0], ["I am having two sisters.", 1], ["I'm from Thrissur.", 0], ["My native is Thrissur.", 1]], why: "Natural phrases about yourself." },
      tap: { question: "Tap the mistake.", text: "[Myself Anu], and I work in a bank.", why: "*My name is Anu*." },
      fix: { question: "Join with *because* and type it: *I'm learning English. I want to work abroad.*", answers: ["I'm learning English because I want to work abroad.", "I am learning English because I want to work abroad."], why: "*because*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "about-me-paragraph.p-start",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best first sentence about yourself?",
      "options": [
        {
          "text": "Myself Anu.",
          "feedback": "Not natural."
        },
        {
          "text": "My name is Anu, and I'm 24.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I am Anu, 24 years old age.",
          "feedback": "Repeats."
        },
        {
          "text": "Anu is my good name.",
          "feedback": "Not natural."
        }
      ]
    },
    {
      "id": "about-me-paragraph.p-have",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I has two sisters.",
          "feedback": "*have*."
        },
        {
          "text": "I am having two sisters.",
          "feedback": "*have* for family."
        },
        {
          "text": "I having two sisters.",
          "feedback": "No."
        },
        {
          "text": "I have two sisters.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "about-me-paragraph.p-from",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is natural?",
      "options": [
        {
          "text": "My native is Thrissur.",
          "feedback": "Not natural."
        },
        {
          "text": "My native place Thrissur.",
          "feedback": "No."
        },
        {
          "text": "I belong to Thrissur native.",
          "feedback": "No."
        },
        {
          "text": "I'm from Thrissur.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "about-me-paragraph.p-join",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which joins the ideas best?",
      "options": [
        {
          "text": "I like cooking. Sunday. I cook.",
          "feedback": "Broken."
        },
        {
          "text": "I like cooking so and I cook.",
          "feedback": "One joining word."
        },
        {
          "text": "I like cooking, so I cook every Sunday.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Cooking like, Sunday cook.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "about-me-paragraph.p-capital",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which needs a capital letter?",
      "options": [
        {
          "text": "nurse",
          "feedback": "Jobs: no capital."
        },
        {
          "text": "bank",
          "feedback": "Not a name here."
        },
        {
          "text": "cooking",
          "feedback": "Hobbies: no capital."
        },
        {
          "text": "english",
          "correct": true,
          "feedback": "Yes: languages: English."
        }
      ]
    },
    {
      "id": "about-me-paragraph.p-end",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Best last sentence?",
      "options": [
        {
          "text": "That's all about me.",
          "feedback": "Flat."
        },
        {
          "text": "Thank you for reading my paragraph.",
          "feedback": "Not needed."
        },
        {
          "text": "I'm learning English because I'd like to work abroad.",
          "correct": true,
          "feedback": "Yes: a hope or plan."
        },
        {
          "text": "The end.",
          "feedback": "Flat."
        }
      ]
    },
    {
      "id": "about-me-paragraph.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "[Myself Anu], and I'm from Kollam.",
      "explanation": "*My name is Anu*.",
      "form": "tap"
    },
    {
      "id": "about-me-paragraph.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "I [am having] a younger brother.",
      "explanation": "*have*.",
      "form": "tap"
    },
    {
      "id": "about-me-paragraph.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the unnatural phrase.",
      "text": "[My native is] Palakkad, but I live in Kochi.",
      "explanation": "*I'm from*.",
      "form": "tap"
    },
    {
      "id": "about-me-paragraph.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the missing capital.",
      "text": "I live in [kochi] with my aunt.",
      "explanation": "*Kochi*.",
      "form": "tap"
    },
    {
      "id": "about-me-paragraph.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the joining word.",
      "text": "I'm from Thrissur, [but] I live in Kochi now.",
      "explanation": "*but*.",
      "form": "tap"
    },
    {
      "id": "about-me-paragraph.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the mistake.",
      "text": "In my free time, [i] like reading.",
      "explanation": "*I*.",
      "form": "tap"
    },
    {
      "id": "about-me-paragraph.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Natural or not?",
      "columns": [
        "natural",
        "not natural"
      ],
      "rows": [
        {
          "label": "My name is Anu.",
          "answer": [
            0
          ]
        },
        {
          "label": "Myself Anu.",
          "answer": [
            1
          ]
        },
        {
          "label": "I have two brothers.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "About you.",
      "form": "table"
    },
    {
      "id": "about-me-paragraph.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Capital or not?",
      "columns": [
        "capital",
        "no capital"
      ],
      "rows": [
        {
          "label": "Malayalam",
          "answer": [
            0
          ]
        },
        {
          "label": "cooking",
          "answer": [
            1
          ]
        },
        {
          "label": "Sunday",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Capitals.",
      "form": "table"
    },
    {
      "id": "about-me-paragraph.p-sort-d",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Which joining word fits? *I like cricket, ___ I play every Sunday.* / *I'm from Kollam, ___ I live in Kochi.* / *I'm learning English ___ I want to travel.*",
      "columns": [
        "so",
        "but",
        "because"
      ],
      "rows": [
        {
          "label": "I play every Sunday",
          "answer": [
            0
          ]
        },
        {
          "label": "I live in Kochi",
          "answer": [
            1
          ]
        },
        {
          "label": "I want to travel",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Joining words.",
      "form": "table"
    },
    {
      "id": "about-me-paragraph.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct it and type it: *Myself Anu.*",
      "fields": [
        {
          "answers": [
            "My name is Anu.",
            "I'm Anu.",
            "I am Anu."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*My name is Anu.*",
      "form": "fix"
    },
    {
      "id": "about-me-paragraph.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I'm from Thrissur, but I live in Kochi."
      ],
      "explanation": "Joined with but.",
      "form": "fix"
    },
    {
      "id": "about-me-paragraph.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *I am having two sisters.*",
      "fields": [
        {
          "answers": [
            "I have two sisters.",
            "I've got two sisters."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*have*.",
      "form": "fix"
    },
    {
      "id": "about-me-paragraph.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it natural and type it: *My native is Thrissur.*",
      "fields": [
        {
          "answers": [
            "I'm from Thrissur.",
            "I am from Thrissur.",
            "My home town is Thrissur."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*I'm from*.",
      "form": "fix"
    },
    {
      "id": "about-me-paragraph.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "In my free time, I like cooking."
      ],
      "explanation": "What you enjoy.",
      "form": "fix"
    },
    {
      "id": "about-me-paragraph.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Join with *because* and type it: *I'm learning English. I want to work abroad.*",
      "fields": [
        {
          "answers": [
            "I'm learning English because I want to work abroad.",
            "I am learning English because I want to work abroad."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*because*.",
      "form": "fix"
    },
    {
      "id": "about-me-paragraph.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What can a paragraph about yourself include? [2]",
      "modelAnswer": "Who you are, where you live, and your work or studies.\nYour family, what you enjoy, and a hope or plan.",
      "form": "short"
    },
    {
      "id": "about-me-paragraph.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why join some sentences? Give an example. [2]",
      "modelAnswer": "A list of short sentences sounds like a form.\nI'm from Thrissur, but I live in Kochi now.",
      "form": "short"
    },
    {
      "id": "about-me-paragraph.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Correct these: Myself Anu. I am having two sisters. My native is Thrissur. [3]",
      "modelAnswer": "My name is Anu, or I'm Anu.\nI have two sisters.\nI'm from Thrissur.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

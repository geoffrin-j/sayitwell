import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 23 (Writing for real life). A short written self-introduction and bio.

export const writtenBio: Topic = {
  id: "written-bio",
  ...usageLesson("written-bio", {
    title: "Introducing yourself in writing: a short bio",
    summary: "Writing about yourself for a new team, a profile, a course group or an event: who you are and what you do now; one or two specific things you've done; what you're interested in or working towards; a friendly line to end; first person (I) for messages and profiles, third person (she / he / they, with your name) for event programmes and websites; avoiding Myself Anu, I am a hard-working person and lists of adjectives; and writing your own bio.",
    workshop: "Read two short bios, then write your own.",
    notes: [
      {
        heading: "What goes in a short bio",
        text: "Three or four sentences are usually enough:\n1. **Who and what now:** *I'm Anu, a staff nurse at City Hospital, Kochi.*\n2. **One or two specifics:** *I've worked in the children's ward for four years.*\n3. **Interests or goals:** *I'm training to become a nurse educator.*\n4. **A friendly end (in messages):** *I look forward to working with you all.*",
      },
      {
        heading: "Show, don't list",
        text: "A list of adjectives tells the reader nothing they can check:\n- *I am hard-working, sincere, honest and dedicated.* → **I haven't missed a deadline in two years, and I trained three new staff last year.**\nOne specific fact is worth five adjectives.",
      },
      {
        heading: "I or she / he / they?",
        text: "- **First person (I)** for a message to a new team, a LinkedIn *About* section, a course group: *I'm Ravi. I teach maths at…*\n- **Third person, with your full name first** for event programmes, a website team page, a speaker introduction: *Ravi Menon teaches maths at… He has…*",
      },
      {
        heading: "Common slips",
        tone: "mistake",
        text: "- *Myself Anu.* → **I'm Anu.** / **My name is Anu.**\n- *I am having 5 years experience.* → **I have five years' experience.**\n- *Presently I am working in…* → **I work at…** / **I'm currently a… at…**\n- *My native place is Palakkad.* → **I'm from Palakkad.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "I'm…, a … at …", meaning: "Who and what now." },
        { term: "I've worked / I've led…", meaning: "Specific things you've done." },
        { term: "third person", meaning: "Name first, then she / he / they: for programmes and websites." },
      ],
      points: ["Who, what now, one or two specifics, interests.", "Facts, not a list of adjectives.", "I for messages; your name and she / he / they for programmes."],
      mistakes: ["Myself Anu", "I am having 5 years experience", "my native place is", "hard-working, sincere, dedicated"],
      tip: "Swap every adjective for one fact that shows it.",
    },
    read: {
      label: "Two bios",
      title: "The same person, two ways",
      intro: "Read both. The first is a message to a new team; the second is for an event programme.",
      text: "Hi everyone, I'm Fathima, and I've just joined the customer support team. Before this, I spent three years answering calls for a bank in Kozhikode, so I'm used to busy mornings! I'm learning Hindi at the moment and I love trying new cafés. I look forward to working with you all.\n\nFathima Rasheed is a customer support executive at BrightPath Services, Kochi. She has four years' experience in customer service, including three years at a bank in Kozhikode, where she trained twelve new staff. She speaks Malayalam, English and Tamil, and is currently learning Hindi.",
    },
    choose: [
      { name: "person", question: "Why does the second bio use *She* instead of *I*?", right: ["It's for an event programme, so it's written in the third person.", "Yes."], wrong: [["It's more polite to use She.", "It depends on where it's used."], ["Someone else is described.", "It's the same person."], ["I is never used in bios.", "I is fine in messages and profiles."]] },
      { name: "specific", question: "Which detail is most specific?", right: ["she trained twelve new staff", "Yes: a fact the reader can picture."], wrong: [["she is hard-working", "An adjective, not a fact."], ["she is a good person", "Vague."], ["she likes work", "Vague."]] },
      { name: "myself", question: "Which is the best way to start a message to a new team?", right: ["Hi everyone, I'm Fathima.", "Yes."], wrong: [["Myself Fathima.", "A translation habit."], ["I am Fathima here.", "Not natural."], ["This is myself Fathima.", "Not natural."]] },
    ],
    write: {
      task: "Write a short bio (50–90 words) in the **first person** to introduce yourself to a new team or class. Say who you are and what you do, give one or two specific facts (not adjectives), mention an interest or goal, and end with a friendly line.",
      target: [50, 90],
      frame: [
        { label: "Who and what now", hint: "*Hi everyone, I'm …, and I…*" },
        { label: "One or two specifics", hint: "*I've…* / *Before this, I…* (numbers, places)" },
        { label: "Interest or goal", hint: "*I'm learning… / I'd like to…*" },
        { label: "Friendly end", hint: "*I look forward to…*" },
      ],
      checklist: ["I started with who I am and what I do now.", "I gave at least one specific fact, not just adjectives.", "I mentioned an interest or goal.", "No *Myself …*, no *I am having … experience*."],
      model: ["Hi everyone, I'm Joel, and I've just joined the accounts team. Before this, I worked for two years at a small export company in Aluva, where I handled payments for about forty suppliers. I'm studying for my CMA exams in the evenings, so I may ask lots of questions about costing! Outside work, I play football on Sundays. I look forward to working with you all."],
    },
    teach: {
      prompt: "Teach it: how do you write a short bio about yourself?",
      model: "Start with who you are and what you do now, then give one or two specific facts, like how long you've worked somewhere or something you've achieved, instead of a list of adjectives such as hard-working and sincere. Add an interest or goal, and in a message end with a friendly line. Use I for messages and profiles, and your full name with she, he or they for event programmes and websites. Say I'm Anu, not Myself Anu.",
    },
    exam: {
      sort: { question: "Fact or just an adjective?", columns: ["specific fact", "just an adjective"], rows: [["I've taught for six years.", 0], ["I am dedicated.", 1], ["I led a team of eight.", 0], ["I am sincere and honest.", 1]], why: "Facts show; adjectives only tell." },
      tap: { question: "Tap the translation habit.", text: "[Myself Deepa], and I work in the HR team.", why: "*I'm Deepa*." },
      fix: { question: "Correct the sentence and type it: *I am having 5 years experience in sales.*", answers: ["I have 5 years' experience in sales.", "I have five years' experience in sales.", "I have 5 years of experience in sales.", "I have five years of experience in sales.", "I've got five years' experience in sales.", "I have five years experience in sales.", "I have 5 years experience in sales."], why: "*I have five years' experience*.", format: "sentence" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "written-bio.p-start",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best first line in a message to a new team?",
      "options": [
        {
          "text": "Myself Arjun from design.",
          "feedback": "A translation habit."
        },
        {
          "text": "Hi everyone, I'm Arjun, and I've just joined the design team.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I am Arjun only.",
          "feedback": "Not natural."
        },
        {
          "text": "Arjun here, myself.",
          "feedback": "Not natural."
        }
      ]
    },
    {
      "id": "written-bio.p-fact",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which line shows you're reliable?",
      "options": [
        {
          "text": "I haven't missed a deadline in two years.",
          "correct": true,
          "feedback": "Yes: a fact."
        },
        {
          "text": "I am very reliable.",
          "feedback": "Telling, not showing."
        },
        {
          "text": "I am sincere.",
          "feedback": "An adjective."
        },
        {
          "text": "I am a good worker.",
          "feedback": "Vague."
        }
      ]
    },
    {
      "id": "written-bio.p-third",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Where would you write a bio in the third person (*Asha Varghese teaches…*)?",
      "options": [
        {
          "text": "an event programme",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a chat with a colleague",
          "feedback": "Use I."
        },
        {
          "text": "a WhatsApp group hello",
          "feedback": "Use I."
        },
        {
          "text": "a message to your new team",
          "feedback": "Use I."
        }
      ]
    },
    {
      "id": "written-bio.p-native",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Most natural?",
      "options": [
        {
          "text": "I'm from Palakkad.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "My native place is Palakkad.",
          "feedback": "Translated."
        },
        {
          "text": "I am belonging to Palakkad.",
          "feedback": "Not natural."
        },
        {
          "text": "My native is Palakkad.",
          "feedback": "Not natural."
        }
      ]
    },
    {
      "id": "written-bio.p-length",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "How long should a short bio for a team message be?",
      "options": [
        {
          "text": "ten paragraphs",
          "feedback": "Too long."
        },
        {
          "text": "a full page",
          "feedback": "Too long."
        },
        {
          "text": "three or four sentences",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "one word",
          "feedback": "Too short."
        }
      ]
    },
    {
      "id": "written-bio.p-end",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A friendly last line for a message to a new team?",
      "options": [
        {
          "text": "That's all about myself.",
          "feedback": "Not natural."
        },
        {
          "text": "Please obey me.",
          "feedback": "No."
        },
        {
          "text": "Kindly cooperate with me.",
          "feedback": "Sounds odd."
        },
        {
          "text": "I look forward to working with you all.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "written-bio.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the translation habit.",
      "text": "Hello all, [myself Rinu], the new accountant.",
      "explanation": "*I'm Rinu*.",
      "form": "tap"
    },
    {
      "id": "written-bio.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the specific fact.",
      "text": "I'm a teacher. [I've taught science for six years.] I enjoy it.",
      "explanation": "A fact.",
      "form": "tap"
    },
    {
      "id": "written-bio.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the list of adjectives.",
      "text": "I'm Sunil. [I am hard-working, sincere and dedicated.] I work in sales.",
      "explanation": "Show with facts instead.",
      "form": "tap"
    },
    {
      "id": "written-bio.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the translated phrase.",
      "text": "[My native place is] Thrissur, but I live in Kochi now.",
      "explanation": "*I'm from Thrissur*.",
      "form": "tap"
    },
    {
      "id": "written-bio.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong verb form.",
      "text": "[I am having] four years' experience in banking.",
      "explanation": "*I have*.",
      "form": "tap"
    },
    {
      "id": "written-bio.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that should change in a programme bio about Arun.",
      "text": "Arun Mathew is a chef in Kochi. [I] have cooked for over 500 weddings.",
      "explanation": "Third person: *He has…*",
      "form": "tap"
    },
    {
      "id": "written-bio.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "First person or third person?",
      "columns": [
        "I (first person)",
        "she / he (third person)"
      ],
      "rows": [
        {
          "label": "message to a new team",
          "answer": [
            0
          ]
        },
        {
          "label": "event programme",
          "answer": [
            1
          ]
        },
        {
          "label": "course group hello",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Where the bio is used.",
      "form": "table"
    },
    {
      "id": "written-bio.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Fact or adjective?",
      "columns": [
        "fact",
        "adjective"
      ],
      "rows": [
        {
          "label": "I trained 20 volunteers.",
          "answer": [
            0
          ]
        },
        {
          "label": "I am dynamic.",
          "answer": [
            1
          ]
        },
        {
          "label": "I speak four languages.",
          "answer": [
            0
          ]
        },
        {
          "label": "I am hard-working.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Show, don't list.",
      "form": "table"
    },
    {
      "id": "written-bio.p-sort-d",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Which part of a bio?",
      "columns": [
        "who and what now",
        "specific fact",
        "interest or goal"
      ],
      "rows": [
        {
          "label": "I'm Sana, a pharmacist in Kollam.",
          "answer": [
            0
          ]
        },
        {
          "label": "I've managed the night counter for three years.",
          "answer": [
            1
          ]
        },
        {
          "label": "I'm studying to become a clinical pharmacist.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "The parts of a bio.",
      "form": "table"
    },
    {
      "id": "written-bio.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *Myself Rahul.*",
      "fields": [
        {
          "answers": [
            "I'm Rahul.",
            "My name is Rahul.",
            "I am Rahul."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*I'm Rahul*.",
      "form": "fix"
    },
    {
      "id": "written-bio.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I look forward to working with you all."
      ],
      "explanation": "A friendly end.",
      "form": "fix"
    },
    {
      "id": "written-bio.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *My native place is Kannur.*",
      "fields": [
        {
          "answers": [
            "I'm from Kannur.",
            "I am from Kannur.",
            "I come from Kannur."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*I'm from…*",
      "form": "fix"
    },
    {
      "id": "written-bio.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *Presently I am working in Infopark.*",
      "fields": [
        {
          "answers": [
            "I work at Infopark.",
            "I work in Infopark.",
            "I'm currently working at Infopark.",
            "I'm currently working in Infopark.",
            "I currently work at Infopark.",
            "I currently work in Infopark.",
            "I am currently working at Infopark."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*I work at…*",
      "form": "fix"
    },
    {
      "id": "written-bio.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "I have five years' experience in sales."
      ],
      "explanation": "*I have … experience*.",
      "form": "fix"
    },
    {
      "id": "written-bio.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Change to the third person and type it: *I have worked as a nurse for ten years.* (Meena)",
      "fields": [
        {
          "answers": [
            "Meena has worked as a nurse for ten years.",
            "Meena has worked as a nurse for 10 years."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Name first, then *has*.",
      "form": "fix"
    },
    {
      "id": "written-bio.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What goes in a short bio? [2]",
      "modelAnswer": "Who you are and what you do now.\nOne or two specific facts, and an interest or goal.",
      "form": "short"
    },
    {
      "id": "written-bio.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "When do you use I, and when she or he, in a bio? [2]",
      "modelAnswer": "Use I in messages, profiles and course groups.\nUse your name and she or he in event programmes and websites.",
      "form": "short"
    },
    {
      "id": "written-bio.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Improve this line and explain why: *I am hard-working, sincere and dedicated.* [3]",
      "modelAnswer": "Adjectives only tell the reader and can't be checked.\nA specific fact shows the same thing.\nFor example: I haven't missed a deadline in two years.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

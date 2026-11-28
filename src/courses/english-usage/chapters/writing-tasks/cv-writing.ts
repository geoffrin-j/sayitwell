import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 23 (Writing for real life). A CV: sections, action verbs, what to leave out.

export const cvWriting: Topic = {
  id: "cv-writing",
  ...usageLesson("cv-writing", {
    title: "A CV that gets read",
    summary: "Writing a one- or two-page CV a busy employer can scan in thirty seconds: the sections in order (name and contact, a short profile, experience, education, skills); newest first; bullet points that start with an action verb (managed, trained, reduced, built) and give a result with a number; what to leave out (father's name, religion, a declaration, a photo unless asked, objectives about growth); keeping tense and format consistent; and writing your own experience bullet points.",
    workshop: "Read a sample CV, fix weak lines, then write your own bullet points.",
    notes: [
      {
        heading: "The sections, in order",
        text: "1. **Name and contact:** phone, email, town (no full address needed).\n2. **Profile:** two or three lines: who you are, your experience, what you're looking for.\n3. **Experience:** newest job first: job title, company, town, dates, then 3–5 bullet points.\n4. **Education:** newest first.\n5. **Skills:** languages, software, licences.\nOne page is ideal early in your career; two pages at most.",
      },
      {
        heading: "Bullet points: action verb + result",
        text: "Start each bullet with an **action verb** and add a **result**, with a number if you can:\n- *Responsible for billing.* → **Managed billing for 120 customers a month.**\n- *Did training.* → **Trained six new sales staff in their first month.**\n- *Worked on reducing errors.* → **Reduced stock errors by 30% with a new checklist.**\nUseful verbs: managed, led, trained, built, reduced, increased, organised, handled, set up, solved.",
      },
      {
        heading: "What to leave out",
        tone: "mistake",
        text: "- Father's name, religion, caste, marital status, date of birth: not needed, and they invite bias.\n- *Declaration: I hereby declare that the above information is true…*: an old habit; leave it out.\n- *Objective: To work in a challenging environment for my growth.*: says nothing; use a profile instead.\n- A photo, unless the job advert asks for one.\n- Long lists of adjectives (*hard-working, dynamic, sincere*).",
      },
      {
        heading: "Keep it consistent",
        tone: "tip",
        text: "Past tense for past jobs (*managed*), present for your current job (*manage*). Same date style everywhere (*Jun 2022 – Mar 2024*). Same font and spacing. Then proofread it twice (lesson 23.1): one mistake on a CV costs more than one anywhere else.",
      },
    ],
    sheet: {
      definitions: [
        { term: "profile", meaning: "Two or three lines at the top: who, experience, what you want." },
        { term: "action verb", meaning: "managed, trained, reduced, built…" },
        { term: "newest first", meaning: "Latest job and qualification at the top." },
      ],
      points: ["Contact, profile, experience, education, skills.", "Bullets: action verb + result + number.", "One page early on; two at most."],
      mistakes: ["Responsible for…", "father's name, religion, declaration", "an empty objective", "mixed tenses and date styles"],
      tip: "For each bullet, ask: so what? Then add the result.",
    },
    read: {
      label: "Sample CV",
      title: "Reshma Iqbal",
      intro: "Read the first part of a sample CV. Notice how each bullet point starts.",
      text: "Reshma Iqbal\nThrissur · 94460 18735 · reshma.iqbal@example.com\n\nProfile\nStore supervisor with five years' experience in retail, including two years leading a team of eight. Looking for an assistant manager role in a growing supermarket chain.\n\nExperience\nStore Supervisor, FreshCart Supermarket, Thrissur (Apr 2022 – present)\n• Lead a team of eight on two shifts.\n• Cut weekly stock losses by 25% with a daily shelf check.\n• Trained ten new staff on billing and customer service.\n\nSales Assistant, City Mart, Thrissur (Jun 2019 – Mar 2022)\n• Handled billing for about 200 customers a day.\n• Set up a home-delivery list that grew to 150 regular customers.\n\nEducation\nB.Com, St Joseph's College, Thrissur (2019)\n\nSkills\nMalayalam, English, Hindi · Tally · MS Excel · two-wheeler licence",
    },
    choose: [
      { name: "action", question: "How does each bullet point start?", right: ["with an action verb", "Yes: lead, cut, trained, handled, set up."], wrong: [["with I", "No: bullets skip I."], ["with Responsible for", "That's the weak version."], ["with a date", "Dates go with the job title."]] },
      { name: "result", question: "Which bullet gives a result with a number?", right: ["Cut weekly stock losses by 25% with a daily shelf check.", "Yes."], wrong: [["Store Supervisor, FreshCart Supermarket", "A job title."], ["Malayalam, English, Hindi", "Skills."], ["Lead a team.", "No number or result."]] },
      { name: "leave", question: "What is missing from the sample CV, rightly?", right: ["father's name, religion and a declaration", "Yes: leave them out."], wrong: [["her phone number", "That's there, and it's needed."], ["her education", "It's there."], ["her experience", "It's there."]] },
    ],
    write: {
      task: "Write a short **Experience** section (50–100 words) for a job you've done, or for this one: *Billing assistant at a pharmacy in Kochi for two years*. Give the job title, the place and the dates, then **three bullet points**, each starting with an action verb and ending with a result (use a number where you can). Put each bullet on its own line, starting with •.",
      target: [50, 100],
      frame: [
        { label: "Title line", hint: "*Billing Assistant, CarePlus Pharmacy, Kochi (Jul 2023 – present)*" },
        { label: "Bullet 1", hint: "action verb + what + how many" },
        { label: "Bullet 2", hint: "something you improved or set up" },
        { label: "Bullet 3", hint: "people you helped or trained" },
      ],
      parts: [
        { label: "Action verbs", pattern: /\b(?:managed?|led|lead|trained?|built|reduced?|cut|increased?|organised|organized|handled?|set up|solved?|improved?|created?|served?|kept|checked)\b/i, missing: "No action verbs found: start each bullet with one, such as *Handled*, *Trained* or *Reduced*." },
        { label: "A number", pattern: /\d/, missing: "No numbers found: add one to show the result (*200 customers a day*, *by 20%*)." },
      ],
      checklist: ["A title line with job, place and dates.", "Three bullets, each starting with an action verb.", "Each bullet shows a result; at least one has a number.", "No *Responsible for…*; tenses match (past jobs in past tense)."],
      model: ["Billing Assistant, CarePlus Pharmacy, Kochi (Jul 2023 – present)", "• Handle billing and payments for about 150 customers a day.", "• Reduced billing errors by 20% by checking every bill against the prescription.", "• Set up a WhatsApp reminder list for 300 regular customers who need monthly medicines.", "• Trained two new assistants on the billing software."],
    },
    teach: {
      prompt: "Teach it: how do you write a CV that gets read?",
      model: "Keep it to one or two pages with clear sections: name and contact, a short profile, experience, education and skills, newest first. Write experience as bullet points that start with an action verb like managed, trained or reduced, and end with a result, with a number where you can. Leave out the father's name, religion, a declaration, an empty objective and a photo unless it's asked for. Keep tenses and date styles consistent, and proofread it twice.",
    },
    exam: {
      sort: { question: "Keep or leave out?", columns: ["keep", "leave out"], rows: [["phone number and email", 0], ["father's name", 1], ["Declaration: I hereby declare…", 1], ["a short profile", 0]], why: "Only what helps the employer decide." },
      tap: { question: "Tap the weak start of the bullet point.", text: "• [Responsible for] customer complaints.", why: "Use an action verb: *Handled about 30 complaints a week.*" },
      fix: { question: "Rewrite with an action verb and type it: *Responsible for training new staff.* (start with *Trained*, add *six*)", answers: ["Trained six new staff.", "Trained six new staff members.", "Trained 6 new staff.", "Trained six new members of staff."], why: "Action verb + number.", format: "sentence" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "cv-writing.p-order",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which order is usual for a CV?",
      "options": [
        {
          "text": "declaration, father's name, education",
          "feedback": "Leave those out."
        },
        {
          "text": "contact, profile, experience, education, skills",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "hobbies, education, contact",
          "feedback": "Contact first."
        },
        {
          "text": "skills, contact, profile",
          "feedback": "Contact first."
        }
      ]
    },
    {
      "id": "cv-writing.p-newest",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which job goes first in the Experience section?",
      "options": [
        {
          "text": "the newest one",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "the shortest one",
          "feedback": "No."
        },
        {
          "text": "the oldest one",
          "feedback": "Newest first."
        },
        {
          "text": "any of them",
          "feedback": "Newest first."
        }
      ]
    },
    {
      "id": "cv-writing.p-verb",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which bullet starts best?",
      "options": [
        {
          "text": "Responsible for a team.",
          "feedback": "Weak start."
        },
        {
          "text": "Managed a team of five.",
          "correct": true,
          "feedback": "Yes: an action verb."
        },
        {
          "text": "Team was there.",
          "feedback": "Says nothing."
        },
        {
          "text": "I was having a team.",
          "feedback": "Not natural."
        }
      ]
    },
    {
      "id": "cv-writing.p-leave",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which should you leave out of a CV?",
      "options": [
        {
          "text": "your email address",
          "feedback": "Keep it."
        },
        {
          "text": "your experience",
          "feedback": "Keep it."
        },
        {
          "text": "your skills",
          "feedback": "Keep it."
        },
        {
          "text": "Declaration: I hereby declare that…",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "cv-writing.p-length",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "How long should a CV be early in your career?",
      "options": [
        {
          "text": "as long as possible",
          "feedback": "Shorter is better."
        },
        {
          "text": "half a line",
          "feedback": "Too short."
        },
        {
          "text": "one page",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "five pages",
          "feedback": "Too long."
        }
      ]
    },
    {
      "id": "cv-writing.p-tense",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "You still work at your current job. Which bullet fits?",
      "options": [
        {
          "text": "Managing billing was done.",
          "feedback": "Not natural."
        },
        {
          "text": "Manage billing for 80 customers a day.",
          "correct": true,
          "feedback": "Yes: present tense for the current job."
        },
        {
          "text": "Managed billing for 80 customers a day.",
          "feedback": "Past tense is for past jobs."
        },
        {
          "text": "Will manage billing.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "cv-writing.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the action verb.",
      "text": "• [Trained] eight new staff on the billing software.",
      "explanation": "An action verb.",
      "form": "tap"
    },
    {
      "id": "cv-writing.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the result.",
      "text": "• Set up a new filing system, [cutting search time by half].",
      "explanation": "The result.",
      "form": "tap"
    },
    {
      "id": "cv-writing.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the weak start.",
      "text": "• [Responsible for] stock and orders.",
      "explanation": "Use an action verb.",
      "form": "tap"
    },
    {
      "id": "cv-writing.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap what to leave out.",
      "text": "Phone: 94470 12345 · [Religion: Hindu] · Email: anu@example.com",
      "explanation": "Not needed.",
      "form": "tap"
    },
    {
      "id": "cv-writing.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the empty objective.",
      "text": "[Objective: To work in a challenging environment for my growth.]",
      "explanation": "Use a profile instead.",
      "form": "tap"
    },
    {
      "id": "cv-writing.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the bullet with the wrong tense for a past job.",
      "text": "Sales Assistant, 2019–2022: • Handled billing. • [Manage the counter.]",
      "explanation": "Past job: *Managed*.",
      "form": "tap"
    },
    {
      "id": "cv-writing.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Keep or leave out?",
      "columns": [
        "keep",
        "leave out"
      ],
      "rows": [
        {
          "label": "email address",
          "answer": [
            0
          ]
        },
        {
          "label": "father's name",
          "answer": [
            1
          ]
        },
        {
          "label": "skills",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Only what helps.",
      "form": "table"
    },
    {
      "id": "cv-writing.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Strong or weak bullet?",
      "columns": [
        "strong",
        "weak"
      ],
      "rows": [
        {
          "label": "Reduced complaints by 40%.",
          "answer": [
            0
          ]
        },
        {
          "label": "Responsible for complaints.",
          "answer": [
            1
          ]
        },
        {
          "label": "Trained six new drivers.",
          "answer": [
            0
          ]
        },
        {
          "label": "Did various works.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Action verb + result.",
      "form": "table"
    },
    {
      "id": "cv-writing.p-sort-d",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Which section?",
      "columns": [
        "profile",
        "experience",
        "skills"
      ],
      "rows": [
        {
          "label": "Accountant with four years' experience in retail.",
          "answer": [
            0
          ]
        },
        {
          "label": "Prepared monthly GST returns for 30 clients.",
          "answer": [
            1
          ]
        },
        {
          "label": "Tally, Excel, Malayalam, English",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Sections of a CV.",
      "form": "table"
    },
    {
      "id": "cv-writing.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the CV section that comes right after contact details (one word).",
      "fields": [
        {
          "answers": [
            "Profile",
            "profile"
          ],
          "format": "text"
        }
      ],
      "explanation": "A short profile.",
      "form": "fix"
    },
    {
      "id": "cv-writing.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Managed a team of six sales staff."
      ],
      "explanation": "An action verb first.",
      "form": "fix"
    },
    {
      "id": "cv-writing.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Rewrite with an action verb and type it: *Responsible for handling customer calls.* (start with *Handled*, add *about 60 a day*)",
      "fields": [
        {
          "answers": [
            "Handled about 60 customer calls a day.",
            "Handled about sixty customer calls a day.",
            "Handled customer calls, about 60 a day."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Action verb + number.",
      "form": "fix"
    },
    {
      "id": "cv-writing.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Change to past tense for a past job and type it: *Manage the store's accounts.*",
      "fields": [
        {
          "answers": [
            "Managed the store's accounts."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Past job, past tense.",
      "form": "fix"
    },
    {
      "id": "cv-writing.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Reduced stock errors by 30% in six months."
      ],
      "explanation": "Action verb + result.",
      "form": "fix"
    },
    {
      "id": "cv-writing.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Add a result and type it: *Started a WhatsApp list for customers.* (it grew to 200 customers)",
      "fields": [
        {
          "answers": [
            "Started a WhatsApp list that grew to 200 customers.",
            "Set up a WhatsApp list that grew to 200 customers.",
            "Started a WhatsApp list for customers that grew to 200.",
            "Started a WhatsApp list for customers, which grew to 200."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Add the result.",
      "form": "fix"
    },
    {
      "id": "cv-writing.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What are the main sections of a CV, in order? [2]",
      "modelAnswer": "Name and contact details, then a short profile.\nThen experience, education and skills, newest first.",
      "form": "short"
    },
    {
      "id": "cv-writing.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How do you make a CV bullet point strong? [2]",
      "modelAnswer": "Start it with an action verb like managed or trained.\nEnd with a result, using a number where you can.",
      "form": "short"
    },
    {
      "id": "cv-writing.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Name three things to leave out of a CV and say why. [3]",
      "modelAnswer": "Father's name, religion and date of birth are not needed.\nA declaration and an empty objective say nothing useful.\nThey take space and can invite bias.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

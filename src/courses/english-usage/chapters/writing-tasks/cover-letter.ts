import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 23 (Writing for real life). A cover letter or application email.

export const coverLetter: Topic = {
  id: "cover-letter",
  ...usageLesson("cover-letter", {
    title: "A cover letter or application email",
    summary: "Writing a short cover letter or application email that makes an employer open your CV: the job you're applying for and where you saw it; why you fit, with two or three specific matches between the advert and your experience; why this company; a confident close that asks for an interview; one page or less; avoiding copied templates (I am writing to apply for the post of… I am a hard-working and dynamic person…); and writing your own application email for an advert.",
    workshop: "Read an advert and a model application, then write your own.",
    notes: [
      {
        heading: "Four short paragraphs",
        text: "1. **The job:** *I'd like to apply for the Front Office Executive role advertised on your website.*\n2. **Why you fit:** two or three things from the advert, each matched with your experience.\n3. **Why them:** one honest line about the company.\n4. **Close:** *I've attached my CV and would welcome the chance to discuss the role.*\nUnder 250 words. Employers read dozens; short wins.",
      },
      {
        heading: "Match the advert",
        text: "Read the advert and pick its two or three most important needs. Answer each with a fact:\n- Advert: *experience handling customers* → **For two years I handled check-ins for about 60 guests a day at a 40-room hotel.**\n- Advert: *good English and Hindi* → **I speak English, Hindi and Malayalam, and I often help guests from North India.**",
      },
      {
        heading: "Template phrases to avoid",
        tone: "mistake",
        text: "Employers have read these thousands of times:\n- *I am a hard-working, dynamic and result-oriented person.* → one fact instead.\n- *I came to know about the vacancy through a reliable source.* → **I saw the role on…**\n- *I assure you that I will put my best efforts.* → **I'd welcome the chance to…**\n- *Kindly consider my application favourably.* → **Thank you for considering my application.**",
      },
      {
        heading: "Email or letter?",
        tone: "tip",
        text: "If you apply by email, the email **is** the cover letter: keep it in the body, not as a second attachment. Subject line: *Application: Front Office Executive – Neha Paul*. Attach the CV as a PDF with your name in the file name.",
      },
    ],
    sheet: {
      definitions: [
        { term: "I'd like to apply for…", meaning: "The job, first." },
        { term: "match the advert", meaning: "Each need answered with a fact from your experience." },
        { term: "I'd welcome the chance to discuss…", meaning: "A confident close." },
      ],
      points: ["The job, why you fit, why them, close.", "Two or three specific matches.", "Under 250 words."],
      mistakes: ["hard-working and dynamic", "through a reliable source", "kindly consider favourably", "copying a template"],
      tip: "Underline the advert's three main needs before you write.",
    },
    read: {
      label: "Advert and application",
      title: "Front Office Executive, Lakeview Residency, Kumarakom",
      intro: "Read the advert, then the application. Notice how each need in the advert is answered.",
      text: "ADVERT: Front Office Executive. We need someone with at least one year of front desk experience, good spoken English and Hindi, and basic computer skills. Shifts include weekends.\n\nSubject: Application: Front Office Executive – Neha Paul\n\nDear Hiring Manager,\n\nI'd like to apply for the Front Office Executive role advertised on your website.\n\nFor the last two years, I have worked at the front desk of Green Leaf Homestay in Alappuzha, where I handle check-ins for up to 40 guests a day and manage bookings on eZee software. I speak English, Hindi and Malayalam, and I'm often the person guests from North India ask for. I'm happy to work weekend shifts.\n\nI'm especially keen to work at Lakeview Residency because of its reputation for warm service, which I've read about in many guest reviews.\n\nI've attached my CV and would welcome the chance to discuss the role.\n\nKind regards,\nNeha Paul\n97452 60183",
    },
    choose: [
      { name: "match", question: "How does Neha answer *basic computer skills* from the advert?", right: ["She manages bookings on eZee software.", "Yes: a specific fact."], wrong: [["She says she is good with computers.", "She gives a fact instead."], ["She doesn't mention it.", "She does."], ["She attaches a certificate.", "No."]] },
      { name: "close", question: "Which closing line is strongest?", right: ["I've attached my CV and would welcome the chance to discuss the role.", "Yes: confident and polite."], wrong: [["Kindly consider my application favourably.", "A template phrase."], ["I assure you I will put my best efforts.", "A template phrase."], ["Please give me a chance, sir.", "Sounds like begging."]] },
      { name: "template", question: "Which sentence sounds copied from a template?", right: ["I am a hard-working, dynamic and result-oriented person.", "Yes: adjectives with no facts."], wrong: [["I speak English, Hindi and Malayalam.", "A fact."], ["I'm happy to work weekend shifts.", "Answers the advert."], ["I handle check-ins for up to 40 guests a day.", "A fact."]] },
    ],
    write: {
      ideas: "request",
      task: "Write an application email (100–170 words) for this advert: *Customer Support Associate, Brightline Telecom, Kochi. Needs: good spoken English, patience with customers, basic computer skills. Night shifts possible.* Use your own experience, or invent some. Match **each** need with a fact.",
      target: [100, 170],
      work: true,
      frame: [
        { label: "The job", hint: "*I'd like to apply for the … role advertised on …*" },
        { label: "Why you fit", hint: "each need → a fact: English, patience, computers, shifts" },
        { label: "Why them", hint: "one honest line about the company" },
        { label: "Close", hint: "*I've attached my CV and would welcome the chance to discuss the role.*" },
      ],
      parts: [
        { label: "The job", pattern: /\bapply(?:ing)? for\b/i, missing: "Say which job you're applying for in the first line: *I'd like to apply for the … role.*" },
        { label: "A fact with a number", pattern: /\d/, missing: "No numbers found: one fact with a number (*about 50 calls a day*, *two years*) makes the match believable." },
        { label: "The CV", pattern: /\b(?:CV|résumé|resume)\b/i, missing: "Mention your attached CV in the close." },
      ],
      checklist: ["The first line says which job and where I saw it.", "Each need in the advert is matched with a fact.", "One line on why this company.", "A confident close (no *kindly consider*, no begging).", "No template adjectives (*dynamic*, *result-oriented*)."],
      model: ["Dear Hiring Manager,", "I'd like to apply for the Customer Support Associate role advertised on Naukri.", "For the past 18 months, I have worked in the service centre of a mobile shop in Ernakulam. I explain plans and solve problems for about 50 customers a day, mostly in English and Malayalam. Many arrive upset about bills, and I've learnt to listen first and stay calm. I use Excel and our billing software daily, and I'm comfortable with night shifts.", "I'm keen to join Brightline because I've used your service at home for years and know how much good support matters to customers.", "I've attached my CV and would welcome the chance to discuss the role.", "Kind regards,\nVishnu Prasad"],
    },
    teach: {
      prompt: "Teach it: how do you write a cover letter or application email?",
      model: "Keep it under 250 words in four short paragraphs. First say which job you're applying for and where you saw it. Then pick the advert's two or three main needs and answer each with a specific fact from your experience, with numbers where you can. Add one honest line on why this company. Close confidently by mentioning your attached CV and saying you'd welcome the chance to discuss the role. Avoid template phrases like hard-working and dynamic or kindly consider my application favourably.",
    },
    exam: {
      sort: { question: "A fact, or a template phrase?", columns: ["specific fact", "template phrase"], rows: [["I handled 60 calls a day.", 0], ["I am dynamic and result-oriented.", 1], ["I came to know about the vacancy through a reliable source.", 1], ["I've used Tally for three years.", 0]], why: "Facts persuade; templates are skipped." },
      tap: { question: "Tap the template phrase.", text: "I've attached my CV. [Kindly consider my application favourably.]", why: "*Thank you for considering my application.*" },
      fix: { question: "Make it direct and type it: *I came to know about the vacancy through a reliable source.* (you saw it on LinkedIn)", answers: ["I saw the vacancy on LinkedIn.", "I saw the role on LinkedIn.", "I saw the job on LinkedIn.", "I saw the vacancy advertised on LinkedIn.", "I saw the role advertised on LinkedIn.", "I saw the job advertised on LinkedIn.", "I saw the post on LinkedIn."], why: "Say where you saw it.", format: "sentence" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "cover-letter.p-first",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What should the first line of an application email do?",
      "options": [
        {
          "text": "say which job you're applying for and where you saw it",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "apologise for writing",
          "feedback": "No."
        },
        {
          "text": "describe your childhood",
          "feedback": "No."
        },
        {
          "text": "list your adjectives",
          "feedback": "Facts later."
        }
      ]
    },
    {
      "id": "cover-letter.p-length",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How long should a cover letter be?",
      "options": [
        {
          "text": "as long as your CV",
          "feedback": "Shorter."
        },
        {
          "text": "three pages",
          "feedback": "Too long."
        },
        {
          "text": "one line",
          "feedback": "Too short."
        },
        {
          "text": "under 250 words",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "cover-letter.p-matchq",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The advert asks for *Excel skills*. Best answer?",
      "options": [
        {
          "text": "Excel is easy.",
          "feedback": "Says nothing."
        },
        {
          "text": "I prepare weekly sales reports in Excel for 12 branches.",
          "correct": true,
          "feedback": "Yes: a fact."
        },
        {
          "text": "I am excellent in Excel.",
          "feedback": "Telling, not showing."
        },
        {
          "text": "I know computers.",
          "feedback": "Vague."
        }
      ]
    },
    {
      "id": "cover-letter.p-why",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which line best explains why you want this company?",
      "options": [
        {
          "text": "Your company is a good company.",
          "feedback": "Vague."
        },
        {
          "text": "I've used your app for years and like how simple you keep it.",
          "correct": true,
          "feedback": "Yes: honest and specific."
        },
        {
          "text": "I need any job.",
          "feedback": "Not persuasive."
        },
        {
          "text": "Because of salary only.",
          "feedback": "Not a good reason to give."
        }
      ]
    },
    {
      "id": "cover-letter.p-source",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Most natural way to say where you saw the job?",
      "options": [
        {
          "text": "I saw the role advertised on your website.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Somebody told the vacancy.",
          "feedback": "Not natural."
        },
        {
          "text": "By the grace of God I saw it.",
          "feedback": "Not for a cover letter."
        },
        {
          "text": "I came to know about the vacancy through a reliable source.",
          "feedback": "A template phrase."
        }
      ]
    },
    {
      "id": "cover-letter.p-email",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Applying by email, where does the cover letter go?",
      "options": [
        {
          "text": "nowhere",
          "feedback": "It's needed."
        },
        {
          "text": "as a second attachment only",
          "feedback": "Put it in the body."
        },
        {
          "text": "in the body of the email",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "in the subject line",
          "feedback": "Too long."
        }
      ]
    },
    {
      "id": "cover-letter.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the job title.",
      "text": "I'd like to apply for the [Junior Accountant] role advertised on Naukri.",
      "explanation": "The job.",
      "form": "tap"
    },
    {
      "id": "cover-letter.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap where the job was seen.",
      "text": "I'd like to apply for the Driver role [advertised in the Mathrubhumi].",
      "explanation": "Where you saw it.",
      "form": "tap"
    },
    {
      "id": "cover-letter.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the template phrase.",
      "text": "[I am a dynamic and result-oriented person.] I have three years in sales.",
      "explanation": "One fact instead.",
      "form": "tap"
    },
    {
      "id": "cover-letter.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the fact that matches *good with customers*.",
      "text": "[I handled about 70 customers a day at the counter.] I enjoy the work.",
      "explanation": "A fact.",
      "form": "tap"
    },
    {
      "id": "cover-letter.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the begging tone.",
      "text": "I've attached my CV. [Please give me one chance, sir.]",
      "explanation": "*I'd welcome the chance to discuss the role.*",
      "form": "tap"
    },
    {
      "id": "cover-letter.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the old template phrase.",
      "text": "Thank you for your time. [Kindly consider my application favourably.]",
      "explanation": "*Thank you for considering my application.*",
      "form": "tap"
    },
    {
      "id": "cover-letter.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Fact or template?",
      "columns": [
        "fact",
        "template"
      ],
      "rows": [
        {
          "label": "I've driven heavy vehicles for eight years.",
          "answer": [
            0
          ]
        },
        {
          "label": "I am hard-working and dynamic.",
          "answer": [
            1
          ]
        },
        {
          "label": "I speak Tamil and Hindi.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Facts persuade.",
      "form": "table"
    },
    {
      "id": "cover-letter.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which paragraph?",
      "columns": [
        "the job",
        "why you fit",
        "close"
      ],
      "rows": [
        {
          "label": "I'd like to apply for the Teacher role.",
          "answer": [
            0
          ]
        },
        {
          "label": "I've taught Class 6–8 science for four years.",
          "answer": [
            1
          ]
        },
        {
          "label": "I've attached my CV.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "The shape of the letter.",
      "form": "table"
    },
    {
      "id": "cover-letter.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Confident or weak close?",
      "columns": [
        "confident",
        "weak"
      ],
      "rows": [
        {
          "label": "I'd welcome the chance to discuss the role.",
          "answer": [
            0
          ]
        },
        {
          "label": "I assure you I will put my best efforts.",
          "answer": [
            1
          ]
        },
        {
          "label": "Thank you for considering my application.",
          "answer": [
            0
          ]
        },
        {
          "label": "Please give me a chance.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Confident, not begging.",
      "form": "table"
    },
    {
      "id": "cover-letter.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Complete and type it: *I'd like to ___ for the Sales Executive role.*",
      "fields": [
        {
          "answers": [
            "I'd like to apply for the Sales Executive role."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*apply for*.",
      "form": "fix"
    },
    {
      "id": "cover-letter.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I've attached my CV for your review."
      ],
      "explanation": "Mention the CV.",
      "form": "fix"
    },
    {
      "id": "cover-letter.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it modern and type it: *Kindly consider my application favourably.*",
      "fields": [
        {
          "answers": [
            "Thank you for considering my application.",
            "Thank you for considering my application!"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Thank you for considering…*",
      "form": "fix"
    },
    {
      "id": "cover-letter.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it confident and type it: *I assure you that I will put my best efforts.*",
      "fields": [
        {
          "answers": [
            "I'd welcome the chance to discuss the role.",
            "I would welcome the chance to discuss the role.",
            "I'd welcome the chance to discuss the role with you.",
            "I would welcome the chance to discuss the role with you."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "A confident close.",
      "form": "fix"
    },
    {
      "id": "cover-letter.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "I'd welcome the chance to discuss the role."
      ],
      "explanation": "A confident close.",
      "form": "fix"
    },
    {
      "id": "cover-letter.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it direct and type it: *Herewith I am enclosing my resume for your kind perusal.*",
      "fields": [
        {
          "answers": [
            "I've attached my CV.",
            "I have attached my CV.",
            "Please find my CV attached.",
            "My CV is attached.",
            "I've attached my résumé.",
            "I have attached my résumé.",
            "I've attached my resume.",
            "I have attached my resume.",
            "I've attached my CV for you.",
            "I've attached my CV for your review."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*I've attached my CV.*",
      "form": "fix"
    },
    {
      "id": "cover-letter.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What are the four parts of a cover letter? [2]",
      "modelAnswer": "The job and where you saw it, then why you fit.\nWhy this company, then a confident close.",
      "form": "short"
    },
    {
      "id": "cover-letter.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How do you show you fit the advert? [2]",
      "modelAnswer": "Pick the advert's two or three main needs.\nAnswer each one with a specific fact from your experience.",
      "form": "short"
    },
    {
      "id": "cover-letter.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why should you avoid template phrases in a cover letter? Give an example. [3]",
      "modelAnswer": "Employers have read them thousands of times.\nThey say nothing about you, so they are skipped.\nFor example, I am dynamic and result-oriented.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

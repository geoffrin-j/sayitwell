import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 11 (Reading for real life). Reading forms: what each box asks for.

export const formsReading: Topic = {
  id: "forms",
  ...usageLesson("forms", {
    title: "Forms: what does each box want?",
    summary: "Understanding forms before you fill them: the words forms use (occupation, nominee, marital status, permanent and correspondence address, applicable / N/A, self-attested, in block letters, strike out whichever is not applicable, do not overwrite), the instructions at the top and bottom, and the common mistakes that get a form sent back, with a sample bank account form to read.",
    workshop: "Read the sample form, then answer the questions. The form stays one tap away at the top.",
    notes: [
      {
        heading: "Read the instructions first",
        text: "Forms are sent back for small things. Before you write, read the lines at the **top** and **bottom**:\n- **Fill in BLOCK LETTERS** = capital letters, one per box: A N I L\n- **Do not overwrite** = don't write over a mistake; cross it out neatly and sign next to it, or use a new form\n- **Strike out whichever is not applicable** = cross out the options that aren't true for you (for *Mr / Ms / Mrs*, cross out the two that aren't you)\n- **Fields marked * are mandatory** = you must fill these",
      },
      {
        heading: "Words in the boxes",
        text: "- **occupation** = your job (*teacher*, *student*, *self-employed*, *homemaker*)\n- **marital status** = married, single, divorced, widowed\n- **nominee** = the person who receives the money if something happens to you\n- **permanent address** = your home address; **correspondence address** = where letters should go now\n- **N/A** = not applicable: write it when a box doesn't apply to you\n- **self-attested copy** = a photocopy you've signed to say it's true\n- **DD/MM/YYYY** = day, month, year: 05/03/1998 = 5 March 1998",
      },
      {
        heading: "Before you hand it in",
        tone: "tip",
        text: "Check every box marked *, the date format, your signature in the right place (often more than one), and the documents listed at the end. Take a photo of the filled form for your records.",
      },
    ],
    sheet: {
      definitions: [
        { term: "nominee", meaning: "Receives the money if something happens to you." },
        { term: "correspondence address", meaning: "Where letters should go now." },
        { term: "N/A", meaning: "Not applicable." },
        { term: "self-attested", meaning: "A copy you've signed as true." },
      ],
      points: ["Read the top and bottom instructions first.", "BLOCK LETTERS = capitals.", "DD/MM/YYYY = day first."],
      mistakes: ["writing over mistakes", "leaving * boxes empty", "month first in the date", "missing a second signature"],
      tip: "Fill a photocopy in pencil first, then the real form.",
    },
    read: {
      label: "Sample form",
      title: "Lakeside Bank: savings account opening form",
      intro: "Read this part of a sample bank form. Look at the instructions and what each box asks for.",
      text: "Please fill in BLOCK LETTERS. Do not overwrite. Fields marked * are mandatory.\n\n1. Title*: Mr / Ms / Mrs (strike out whichever is not applicable)\n\n2. Full name*: as in your ID proof\n\n3. Date of birth* (DD/MM/YYYY)\n\n4. Occupation*: Salaried / Self-employed / Student / Homemaker / Retired / Other\n\n5. Marital status: Single / Married / Other\n\n6. Permanent address*\n\n7. Correspondence address (if different from permanent address; otherwise write N/A)\n\n8. Nominee name and relationship to you\n\n9. Signature* (sign inside the box, and again on page 2)\n\nDocuments to attach: one recent passport-size photograph and a self-attested copy of your ID proof and address proof.",
    },
    choose: [
      { name: "letters", question: "How should you write your name on this form?", right: ["in capital letters", "Yes: BLOCK LETTERS."], wrong: [["in joined-up handwriting", "No: block letters."], ["in small letters", "No: capitals."], ["in any style", "The form says block letters."]] },
      { name: "na", question: "Your correspondence address is the same as your permanent address. What do you write in box 7?", right: ["N/A", "Yes: not applicable."], wrong: [["Your address again", "The form says write N/A."], ["Nothing", "Write N/A so they know you read it."], ["Same", "The form asks for N/A."]] },
      { name: "nominee", question: "Who should be your nominee?", right: ["the person who should receive the money if something happens to you", "Yes."], wrong: [["the bank manager", "No."], ["the person who filled the form for you", "No."], ["your employer", "No."]] },
    ],
    teach: {
      prompt: "Teach it: how do you read a form before filling it?",
      model: "Read the instructions at the top and bottom first: block letters means capitals, do not overwrite means don't write over mistakes, and boxes marked with a star are mandatory. Know the box words: occupation is your job, the nominee receives the money if something happens to you, the correspondence address is where letters should go now, and N/A means not applicable. Dates in DD/MM/YYYY put the day first. Check signatures and the documents to attach.",
    },
    exam: {
      sort: { question: "What does each form word mean?", columns: ["your job", "not applicable", "a copy you signed as true"], rows: [["occupation", 0], ["N/A", 1], ["self-attested", 2]], why: "Form words." },
      tap: { question: "Tap the part that tells you which boxes you must fill.", text: "Please use black ink. [Fields marked * are mandatory].", why: "Mandatory = must fill." },
      fix: { question: "Write 7 June 1995 in DD/MM/YYYY and type it.", answers: ["07/06/1995", "7/6/1995", "07/6/1995", "7/06/1995"], why: "Day first: 07/06/1995.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "forms.p-block",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*Fill in BLOCK LETTERS* means:",
      "options": [
        {
          "text": "Leave boxes empty.",
          "feedback": "No."
        },
        {
          "text": "Use capital letters.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Write in joined-up letters.",
          "feedback": "No."
        },
        {
          "text": "Use a block of wood.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "forms.p-occupation",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*Occupation* asks for:",
      "options": [
        {
          "text": "your age",
          "feedback": "No."
        },
        {
          "text": "your religion",
          "feedback": "No."
        },
        {
          "text": "your job",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "your address",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "forms.p-na",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A box asks for your spouse's name, but you're single. What do you write?",
      "options": [
        {
          "text": "Single",
          "feedback": "Use N/A unless the form says otherwise."
        },
        {
          "text": "Nothing",
          "feedback": "Write N/A so they know you read it."
        },
        {
          "text": "N/A",
          "correct": true,
          "feedback": "Yes: not applicable."
        },
        {
          "text": "Your own name",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "forms.p-date",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*Date of birth (DD/MM/YYYY)*. You were born on 9 April 2001. Which is right?",
      "options": [
        {
          "text": "04/09/2001",
          "feedback": "Month first: wrong order."
        },
        {
          "text": "9 Apr",
          "feedback": "Use the format given."
        },
        {
          "text": "2001/04/09",
          "feedback": "Wrong order."
        },
        {
          "text": "09/04/2001",
          "correct": true,
          "feedback": "Yes: day first."
        }
      ]
    },
    {
      "id": "forms.p-attested",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*Attach a self-attested copy of your ID* means:",
      "options": [
        {
          "text": "a photocopy you've signed to say it's true",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a photo of yourself",
          "feedback": "No."
        },
        {
          "text": "a copy signed by a doctor",
          "feedback": "Self-attested: you sign."
        },
        {
          "text": "the original ID",
          "feedback": "A copy."
        }
      ]
    },
    {
      "id": "forms.p-overwrite",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "You made a mistake on a form that says *Do not overwrite*. What's best?",
      "options": [
        {
          "text": "Cross it out neatly and sign next to it, or use a new form.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Write over it darker.",
          "feedback": "That's overwriting."
        },
        {
          "text": "Use correction fluid everywhere.",
          "feedback": "Often not accepted."
        },
        {
          "text": "Leave it.",
          "feedback": "It may be rejected."
        }
      ]
    },
    {
      "id": "forms.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the instruction about letters.",
      "text": "Please write in [BLOCK LETTERS] using black ink.",
      "explanation": "Capitals.",
      "form": "tap"
    },
    {
      "id": "forms.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the box for your job.",
      "text": "Name / Date of birth / [Occupation] / Address",
      "explanation": "Occupation = job.",
      "form": "tap"
    },
    {
      "id": "forms.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the words that tell you which boxes you must fill.",
      "text": "[Fields marked * are mandatory]. Others are optional.",
      "explanation": "Mandatory = must fill.",
      "form": "tap"
    },
    {
      "id": "forms.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the address for letters to go to now.",
      "text": "Permanent address / [Correspondence address]",
      "explanation": "Where letters go now.",
      "form": "tap"
    },
    {
      "id": "forms.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the person who receives the money if something happens to you.",
      "text": "Account holder / [Nominee] / Witness",
      "explanation": "Nominee.",
      "form": "tap"
    },
    {
      "id": "forms.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap what you must attach.",
      "text": "Attach [a self-attested copy of your address proof] and one photo.",
      "explanation": "The document.",
      "form": "tap"
    },
    {
      "id": "forms.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "What does it ask for?",
      "columns": [
        "your job",
        "where letters go"
      ],
      "rows": [
        {
          "label": "occupation",
          "answer": [
            0
          ]
        },
        {
          "label": "correspondence address",
          "answer": [
            1
          ]
        },
        {
          "label": "profession",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Form words.",
      "form": "table"
    },
    {
      "id": "forms.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "What does it mean?",
      "columns": [
        "capitals",
        "not applicable",
        "must fill"
      ],
      "rows": [
        {
          "label": "BLOCK LETTERS",
          "answer": [
            0
          ]
        },
        {
          "label": "N/A",
          "answer": [
            1
          ]
        },
        {
          "label": "mandatory",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Instructions.",
      "form": "table"
    },
    {
      "id": "forms.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Correct date for 3 November 1999 in DD/MM/YYYY?",
      "columns": [
        "correct",
        "wrong"
      ],
      "rows": [
        {
          "label": "03/11/1999",
          "answer": [
            0
          ]
        },
        {
          "label": "11/03/1999",
          "answer": [
            1
          ]
        },
        {
          "label": "3/11/1999",
          "answer": [
            0
          ]
        },
        {
          "label": "1999/11/03",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Day first.",
      "form": "table"
    },
    {
      "id": "forms.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type *anil kumar* in BLOCK LETTERS.",
      "fields": [
        {
          "answers": [
            "ANIL KUMAR"
          ],
          "format": "text"
        }
      ],
      "explanation": "Capitals.",
      "form": "fix"
    },
    {
      "id": "forms.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the two letters (with a slash) you write when a box doesn't apply.",
      "fields": [
        {
          "answers": [
            "N/A"
          ],
          "format": "text"
        }
      ],
      "explanation": "*N/A*.",
      "form": "fix"
    },
    {
      "id": "forms.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Write 25 December 2000 in DD/MM/YYYY and type it.",
      "fields": [
        {
          "answers": [
            "25/12/2000"
          ],
          "format": "text"
        }
      ],
      "explanation": "Day first.",
      "form": "fix"
    },
    {
      "id": "forms.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the word for the person who receives the money if something happens to you.",
      "fields": [
        {
          "answers": [
            "nominee"
          ],
          "format": "text"
        }
      ],
      "explanation": "*nominee*.",
      "form": "fix"
    },
    {
      "id": "forms.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type the word that means *you must fill this* (it starts with m).",
      "fields": [
        {
          "answers": [
            "mandatory",
            "compulsory"
          ],
          "format": "text"
        }
      ],
      "explanation": "*mandatory*.",
      "form": "fix"
    },
    {
      "id": "forms.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Write 8 March 1987 in DD/MM/YYYY and type it.",
      "fields": [
        {
          "answers": [
            "08/03/1987",
            "8/3/1987",
            "08/3/1987",
            "8/03/1987"
          ],
          "format": "text"
        }
      ],
      "explanation": "Day first.",
      "form": "fix"
    },
    {
      "id": "forms.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What do *block letters* and *N/A* mean on a form? [2]",
      "modelAnswer": "Block letters means write in capital letters.\nN/A means not applicable: the box doesn't apply to you.",
      "form": "short"
    },
    {
      "id": "forms.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What is the difference between a permanent and a correspondence address? [2]",
      "modelAnswer": "The permanent address is your home address.\nThe correspondence address is where letters should go now.",
      "form": "short"
    },
    {
      "id": "forms.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three checks before handing in a form. [3]",
      "modelAnswer": "Every box marked * is filled.\nThe date is in the right format, such as DD/MM/YYYY.\nYou've signed in every place and attached the documents listed.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

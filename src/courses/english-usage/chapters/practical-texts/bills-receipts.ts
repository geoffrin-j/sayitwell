import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 11 (Reading for real life). Reading a bill: amount, due date, late fee, what you used.

export const billsReceipts: Topic = {
  id: "bills-receipts",
  ...usageLesson("bills-receipts", {
    title: "Bills and receipts: how much, and by when?",
    summary: "Reading a bill or receipt for the facts that matter: the amount due, the due date, the late fee, the billing period, and what you used (units, data, items); the words bills use (amount payable, arrears, due date, disconnection, units consumed, GST, invoice, receipt); and checking a bill for mistakes, with a sample electricity bill to read.",
    workshop: "Read the sample bill, then answer the questions. The bill stays one tap away at the top.",
    notes: [
      {
        heading: "Five things to find on any bill",
        text: "1. **Amount payable**: the total you must pay now\n2. **Due date**: the last day to pay without a fee\n3. **Late fee** or **penalty**: extra if you pay late\n4. **Billing period**: the dates the bill covers\n5. **What you used**: units of electricity, GB of data, items bought\nEverything else (account numbers, meter numbers, codes) you only need when you call or complain.",
      },
      {
        heading: "Words on bills",
        text: "- **arrears** / **previous balance** = money you didn't pay last time, added on\n- **units consumed** = how much electricity you used\n- **GST** = tax added to the price\n- **disconnection** = the supply is cut off if you don't pay\n- **invoice** = a bill asking you to pay; **receipt** = proof that you've paid\n- **customer ID** / **consumer number** = your account number with the company",
      },
      {
        heading: "Check before you pay",
        tone: "tip",
        text: "- Is the **name and address** yours?\n- Do the **units** look normal for your home? A sudden jump may be a meter or reading mistake.\n- Are there **arrears** you already paid? Keep your receipts to show.\nIf something's wrong, call the number on the bill with your consumer number ready.",
      },
    ],
    sheet: {
      definitions: [
        { term: "amount payable", meaning: "The total to pay now." },
        { term: "due date", meaning: "The last day to pay without a fee." },
        { term: "arrears", meaning: "Unpaid money from before, added on." },
        { term: "invoice / receipt", meaning: "Asks you to pay / proves you paid." },
      ],
      points: ["Find: amount, due date, late fee, period, what you used.", "Check the units look normal.", "Keep receipts."],
      mistakes: ["reading the bill date as the due date", "missing arrears", "throwing away receipts"],
      tip: "Circle the amount and the due date first.",
    },
    read: {
      label: "Sample bill",
      title: "City Power Ltd: electricity bill",
      intro: "Read this sample electricity bill. Find the amount, the due date and what was used.",
      text: "Consumer number: 0452 3381\n\nName: Anil Kumar, 14 Lake View Road, Kakkanad\n\nBilling period: 1 October to 30 November\n\nUnits consumed: 312 units\n\nEnergy charges: ₹1,840. Fixed charges: ₹120. GST: ₹98.\n\nArrears (previous balance): ₹0\n\nAmount payable: ₹2,058\n\nBill date: 3 December. Due date: 17 December.\n\nA late fee of ₹50 applies if paid after the due date. Supply may be disconnected if the bill is not paid within 15 days of the due date.\n\nPay online at the City Power website or at any City Power office.",
    },
    choose: [
      { name: "amount", question: "How much must Anil pay?", right: ["₹2,058", "Yes: the amount payable."], wrong: [["₹1,840", "That's only the energy charges."], ["₹312", "That's the units, not money."], ["₹50", "That's the late fee."]] },
      { name: "due", question: "What is the last day to pay without a late fee?", right: ["17 December", "Yes: the due date."], wrong: [["3 December", "That's the bill date."], ["30 November", "That's the end of the billing period."], ["1 January", "Not on the bill."]] },
      { name: "late", question: "What happens if Anil pays on 20 December?", right: ["He pays ₹50 extra.", "Yes: the late fee."], wrong: [["His power is cut off that day.", "Only if unpaid 15 days after the due date."], ["Nothing.", "There's a late fee."], ["He pays double.", "Not on the bill."]] },
    ],
    teach: {
      prompt: "Teach it: how do you read a bill quickly?",
      model: "Find five things: the amount payable, the due date, the late fee, the billing period, and what you used, like units of electricity. The bill date isn't the due date. Arrears means unpaid money from before, added on. An invoice asks you to pay; a receipt proves you paid, so keep it. Before paying, check the name and address, and whether the units look normal for your home.",
    },
    exam: {
      sort: { question: "What does each word mean?", columns: ["money owed from before", "proof you paid", "last day to pay"], rows: [["arrears", 0], ["receipt", 1], ["due date", 2], ["previous balance", 0]], why: "Bill words." },
      tap: { question: "Tap the amount you must pay.", text: "Energy charges: ₹900. GST: ₹45. Amount payable: [₹945].", why: "The total." },
      fix: { question: "From the City Power bill: how many units did Anil use? Type the number.", answers: ["312"], why: "*Units consumed: 312*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "bills-receipts.p-payable",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*Energy charges ₹700, GST ₹35, Amount payable ₹735.* How much do you pay?",
      "options": [
        {
          "text": "₹700",
          "feedback": "Only the energy charges."
        },
        {
          "text": "₹35",
          "feedback": "Only the tax."
        },
        {
          "text": "₹735",
          "correct": true,
          "feedback": "Yes: the amount payable."
        },
        {
          "text": "₹770",
          "feedback": "Not on the bill."
        }
      ]
    },
    {
      "id": "bills-receipts.p-due",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*Bill date: 2 May. Due date: 16 May.* When must you pay by?",
      "options": [
        {
          "text": "16 May",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "2 May",
          "feedback": "That's the bill date."
        },
        {
          "text": "1 May",
          "feedback": "No."
        },
        {
          "text": "30 May",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "bills-receipts.p-arrears",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*Arrears: ₹400* on your bill means:",
      "options": [
        {
          "text": "A ₹400 discount.",
          "feedback": "No."
        },
        {
          "text": "The late fee is ₹400.",
          "feedback": "No."
        },
        {
          "text": "You'll get ₹400 back.",
          "feedback": "No."
        },
        {
          "text": "₹400 unpaid from before has been added.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "bills-receipts.p-receipt",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which proves you've already paid?",
      "options": [
        {
          "text": "an invoice",
          "feedback": "That asks you to pay."
        },
        {
          "text": "a receipt",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a bill",
          "feedback": "That asks you to pay."
        },
        {
          "text": "a quotation",
          "feedback": "That's a price offer."
        }
      ]
    },
    {
      "id": "bills-receipts.p-units",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Your bill shows 900 units; you usually use about 300. What should you do?",
      "options": [
        {
          "text": "Check the meter reading and call the company with your consumer number.",
          "correct": true,
          "feedback": "Yes: it may be a mistake."
        },
        {
          "text": "Pay only 300.",
          "feedback": "Call first."
        },
        {
          "text": "Pay it quickly.",
          "feedback": "Check first."
        },
        {
          "text": "Ignore it.",
          "feedback": "It may be disconnected."
        }
      ]
    },
    {
      "id": "bills-receipts.p-disconnect",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*Supply may be disconnected if unpaid within 15 days of the due date.* means:",
      "options": [
        {
          "text": "They'll send a new meter.",
          "feedback": "No."
        },
        {
          "text": "You get 15 days free.",
          "feedback": "No."
        },
        {
          "text": "Your bill will be cancelled.",
          "feedback": "No."
        },
        {
          "text": "Your power may be cut off if you don't pay in time.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "bills-receipts.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the amount you must pay.",
      "text": "Charges: ₹500. Tax: ₹25. Amount payable: [₹525].",
      "explanation": "The total.",
      "form": "tap"
    },
    {
      "id": "bills-receipts.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the last day to pay without a fee.",
      "text": "Bill date: 4 June. Due date: [18 June].",
      "explanation": "The due date.",
      "form": "tap"
    },
    {
      "id": "bills-receipts.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the late fee.",
      "text": "If paid after the due date, a late fee of [₹75] applies.",
      "explanation": "Extra for paying late.",
      "form": "tap"
    },
    {
      "id": "bills-receipts.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the unpaid amount from before.",
      "text": "Current charges: ₹600. Arrears: [₹250]. Total: ₹850.",
      "explanation": "Arrears = unpaid before.",
      "form": "tap"
    },
    {
      "id": "bills-receipts.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the period the bill covers.",
      "text": "Billing period: [1 March to 30 April]. Bill date: 5 May.",
      "explanation": "The billing period.",
      "form": "tap"
    },
    {
      "id": "bills-receipts.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap what you used.",
      "text": "Mobile bill: data used [18 GB] of 25 GB. Amount: ₹399.",
      "explanation": "Data used.",
      "form": "tap"
    },
    {
      "id": "bills-receipts.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Asks you to pay, or proves you paid?",
      "columns": [
        "asks you to pay",
        "proves you paid"
      ],
      "rows": [
        {
          "label": "invoice",
          "answer": [
            0
          ]
        },
        {
          "label": "receipt",
          "answer": [
            1
          ]
        },
        {
          "label": "bill",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Keep receipts.",
      "form": "table"
    },
    {
      "id": "bills-receipts.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "What does it mean?",
      "columns": [
        "unpaid from before",
        "tax",
        "last day to pay"
      ],
      "rows": [
        {
          "label": "arrears",
          "answer": [
            0
          ]
        },
        {
          "label": "GST",
          "answer": [
            1
          ]
        },
        {
          "label": "due date",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Bill words.",
      "form": "table"
    },
    {
      "id": "bills-receipts.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Which part of the bill?",
      "columns": [
        "amount",
        "date",
        "usage"
      ],
      "rows": [
        {
          "label": "₹1,240 payable",
          "answer": [
            0
          ]
        },
        {
          "label": "due 15 July",
          "answer": [
            1
          ]
        },
        {
          "label": "210 units",
          "answer": [
            2
          ]
        },
        {
          "label": "3.5 GB used",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Find amount, date, usage.",
      "form": "table"
    },
    {
      "id": "bills-receipts.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "*Amount payable: ₹1,180.* Type the amount you pay.",
      "fields": [
        {
          "answers": [
            "₹1,180",
            "₹1180",
            "1180",
            "1,180",
            "Rs 1180"
          ],
          "format": "text"
        }
      ],
      "explanation": "The amount payable.",
      "form": "fix"
    },
    {
      "id": "bills-receipts.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "*Due date: 22 August.* Type the date.",
      "fields": [
        {
          "answers": [
            "22 August",
            "22nd August",
            "August 22"
          ],
          "format": "text"
        }
      ],
      "explanation": "The due date.",
      "form": "fix"
    },
    {
      "id": "bills-receipts.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the word for proof that you've paid.",
      "fields": [
        {
          "answers": [
            "receipt"
          ],
          "format": "text"
        }
      ],
      "explanation": "*receipt*.",
      "form": "fix"
    },
    {
      "id": "bills-receipts.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the word for unpaid money from a previous bill.",
      "fields": [
        {
          "answers": [
            "arrears",
            "previous balance"
          ],
          "format": "text"
        }
      ],
      "explanation": "*arrears*.",
      "form": "fix"
    },
    {
      "id": "bills-receipts.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "*Charges ₹800. Late fee ₹50 if paid after 10 Sept.* You pay on 12 Sept. How much? Type it.",
      "fields": [
        {
          "answers": [
            "₹850",
            "850",
            "Rs 850",
            "₹ 850"
          ],
          "format": "text"
        }
      ],
      "explanation": "₹800 + ₹50.",
      "form": "fix"
    },
    {
      "id": "bills-receipts.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type the word for the tax often shown on Indian bills (three letters).",
      "fields": [
        {
          "answers": [
            "GST"
          ],
          "format": "text"
        }
      ],
      "explanation": "*GST*.",
      "form": "fix"
    },
    {
      "id": "bills-receipts.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Name four things to find on any bill. [2]",
      "modelAnswer": "The amount payable and the due date.\nThe late fee and what you used, like units.",
      "form": "short"
    },
    {
      "id": "bills-receipts.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What is the difference between an invoice and a receipt? [2]",
      "modelAnswer": "An invoice asks you to pay.\nA receipt proves that you have paid.",
      "form": "short"
    },
    {
      "id": "bills-receipts.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What should you check on a bill before paying? [3]",
      "modelAnswer": "That the name and address are yours.\nThat the units or usage look normal for your home.\nThat any arrears are correct, with your old receipts to show.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

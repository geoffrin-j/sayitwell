import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 42 (Work pack: hotels and hospitality). Taking bookings and confirming them.

export const reservations: Topic = {
  id: "reservations",
  ...usageLesson("reservations", {
    title: "Bookings by phone and email",
    summary: "Taking a hotel or guest-house booking clearly: the details you need (exact dates, number of guests, room type, the name spelt, a phone number or email, arrival time, special requests), the rate and what's included (₹4,500 a night, including breakfast and taxes), the cancellation policy, repeating it all back on the phone, offering another option when you can't give what they ask, and writing a short confirmation email with a clear subject and the booking reference, with slips like Booking is done, Rooms are full, I will revert back with confirmation and not saying whether taxes are included.",
    workshop: "Choose the right questions for a booking, then write a confirmation email.",
    notes: [
      {
        heading: "The details you need",
        text: "- **For which dates?** Get exact dates: *Friday the 14th to Sunday the 16th*, not *next weekend*.\n- **How many guests? Any children?**\n- **Which room would you like: a standard double or a deluxe?**\n- **Could you spell your surname, please?**\n- **Could I have a phone number or an email address?**\n- **What time do you expect to arrive?** / **Any special requests?**",
      },
      {
        heading: "Rates and what's included",
        text: "Say exactly what the price covers, so there are no surprises at check-out:\n- **A deluxe double is ₹4,500 a night, including breakfast and taxes.**\n- **Airport pickup is extra: ₹1,200.**\nAnd the **cancellation policy**: **You can cancel free of charge until two days before you arrive.**",
      },
      {
        heading: "When you can't give what they ask",
        text: "Say no, then offer something:\n- **I'm afraid we don't have a sea-view room on the 14th, but we have one from the 15th. Would that work?**\n- **I'm afraid we're fully booked that weekend. Would the following weekend suit you?**",
      },
      {
        heading: "Repeat it back, then confirm in writing",
        text: "On the phone: **So that's a deluxe double for Ms Priya Nair, from 14 to 16 March, two nights, ₹4,500 a night with breakfast. Is that right?**\nThen send a short **confirmation** email:\n1. **Subject**: *Booking confirmation: 14 to 16 March*\n2. **Thanks**, then the room, the dates and the rate in two or three clear sentences\n3. **The booking reference**, the cancellation policy and the check-in time\n4. **How to contact you**, and a warm close",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Booking is done* → **Your booking is confirmed.**\n- *Rooms are full* → **I'm afraid we're fully booked on the 14th.**\n- *I will revert back with confirmation* → **I'll send you a confirmation email within the hour.**\n- Not repeating the dates back\n- Not saying whether breakfast and taxes are included\n- No booking reference in the email",
      },
    ],
    sheet: {
      definitions: [
        { term: "rate", meaning: "The price of a room for one night." },
        { term: "cancellation policy", meaning: "The rules for cancelling a booking, and any charge." },
        { term: "confirmation", meaning: "A message saying a booking is definite." },
      ],
      points: ["Exact dates, guests, room, name spelt, contact.", "Say what the rate includes, and the cancellation policy.", "Repeat it back; confirm in writing with the reference."],
      mistakes: ["Booking is done.", "Rooms are full.", "I will revert back."],
      tip: "*Next weekend* isn't a date: ask *Which dates exactly?*",
    },
    choose: [
      { name: "dates", question: "A caller says *I want a room for next weekend.* Best next question?", right: ["Which dates exactly: Friday the 14th to Sunday the 16th?", "Yes: exact dates."], wrong: [["Okay, done.", "Which nights?"], ["Next weekend is full.", "Check first."], ["How much money do you have?", "Rude."]] },
      { name: "included", question: "Which sentence gives the rate most clearly?", right: ["A deluxe double is ₹4,500 a night, including breakfast and taxes.", "Yes: price, per night, and what's included."], wrong: [["It's 4,500.", "For what? Per night?"], ["Rate is less only.", "Not clear."], ["Taxes extra, maybe.", "Find out and say it clearly."]] },
      { name: "noview", question: "No sea-view rooms on the 14th, but there's one from the 15th. Best reply?", right: ["I'm afraid we don't have a sea-view room on the 14th, but we have one from the 15th. Would that work?", "Yes: no, then an option."], wrong: [["Not available.", "No option."], ["Sea view is full, sir.", "No option."], ["Try another hotel.", "Offer first."]] },
    ],
    write: {
      task: "Write a confirmation email (80–130 words) to **Ms Priya Nair**. She has booked a **deluxe double room** at the Harbour View from **14 to 16 March** (two nights), at **₹4,500 a night, including breakfast and taxes**. The booking reference is **HV2291**. She can cancel free of charge until **12 March**. Check-in is from **2 pm**. Include a subject line.",
      target: [80, 130],
      work: true,
      frame: [
        { label: "Subject", hint: "*Subject: Booking confirmation: 14 to 16 March*" },
        { label: "Thanks and confirm", hint: "*Thank you for choosing… I'm pleased to confirm…*" },
        { label: "Room, dates, rate, reference", hint: "*Your deluxe double room… The rate is… Your booking reference is…*" },
        { label: "Cancellation and check-in", hint: "*You can cancel free of charge until… Check-in is from…*" },
        { label: "Contact and close", hint: "*If you have any requests… We look forward to welcoming you.*" },
      ],
      parts: [
        { label: "The booking reference", pattern: /HV\s?-?2291/i, missing: "Give the booking reference: HV2291." },
        { label: "The dates", pattern: /\b14\b[^.]*\b16\s+March\b/i, missing: "Give the dates: 14 to 16 March." },
        { label: "The rate", pattern: /4,?500/, missing: "Give the rate: ₹4,500 a night." },
        { label: "The cancellation policy", pattern: /\bcancel/i, missing: "Say until when she can cancel free of charge: 12 March." },
      ],
      checklist: ["A clear subject line.", "The room, dates and rate, with what's included.", "The booking reference.", "The cancellation policy and check-in time.", "A warm, professional close."],
      model: [
        "Subject: Booking confirmation: 14 to 16 March",
        "Dear Ms Nair,",
        "Thank you for choosing the Harbour View. I'm pleased to confirm your booking.",
        "Your deluxe double room is booked for two nights, from 14 to 16 March. The rate is ₹4,500 a night, including breakfast and taxes, and your booking reference is HV2291.",
        "Check-in is from 2 pm. You can cancel free of charge until 12 March.",
        "If you have any requests, such as an airport pickup, just reply to this email or call us.",
        "We look forward to welcoming you.",
        "Kind regards,\nAnjali Menon\nReservations, Harbour View",
      ],
    },
    teach: {
      prompt: "Teach it: how do you take a hotel booking well?",
      model: "Get the exact dates, the number of guests, the room type, the guest's name spelt out and a phone number or email. Say the rate clearly and what it includes, like breakfast and taxes, and explain the cancellation policy. If you can't give them what they ask for, offer another option. On the phone, repeat everything back to check it. Then send a short confirmation email with a clear subject, the details, the booking reference, the cancellation policy and the check-in time.",
    },
    exam: {
      sort: { question: "Clear booking English or not?", columns: ["clear", "not clear"], rows: [["Your booking is confirmed.", 0], ["Booking is done.", 1], ["₹4,500 a night, including breakfast and taxes.", 0], ["I will revert back with confirmation.", 1]], why: "Exact and professional." },
      tap: { question: "Tap the detail that isn't exact enough.", text: "Guest: I'd like a double room for [next weekend], please.", why: "Ask for exact dates." },
      fix: { question: "Make it clear and type it: *Booking is done.* (start *Your booking*)", answers: ["Your booking is confirmed.", "Your booking is confirmed!"], why: "*Your booking is confirmed.*" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "reservations.p-dates",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A caller says *next weekend*. You ask:",
      "options": [
        {
          "text": "Which dates exactly?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Fine.",
          "feedback": "Not exact."
        },
        {
          "text": "Okay, done.",
          "feedback": "Which nights?"
        },
        {
          "text": "Nothing",
          "feedback": "Ask."
        }
      ]
    },
    {
      "id": "reservations.p-spell",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best way to get the name right?",
      "options": [
        {
          "text": "Write it yourself.",
          "feedback": "No."
        },
        {
          "text": "Guess it.",
          "feedback": "No."
        },
        {
          "text": "Could you spell your surname, please?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Your good name?",
          "feedback": "A translation."
        }
      ]
    },
    {
      "id": "reservations.p-rate",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*Rate* in a hotel means:",
      "options": [
        {
          "text": "the tax",
          "feedback": "No."
        },
        {
          "text": "the price of a room for one night",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "how fast you check in",
          "feedback": "No."
        },
        {
          "text": "a review score",
          "feedback": "Not here."
        }
      ]
    },
    {
      "id": "reservations.p-cancel",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A cancellation policy says:",
      "options": [
        {
          "text": "that you can never cancel",
          "feedback": "Not always."
        },
        {
          "text": "the rules for cancelling, and any charge",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "the check-in time",
          "feedback": "No."
        },
        {
          "text": "how to cancel a taxi",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "reservations.p-confirm",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "After a phone booking, you should:",
      "options": [
        {
          "text": "say *I will revert back*",
          "feedback": "Be specific."
        },
        {
          "text": "hang up quickly",
          "feedback": "Confirm."
        },
        {
          "text": "repeat it back, then send a confirmation email",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "wait for them to email",
          "feedback": "You confirm."
        }
      ]
    },
    {
      "id": "reservations.p-ref",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "What must a confirmation email include?",
      "options": [
        {
          "text": "the guest's ID number",
          "feedback": "Not needed."
        },
        {
          "text": "the booking reference",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "the hotel's history",
          "feedback": "No."
        },
        {
          "text": "nothing specific",
          "feedback": "Details."
        }
      ]
    },
    {
      "id": "reservations.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the vague detail.",
      "text": "I'd like a room for [next weekend], please.",
      "explanation": "Ask for exact dates.",
      "form": "tap"
    },
    {
      "id": "reservations.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap what's included.",
      "text": "₹4,500 a night, [including breakfast and taxes].",
      "explanation": "Included.",
      "form": "tap"
    },
    {
      "id": "reservations.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the line that needs changing.",
      "text": "Thank you, Ms Nair. [Booking is done.]",
      "explanation": "*Your booking is confirmed.*",
      "form": "tap"
    },
    {
      "id": "reservations.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the alternative.",
      "text": "No sea view on the 14th, [but we have one from the 15th].",
      "explanation": "An option.",
      "form": "tap"
    },
    {
      "id": "reservations.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the vague promise.",
      "text": "Thank you. [I will revert back with confirmation.]",
      "explanation": "*I'll send a confirmation email within the hour.*",
      "form": "tap"
    },
    {
      "id": "reservations.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the cancellation policy.",
      "text": "[You can cancel free of charge until 12 March.]",
      "explanation": "Policy.",
      "form": "tap"
    },
    {
      "id": "reservations.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Clear or not clear?",
      "columns": [
        "clear",
        "not clear"
      ],
      "rows": [
        {
          "label": "Your booking is confirmed.",
          "answer": [
            0
          ]
        },
        {
          "label": "Booking is done.",
          "answer": [
            1
          ]
        },
        {
          "label": "Which dates exactly?",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Exact.",
      "form": "table"
    },
    {
      "id": "reservations.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which part of the booking?",
      "columns": [
        "details",
        "rate",
        "confirm"
      ],
      "rows": [
        {
          "label": "How many guests?",
          "answer": [
            0
          ]
        },
        {
          "label": "₹4,500 a night with breakfast",
          "answer": [
            1
          ]
        },
        {
          "label": "Your reference is HV2291.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Parts.",
      "form": "table"
    },
    {
      "id": "reservations.p-sort-d",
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
          "label": "repeating the dates back",
          "answer": [
            0
          ]
        },
        {
          "label": "not saying if taxes are included",
          "answer": [
            1
          ]
        },
        {
          "label": "offering another date",
          "answer": [
            0
          ]
        },
        {
          "label": "no reference in the email",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "reservations.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word: a message saying a booking is definite.",
      "fields": [
        {
          "answers": [
            "confirmation"
          ],
          "format": "text"
        }
      ],
      "explanation": "*confirmation*.",
      "form": "fix"
    },
    {
      "id": "reservations.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Your booking is confirmed."
      ],
      "explanation": "Clear.",
      "form": "fix"
    },
    {
      "id": "reservations.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it clear and type it: *Booking is done.* (start *Your booking*)",
      "fields": [
        {
          "answers": [
            "Your booking is confirmed."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Clear.",
      "form": "fix"
    },
    {
      "id": "reservations.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it specific and type it: *I will revert back with confirmation.* (start *I'll send*)",
      "fields": [
        {
          "answers": [
            "I'll send you a confirmation email within the hour.",
            "I'll send a confirmation email within the hour.",
            "I'll send you a confirmation email today."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Specific.",
      "form": "fix"
    },
    {
      "id": "reservations.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Could you spell your surname, please?"
      ],
      "explanation": "Spelling.",
      "form": "fix"
    },
    {
      "id": "reservations.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Offer an option and type it: *Rooms are full.* (start *I'm afraid we're fully booked*)",
      "fields": [
        {
          "answers": [
            "I'm afraid we're fully booked that weekend. Would the following weekend suit you?",
            "I'm afraid we're fully booked on the 14th.",
            "I'm afraid we're fully booked that weekend."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Polite.",
      "form": "fix"
    },
    {
      "id": "reservations.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What details do you need for a hotel booking? [2]",
      "modelAnswer": "Exact dates, number of guests and room type.\nThe name spelt out and a phone number or email.",
      "form": "short"
    },
    {
      "id": "reservations.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What should you say about the rate? [2]",
      "modelAnswer": "The price per night, said clearly.\nWhat it includes, like breakfast and taxes.",
      "form": "short"
    },
    {
      "id": "reservations.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What goes in a booking confirmation email? [3]",
      "modelAnswer": "A clear subject, thanks, and the room and dates.\nThe rate and the booking reference number.\nThe cancellation policy and the check-in time.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

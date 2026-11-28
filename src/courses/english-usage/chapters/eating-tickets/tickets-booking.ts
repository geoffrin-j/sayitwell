import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 1 (Everyday words and phrases), gap check 3. Tickets and bookings.

export const ticketsBooking: Topic = {
  id: "tickets-booking",
  ...usageLesson("tickets-booking", {
    title: "Tickets and bookings: a return ticket, a window seat",
    summary: "Buying tickets and booking travel and rooms: one way or return, a ticket to Ernakulam, a window or aisle seat, a sleeper or AC berth, confirmed or waiting list, cancel and reschedule, a refund, a hotel room for two nights (check in, check out), the booking reference, and slips like Give one ticket to Kochi, Two tickets up and down, My ticket is in waiting and I want to postpone my ticket.",
    notes: [
      {
        heading: "At the counter",
        text: "- **A ticket to Ernakulam, please.** / **Two tickets to Thrissur, please.**\n- **One way or return?** → **A return, please.** (there and back)\n- **What time is the next bus / train to Kollam?**\n- **Which platform does it leave from?**\n- **Could I have a window seat / an aisle seat?**",
      },
      {
        heading: "Train and bus bookings",
        text: "- **Is it confirmed?** → *Yes, coach S4, berth 23.* / *No, it's on the waiting list, number 12.*\n- **a sleeper / an AC berth**, **upper / lower berth**\n- **I'd like to cancel my ticket.** / **Can I change the date?** (**reschedule**)\n- **Will I get a refund?** (money back)",
      },
      {
        heading: "Hotels and rooms",
        text: "- **I'd like to book a double room for two nights, from 14 to 16 March.**\n- **What time is check-in / check-out?**\n- **Is breakfast included?**\n- **I have a booking under the name Thomas.**\nKeep the **booking reference** (the code that identifies your booking).",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Give one ticket to Kochi* → **A ticket to Kochi, please.** / **Could I have a ticket to Kochi?**\n- *Two tickets up and down* → **Two return tickets, please.**\n- *My ticket is in waiting* → **My ticket is on the waiting list.**\n- *I want to postpone my ticket* → **I'd like to change the date of my ticket.**\n- *I want to book room* → **I'd like to book a room.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "return (ticket)", meaning: "A ticket there and back." },
        { term: "refund", meaning: "Money given back." },
        { term: "booking reference", meaning: "The code that identifies your booking." },
      ],
      points: ["A ticket to…, please. One way or return?", "Confirmed or waiting list; cancel, reschedule, refund.", "Book a room for two nights; check-in, check-out."],
      mistakes: ["up and down", "in waiting", "postpone my ticket"],
      tip: "Always keep the booking reference.",
    },
    choose: [
      { name: "return", question: "You're going to Thrissur and coming back today. What do you ask for?", right: ["A return ticket to Thrissur, please.", "Yes."], wrong: [["One up and down to Thrissur.", "Not natural."], ["A one-way ticket, two times.", "No."], ["Thrissur both sides.", "No."]] },
      { name: "waiting", question: "Your train ticket isn't confirmed yet. Which is natural?", right: ["My ticket is on the waiting list.", "Yes."], wrong: [["My ticket is in waiting.", "Not natural."], ["My ticket is waiting.", "No."], ["My ticket is not confirm.", "*confirmed*."]] },
      { name: "change", question: "You want a different travel date. Best line?", right: ["Could I change the date of my ticket, please?", "Yes."], wrong: [["I want to postpone my ticket.", "Not natural."], ["Prepone my ticket.", "Not used outside India."], ["Ticket date change.", "Incomplete."]] },
    ],
    fixes: [
      { name: "ticket", question: "Make it polite and type it: *Give one ticket to Kochi.*", answers: ["A ticket to Kochi, please.", "One ticket to Kochi, please.", "Could I have a ticket to Kochi, please?", "Could I have one ticket to Kochi, please?"], why: "*A ticket to Kochi, please.*" },
      { name: "room", question: "Correct it and type it: *I want to book room for two nights.*", answers: ["I'd like to book a room for two nights.", "I would like to book a room for two nights.", "I want to book a room for two nights."], why: "*a room*; *I'd like* is politer." },
    ],
    teach: {
      prompt: "Teach it: how do you buy a ticket or book a room?",
      model: "At the counter, say A ticket to Ernakulam, please, and answer one way or return; a return is there and back. Ask for a window or aisle seat. For trains, ask if it's confirmed or on the waiting list, and say I'd like to cancel or change the date, and ask about a refund. For a hotel, say I'd like to book a double room for two nights, and ask about check-in, check-out and breakfast. Keep the booking reference.",
    },
    exam: {
      sort: { question: "Train words or hotel words?", columns: ["train", "hotel"], rows: [["berth", 0], ["check-out", 1], ["waiting list", 0], ["double room", 1]], why: "Bookings." },
      tap: { question: "Tap the mistake.", text: "Two tickets to Kollam, [up and down], please.", why: "*Two return tickets*." },
      fix: { question: "Type the word for money given back.", answers: ["refund"], why: "*refund*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "tickets-booking.p-return",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A ticket there and back is:",
      "options": [
        {
          "text": "a double ticket",
          "feedback": "No."
        },
        {
          "text": "a one-way ticket",
          "feedback": "Only one direction."
        },
        {
          "text": "a return ticket",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "an up-and-down ticket",
          "feedback": "Not natural."
        }
      ]
    },
    {
      "id": "tickets-booking.p-ask",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Polite way to buy a ticket?",
      "options": [
        {
          "text": "A ticket to Ernakulam, please.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Ticket give to Ernakulam.",
          "feedback": "No."
        },
        {
          "text": "Ernakulam one.",
          "feedback": "Too short."
        },
        {
          "text": "Give one ticket Ernakulam.",
          "feedback": "Too direct."
        }
      ]
    },
    {
      "id": "tickets-booking.p-waiting",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Your train ticket isn't confirmed. Which is natural?",
      "options": [
        {
          "text": "It's waiting.",
          "feedback": "No."
        },
        {
          "text": "It's in waiting.",
          "feedback": "Not natural."
        },
        {
          "text": "It's on the waiting list.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's not confirm.",
          "feedback": "*confirmed*."
        }
      ]
    },
    {
      "id": "tickets-booking.p-refund",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*Will I get a refund?* means:",
      "options": [
        {
          "text": "Will I get a new ticket?",
          "feedback": "No."
        },
        {
          "text": "Will I get my money back?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Will I get a seat?",
          "feedback": "No."
        },
        {
          "text": "Will I get food?",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "tickets-booking.p-change",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "You want to travel on another date. Say:",
      "options": [
        {
          "text": "Ticket date shift.",
          "feedback": "No."
        },
        {
          "text": "Could I change the date of my ticket?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Prepone my ticket.",
          "feedback": "Not used outside India."
        },
        {
          "text": "I want to postpone my ticket.",
          "feedback": "Not natural."
        }
      ]
    },
    {
      "id": "tickets-booking.p-hotel",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Booking a hotel:",
      "options": [
        {
          "text": "I want book room two night.",
          "feedback": "No."
        },
        {
          "text": "Double room two night booking.",
          "feedback": "No."
        },
        {
          "text": "Give room for two nights.",
          "feedback": "Too direct."
        },
        {
          "text": "I'd like to book a double room for two nights.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "tickets-booking.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the unnatural phrase.",
      "text": "Two tickets to Kollam, [up and down], please.",
      "explanation": "*return*.",
      "form": "tap"
    },
    {
      "id": "tickets-booking.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "My ticket is [in waiting].",
      "explanation": "*on the waiting list*.",
      "form": "tap"
    },
    {
      "id": "tickets-booking.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the unnatural phrase.",
      "text": "I want to [postpone my ticket] to Friday.",
      "explanation": "*change the date*.",
      "form": "tap"
    },
    {
      "id": "tickets-booking.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the hotel word.",
      "text": "What time is [check-out]?",
      "explanation": "*check-out*.",
      "form": "tap"
    },
    {
      "id": "tickets-booking.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the code to keep.",
      "text": "Your [booking reference] is KX4471.",
      "explanation": "Keep it.",
      "form": "tap"
    },
    {
      "id": "tickets-booking.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the mistake.",
      "text": "I want to book [room] for two nights.",
      "explanation": "*a room*.",
      "form": "tap"
    },
    {
      "id": "tickets-booking.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Train or hotel?",
      "columns": [
        "train",
        "hotel"
      ],
      "rows": [
        {
          "label": "berth",
          "answer": [
            0
          ]
        },
        {
          "label": "check-in",
          "answer": [
            1
          ]
        },
        {
          "label": "platform",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Bookings.",
      "form": "table"
    },
    {
      "id": "tickets-booking.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Natural or not?",
      "columns": [
        "natural",
        "not natural"
      ],
      "rows": [
        {
          "label": "A return ticket, please.",
          "answer": [
            0
          ]
        },
        {
          "label": "Up and down ticket.",
          "answer": [
            1
          ]
        },
        {
          "label": "A window seat, please.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Ticket phrases.",
      "form": "table"
    },
    {
      "id": "tickets-booking.p-sort-d",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Match the word.",
      "columns": [
        "refund",
        "reschedule",
        "waiting list"
      ],
      "rows": [
        {
          "label": "money back",
          "answer": [
            0
          ]
        },
        {
          "label": "change the date",
          "answer": [
            1
          ]
        },
        {
          "label": "not confirmed yet",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Booking words.",
      "form": "table"
    },
    {
      "id": "tickets-booking.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for money given back.",
      "fields": [
        {
          "answers": [
            "refund"
          ],
          "format": "text"
        }
      ],
      "explanation": "*refund*.",
      "form": "fix"
    },
    {
      "id": "tickets-booking.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Could I have a window seat?"
      ],
      "explanation": "Asking for a seat.",
      "form": "fix"
    },
    {
      "id": "tickets-booking.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it polite and type it: *Give one ticket to Kochi.*",
      "fields": [
        {
          "answers": [
            "A ticket to Kochi, please.",
            "One ticket to Kochi, please.",
            "Could I have a ticket to Kochi, please?",
            "Could I have one ticket to Kochi, please?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Polite.",
      "form": "fix"
    },
    {
      "id": "tickets-booking.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *My ticket is in waiting.*",
      "fields": [
        {
          "answers": [
            "My ticket is on the waiting list."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*on the waiting list*.",
      "form": "fix"
    },
    {
      "id": "tickets-booking.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "What time is check-out, please?"
      ],
      "explanation": "A hotel question.",
      "form": "fix"
    },
    {
      "id": "tickets-booking.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct it and type it: *I want to book room for two nights.*",
      "fields": [
        {
          "answers": [
            "I'd like to book a room for two nights.",
            "I would like to book a room for two nights.",
            "I want to book a room for two nights."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*a room*.",
      "form": "fix"
    },
    {
      "id": "tickets-booking.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What do one way and return mean? [2]",
      "modelAnswer": "One way: a ticket in one direction only.\nReturn: a ticket there and back.",
      "form": "short"
    },
    {
      "id": "tickets-booking.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two questions to ask at a hotel. [2]",
      "modelAnswer": "What time is check-in and check-out?\nIs breakfast included?",
      "form": "short"
    },
    {
      "id": "tickets-booking.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Your plans change. What can you say about your train ticket? [3]",
      "modelAnswer": "I'd like to cancel my ticket.\nCould I change the date of my ticket?\nWill I get a refund?",
      "form": "short"
    },
  ],
  // practice-bank:end
};

import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 42 (Work pack: hotels and hospitality). Checking guests in and out.

export const frontDesk: Topic = {
  id: "front-desk",
  ...usageLesson("front-desk", {
    title: "At the front desk: check-in and check-out",
    summary: "The English of a hotel or guest-house front desk: welcoming a guest and finding the booking (May I have the name the booking is under?), asking for ID politely, giving the key facts slowly and in order (room and floor, breakfast, Wi-Fi, check-out time), early arrivals and late check-outs, deposits, saying you're full without sounding rude, and check-out (How was your stay? Let me check that charge for you), with slips like Your good name, sir?, Give your ID, Full, no rooms and Sir in every sentence.",
    workshop: "Listen to a check-in, then choose the right front-desk lines.",
    notes: [
      {
        heading: "Welcome, then find the booking",
        text: "- **Good afternoon, welcome to the Harbour View. Are you checking in?**\n- **May I have the name the booking is under?**\n- **Could I see your ID, please?** / **Could I have your passport, please?** (for foreign guests)\nSmile, look up from the screen, and use the guest's name once you know it: **Thank you, Mr Varma.**",
      },
      {
        heading: "The key facts, slowly and in order",
        text: "Guests are tired. Give the facts they need, one at a time:\n1. **Room and floor**: *Your room is 304, on the third floor.*\n2. **Breakfast**: *Breakfast is from 7 to 10, in the restaurant on the ground floor.*\n3. **Wi-Fi**: *The password is on your key card holder.*\n4. **Check-out**: *Check-out is at 11 am.*\nSay numbers slowly, and write them on the key card holder too.",
      },
      {
        heading: "Early, late, full, and deposits",
        text: "- Early arrival: **Your room will be ready at 2. Would you like to leave your bags with us?**\n- Late check-out: **Let me check. Yes, you can stay until 1 pm, at no extra charge.**\n- Deposit: **We take a refundable deposit of ₹2,000, which we return when you check out.**\n- No rooms: **I'm afraid we're fully booked tonight, but I can call a hotel nearby for you.**",
      },
      {
        heading: "Check-out",
        text: "- **Good morning. How was your stay?**\n- **Here's your bill: two nights, and one dinner in the restaurant.**\n- A question about a charge: **Let me check that for you.** If it's wrong: **You're right, I'm sorry. I've removed it.** Never argue before you've checked.\n- **Can I call you a taxi? Have a safe journey.**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Your good name, sir?* → **May I have your name, please?**\n- *Give your ID* → **Could I see your ID, please?**\n- *Room not ready, sit* → **Your room will be ready at 2. Would you like to leave your bags with us?**\n- *Full, no rooms* → **I'm afraid we're fully booked tonight.**\n- *Sir* in every sentence → once is enough; then use the guest's name\n- Saying room numbers and times too fast",
      },
    ],
    sheet: {
      definitions: [
        { term: "key card", meaning: "A plastic card that opens the guest's room door." },
        { term: "fully booked", meaning: "Every room is taken." },
        { term: "refundable deposit", meaning: "Money held at check-in and returned at check-out." },
      ],
      points: ["Welcome, then the name of the booking and ID.", "Room, breakfast, Wi-Fi, check-out: slowly, in order.", "Check a charge before you answer."],
      mistakes: ["Your good name, sir?", "Give your ID.", "Full, no rooms."],
      tip: "Write the room number and times on the key card holder too.",
    },
    listen: {
      title: "A guest checks in",
      intro: "Play the check-in. Listen for the room, breakfast, check-out and what the guest asks for.",
      rate: 0.9,
      lines: [
        "Receptionist: Good afternoon, welcome to the Harbour View. Are you checking in?",
        "Guest: Yes, the booking is under Varma. Rohit Varma.",
        "Receptionist: Thank you, Mr Varma. A double room for two nights. Could I see your ID, please?",
        "Guest: Here you are.",
        "Receptionist: Thank you. Your room is three zero four, on the third floor. Breakfast is from seven to ten, in the restaurant on the ground floor.",
        "Receptionist: The Wi-Fi password is on your key card holder, and check-out is at eleven on Thursday.",
        "Guest: Could I have a late check-out on Thursday? My train isn't until four.",
        "Receptionist: Let me check. Yes, you can stay until one o'clock, at no extra charge.",
        "Guest: That's great, thank you.",
        "Receptionist: You're welcome. The lift is on your left. Enjoy your stay!",
      ],
    },
    choose: [
      { name: "greet", question: "A guest walks up to the desk with a suitcase. Best first line?", right: ["Good afternoon, welcome to the Harbour View. Are you checking in?", "Yes: a welcome and a question."], wrong: [["Yes? Tell me.", "Rough."], ["Your good name, sir?", "A translation; say *May I have your name?*"], ["Name?", "Too short."]] },
      { name: "breakfast", question: "In the check-in, when and where is breakfast?", right: ["from seven to ten, in the restaurant on the ground floor", "Yes."], wrong: [["from seven to eleven, in the room", "Eleven was check-out."], ["from three to four, on the third floor", "Those were the room and the train."], ["The receptionist didn't say.", "Listen again."]] },
      { name: "late", question: "What did the receptionist agree for Thursday?", right: ["a late check-out until one o'clock, free", "Yes: *at no extra charge*."], wrong: [["a check-out at four", "Four was the train."], ["a late check-out for ₹500", "It was free."], ["nothing: the hotel is full", "No: she said yes."]] },
      { name: "early", question: "A guest arrives at 10 am. Check-in is at 2 pm. Best reply?", right: ["Your room will be ready at 2. Would you like to leave your bags with us?", "Yes: the time and an offer."], wrong: [["Room not ready. Sit.", "Rough."], ["Come back at 2.", "No help."], ["Check-in is 2 pm only.", "True, but offer something."]] },
    ],
    teach: {
      prompt: "Teach it: how do you check a hotel guest in and out well?",
      model: "Welcome the guest, then ask for the name the booking is under and their ID, politely: Could I see your ID, please? Give the key facts slowly and in order: the room and floor, breakfast times, the Wi-Fi and the check-out time, and write the numbers down too. If their room isn't ready, offer to keep their bags. If you're full, say I'm afraid we're fully booked and offer to help. At check-out, ask how their stay was, and check any charge they question before you answer.",
    },
    exam: {
      sort: { question: "Good front-desk English or not?", columns: ["good", "not good"], rows: [["May I have the name the booking is under?", 0], ["Your good name, sir?", 1], ["Let me check that charge for you.", 0], ["Full, no rooms.", 1]], why: "Polite and clear." },
      tap: { question: "Tap the line that needs changing.", text: "Welcome to the Harbour View. [Give your ID.]", why: "*Could I see your ID, please?*" },
      fix: { question: "Make it polite and type it: *Your good name, sir?* (start *May I have*)", answers: ["May I have your name, please?", "May I have your name?", "May I have your name, sir?", "May I have your name, please, sir?"], why: "*May I have your name, please?*" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "front-desk.p-welcome",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A guest arrives at the desk. Best first line?",
      "options": [
        {
          "text": "Wait.",
          "feedback": "Unwelcoming."
        },
        {
          "text": "Good afternoon, welcome. Are you checking in?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Yes? Tell me.",
          "feedback": "Rough."
        },
        {
          "text": "Name?",
          "feedback": "Too short."
        }
      ]
    },
    {
      "id": "front-desk.p-name",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best way to ask for the guest's name?",
      "options": [
        {
          "text": "Your good name, sir?",
          "feedback": "A translation."
        },
        {
          "text": "Tell your name.",
          "feedback": "Rough."
        },
        {
          "text": "Who are you?",
          "feedback": "Rude."
        },
        {
          "text": "May I have the name the booking is under?",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "front-desk.p-id",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Best way to ask for ID?",
      "options": [
        {
          "text": "Could I see your ID, please?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Show me proof.",
          "feedback": "Rough."
        },
        {
          "text": "ID!",
          "feedback": "Rude."
        },
        {
          "text": "Give your ID.",
          "feedback": "Rough."
        }
      ]
    },
    {
      "id": "front-desk.p-order",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What do you tell a guest at check-in?",
      "options": [
        {
          "text": "the hotel's history",
          "feedback": "Not needed."
        },
        {
          "text": "nothing: they'll find out",
          "feedback": "Tell them."
        },
        {
          "text": "room and floor, breakfast, Wi-Fi, check-out time",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "only the price",
          "feedback": "Not enough."
        }
      ]
    },
    {
      "id": "front-desk.p-full",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "No rooms tonight. Best line?",
      "options": [
        {
          "text": "Full, no rooms.",
          "feedback": "Rough."
        },
        {
          "text": "I'm afraid we're fully booked tonight, but I can call a hotel nearby for you.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Go away.",
          "feedback": "Rude."
        },
        {
          "text": "Not possible.",
          "feedback": "No help."
        }
      ]
    },
    {
      "id": "front-desk.p-charge",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "At check-out, a guest questions a charge. First step?",
      "options": [
        {
          "text": "Not my problem.",
          "feedback": "Rude."
        },
        {
          "text": "It's correct.",
          "feedback": "Check first."
        },
        {
          "text": "Pay first, then complain.",
          "feedback": "Rude."
        },
        {
          "text": "Let me check that for you.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "front-desk.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the rough line.",
      "text": "Welcome to the Harbour View. [Give your ID.]",
      "explanation": "*Could I see your ID, please?*",
      "form": "tap"
    },
    {
      "id": "front-desk.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the room number.",
      "text": "Your room is [304], on the third floor.",
      "explanation": "The room.",
      "form": "tap"
    },
    {
      "id": "front-desk.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the line that needs changing.",
      "text": "[Your good name, sir?]",
      "explanation": "*May I have your name, please?*",
      "form": "tap"
    },
    {
      "id": "front-desk.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the offer.",
      "text": "Your room will be ready at 2. [Would you like to leave your bags with us?]",
      "explanation": "An offer.",
      "form": "tap"
    },
    {
      "id": "front-desk.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the line that needs changing.",
      "text": "Guest: Is there a room tonight? Receptionist: [Full, no rooms.]",
      "explanation": "*I'm afraid we're fully booked tonight.*",
      "form": "tap"
    },
    {
      "id": "front-desk.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the check before answering.",
      "text": "Guest: What's this charge? Receptionist: [Let me check that for you.]",
      "explanation": "Check first.",
      "form": "tap"
    },
    {
      "id": "front-desk.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Good front-desk English or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "Could I see your ID, please?",
          "answer": [
            0
          ]
        },
        {
          "label": "Give your ID.",
          "answer": [
            1
          ]
        },
        {
          "label": "Enjoy your stay!",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Polite.",
      "form": "table"
    },
    {
      "id": "front-desk.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Check-in or check-out?",
      "columns": [
        "check-in",
        "check-out"
      ],
      "rows": [
        {
          "label": "Your room is 304.",
          "answer": [
            0
          ]
        },
        {
          "label": "How was your stay?",
          "answer": [
            1
          ]
        },
        {
          "label": "Here's your bill.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Stages.",
      "form": "table"
    },
    {
      "id": "front-desk.p-sort-d",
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
          "label": "saying numbers slowly",
          "answer": [
            0
          ]
        },
        {
          "label": "*Sir* in every sentence",
          "answer": [
            1
          ]
        },
        {
          "label": "checking a charge before answering",
          "answer": [
            0
          ]
        },
        {
          "label": "Full, no rooms.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "front-desk.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the missing word: every room is taken. *We're fully ___.*",
      "fields": [
        {
          "answers": [
            "booked"
          ],
          "format": "text"
        }
      ],
      "explanation": "*fully booked*.",
      "form": "fix"
    },
    {
      "id": "front-desk.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Could I see your ID, please?"
      ],
      "explanation": "Polite.",
      "form": "fix"
    },
    {
      "id": "front-desk.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it polite and type it: *Give your ID.* (start *Could I see*)",
      "fields": [
        {
          "answers": [
            "Could I see your ID, please?",
            "Could I see your ID?",
            "Could I see your passport, please?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Polite.",
      "form": "fix"
    },
    {
      "id": "front-desk.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it helpful and type it: *Room not ready, sit.* (start *Your room will be ready*)",
      "fields": [
        {
          "answers": [
            "Your room will be ready at 2. Would you like to leave your bags with us?",
            "Your room will be ready at 2.",
            "Your room will be ready at two. Would you like to leave your bags with us?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "A time and an offer.",
      "form": "fix"
    },
    {
      "id": "front-desk.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Your room will be ready at two."
      ],
      "explanation": "A time.",
      "form": "fix"
    },
    {
      "id": "front-desk.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Say it politely and type it: *Full, no rooms.* (start *I'm afraid*)",
      "fields": [
        {
          "answers": [
            "I'm afraid we're fully booked tonight.",
            "I'm afraid we're fully booked.",
            "I'm afraid we are fully booked tonight."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Polite.",
      "form": "fix"
    },
    {
      "id": "front-desk.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What should you tell a guest at check-in? [2]",
      "modelAnswer": "The room number and floor, and breakfast times.\nThe Wi-Fi details and the check-out time.",
      "form": "short"
    },
    {
      "id": "front-desk.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A guest arrives before check-in time. What do you do? [2]",
      "modelAnswer": "Tell them when the room will be ready.\nOffer to keep their bags until then.",
      "form": "short"
    },
    {
      "id": "front-desk.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "How should you handle a question about a charge at check-out? [3]",
      "modelAnswer": "Say politely: Let me check that for you.\nCheck the bill before you answer the guest.\nIf it's wrong, apologise and remove the charge.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 34 (Formal: moving and travelling). Airports and flights.

export const airports: Topic = {
  id: "airports",
  ...usageLesson("airports", {
    title: "Airports and flights: check-in to baggage claim",
    summary: "The English of a flight, step by step: check-in (Can I see your passport? Any bags to check in? Window or aisle?), baggage allowance and excess baggage, security (Any liquids or laptops? Please remove your belt), the boarding gate and announcements (now boarding, final call, gate change, delayed), on board, transit and connecting flights, and baggage claim, including reporting lost or damaged luggage at the baggage desk with your baggage tag, and slips like My luggages are missing, I missed my flight connection and What is my gate number? asked without the boarding pass.",
    workshop: "Listen to airport announcements, then choose the right words for each step.",
    notes: [
      {
        heading: "Check-in",
        text: "- **Can I see your passport and ticket, please?**\n- **Are you checking in any bags?** → *Yes, one bag.*\n- **Would you like a window or an aisle seat?**\n- **Your bag is 3 kilos over the allowance.** → *Can I move some things to my hand luggage?*\n- **Here's your boarding pass. Boarding starts at 9:40 from gate 12.**",
      },
      {
        heading: "Security and the gate",
        text: "- **Please put liquids and laptops in a separate tray.** / **Remove your belt and shoes, please.**\n- Announcements: **Flight SK 945 to Dubai is now boarding at gate 12.** / **This is the final call for…** / **There has been a gate change: now gate 18.** / **…is delayed by 40 minutes.**",
      },
      {
        heading: "Transit",
        text: "- **I have a connecting flight to Toronto. Where do I go?** → *Follow the signs for Transfers.*\n- **My first flight was late, and I've missed my connection.** → go to the **transfer desk**: *Could you rebook me on the next flight?*",
      },
      {
        heading: "Baggage claim, and lost bags",
        text: "- **Which belt is the bag from Kochi on?**\n- Lost bag → the **baggage services desk**: **My bag didn't arrive. Here's my baggage tag.** Describe it: *a large black suitcase with a red ribbon on the handle.*\n- Ask: **Could I have a reference number? When will it be delivered, and where?**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *My luggages are missing* → **My luggage is missing.** / **My bags are missing.**\n- *I missed my flight connection* → **I've missed my connection / connecting flight.**\n- Ignoring a **gate change** announcement\n- Throwing away the **baggage tag** sticker\n- *Can you give window seat?* → **Could I have a window seat, please?**",
      },
    ],
    sheet: {
      definitions: [
        { term: "baggage allowance", meaning: "How much luggage you can take without paying extra." },
        { term: "connecting flight", meaning: "A second flight you change to on the way." },
        { term: "baggage tag", meaning: "The sticker with a number that matches your checked bag." },
      ],
      points: ["Check-in: passport, bags, seat, boarding pass.", "Listen for: now boarding, final call, gate change, delayed.", "Lost bag: baggage desk, tag, description, reference number."],
      mistakes: ["luggages", "missed my flight connection", "losing the baggage tag"],
      tip: "Keep the baggage tag sticker until your bag arrives.",
    },
    listen: {
      title: "Announcements at the airport",
      intro: "Play the announcements. Listen for the flight, the gate and what changed.",
      rate: 0.9,
      lines: [
        "Good morning. Flight SK 945 to Dubai is now boarding at gate 12.",
        "Passengers travelling to Doha on flight LT 517, please note: there has been a gate change. The flight will now depart from gate 18.",
        "Flight MR 531 to Dubai is delayed by approximately forty minutes. We apologise for the inconvenience.",
        "This is the final call for passenger Ravi Menon, travelling to Doha. Please go immediately to gate 18.",
      ],
    },
    choose: [
      { name: "gate", question: "Ravi is flying to Doha. Which gate?", right: ["gate 18", "Yes: the gate changed."], wrong: [["gate 12", "That's the Dubai flight."], ["gate 517", "That's the flight number."], ["gate 45", "Not mentioned."]] },
      { name: "final", question: "What does *final call* mean for Ravi?", right: ["Go to the gate now: boarding is about to close.", "Yes."], wrong: [["He can relax.", "No."], ["The flight is cancelled.", "No."], ["He should call someone.", "No."]] },
      { name: "lost", question: "Your bag didn't arrive. What do you say at the baggage desk?", right: ["My bag didn't arrive. Here's my baggage tag.", "Yes."], wrong: [["My luggages are missing, find.", "Not natural."], ["Give me a new bag.", "No."], ["I'll wait at the belt all night.", "Report it."]] },
    ],
    fixes: [
      { name: "luggage", question: "Correct it and type it: *My luggages are missing.*", answers: ["My luggage is missing.", "My bags are missing."], why: "*luggage* has no plural." },
      { name: "window", question: "Make it polite and type it: *Give window seat.* (start *Could I have*)", answers: ["Could I have a window seat, please?", "Could I have a window seat?"], why: "Polite." },
    ],
    teach: {
      prompt: "Teach it: what English do you need at an airport?",
      model: "At check-in, show your passport, say how many bags you're checking in, and ask for a window or aisle seat. At security, put liquids and laptops in a tray. Listen carefully to announcements: now boarding, final call, gate change and delayed. If you miss a connection, go to the transfer desk and ask to be rebooked. If your bag doesn't arrive, go to the baggage desk with your baggage tag, describe the bag, and get a reference number. Remember that luggage has no plural.",
    },
    exam: {
      sort: { question: "Which part of the airport?", columns: ["check-in", "the gate", "baggage claim"], rows: [["Window or aisle?", 0], ["Now boarding at gate 12", 1], ["My bag didn't arrive.", 2], ["Your bag is 3 kilos over.", 0]], why: "Steps of a flight." },
      tap: { question: "Tap the mistake.", text: "Excuse me, [my luggages] didn't come on the belt.", why: "*my luggage* / *my bags*." },
      fix: { question: "Type the missing word: a second flight you change to. *a ___ flight*", answers: ["connecting"], why: "*connecting flight*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "airports.p-checkin",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "At check-in, what will they usually ask first?",
      "options": [
        {
          "text": "Can I see your passport and ticket, please?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Do you like flying?",
          "feedback": "No."
        },
        {
          "text": "Where were you born?",
          "feedback": "Not usually."
        },
        {
          "text": "What's your salary?",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "airports.p-final",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*This is the final call for flight SK 945* means:",
      "options": [
        {
          "text": "Call the airline.",
          "feedback": "No."
        },
        {
          "text": "Go to the gate now: boarding is about to close.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The flight is cancelled.",
          "feedback": "No."
        },
        {
          "text": "Wait an hour.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "airports.p-gatechange",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "You hear *There has been a gate change*. What do you do?",
      "options": [
        {
          "text": "ignore it",
          "feedback": "Never."
        },
        {
          "text": "stay at the old gate",
          "feedback": "You'll miss it."
        },
        {
          "text": "go home",
          "feedback": "No."
        },
        {
          "text": "listen for the new gate and go there",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "airports.p-connection",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Your first flight was late, and you've missed your connection. Where do you go?",
      "options": [
        {
          "text": "baggage claim",
          "feedback": "Not yet."
        },
        {
          "text": "the transfer desk",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "the duty-free shop",
          "feedback": "No."
        },
        {
          "text": "the exit",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "airports.p-lost",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Your bag doesn't arrive. What do you take to the baggage desk?",
      "options": [
        {
          "text": "your baggage tag",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "your boarding pass only",
          "feedback": "The tag matters most."
        },
        {
          "text": "nothing",
          "feedback": "Take the tag."
        },
        {
          "text": "your hotel booking",
          "feedback": "Not needed first."
        }
      ]
    },
    {
      "id": "airports.p-allowance",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*Your bag is 3 kilos over the allowance* means:",
      "options": [
        {
          "text": "it's heavier than you're allowed without paying extra",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "it's lost",
          "feedback": "No."
        },
        {
          "text": "it's too small",
          "feedback": "No."
        },
        {
          "text": "it's fine",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "airports.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "Excuse me, [my luggages] didn't come.",
      "explanation": "*my luggage / my bags*.",
      "form": "tap"
    },
    {
      "id": "airports.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the gate number for the Doha flight.",
      "text": "Flight LT 517 to Doha will now depart from [gate 18].",
      "explanation": "The new gate.",
      "form": "tap"
    },
    {
      "id": "airports.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the blunt request.",
      "text": "[Give window seat.]",
      "explanation": "*Could I have a window seat, please?*",
      "form": "tap"
    },
    {
      "id": "airports.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the delay.",
      "text": "Flight MR 531 to Dubai [is delayed by approximately forty minutes].",
      "explanation": "A delay.",
      "form": "tap"
    },
    {
      "id": "airports.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the mistake.",
      "text": "I [missed my flight connection] in Doha.",
      "explanation": "*missed my connection*.",
      "form": "tap"
    },
    {
      "id": "airports.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the description that helps find a bag.",
      "text": "It's [a large black suitcase with a red ribbon on the handle].",
      "explanation": "Describe it.",
      "form": "tap"
    },
    {
      "id": "airports.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which part of the airport?",
      "columns": [
        "check-in",
        "the gate"
      ],
      "rows": [
        {
          "label": "Window or aisle?",
          "answer": [
            0
          ]
        },
        {
          "label": "Now boarding",
          "answer": [
            1
          ]
        },
        {
          "label": "Any bags to check in?",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Steps.",
      "form": "table"
    },
    {
      "id": "airports.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Announcement meaning?",
      "columns": [
        "go now",
        "wait",
        "go somewhere else"
      ],
      "rows": [
        {
          "label": "final call",
          "answer": [
            0
          ]
        },
        {
          "label": "delayed by 40 minutes",
          "answer": [
            1
          ]
        },
        {
          "label": "gate change",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Announcements.",
      "form": "table"
    },
    {
      "id": "airports.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Correct or wrong?",
      "columns": [
        "correct",
        "wrong"
      ],
      "rows": [
        {
          "label": "My luggage is missing.",
          "answer": [
            0
          ]
        },
        {
          "label": "My luggages are missing.",
          "answer": [
            1
          ]
        },
        {
          "label": "I've missed my connection.",
          "answer": [
            0
          ]
        },
        {
          "label": "I missed my flight connection.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Natural English.",
      "form": "table"
    },
    {
      "id": "airports.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word: *a ___ flight* (a second flight you change to).",
      "fields": [
        {
          "answers": [
            "connecting"
          ],
          "format": "text"
        }
      ],
      "explanation": "*connecting*.",
      "form": "fix"
    },
    {
      "id": "airports.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Could I have an aisle seat, please?"
      ],
      "explanation": "A seat.",
      "form": "fix"
    },
    {
      "id": "airports.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *My luggages are missing.*",
      "fields": [
        {
          "answers": [
            "My luggage is missing.",
            "My bags are missing."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No plural.",
      "form": "fix"
    },
    {
      "id": "airports.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it polite and type it: *Give window seat.* (start *Could I have*)",
      "fields": [
        {
          "answers": [
            "Could I have a window seat, please?",
            "Could I have a window seat?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Polite.",
      "form": "fix"
    },
    {
      "id": "airports.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "I've missed my connecting flight."
      ],
      "explanation": "A missed connection.",
      "form": "fix"
    },
    {
      "id": "airports.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Report a missing bag and type it: (start *My bag didn't arrive*)",
      "fields": [
        {
          "answers": [
            "My bag didn't arrive. Here's my baggage tag.",
            "My bag didn't arrive.",
            "My bag didn't arrive. Here's the baggage tag."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Reporting.",
      "form": "fix"
    },
    {
      "id": "airports.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What do you usually do at check-in? [2]",
      "modelAnswer": "Show your passport and ticket, and check in your bags.\nChoose a seat and get your boarding pass.",
      "form": "short"
    },
    {
      "id": "airports.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What do final call and gate change mean? [2]",
      "modelAnswer": "Final call: go to the gate now, boarding is closing.\nGate change: the flight leaves from a different gate.",
      "form": "short"
    },
    {
      "id": "airports.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What should you do if your bag doesn't arrive? [3]",
      "modelAnswer": "Go to the baggage services desk with your baggage tag.\nDescribe the bag clearly.\nGet a reference number and ask when and where it will be delivered.",
      "form": "short"
    },
  ],
  // practice-bank:end
};

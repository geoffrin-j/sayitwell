/**
 * Branching role-plays (docs/vision.md, conversation practice). The other person speaks (browser voice); the learner
 * chooses a reply, hears how it comes across, says it aloud (checked by speech recognition where available), and the
 * other person reacts to that choice. Blunt or unclear replies get a cooler reaction and a chance to recover. Each
 * scene has more than one ending. Levels follow the path. Content, not UI; all original, invented people.
 *
 * Lines are "Name: text" so each speaker gets a voice (one or two capitalised words before the colon).
 */
import type { DailyLevel } from "./today";

export interface RoleChoice {
  /** What the learner says. */
  say: string;
  /** How it comes across: good (natural and polite), ok (works but could be better), poor (blunt or unclear). */
  tone: "good" | "ok" | "poor";
  /** One short sentence on why. */
  note: string;
  next: string;
}

export interface RoleNode {
  id: string;
  /** What the other person says ("Name: text"). */
  lines: string[];
  choices?: RoleChoice[];
  /** An ending: a short title and what happened. */
  end?: { title: string; text: string; good: boolean };
}

export interface RolePlay {
  id: string;
  level: DailyLevel;
  title: string;
  /** Who you are and what you want. */
  setup: string;
  /** Lesson that teaches the language (optional). */
  lesson?: string;
  nodes: RoleNode[];
}

export const ROLEPLAYS: RolePlay[] = [
  {
    id: "rp-pharmacy",
    level: "Starting",
    title: "At the pharmacy",
    setup: "You have a sore throat. You go to a pharmacy and want something for it.",
    lesson: "health-words",
    nodes: [
      {
        id: "start",
        lines: ["Rekha: Good morning. How can I help you?"],
        choices: [
          { say: "Good morning. I have a sore throat. Do you have something for it?", tone: "good", note: "Polite, and it says exactly what you need.", next: "how-long" },
          { say: "Sore throat medicine.", tone: "poor", note: "Understandable, but it sounds abrupt. Add a greeting and a full sentence.", next: "abrupt" },
          { say: "Hi. My throat hurts.", tone: "ok", note: "Clear, but you could ask for what you want.", next: "how-long" },
        ],
      },
      {
        id: "abrupt",
        lines: ["Rekha: Sorry, what's the problem exactly?"],
        choices: [
          { say: "Sorry. I have a sore throat. Do you have something for it?", tone: "good", note: "A good recovery: polite and clear.", next: "how-long" },
          { say: "Throat. Pain.", tone: "poor", note: "Still too short. Try a full sentence.", next: "how-long" },
        ],
      },
      {
        id: "how-long",
        lines: ["Rekha: I see. How long have you had it?"],
        choices: [
          { say: "Since yesterday morning.", tone: "good", note: "Natural and exact.", next: "fever" },
          { say: "For two days.", tone: "good", note: "Clear and correct.", next: "fever" },
          { say: "Since two days.", tone: "poor", note: "A common slip: say *for two days* or *since Monday*.", next: "fever" },
        ],
      },
      {
        id: "fever",
        lines: ["Rekha: Do you have a fever as well?"],
        choices: [
          { say: "No, just the sore throat.", tone: "good", note: "Clear.", next: "offer" },
          { say: "Yes, a little. It was a hundred last night.", tone: "good", note: "Clear, with a useful detail.", next: "doctor" },
        ],
      },
      {
        id: "offer",
        lines: ["Rekha: These lozenges should help. Take one every three hours. That's eighty rupees."],
        choices: [
          { say: "Thank you. Can I pay by UPI?", tone: "good", note: "Polite and practical.", next: "end-good" },
          { say: "Give.", tone: "poor", note: "Sounds rude. Say *Thank you* and ask how to pay.", next: "end-ok" },
        ],
      },
      {
        id: "doctor",
        lines: ["Rekha: With a fever, it's better to see a doctor. The clinic next door is open until one. For now, these lozenges will help your throat."],
        choices: [
          { say: "OK, I'll go to the clinic. Thank you for your help.", tone: "good", note: "Polite, and you followed good advice.", next: "end-doctor" },
          { say: "No need. Just give me tablets.", tone: "poor", note: "Abrupt, and ignoring a professional's advice.", next: "end-ok" },
        ],
      },
      { id: "end-good", lines: ["Rekha: Of course. I hope you feel better soon."], end: { title: "Done, and politely", text: "You got what you needed, clearly and politely.", good: true } },
      { id: "end-doctor", lines: ["Rekha: You're welcome. Take care."], end: { title: "Good advice taken", text: "You explained clearly and took the pharmacist's advice.", good: true } },
      { id: "end-ok", lines: ["Rekha: OK. Here you are."], end: { title: "Done, but a bit cold", text: "You got the medicine, but some replies sounded abrupt. Try again with full, polite sentences.", good: false } },
    ],
  },
  {
    id: "rp-appointment",
    level: "Starting",
    title: "Booking a doctor's appointment",
    setup: "You call a clinic to book an appointment with Dr Joseph this week.",
    lesson: "calls-meetings",
    nodes: [
      {
        id: "start",
        lines: ["Receptionist: Good afternoon, City Clinic. How can I help?"],
        choices: [
          { say: "Hello, I'd like to book an appointment with Dr Joseph, please.", tone: "good", note: "Clear and polite: the reason first.", next: "when" },
          { say: "Is this the clinic? I want doctor.", tone: "poor", note: "Unclear. Say what you want in one full sentence.", next: "unclear" },
        ],
      },
      {
        id: "unclear",
        lines: ["Receptionist: Yes, this is City Clinic. Would you like to make an appointment?"],
        choices: [{ say: "Yes, please. With Dr Joseph, if possible.", tone: "good", note: "A good recovery.", next: "when" }],
      },
      {
        id: "when",
        lines: ["Receptionist: Dr Joseph has Thursday at ten thirty or Friday at four. Which is better for you?"],
        choices: [
          { say: "Friday at four, please.", tone: "good", note: "Clear.", next: "name" },
          { say: "Sorry, could you repeat the times?", tone: "good", note: "Asking again is better than guessing.", next: "repeat" },
          { say: "Any time.", tone: "ok", note: "Too vague: choose one so they can book it.", next: "repeat" },
        ],
      },
      {
        id: "repeat",
        lines: ["Receptionist: Of course. Thursday at ten thirty, or Friday at four in the afternoon."],
        choices: [
          { say: "Thursday at ten thirty, please.", tone: "good", note: "Clear.", next: "name" },
          { say: "Friday at four, please.", tone: "good", note: "Clear.", next: "name" },
        ],
      },
      {
        id: "name",
        lines: ["Receptionist: Fine. Can I have your name and phone number, please?"],
        choices: [
          { say: "Yes, it's Anu Varghese, and my number is nine eight four seven, two one three, five six eight.", tone: "good", note: "Name, then the number in small groups: easy to write down.", next: "end-good" },
          { say: "Myself Anu.", tone: "poor", note: "A common habit: say *My name is Anu* or *It's Anu*. And give the number too.", next: "number" },
        ],
      },
      {
        id: "number",
        lines: ["Receptionist: Thank you, Anu. And your phone number?"],
        choices: [{ say: "It's nine eight four seven, two one three, five six eight.", tone: "good", note: "Small groups, said slowly.", next: "end-good" }],
      },
      { id: "end-good", lines: ["Receptionist: Thank you. You're booked with Dr Joseph. Please come ten minutes early."], end: { title: "Appointment booked", text: "You booked the appointment and gave your details clearly.", good: true } },
    ],
  },
  {
    id: "rp-return",
    level: "Building",
    title: "Returning a faulty product",
    setup: "You bought a mixer at an electronics shop last week. It has stopped working. You have the bill. You want a replacement.",
    lesson: "problem-words",
    nodes: [
      {
        id: "start",
        lines: ["Vinod: Hello. How can I help you?"],
        choices: [
          { say: "Hi. I bought this mixer here last week, and it's stopped working. Here's the bill.", tone: "good", note: "The facts first, with proof.", next: "what" },
          { say: "Your mixer is useless. I want my money back now.", tone: "poor", note: "Angry openings make people defensive. Start with the facts.", next: "defensive" },
        ],
      },
      {
        id: "defensive",
        lines: ["Vinod: Please calm down, sir. What exactly is the problem?"],
        choices: [
          { say: "Sorry. It stopped working after three days. The motor makes a noise but doesn't turn.", tone: "good", note: "A good recovery: calm and specific.", next: "what" },
          { say: "Just give me a new one.", tone: "poor", note: "Still no facts. Say what's wrong.", next: "what" },
        ],
      },
      {
        id: "what",
        lines: ["Vinod: I see. Would you like us to repair it? It's under warranty."],
        choices: [
          { say: "I'd prefer a replacement, as it's only a week old.", tone: "good", note: "Says what you want, with a reason.", next: "manager" },
          { say: "A repair is fine, if it's quick.", tone: "good", note: "Also reasonable: you're clear about what you'll accept.", next: "repair" },
          { say: "No repair. Replacement.", tone: "ok", note: "Clear, but blunt. Add a reason and *please*.", next: "manager" },
        ],
      },
      {
        id: "manager",
        lines: ["Vinod: For a replacement, I need to ask the manager. One moment.", "Manager: Hello. I understand the mixer stopped working after a week?"],
        choices: [
          { say: "Yes, that's right. I'd like a replacement, please. I have the bill here.", tone: "good", note: "Calm, clear and firm.", next: "end-replace" },
          { say: "Yes. And if you don't replace it, I'll post a bad review everywhere.", tone: "poor", note: "Threats usually make things harder. Stay calm and firm.", next: "end-repair" },
        ],
      },
      {
        id: "repair",
        lines: ["Vinod: We can repair it in three days. Is that OK?"],
        choices: [
          { say: "Three days is fine. Could you call me when it's ready?", tone: "good", note: "Agreeing, and arranging the next step.", next: "end-repair-good" },
          { say: "Three days is too long. Could you replace it instead?", tone: "good", note: "Polite, and you're clear about what you need.", next: "manager" },
        ],
      },
      { id: "end-replace", lines: ["Manager: Of course. We'll give you a new one now. Sorry for the trouble."], end: { title: "Replaced", text: "Facts first, a clear request, and calm firmness: you got a replacement.", good: true } },
      { id: "end-repair-good", lines: ["Vinod: Sure. We'll call you on Thursday."], end: { title: "Repair arranged", text: "You agreed a repair and arranged the next step clearly.", good: true } },
      { id: "end-repair", lines: ["Manager: We'll send it for repair, as the warranty says."], end: { title: "Only a repair", text: "The threat didn't help. Calm, specific requests usually get better results.", good: false } },
    ],
  },
  {
    id: "rp-leave",
    level: "Building",
    title: "Asking your manager for leave",
    setup: "You need Friday off for your cousin's wedding. You ask your manager, Priya, in person.",
    lesson: "polite-requests",
    nodes: [
      {
        id: "start",
        lines: ["Priya: Hi. Did you want to see me?"],
        choices: [
          { say: "Yes, have you got a minute? I'd like to ask about taking Friday off.", tone: "good", note: "Polite, and the request comes early.", next: "why" },
          { say: "I won't come on Friday.", tone: "poor", note: "It sounds like you're telling, not asking.", next: "cool" },
          { say: "Sorry to disturb you, madam, I humbly request…", tone: "ok", note: "Very formal for a conversation. Just ask politely.", next: "why" },
        ],
      },
      {
        id: "cool",
        lines: ["Priya: Oh. Is something wrong?"],
        choices: [{ say: "Sorry, I meant to ask: could I take Friday off? It's my cousin's wedding.", tone: "good", note: "A good recovery: you turned it into a request.", next: "work" }],
      },
      {
        id: "why",
        lines: ["Priya: Sure. What's it for?"],
        choices: [
          { say: "My cousin's getting married in Kannur.", tone: "good", note: "One short reason is enough.", next: "work" },
          { say: "Family function, very important, everyone is coming, my mother said I must…", tone: "ok", note: "Too much detail. One sentence is enough.", next: "work" },
        ],
      },
      {
        id: "work",
        lines: ["Priya: OK. What about the client report? It's due on Friday."],
        choices: [
          { say: "I'll finish it by Thursday evening and send it to you.", tone: "good", note: "You've solved the manager's worry.", next: "end-yes" },
          { say: "Arun can handle it. I'll brief him on Wednesday.", tone: "good", note: "Cover arranged: a good answer.", next: "end-yes" },
          { say: "I don't know.", tone: "poor", note: "The manager's main worry is the work. Offer a plan.", next: "end-maybe" },
        ],
      },
      { id: "end-yes", lines: ["Priya: Great, then that's fine. Enjoy the wedding!"], end: { title: "Leave agreed", text: "A polite request, one reason and a plan for your work: an easy yes.", good: true } },
      { id: "end-maybe", lines: ["Priya: Let's talk again tomorrow when you have a plan for the report."], end: { title: "Not yet", text: "Close, but you needed a plan for your work. Try again and offer one.", good: false } },
    ],
  },
  {
    id: "rp-interview",
    level: "Professional",
    title: "The first minutes of a job interview",
    setup: "You're interviewing for a customer support role at a telecom company. The interviewer is Mr Menon.",
    lesson: "interviews",
    nodes: [
      {
        id: "start",
        lines: ["Menon: Good morning. Please have a seat. Did you find the office easily?"],
        choices: [
          { say: "Good morning. Yes, thank you, the metro stops right outside.", tone: "good", note: "Friendly small talk: a confident start.", next: "about" },
          { say: "Yes.", tone: "ok", note: "Fine, but a little more sounds warmer.", next: "about" },
        ],
      },
      {
        id: "about",
        lines: ["Menon: Good. So, tell me about yourself."],
        choices: [
          { say: "I'm a customer support executive with three years' experience, mostly handling billing problems for a bank.", tone: "good", note: "Your role and experience in one clear sentence.", next: "example" },
          { say: "Myself Arjun, I am from Thrissur, my father is a teacher, I did my schooling in…", tone: "poor", note: "Starts with *Myself* and goes into your life story. Start with your work.", next: "redirect" },
        ],
      },
      {
        id: "redirect",
        lines: ["Menon: Thank you. Could you tell me more about your work experience?"],
        choices: [{ say: "Of course. I've worked in customer support for three years, mostly on billing problems.", tone: "good", note: "A good recovery: straight to your work.", next: "example" }],
      },
      {
        id: "example",
        lines: ["Menon: Can you give me an example of a difficult customer you handled?"],
        choices: [
          { say: "Yes. A customer was charged twice and was very angry. I listened, apologised, refunded the extra charge the same day and called him back to confirm.", tone: "good", note: "Situation, action, result: a strong example.", next: "weakness" },
          { say: "I am very patient with all customers.", tone: "ok", note: "A claim, not an example. Tell one real story.", next: "weakness" },
        ],
      },
      {
        id: "weakness",
        lines: ["Menon: And what's one thing you'd like to improve?"],
        choices: [
          { say: "Speaking in meetings. I used to stay quiet, so I've started preparing one point before each meeting.", tone: "good", note: "Honest, with what you're doing about it.", next: "end-good" },
          { say: "I have no weaknesses.", tone: "poor", note: "Sounds unaware. Choose a real one you're working on.", next: "end-ok" },
        ],
      },
      { id: "end-good", lines: ["Menon: That's very good to hear. Do you have any questions for me?"], end: { title: "A strong start", text: "Clear answers about your work, a real example and an honest weakness: a strong interview.", good: true } },
      { id: "end-ok", lines: ["Menon: I see. Well, thank you for coming in."], end: { title: "Could be stronger", text: "Some answers were vague. Try again with real examples and an honest weakness.", good: false } },
    ],
  },
  {
    id: "rp-customer",
    level: "Professional",
    title: "Calming an upset customer",
    setup: "You work at a mobile shop's service desk. A customer, Mrs Nair, has come back for the third time with the same phone problem.",
    lesson: "answering-questions",
    nodes: [
      {
        id: "start",
        lines: ["Nair: This is the third time I'm here! My phone still switches off by itself. This is unacceptable!"],
        choices: [
          { say: "I'm really sorry about that. Coming back three times is frustrating. Let me look at it now.", tone: "good", note: "You acknowledged her feelings and took action.", next: "details" },
          { say: "Madam, please don't shout.", tone: "poor", note: "It's true, but it sounds like blame. Acknowledge the problem first.", next: "angrier" },
        ],
      },
      {
        id: "angrier",
        lines: ["Nair: I'm not shouting! I'm just tired of coming here!"],
        choices: [{ say: "I understand, and I'm sorry. Let's sort it out properly today.", tone: "good", note: "A good recovery: calm and on her side.", next: "details" }],
      },
      {
        id: "details",
        lines: ["Nair: Fine. It switches off when the battery is still at forty or fifty per cent."],
        choices: [
          { say: "Thank you, that helps. So it switches off even when there's battery left. Is that right?", tone: "good", note: "Checking you've understood shows you're listening.", next: "options" },
          { say: "OK.", tone: "ok", note: "Too short: show you've understood.", next: "options" },
        ],
      },
      {
        id: "options",
        lines: ["Nair: Yes. So what are you going to do this time?"],
        choices: [
          { say: "Since this is the third time, I'll replace the battery today, free of charge. It'll take about an hour.", tone: "good", note: "A clear action, with a time.", next: "end-good" },
          { say: "I'll check with my manager whether we can replace the phone, and call you by six this evening.", tone: "good", note: "Honest about what you can promise, with a deadline.", next: "end-good" },
          { say: "We'll try again. Come back next week.", tone: "poor", note: "Vague, and asks her to come back a fourth time.", next: "end-bad" },
        ],
      },
      { id: "end-good", lines: ["Nair: All right. Thank you. That's what I needed to hear."], end: { title: "Customer calmed", text: "You acknowledged her frustration, checked the facts and offered a clear plan.", good: true } },
      { id: "end-bad", lines: ["Nair: I want to speak to your manager."], end: { title: "Still upset", text: "A vague answer after three visits made it worse. Offer a clear action with a time.", good: false } },
    ],
  },
];

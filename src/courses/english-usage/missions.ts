/**
 * Real-world missions (docs/vision.md, next steps 6): small tasks done off the site, so learners use English with real
 * people. Three levels that follow the path (Starting: Units 0–7, Building: 8–18, Professional: 19–26), never locked.
 * Each mission: what to do, phrases to prepare (with Listen buttons), the lesson that teaches them, and questions to
 * answer afterwards. Safe, everyday situations only: people you know, shops, offices and official helplines; nothing
 * that asks learners to approach strangers alone or share personal details. Content, not UI.
 */
import type { DailyLevel } from "./today";

export interface Mission {
  id: string;
  level: DailyLevel;
  title: string;
  /** What to do, in one or two sentences. */
  task: string;
  /** Phrases to prepare and say aloud first. */
  phrases: string[];
  /** Lesson id that teaches what's needed. */
  lesson?: string;
  /** A safety or courtesy note, if useful. */
  note?: string;
}

export const MISSIONS: Mission[] = [
  // Starting (Units 0–7)
  { id: "m-hello", level: "Starting", title: "Say hello in English", task: "Greet three people you know (family, friends, a colleague) in English today, and answer when they reply.", phrases: ["Hi! How's it going?", "Not bad, thanks. And you?", "See you later!"], lesson: "everyday-chunks" },
  { id: "m-introduce", level: "Starting", title: "Introduce yourself", task: "Introduce yourself in English to a friend or family member, as if you were meeting for the first time: name, home, work or study, one thing you like.", phrases: ["Hi, I'm Anu.", "I live in Thrissur with my family.", "I work in a pharmacy.", "In my free time, I like cooking."], lesson: "introduce-yourself" },
  { id: "m-shop", level: "Starting", title: "Buy something in English", task: "In a shop where staff speak English (a supermarket, a bakery, a phone shop), ask for one thing and pay, all in English.", phrases: ["Excuse me, do you have…?", "How much is this?", "Can I pay by UPI?", "Thank you!"], lesson: "shop-words" },
  { id: "m-repeat", level: "Starting", title: "Ask someone to repeat", task: "Watch or listen to something in English with a friend, or talk to someone who speaks English. Use each of these phrases at least once.", phrases: ["Sorry, could you say that again?", "What does … mean?", "Could you speak a little more slowly, please?"], lesson: "not-understand" },
  { id: "m-numbers", level: "Starting", title: "Numbers out loud", task: "Read your phone number, today's date and the price of something you bought this week aloud in English to a friend, and ask them to write them down. Check they got them right.", phrases: ["My number is nine eight four seven…", "Today is the sixteenth of November.", "It cost three hundred and fifty rupees."], lesson: "big-numbers" },
  { id: "m-plans", level: "Starting", title: "Make a plan", task: "Make a real plan with a friend in English: what, when and where. Send it as a message, then confirm it.", phrases: ["Are you free on Saturday?", "How about the café near the bus stand at five?", "Great, see you there."], lesson: "plan-words" },
  { id: "m-doctor", level: "Starting", title: "Describe how you feel", task: "Next time you visit a doctor or a pharmacy where English is spoken, describe one problem in English. Or practise with a family member playing the doctor.", phrases: ["I have a headache.", "It started two days ago.", "It hurts here.", "Should I take this before or after food?"], lesson: "health-words" },
  { id: "m-directions", level: "Starting", title: "Give directions", task: "Explain in English, to a friend or family member, how to get from your home to a place nearby (a shop, a bus stop, a temple or church).", phrases: ["Go straight for about two hundred metres.", "Turn left at the junction.", "It's opposite the bank."], lesson: "direction-words" },
  // Building (Units 8–18)
  { id: "m-story", level: "Building", title: "Tell a story", task: "Tell a friend a true story in English: something that happened to you this month. Use first, then and in the end.", phrases: ["Last week, something funny happened.", "First, …", "Then, …", "In the end, …"], lesson: "story-order" },
  { id: "m-call", level: "Building", title: "Make a phone call", task: "Call a shop, clinic or office where staff speak English to ask one question (opening hours, a price, an appointment). Write the answer down.", phrases: ["Hello, I'm calling to ask about…", "Could you tell me your opening hours?", "Sorry, could you repeat the number?", "Thank you for your help."], lesson: "calls-meetings", note: "Choose a business or office you'd call anyway; never give personal details you don't need to." },
  { id: "m-opinion", level: "Building", title: "Give your opinion", task: "Talk with a friend in English about something in the news or a film you both saw. Give your opinion with a reason, and ask for theirs.", phrases: ["In my view, …", "because…", "What do you think?", "That's a fair point."], lesson: "opinion-words" },
  { id: "m-voicemail", level: "Building", title: "Leave a clear message", task: "Leave a voice message in English for a friend: who you are, why you're calling, what you need, and how to reach you.", phrases: ["Hi, it's Ravi.", "I'm calling about Saturday.", "Could you call me back after six?", "My number is…"], lesson: "phone-messages" },
  { id: "m-say-no", level: "Building", title: "Say no politely", task: "Next time you need to refuse something (an invitation, a request, a sales call), do it politely in English.", phrases: ["Thanks for asking, but I'm afraid I can't.", "I'd love to, but I'm busy that day.", "Maybe another time?"], lesson: "saying-no" },
  { id: "m-review", level: "Building", title: "Write a review", task: "Write a short, honest review in English (four to six sentences) of a place you visited, a book or a film, and share it with a friend or post it where you normally would.", phrases: ["I visited… last weekend.", "What I liked most was…", "The only problem was…", "I'd recommend it for…"] },
  { id: "m-small-talk", level: "Building", title: "Small talk for five minutes", task: "Have a five-minute chat in English with someone you know: the weekend, work, food, weather. Keep it going with questions.", phrases: ["How was your weekend?", "Oh really? What happened?", "That sounds great.", "Anyway, it was nice talking to you."], lesson: "small-talk" },
  { id: "m-news", level: "Building", title: "Retell the news", task: "Read or listen to one short news story in English, then tell it to someone in your own words in under a minute.", phrases: ["I read that…", "Apparently, …", "The main point is…", "I think…"], lesson: "skimming" },
  // Professional (Units 19–26)
  { id: "m-email", level: "Professional", title: "Send a real email in English", task: "Write and send a real email in English: a request, a complaint or a thank-you. Check it with the writing checker first.", phrases: ["I'm writing to ask about…", "Could you please…by Friday?", "Thank you for your help.", "Kind regards,"], lesson: "emails" },
  { id: "m-interview-practice", level: "Professional", title: "Practise a job interview", task: "Ask a friend or family member to interview you in English for a job you'd like, using five common questions. Answer with examples.", phrases: ["I'm a … with … years' experience.", "For example, last year I…", "My biggest strength is…", "Could you tell me more about the role?"], lesson: "interviews" },
  { id: "m-interview-someone", level: "Professional", title: "Interview someone about their work", task: "Interview someone you know (a relative, a colleague, a shop owner you know well) about their job for ten minutes in English. Ask follow-up questions, then write a five-sentence summary.", phrases: ["How did you start this work?", "What's a normal day like?", "What's the hardest part?", "Could you give me an example?"], note: "Ask permission first, and don't share what they tell you without their agreement." },
  { id: "m-meeting", level: "Professional", title: "Speak up in a meeting or class", task: "In a meeting, class or group discussion conducted in English, make at least one point: get a turn, give your point with a reason, and respond to someone.", phrases: ["Can I add something here?", "I think…, because…", "Building on what Priya said, …"], lesson: "gd-basics" },
  { id: "m-disagree", level: "Professional", title: "Disagree politely", task: "In a real conversation in English, disagree with someone politely, with a reason, and stay friendly.", phrases: ["I see what you mean, but…", "I'm not sure I agree, because…", "That's a fair point."], lesson: "disagree-politely" },
  { id: "m-talk", level: "Professional", title: "Give a short talk", task: "Give a two- or three-minute talk in English to a few people (family, friends, a class or club) on a topic you know. Take two questions at the end.", phrases: ["Good morning, everyone. Today I'd like to talk about…", "That brings me to my second point.", "To wrap up, …", "That's a good question."], lesson: "talk-opening" },
  { id: "m-complaint", level: "Professional", title: "Sort out a problem", task: "Next time something goes wrong with a product or service, sort it out in English, by email or phone: the facts, the problem, what you want, by when.", phrases: ["I'm writing about my order number…", "Unfortunately, …", "I'd like a replacement.", "Could you let me know by Friday?"], lesson: "complaint-email" },
  { id: "m-teach", level: "Professional", title: "Teach someone a little English", task: "Help someone who is starting out: teach them three useful phrases from the first units, the way Asha helped Bindu. Teaching is one of the best ways to learn.", phrases: ["Sorry, could you say that again?", "I'm…, and I live in…", "How much is this?"], lesson: "not-understand" },
];

export const MISSION_LEVELS: DailyLevel[] = ["Starting", "Building", "Professional"];

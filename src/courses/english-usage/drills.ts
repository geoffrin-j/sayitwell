/**
 * Quick-response drills (docs/vision.md, conversation practice): the browser asks a question aloud and the learner
 * answers within a few seconds, to build speed for real conversation. Any sensible answer is fine; the point is to
 * start speaking quickly. Each prompt has one or two short model answers shown afterwards. Levels follow the path
 * (Starting: Units 0–7, Building: 8–18, Professional: 19–26). Content, not UI. All original.
 */
import type { DailyLevel } from "./today";

export interface DrillPrompt {
  /** What the browser says. */
  say: string;
  /** Short natural answers, shown after the learner has answered. */
  models: string[];
}

export interface DrillSet {
  id: string;
  level: DailyLevel;
  title: string;
  intro: string;
  prompts: DrillPrompt[];
}

/** Seconds to start answering, by level. */
export const DRILL_SECONDS: Record<DailyLevel, number> = { Starting: 6, Building: 5, Professional: 4 };

export const DRILLS: DrillSet[] = [
  {
    id: "d-replies",
    level: "Starting",
    title: "Everyday replies",
    intro: "Short replies people use all day. Answer the way you would to a friend.",
    prompts: [
      { say: "Hi! How are you?", models: ["I'm fine, thanks. And you?", "Not bad, thanks. How about you?"] },
      { say: "Thank you so much for your help.", models: ["You're welcome.", "No problem at all."] },
      { say: "Sorry I'm late.", models: ["That's OK. Don't worry.", "No problem. We've just started."] },
      { say: "Would you like some tea?", models: ["Yes, please. Thank you.", "No, thanks. I'm fine."] },
      { say: "See you tomorrow!", models: ["See you! Have a good evening.", "Bye! See you tomorrow."] },
      { say: "Can you help me with this bag?", models: ["Sure, no problem.", "Of course. Where shall I put it?"] },
      { say: "Is this seat free?", models: ["Yes, please sit down.", "Sorry, my friend is sitting there."] },
      { say: "Have a nice weekend!", models: ["Thanks, you too!", "Thank you. Same to you!"] },
      { say: "Excuse me, what time is it?", models: ["It's about half past four.", "Sorry, I don't have a watch."] },
      { say: "I passed my exam!", models: ["Congratulations! That's great news.", "Well done! You worked hard for it."] },
    ],
  },
  {
    id: "d-about-you",
    level: "Starting",
    title: "About you",
    intro: "Questions people ask when they meet you. Answer about yourself, in a full short sentence.",
    prompts: [
      { say: "What's your name?", models: ["I'm Anu.", "My name is Anu."] },
      { say: "Where are you from?", models: ["I'm from Palakkad.", "I'm from a village near Kollam."] },
      { say: "What do you do?", models: ["I work in a shop.", "I'm a student at a college in Thrissur."] },
      { say: "Where do you live now?", models: ["I live in Kochi, near the metro station.", "I live with my family in Kannur."] },
      { say: "Do you have any brothers or sisters?", models: ["Yes, I have one older sister.", "No, I'm an only child."] },
      { say: "What do you like doing at the weekend?", models: ["I like watching films with my friends.", "I usually visit my grandparents."] },
      { say: "What's your favourite food?", models: ["I love fish curry and rice.", "My favourite is my mother's biryani."] },
      { say: "How do you get to work or college?", models: ["I take the bus.", "I go by scooter."] },
      { say: "What time do you usually get up?", models: ["I usually get up at six.", "Around half past six on weekdays."] },
      { say: "Why are you learning English?", models: ["I want a better job.", "I want to speak confidently at work."] },
    ],
  },
  {
    id: "d-out",
    level: "Building",
    title: "Out and about",
    intro: "Shops, buses, offices and phone calls. Answer as if it's really happening.",
    prompts: [
      { say: "Cash or UPI?", models: ["UPI, please.", "I'll pay cash."] },
      { say: "Which size do you need?", models: ["Medium, please.", "Do you have it in large?"] },
      { say: "Sorry, we don't have that one. Is this OK?", models: ["Yes, that's fine.", "Do you know when the other one will come in?"] },
      { say: "Where would you like to go?", models: ["To the railway station, please.", "Can you take me to MG Road?"] },
      { say: "Can I have your phone number for the bill?", models: ["Sure. It's nine eight four seven, two one three, five six eight.", "I'd rather not, if that's OK."] },
      { say: "Your appointment is on Friday at three. Is that OK?", models: ["Yes, Friday at three is fine.", "Could we make it a bit later, around five?"] },
      { say: "Hello, who's calling, please?", models: ["Hi, this is Ravi from the accounts team.", "It's Anu. I'm calling about my order."] },
      { say: "Could you fill in this form, please?", models: ["Sure. Do you have a pen?", "Of course. Which parts do I need to fill in?"] },
      { say: "How was your trip?", models: ["It was great, thanks. A bit tiring, though.", "Long, but the hills were beautiful."] },
      { say: "Is everything OK with your food?", models: ["Yes, it's delicious, thank you.", "It's a bit cold. Could you warm it up?"] },
    ],
  },
  {
    id: "d-opinions",
    level: "Building",
    title: "Quick opinions",
    intro: "Give an opinion and one reason, quickly. One or two sentences is enough.",
    prompts: [
      { say: "Do you prefer the city or the village?", models: ["The village, because it's quieter.", "The city. There's more to do."] },
      { say: "Is it better to study in the morning or at night?", models: ["The morning, I think. My mind is fresh.", "At night, because it's quiet."] },
      { say: "Should children have phones?", models: ["Older children, yes, but with limits.", "Not until they're about fourteen, I think."] },
      { say: "What's the best way to learn English?", models: ["A little every day, and speaking as much as possible.", "Reading and listening every day, I think."] },
      { say: "Is online shopping a good idea?", models: ["Mostly, yes. It saves time, but check the reviews.", "For some things. I prefer seeing clothes in a shop."] },
      { say: "Bus or scooter: which is better?", models: ["The bus, because it's cheaper and safer.", "A scooter. It's faster in traffic."] },
      { say: "Is it better to save money or spend it?", models: ["Save some and spend some.", "Save first, I think. You never know what will happen."] },
      { say: "What did you think of the last film you saw?", models: ["I loved it. The story was really clever.", "It was too long, to be honest."] },
      { say: "Should shops close on Sundays?", models: ["No, Sunday is when most people can shop.", "Small shops, maybe, so the owners can rest."] },
      { say: "Is it a good idea to work from home?", models: ["A few days a week, yes.", "It depends on the job and your home."] },
    ],
  },
  {
    id: "d-work",
    level: "Professional",
    title: "At work",
    intro: "Quick answers in meetings, on calls and in the corridor. Clear and polite.",
    prompts: [
      { say: "Can you finish the report by Friday?", models: ["Yes, I'll send it by Friday afternoon.", "I'll need until Monday. Is that OK?"] },
      { say: "Do you have a minute?", models: ["Sure, what's up?", "Can it wait ten minutes? I'm on a call."] },
      { say: "Could you take the minutes today?", models: ["Of course, no problem.", "I took them last time. Could someone else take them?"] },
      { say: "What do you think of the new plan?", models: ["I like it, but the timeline looks tight.", "It makes sense. I'd just add more time for testing."] },
      { say: "The client wants it a week early. Is that possible?", models: ["It's possible if we drop one feature.", "I'm afraid not without extra help."] },
      { say: "Sorry, could you explain that again?", models: ["Sure. In short, we need two more days.", "Of course. Let me put it another way."] },
      { say: "Who's handling the supplier calls this week?", models: ["Divya is, while I'm on leave.", "I am. I'll update you on Thursday."] },
      { say: "Can we move the meeting to tomorrow?", models: ["Yes, any time after ten works for me.", "Tomorrow's difficult. How about Thursday?"] },
      { say: "Is everything on track?", models: ["Yes, we're on track to meet the deadline.", "Mostly. We're a day behind on testing."] },
      { say: "Any questions before we finish?", models: ["Just one: when is the next review?", "No, that's all clear. Thank you."] },
    ],
  },
  {
    id: "d-interview",
    level: "Professional",
    title: "Interview questions",
    intro: "Common interview questions. Start answering quickly; a short, clear first sentence is the goal.",
    prompts: [
      { say: "Tell me about yourself.", models: ["I'm a customer support executive with three years' experience.", "I'm a commerce graduate, and I've worked in accounts for two years."] },
      { say: "Why do you want this job?", models: ["Because I want to grow in customer service, and your company is known for it.", "I'd like more responsibility, and this role offers that."] },
      { say: "What's your biggest strength?", models: ["I stay calm with difficult customers.", "I'm organised. I rarely miss a deadline."] },
      { say: "What's one weakness you're working on?", models: ["Public speaking. I've joined a speaking club to improve.", "I used to take on too much, so now I plan my week."] },
      { say: "Tell me about a problem you solved.", models: ["Last year, I cut billing errors by checking every bill against the order.", "We had long queues, so I suggested a second counter at lunchtime."] },
      { say: "Where do you see yourself in five years?", models: ["Leading a small team, I hope.", "In a senior role in this field, with more responsibility."] },
      { say: "Why did you leave your last job?", models: ["I wanted to learn new skills and grow.", "The company closed its branch in my city."] },
      { say: "Are you comfortable working shifts?", models: ["Yes, I've worked night shifts before.", "Yes, as long as I know the schedule in advance."] },
      { say: "What salary are you expecting?", models: ["Something in line with the market for this role.", "I'd like to understand the role better first, but around twenty-five thousand a month."] },
      { say: "Do you have any questions for us?", models: ["Yes. What would success look like in the first six months?", "Could you tell me more about the team?"] },
    ],
  },
];

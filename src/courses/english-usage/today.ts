/**
 * Daily topics for the Today plan (components/Today.tsx): the learner speaks for about a minute on the topic with the
 * speaking coach, then writes three sentences on it with the checker. Topics follow how far the learner is on the
 * path: Starting (Units 0–7), Building (Units 8–18), Professional (Units 19–26 and the routes after them). Content, not UI. All original.
 * Every model must pass the checker and the coach with no "fix" findings (npm run check).
 */
import { CHECKPOINTS } from "./checkpoints";

export interface DailyTopic {
  id: string;
  /** The topic, as a short instruction. */
  topic: string;
  /** Key words for a cue card: what to say, in order. */
  cues: string[];
  /** A model answer, sentence by sentence (3–5 sentences). */
  model: string[];
}

export type DailyLevel = "Starting" | "Building" | "Professional";

export const DAILY_TOPICS: Record<DailyLevel, DailyTopic[]> = {
  Starting: [
    { id: "s-me", topic: "Introduce yourself: your name, where you live and what you do.", cues: ["I'm…", "I live in…", "I work / study…", "I like…"], model: ["I'm Divya.", "I live in Kollam with my parents.", "I work in a pharmacy near the bus stand.", "In my free time, I like cooking."] },
    { id: "s-morning", topic: "Say what you did this morning.", cues: ["I woke up at…", "Then I…", "After that…", "Now I…"], model: ["I woke up at six this morning.", "Then I made tea and read the news on my phone.", "After that, I took the bus to work.", "Now I'm having a short break."] },
    { id: "s-home", topic: "Describe your home.", cues: ["I live in a…", "It has…", "My favourite place is…", "because…"], model: ["I live in a small house near the river.", "It has two bedrooms, a kitchen and a little garden.", "My favourite place is the front steps, because it's cool in the evening."] },
    { id: "s-family", topic: "Talk about one person in your family.", cues: ["My … is…", "He / She / They work…", "We often…", "I like…"], model: ["My older sister is called Reshma.", "She's a teacher at a primary school.", "We often go to the market together on Sundays.", "I like her because she's always calm."] },
    { id: "s-food", topic: "Talk about your favourite food.", cues: ["My favourite food is…", "It's made with…", "I eat it…", "It tastes…"], model: ["My favourite food is appam with stew.", "My mother makes it with rice, coconut and vegetables.", "We usually eat it on Sunday mornings.", "It's soft, a little sweet and very filling."] },
    { id: "s-weekend", topic: "Say what you did last weekend.", cues: ["On Saturday, I…", "On Sunday, I…", "It was…"], model: ["On Saturday, I cleaned the house and washed my clothes.", "On Sunday, I visited my grandmother in Thrissur.", "It was a quiet but happy weekend."] },
    { id: "s-shop", topic: "Describe a shop you often go to.", cues: ["I often go to…", "It sells…", "The owner is…", "I buy…"], model: ["I often go to a small shop at the end of my street.", "It sells milk, bread, vegetables and snacks.", "The owner is friendly and remembers my name.", "I usually buy milk there every morning."] },
    { id: "s-plans", topic: "Say what you're going to do tomorrow.", cues: ["Tomorrow I'm going to…", "In the morning…", "In the evening…"], model: ["Tomorrow I'm going to start work early.", "In the morning, I'm going to finish a report.", "In the evening, I'm going to watch a film with my friends."] },
    { id: "s-weather", topic: "Talk about the weather today.", cues: ["Today it's…", "This morning…", "I need…"], model: ["Today it's hot and sunny.", "This morning, there were a few clouds, but they've gone now.", "I need to drink a lot of water today."] },
    { id: "s-help", topic: "Say how you would ask for directions to a bus stand.", cues: ["Excuse me…", "Could you tell me…?", "Is it far?", "Thank you."], model: ["Excuse me, could you help me?", "Could you tell me the way to the bus stand?", "Is it far from here?", "Thank you very much."] },
  ],
  Building: [
    { id: "b-trip", topic: "Tell the story of a trip you remember.", cues: ["Last year / Once…", "First…", "Then…", "In the end…"], model: ["Last year, I went to Munnar with my college friends.", "First, we took a bus that climbed the hills for four hours.", "Then it started to rain, so we spent the evening in a tea shop.", "In the end, it was the best part of the trip."] },
    { id: "b-habit", topic: "Talk about a good habit you have, and why it helps.", cues: ["One habit I have is…", "because…", "For example…", "Since then…"], model: ["One good habit I have is walking for half an hour every evening.", "It helps me because I sleep better and feel less stressed.", "For example, last month I hardly felt tired at work.", "I've kept it up for about a year now."] },
    { id: "b-change", topic: "Say one thing you'd change in your town, and why.", cues: ["If I could change one thing…", "because…", "This would…"], model: ["If I could change one thing in my town, I'd build more footpaths.", "Right now, people walk on the road because the footpaths are broken.", "This would make the streets much safer, especially for children."] },
    { id: "b-phone", topic: "Give your opinion: are phones good or bad for students?", cues: ["In my view…", "On the one hand…", "On the other hand…", "Overall…"], model: ["In my view, phones are useful but need limits.", "On the one hand, students can find information and study apps quickly.", "On the other hand, social media can take hours every day.", "Overall, I think students should keep their phones away while studying."] },
    { id: "b-person", topic: "Describe someone you admire.", cues: ["I admire…", "because…", "One thing they did…", "I've learnt…"], model: ["I admire my uncle, who runs a small bakery.", "He starts work at four every morning and never complains.", "When the shop flooded in 2018, he reopened it in just two weeks.", "I've learnt from him that hard work and patience pay off."] },
    { id: "b-mistake", topic: "Talk about a mistake you made and what you learnt.", cues: ["Once, I…", "Because of that…", "Now I always…"], model: ["Once, I sent an important form without checking the dates.", "Because of that, my application was delayed by a month.", "Now I always read everything twice before I send it."] },
    { id: "b-compare", topic: "Compare living in a village and living in a city.", cues: ["In a village…", "whereas in a city…", "I prefer…", "because…"], model: ["In a village, life is quieter and people know each other.", "In a city, there are more jobs, whereas the traffic and noise can be tiring.", "I prefer a small town, because it has a bit of both."] },
    { id: "b-festival", topic: "Explain how your family celebrates a festival.", cues: ["Before the festival…", "On the day…", "After that…", "What I like most…"], model: ["Before Vishu, we clean the house and buy new clothes.", "On the morning of the festival, we see the Vishukkani first thing.", "After that, the elders give the children money, and we have a big lunch.", "What I like most is that the whole family is together."] },
    { id: "b-advice", topic: "Give advice to someone starting their first job.", cues: ["If I were you…", "You should…", "Try not to…", "Most of all…"], model: ["If I were you, I'd arrive a little early for the first few weeks.", "You should ask questions when you aren't sure about something.", "Try not to promise more than you can finish.", "Most of all, be friendly with everyone, not just your manager."] },
    { id: "b-news", topic: "Tell someone about a piece of news you heard this week.", cues: ["I read / heard that…", "Apparently…", "I think…"], model: ["I read that our town is getting a new library next year.", "Apparently, it will have a children's section and free computers.", "I think it's a great idea, especially for students who can't buy books."] },
  ],
  Professional: [
    { id: "p-job", topic: "Describe your job or the job you want, as you would in an interview.", cues: ["I work as / I'd like to work as…", "My main responsibilities…", "For example…", "What I enjoy…"], model: ["I work as a customer support executive at a telecom company.", "My main responsibilities are solving billing problems and handling complaints.", "For example, last month I helped a team cut the average waiting time by five minutes.", "What I enjoy most is turning an angry customer into a happy one."] },
    { id: "p-problem", topic: "Explain a problem at work or college and recommend a solution.", cues: ["One problem we have is…", "This means that…", "I'd recommend…", "This would…"], model: ["One problem we have is that the printer on our floor breaks down every week.", "This means that people waste time walking to another floor.", "I'd recommend replacing it with a newer model.", "This would save time and, in the long run, money on repairs."] },
    { id: "p-argue", topic: "Should offices let staff work from home two days a week? Give both sides and your view.", cues: ["Some people argue…", "However…", "In my view…", "The deciding reason…"], model: ["Some people argue that working from home saves time and helps people focus.", "However, others worry that teams lose touch and new staff learn less.", "In my view, two days at home is a fair balance.", "The deciding reason for me is that people do better work when they have some choice."] },
    { id: "p-summary", topic: "Summarise a meeting, class or programme you attended recently.", cues: ["The main point was…", "We agreed / I learnt that…", "The next step is…"], model: ["Yesterday's team meeting was about the new billing software.", "The main point was that it goes live on the first of next month.", "We agreed that everyone will finish the training by Friday.", "The next step is a short test run on Monday."] },
    { id: "p-chart", topic: "Describe a change you've noticed over the last few years, using numbers.", cues: ["Over the last … years…", "rose / fell from … to…", "This means…"], model: ["Over the last five years, more people in my area have started using digital payments.", "In our shop, card and phone payments rose from about a quarter of sales to nearly three quarters.", "This means we now need far less cash in the till."] },
    { id: "p-feedback", topic: "Give polite feedback on a colleague's or classmate's work.", cues: ["I really liked…", "One thing that could be better…", "Maybe you could…"], model: ["I really liked how clear your slides were.", "One thing that could be better is the timing, because the talk ran a bit long.", "Maybe you could cut one example from the middle section."] },
    { id: "p-talk", topic: "Give the opening of a short talk on a topic you know well.", cues: ["Good morning, everyone…", "Today I'd like to talk about…", "This matters because…", "I'll cover three things…"], model: ["Good morning, everyone.", "Today I'd like to talk about how small businesses can use social media.", "This matters because most of our customers now find shops online first.", "I'll cover three things: choosing a platform, what to post, and how often."] },
    { id: "p-disagree", topic: "Disagree politely with this view: \"Experience matters more than education.\"", cues: ["I see what you mean, but…", "because…", "For example…", "So I think…"], model: ["I see what you mean, but I don't think it's either one or the other.", "Education gives people the basics, because some things are hard to learn on the job.", "For example, an accountant needs to understand tax rules before they can gain experience.", "So I think both matter, at different stages of a career."] },
    { id: "p-goal", topic: "Talk about a goal for the next year and your plan to reach it.", cues: ["My goal is to…", "To do that, I'm going to…", "By … I want to…", "The biggest challenge…"], model: ["My goal for next year is to get a job in an international company.", "To do that, I'm going to practise English every day and improve my CV.", "By June, I want to be able to give a five-minute presentation without notes.", "The biggest challenge will be finding time after work."] },
    { id: "p-complaint", topic: "Explain on the phone that an order arrived damaged, and say what you want.", cues: ["I'm calling about…", "Unfortunately…", "I'd like…", "Could you…by…?"], model: ["Hello, I'm calling about my order, number 48217.", "Unfortunately, the mixer arrived with a cracked lid.", "I'd like a replacement rather than a refund.", "Could you arrange it by the end of this week?"] },
  ],
};

/** The level for the unit the learner is on. The boundaries are the checkpoints' (checkpoints.ts): Starting covers
 *  checkpoints 1–2, Building 3–4, Professional the rest of the path and the routes. */
export function dailyLevel(unit: number): DailyLevel {
  const path = CHECKPOINTS.filter((c) => !c.route);
  return unit <= (path[1]?.toUnit ?? 7) ? "Starting" : unit <= (path[3]?.toUnit ?? 18) ? "Building" : "Professional";
}

/** Today's topic for a level: the same all day, a different one each day. */
export function dailyTopic(level: DailyLevel, date: string): DailyTopic {
  const list = DAILY_TOPICS[level];
  const day = Math.floor(Date.parse(date) / 864e5);
  return list[((day % list.length) + list.length) % list.length];
}

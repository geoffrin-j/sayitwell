"""Say It Well, eleventh batch (Unit 15, Say it better): 15.1 Better than "nice" (food, places, people).
24 questions per lesson. Run: python3 scripts/practice/english-usage/batch11.py"""
import os, sys
os.environ["BANK_COURSE"] = "english-usage"
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, ".."))
sys.path.insert(0, HERE)
from bank import build
from batch1 import C
from batch3 import pair

FOOD = pair("food-words",
  [("pakora", "The pakoras just came out of the oil and crunch when you bite them. Best word?", ("crispy", "Yes: they crunch."), [("soggy", "That's wet and soft: the opposite."), ("tender", "*Tender* is for meat and vegetables."), ("bland", "That means no taste.")]),
   ("lime", "Lime juice and a little salt make the chaat pleasantly sour. Best word?", ("tangy", "Yes: pleasantly sour."), [("stale", "That means old and dry."), ("greasy", "That means too much oil."), ("filling", "That means it makes you full.")]),
   ("hot", "You want to say the pickle has too much chilli. Clearest?", ("It's a bit too spicy for me.", "Yes: *spicy* is about chilli."), [("It's a bit too hot for me.", "*Hot* could mean temperature."), ("It's a bit too tasty for me.", "*Too tasty* makes no sense."), ("It's a bit too nice for me.", "Says nothing about chilli.")]),
   ("stale", "The biscuits have been open for two weeks and taste old and dry. They are:", ("stale", "Yes."), [("fresh", "That's the opposite."), ("juicy", "Juicy is full of juice."), ("aromatic", "That's a pleasant smell.")]),
   ("natural", "Does this sound natural? *Your sambar is magnificent!*", ("A bit much: *Your sambar is delicious!* is more natural.", "Yes: *magnificent* is for buildings and performances."), [("Natural: it's the best word for food.", "It's too grand for sambar."), ("Odd: sambar can't be praised.", "It can: *delicious*, *flavourful*."), ("Natural, but only in writing.", "It's a bit much in speech and writing.")]),
   ("rich", "Which sentence uses *rich* well?", ("The korma was rich and creamy.", "Yes: *rich* = creamy or heavy."), [("The cucumber salad was rich and creamy.", "A salad isn't rich."), ("The water was rich and fresh.", "Water isn't rich."), ("The idli was rich and crispy.", "Idli is light and soft.")])],
  [("tap-e1", "Tap the word that doesn't fit food.", "The paneer was [breathtaking] and the naan was soft.", "*Breathtaking* is for views: *delicious*."),
   ("tap-e2", "Tap the word that means the opposite of what the writer wants.", "The dosa was golden and [soggy], just how I like it.", "Golden and how you like it: *crispy*."),
   ("tap-a1", "Tap the word that should change: the writer loved the halwa.", "The halwa was [too] sweet and I had three bowls!", "*Too* = more than you want: *really sweet*."),
   ("tap-a2", "Tap the word that is unclear: hot or chilli?", "The mutton curry was very [hot], so I drank lots of water.", "For chilli, say *spicy*."),
   ("tap-d1", "Tap the word that doesn't fit what it describes.", "The rice was fluffy and the chicken was [crispy] and soft inside the gravy.", "Chicken in gravy isn't crispy: *tender*."),
   ("tap-d2", "Tap the word that doesn't fit what it describes.", "The tea was [tender] and full of cardamom.", "Tea isn't tender: *aromatic* / *strong*.")],
  [("sort-e", "Praise or complaint?", ["praise", "complaint"], [("delicious", 0), ("bland", 1), ("crispy", 0)], "Bland = no taste."),
   ("sort-a", "Which word fits?", ["crispy", "juicy", "tangy"], [("a ripe mango", 1), ("fresh pakoras", 0), ("tamarind chutney", 2)], "Crunch / juice / pleasantly sour."),
   ("sort-d", "Natural, or a bit much?", ["natural", "a bit much"], [("The dal was really tasty.", 0), ("The dal was magnificent.", 1), ("The biryani was aromatic.", 0), ("The tea was majestic.", 1)], "Upgrade to fit, not to sound grand.")],
  [("fix-e1", "Use one word for *no taste* and type the sentence: *The soup has no taste.*", ["The soup is bland.", "The soup is a bit bland.", "The soup is very bland."], "*Bland*."),
   ("fix-e2", "Use one word for *with a lot of chilli* and type the sentence: *The chutney has a lot of chilli.*", ["The chutney is spicy.", "The chutney is very spicy.", "The chutney is really spicy."], "*Spicy*."),
   ("fix-a1", "You mean you loved it. Correct the sentence and type it: *The ice cream was too tasty.*", ["The ice cream was really tasty.", "The ice cream was very tasty.", "The ice cream was so tasty.", "The ice cream was delicious.", "The ice cream was really delicious.", "The ice cream was absolutely delicious."], "*Too* = more than you want."),
   ("fix-a2", "Use one word for *wet when it should be crisp* and type the sentence: *The chips are wet when they should be crisp.*", ["The chips are soggy.", "The chips are a bit soggy.", "The chips are really soggy."], "*Soggy*."),
   ("fix-d1", "Correct the sentence and type it: *The biscuits are old, so let's throw them away.*", ["The biscuits are stale, so let's throw them away.", "The biscuits are stale, so let's throw them out."], "*Stale* for old, dry food."),
   ("fix-d2", "Make the complaint more polite and type it: *The curry is too salty.*", ["The curry is a bit too salty.", "The curry is a little too salty.", "The curry is a bit too salty for me.", "The curry is a little too salty for me."], "Soften with *a bit* / *a little*.")],
  [("short-e", 2, "Give two precise words to praise food, with a food each fits. [2]", "Crispy fits dosa or pakoras.\nTangy fits tamarind chutney (or rich for payasam, tender for chicken)."),
   ("short-a", 2, "Why is *spicy* clearer than *hot* for chilli? [2]", "Hot can mean high temperature or a lot of chilli.\nSpicy only means chilli, so no one misreads it."),
   ("short-d", 3, "Why is *The food was nice* weak, and how would you improve it? Give an example. [3]", "Nice only says you liked it, not why.\nA precise word says how it tasted, felt or smelt.\nFor example: The biryani was aromatic and the chicken was tender.")])

PLACES = pair("place-words",
  [("rain", "It rained hard all night. Which is correct?", ("There was heavy rain all night.", "Yes."), [("There was strong rain all night.", "We don't say *strong rain*."), ("There was big rain all night.", "Not natural."), ("There was thick rain all night.", "Not natural.")]),
   ("market", "The market is busy, noisy and fun. Best word?", ("lively", "Yes: busy in a good way."), [("run-down", "That's old and not looked after."), ("cramped", "That's too little room."), ("peaceful", "That's calm and quiet.")]),
   ("weather", "Which is correct for today?", ("The weather is pleasant today.", "Yes: *weather* is today."), [("The climate is pleasant today.", "*Climate* is weather over years."), ("The climate is nice today.", "*Climate* isn't today's weather."), ("The weathers are pleasant today.", "*Weather* has no plural here.")]),
   ("room", "The hotel room was big, with lots of space. Best word?", ("spacious", "Yes."), [("cramped", "That's the opposite."), ("scenic", "*Scenic* is about views."), ("historic", "That's about history.")]),
   ("view", "Which uses *breathtaking* well?", ("The view of the backwaters was breathtaking.", "Yes: a view."), [("The bus ride was breathtaking.", "Odd unless it's about the views."), ("The hotel's Wi-Fi was breathtaking.", "Not a view."), ("The ticket price was breathtaking.", "Not natural.")]),
   ("relax", "Which is most natural?", ("We had a relaxing weekend in Kovalam.", "Yes: a weekend is relaxing."), [("Kovalam is a relaxing city.", "*Relaxing* describes holidays and weekends; say *a peaceful town*."), ("We relaxing in Kovalam.", "Not correct English."), ("Kovalam is very relax.", "Not correct English.")])],
  [("tap-e1", "Tap the wrong word.", "There was [strong] rain in the evening.", "*heavy rain*."),
   ("tap-e2", "Tap the word that should be *weather*.", "The [climate] is chilly this morning.", "Today's conditions: *weather*."),
   ("tap-a1", "Tap the word that doesn't fit.", "The lunch buffet was [breathtaking].", "Breathtaking is for views: *delicious*."),
   ("tap-a2", "Tap the word that means the opposite of what the writer wants.", "The flat is [cramped], with three big bedrooms and a balcony.", "Lots of room: *spacious*."),
   ("tap-d1", "Tap the word that doesn't fit: the writer is praising.", "The old fort is beautifully [run-down] and full of history.", "Praise: *well-kept* / *historic*."),
   ("tap-d2", "Tap the word that doesn't fit: light rain.", "It was only [pouring], so we walked without umbrellas.", "Light rain: *drizzling*.")],
  [("sort-e", "Good or bad about a place?", ["good", "bad"], [("peaceful", 0), ("crowded", 1), ("spacious", 0)], "Crowded is usually a complaint."),
   ("sort-a", "Light, heavy or no rain?", ["light rain", "heavy rain", "no rain"], [("drizzling", 0), ("pouring", 1), ("scorching", 2)], "Scorching = very hot."),
   ("sort-d", "Correct or wrong?", ["Correct", "Wrong"], [("heavy rain", 0), ("strong rain", 1), ("a scenic route", 0), ("a breathtaking toilet", 1)], "Fixed pairs and fits.")],
  [("fix-e1", "Correct the sentence and type it: *There was strong rain on Monday.*", ["There was heavy rain on Monday.", "It rained heavily on Monday.", "It poured on Monday."], "*Heavy rain*."),
   ("fix-e2", "Use one word for *very hot* and type the sentence: *It's very hot in Nagpur in May.*", ["It's scorching in Nagpur in May.", "It is scorching in Nagpur in May.", "Nagpur is scorching in May."], "*Scorching*."),
   ("fix-a1", "Correct the sentence and type it: *The climate is very humid today.*", ["The weather is very humid today.", "It's very humid today.", "It is very humid today.", "The weather is really humid today."], "Today: *weather*."),
   ("fix-a2", "Use one word for *with too little room* and type the sentence: *The office has too little room.*", ["The office is cramped.", "The office is very cramped.", "The office is a bit cramped."], "*Cramped*."),
   ("fix-d1", "Use one word for *light rain* and type the sentence: *It's raining lightly.*", ["It's drizzling.", "It is drizzling."], "*Drizzling*."),
   ("fix-d2", "Correct the sentence and type it: *Munnar is a very relaxing city.*", ["We had a very relaxing time in Munnar.", "We had a relaxing time in Munnar.", "Munnar is a very peaceful town.", "Munnar is a peaceful town.", "We had a very relaxing holiday in Munnar.", "We had a relaxing holiday in Munnar."], "Holidays are relaxing; places are peaceful.")],
  [("short-e", 2, "What is the difference between *weather* and *climate*? [2]", "Weather is what it's like today or this week.\nClimate is the usual weather of a place over many years."),
   ("short-a", 2, "Give two words for a place with lots of people, one positive and one negative. [2]", "Lively is positive: busy in a good way.\nCrowded is negative: too many people."),
   ("short-d", 3, "Describe a trip better than *It was nice*: give three precise words, each with what it describes. [3]", "The view was breathtaking.\nThe homestay was peaceful and well-kept.\nIt was a memorable trip (or the weather was pleasant).")])

PEOPLE = pair("people-words",
  [("time", "Anil is always on time. He's:", ("punctual", "Yes."), [("patient", "That's about not getting angry."), ("generous", "That's about giving."), ("reserved", "That's quiet and private.")]),
   ("help", "Your neighbour often thinks about what others need. She's:", ("considerate", "Yes."), [("stubborn", "That's won't change her mind."), ("blunt", "That's too direct."), ("moody", "That's changing mood often.")]),
   ("modest", "For an international reader, which describes a modest, unshowy person?", ("She's very down-to-earth.", "Yes."), [("She's very simple.", "Can sound like *not clever* abroad."), ("She's very innocent.", "*Innocent* = not guilty."), ("She's very homely.", "Can mean plain-looking in American English.")]),
   ("quiet", "Fairest word for a colleague who rarely speaks in meetings?", ("reserved", "Yes: fair and polite."), [("rude", "Quiet isn't rude."), ("lazy", "Unfair: you don't know that."), ("stubborn", "That's won't change their mind.")]),
   ("natural", "Does this sound natural? *My uncle is benevolent.*", ("A bit much: *My uncle is kind* or *generous* is more natural.", "Yes: *benevolent* is very formal."), [("Natural: it's the best everyday word.", "It's formal and rare in speech."), ("Odd: uncles can't be described.", "They can: kind, generous."), ("Natural, and better than kind.", "*Kind* is more natural here.")]),
   ("solve", "She always finds a clever way out when things go wrong. Best word?", ("resourceful", "Yes."), [("punctual", "That's always on time."), ("approachable", "That's easy to ask."), ("reserved", "That's quiet and private.")])],
  [("tap-e1", "Tap the word that doesn't fit a person.", "Our coach is [breathtaking] and very patient.", "Breathtaking is for views."),
   ("tap-e2", "Tap the word that's unfair: he's only quiet.", "Rahul doesn't say much; he's quite [rude].", "*reserved*."),
   ("tap-a1", "Tap the word an international reader might misread.", "My grandmother is a very [simple] woman.", "*down-to-earth* / *modest*."),
   ("tap-a2", "Tap the extra word.", "Our driver is [a] punctual.", "*punctual* is an adjective: no *a*."),
   ("tap-d1", "Tap the word that means the opposite of what the writer wants.", "She's very [stubborn]; she listens and changes her plan easily.", "Changes easily: *flexible* / *open-minded*."),
   ("tap-d2", "Tap the word that's wrong here: she trusts everyone.", "My sister is so [innocent]; she believes every message she gets.", "*trusting* / *naive*.")],
  [("sort-e", "Good quality or difficult?", ["good quality", "difficult"], [("generous", 0), ("moody", 1), ("reliable", 0)], "Moody = changes mood often."),
   ("sort-a", "Which word fits?", ["punctual", "approachable", "generous"], [("always on time", 0), ("easy to ask questions", 1), ("happy to give", 2)], "Matching meanings."),
   ("sort-d", "Clear everywhere, or could be misread abroad?", ["clear", "could be misread"], [("down-to-earth", 0), ("very simple", 1), ("trusting", 0), ("very innocent", 1)], "Simple and innocent change meaning outside India.")],
  [("fix-e1", "Use one word for *always on time* and type the sentence: *Our teacher is always on time.*", ["Our teacher is punctual.", "Our teacher is very punctual.", "Our teacher is always punctual."], "*Punctual*."),
   ("fix-e2", "Use one word for *happy to give time and money* and type the sentence: *My aunt is happy to give time and money.*", ["My aunt is generous.", "My aunt is very generous.", "My aunt is really generous."], "*Generous*."),
   ("fix-a1", "Correct the sentence and type it: *My manager is a approachable.*", ["My manager is approachable.", "My manager is very approachable."], "No *a* before an adjective alone."),
   ("fix-a2", "Rewrite for an international reader and type it: *He is a very simple person.* (you mean modest)", ["He is very down-to-earth.", "He's very down-to-earth.", "He is a very down-to-earth person.", "He's a very down-to-earth person.", "He is very modest.", "He's very modest.", "He is a very modest person.", "He's a very modest person."], "*Down-to-earth* / *modest*."),
   ("fix-d1", "Make it fair and polite and type it: *Our new boss is rude.* (she's only quiet)", ["Our new boss is reserved.", "Our new boss is quite reserved.", "Our new boss is a bit reserved."], "*Reserved*."),
   ("fix-d2", "Rewrite and type it: *She is very innocent.* (you mean she trusts everyone)", ["She is very trusting.", "She's very trusting.", "She is very naive.", "She's very naive."], "*Trusting* / *naive*.")],
  [("short-e", 2, "Give two precise words for a good colleague and say what each means. [2]", "Reliable means does what they promise.\nApproachable means easy to go to with a question (or punctual, considerate)."),
   ("short-a", 2, "Why might *He's a very simple person* be misread outside India? [2]", "Outside India, simple about a person can sound like not clever.\nSay down-to-earth or modest instead."),
   ("short-d", 3, "Describe someone you know with one precise word and an example, and say why this is better than *nice*. [3]", "A precise word, e.g. My friend is very patient.\nAn example: she explained the form to me three times without getting annoyed.\nNice only says you like them; the word and example show what they are like.")])

if __name__ == "__main__":
    build(C, "say-nice", FOOD + PLACES + PEOPLE)

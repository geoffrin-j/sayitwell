"""Say It Well, fifteenth batch (Unit 15, Say it better): 15.5 Words worth knowing
(situations and attitudes, collocations, replies and vague words). 24 questions per lesson.
Run: python3 scripts/practice/english-usage/batch15.py"""
import os, sys
os.environ["BANK_COURSE"] = "english-usage"
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, ".."))
sys.path.insert(0, HERE)
from bank import build
from batch1 import C
from batch3 import pair

SITUATION = pair("situation-words",
  [("optional", "The Saturday workshop is not compulsory. It's:", ("optional", "Yes: you can choose."), [("temporary", "That means for a short time."), ("hectic", "That means very busy."), ("inevitable", "That means can't be avoided.")]),
   ("temporary", "The road is closed only for two weeks. The closure is:", ("temporary", "Yes."), [("permanent", "That's for ever."), ("affordable", "That's about price."), ("ambiguous", "That means unclear.")]),
   ("convenient", "Which is correct?", ("Is Monday convenient for you?", "Yes."), [("Are you convenient on Monday?", "The day is convenient, not the person."), ("Is Monday convenient to you?", "*convenient for*."), ("Are you convenience on Monday?", "Not correct.")]),
   ("reluctant", "Which is correct?", ("She was reluctant to lend her car.", "Yes: *reluctant to*."), [("She was reluctant for lending her car.", "*reluctant to*."), ("She was reluctant of lending her car.", "*reluctant to*."), ("She was reluctant lending her car.", "*reluctant to*.")]),
   ("ambiguous", "The message *Meet me at the gate* could mean the front gate or the back gate. It's:", ("ambiguous", "Yes: could mean two things."), [("subtle", "That means small and hard to notice."), ("rewarding", "That means satisfying."), ("feasible", "That means possible to do.")]),
   ("crucial", "Which is natural?", ("Getting the visa is crucial.", "Yes."), [("Getting the visa is very crucial.", "*Crucial* is already strong."), ("Getting the visa is inevitable for us.", "*Inevitable* = can't be avoided."), ("Getting the visa is hectic important.", "Not correct.")])],
  [("tap-e1", "Tap the extra word.", "This is a [very] crucial meeting.", "*a crucial meeting*."),
   ("tap-e2", "Tap the wrong word.", "Are [you] convenient at 11?", "*Is 11 convenient for you?*"),
   ("tap-a1", "Tap the word that doesn't fit a person.", "Our team leader is very [hectic].", "*busy*; *hectic* is for days and schedules."),
   ("tap-a2", "Tap the wrong word.", "He seemed reluctant [for] signing the contract.", "*reluctant to sign*."),
   ("tap-d1", "Tap the word used wrongly: it means can't be avoided.", "A good night's sleep is [inevitable] for students.", "*essential*."),
   ("tap-d2", "Tap the word that doesn't fit: the price is fair.", "₹200 for a taxi to the airport is very [ambiguous].", "*reasonable*.")],
  [("sort-e", "Which word fits?", ["optional", "urgent", "temporary"], [("you can choose", 0), ("must be done now", 1), ("only for a short time", 2)], "Matching meanings."),
   ("sort-a", "Less or more important?", ["less important", "more important"], [("useful", 0), ("crucial", 1), ("essential", 1)], "useful → important → essential → crucial."),
   ("sort-d", "Correct or wrong?", ["Correct", "Wrong"], [("Is 3 pm convenient for you?", 0), ("Are you convenient at 3 pm?", 1), ("It's been a hectic week.", 0), ("She's a very hectic person.", 1)], "Convenient and hectic describe times, not people.")],
  [("fix-e1", "Correct the sentence and type it: *This step is very crucial.*", ["This step is crucial.", "This step is essential.", "This step is really crucial."], "No *very* with *crucial*."),
   ("fix-e2", "Correct the sentence and type it: *Are you convenient tomorrow?*", ["Is tomorrow convenient for you?", "Is tomorrow convenient?", "Are you free tomorrow?", "Does tomorrow suit you?"], "The time is convenient."),
   ("fix-a1", "Correct the sentence and type it: *He is reluctant for joining the team.*", ["He is reluctant to join the team.", "He's reluctant to join the team."], "*reluctant to*."),
   ("fix-a2", "Use one word for *not compulsory* and type the sentence: *The training is not compulsory.*", ["The training is optional."], "*optional*."),
   ("fix-d1", "Correct the sentence and type it: *Exercise is inevitable for good health.*", ["Exercise is essential for good health.", "Exercise is important for good health.", "Exercise is vital for good health.", "Exercise is necessary for good health."], "*Inevitable* = can't be avoided."),
   ("fix-d2", "Correct the sentence and type it: *My mother is a very hectic person.*", ["My mother is a very busy person.", "My mother is very busy.", "My mother has a hectic schedule.", "My mother has a very hectic schedule."], "*Hectic* is for schedules.")],
  [("short-e", 2, "What do *optional* and *compulsory* mean? Give an example of one. [2]", "Optional means you can choose; compulsory means you must.\nFor example: The Saturday class is optional."),
   ("short-a", 2, "Why is *Are you convenient?* wrong, and what should you say? [2]", "Convenient describes a time or plan, not a person.\nSay: Is 3 pm convenient for you? or Are you free at 3 pm?"),
   ("short-d", 3, "Explain *inevitable*, give a correct example, and a common wrong use. [3]", "Inevitable means something can't be avoided.\nCorrect: With this traffic, some delay is inevitable.\nWrong: Water is inevitable for life (say essential).")])

COLLOC = pair("collocation-words",
  [("decision", "We need to ___ a decision by Friday.", ("make", "Yes: *make a decision*."), [("do", "*make a decision*."), ("give", "*make a decision*."), ("catch", "*make a decision*.")]),
   ("attention", "Please ___ attention to the safety rules.", ("pay", "Yes: *pay attention*."), [("give", "*pay attention*."), ("make", "*pay attention*."), ("do", "*pay attention*.")]),
   ("break", "You've been working for three hours. Let's ___ a break.", ("take", "Yes."), [("do", "*take a break*."), ("make", "*take a break*."), ("catch", "*take a break*.")]),
   ("tea", "Which is natural?", ("I like my tea strong.", "Yes: *strong tea*."), [("I like my tea powerful.", "*strong tea*."), ("I like my tea heavy.", "*strong tea*."), ("I like my tea high.", "*strong tea*.")]),
   ("asleep", "The children were ___ asleep by nine.", ("fast", "Yes: *fast asleep*."), [("quick", "*fast asleep*."), ("deep", "*deep sleep*, but *fast asleep*."), ("heavy", "*fast asleep*.")]),
   ("variant", "For a colleague abroad, clearest way to say you'll sit an exam on Monday?", ("I'm taking an exam on Monday.", "Yes: clear everywhere."), [("I'm giving an exam on Monday.", "*Give an exam* usually means set one."), ("I'm making an exam on Monday.", "Not a collocation."), ("I'm doing an exam paper giving on Monday.", "Not correct.")])],
  [("tap-e1", "Tap the wrong word.", "I [did] a mistake in my form.", "*made a mistake*."),
   ("tap-e2", "Tap the wrong word.", "There was [strong] rain last night.", "*heavy rain*."),
   ("tap-a1", "Tap the wrong word.", "Could you [make] a photo of us?", "*take a photo*."),
   ("tap-a2", "Tap the wrong word.", "The traffic is very [high] near Vyttila.", "*heavy*."),
   ("tap-d1", "Tap the wrong word.", "The restaurant came [strongly] recommended by my cousin.", "*highly recommended*."),
   ("tap-d2", "Tap the wrong word.", "After the coffee I was wide [open] all night.", "*wide awake*.")],
  [("sort-e", "make or take?", ["make", "take"], [("___ a decision", 0), ("___ a photo", 1), ("___ a mistake", 0)], "make a decision, a mistake; take a photo."),
   ("sort-a", "heavy or strong?", ["heavy", "strong"], [("___ rain", 0), ("___ coffee", 1), ("___ traffic", 0), ("___ wind", 1)], "heavy rain, traffic; strong coffee, wind."),
   ("sort-d", "Natural pair or mismatch?", ["natural", "mismatch"], [("deeply grateful", 0), ("deeply recommended", 1), ("a tight deadline", 0), ("a narrow deadline", 1)], "deeply grateful; highly recommended; a tight deadline.")],
  [("fix-e1", "Correct the sentence and type it: *I did two mistakes in the test.*", ["I made two mistakes in the test."], "*make a mistake*."),
   ("fix-e2", "Correct the sentence and type it: *There is strong rain today.*", ["There is heavy rain today.", "There's heavy rain today."], "*heavy rain*."),
   ("fix-a1", "Correct the sentence and type it: *Please give attention to the board.*", ["Please pay attention to the board."], "*pay attention*."),
   ("fix-a2", "Correct the sentence and type it: *Can you make a photo of the cake?*", ["Can you take a photo of the cake?", "Could you take a photo of the cake?"], "*take a photo*."),
   ("fix-d1", "Correct the sentence and type it: *We have a narrow deadline.*", ["We have a tight deadline.", "We have a very tight deadline.", "We have a really tight deadline."], "*a tight deadline*."),
   ("fix-d2", "Correct the sentence and type it: *I'm strongly grateful for your help.*", ["I'm deeply grateful for your help.", "I am deeply grateful for your help.", "I'm very grateful for your help.", "I'm really grateful for your help.", "I'm extremely grateful for your help."], "*deeply grateful*.")],
  [("short-e", 2, "What is a collocation? Give two examples. [2]", "Words that naturally go together.\nFor example: heavy rain and make a decision."),
   ("short-a", 2, "Why might *I'm giving an exam* confuse someone outside India, and what's clearer? [2]", "In most countries, give an exam means set or run one, as a teacher does.\nSay I'm taking an exam (or sitting an exam)."),
   ("short-d", 3, "Correct three mismatches: *strong rain*, *do a mistake*, *high traffic*. [3]", "Strong rain becomes heavy rain.\nDo a mistake becomes make a mistake.\nHigh traffic becomes heavy traffic.")])

REPLY = pair("reply-words",
  [("plan", "*Let's meet at 6 at the café.* Best reply?", ("Sounds good!", "Yes: agreeing to a plan."), [("Sorry to hear that.", "For bad news."), ("Congratulations!", "For good news."), ("You're welcome.", "For thanks.")]),
   ("thanks", "*Thanks for the lift!* Best reply?", ("No problem!", "Yes."), [("Got it.", "For instructions."), ("Fair enough.", "For accepting a point."), ("Sounds good!", "For plans.")]),
   ("sad", "*My dog died this morning.* Best reply?", ("I'm so sorry to hear that.", "Yes."), [("Ok.", "Careless for bad news."), ("Nice.", "Careless for bad news."), ("Noted.", "Cold.")]),
   ("noted", "Which is the warmest reply to a colleague's update?", ("Noted, thanks!", "Yes."), [("Noted.", "Can sound cold alone."), ("K.", "Text-speak."), ("Hmm.", "Unclear.")]),
   ("vague", "Which is most specific?", ("Please bring your Aadhaar card and two photos.", "Yes: names the things."), [("Please bring your stuff.", "Vague."), ("Please bring your documents and all.", "Vague."), ("Please bring things etc. etc.", "Vague.")]),
   ("fair", "Your friend says the flight is cheaper on Tuesday, so you should go then. You accept. Best reply?", ("Fair enough.", "Yes: accepting a point."), [("Congratulations!", "For good news."), ("Sorry to hear that.", "For bad news."), ("You're welcome.", "For thanks.")])],
  [("tap-e1", "Tap the reply that doesn't fit good news.", "I got the job! — [Ok.]", "*Congratulations!*"),
   ("tap-e2", "Tap the reply that doesn't fit bad news.", "My father is in hospital. — [Nice.]", "*Sorry to hear that.*"),
   ("tap-a1", "Tap the vague word.", "Don't forget your [stuff] for the gym.", "Say what: *your shoes and towel*."),
   ("tap-a2", "Tap the vague words.", "At the wedding we had food [and all].", "Say what: *food, music and dancing*."),
   ("tap-d1", "Tap the reply that doesn't fit an instruction.", "Please call the courier before noon. — [Congratulations!]", "*Will do.* / *Got it.*"),
   ("tap-d2", "Tap the cold reply.", "Thanks so much for helping me move! — [Noted.]", "*You're welcome!* / *No problem!*")],
  [("sort-e", "Which reply fits?", ["Congratulations!", "Sorry to hear that."], [("We had a baby girl!", 0), ("I lost my wallet.", 1), ("I passed!", 0)], "Good news vs bad news."),
   ("sort-a", "Which reply fits?", ["Sounds good.", "Will do.", "You're welcome."], [("Let's have lunch at 1.", 0), ("Please send the photos.", 1), ("Thanks for your help!", 2)], "Plan, instruction, thanks."),
   ("sort-d", "Specific or vague?", ["specific", "vague"], [("Bring water and a torch.", 0), ("Bring your things.", 1), ("We had dosa and coffee.", 0), ("We had food and all.", 1)], "Say the actual thing.")],
  [("fix-e1", "Reply to good news and type it: *I won the quiz!*", ["Congratulations!", "Congratulations! That's great news!", "Well done!", "That's great news!", "Congratulations, well done!"], "*Congratulations!*"),
   ("fix-e2", "Reply to bad news and type it: *Our flight is cancelled.*", ["Sorry to hear that.", "Oh no, sorry to hear that.", "I'm sorry to hear that.", "Oh no, I'm sorry to hear that."], "*Sorry to hear that.*"),
   ("fix-a1", "Make it warmer and type it: *Noted.* (to a colleague's update)", ["Noted, thanks!", "Noted, thanks.", "Thanks for the update!", "Thanks for the update.", "Got it, thanks!", "Got it, thanks."], "Add thanks."),
   ("fix-a2", "Make it specific and type it: *I'll bring the stuff.* (plates and cups)", ["I'll bring the plates and cups.", "I will bring the plates and cups."], "Name the things."),
   ("fix-d1", "Make it specific and type it: *We went to the beach and all.* (we swam and had lunch)", ["We went to the beach, swam and had lunch.", "We went to the beach, swam, and had lunch.", "We went to the beach, where we swam and had lunch."], "Say what you did."),
   ("fix-d2", "Reply to an instruction and type it: *Please share the slides before the meeting.*", ["Will do.", "Will do!", "Got it.", "Got it!", "Sure, will do.", "Sure, I'll share them before the meeting.", "Will do, thanks.", "Got it, thanks."], "*Will do.* / *Got it.*")],
  [("short-e", 2, "Give a good reply to good news and one to bad news. [2]", "Good news: Congratulations! That's great news!\nBad news: Sorry to hear that."),
   ("short-a", 2, "Why can *Noted* or *Ok* sound cold? What's warmer? [2]", "One word can sound uninterested, especially to news or thanks.\nAdd warmth: Noted, thanks! or That's great news!"),
   ("short-d", 3, "What are vague words? Give two and fix a sentence that uses one. [3]", "Vague words hide what you mean instead of naming it.\nFor example: stuff, things, and all.\nBring your stuff becomes Bring your ID card and laptop.")])

if __name__ == "__main__":
    build(C, "say-words", SITUATION + COLLOC + REPLY)

"""Say It Well, twelfth batch (Unit 15, Say it better): 15.2 Better than "good" and "bad"
(praise, problems and complaints, interesting/boring/easy/hard). 24 questions per lesson.
Run: python3 scripts/practice/english-usage/batch12.py"""
import os, sys
os.environ["BANK_COURSE"] = "english-usage"
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, ".."))
sys.path.insert(0, HERE)
from bank import build
from batch1 import C
from batch3 import pair

PRAISE = pair("praise-words",
  [("clear", "Your colleague's instructions were easy to understand. Best word?", ("clear", "Yes."), [("tedious", "That means long and boring."), ("faulty", "That's for machines."), ("overpriced", "That's about cost.")]),
   ("idea", "Your teammate suggested a new, original way to run the event. Her idea was:", ("creative", "Yes: new and original."), [("punctual", "That's about time."), ("thorough", "That's about checking every part."), ("reserved", "That's about a quiet person.")]),
   ("order", "The slides moved from problem to cause to solution, in a sensible order. They were:", ("well-organised", "Yes."), [("well-done", "Not used about order."), ("well-kept", "That's for places."), ("well-off", "That means rich.")]),
   ("useful", "Which praise is most useful to the person?", ("The charts made the trend easy to see.", "Yes: it names what worked."), [("Very very good.", "Says nothing specific."), ("Nice, nice.", "Says nothing specific."), ("Outstanding work as always!", "Big word, no reason.")]),
   ("natural", "Does this sound natural? *Your email was magnificent.*", ("A bit much: *Your email was really clear* is more natural.", "Yes."), [("Natural: magnificent is the usual word for emails.", "It's too grand for an email."), ("Odd: emails can't be praised.", "They can: clear, helpful."), ("Natural, but only from a manager.", "It's a bit much from anyone.")]),
   ("rare", "When is *outstanding* the right word?", ("For truly exceptional work, used rarely.", "Yes: keep it special."), [("For every piece of work, to be kind.", "Then it stops meaning anything."), ("For work that is late.", "No."), ("Only for sports.", "It's used for work too.")])],
  [("tap-e1", "Tap the extra word.", "Your slides were very [much] impressive.", "*really impressive*."),
   ("tap-e2", "Tap the word that should be two words.", "Thanks for all your [hardwork].", "*hard work*."),
   ("tap-a1", "Tap the word that doesn't fit.", "The budget sheet was [breathtaking].", "Breathtaking is for views: *clear*, *thorough*."),
   ("tap-a2", "Tap the extra word.", "Thanks for doing [a] hard work on the launch.", "*hard work* has no *a*."),
   ("tap-d1", "Tap the wrong word.", "Well done [for] finishing the audit early.", "*Well done on finishing…*"),
   ("tap-d2", "Tap the word that doesn't fit: the report missed several figures.", "The report was [thorough], but some numbers were missing.", "Missing numbers isn't thorough: *clear*, *well-written*.")],
  [("sort-e", "Specific or vague praise?", ["specific", "vague"], [("The summary was really clear.", 0), ("Good job.", 1), ("Your charts made it easy to follow.", 0)], "Specific praise names what was good."),
   ("sort-a", "Which word fits?", ["thorough", "creative", "punctual"], [("checked every detail", 0), ("full of new ideas", 1), ("always on time", 2)], "Matching meanings."),
   ("sort-d", "Correct or wrong?", ["Correct", "Wrong"], [("Great job on the launch.", 0), ("Very good job on the launch.", 1), ("Thanks for all your hard work.", 0), ("Thanks for your hardwork.", 1)], "Great job; hard work.")],
  [("fix-e1", "Correct the sentence and type it: *Very good job on the report.*", ["Great job on the report.", "Well done on the report.", "Good job on the report.", "Excellent job on the report."], "*Great job* / *Well done*."),
   ("fix-e2", "Correct the sentence and type it: *Thanks for your hardwork.*", ["Thanks for your hard work.", "Thanks for all your hard work."], "*hard work*."),
   ("fix-a1", "Correct the sentence and type it: *The design is very much creative.*", ["The design is really creative.", "The design is very creative.", "The design is creative.", "The design is so creative."], "No *much*."),
   ("fix-a2", "Correct the sentence and type it: *Good job for finishing early.*", ["Well done on finishing early.", "Good job on finishing early.", "Great job on finishing early.", "Thanks for finishing early."], "*on finishing*."),
   ("fix-d1", "Use one word for *checks every part and misses nothing* and type the sentence: *Her checking is careful about every part and misses nothing.*", ["Her checking is thorough.", "Her checking is very thorough.", "Her checking is really thorough."], "*Thorough*."),
   ("fix-d2", "Make the praise specific and type it: *Nice presentation.* (the examples were excellent)", ["The examples in your presentation were excellent.", "Your presentation's examples were excellent.", "Your presentation had excellent examples.", "Your examples were excellent."], "Name what was good.")],
  [("short-e", 2, "Give two precise praise words for a report, with what each means. [2]", "Clear means easy to understand.\nThorough means it checks every part (or well-organised, detailed)."),
   ("short-a", 2, "Why is *The summary was really clear* better praise than *Good job*? [2]", "It names what was good: the summary.\nSo the person knows what to repeat, and the praise sounds sincere."),
   ("short-d", 3, "Why should you keep *outstanding* for rare work? Give a more everyday alternative. [3]", "If you use outstanding for everything, it stops meaning anything.\nPeople stop believing your praise.\nFor most good work, say clear, thorough or excellent.")])

PROBLEMS = pair("problem-words",
  [("damaged", "The parcel was broken when it reached you. Which is best?", ("The parcel arrived damaged.", "Yes."), [("The parcel came in damaged condition.", "Wordy."), ("The parcel is defect.", "*Defect* is a noun."), ("The parcel was very worst.", "Not correct English.")]),
   ("late", "The train is often late; you can never be sure of it. It's:", ("unreliable", "Yes."), [("overpriced", "That's about cost."), ("faulty", "That's for machines."), ("creative", "That's praise for ideas.")]),
   ("cost", "The café charges ₹400 for a small coffee. It's:", ("overpriced", "Yes: costs too much for what it is."), [("faulty", "That's for machines."), ("damaged", "That means broken."), ("rude", "That's about people.")]),
   ("ladder", "Which is the strongest complaint word?", ("unacceptable", "Yes: the top of the ladder."), [("a bit disappointing", "Mild."), ("slightly inconvenient", "Mild."), ("frustrating", "Middle.")]),
   ("luck", "Where is plain *bad* still the right word?", ("I've had bad luck all week.", "Yes: *bad luck* is a fixed phrase."), [("The bad charger stopped working.", "Say *faulty charger*."), ("The parcel arrived bad.", "Say *damaged*."), ("The service is very worst.", "Say *terrible* or *very poor*.")]),
   ("first", "First email about a broadband problem. Best opening line?", ("The connection has been a bit unreliable this week.", "Yes: polite to start."), [("Your broadband is totally unacceptable!", "Too strong for a first message."), ("Your broadband is defect.", "Not correct English."), ("Your broadband is not nice.", "Vague: say what is wrong.")])],
  [("tap-e1", "Tap the wrong word.", "My new kettle is [defect].", "*faulty* / *defective*."),
   ("tap-e2", "Tap the word that should change.", "The service at the bank was very [worst].", "*very poor* / *terrible*."),
   ("tap-a1", "Tap the word that is too strong for a first, polite message.", "Hello, the Wi-Fi in room 204 is [unacceptable].", "Start mild: *a bit unreliable*."),
   ("tap-a2", "Tap the wordy phrase.", "The order came [in damaged condition].", "*arrived damaged*."),
   ("tap-d1", "Tap the word that doesn't fit: the courier was impolite.", "The courier was very [faulty] on the phone.", "*rude*."),
   ("tap-d2", "Tap the wrong word.", "Your customer care is [too] bad; nobody replies.", "*really poor* (too = more than you want).")],
  [("sort-e", "Which word fits?", ["faulty", "damaged", "overpriced"], [("a charger that stops working", 0), ("a box crushed in delivery", 1), ("₹400 for a small coffee", 2)], "Matching problems."),
   ("sort-a", "Mild or strong?", ["mild", "strong"], [("a bit disappointing", 0), ("unacceptable", 1), ("slightly inconvenient", 0)], "Start mild; climb if needed."),
   ("sort-d", "Correct or wrong?", ["Correct", "Wrong"], [("The parcel arrived damaged.", 0), ("The parcel is defect.", 1), ("I've had bad luck.", 0), ("The service is very worst.", 1)], "Faulty, not defect; terrible, not very worst.")],
  [("fix-e1", "Correct the sentence and type it: *The fan is defect.*", ["The fan is faulty.", "The fan is defective."], "*Defect* is a noun."),
   ("fix-e2", "Make it shorter and type it: *The books came in damaged condition.*", ["The books arrived damaged.", "The books came damaged.", "The books were damaged."], "*arrived damaged*."),
   ("fix-a1", "Correct the sentence and type it: *The hotel service was very worst.*", ["The hotel service was terrible.", "The hotel service was very poor.", "The hotel service was really poor.", "The hotel service was very bad.", "The hotel service was awful."], "*terrible* / *very poor*."),
   ("fix-a2", "Make it polite for a first message and type it: *Your app is unacceptable.* (it crashes sometimes)", ["Your app has been a bit unreliable.", "The app has been a bit unreliable.", "Your app is a bit unreliable.", "The app is a bit unreliable.", "Your app has been crashing sometimes.", "The app has been crashing sometimes."], "Start mild."),
   ("fix-d1", "Correct the sentence and type it: *Your customer care is too bad.*", ["Your customer care is really poor.", "Your customer care is very poor.", "Your customer care is terrible.", "Your customer care is really bad.", "Your customer care is very bad."], "*Too* = more than you want."),
   ("fix-d2", "Use one word for *costs too much for what it is* and type the sentence: *The hotel costs too much for what it is.*", ["The hotel is overpriced.", "The hotel is very overpriced.", "The hotel is really overpriced.", "The hotel is a bit overpriced."], "*Overpriced*.")],
  [("short-e", 2, "What is the difference between *faulty* and *damaged*? [2]", "Faulty means a product doesn't work properly, e.g. a faulty charger.\nDamaged means broken or harmed, often in delivery."),
   ("short-a", 2, "Why should a first complaint start with a mild word? [2]", "A strong word like unacceptable straight away makes people defensive.\nStart with a bit disappointing or unreliable, and climb only if nothing changes."),
   ("short-d", 3, "Write the three steps of a complaint ladder about a late delivery. [3]", "Day 1: The delivery is a bit late; could you check?\nDay 3: It's frustrating: it's three days late now.\nDay 5: A week's delay is unacceptable; please refund me by Friday.")])

DIFFICULTY = pair("difficulty-words",
  [("bored", "Which is correct?", ("I'm bored.", "Yes: how you feel."), [("I'm boring.", "That means you make others bored."), ("I'm bore.", "Not a correct form."), ("I'm boredom.", "*Boredom* is a noun.")]),
   ("app", "The app is easy for anyone to use. It's:", ("user-friendly", "Yes."), [("demanding", "That means needs effort."), ("tedious", "That means long and boring."), ("approachable", "That's for people.")]),
   ("question", "A short interview question that's difficult in a clever way is:", ("tricky", "Yes."), [("tedious", "That's long and boring."), ("overwhelming", "That's too much at once."), ("gripping", "That's exciting.")]),
   ("confused", "Which is correct?", ("The rules are confusing, so I'm confused.", "Yes: -ing for the cause, -ed for the feeling."), [("The rules are confused, so I'm confusing.", "Swapped."), ("The rules are confusing, so I'm confusing.", "You feel *confused*."), ("The rules are confused, so I'm confused.", "The rules are *confusing*.")]),
   ("data", "Typing 500 rows of the same kind of data is:", ("tedious", "Yes: long and boring."), [("gripping", "That's exciting."), ("eye-opening", "That teaches something surprising."), ("user-friendly", "That's for apps.")]),
   ("positive", "Which word sounds the most positive about a hard course you're proud of?", ("challenging", "Yes: difficult but worth it."), [("confusing", "Negative: hard to understand."), ("overwhelming", "Negative: too much at once."), ("tedious", "Negative: long and boring.")])],
  [("tap-e1", "Tap the wrong word.", "The movie was so long that I was [boring].", "*bored*."),
   ("tap-e2", "Tap the wrong word.", "I'm [confusing] about the new timetable.", "*confused*."),
   ("tap-a1", "Tap the extra word.", "The tax form is very [much] confusing.", "*really confusing*."),
   ("tap-a2", "Tap the word that doesn't fit a person.", "My new manager is very [user-friendly].", "*approachable*."),
   ("tap-d1", "Tap the word that doesn't fit.", "Copying the attendance into the register was [gripping].", "*tedious*."),
   ("tap-d2", "Tap the wrong word.", "After the twelve-hour shift we were all [exhausting].", "*exhausted* (how we felt).")],
  [("sort-e", "-ed or -ing?", ["-ed (feeling)", "-ing (cause)"], [("I'm ___ (bore)", 0), ("a ___ film (bore)", 1), ("a ___ form (confuse)", 1)], "bored, boring, confusing."),
   ("sort-a", "Interesting or boring?", ["interesting", "boring"], [("fascinating", 0), ("tedious", 1), ("eye-opening", 0)], "Fascinating and eye-opening are praise."),
   ("sort-d", "Which word fits?", ["demanding", "tricky", "user-friendly"], [("a job with long hours", 0), ("a puzzle with a clever catch", 1), ("an easy banking app", 2), ("a strict, busy boss", 0)], "Jobs and people are demanding; questions are tricky; apps are user-friendly.")],
  [("fix-e1", "Correct the sentence and type it: *I am boring in this meeting.*", ["I am bored in this meeting.", "I'm bored in this meeting."], "*Bored* = feeling."),
   ("fix-e2", "Correct the sentence and type it: *The film was very bored.*", ["The film was very boring.", "The film was really boring.", "The film was boring.", "The film was so boring."], "The film causes it: *boring*."),
   ("fix-a1", "Correct the sentence and type it: *I'm confusing about the instructions.*", ["I'm confused about the instructions.", "I am confused about the instructions."], "*Confused*."),
   ("fix-a2", "Correct the sentence and type it: *Our new manager is very user-friendly.*", ["Our new manager is very approachable.", "Our new manager is really approachable.", "Our new manager is approachable.", "Our new manager is very friendly.", "Our new manager is really friendly."], "People are *approachable*."),
   ("fix-d1", "Use one word for *long and boring* and type the sentence: *Entering the receipts is long and boring.*", ["Entering the receipts is tedious.", "Entering the receipts is very tedious.", "Entering the receipts is really tedious."], "*Tedious*."),
   ("fix-d2", "Correct the sentence and type it: *We were exhausting after the trek.*", ["We were exhausted after the trek.", "We were really exhausted after the trek.", "We were completely exhausted after the trek."], "*Exhausted* = how we felt.")],
  [("short-e", 2, "Explain the difference between *bored* and *boring*, with an example. [2]", "Bored is how a person feels; boring is what causes it.\nFor example: The lecture was boring, so I was bored."),
   ("short-a", 2, "Give two words for *hard*, with something each fits. [2]", "Demanding fits a job or a boss.\nTricky fits a question (or confusing fits a form)."),
   ("short-d", 3, "Why might you call a course *challenging* rather than *difficult* or *confusing*? [3]", "Challenging sounds positive: hard but worth it.\nDifficult is neutral, and confusing is negative: hard to understand.\nSo challenging suits a course you're proud of or enjoying.")])

if __name__ == "__main__":
    build(C, "say-good", PRAISE + PROBLEMS + DIFFICULTY)

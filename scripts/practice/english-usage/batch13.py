"""Say It Well, thirteenth batch (Unit 15, Say it better): 15.3 How strong is it?
(feelings, strong words and "very", size, amount and change). 24 questions per lesson.
Run: python3 scripts/practice/english-usage/batch13.py"""
import os, sys
os.environ["BANK_COURSE"] = "english-usage"
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, ".."))
sys.path.insert(0, HERE)
from bank import build
from batch1 import C
from batch3 import pair

FEEL = pair("feeling-words",
  [("relieved", "The doctor says the test results are normal. You feel:", ("relieved", "Yes: a worry has ended."), [("furious", "That's very angry."), ("homesick", "That's missing home."), ("devastated", "That's extreme sadness.")]),
   ("proud", "Which is correct?", ("We're so proud of you.", "Yes: *proud of*."), [("We're so proud for you.", "*proud of*."), ("We're so proud on you.", "*proud of*."), ("We're so proud to you.", "*proud of*.")]),
   ("angry", "Which is correct?", ("He was angry with me for being late.", "Yes: *angry with* a person."), [("He was angry on me for being late.", "*angry with* a person."), ("He was angry to me for being late.", "*angry with*."), ("He was angry at for me being late.", "Not correct English.")]),
   ("step", "Your friend's phone fell in the sea. Which reply fits best?", ("Oh no, you must be so upset!", "Yes: a real loss, a middle step."), [("Oh no, you must be overjoyed!", "That's extremely happy."), ("Oh no, you must be content!", "*Content* = calm and satisfied."), ("Oh no, you must be slightly glad!", "Wrong feeling.")]),
   ("natural", "Does this sound natural? *I'm devastated: the canteen has run out of samosas.*", ("A bit much: *I'm a bit disappointed* fits better.", "Yes: devastated is for real loss."), [("Natural: devastated is right for food.", "Far too strong."), ("Odd: you can't feel anything about samosas.", "You can: *a bit disappointed*."), ("Natural, but only in writing.", "Too strong anywhere.")]),
   ("ladder", "Which list goes from mild to strong?", ("annoyed, angry, furious", "Yes."), [("furious, angry, annoyed", "That's strong to mild."), ("angry, annoyed, furious", "Annoyed is milder than angry."), ("annoyed, furious, angry", "Furious is the strongest.")])],
  [("tap-e1", "Tap the wrong word.", "I'm very proud [for] my sister.", "*proud of*."),
   ("tap-e2", "Tap the word that should change.", "I am very [much] happy to see you.", "*really happy*."),
   ("tap-a1", "Tap the word to change for international English.", "I have a lot of [tension] about the results.", "*I'm really worried / stressed about…*"),
   ("tap-a2", "Tap the wrong word.", "Don't be angry [on] me, please.", "*angry with*."),
   ("tap-d1", "Tap the word that is too strong for the event.", "I was [heartbroken] that the lift was out of order.", "*annoyed* / *a bit irritated*."),
   ("tap-d2", "Tap the word that doesn't fit: the worry is over.", "The flight landed safely and we were all [anxious].", "*relieved*.")],
  [("sort-e", "Mild or strong?", ["mild", "strong"], [("pleased", 0), ("overjoyed", 1), ("nervous", 0)], "Overjoyed is the top of the happy ladder."),
   ("sort-a", "Happy, sad or worried?", ["happy", "sad", "worried"], [("delighted", 0), ("miserable", 1), ("anxious", 2)], "Three ladders."),
   ("sort-d", "Correct or wrong?", ["Correct", "Wrong"], [("I'm proud of you.", 0), ("I'm proud for you.", 1), ("She's angry with me.", 0), ("She's angry on me.", 1)], "proud of; angry with.")],
  [("fix-e1", "Correct the sentence and type it: *I am proud for my team.*", ["I am proud of my team.", "I'm proud of my team."], "*proud of*."),
   ("fix-e2", "Correct the sentence and type it: *She is angry on her brother.*", ["She is angry with her brother.", "She's angry with her brother."], "*angry with*."),
   ("fix-a1", "Rewrite in international English and type it: *My father has tension about his health.*", ["My father is worried about his health.", "My father's worried about his health.", "My father is stressed about his health.", "My father is anxious about his health."], "*worried about*."),
   ("fix-a2", "Correct the sentence and type it: *I'm so excited for meet you.*", ["I'm so excited to meet you.", "I am so excited to meet you.", "I'm really excited to meet you."], "*excited to* + verb."),
   ("fix-d1", "Choose a better-sized word and type the sentence: *I'm devastated that it's raining today.*", ["I'm a bit disappointed that it's raining today.", "I'm disappointed that it's raining today.", "I'm a bit annoyed that it's raining today.", "I'm annoyed that it's raining today.", "I'm a bit sad that it's raining today."], "Rain is a small event."),
   ("fix-d2", "Use one word for *very happy* and type the sentence: *We are very happy with the results.*", ["We are delighted with the results.", "We're delighted with the results.", "We are thrilled with the results.", "We're thrilled with the results."], "*delighted* / *thrilled*.")],
  [("short-e", 2, "Put *glad*, *thrilled* and *happy* in order from mild to strong, and use one in a sentence. [2]", "Glad, happy, thrilled.\nFor example: I'm thrilled I got the job."),
   ("short-a", 2, "What does *relieved* mean? Give a situation. [2]", "Relieved means happy because a worry has ended.\nFor example, when your medical results come back normal."),
   ("short-d", 3, "Why is it important to match the feeling word to the size of the event? Give an example. [3]", "A word that's too strong sounds odd or even funny.\nDevastated is for real loss, not a missed bus.\nFor a small problem say a bit annoyed or a bit disappointed.")])

STRONG = pair("strong-words",
  [("very", "Which is correct?", ("I'm very tired.", "Yes: *very* + ordinary word."), [("I'm very exhausted.", "*Exhausted* already means very tired."), ("I'm absolutely tired.", "*Absolutely* + strong word."), ("I'm very very very tired.", "Too much; say *exhausted*.")]),
   ("abs", "Which is correct?", ("It's absolutely freezing outside.", "Yes."), [("It's very freezing outside.", "*Freezing* already means very cold."), ("It's absolutely cold outside.", "*Absolutely* + strong word."), ("It's a bit freezing outside.", "Doesn't fit a strong word.")]),
   ("hungry", "One word for *very hungry*:", ("starving", "Yes."), [("tiny", "That's very small."), ("boiling", "That's very hot."), ("unique", "That means the only one.")]),
   ("really", "Which helper word works with both *tired* and *exhausted*?", ("really", "Yes: the safe choice."), [("very", "Not with *exhausted*."), ("absolutely", "Not with *tired*."), ("a bit", "Not with *exhausted*.")]),
   ("unique", "Which is correct?", ("Her style is unique.", "Yes."), [("Her style is very unique.", "*Unique* can't be graded."), ("Her style is more unique.", "No *more* with *unique*."), ("Her style is absolutely uniquer.", "Not a word.")]),
   ("too", "You love the food. Which is correct?", ("The food here is really good.", "Yes."), [("The food here is too good.", "*Too* = more than you want."), ("The food here is very fantastic.", "*absolutely fantastic*."), ("The food here is very very very good.", "Too much; say *excellent*.")])],
  [("tap-e1", "Tap the helper word that doesn't fit.", "After the match I was [very] exhausted.", "*absolutely* / *really exhausted*."),
   ("tap-e2", "Tap the helper word that doesn't fit.", "The tea is [absolutely] hot.", "*very hot* / *absolutely boiling*."),
   ("tap-a1", "Tap the word that can't be graded.", "This is a very [unique] chance.", "*a unique chance* / *a very rare chance*."),
   ("tap-a2", "Tap the helper word that doesn't fit.", "The news was [very] terrible.", "*absolutely terrible* / *really terrible*."),
   ("tap-d1", "Tap the word that means *more than you want*.", "Your biryani is [too] tasty; I want more!", "*really tasty*."),
   ("tap-d2", "Tap the helper word that doesn't fit.", "Their new flat is [extremely] enormous.", "*absolutely enormous* / *really enormous*.")],
  [("sort-e", "very or absolutely?", ["very", "absolutely"], [("___ hot", 0), ("___ boiling", 1), ("___ small", 0)], "very + ordinary; absolutely + strong."),
   ("sort-a", "Ordinary or strong word?", ["ordinary", "strong"], [("tired", 0), ("exhausted", 1), ("terrible", 1), ("bad", 0)], "Strong words already mean very."),
   ("sort-d", "Correct or wrong?", ["Correct", "Wrong"], [("really exhausted", 0), ("very exhausted", 1), ("absolutely delighted", 0), ("very unique", 1)], "really works with both; unique can't be graded.")],
  [("fix-e1", "Correct the sentence and type it: *I'm very starving.*", ["I'm absolutely starving.", "I'm really starving.", "I'm starving.", "I am absolutely starving.", "I'm very hungry."], "*absolutely* / *really starving*."),
   ("fix-e2", "Use one strong word and type the sentence: *The hall was very very big.*", ["The hall was huge.", "The hall was enormous.", "The hall was massive.", "The hall was absolutely huge.", "The hall was absolutely enormous."], "*huge* / *enormous*."),
   ("fix-a1", "Correct the sentence and type it: *The results are absolutely good.*", ["The results are very good.", "The results are really good.", "The results are absolutely excellent.", "The results are absolutely fantastic.", "The results are excellent."], "*very good* / *absolutely excellent*."),
   ("fix-a2", "Correct the sentence and type it: *It's a very unique opportunity.*", ["It's a unique opportunity.", "It is a unique opportunity.", "It's a very rare opportunity.", "It's a very special opportunity."], "No *very* with *unique*."),
   ("fix-d1", "You mean very good. Correct the sentence and type it: *This app is too good.*", ["This app is really good.", "This app is very good.", "This app is excellent.", "This app is so good.", "This app is fantastic."], "*Too* = more than you want."),
   ("fix-d2", "Use one strong word and type the sentence: *Wearing a helmet is very important.*", ["Wearing a helmet is essential.", "Wearing a helmet is vital.", "Wearing a helmet is absolutely essential.", "Wearing a helmet is absolutely vital."], "*essential* / *vital*.")],
  [("short-e", 2, "Why is *very exhausted* wrong? Give a correct version. [2]", "Exhausted already means very tired, so very adds nothing.\nSay absolutely exhausted or really exhausted."),
   ("short-a", 2, "Give two *very + word* pairs and the one strong word for each. [2]", "Very tired becomes exhausted.\nVery big becomes huge or enormous (or very cold becomes freezing)."),
   ("short-d", 3, "Explain when to use *very*, *absolutely* and *really*. [3]", "Very goes with ordinary words that can be more or less, like tired.\nAbsolutely goes with strong words that already mean very, like exhausted.\nReally works with both, so it's the safe choice.")])

CHANGE = pair("change-words",
  [("rose", "Which is correct?", ("Prices rose last year.", "Yes: *rise* has no object."), [("Prices raised last year.", "*Raise* needs an object."), ("Prices were risen last year.", "Not correct."), ("Prices rised last year.", "The past is *rose*.")]),
   ("vast", "Which uses *vast* well?", ("The Thar is a vast desert.", "Yes: a big area."), [("I ate a vast dosa.", "Say *huge*."), ("There's a vast scratch on my phone.", "Say *big* / *deep*."), ("She has a vast smile.", "Say *big* / *wide*.")]),
   ("slight", "The train was five minutes late. There was a ___ delay.", ("slight", "Yes: small."), [("vast", "For areas."), ("massive", "Too big for five minutes."), ("considerable", "That's large.")]),
   ("decreased", "Which is correct?", ("The number of accidents decreased.", "Yes."), [("The number of accidents was decreased.", "No *was*."), ("The number of accidents were decreased.", "No *were*."), ("The number of accidents decreasing.", "Needs a full verb.")]),
   ("sharp", "Rent went from ₹10,000 to ₹18,000 in one year. Best description?", ("a sharp rise", "Yes: big and fast."), [("a slight rise", "80% isn't slight."), ("a steady fall", "It went up."), ("remained stable", "It changed.")]),
   ("amount", "Which sounds natural in a report?", ("The project needs a considerable amount of money.", "Yes."), [("The project needs a big amount of money.", "Say *a large amount of*."), ("The project needs a vast money.", "Not natural."), ("The project needs numerous money.", "*Numerous* + plural nouns.")])],
  [("tap-e1", "Tap the wrong word.", "The cost of milk [raised] in June.", "*rose*."),
   ("tap-e2", "Tap the extra word.", "Our profits [were] decreased last year.", "*Our profits decreased*."),
   ("tap-a1", "Tap the word that doesn't fit.", "We ordered a [vast] cake for the party.", "*huge* / *large*."),
   ("tap-a2", "Tap the word that doesn't fit: it was a small change.", "Temperatures [soared] from 30° to 31°.", "*rose slightly*."),
   ("tap-d1", "Tap the word that sounds odd in a report.", "The repairs cost a [big] amount of money.", "*a large / considerable amount*."),
   ("tap-d2", "Tap the word that doesn't fit: no injuries.", "It was a [major] accident; nobody was hurt and the car has a scratch.", "*minor*.")],
  [("sort-e", "Up or down?", ["up", "down"], [("rose", 0), ("fell", 1), ("doubled", 0)], "Rose and doubled go up."),
   ("sort-a", "Big or small?", ["big", "small"], [("enormous", 0), ("minor", 1), ("substantial", 0), ("slight", 1)], "Substantial is large; minor and slight are small."),
   ("sort-d", "Correct or wrong?", ["Correct", "Wrong"], [("Sales fell sharply.", 0), ("Sales were fell sharply.", 1), ("The company raised prices.", 0), ("Prices raised.", 1)], "Fell (no were); prices rose, the company raised them.")],
  [("fix-e1", "Correct the sentence and type it: *The price of tomatoes raised.*", ["The price of tomatoes rose.", "The price of tomatoes went up.", "The price of tomatoes increased."], "*rose*."),
   ("fix-e2", "Correct the sentence and type it: *Sales were increased in May.*", ["Sales increased in May.", "Sales rose in May.", "Sales went up in May."], "No *were*."),
   ("fix-a1", "Correct the sentence and type it: *We need a big amount of time.*", ["We need a large amount of time.", "We need a lot of time.", "We need plenty of time.", "We need a great deal of time.", "We need a considerable amount of time."], "*a large amount of*."),
   ("fix-a2", "Correct the sentence and type it: *They live in a vast flat.*", ["They live in a huge flat.", "They live in an enormous flat.", "They live in a large flat.", "They live in a very big flat.", "They live in a spacious flat."], "*Vast* is for land and sea."),
   ("fix-d1", "Describe the change and type the sentence: *Visitors went from 200 to 400.* (use one verb)", ["Visitors doubled.", "The number of visitors doubled.", "Visitors doubled from 200 to 400.", "The number of visitors doubled from 200 to 400."], "*doubled*."),
   ("fix-d2", "Correct the sentence and type it: *Prices are increasing very high.*", ["Prices are rising sharply.", "Prices are increasing sharply.", "Prices are rising fast.", "Prices are rising quickly.", "Prices are soaring."], "*rising sharply* / *soaring*.")],
  [("short-e", 2, "What is the difference between *rise* and *raise*? Give an example of each. [2]", "Rise has no object: Prices rose.\nRaise needs an object: The shop raised its prices."),
   ("short-a", 2, "When do you use *vast*, and when *huge*? [2]", "Vast is for very big areas like land, sea or desert.\nHuge is for very big things in general, like a huge pizza."),
   ("short-d", 3, "Describe this change in two different ways: *Sales went from ₹5 lakh to ₹4 lakh.* [3]", "Sales fell (or dropped, declined) from ₹5 lakh to ₹4 lakh.\nThere was a drop of ₹1 lakh, or a 20% fall.\nUse a verb (fell) or a noun (a fall, a drop).")])

if __name__ == "__main__":
    build(C, "say-strong", FEEL + STRONG + CHANGE)

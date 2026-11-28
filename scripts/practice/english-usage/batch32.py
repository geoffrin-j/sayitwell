"""Say It Well, thirty-second batch (Unit 20, Giving a talk): 20.3 What the talk says (charts and numbers,
explaining how and why, comparing with examples and sources). 24 questions per lesson; two of the six "fix" questions
are put-the-words-in-order. Run: python3 scripts/practice/english-usage/batch32.py"""
import os, sys
os.environ["BANK_COURSE"] = "english-usage"
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, ".."))
sys.path.insert(0, HERE)
from bank import build
from batch1 import C
from batch17 import with_orders, O

X = ("x", "x", "x", "x")

CHART = with_orders("charts-numbers",
  [("first", "What should you say first about a chart?", ("the big picture: the overall trend", "Yes."), [("every number in order", "Too many."), ("the colour of the bars", "Not the point."), ("the smallest detail", "Big picture first.")]),
   ("pie", "Which chart shows how a whole is divided?", ("a pie chart", "Yes."), [("a line graph", "Change over time."), ("a timetable", "No."), ("a map", "No.")]),
   ("line", "Which chart is best for change over time?", ("a line graph", "Yes."), [("a pie chart", "Parts of a whole."), ("a photo", "No."), ("a list", "No.")]),
   ("half", "52% said yes. How would you say it to listeners?", ("just over half", "Yes."), [("nearly half", "That's under 50%."), ("about a quarter", "No."), ("most of all", "Unclear.")]),
   ("points", "Interest rose from 6% to 8%. That's a rise of:", ("2 percentage points", "Yes."), [("2 per cent", "It's about 33% more; say percentage points."), ("8 percentage points", "From 6 to 8 is 2."), ("14 per cent", "No.")]),
   ("flat", "Which phrase means no change?", ("remained stable", "Yes."), [("rose sharply", "Big rise."), ("dropped slightly", "Small fall."), ("reached a peak", "The highest point.")])],
  [("tap-e1", "Tap the big-picture sentence.", "[Overall, more people now shop online.] In 2020 it was 20%; in 2024, 45%.", "The trend first."),
   ("tap-e2", "Tap the change word.", "Prices [rose] sharply in March.", "*rose*."),
   ("tap-a1", "Tap the wrong small word.", "Sales went up [at] 20% to 35%.", "*from* 20% to 35%."),
   ("tap-a2", "Tap the rounded number.", "[About a third] of the class walks to school.", "Rounded for listeners."),
   ("tap-d1", "Tap the phrase that should be *percentage points*.", "Unemployment fell from 9% to 7%, a drop of two [per cent].", "From 9 to 7 = 2 percentage points."),
   ("tap-d2", "Tap the detail that should come after the big picture.", "[In 2021 it was 9%.] Overall, metro use has tripled.", "Big picture first.")],
  [("sort-e", "Up, down or the same?", ["up", "down", "the same"], [("went up", 0), ("fell", 1), ("stayed the same", 2)], "Change words."),
   ("sort-a", "Which chart?", ["pie chart", "line graph", "bar chart"], [("how a budget is divided", 0), ("prices over ten years", 1), ("marks of five classes side by side", 2)], "Chart types."),
   ("sort-d", "Rounded way to say it", ["nearly half", "about a third", "just over half"], [("47%", 0), ("33%", 1), ("53%", 2), ("32%", 1)], "Round for listeners.")],
  [("fix-e1", "Type the chart that shows parts of a whole: a ___ chart.", ["pie"], "A pie chart."),
   X,
   ("fix-a1", "Correct it and type it: *Sales increased from 10% by 25%.*", ["Sales increased from 10% to 25%."], "*from … to …*"),
   ("fix-a2", "Round it for listeners and type it: *24.8% of staff* (start with *about*)", ["about a quarter of staff", "About a quarter of staff", "about a quarter of the staff", "About a quarter of the staff", "about one in four staff", "About one in four staff"], "*about a quarter*."),
   X,
   ("fix-d2", "Describe the change and type it: rent 2022 ₹8,000 → 2024 ₹12,000 (use *rose from … to …*)", ["Rent rose from ₹8,000 to ₹12,000.", "Rent rose from ₹8,000 in 2022 to ₹12,000 in 2024.", "The rent rose from ₹8,000 to ₹12,000.", "Rent rose sharply from ₹8,000 to ₹12,000.", "The rent rose from ₹8,000 in 2022 to ₹12,000 in 2024.", "Rent rose from 8,000 to 12,000 rupees."], "*rose from … to …*")],
  [("short-e", 2, "Why give the big picture before the numbers? [2]", "Listeners can't hold many numbers at once.\nThe trend tells them what the numbers prove."),
   ("short-a", 2, "What is the difference between from … to … and by …? [2]", "From and to give the start and the end figures.\nBy gives the size of the change."),
   ("short-d", 3, "Why round numbers in a talk, and where should the exact figures go? [3]", "Exact figures like 32.7% are hard to hear and remember.\nRound them in your voice, such as about a third.\nKeep the exact figures on the slide.")],
  [(1, "ord-e2", O, ["Overall, more people now take the metro."], "Big picture."),
   (4, "ord-d1", O, ["Bus travel fell steadily over four years."], "A trend.")])

HOW = with_orders("explaining-how",
  [("order", "Which word starts the last step?", ("Finally", "Yes."), [("First", "The first step."), ("Then", "A middle step."), ("Because", "A cause.")]),
   ("passive", "When is the passive useful in a talk?", ("when what happens matters more than who does it", "Yes."), [("always", "Mix in active sentences."), ("never", "It's useful for processes."), ("only in questions", "No.")]),
   ("pform", "Which is a correct passive?", ("The bottles are washed and reused.", "Yes."), [("The bottles are wash and reuse.", "*washed*, *reused*."), ("The bottles washing and reusing.", "Not a sentence."), ("The bottles were wash.", "*washed*.")]),
   ("because", "Which is correct?", ("Schools closed because of the rain.", "Yes: *because of* + noun."), [("Schools closed because of it rained.", "*because it rained*."), ("Schools closed due to it was raining.", "*because it was raining*."), ("Schools closed because the rain.", "*because of the rain*.")]),
   ("result", "Which word introduces a result?", ("As a result, …", "Yes."), [("Because …", "A cause."), ("Due to …", "A cause."), ("First, …", "A step.")]),
   ("check", "Polite check during an explanation?", ("Is everyone with me so far?", "Yes."), [("You people understood?", "Rude."), ("Understood or not?", "Abrupt."), ("Clear, no?", "Not natural.")])],
  [("tap-e1", "Tap the order word.", "[Then], the tea leaves are dried.", "Order."),
   ("tap-e2", "Tap the passive.", "The parcels [are packed] by hand.", "*are packed*."),
   ("tap-a1", "Tap the cause.", "The road flooded [because of the blocked drains].", "Cause."),
   ("tap-a2", "Tap the result phrase.", "Plastic blocks drains. [This leads to] flooding.", "Result."),
   ("tap-d1", "Tap the mistake.", "The meeting was cancelled [due to] the manager was ill.", "*because the manager was ill*."),
   ("tap-d2", "Tap the step with no order word.", "First, wash the rice. Then, soak it. [Cook it for twenty minutes.] Finally, serve.", "*After that, cook it…*")],
  [("sort-e", "Order word or cause word?", ["order", "cause"], [("Next, …", 0), ("because …", 1), ("After that, …", 0)], "Order and cause."),
   ("sort-a", "Passive or active?", ["passive", "active"], [("The forms are checked.", 0), ("The clerk checks the forms.", 1), ("The bridge was built in 1998.", 0), ("Engineers built the bridge.", 1)], "Passive: what happens."),
   ("sort-d", "+ noun or + sentence?", ["+ noun", "+ sentence"], [("because of …", 0), ("because …", 1), ("due to …", 0), ("so …", 1)], "Grammar after the cause word.")],
  [("fix-e1", "Type the word that starts the last step: ___, serve hot.", ["Finally"], "*Finally*."),
   X,
   ("fix-a1", "Make it passive and type it: *They make the dosa batter the night before.* (start with *The dosa batter*)", ["The dosa batter is made the night before."], "*is made*."),
   ("fix-a2", "Correct it and type it: *The train was late because of it was foggy.*", ["The train was late because it was foggy.", "The train was late because of the fog.", "The train was late due to the fog.", "The train was late due to fog.", "The train was late because of fog."], "*because* + sentence; *because of* + noun."),
   X,
   ("fix-d2", "Join with a result phrase and type it: *Unsorted waste is burnt. The air gets polluted.* (use *As a result*)", ["Unsorted waste is burnt. As a result, the air gets polluted.", "Unsorted waste is burnt; as a result, the air gets polluted.", "Unsorted waste is burnt, and as a result, the air gets polluted.", "Unsorted waste is burnt. As a result, the air is polluted."], "*As a result*.")],
  [("short-e", 2, "Give four order words for explaining steps. [2]", "First and then for the early steps.\nAfter that and finally for the later ones."),
   ("short-a", 2, "When should you use the passive in a talk, and why mix in active sentences? [2]", "Use it when what happens matters more than who does it.\nToo many passives make a talk sound like a manual."),
   ("short-d", 3, "Explain the difference between because and because of, with examples. [3]", "Because is followed by a full sentence.\nFor example: because it rained.\nBecause of is followed by a noun: because of the rain.")],
  [(1, "ord-e2", O, ["Then the dry waste is collected."], "A step."),
   (4, "ord-d1", O, ["Does that make sense so far?"], "A check.")])

COMP = with_orders("comparing-sources",
  [("comp", "Which is correct?", ("Kochi is bigger than Thrissur.", "Yes."), [("Kochi is more bigger than Thrissur.", "*bigger*."), ("Kochi is big than Thrissur.", "*bigger than*."), ("Kochi is biggest than Thrissur.", "*bigger than*.")]),
   ("super", "Which is correct?", ("It's the most common mistake.", "Yes."), [("It's the commonest most mistake.", "No."), ("It's most common mistake.", "*the most common*."), ("It's the more common mistake of all.", "*the most common*.")]),
   ("twice", "₹200 vs ₹100. Which sentence fits?", ("The first costs twice as much as the second.", "Yes."), [("The first costs two times more as the second.", "*twice as much as*."), ("The first costs as much twice.", "Not natural."), ("The first is double cheaper.", "No.")]),
   ("unlike", "Which contrasts two things?", ("Unlike buses, trains have toilets.", "Yes."), [("Like buses, trains have toilets.", "That's a similarity."), ("Buses trains toilets.", "No."), ("Trains, buses, have toilets.", "Unclear.")]),
   ("source", "Which gives a source?", ("A 2024 survey by our college found that most students sleep after midnight.", "Yes."), [("Everyone sleeps late these days.", "No source."), ("I feel most students sleep late.", "An opinion."), ("A forward said students sleep late.", "Not reliable.")]),
   ("own", "How should you use a fact from a report?", ("Say it in your own words, keep the numbers exact, and name the report.", "Yes."), [("Copy its sentences.", "Use your own words."), ("Change the numbers to round ones without saying so.", "Keep numbers exact (you can round aloud)."), ("Don't mention where it came from.", "Name the source.")])],
  [("tap-e1", "Tap the comparison.", "The new road is [shorter than] the old one.", "*shorter than*."),
   ("tap-e2", "Tap the example signal.", "Some fees went up, [such as] the lab fee.", "*such as*."),
   ("tap-a1", "Tap the contrast word.", "Ravi likes tea, [whereas] Anu prefers coffee.", "*whereas*."),
   ("tap-a2", "Tap the source phrase.", "[According to the bank], the new rule starts in May.", "The source."),
   ("tap-d1", "Tap the mistake.", "This is the [most best] option.", "*the best*."),
   ("tap-d2", "Tap the claim with no reliable source.", "[A forward says the water is unsafe.] According to the water authority, it was tested last week.", "Check before you repeat it.")],
  [("sort-e", "Compare, example or source?", ["compare", "example", "source"], [("cheaper than", 0), ("for example", 1), ("according to", 2)], "Three tools."),
   ("sort-a", "Correct or wrong?", ["correct", "wrong"], [("better than", 0), ("more better than", 1), ("the best", 0), ("most best", 1)], "Comparatives."),
   ("sort-d", "Reliable source or not?", ["reliable", "not reliable"], [("the city transport website", 0), ("a forwarded message", 1), ("a 2024 college survey", 0), ("someone at the bus stop", 1)], "Name sources you can trust.")],
  [("fix-e1", "Type the comparative of *good*.", ["better"], "*better*."),
   X,
   ("fix-a1", "Correct it and type it: *Bus is more cheaper than metro.*", ["The bus is cheaper than the metro.", "Buses are cheaper than the metro.", "The bus is cheaper than metro."], "*cheaper*."),
   ("fix-a2", "Compare with *twice as … as* and type it: the car takes 40 minutes; the metro takes 20.", ["The car takes twice as long as the metro.", "The car takes twice as long as the metro does.", "The metro is twice as fast as the car."], "*twice as long as*."),
   X,
   ("fix-d2", "Add a source and type it (start with *According to*): *The library has 20,000 books.* (the college website)", ["According to the college website, the library has 20,000 books."], "*According to…*")],
  [("short-e", 2, "Give two ways to compare and one mistake to avoid. [2]", "Use -er or more than, and as … as.\nAvoid more better and most best."),
   ("short-a", 2, "Why give examples in a talk? Give a signal word. [2]", "Examples turn ideas into pictures people remember.\nSignal them with for example, for instance or such as."),
   ("short-d", 3, "How should you present a fact from a report in a talk? [3]", "Name the source, for example with According to.\nSay the fact in your own words.\nKeep the numbers exact, and don't use forwards as sources.")],
  [(1, "ord-e2", O, ["The metro is faster than the bus."], "A comparison."),
   (4, "ord-d1", O, ["According to the survey, most students cycle."], "A source.")])

TEXT = {"charts-numbers.p-fix-e1", "charts-numbers.p-fix-a2", "explaining-how.p-fix-e1", "comparing-sources.p-fix-e1"}
for q in CHART + HOW + COMP:  # answers that aren't full sentences: capitals and full stops don't matter
    if q["id"] in TEXT:
        for f in q["fields"]: f["format"] = "text"

if __name__ == "__main__":
    build(C, "talk-content", CHART + HOW + COMP)

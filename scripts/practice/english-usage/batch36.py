"""Say It Well, thirty-sixth batch (Unit 15, Say it better): 15.7 Precise work pairings (deadlines, plans
and progress; problems, risks and decisions). 24 questions per lesson; two of the six "fix" questions are
put-the-words-in-order. Run: python3 scripts/practice/english-usage/batch36.py"""
import os, sys
os.environ["BANK_COURSE"] = "english-usage"
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, ".."))
sys.path.insert(0, HERE)
from bank import build
from batch1 import C
from batch17 import with_orders, O

X = ("x", "x", "x", "x")

PLANS = with_orders("plans-progress",
  [("miss", "The report was due on Friday but came on Monday. We…", ("missed the deadline", "Yes."), [("lost the deadline", "*missed*."), ("failed the deadline", "*missed*."), ("passed the deadline", "Not natural here.")]),
   ("extend", "The manager gives the team one more week. She…", ("extended the deadline", "Yes."), [("increased the deadline", "*extended*."), ("enlarged the deadline", "*extended*."), ("widened the deadline", "*extended*.")]),
   ("track", "The project is going as planned. It's…", ("on track", "Yes."), [("on road", "*on track*."), ("in line", "Different meaning."), ("on time table", "*on track*.")]),
   ("progress", "Which is natural?", ("We've made good progress.", "Yes."), [("We've done good progress.", "*made progress*."), ("We've taken good progress.", "*made progress*."), ("We've given good progress.", "*made progress*.")]),
   ("chair", "Who runs a meeting?", ("the person who chairs it", "Yes."), [("the person who tables it", "Different meaning."), ("the person who minutes it", "That's the record."), ("the person who agendas it", "Not a verb.")]),
   ("approval", "Which is natural?", ("We need to get approval from finance.", "Yes."), [("We need to take approval from finance.", "*get approval*."), ("We need to do approval from finance.", "*get approval*."), ("We need to make approval from finance.", "*get approval*.")])],
  [("tap-e1", "Tap the mismatch.", "We will [complete] the deadline.", "*meet* the deadline."),
   ("tap-e2", "Tap the pairing that means *finish on time*.", "Don't worry, we'll [meet the deadline].", "*meet the deadline*."),
   ("tap-a1", "Tap the mismatch.", "Ravi will [make] the minutes today.", "*take* the minutes."),
   ("tap-a2", "Tap the phrase that means *late*.", "The building work is [behind schedule] because of the rain.", "*behind schedule*."),
   ("tap-d1", "Tap the word people abroad may not understand.", "We've [preponed] the review to Tuesday.", "*brought forward*."),
   ("tap-d2", "Tap the verb that means *write up*.", "First we'll [draw up] a plan, then carry it out.", "*draw up* a plan.")],
  [("sort-e", "Natural or mismatch?", ["natural", "mismatch"], [("meet a deadline", 0), ("do progress", 1), ("make progress", 0)], "Pairings."),
   ("sort-a", "Which verb goes with it?", ["take", "chair", "circulate"], [("the minutes", 0), ("a meeting", 1), ("the agenda", 2)], "Meeting pairs."),
   ("sort-d", "Ahead, on time or late?", ["ahead", "as planned", "late"], [("ahead of schedule", 0), ("on track", 1), ("behind schedule", 2), ("fall behind", 2)], "Schedules.")],
  [("fix-e1", "Type the verb: *We ___ the deadline.* (finished on time)", ["met"], "*met the deadline*."),
   X,
   ("fix-a1", "Correct it and type it: *We have done good progress this week.*", ["We have made good progress this week.", "We've made good progress this week."], "*made progress*."),
   ("fix-a2", "Make it work for people abroad and type it: *We have preponed the meeting to Monday.*", ["We have brought the meeting forward to Monday.", "We've brought the meeting forward to Monday.", "We have moved the meeting to Monday.", "We've moved the meeting to Monday."], "*bring forward*."),
   X,
   ("fix-d2", "Correct both pairings and type it: *Please make the minutes and take approval from Priya.*", ["Please take the minutes and get approval from Priya."], "*take the minutes*, *get approval*.")],
  [("short-e", 2, "Give three pairings with deadline and say what each means. [2]", "Meet a deadline means finish on time; miss means don't.\nExtend a deadline means give more time."),
   ("short-a", 2, "What do chair, take the minutes and circulate the agenda mean? [2]", "Chair means run the meeting; take the minutes means write the record.\nCirculate the agenda means send it round before."),
   ("short-d", 3, "Correct three common mismatches and explain why it matters. [3]", "Complete the deadline becomes meet the deadline.\nDo progress becomes make progress; take approval becomes get approval.\nExact pairs sound professional and confident.")],
  [(1, "ord-e2", O, ["We're on track to meet the deadline."], "Two pairings."),
   (4, "ord-d1", O, ["Could you follow up on the supplier's reply?"], "*follow up on*.")])

PROBS = with_orders("problems-decisions",
  [("address", "*We're looking into the issue* means:", ("We've started working on it.", "Yes."), [("We've finished it.", "That's *resolved*."), ("We're ignoring it.", "No."), ("We're looking at a photo of it.", "No.")]),
   ("resolve", "Which means the problem has ended?", ("The problem has been resolved.", "Yes."), [("The problem has been raised.", "Only mentioned."), ("The problem has been addressed.", "Being worked on."), ("The problem has been identified.", "Only found.")]),
   ("mitigate", "*Mitigate a risk* means:", ("make it smaller", "Yes."), [("make it bigger", "No."), ("remove it completely", "Usually *reduce*."), ("ignore it", "No.")]),
   ("decision", "Which is correct?", ("We made a decision on Monday.", "Yes."), [("We did a decision on Monday.", "*made a decision*."), ("We got a decision on Monday.", "Not natural here."), ("We gave a decision on Monday.", "Different meaning.")]),
   ("reach", "After a long discussion, both sides…", ("reached an agreement", "Yes."), [("arrived an agreement", "*reached* / *came to*."), ("took an agreement", "*reached*."), ("did an agreement", "*reached*.")]),
   ("exceed", "Sales were higher than expected. They…", ("exceeded expectations", "Yes."), [("achieved the expectations", "*met* / *exceeded*."), ("crossed expectations", "*exceeded*."), ("beat the expectation level", "Not natural.")])],
  [("tap-e1", "Tap the verb that means *mention a problem*.", "I'd like to [raise] a concern about parking.", "*raise*."),
   ("tap-e2", "Tap the pairing that means *finished the problem*.", "The IT team has [resolved the problem].", "*resolved*."),
   ("tap-a1", "Tap the mismatch.", "We [took] a conclusion from the survey.", "*drew*."),
   ("tap-a2", "Tap the pairing for *thinking about the choices*.", "After [weighing up the options], we chose the cheaper supplier.", "*weigh up*."),
   ("tap-d1", "Tap the mismatch.", "The new cameras will [solve] the risk of theft.", "*reduce* / *mitigate*."),
   ("tap-d2", "Tap the mismatch.", "I want to [rise] an issue about overtime.", "*raise*.")],
  [("sort-e", "Natural or mismatch?", ["natural", "mismatch"], [("make a decision", 0), ("do a decision", 1), ("raise a concern", 0)], "Pairings."),
   ("sort-a", "Order of dealing with a problem", ["first", "second", "third"], [("raise it", 0), ("look into it", 1), ("resolve it", 2)], "Raise, address, resolve."),
   ("sort-d", "Which noun goes with the verb?", ["a risk", "a conclusion", "costs"], [("mitigate", 0), ("draw", 1), ("cut", 2), ("identify", 0)], "Work pairs.")],
  [("fix-e1", "Type the verb: *I'd like to ___ a concern.*", ["raise"], "*raise a concern*."),
   X,
   ("fix-a1", "Correct it and type it: *We did a decision after the meeting.*", ["We made a decision after the meeting.", "We reached a decision after the meeting.", "We took a decision after the meeting."], "*make* / *reach* a decision."),
   ("fix-a2", "Correct it and type it: *We can take a clear conclusion from the data.*", ["We can draw a clear conclusion from the data."], "*draw a conclusion*."),
   X,
   ("fix-d2", "Make it more honest and type it: *The new lock will solve the risk of theft.* (use *reduce*)", ["The new lock will reduce the risk of theft."], "*reduce the risk*.")],
  [("short-e", 2, "What's the difference between raise, address and resolve an issue? [2]", "Raise means mention it; address means start working on it.\nResolve means end it."),
   ("short-a", 2, "Why say reduce or mitigate a risk rather than solve it? [2]", "Solve a risk is a mismatch in English.\nRisks can rarely be removed completely, so reduce is more honest."),
   ("short-d", 3, "Give three decision or result pairings and use one in a sentence. [3]", "Make a decision, reach an agreement and draw a conclusion.\nAlso exceed expectations and cut costs.\nAfter weighing up the options, we made a decision.")],
  [(1, "ord-e2", O, ["I'd like to raise a concern about safety."], "*raise a concern*."),
   (4, "ord-d1", O, ["We've identified the risk and taken precautions."], "Risk pairings.")])

TEXT = {"plans-progress.p-fix-e1", "problems-decisions.p-fix-e1"}
for q in PLANS + PROBS:  # one-word answers: capitals and full stops don't matter
    if q["id"] in TEXT:
        for f in q["fields"]: f["format"] = "text"

if __name__ == "__main__":
    build(C, "work-pairings", PLANS + PROBS)

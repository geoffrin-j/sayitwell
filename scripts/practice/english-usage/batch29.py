"""Say It Well, twenty-ninth batch (Unit 23, Writing for real life): 23.3 Writing to inform and persuade
(summaries and action points, a short report, a balanced argument). 24 questions per lesson; two of the six "fix"
questions are put-the-words-in-order. Run: python3 scripts/practice/english-usage/batch29.py"""
import os, sys
os.environ["BANK_COURSE"] = "english-usage"
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, ".."))
sys.path.insert(0, HERE)
from bank import build
from batch1 import C
from batch17 import with_orders, O

X = ("x", "x", "x", "x")

SUM = with_orders("summaries",
  [("keep", "What should a meeting summary mainly keep?", ("decisions, actions and dates", "Yes."), [("who arrived late", "Chat."), ("every comment in order", "Too long."), ("the jokes", "Leave out.")]),
   ("format", "Which is the best format for an action point?", ("Name: task, by date", "Yes."), [("Task only", "Who? When?"), ("Date only", "What? Who?"), ("A long paragraph", "Hard to scan.")]),
   ("own", "Why write a summary in your own words?", ("It keeps it short and shows you understood.", "Yes."), [("Copying is illegal.", "That's not the main reason."), ("It sounds fancier.", "No."), ("It's longer that way.", "It's shorter.")]),
   ("exact", "What can you keep exactly as in the original?", ("names, dates and numbers", "Yes."), [("whole paragraphs", "Use your own words."), ("the jokes", "Leave them out."), ("every sentence", "No.")]),
   ("undecided", "Something was discussed but not decided. What do you write?", ("Not decided: … (next meeting)", "Yes."), [("Say it was decided.", "That's wrong."), ("Leave it out always.", "Noting it helps."), ("Write the full discussion.", "Too long.")]),
   ("thread", "A 40-message WhatsApp thread about a family trip. What does a good summary say?", ("the date, place, who books what, and the cost per person", "Yes."), [("who sent the most messages", "Not useful."), ("all the stickers", "No."), ("the order of messages", "No.")])],
  [("tap-e1", "Tap the decision.", "We talked for an hour. [We agreed to start at 8 am from Monday.] Tea was cold.", "The decision."),
   ("tap-e2", "Tap the deadline.", "Neha: send the invoices [by Thursday].", "By when."),
   ("tap-a1", "Tap what to leave out of the summary.", "Budget approved. [The AC wasn't working, so we moved rooms.] Next meeting: 3 May.", "Chat."),
   ("tap-a2", "Tap the action point with no name.", "Sajan: book the hall by 2 May. [Print the posters.] Mini: call the caterer.", "Who prints the posters?"),
   ("tap-d1", "Tap the phrase copied word for word that could be shorter.", "Summary: [it was discussed at great length and finally it was agreed by all] to hold the sale on 15 May.", "*We agreed to…*"),
   ("tap-d2", "Tap the vague action.", "Arun: [look into things] soon.", "Say what, and by when.")],
  [("sort-e", "Keep or leave out?", ["keep", "leave out"], [("Deadline: 10 May", 0), ("Someone made a joke", 1), ("Next meeting: 14 May", 0)], "Keep decisions, actions, dates."),
   ("sort-a", "Decision, action or date?", ["decision", "action", "date"], [("We'll close at 6 on Saturdays.", 0), ("Ravi: update the website.", 1), ("Next meeting: Tuesday, 6 May.", 2)], "The three things to keep."),
   ("sort-d", "Good action point or not?", ["good", "not good"], [("Mini: book the van by Friday.", 0), ("Someone should book a van.", 1), ("Ali: send the report by 2 June.", 0), ("Reports to be sent at some point.", 1)], "Name, task, date.")],
  [("fix-e1", "Type the one word for what was agreed in a meeting: a ___.", ["decision"], "A decision."),
   X,
   ("fix-a1", "Turn it into an action point and type it: *Asha said she'd send the photos, probably by Monday.* (Name: task by date)", ["Asha: send the photos by Monday."], "Name: task by date."),
   ("fix-a2", "Make it shorter and type it: *After a long discussion, it was agreed by everyone that the office will close at 6.*", ["We agreed to close the office at 6.", "The office will close at 6.", "We agreed the office will close at 6.", "Agreed: the office will close at 6.", "Decided: the office will close at 6."], "Keep the decision only."),
   X,
   ("fix-d2", "Write the next-meeting line and type it (Tuesday, 9 May, 10 am).", ["Next meeting: Tuesday, 9 May, 10 am.", "Next meeting: Tuesday, 9 May at 10 am.", "Next meeting: Tuesday 9 May, 10 am.", "The next meeting is on Tuesday, 9 May at 10 am."], "Day, date, time.")],
  [("short-e", 2, "What three things should a meeting summary keep? [2]", "The decisions, and the actions with a name and a date.\nImportant dates such as the next meeting."),
   ("short-a", 2, "Why write action points as Name, task, by date? [2]", "Each person can find their own name quickly.\nEveryone knows what to do and the deadline."),
   ("short-d", 3, "Give three things to leave out of a meeting summary. [3]", "Who said what, in the order it was said.\nProblems on the way, like a late start or a broken projector.\nJokes and side chat that didn't lead to a decision.")],
  [(1, "ord-e2", O, ["Anita will make the roster by Friday."], "An action with a date."),
   (4, "ord-d1", O, ["We agreed to open a second counter."], "A decision.")])

REPORT = with_orders("short-report",
  [("parts", "Which order fits a short report?", ("purpose, method, findings, recommendations", "Yes."), [("recommendations, jokes, purpose", "No."), ("findings only", "Also purpose and recommendations."), ("method, then nothing", "No.")]),
   ("purpose", "Best first sentence?", ("This report looks at staff parking and suggests changes.", "Yes: the purpose."), [("I am writing because I am angry.", "Not neutral."), ("Parking is horrible.", "Not neutral."), ("Many cars exist.", "Too general.")]),
   ("most", "41 out of 50 is:", ("most (over 80%)", "Yes."), [("about half", "More."), ("a quarter", "More."), ("very few", "Far more.")]),
   ("quarter", "13 out of 52 is about:", ("a quarter", "Yes."), [("half", "Less."), ("most", "Less."), ("three quarters", "Less.")]),
   ("neutral", "Which sentence is neutral?", ("Over half the residents rated the water supply as poor.", "Yes."), [("The water supply is a total disaster!", "Emotional."), ("I personally feel the water is terrible.", "Personal."), ("Everyone hates the water.", "Too strong.")]),
   ("follow", "The survey says the bus is often late. Which recommendation follows?", ("We recommend asking the bus company for a new timetable.", "Yes: it follows from the finding."), [("We recommend a new canteen.", "Not connected."), ("We recommend more holidays.", "Not connected."), ("We recommend nothing.", "Give a recommendation.")])],
  [("tap-e1", "Tap the purpose.", "[This report looks at how staff travel to work.] We asked 40 staff.", "The purpose."),
   ("tap-e2", "Tap the method.", "This report looks at the gym. [We asked 30 members to fill in a survey.]", "How you found out."),
   ("tap-a1", "Tap the recommendation.", "Most users find the app slow. [We recommend updating it before June.]", "What should be done."),
   ("tap-a2", "Tap the number in words.", "[Just over half] the staff (27 out of 50) eat in the canteen.", "Numbers in words."),
   ("tap-d1", "Tap the sentence that isn't neutral.", "Most staff walk to work. [Honestly, the car park is a joke.] We recommend a bike stand.", "Not neutral."),
   ("tap-d2", "Tap the recommendation that doesn't follow from the findings.", "Findings: the toilets are often dirty. Recommendations: more cleaning shifts; [a new logo for the company].", "Not connected.")],
  [("sort-e", "Which part of a report?", ["purpose", "findings"], [("This report looks at the hostel food.", 0), ("Most students (60 out of 75) eat breakfast there.", 1), ("About a quarter skip lunch.", 1)], "Purpose and findings."),
   ("sort-a", "Neutral or personal?", ["neutral", "personal"], [("The survey shows that…", 0), ("I personally think…", 1), ("It was found that…", 0), ("In my honest feeling…", 1)], "Reports are neutral."),
   ("sort-d", "Which number phrase?", ["most", "about half", "very few"], [("45 out of 50", 0), ("24 out of 50", 1), ("2 out of 50", 2), ("40 out of 48", 0)], "Numbers in words.")],
  [("fix-e1", "Type the word: what should be done = the ___.", ["recommendation"], "The recommendation."),
   X,
   ("fix-a1", "Make it neutral and type it: *I personally feel the lift is horrible.* (start with *Most residents*)", ["Most residents said the lift is often broken.", "Most residents rated the lift as poor.", "Most residents are unhappy with the lift.", "Most residents said the lift is in poor condition.", "Most residents find the lift unreliable."], "Facts, not feelings."),
   ("fix-a2", "Make it a recommendation and type it: *Management must fix the lights immediately!* (start with *We recommend*)", ["We recommend fixing the lights.", "We recommend repairing the lights.", "We recommend fixing the lights soon.", "We recommend fixing the lights as soon as possible.", "We recommend repairing the lights as soon as possible.", "We recommend that the lights are fixed.", "We recommend that the lights be fixed."], "*We recommend…*"),
   X,
   ("fix-d2", "Write the finding with words and the number, and type it: 38 out of 50 staff use the bus. (start with *Most staff*)", ["Most staff (38 out of 50) use the bus.", "Most staff (38 out of 50) travel by bus.", "Most staff, 38 out of 50, use the bus."], "Words and the number.")],
  [("short-e", 2, "What are the main parts of a short report? [2]", "A title, the purpose and how you found out.\nThe findings with numbers, and recommendations."),
   ("short-a", 2, "Why give numbers in words and figures in a report? [2]", "Words like most or about half are quick to read.\nThe figures show the finding is exact and true."),
   ("short-d", 3, "How should each recommendation relate to the findings? Give an example. [3]", "Every recommendation should follow from a finding.\nIf most staff wait too long at lunch, that's the finding.\nThen recommend a second counter at lunchtime.")],
  [(1, "ord-e2", O, ["This report looks at the staff canteen."], "The purpose."),
   (4, "ord-d1", O, ["We recommend opening a second counter at lunch."], "A recommendation.")])

ARG = with_orders("balanced-argument",
  [("order", "Which order fits a balanced argument?", ("the question, for, against, your view", "Yes."), [("your view, your view, your view", "Not balanced."), ("against only", "Both sides."), ("your view first, then nothing", "Give both sides.")]),
   ("view", "Where should your own view go?", ("at the end", "Yes."), [("in every paragraph", "Only at the end."), ("in the title", "No."), ("nowhere", "Give it at the end.")]),
   ("against", "Which phrase introduces the other side?", ("On the other hand, …", "Yes."), [("In my view, …", "Your view."), ("Firstly, …", "Starts a list."), ("To begin, …", "Starts the piece.")]),
   ("hedge", "Which is hedged?", ("Phones can distract some students.", "Yes."), [("Phones always distract everyone.", "Too strong."), ("Phones destroy all learning.", "Too strong."), ("Everyone knows phones are evil.", "Too strong.")]),
   ("fair", "Why give the other side its best reasons?", ("It shows you're fair, so your view is more convincing.", "Yes."), [("To fill space.", "No."), ("To agree with them.", "You can still disagree."), ("Because teachers like it.", "No.")]),
   ("attack", "Which sentence attacks people instead of ideas?", ("Only lazy people support working from home.", "Yes: avoid it."), [("Working from home saves travel time.", "An argument."), ("Some people find it hard to switch off.", "An argument."), ("Teams may meet less often.", "An argument.")])],
  [("tap-e1", "Tap the phrase that introduces the other side.", "Uniforms save money. [On the other hand], they limit choice.", "The other side."),
   ("tap-e2", "Tap the writer's view.", "Both sides have a point. [In my view, a smaller test each term is fairer.]", "The view, at the end."),
   ("tap-a1", "Tap the claim that is too strong.", "[Everyone knows] online classes are useless.", "*Many people believe…*"),
   ("tap-a2", "Tap the hedging word.", "Longer school days [may] tire younger children.", "*may* softens it."),
   ("tap-d1", "Tap the phrase that should change.", "[According to me], the bus stand should move.", "*In my view*."),
   ("tap-d2", "Tap the personal attack.", "A metro would cut traffic. [Only foolish people disagree.]", "Attack the idea, not the people.")],
  [("sort-e", "For or against school uniforms?", ["for", "against"], [("Uniforms save families money.", 0), ("Uniforms limit self-expression.", 1), ("Uniforms make everyone equal.", 0)], "Two sides."),
   ("sort-a", "Hedged or too strong?", ["hedged", "too strong"], [("It could be argued that…", 0), ("It is a fact that everyone…", 1), ("In many cases…", 0), ("This will always fail.", 1)], "Careful claims."),
   ("sort-d", "Which paragraph?", ["the question", "against", "your view"], [("Should the city ban plastic bags?", 0), ("However, cloth bags cost more for small shops.", 1), ("In my view, a ban with a six-month warning is fairest.", 2)], "The shape of the argument.")],
  [("fix-e1", "Type the hedging word: Phones ___ distract students. (one word, meaning *sometimes can*)", ["can", "may", "might"], "*can* / *may*."),
   X,
   ("fix-a1", "Correct it and type it: *According to me, homework should be shorter.*", ["In my view, homework should be shorter.", "In my opinion, homework should be shorter.", "I believe homework should be shorter.", "I think homework should be shorter."], "*In my view*."),
   ("fix-a2", "Make it hedged and type it: *Online shopping always kills small shops.*", ["Online shopping can hurt small shops.", "Online shopping may hurt small shops.", "Online shopping can harm small shops.", "Online shopping may harm small shops.", "In many cases, online shopping hurts small shops.", "Online shopping can take customers from small shops.", "Online shopping often hurts small shops."], "*can* / *may* / *in many cases*."),
   X,
   ("fix-d2", "Turn the attack into an argument and type it: *Only careless drivers oppose speed cameras.* (start with *Some drivers*)", ["Some drivers believe speed cameras are unfair.", "Some drivers feel speed cameras are unfair.", "Some drivers think speed cameras are unfair.", "Some drivers say speed cameras are unfair.", "Some drivers believe speed cameras are used to collect fines.", "Some drivers oppose speed cameras."], "Describe the view fairly.")],
  [("short-e", 2, "What are the four parts of a balanced argument? [2]", "The question, then the arguments for.\nThe arguments against, then your view at the end."),
   ("short-a", 2, "What is hedging? Give an example. [2]", "Softening a claim so it is careful and fair.\nFor example, phones can distract students, not always."),
   ("short-d", 3, "Why keep your view for the last paragraph? [3]", "The reader sees you have weighed both sides first.\nIt makes the argument fair and easier to trust.\nYour deciding reason then sums up the whole piece.")],
  [(1, "ord-e2", O, ["On the other hand, uniforms limit choice."], "The other side."),
   (4, "ord-d1", O, ["In my view, a mix of both works best."], "Your view.")])

TEXT = {"summaries.p-fix-e1", "short-report.p-fix-e1", "balanced-argument.p-fix-e1"}
for q in SUM + REPORT + ARG:  # one-word answers: capitals and full stops don't matter
    if q["id"] in TEXT:
        for f in q["fields"]: f["format"] = "text"

if __name__ == "__main__":
    build(C, "writing-inform", SUM + REPORT + ARG)

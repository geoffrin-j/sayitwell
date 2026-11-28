"""Say It Well, fifty-sixth batch: Unit 45 Work pack: teaching (classroom language, explaining and questioning,
feedback and report comments, talking to parents, circulars and staff emails). 24 questions per lesson; two of the
six "fix" questions are put-the-words-in-order.
Run: python3 scripts/practice/english-usage/batch56.py"""
import os, sys
os.environ["BANK_COURSE"] = "english-usage"
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, ".."))
sys.path.insert(0, HERE)
from bank import build
from batch1 import C
from batch17 import with_orders, O

X = ("x", "x", "x", "x")

CLASS = with_orders("classroom-language",
  [("open", "Which is correct?", ("Open your books at page 34.", "Yes."), [("Open page number 34.", "*at page 34*."), ("Open the page 34 number.", "No."), ("Page 34 open.", "Not natural.")]),
   ("time", "A good instruction includes:", ("what to do and how long they have", "Yes."), [("only *Start*", "What? How long?"), ("ten steps at once", "One at a time."), ("a threat", "No.")]),
   ("check", "Best way to check instructions?", ("What do you have to do first?", "Yes."), [("Understood?", "Everyone says yes."), ("Clear?", "Checks nothing."), ("Okay?", "Checks nothing.")]),
   ("concept", "A *concept check* is:", ("a question that shows if students really understand", "Yes."), [("a test at the end of the year", "No."), ("a homework check", "No."), ("a fine", "No.")]),
   ("calm", "Best behaviour line?", ("Arjun, eyes on the board, please. Thank you.", "Yes."), [("Keep quiet!", "Shouted, no name."), ("Don't do mischief!", "What not to do."), ("Shut up.", "Never.")]),
   ("correct", "A student says *He go to school.* Best reply?", ("Yes, he goes to school every day.", "Yes: the right version, kindly."), [("Wrong! Sit down.", "Harsh."), ("Ha, ha.", "Never laugh."), ("Everyone, he made a mistake.", "Embarrassing.")])],
  [("tap-e1", "Tap the mistake.", "Open [page number] 34.", "*your books at page 34*."),
   ("tap-e2", "Tap the time limit.", "Work in pairs. [You have five minutes.]", "Time."),
   ("tap-a1", "Tap the check that checks nothing.", "Read the story, then answer. [Understood?]", "*What do you have to do first?*"),
   ("tap-a2", "Tap the phrase to change.", "[Who all have] finished?", "*Who has finished?*"),
   ("tap-d1", "Tap the shouted line.", "[Keep quiet!] We're starting.", "*Voices off for one minute, please.*"),
   ("tap-d2", "Tap the specific praise.", "[You checked every answer.] Well done.", "Specific.")],
  [("sort-e", "Good classroom English or not?", ["good", "not good"], [("Open your books at page 34.", 0), ("Open page number 34.", 1), ("Work in pairs.", 0)], "Natural."),
   ("sort-a", "Instruction, check or praise?", ["instruction", "check", "praise"], [("Work in pairs for five minutes.", 0), ("What do you have to do first?", 1), ("You checked every answer. Well done.", 2)], "Types."),
   ("sort-d", "Good or not?", ["good", "not good"], [("using the student's name, calmly", 0), ("shouting across the room", 1), ("showing the first example", 0), ("Don't do mischief!", 1)], "Habits.")],
  [("fix-e1", "Type the missing word: students working in twos. *___ work*", ["pair"], "*pair work*."),
   X,
   ("fix-a1", "Make it natural and type it: *Who all have finished?* (start *Who has*)", ["Who has finished?"], "Natural."),
   ("fix-a2", "Make it a real check and type it: *Understood?* (start *What do you have*)", ["What do you have to do first?", "What do you have to do?"], "A real check."),
   X,
   ("fix-d2", "Make it calm and type it: *Keep quiet!* (start *Voices off*)", ["Voices off for one minute, please.", "Voices off, please.", "Voices off for one minute."], "Calm.")],
  [("short-e", 2, "How should a teacher give instructions? [2]", "One instruction at a time, short and in order.\nWith a time limit and the first example shown."),
   ("short-a", 2, "Why avoid asking *Understood?* [2]", "Students usually just say yes together.\nIt doesn't show whether they really understand."),
   ("short-d", 3, "How should a teacher manage behaviour calmly? [3]", "Stay calm and use the student's name.\nSay what to do, not what not to do.\nTalk privately about serious behaviour.")],
  [(1, "ord-e2", O, ["Open your books at page 34."], "Natural."),
   (4, "ord-d1", O, ["What do you have to do first?"], "Check.")])

EXPLAIN = with_orders("explaining-topics",
  [("start", "Start explaining a new topic from:", ("what students already know", "Yes."), [("the hardest part", "Later."), ("a definition to copy", "Copying, not learning."), ("the test date", "No.")]),
   ("open", "Which is an open question?", ("Why do you think the leaves are green?", "Yes."), [("Is the leaf green?", "Yes/no."), ("Did you read it?", "Yes/no."), ("Understood?", "Yes/no.")]),
   ("wait", "*Wait time* means:", ("waiting a few seconds before taking an answer", "Yes."), [("waiting for the bell", "No."), ("a break", "No."), ("waiting for the principal", "No.")]),
   ("name", "When should you say a student's name?", ("after the question, so everyone thinks first", "Yes."), [("before the question", "Others stop thinking."), ("never", "Use names."), ("only for the best students", "Ask everyone.")]),
   ("wrong", "A student gives a wrong answer. Best reply?", ("Interesting. Why do you think that?", "Yes."), [("Wrong. Sit down.", "Harsh."), ("No! Anyone else?", "Harsh."), ("Ha, ha.", "Never.")]),
   ("end", "Best final check?", ("In one sentence, tell your partner how a plant makes food.", "Yes."), [("Any doubts?", "Few will say."), ("Okay, done.", "No check."), ("Learn it by heart.", "No understanding.")])],
  [("tap-e1", "Tap the yes/no question.", "[Is it green?] Why is it green?", "Yes/no."),
   ("tap-e2", "Tap the link to what they know.", "[You know we need food to live.] Plants do too.", "Link."),
   ("tap-a1", "Tap the open question.", "Look at the plant. [What would happen if there were no sunlight?]", "Open."),
   ("tap-a2", "Tap the example from their lives.", "[Think of the plant on your windowsill at home.]", "Example."),
   ("tap-d1", "Tap the weak final check.", "That's photosynthesis. [Any doubts?]", "*Tell your partner…*"),
   ("tap-d2", "Tap the kind reply to a wrong answer.", "Ravi: The sun. Teacher: [Nearly. Who can add to Ravi's answer?]", "Building on it.")],
  [("sort-e", "Open or yes/no?", ["open", "yes/no"], [("Why do you think that?", 0), ("Is it green?", 1), ("What would happen if…?", 0)], "Questions."),
   ("sort-a", "Good teaching move or not?", ["good", "not good"], [("waiting five seconds", 0), ("answering your own question at once", 1), ("explaining key words", 0)], "Moves."),
   ("sort-d", "Good or not?", ["good", "not good"], [("an example from students' lives", 0), ("reading the textbook aloud as the lesson", 1), ("asking the quiet students too", 0), ("Learn this by heart.", 1)], "Habits.")],
  [("fix-e1", "Type the missing word: a few seconds of silence after a question. *___ time*", ["wait"], "*wait time*."),
   X,
   ("fix-a1", "Make it open and type it: *Is sunlight important?* (start *What would happen if*)", ["What would happen if there were no sunlight?", "What would happen if there was no sunlight?"], "Open."),
   ("fix-a2", "Reply kindly and type it: *Wrong. Sit down.* (start *Interesting*)", ["Interesting. Why do you think that?", "Interesting, why do you think that?"], "Kind."),
   X,
   ("fix-d2", "Make a real final check and type it: *Any doubts?* (start *Tell your partner*)", ["Tell your partner how a plant makes food.", "Tell your partner in one sentence how a plant makes food.", "Tell your partner what photosynthesis means."], "Real check.")],
  [("short-e", 2, "How should you start explaining a new topic? [2]", "Link it to something students already know.\nThen give one idea at a time in short sentences."),
   ("short-a", 2, "Why use wait time after a question? [2]", "More students have time to think of an answer.\nMore hands go up, not just the quickest ones."),
   ("short-d", 3, "Give three ways to ask better questions in class. [3]", "Ask open questions like Why do you think…?\nWait a few seconds, then say a name.\nBuild on wrong answers kindly.")],
  [(1, "ord-e2", O, ["Why do you think that?"], "Open."),
   (4, "ord-d1", O, ["Tell your partner how a plant makes food."], "Check.")])

FEED = with_orders("feedback-reports",
  [("parts", "Good feedback has:", ("a specific strength and one next step", "Yes."), [("only a mark", "No help."), ("ten corrections", "Too many."), ("a label", "No.")]),
   ("label", "Which describes the work, not the child?", ("Three answers were missing units.", "Yes."), [("You are careless.", "Label."), ("Weak student.", "Label."), ("Lazy.", "Label.")]),
   ("better", "What's wrong with *Can do better*?", ("It doesn't say how.", "Yes."), [("It's too long.", "No."), ("It's too kind.", "No."), ("Nothing.", "Say how.")]),
   ("next", "Which is a good next step?", ("Next time, give an example for each reason.", "Yes."), [("Improve.", "How?"), ("Try harder.", "How?"), ("Be better.", "How?")]),
   ("parents", "Report comments for parents should be:", ("plain, balanced and useful at home", "Yes."), [("full of teaching jargon", "No."), ("only negative", "Balanced."), ("one word", "Not enough.")]),
   ("ward", "Instead of *your ward*, write:", ("the child's name", "Yes."), [("the student", "Use the name."), ("him/her", "The name."), ("your son/daughter only", "The name is best.")])],
  [("tap-e1", "Tap the vague feedback.", "Essay: [Good. Improve.]", "A strength and a next step."),
   ("tap-e2", "Tap the strength.", "[Your opening makes me want to read on.] Next time, add examples.", "Strength."),
   ("tap-a1", "Tap the label.", "Meera is [careless] in maths.", "Say what happened."),
   ("tap-a2", "Tap the next step.", "Good ideas. [Next time, give an example for each reason.]", "Next step."),
   ("tap-d1", "Tap the jargon parents may not know.", "Divya's [formative scores are below the rubric band].", "Plain English."),
   ("tap-d2", "Tap the help at home.", "[You could help by listening to her read each evening.]", "Home.")],
  [("sort-e", "Helpful or not?", ["helpful", "not helpful"], [("Next time, check the units.", 0), ("Careless.", 1), ("Your opening is strong.", 0)], "Feedback."),
   ("sort-a", "Strength, next step or home help?", ["strength", "next step", "home"], [("She reads fluently.", 0), ("Next, she'll write longer answers.", 1), ("Listen to her read each evening.", 2)], "Parts."),
   ("sort-d", "Good or not?", ["good", "not good"], [("one clear next step", 0), ("ten red-ink corrections", 1), ("the child's name", 0), ("your ward", 1)], "Habits.")],
  [("fix-e1", "Type the missing word: one clear action to improve. *the next ___*", ["step"], "*next step*."),
   X,
   ("fix-a1", "Remove the label and type it: *He is careless.* (start *Three answers were wrong because*)", ["Three answers were wrong because the units were missing.", "Three answers were wrong because he forgot the units."], "Facts."),
   ("fix-a2", "Say how and type it: *Can do better.* (start *Next time*)", ["Next time, give an example for each reason.", "Next time, explain your working in each step.", "Next time, check your answers before you hand in."], "How."),
   X,
   ("fix-d2", "Suggest help at home and type it: (start *You could help by*)", ["You could help by listening to her read each evening.", "You could help by listening to him read each evening.", "You could help by asking him a few times-table questions."], "Home help.")],
  [("short-e", 2, "What should good feedback on work include? [2]", "A specific strength in the work.\nOne clear next step, written as an action."),
   ("short-a", 2, "Why avoid labels like *weak* or *careless*? [2]", "Labels stick to children and hurt their confidence.\nThey don't say what to fix or how."),
   ("short-d", 3, "What makes a good report comment for parents? [3]", "Plain English and the child's name, no jargon.\nA strength and a clear next step.\nOne way parents can help at home.")],
  [(1, "ord-e2", O, ["Next time, give an example."], "Next step."),
   (4, "ord-d1", O, ["You could help at home by reading together."], "Home.")])

PARENT = with_orders("talking-to-parents",
  [("start", "Start a meeting about a concern with:", ("something positive and true about the child", "Yes."), [("the problem at once", "Positive first."), ("a label", "No."), ("a complaint about the parents", "No.")]),
   ("facts", "Raise the concern with:", ("specific examples and dates", "Yes."), [("labels like *weak*", "No."), ("rumours from other teachers", "No."), ("comparisons with other children", "No.")]),
   ("home", "Best question for the parent?", ("Have you noticed anything at home?", "Yes."), [("Why don't you check his work?", "Blaming."), ("Are you a good parent?", "Rude."), ("Do you have tuition?", "Not the point.")]),
   ("plan", "A good plan has:", ("who does what, and a date to talk again", "Yes."), [("only *try harder*", "Vague."), ("the teacher doing everything", "Together."), ("no date", "Set one.")]),
   ("others", "A parent asks about another child. You say:", ("I can't talk about other students, but I can tell you what we're doing.", "Yes."), [("Yes, it's Ravi's fault.", "Never name others."), ("Ask his parents.", "Unhelpful."), ("Everyone knows it's him.", "Never.")]),
   ("upset", "A parent blames the school. Best reply?", ("I understand. Let's look at what we can both do from now.", "Yes."), [("That's not true!", "An argument."), ("Change schools, then.", "Never."), ("Other parents don't complain.", "Never compare.")])],
  [("tap-e1", "Tap the positive start.", "[Ravi is a kind boy, and the others like him.] But I'm worried about…", "Positive."),
   ("tap-e2", "Tap the label.", "Your ward is [very weak] in maths.", "Say what he finds difficult."),
   ("tap-a1", "Tap the fact.", "[He's handed in four of ten homework tasks.] Have you noticed anything?", "Fact."),
   ("tap-a2", "Tap the blaming line.", "[You must control him at home.] He disturbs the class.", "*What do you think would help at home?*"),
   ("tap-d1", "Tap the date to talk again.", "I'll give him a diary. [Shall we talk again in two weeks?]", "Date."),
   ("tap-d2", "Tap the line that protects other children.", "[I can't talk about other students], but I can tell you what we're doing.", "Privacy.")],
  [("sort-e", "Good or not?", ["good", "not good"], [("Have you noticed anything at home?", 0), ("Your ward is very weak.", 1), ("Shall we talk again in two weeks?", 0)], "Partners."),
   ("sort-a", "Which step?", ["start", "concern", "plan"], [("Ravi is a kind boy.", 0), ("He's handed in four of ten tasks.", 1), ("I'll give him a diary to sign.", 2)], "Steps."),
   ("sort-d", "Good or not?", ["good", "not good"], [("listening to the parent", 0), ("naming other children", 1), ("involving the principal for safety concerns", 0), ("Tuition is compulsory.", 1)], "Habits.")],
  [("fix-e1", "Type the missing word: how a student is improving. *his ___ in maths*", ["progress"], "*progress*."),
   X,
   ("fix-a1", "Make it a fact and type it: *He is always disturbing.* (start *He sometimes talks*)", ["He sometimes talks while others are working.", "He sometimes talks while others are speaking."], "Fact."),
   ("fix-a2", "Make it a partnership and type it: *You must control him at home.* (start *What do you think*)", ["What do you think would help at home?", "What do you think would help him at home?"], "Partners."),
   X,
   ("fix-d2", "Stay calm and type it: (a parent blames the school; start *I understand*)", ["I understand. Let's look at what we can both do from now.", "I understand. Let's look at what we can both do."], "Calm.")],
  [("short-e", 2, "How should a teacher start a meeting about a concern? [2]", "With something positive and true about the child.\nThen the concern, calmly, with facts."),
   ("short-a", 2, "Why ask *Have you noticed anything at home?* [2]", "Parents may know a reason the teacher doesn't.\nIt makes the parent a partner, not someone to blame."),
   ("short-d", 3, "What should a plan agreed with a parent include? [3]", "What the teacher will do in school.\nWhat the parent will do at home.\nA date to talk again and check progress.")],
  [(1, "ord-e2", O, ["Have you noticed anything at home?"], "Question."),
   (4, "ord-d1", O, ["Shall we talk again in two weeks?"], "Date.")])

SCHOOL = with_orders("school-messages",
  [("first", "Best first line for a trip circular?", ("We're taking Class 6 on a trip to the Science Museum.", "Yes."), [("All the parents are hereby informed…", "Old-fashioned."), ("Kindly co-operate.", "With what?"), ("Respected parents…", "Start with the news.")]),
   ("include", "A trip circular must include:", ("the date, what to bring, the cost and the deadline", "Yes."), [("only the date", "Not enough."), ("the museum's history", "Not needed."), ("the teacher's phone bill", "No.")]),
   ("consent", "A *consent form* is:", ("a form a parent signs to say yes", "Yes."), [("a fee receipt", "No."), ("a report card", "No."), ("an attendance list", "No.")]),
   ("group", "In a class parents' group, you should:", ("send one clear message and answer private questions privately", "Yes."), [("send five messages for one point", "One."), ("discuss one child in the group", "Private."), ("reply at midnight", "School hours.")]),
   ("cover", "An email asking for cover should include:", ("the request, the reason and what you've already prepared", "Yes."), [("only *I won't come*", "Ask."), ("*Respected Madam, do the needful*", "Old-fashioned."), ("nothing: just don't come", "No.")]),
   ("ward", "Modern English for *your ward*:", ("your child", "Yes."), [("your guard", "No."), ("your student", "Not quite."), ("your hospital", "No.")])],
  [("tap-e1", "Tap the old-fashioned phrase.", "[All the parents are hereby informed] that the school will close early.", "Start with the news."),
   ("tap-e2", "Tap the deadline.", "Please return the consent form [by Monday 30 November].", "Deadline."),
   ("tap-a1", "Tap the vague request.", "The trip is on Friday. [Kindly co-operate.]", "Say exactly what to do."),
   ("tap-a2", "Tap what the cost covers.", "The cost is ₹250, [which covers the bus and the tickets].", "Covers."),
   ("tap-d1", "Tap the greeting to change.", "[Respected Madam,] could someone cover my lesson?", "*Dear Ms Mathew,*"),
   ("tap-d2", "Tap what you've prepared.", "I have an appointment. [I've left the lesson plan on my desk.]", "Prepared.")],
  [("sort-e", "Modern or old-fashioned?", ["modern", "old-fashioned"], [("We're taking Class 6 on a trip.", 0), ("All are hereby informed.", 1), ("your child", 0)], "Wording."),
   ("sort-a", "Which part of a circular?", ["what", "bring", "deadline"], [("a trip to the Science Museum", 0), ("a packed lunch and water", 1), ("by Monday 30 November", 2)], "Parts."),
   ("sort-d", "Good or not?", ["good", "not good"], [("one clear group message", 0), ("five messages for one point", 1), ("handover notes for a substitute", 0), ("a circular with no deadline", 1)], "Habits.")],
  [("fix-e1", "Type the word: a notice sent to all parents.", ["circular"], "*circular*."),
   X,
   ("fix-a1", "Make it modern and type it: *Please send your ward with lunch.* (start *Please send your child*)", ["Please send your child with lunch.", "Please send your child with a packed lunch."], "Modern."),
   ("fix-a2", "Start with the news and type it: *All parents are hereby informed about the trip.* (start *We're taking*)", ["We're taking Class 6 on a trip to the Science Museum.", "We're taking Class 6 on a trip."], "News first."),
   X,
   ("fix-d2", "Ask for cover clearly and type it: (start *Could someone cover my*)", ["Could someone cover my Class 8 lesson on Thursday at 11?", "Could someone cover my lesson on Thursday?", "Could someone cover my Class 8 English lesson on Thursday?"], "Clear.")],
  [("short-e", 2, "What must a trip circular tell parents? [2]", "What, when, where, and what to bring.\nThe cost, the consent form and the deadline."),
   ("short-a", 2, "Why write circulars in plain, modern English? [2]", "Many parents read quickly on a phone.\nSome read English as a second or third language."),
   ("short-d", 3, "What should an email asking the principal for cover include? [3]", "A clear request with the class, day and time.\nThe reason you need cover, briefly.\nWhat you've prepared, like the lesson plan.")],
  [(1, "ord-e2", O, ["Please return the consent form by Monday."], "Deadline."),
   (4, "ord-d1", O, ["We're taking Class 6 on a trip."], "News.")])

TEXT = {"classroom-language.p-fix-e1", "explaining-topics.p-fix-e1", "feedback-reports.p-fix-e1",
        "talking-to-parents.p-fix-e1", "school-messages.p-fix-e1"}
ALL = CLASS + EXPLAIN + FEED + PARENT + SCHOOL
for q in ALL:  # short answers without full stops: capitals and punctuation don't matter
    if q["id"] in TEXT:
        for f in q["fields"]: f["format"] = "text"

if __name__ == "__main__":
    build(C, "formal-teaching", CLASS + EXPLAIN + FEED)
    build(C, "formal-teaching-2", PARENT + SCHOOL)

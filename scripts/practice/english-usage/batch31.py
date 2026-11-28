"""Say It Well, thirty-first batch (Unit 20, Giving a talk): 20.2 Opening and moving through (opening a talk,
signposting, talking about slides). 24 questions per lesson; two of the six "fix" questions are put-the-words-in-order.
Run: python3 scripts/practice/english-usage/batch31.py"""
import os, sys
os.environ["BANK_COURSE"] = "english-usage"
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, ".."))
sys.path.insert(0, HERE)
from bank import build
from batch1 import C
from batch17 import with_orders, O

X = ("x", "x", "x", "x")

OPEN = with_orders("talk-opening",
  [("jobs", "What should the first 30 seconds of a talk do?", ("greet, give your name and topic, say why it matters, give the plan", "Yes."), [("apologise and explain your nerves", "Don't apologise."), ("give every detail", "Save details for the points."), ("thank everyone by name", "Too long.")]),
   ("greet", "Best greeting for a class seminar?", ("Good morning, everyone.", "Yes."), [("Hey guys, what's up?", "Too casual."), ("Respected and esteemed most honourable audience…", "Too long."), ("Listen, all.", "Abrupt.")]),
   ("formal", "A college function with a chief guest on stage. Best greeting?", ("Respected Principal, teachers and dear friends, good morning.", "Yes: one formal line."), [("Hi everyone!", "Too casual for this."), ("A long list of every guest with esteemed and respected", "Wastes your opening."), ("Good night, everyone.", "Wrong time phrase.")]),
   ("hook", "Which is a hook?", ("How many of you skipped breakfast today?", "Yes: a question."), [("My topic is breakfast.", "Flat."), ("I am going to explain about breakfast.", "Flat, and *explain about* is wrong."), ("Breakfast. Thank you.", "No.")]),
   ("questions", "How do you tell people when you'll take questions?", ("I'll take questions at the end.", "Yes."), [("Don't ask me anything.", "Rude."), ("Questions are not allowed.", "Rude."), ("Ask in between always.", "Not natural.")]),
   ("why", "Which line says why the topic matters?", ("This matters because most of us travel on this road every day.", "Yes."), [("Good morning, everyone.", "The greeting."), ("I'll cover three things.", "The plan."), ("I'm Anu.", "The name.")])],
  [("tap-e1", "Tap the topic line.", "Good morning, everyone. I'm Anu. [Today I'd like to talk about sleep.]", "The topic."),
   ("tap-e2", "Tap the plan.", "Today's topic is saving money. [I'll cover three things: budgets, savings and loans.]", "The plan."),
   ("tap-a1", "Tap the translation habit.", "Good morning, everyone. [Myself Divya], from 2nd year.", "*I'm Divya*."),
   ("tap-a2", "Tap the hook.", "[Last month, my phone bill was ₹2,000.] Good morning. I'm Ravi.", "A short story as a hook."),
   ("tap-d1", "Tap the mistake.", "I am going to explain [about] the new rules.", "*explain the new rules*."),
   ("tap-d2", "Tap the line that weakens the opening.", "Hello, everyone. [I'm not a good speaker, so please bear with me.] Today's topic is water.", "Don't apologise.")],
  [("sort-e", "Which job?", ["greet", "name", "topic"], [("Good afternoon, everyone.", 0), ("I'm Sneha.", 1), ("Today I'd like to talk about fees.", 2)], "Opening jobs."),
   ("sort-a", "Which kind of hook?", ["question", "fact", "story"], [("How many of you cycle?", 0), ("I counted 43 plastic items in our bin in one day.", 1), ("Last week, my bus broke down on the bridge.", 2)], "Three hooks."),
   ("sort-d", "Good opening line or one to avoid?", ["good", "avoid"], [("I'm Arun, from the sales team.", 0), ("Myself Arun.", 1), ("Sorry, my English is bad.", 1), ("I'll take questions at the end.", 0)], "Confident openings.")],
  [("fix-e1", "Correct it and type it: *Myself Kiran.*", ["I'm Kiran.", "I am Kiran.", "My name is Kiran."], "*I'm Kiran.*"),
   X,
   ("fix-a1", "Make the topic line livelier and type it: *My topic is plastic.* (start with *Today I'd like to talk about*)", ["Today I'd like to talk about plastic waste.", "Today I'd like to talk about how we can use less plastic.", "Today I'd like to talk about how families can cut plastic waste.", "Today I'd like to talk about plastic.", "Today I'd like to talk about plastic waste at home."], "A fuller topic line."),
   ("fix-a2", "Complete and type it: *I'll take questions at the ___.*", ["I'll take questions at the end."], "*at the end*."),
   X,
   ("fix-d2", "Correct it and type it: *I am going to explain about our new app.*", ["I am going to explain our new app.", "I'm going to explain our new app.", "I'm going to talk about our new app.", "I am going to talk about our new app."], "*explain* (no *about*).")],
  [("short-e", 2, "What five things should the opening of a talk do? [2]", "Greet the audience and give your name.\nGive the topic, why it matters and the plan."),
   ("short-a", 2, "Name two kinds of hook and give an example of one. [2]", "A question, a surprising fact or a short story.\nFor example: How many of you skipped breakfast today?"),
   ("short-d", 3, "Why shouldn't you apologise for your English at the start? [3]", "It draws attention to what you fear.\nIt makes the audience doubt you before you begin.\nMost listeners won't notice small mistakes, so just start.")],
  [(1, "ord-e2", O, ["Today I'd like to talk about road safety."], "The topic."),
   (4, "ord-d1", O, ["I'll cover three things in the next five minutes."], "The plan.")])

SIGN = with_orders("signposting",
  [("why", "Why do talks need more signposts than writing?", ("Listeners have no headings or paragraphs to see.", "Yes."), [("Talks are longer.", "No."), ("Signposts fill time.", "No."), ("Writing has no structure.", "No.")]),
   ("start", "Which signpost starts the first point?", ("Let's start with…", "Yes."), [("To sum up, …", "Finishing."), ("As I mentioned earlier, …", "Going back."), ("On the other hand, …", "Contrast.")]),
   ("example", "Which signpost introduces an example?", ("Let me give you an example.", "Yes."), [("That brings me to…", "Moving on."), ("In short, …", "Finishing."), ("Turning to…", "Moving on.")]),
   ("contrast", "Which signpost shows the other side?", ("On the other hand, …", "Yes."), [("In addition, …", "Adds."), ("First, …", "Starts."), ("For instance, …", "An example.")]),
   ("count", "Why say *My second point is…*?", ("It helps listeners keep count.", "Yes."), [("It sounds formal.", "Not the reason."), ("It fills time.", "No."), ("It's required.", "No.")]),
   ("andthen", "A speaker says *and then… and then… and then…* What's better?", ("Vary the signposts: Next, That brings me to, Finally.", "Yes."), [("Say and then more loudly.", "No."), ("Say nothing between points.", "Listeners get lost."), ("Use only So.", "Vary them.")])],
  [("tap-e1", "Tap the signpost that moves on.", "That's the cost. [Moving on to] the timing.", "Moving on."),
   ("tap-e2", "Tap the finishing signpost.", "[To sum up], start early and check twice.", "Finishing."),
   ("tap-a1", "Tap the signpost that goes back.", "[As I mentioned earlier], parking is the main problem.", "Going back."),
   ("tap-a2", "Tap the example signpost.", "Small habits help. [For instance], switching off the geyser.", "An example."),
   ("tap-d1", "Tap the signpost that counts points.", "[My last point is] safety.", "Counting."),
   ("tap-d2", "Tap the wrong signpost (the speaker is just starting).", "Good morning. [To sum up], let's look at the first idea.", "*Let's start with…*")],
  [("sort-e", "What does it do?", ["starts", "moves on", "finishes"], [("First, …", 0), ("Next, …", 1), ("In short, …", 2)], "Signposts."),
   ("sort-a", "What does it do?", ["example", "going back", "contrast"], [("For instance, …", 0), ("Let's go back to…", 1), ("However, …", 2), ("As I mentioned earlier, …", 1)], "More signposts."),
   ("sort-d", "Where in the talk?", ["beginning", "middle", "end"], [("Let's start with the problem.", 0), ("That brings me to my second point.", 1), ("So, to sum up, …", 2), ("Turning to costs, …", 1)], "Signposts follow the shape.")],
  [("fix-e1", "Type the missing word: *Let's ___ with the problem.*", ["start", "begin"], "*Let's start with…*"),
   X,
   ("fix-a1", "Complete and type it: *As I ___ earlier, the hall is small.*", ["As I mentioned earlier, the hall is small.", "As I said earlier, the hall is small."], "*As I mentioned earlier*."),
   ("fix-a2", "Complete and type it: *Let me ___ you an example.*", ["Let me give you an example."], "*give you an example*."),
   X,
   ("fix-d2", "Replace *and then* with a better signpost and type it: *And then, my third point is safety.*", ["My last point is safety.", "Finally, my third point is safety.", "That brings me to my third point: safety.", "My third point is safety.", "Finally, safety.", "That brings me to my last point: safety."], "Count or move on clearly.")],
  [("short-e", 2, "What is a signpost in a talk? Give an example. [2]", "Words that tell listeners where they are in the talk.\nFor example: That brings me to my second point."),
   ("short-a", 2, "Why pause after a signpost? [2]", "The pause tells listeners something new is coming.\nIt also gives you a moment to breathe."),
   ("short-d", 3, "Give three signposts for three different jobs. [3]", "Let's start with begins the first point.\nFor instance introduces an example.\nTo sum up tells listeners you are finishing.")],
  [(1, "ord-e2", O, ["That brings me to my second point."], "Moving on."),
   (4, "ord-d1", O, ["Let me give you an example from last year."], "An example.")])

SLIDE = with_orders("talking-slides",
  [("read", "Why not read a slide aloud?", ("The audience reads faster than you speak and stops listening.", "Yes."), [("Slides are secret.", "No."), ("It's too quiet.", "No."), ("It takes too little time.", "No.")]),
   ("steps", "What are the three steps for each slide?", ("introduce it, point to what matters, say what it means", "Yes."), [("read it, read it again, skip it", "No."), ("apologise, read, move on", "No."), ("show it silently", "Talk about it.")]),
   ("intro", "Which line introduces a slide?", ("Here we have last year's results.", "Yes."), [("What this tells us is…", "Meaning."), ("At the bottom…", "Pointing."), ("To sum up…", "Finishing.")]),
   ("where", "The chart is in the top left corner. What do you say?", ("In the top left corner, you can see…", "Yes."), [("In the down left, …", "Not natural."), ("At the left top side, …", "Not natural."), ("Over there somewhere…", "Be precise.")]),
   ("asyou", "How often should you say *As you can see*?", ("once or twice in the talk", "Yes."), [("on every slide", "Too often."), ("in every sentence", "Far too often."), ("never", "It's fine sometimes.")]),
   ("face", "Where should you face while explaining a slide?", ("the audience, after a quick glance at the screen", "Yes."), [("the screen", "Your back is to them."), ("the floor", "No."), ("your laptop only", "Look up.")])],
  [("tap-e1", "Tap the introduction.", "[This slide shows our monthly costs.] Rent is the biggest.", "Introducing."),
   ("tap-e2", "Tap the pointing phrase.", "[On the right], you can see the three problems.", "Pointing."),
   ("tap-a1", "Tap the meaning line.", "Sales fell in June. [What this tells us is that the monsoon hurts our shop.]", "Meaning."),
   ("tap-a2", "Tap the phrase that draws attention.", "[I'd like to draw your attention to] the red bar.", "Drawing attention."),
   ("tap-d1", "Tap the line that just reads the slide.", "Let's look at the results. [Class A 72, Class B 65, Class C 80.] So Class C did best.", "Just reading."),
   ("tap-d2", "Tap the wrong position phrase.", "[In the down side], you can see the source.", "*At the bottom*.")],
  [("sort-e", "Which step?", ["introduce", "point"], [("Let's look at the map.", 0), ("On the left, …", 1), ("At the top, …", 1)], "Steps for a slide."),
   ("sort-a", "Which step?", ["introduce", "point", "meaning"], [("Here we have the survey results.", 0), ("Notice the second row.", 1), ("In other words, most people agree.", 2), ("This slide shows our team.", 0)], "Introduce, point, meaning."),
   ("sort-d", "Good habit or bad?", ["good", "bad"], [("glance, then face the audience", 0), ("read every number aloud", 1), ("say what the chart means", 0), ("say As you can see on every slide", 1)], "Talking about slides.")],
  [("fix-e1", "Type the position phrase for the lowest part of a slide: *at the ___*", ["bottom"], "*at the bottom*."),
   X,
   ("fix-a1", "Complete and type it: *This slide ___ how we spend our budget.*", ["This slide shows how we spend our budget."], "*This slide shows…*"),
   ("fix-a2", "Complete and type it: *I'd like to ___ your attention to the last column.*", ["I'd like to draw your attention to the last column."], "*draw your attention to*."),
   X,
   ("fix-d2", "Say what it means and type it (start with *What this tells us is*): sales are highest in December.", ["What this tells us is that December is our busiest month.", "What this tells us is that sales are highest in December.", "What this tells us is that December is our best month.", "What this tells us is that we sell most in December."], "The meaning.")],
  [("short-e", 2, "What are the three steps for talking about a slide? [2]", "Introduce it and point to the part that matters.\nThen say what it means."),
   ("short-a", 2, "Give four phrases for saying where something is on a slide. [2]", "On the left and on the right.\nAt the top and at the bottom."),
   ("short-d", 3, "A speaker reads every number on a slide aloud. What should they do instead? [3]", "Introduce the slide in one sentence.\nPoint only to the number that matters most.\nSay what it means with What this tells us is.")],
  [(1, "ord-e2", O, ["On the left, you can see the chart."], "Pointing."),
   (4, "ord-d1", O, ["What this tells us is that buses matter most."], "The meaning.")])

TEXT = {"signposting.p-fix-e1", "talking-slides.p-fix-e1"}
for q in OPEN + SIGN + SLIDE:  # one-word answers: capitals and full stops don't matter
    if q["id"] in TEXT:
        for f in q["fields"]: f["format"] = "text"

if __name__ == "__main__":
    build(C, "talk-moving", OPEN + SIGN + SLIDE)

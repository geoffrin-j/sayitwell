"""Say It Well, thirty-fifth batch (Unit 20, Giving a talk): 20.7 Group discussions (starting and getting a
turn; agreeing and disagreeing; bringing others in and summing up). 24 questions per lesson; two of the six "fix"
questions are put-the-words-in-order. Run: python3 scripts/practice/english-usage/batch35.py"""
import os, sys
os.environ["BANK_COURSE"] = "english-usage"
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, ".."))
sys.path.insert(0, HERE)
from bank import build
from batch1 import C
from batch17 import with_orders, O

X = ("x", "x", "x", "x")

BASICS = with_orders("gd-basics",
  [("what", "What is a GD in a job selection?", ("a group discussion on a topic, watched by a panel", "Yes."), [("a written exam", "No."), ("a one-to-one interview", "No."), ("a debate with a winner", "Not a debate.")]),
   ("most", "Does the person who talks most usually do best?", ("No: clear points, listening and respect matter more.", "Yes."), [("Yes, always.", "Quality, not quantity."), ("Yes, if they're loud.", "No."), ("Only if they start.", "No.")]),
   ("start", "When should you start the discussion?", ("only if you have something clear to say", "Yes."), [("always, to impress", "Only if you're ready."), ("never", "You can, if ready."), ("after everyone else", "Not necessarily.")]),
   ("length", "How long should one turn usually be?", ("about 20–40 seconds", "Yes."), [("five minutes", "Far too long."), ("two words", "Too short."), ("until the panel stops you", "Too long.")]),
   ("both", "You and another person start talking at once. What do you say?", ("Please, go ahead.", "Yes: then take the next turn."), [("Keep talking louder.", "Rude."), ("Me first!", "Rude."), ("Say nothing for the rest of the GD.", "Take the next turn.")]),
   ("lose", "Which loses marks?", ("repeating someone's point as if it were new", "Yes."), [("building on someone's point", "Gains marks."), ("giving an example", "Gains marks."), ("summing up fairly", "Gains marks.")])],
  [("tap-e1", "Tap the turn phrase.", "[Can I add something here?] I think cost matters.", "Getting a turn."),
   ("tap-e2", "Tap the reason.", "Fares should be lower, [because more people would use the metro].", "The reason."),
   ("tap-a1", "Tap the example.", "Cycling lanes help. [For example, Pune added lanes and more people cycle now.]", "The example."),
   ("tap-a2", "Tap the phrase that responds to someone.", "[Building on what Arjun said], space at home matters.", "Responding."),
   ("tap-d1", "Tap the rude way to get a turn.", "[Stop talking, it's my turn.] I think buses are better.", "*If I could come in here…*"),
   ("tap-d2", "Tap the personal attack.", "[That's a silly idea from a silly person.] I think the cost is too high.", "Attack ideas, not people.")],
  [("sort-e", "Gains or loses marks?", ["gains", "loses"], [("a clear point with a reason", 0), ("shouting", 1), ("listening and responding", 0)], "GD marks."),
   ("sort-a", "Which part of a contribution?", ["point", "reason", "example"], [("I think fees should be lower", 0), ("because many families struggle", 1), ("my neighbour's son dropped out last year", 2)], "Point, reason, example."),
   ("sort-d", "Polite turn phrase or not?", ["polite", "not polite"], [("If I could come in here…", 0), ("Let me talk now.", 1), ("Sorry to interrupt, but…", 0), ("Be quiet for a minute.", 1)], "Getting a turn.")],
  [("fix-e1", "Type the two-letter short form for *group discussion*.", ["GD", "gd"], "GD."),
   X,
   ("fix-a1", "Complete and type it: *If I could come ___ here, I'd like to add something.*", ["If I could come in here, I'd like to add something."], "*come in*."),
   ("fix-a2", "Add a reason and type it: *Fares should be lower.* (more people would use buses)", ["Fares should be lower, because more people would use buses.", "Fares should be lower because more people would use buses.", "Fares should be lower, so more people would use buses."], "Point + reason."),
   X,
   ("fix-d2", "Start a GD on *Online classes* and type it (start with *Shall I start?*).", ["Shall I start? I think the key question is whether online classes work for everyone.", "Shall I start? I think the key question is whether online classes are as good as real ones.", "Shall I start? Maybe we could begin by asking what we mean by online classes.", "Shall I start? I think the key question is who online classes help."], "Frame the topic.")],
  [("short-e", 2, "What does a GD panel look for? [2]", "Clear points with reasons and examples.\nListening, responding to others, and respect."),
   ("short-a", 2, "How should you make a point in a GD? [2]", "Give the point, a reason and an example.\nKeep it to about twenty to forty seconds."),
   ("short-d", 3, "Name three things that lose marks in a GD. [3]", "Shouting over others or talking non-stop.\nRepeating someone else's point as if it's new.\nAttacking a person instead of an idea.")],
  [(1, "ord-e2", O, ["Can I add something here?"], "Getting a turn."),
   (4, "ord-d1", O, ["Building on what Priya said, cost matters too."], "Responding.")])

AGREE = with_orders("gd-agree",
  [("agreeadd", "Why is just *I agree* weak?", ("It adds nothing new.", "Yes."), [("It's rude.", "No."), ("It's too long.", "No."), ("It's American.", "No.")]),
   ("partly", "Which phrase shows partial agreement?", ("That's true up to a point.", "Yes."), [("I totally agree.", "Full agreement."), ("That's nonsense.", "Rude disagreement."), ("Exactly.", "Agreement.")]),
   ("reason", "What must a polite disagreement include?", ("a reason", "Yes."), [("a raised voice", "No."), ("the person's mistakes", "Disagree with the idea."), ("nothing more than No", "Give a reason.")]),
   ("explain", "A point isn't clear to you. What do you say?", ("Could you give an example?", "Yes."), [("What are you saying, man?", "Too rude."), ("That makes no sense.", "Rude."), ("Nothing.", "Ask.")]),
   ("change", "What does *That's a fair point; I hadn't thought of that* show?", ("that you're listening and thinking", "Yes."), [("that you've lost", "It's not losing."), ("that you're weak", "No."), ("that you're bored", "No.")]),
   ("rude", "Which should you never say in a GD?", ("What rubbish.", "Yes: rude."), [("I see what you mean, but…", "Polite."), ("I'm not sure I agree, because…", "Polite."), ("That's a fair point.", "Polite.")])],
  [("tap-e1", "Tap the agreeing phrase.", "[I agree with Divya], and I'd add that it builds confidence.", "Agreeing."),
   ("tap-e2", "Tap the adding phrase.", "I agree with Divya, [and I'd add that] it builds confidence.", "Adding."),
   ("tap-a1", "Tap the partial agreement.", "[I see what you mean], but not every job is safe.", "Partly agreeing."),
   ("tap-a2", "Tap the request to explain.", "That's interesting. [Could you give an example?]", "Asking."),
   ("tap-d1", "Tap the rude disagreement.", "Kiran: Studies come first. Arjun: [You are completely wrong.]", "*I see it a bit differently.*"),
   ("tap-d2", "Tap the disagreement with no reason.", "[I'm not sure I agree.] Anyway, let's move on.", "Add *because…*")],
  [("sort-e", "Polite or rude?", ["polite", "rude"], [("I see it a bit differently.", 0), ("That's nonsense.", 1), ("I take your point, but…", 0)], "Polite disagreement."),
   ("sort-a", "Agree, partly agree or disagree?", ["agree", "partly agree", "disagree"], [("Yes, and building on that…", 0), ("I agree with the first part, but not the second.", 1), ("I'm not sure I agree, because…", 2)], "Responding."),
   ("sort-d", "Strong or weak response?", ["strong", "weak"], [("I agree, and another example is…", 0), ("I agree.", 1), ("I'm not sure, because the bus is often late.", 0), ("No.", 1)], "Add something.")],
  [("fix-e1", "Complete and type it: *That's true up to a ___.*", ["That's true up to a point."], "*up to a point*."),
   X,
   ("fix-a1", "Make it polite and type it: *That's nonsense.* (start with *I see it*)", ["I see it a bit differently.", "I see it differently.", "I see it a little differently."], "*I see it a bit differently.*"),
   ("fix-a2", "Agree and add, and type it: Priya said buses are cheap; add that they're safer at night (start with *I agree with Priya, and*).", ["I agree with Priya, and I'd add that they're safer at night.", "I agree with Priya, and I'd add that buses are safer at night.", "I agree with Priya, and they're also safer at night.", "I agree with Priya, and I would add that buses are safer at night."], "Agree and add."),
   X,
   ("fix-d2", "Change your mind gracefully and type it (start with *That's a fair point*).", ["That's a fair point. I hadn't thought of that.", "That's a fair point; I hadn't thought of that.", "That's a fair point, I hadn't thought of that."], "Shows listening.")],
  [("short-e", 2, "How do you agree in a way that helps the discussion? [2]", "Agree, then add something new.\nFor example: I agree with Priya, and I'd add that…"),
   ("short-a", 2, "How do you disagree politely? Give a phrase. [2]", "Disagree with the idea, not the person, and give a reason.\nFor example: I'm not sure I agree, because…"),
   ("short-d", 3, "Why is changing your mind in a GD not a weakness? [3]", "It shows you are listening to others.\nIt shows you think about ideas, not just defend yours.\nPanels value that more than stubbornness.")],
  [(1, "ord-e2", O, ["I see what you mean, but it depends."], "Partly agreeing."),
   (4, "ord-d1", O, ["I'm not sure I agree, because costs are high."], "Polite disagreement.")])

SUMUP = with_orders("gd-summing",
  [("lead", "What does leading a GD mean?", ("helping the group: bringing people in, keeping on track, summing up", "Yes."), [("talking the most", "No."), ("deciding for everyone", "No."), ("speaking first and last only", "Not just that.")]),
   ("quiet", "Best way to bring in a quiet member?", ("Use their name and ask what they think.", "Yes."), [("Point at them.", "Not friendly."), ("Say Someone else talk.", "Use names."), ("Ignore them.", "Bring them in.")]),
   ("dominator", "Vivek has talked for three minutes. What do you say?", ("That's a good point, Vivek. Maybe we could hear from others too.", "Yes."), [("Vivek, shut up.", "Rude."), ("Talk over him.", "Rude."), ("Leave the room.", "No.")]),
   ("stuck", "The group keeps repeating the same point. How do you move on?", ("We seem to agree on cost. What about time?", "Yes."), [("Repeat it again.", "No."), ("Change to a new topic entirely.", "Stay on the question."), ("Stay silent.", "Move it forward.")]),
   ("fair", "Which summary is fair?", ("Most felt…, some felt… while others…, and we agreed that…", "Yes."), [("I said… and I was right.", "Not fair."), ("Everyone agreed with me.", "Probably not true."), ("Nobody said anything useful.", "Not fair.")]),
   ("new", "Should a summary add new points?", ("No: it reports the discussion.", "Yes."), [("Yes, your best ones.", "No new points."), ("Yes, to win.", "It's not a contest."), ("Only numbers.", "No new points.")])],
  [("tap-e1", "Tap the phrase that brings someone in.", "[Sana, what do you think?] We haven't heard from you.", "Bringing in."),
   ("tap-e2", "Tap the summary signal.", "[So, to sum up the discussion], most of us felt…", "Summing up."),
   ("tap-a1", "Tap the phrase that brings the group back.", "Interesting, [but coming back to the question of fees], …", "On track."),
   ("tap-a2", "Tap the phrase that moves it forward.", "[We seem to agree on cost. What about time?]", "Moving forward."),
   ("tap-d1", "Tap the new point that doesn't belong in a summary.", "To sum up: some felt fees are fair, others didn't. [Also, I think uniforms should go.]", "No new points."),
   ("tap-d2", "Tap the unfair summary line.", "To sum up, [everyone agreed with my view], though Kiran disagreed.", "Report fairly.")],
  [("sort-e", "Which job?", ["bring in", "sum up"], [("Arjun, what do you think?", 0), ("So, to sum up…", 1), ("We haven't heard from Neha.", 0)], "Leading."),
   ("sort-a", "Which job?", ["bring in", "back on track", "move forward"], [("Divya, any thoughts?", 0), ("Coming back to the question…", 1), ("We agree on cost; what about time?", 2)], "Leading."),
   ("sort-d", "Fair summary or not?", ["fair", "not fair"], [("Most of us felt…", 0), ("I was right, as usual.", 1), ("Some felt…, while others…", 0), ("Nobody made sense except me.", 1)], "Fair summaries.")],
  [("fix-e1", "Complete and type it: *Coming ___ to the question of fees…*", ["Coming back to the question of fees...", "Coming back to the question of fees."], "*Coming back to…*"),
   X,
   ("fix-a1", "Handle a dominator politely and type it: Vivek has talked a lot (start with *That's a good point, Vivek*).", ["That's a good point, Vivek. Maybe we could hear from others too.", "That's a good point, Vivek. Maybe we could hear what others think too.", "That's a good point, Vivek. Could we hear from others too?", "That's a good point, Vivek. Let's hear from others too."], "Polite and fair."),
   ("fix-a2", "Move the discussion forward and type it: the group agrees on cost (start with *We seem to agree on cost*).", ["We seem to agree on cost. What about time?", "We seem to agree on cost. What about safety?", "We seem to agree on cost. What about the time?", "We seem to agree on cost. Shall we look at time?"], "Move forward."),
   X,
   ("fix-d2", "Write a fair summary line and type it: most felt the fee is fair, some felt it's too high (start with *Most of us felt*).", ["Most of us felt the fee is fair, while some felt it's too high.", "Most of us felt the fee is fair, but some felt it's too high.", "Most of us felt that the fee is fair, while some felt it was too high.", "Most of us felt the fee was fair, while some felt it was too high.", "Most of us felt that the fee is fair, but some felt it is too high."], "Most… some…")],
  [("short-e", 2, "What does leading a group discussion mean? [2]", "Helping the group, not talking the most.\nBringing people in, keeping on track and summing up."),
   ("short-a", 2, "How do you handle someone who talks too much? [2]", "Thank them for the point, using their name.\nThen suggest hearing from others too."),
   ("short-d", 3, "What makes a fair summary of a group discussion? [3]", "It reports what most people and some people felt.\nIt says what the group agreed.\nIt adds no new points of your own.")],
  [(1, "ord-e2", O, ["We haven't heard from you, Sana."], "Bringing in."),
   (4, "ord-d1", O, ["So, to sum up the discussion, most of us agreed."], "Summing up.")])

TEXT = {"gd-basics.p-fix-e1"}
for q in BASICS + AGREE + SUMUP:  # one-word answers: capitals and full stops don't matter
    if q["id"] in TEXT:
        for f in q["fields"]: f["format"] = "text"

if __name__ == "__main__":
    build(C, "group-discussion", BASICS + AGREE + SUMUP)

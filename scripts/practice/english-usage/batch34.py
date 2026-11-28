"""Say It Well, thirty-fourth batch (Unit 20, Giving a talk): 20.5 Voice and delivery (pace and pauses,
confidence) and 20.6 Formal occasions and your seminar (welcome and thanks, build your seminar). 24 questions per
lesson; two of the six "fix" questions are put-the-words-in-order. Run: python3 scripts/practice/english-usage/batch34.py"""
import os, sys
os.environ["BANK_COURSE"] = "english-usage"
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, ".."))
sys.path.insert(0, HERE)
from bank import build
from batch1 import C
from batch17 import with_orders, O

X = ("x", "x", "x", "x")

PACE = with_orders("pace-pauses",
  [("nervous", "What do most nervous speakers do?", ("speak too fast", "Yes."), [("speak too slowly", "Usually the opposite."), ("speak too quietly only", "Speed is the usual problem."), ("pause too much", "Usually too little.")]),
   ("chunk", "What is a chunk in speech?", ("a short group of words that belong together", "Yes."), [("one letter", "No."), ("a whole talk", "No."), ("a filler word", "No.")]),
   ("slow", "Where should you slow down?", ("numbers, names, new words and the key point", "Yes."), [("the greeting only", "No."), ("small words like the and of", "No."), ("everywhere equally", "Slow for what matters.")]),
   ("filler", "What should replace *um* and *basically*?", ("a silent pause", "Yes."), [("a louder um", "No."), ("you know", "Another filler."), ("speaking faster", "No.")]),
   ("stressword", "Which word is stressed in *The problem isn't the COST, it's the TIME*?", ("cost and time", "Yes: the contrast."), [("the and the", "Small words aren't stressed."), ("isn't", "Not the main contrast."), ("problem", "Not the contrast here.")]),
   ("doubleslash", "On a marked script, what does // mean?", ("a longer pause", "Yes."), [("speak twice as fast", "No."), ("repeat the line", "No."), ("stress the word", "Capitals mean stress.")])],
  [("tap-e1", "Tap the stressed word (CAPITALS).", "We collected [TWO] tonnes / of plastic.", "Stress."),
   ("tap-e2", "Tap the long pause mark.", "And the cost? [//] Nothing.", "// = long pause."),
   ("tap-a1", "Tap the filler.", "So [basically] the plan is simple.", "A filler."),
   ("tap-a2", "Tap the word that should be stressed (the contrast).", "We need two buses, not [one].", "The contrast."),
   ("tap-d1", "Tap the key word that a long pause should come before.", "And how much did it cost us? // [Nothing.]", "Pause, then the key word."),
   ("tap-d2", "Tap the badly placed pause.", "Last year / our [/] ward / collected plastic.", "Don't split *our ward*.")],
  [("sort-e", "Helps or hurts?", ["helps", "hurts"], [("a pause between ideas", 0), ("rushing", 1), ("stressing the key word", 0)], "Voice."),
   ("sort-a", "Mark meaning", ["short pause", "long pause", "stress"], [("/", 0), ("//", 1), ("CAPITALS", 2)], "Script marks."),
   ("sort-d", "Slow down or normal speed?", ["slow down", "normal"], [("forty-five per cent", 0), ("Good morning", 1), ("Dr Lakshmi Ramachandran", 0), ("the key message", 0)], "Slow for what matters.")],
  [("fix-e1", "Type the mark for a short pause on a script.", ["/"], "A slash."),
   X,
   ("fix-a1", "Remove the fillers and type it: *So um basically the bus is late.*", ["The bus is late.", "So the bus is late.", "So, the bus is late."], "Just say it."),
   ("fix-a2", "Type the speed range for a talk in words a minute (two numbers with a dash).", ["110-160", "110–160", "110 - 160", "110 to 160"], "About 110–160."),
   X,
   ("fix-d2", "Write the stressed words in capitals and type it: *The problem isn't the cost, it's the time.*", ["The problem isn't the COST, it's the TIME.", "The problem isn't the COST. It's the TIME."], "Stress the contrast.")],
  [("short-e", 2, "Why is a pause better than um or basically? [2]", "A silent pause sounds confident and calm.\nFillers make the speaker sound unsure."),
   ("short-a", 2, "Give four things to slow down for in a talk. [2]", "Numbers and names.\nNew words and the key message."),
   ("short-d", 3, "How do you mark and practise a script for delivery? [3]", "Mark a slash for a short pause and two for a long one.\nWrite the stressed word in each chunk in capitals.\nRead it aloud several times and record it.")],
  [(1, "ord-e2", O, ["Slow down for numbers and names."], "Delivery tip."),
   (4, "ord-d1", O, ["A short pause sounds more confident than um."], "Pauses.")])

CONF = with_orders("confidence",
  [("practice", "Where does confidence mostly come from?", ("practising the talk aloud many times", "Yes."), [("being born confident", "It's practice."), ("speaking fast", "No."), ("long slides", "No.")]),
   ("eyes", "In a big hall, where can you look?", ("just over people's heads, across the room", "Yes."), [("at the ceiling only", "No."), ("at your shoes", "No."), ("at one person the whole time", "Include everyone.")]),
   ("feet", "What should your feet do?", ("stand still, weight on both feet", "Yes."), [("walk back and forth all the time", "Distracting."), ("rock from side to side", "Distracting."), ("cross over", "Unsteady.")]),
   ("record", "Why record a rehearsal?", ("to hear your speed, fillers and unclear words", "Yes."), [("to post it online", "Not needed."), ("to send to the teacher", "Not the point."), ("to replace the real talk", "No.")]),
   ("breathe", "A good breathing pattern before a talk?", ("in for four counts, out for six, three times", "Yes."), [("hold your breath", "No."), ("breathe very fast", "Raises nerves."), ("don't think about it", "Slow breathing helps.")]),
   ("start", "What should you do just before your first word?", ("stand, look up, pause, smile, then start", "Yes."), [("start talking while walking up", "Arrive first."), ("apologise", "No."), ("look at the floor", "Look up.")])],
  [("tap-e1", "Tap the nervous habit.", "She looked around the room, [kept her hands in her pockets], and smiled.", "Hands out of pockets."),
   ("tap-e2", "Tap the good habit.", "He rushed, [looked at three areas of the room], and read the slides.", "Eye contact."),
   ("tap-a1", "Tap the weakest rehearsal.", "[Reading it silently on the bus.] / Saying it aloud standing. / Recording it.", "Practise aloud."),
   ("tap-a2", "Tap the calming step.", "Before the talk: [breathe in for four, out for six]; then check your slides.", "Slow breathing."),
   ("tap-d1", "Tap what to say quietly to yourself in the last five minutes.", "Before you go up, say [your first three sentences] quietly.", "A strong start."),
   ("tap-d2", "Tap the part of the plan that's in the wrong order.", "Rehearse: alone aloud / recorded / [on the day, for the first time with a timer] / for one person.", "Time it before the day.")],
  [("sort-e", "Confident or nervous?", ["confident", "nervous"], [("standing still", 0), ("arms folded", 1), ("a small smile", 0)], "Body language."),
   ("sort-a", "Rehearsal order", ["first", "second", "third"], [("alone, aloud", 0), ("recorded", 1), ("for one person", 2)], "The plan."),
   ("sort-d", "Helps or doesn't help before a talk?", ["helps", "doesn't help"], [("slow breathing", 0), ("reading new material", 1), ("saying your opening quietly", 0), ("drinking three cups of coffee", 1)], "The last five minutes.")],
  [("fix-e1", "Type the word for practising a talk aloud before the day.", ["rehearse", "rehearsing", "rehearsal"], "*rehearse*."),
   X,
   ("fix-a1", "Make the advice correct and type it: *Keep your hands in your pockets.* (start with *Keep your hands*)", ["Keep your hands loose at your sides.", "Keep your hands at your sides.", "Keep your hands relaxed.", "Keep your hands out of your pockets.", "Keep your hands loose."], "Hands loose, not in pockets."),
   ("fix-a2", "Complete and type it: *Stand, look up, pause, ___, then start.*", ["Stand, look up, pause, smile, then start."], "*smile*."),
   X,
   ("fix-d2", "Write a question to ask a friend after a rehearsal and type it (about the main point).", ["What was my main point?", "What was my main message?", "Can you tell me my main point?", "What did you think my main point was?"], "Check the message came across.")],
  [("short-e", 2, "Give two tips for body language in a talk. [2]", "Look at three areas of the room in turn.\nStand still with your hands loose, not in pockets."),
   ("short-a", 2, "Describe a four-step rehearsal plan. [2]", "Say it alone aloud, then record it and listen.\nThen try it for one person, and finally time it standing."),
   ("short-d", 3, "What should you do in the last five minutes before a talk? [3]", "Breathe slowly, in for four and out for six.\nSay your first three sentences quietly.\nThen stand, look up, pause and smile before starting.")],
  [(1, "ord-e2", O, ["Look at three areas of the room."], "Eye contact."),
   (4, "ord-d1", O, ["Say your first three sentences quietly before you start."], "Before the talk.")])

FORMAL = with_orders("formal-occasions",
  [("long", "What's the most common problem with formal speeches at functions?", ("They're too long, with long lists of respected guests.", "Yes."), [("They're too short.", "Usually the opposite."), ("They're too funny.", "No."), ("They have no greeting.", "No.")]),
   ("behalf", "Which line opens a welcome address?", ("On behalf of the department, it's my privilege to welcome you all.", "Yes."), [("Thank you all, and have a good afternoon.", "An ending."), ("I'll now hand over to Rahul.", "Handing over."), ("Last but not least…", "Thanks.")]),
   ("order", "Usual order for a vote of thanks?", ("guest, head of the institution, organisers, audience", "Yes."), [("audience, guest, head", "Guest first."), ("anyone in any order", "There's a usual order."), ("only the guest", "Thank everyone.")]),
   ("handover", "Which line hands over in a group seminar?", ("I'll now hand over to Rahul, who will talk about the solutions.", "Yes."), [("Rahul, come.", "Abrupt."), ("Now Rahul will do.", "Unclear."), ("Bye, Rahul next.", "Not natural.")]),
   ("specific", "What makes a thank-you good?", ("one specific thing you're thanking them for", "Yes."), [("many adjectives like esteemed", "Be specific."), ("thanking one and all", "Thanks for what?"), ("saying words are not enough", "A cliché.")]),
   ("time", "How long should a welcome or vote of thanks be?", ("under two minutes", "Yes."), [("ten minutes", "Far too long."), ("as long as the main talk", "No."), ("one word", "Too short.")])],
  [("tap-e1", "Tap the welcome phrase.", "[It's my privilege to welcome] our chief guest.", "Welcome."),
   ("tap-e2", "Tap the handing-over phrase.", "That's the problem. [I'll now hand over to] Sana, who will cover the costs.", "Handing over."),
   ("tap-a1", "Tap the specific thank-you.", "We thank the volunteers [for setting up the hall at seven].", "Specific."),
   ("tap-a2", "Tap the vague thank-you.", "We thank Dr Thomas for her talk. [We thank one and all.]", "Thanks for what?"),
   ("tap-d1", "Tap the phrase to correct.", "And [last but not the least], our audience.", "*last but not least*."),
   ("tap-d2", "Tap the cliché.", "[Words are not enough to express our gratitude], so I'll say a few.", "Just thank them specifically.")],
  [("sort-e", "Welcome or thanks?", ["welcome", "thanks"], [("it's my privilege to welcome…", 0), ("we thank…", 1), ("a special welcome to…", 0)], "Start and end."),
   ("sort-a", "Vote of thanks order", ["first", "second", "third"], [("the chief guest", 0), ("the Principal", 1), ("the organisers", 2)], "Usual order."),
   ("sort-d", "Keep or drop?", ["keep", "drop"], [("one line of greeting", 0), ("ten esteemed and respected", 1), ("one achievement of the guest", 0), ("I am at a loss of words", 1)], "Short and warm.")],
  [("fix-e1", "Complete and type it: *On ___ of the department, welcome.*", ["behalf"], "*On behalf of*."),
   X,
   ("fix-a1", "Correct it and type it: *Last but not the least, we thank the audience.*", ["Last but not least, we thank the audience.", "Finally, we thank the audience.", "And finally, we thank the audience."], "*last but not least*."),
   ("fix-a2", "Make it specific and type it: *We thank the volunteers.* (they arranged the chairs)", ["We thank the volunteers for arranging the chairs.", "We thank the volunteers, who arranged the chairs.", "We thank the volunteers for setting out the chairs.", "We thank the volunteers for arranging the chairs this morning."], "*for* + one specific thing."),
   X,
   ("fix-d2", "Write a short introduction of a guest and type it: Dr Rekha Pillai, a cardiologist at Lakeshore Hospital (start with *Dr Rekha Pillai is*).", ["Dr Rekha Pillai is a cardiologist at Lakeshore Hospital.", "Dr Rekha Pillai is a heart specialist at Lakeshore Hospital."], "Name and role.")],
  [("short-e", 2, "What should a speaker introduction include? [2]", "The guest's name and role.\nOne achievement, and why they are here today."),
   ("short-a", 2, "In what order do you give a vote of thanks? [2]", "The chief guest first, then the head of the institution.\nThen the organisers and helpers, and finally the audience."),
   ("short-d", 3, "Give three phrases to drop from a formal speech, and why. [3]", "Long lists of respected and esteemed guests.\nThank one and all, which doesn't say what for.\nWords are not enough, which is followed by many words.")],
  [(1, "ord-e2", O, ["A special welcome to our chief guest."], "Welcome."),
   (4, "ord-d1", O, ["I'll now hand over to Rahul, who will talk about costs."], "Handing over.")])

SEM = with_orders("your-seminar",
  [("first", "What is the first step in building a seminar?", ("writing your message in one sentence", "Yes."), [("making the slides", "Later."), ("choosing a font", "Later."), ("writing the thank-you", "Later.")]),
   ("dayof", "On the day, what do you speak from?", ("a cue card of key words", "Yes."), [("the full script, read aloud", "Practise from it; leave it at home."), ("the slides, read aloud", "No."), ("nothing, from memory only", "Risky; use a cue card.")]),
   ("most", "Which parts should you rehearse most?", ("the opening and the closing", "Yes."), [("the middle only", "The opening and closing matter most."), ("the slides", "Your words."), ("the title", "No.")]),
   ("words", "About how long is a script for a 2–3 minute talk?", ("about 300–400 words", "Yes."), [("about 50 words", "Too short."), ("about 1,500 words", "Far too long."), ("about 900 words", "Too long.")]),
   ("check", "What should you do with your written script before turning it into a cue card?", ("check it with the writing checker and read it aloud", "Yes."), [("print it in small type", "No."), ("learn it word for word", "Speak from key words."), ("send it to everyone", "No.")]),
   ("topic", "Which topic works best for a short seminar?", ("Why our college needs a second morning bus", "Yes: a clear message you know about."), [("Everything about transport", "Too broad."), ("The history of the world", "Too broad."), ("Some things", "No message.")])],
  [("tap-e1", "Tap the hook in the model.", "[How many of you were standing on the 7.45 bus this morning?] Good morning, everyone.", "A question."),
   ("tap-e2", "Tap the plan in the model.", "Today I'd like to talk about the bus. [I'll cover three things: the problem, the cost, and a solution.]", "The plan."),
   ("tap-a1", "Tap the example signpost.", "That brings me to the cost. [Let me give you an example.] My friend Joel…", "An example."),
   ("tap-a2", "Tap the number sentence.", "[The number on the bus has gone up from about sixty to over ninety.] The bus has fifty seats.", "*from … to …*"),
   ("tap-d1", "Tap the one thing to remember.", "So, to wrap up. [We don't need a new bus, just a new timetable.] Thank you.", "The key message."),
   ("tap-d2", "Tap the step that should come before rehearsal.", "1. Message 2. Points 3. [Turn the script into a cue card] 4. Rehearse", "In the right place: script, then cue card, then rehearse.")],
  [("sort-e", "Opening or closing?", ["opening", "closing"], [("a hook", 0), ("the one thing to remember", 1), ("the plan", 0)], "The two ends."),
   ("sort-a", "Which lesson taught it?", ["before the talk", "what the talk says", "ending"], [("one message, three points", 0), ("rose from … to …", 1), ("Thank you for listening.", 2)], "The unit."),
   ("sort-d", "Script or cue card?", ["script", "cue card"], [("full spoken sentences", 0), ("key words only", 1), ("checked with the writing checker", 0), ("marked with / and CAPITALS", 1)], "Two tools.")],
  [("fix-e1", "Type what you speak from on the day: a ___ card.", ["cue"], "A cue card."),
   X,
   ("fix-a1", "Write a one-sentence message for a talk on *exam stress* and type it (use *can*).", ["Students can cut exam stress with three simple habits.", "We can reduce exam stress with a few simple habits.", "Exam stress can be cut with simple habits.", "Students can reduce exam stress by planning ahead.", "Simple habits can reduce exam stress.", "We can all reduce exam stress with better sleep and planning."], "A message makes a point."),
   ("fix-a2", "Complete the closing and type it: *If you remember one ___, let it be this.*", ["If you remember one thing, let it be this."], "*one thing*."),
   X,
   ("fix-d2", "Write the plan sentence for a talk on exam stress and type it (start with *I'll cover three things:*).", ["I'll cover three things: sleep, planning and breaks.", "I'll cover three things: why it happens, what it does, and what helps.", "I'll cover three things: sleep, study plans and exercise.", "I'll cover three things: the causes, the effects and the solutions.", "I'll cover three things: sleep, food and planning."], "The plan.")],
  [("short-e", 2, "What do you need before you write a seminar script? [2]", "A one-sentence message and three points.\nAn example, a number and a source for the points."),
   ("short-a", 2, "Why rehearse from a cue card instead of the script? [2]", "Key words make you look up and talk to people.\nOn the day, the script stays at home."),
   ("short-d", 3, "List the parts of a good opening and closing for a seminar. [3]", "Opening: a hook, greeting, name, topic, why it matters and the plan.\nClosing: signal the end, sum up and give the one thing to remember.\nThen thank the audience and invite questions.")],
  [(1, "ord-e2", O, ["Rehearse from the cue card, not the script."], "Rehearsal."),
   (4, "ord-d1", O, ["We don't need a new bus, just a new timetable."], "The one thing to remember.")])

TEXT = {"pace-pauses.p-fix-e1", "pace-pauses.p-fix-a2", "confidence.p-fix-e1", "formal-occasions.p-fix-e1", "your-seminar.p-fix-e1"}
for q in PACE + CONF + FORMAL + SEM:  # answers that aren't full sentences: capitals and full stops don't matter
    if q["id"] in TEXT:
        for f in q["fields"]: f["format"] = "text"

if __name__ == "__main__":
    build(C, "talk-delivery", PACE + CONF)
    build(C, "talk-occasions", FORMAL + SEM)

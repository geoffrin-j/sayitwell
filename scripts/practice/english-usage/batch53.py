"""Say It Well, fifty-third batch: Unit 42 Work pack: hotels and hospitality (front desk, serving tables,
bookings, guest complaints, requests and food needs). Communication only. 24 questions per lesson; two of the six
"fix" questions are put-the-words-in-order.
Run: python3 scripts/practice/english-usage/batch53.py"""
import os, sys
os.environ["BANK_COURSE"] = "english-usage"
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, ".."))
sys.path.insert(0, HERE)
from bank import build
from batch1 import C
from batch17 import with_orders, O

X = ("x", "x", "x", "x")

DESK = with_orders("front-desk",
  [("welcome", "A guest arrives at the desk. Best first line?", ("Good afternoon, welcome. Are you checking in?", "Yes."), [("Yes? Tell me.", "Rough."), ("Name?", "Too short."), ("Wait.", "Unwelcoming.")]),
   ("name", "Best way to ask for the guest's name?", ("May I have the name the booking is under?", "Yes."), [("Your good name, sir?", "A translation."), ("Who are you?", "Rude."), ("Tell your name.", "Rough.")]),
   ("id", "Best way to ask for ID?", ("Could I see your ID, please?", "Yes."), [("Give your ID.", "Rough."), ("ID!", "Rude."), ("Show me proof.", "Rough.")]),
   ("order", "What do you tell a guest at check-in?", ("room and floor, breakfast, Wi-Fi, check-out time", "Yes."), [("the hotel's history", "Not needed."), ("nothing: they'll find out", "Tell them."), ("only the price", "Not enough.")]),
   ("full", "No rooms tonight. Best line?", ("I'm afraid we're fully booked tonight, but I can call a hotel nearby for you.", "Yes."), [("Full, no rooms.", "Rough."), ("Go away.", "Rude."), ("Not possible.", "No help.")]),
   ("charge", "At check-out, a guest questions a charge. First step?", ("Let me check that for you.", "Yes."), [("It's correct.", "Check first."), ("Pay first, then complain.", "Rude."), ("Not my problem.", "Rude.")])],
  [("tap-e1", "Tap the rough line.", "Welcome to the Harbour View. [Give your ID.]", "*Could I see your ID, please?*"),
   ("tap-e2", "Tap the room number.", "Your room is [304], on the third floor.", "The room."),
   ("tap-a1", "Tap the line that needs changing.", "[Your good name, sir?]", "*May I have your name, please?*"),
   ("tap-a2", "Tap the offer.", "Your room will be ready at 2. [Would you like to leave your bags with us?]", "An offer."),
   ("tap-d1", "Tap the line that needs changing.", "Guest: Is there a room tonight? Receptionist: [Full, no rooms.]", "*I'm afraid we're fully booked tonight.*"),
   ("tap-d2", "Tap the check before answering.", "Guest: What's this charge? Receptionist: [Let me check that for you.]", "Check first.")],
  [("sort-e", "Good front-desk English or not?", ["good", "not good"], [("Could I see your ID, please?", 0), ("Give your ID.", 1), ("Enjoy your stay!", 0)], "Polite."),
   ("sort-a", "Check-in or check-out?", ["check-in", "check-out"], [("Your room is 304.", 0), ("How was your stay?", 1), ("Here's your bill.", 1)], "Stages."),
   ("sort-d", "Good or not?", ["good", "not good"], [("saying numbers slowly", 0), ("*Sir* in every sentence", 1), ("checking a charge before answering", 0), ("Full, no rooms.", 1)], "Habits.")],
  [("fix-e1", "Type the missing word: every room is taken. *We're fully ___.*", ["booked"], "*fully booked*."),
   X,
   ("fix-a1", "Make it polite and type it: *Give your ID.* (start *Could I see*)", ["Could I see your ID, please?", "Could I see your ID?", "Could I see your passport, please?"], "Polite."),
   ("fix-a2", "Make it helpful and type it: *Room not ready, sit.* (start *Your room will be ready*)", ["Your room will be ready at 2. Would you like to leave your bags with us?", "Your room will be ready at 2.", "Your room will be ready at two. Would you like to leave your bags with us?"], "A time and an offer."),
   X,
   ("fix-d2", "Say it politely and type it: *Full, no rooms.* (start *I'm afraid*)", ["I'm afraid we're fully booked tonight.", "I'm afraid we're fully booked.", "I'm afraid we are fully booked tonight."], "Polite.")],
  [("short-e", 2, "What should you tell a guest at check-in? [2]", "The room number and floor, and breakfast times.\nThe Wi-Fi details and the check-out time."),
   ("short-a", 2, "A guest arrives before check-in time. What do you do? [2]", "Tell them when the room will be ready.\nOffer to keep their bags until then."),
   ("short-d", 3, "How should you handle a question about a charge at check-out? [3]", "Say politely: Let me check that for you.\nCheck the bill before you answer the guest.\nIf it's wrong, apologise and remove the charge.")],
  [(1, "ord-e2", O, ["Could I see your ID, please?"], "Polite."),
   (4, "ord-d1", O, ["Your room will be ready at two."], "A time.")])

SERVE = with_orders("restaurant-service",
  [("ready", "Best way to ask if guests are ready?", ("Are you ready to order, or would you like a few more minutes?", "Yes."), [("Tell, sir.", "Rough."), ("Order now.", "Pushy."), ("What you want?", "Not natural.")]),
   ("how", "Best question about a curry?", ("How would you like it: mild, medium or spicy?", "Yes."), [("Spicy okay?", "Rough."), ("Eat it spicy.", "No."), ("Nothing: just bring it", "Ask.")]),
   ("allergy", "When should you ask about allergies?", ("early, when taking the order", "Yes."), [("after they've eaten", "Too late."), ("never", "Ask."), ("only if they look ill", "Ask everyone.")]),
   ("unsure", "You don't know if a dish has egg. You say:", ("Let me check with the kitchen.", "Yes."), [("No egg, I think.", "Never guess."), ("Probably not.", "A guess."), ("Eat and see.", "Dangerous.")]),
   ("repeat", "Why repeat the order back?", ("It catches mistakes before the kitchen starts.", "Yes."), [("To waste time.", "No."), ("To sell more.", "No."), ("It's a rule.", "Not the reason.")]),
   ("checkback", "*Check back* means:", ("return to the table to see if everything is fine", "Yes."), [("check the bill", "No."), ("go back to the kitchen", "No."), ("look behind you", "No.")])],
  [("tap-e1", "Tap the rough question.", "Good evening. [What you want?]", "*What would you like?*"),
   ("tap-e2", "Tap the drinks offer.", "Here are the menus. [Can I get you something to drink?]", "Offer."),
   ("tap-a1", "Tap the guess.", "Guest: Any nuts in this? Server: [No, I think.]", "*Let me check with the kitchen.*"),
   ("tap-a2", "Tap the repeat-back.", "[So that's one fish curry and two parottas.] Anything else?", "Repeating."),
   ("tap-d1", "Tap the line with no alternative.", "Guest: The fish curry, please. Server: [It is not there.]", "*It's finished today. Can I suggest…?*"),
   ("tap-d2", "Tap the check-back.", "[How is everything?] Can I get you anything else?", "Checking back.")],
  [("sort-e", "Good server or not?", ["good", "not good"], [("What would you like?", 0), ("What you want?", 1), ("Let me check with the kitchen.", 0)], "Polite and careful."),
   ("sort-a", "Which stage?", ["order", "food needs", "after"], [("How would you like it?", 0), ("Any allergies?", 1), ("How is everything?", 2)], "Stages."),
   ("sort-d", "Good or not?", ["good", "not good"], [("repeating the order back", 0), ("guessing about nuts", 1), ("suggesting a dish", 0), ("taking plates while someone eats", 1)], "Habits.")],
  [("fix-e1", "Type the missing word: *Let me check with the ___.*", ["kitchen"], "*kitchen*."),
   X,
   ("fix-a1", "Make it polite and type it: *What you want?* (start *What would*)", ["What would you like?", "What would you like to order?"], "Polite."),
   ("fix-a2", "Add an alternative and type it: *It is not there.* (start *I'm sorry, the fish curry is finished*)", ["I'm sorry, the fish curry is finished today. Can I suggest the prawn curry?", "I'm sorry, the fish curry is finished today.", "I'm sorry, the fish curry is finished. Can I suggest the prawn curry instead?"], "Alternative."),
   X,
   ("fix-d2", "Make it safe and type it: *No egg, I think.* (start *Let me*)", ["Let me check with the kitchen.", "Let me check with the chef."], "Never guess.")],
  [("short-e", 2, "Why should a server never guess about allergies? [2]", "A wrong guess can make a guest seriously ill.\nSay Let me check with the kitchen instead."),
   ("short-a", 2, "What should you do after taking an order? [2]", "Repeat the whole order back to the table.\nTell the kitchen about any allergies or requests."),
   ("short-d", 3, "Give three habits of a good server. [3]", "Ask how guests would like a dish and about allergies.\nRepeat the order back before leaving the table.\nCheck back soon after the food arrives.")],
  [(1, "ord-e2", O, ["Are you ready to order?"], "Polite."),
   (4, "ord-d1", O, ["Let me check with the kitchen."], "Safe.")])

BOOK = with_orders("reservations",
  [("dates", "A caller says *next weekend*. You ask:", ("Which dates exactly?", "Yes."), [("Okay, done.", "Which nights?"), ("Fine.", "Not exact."), ("Nothing", "Ask.")]),
   ("spell", "Best way to get the name right?", ("Could you spell your surname, please?", "Yes."), [("Write it yourself.", "No."), ("Your good name?", "A translation."), ("Guess it.", "No.")]),
   ("rate", "*Rate* in a hotel means:", ("the price of a room for one night", "Yes."), [("how fast you check in", "No."), ("a review score", "Not here."), ("the tax", "No.")]),
   ("cancel", "A cancellation policy says:", ("the rules for cancelling, and any charge", "Yes."), [("how to cancel a taxi", "No."), ("that you can never cancel", "Not always."), ("the check-in time", "No.")]),
   ("confirm", "After a phone booking, you should:", ("repeat it back, then send a confirmation email", "Yes."), [("hang up quickly", "Confirm."), ("wait for them to email", "You confirm."), ("say *I will revert back*", "Be specific.")]),
   ("ref", "What must a confirmation email include?", ("the booking reference", "Yes."), [("the guest's ID number", "Not needed."), ("the hotel's history", "No."), ("nothing specific", "Details.")])],
  [("tap-e1", "Tap the vague detail.", "I'd like a room for [next weekend], please.", "Ask for exact dates."),
   ("tap-e2", "Tap what's included.", "₹4,500 a night, [including breakfast and taxes].", "Included."),
   ("tap-a1", "Tap the line that needs changing.", "Thank you, Ms Nair. [Booking is done.]", "*Your booking is confirmed.*"),
   ("tap-a2", "Tap the alternative.", "No sea view on the 14th, [but we have one from the 15th].", "An option."),
   ("tap-d1", "Tap the vague promise.", "Thank you. [I will revert back with confirmation.]", "*I'll send a confirmation email within the hour.*"),
   ("tap-d2", "Tap the cancellation policy.", "[You can cancel free of charge until 12 March.]", "Policy.")],
  [("sort-e", "Clear or not clear?", ["clear", "not clear"], [("Your booking is confirmed.", 0), ("Booking is done.", 1), ("Which dates exactly?", 0)], "Exact."),
   ("sort-a", "Which part of the booking?", ["details", "rate", "confirm"], [("How many guests?", 0), ("₹4,500 a night with breakfast", 1), ("Your reference is HV2291.", 2)], "Parts."),
   ("sort-d", "Good or not?", ["good", "not good"], [("repeating the dates back", 0), ("not saying if taxes are included", 1), ("offering another date", 0), ("no reference in the email", 1)], "Habits.")],
  [("fix-e1", "Type the word: a message saying a booking is definite.", ["confirmation"], "*confirmation*."),
   X,
   ("fix-a1", "Make it clear and type it: *Booking is done.* (start *Your booking*)", ["Your booking is confirmed."], "Clear."),
   ("fix-a2", "Make it specific and type it: *I will revert back with confirmation.* (start *I'll send*)", ["I'll send you a confirmation email within the hour.", "I'll send a confirmation email within the hour.", "I'll send you a confirmation email today."], "Specific."),
   X,
   ("fix-d2", "Offer an option and type it: *Rooms are full.* (start *I'm afraid we're fully booked*)", ["I'm afraid we're fully booked that weekend. Would the following weekend suit you?", "I'm afraid we're fully booked on the 14th.", "I'm afraid we're fully booked that weekend."], "Polite.")],
  [("short-e", 2, "What details do you need for a hotel booking? [2]", "Exact dates, number of guests and room type.\nThe name spelt out and a phone number or email."),
   ("short-a", 2, "What should you say about the rate? [2]", "The price per night, said clearly.\nWhat it includes, like breakfast and taxes."),
   ("short-d", 3, "What goes in a booking confirmation email? [3]", "A clear subject, thanks, and the room and dates.\nThe rate and the booking reference number.\nThe cancellation policy and the check-in time.")],
  [(1, "ord-e2", O, ["Your booking is confirmed."], "Clear."),
   (4, "ord-d1", O, ["Could you spell your surname, please?"], "Spelling.")])

COMPLAIN = with_orders("guest-complaints",
  [("first", "A guest complains. First step?", ("listen to the whole problem", "Yes."), [("explain the rules", "Listen first."), ("say *calm down*", "Never."), ("call security", "No.")]),
   ("fix", "Which is a fix you can offer now?", ("I can move you to a quieter room right now.", "Yes."), [("Kindly adjust.", "No fix."), ("Other guests are fine.", "Never compare."), ("Maybe tomorrow.", "Vague.")]),
   ("manager", "When should you bring in the duty manager?", ("for refunds, safety or a very angry guest", "Yes."), [("for every small request", "Not needed."), ("never", "Sometimes you must."), ("only at night", "No.")]),
   ("house", "*On the house* means:", ("free: the hotel pays", "Yes."), [("in the building", "No."), ("delivered to your house", "No."), ("expensive", "No.")]),
   ("lobby", "Voices are rising in the lobby. You say:", ("Shall we sit down over here, where it's quieter?", "Yes."), [("Don't shout here.", "Rude."), ("Leave the hotel.", "No."), ("Calm down!", "Never.")]),
   ("review", "Replying to a bad online review, never:", ("share the guest's private details", "Yes."), [("thank them", "Do that."), ("apologise", "Do that."), ("say what you've changed", "Do that.")])],
  [("tap-e1", "Tap the line that makes it worse.", "Guest: My room is noisy. Receptionist: [Calm down, sir.]", "*I'm so sorry about the noise.*"),
   ("tap-e2", "Tap the apology.", "[I'm so sorry about the noise.] Let me see what I can do.", "Apology."),
   ("tap-a1", "Tap the fix with a time.", "[I'll send someone from maintenance within 15 minutes.]", "Fix and time."),
   ("tap-a2", "Tap the comparison to avoid.", "Sorry, but [other guests are not complaining].", "Never compare."),
   ("tap-d1", "Tap the promise you may not be allowed to make.", "[I'll give you a full refund.] Let me just check.", "Bring in the duty manager."),
   ("tap-d2", "Tap the check-back.", "[I'm calling to check the new room is quieter.]", "Checking back.")],
  [("sort-e", "Good reply or not?", ["good", "not good"], [("I'm so sorry about this.", 0), ("Calm down, sir.", 1), ("Let me see what I can do.", 0)], "Calm and kind."),
   ("sort-a", "You, or the duty manager?", ["you", "duty manager"], [("extra towels", 0), ("a full refund", 1), ("a room move to a free room", 0)], "Authority."),
   ("sort-d", "Good or not?", ["good", "not good"], [("checking back later", 0), ("arguing in front of guests", 1), ("thanking a reviewer", 0), ("Kindly adjust.", 1)], "Habits.")],
  [("fix-e1", "Type the missing word: the senior manager in charge during a shift. *the ___ manager*", ["duty"], "*duty manager*."),
   X,
   ("fix-a1", "Make it calming and type it: *Calm down, sir.* (start *I'm so sorry*)", ["I'm so sorry about this.", "I'm so sorry.", "I'm so sorry about this, sir."], "Calming."),
   ("fix-a2", "Offer a fix and type it: *Kindly adjust.* (start *I can move you*)", ["I can move you to a quieter room right now.", "I can move you to another room right now.", "I can move you to a quieter room."], "A fix."),
   X,
   ("fix-d2", "Bring in help and type it: *Go to the manager.* (start *Let me bring in*)", ["Let me bring in our duty manager.", "Let me bring in our duty manager, who can help.", "Let me bring in the duty manager."], "Stay with them.")],
  [("short-e", 2, "What are the first steps with a guest's complaint? [2]", "Listen to the whole problem without interrupting.\nApologise for the experience and act now."),
   ("short-a", 2, "When should you bring in the duty manager? [2]", "For money, refunds or anything about safety.\nWhen a guest stays very angry or you can't decide."),
   ("short-d", 3, "How should you reply to a bad online review? [3]", "Thank them for their feedback, calmly.\nApologise for the specific problem they had.\nSay what you've changed, and invite them back.")],
  [(1, "ord-e2", O, ["I'm so sorry about the noise."], "Apology."),
   (4, "ord-d1", O, ["Let me bring in our duty manager."], "Help.")])

REQ = with_orders("guest-requests",
  [("towels", "*Could I have extra towels?* Best reply?", ("Of course. I'll send them up in ten minutes.", "Yes."), [("Okay.", "When?"), ("Busy now.", "No help."), ("Come and take.", "Not service.")]),
   ("recommend", "Before recommending a restaurant, you:", ("ask what kind of food they like", "Yes."), [("send everyone to one place", "Ask first."), ("say *anywhere*", "No help."), ("give twenty names", "Two options.")]),
   ("jain", "A guest needs Jain food. You:", ("ask exactly what they avoid and tell the chef", "Yes."), [("assume no onion only", "Ask."), ("say *not possible*", "Check first."), ("serve any veg dish", "Not enough.")]),
   ("spice", "A dish is very spicy. A guest asks. You say:", ("It's quite spicy. Would you like a milder dish?", "Yes."), [("No, not at all.", "Dishonest."), ("A little.", "Not honest."), ("Everyone eats it.", "Not an answer.")]),
   ("wake", "A *wake-up call* is:", ("a phone call to wake a guest at a set time", "Yes."), [("an alarm in the corridor", "No."), ("a fire drill", "No."), ("breakfast in bed", "No.")]),
   ("cant", "The pool is closed. Best reply?", ("I'm afraid the pool closes at 8, but the gym is open until 10.", "Yes."), [("Not possible.", "Add an option."), ("Closed.", "Rough."), ("Come tomorrow.", "No help.")])],
  [("tap-e1", "Tap the time.", "Of course. I'll send them up [in ten minutes].", "A time."),
   ("tap-e2", "Tap the question you ask first.", "[What kind of food do you like?] Then I can suggest a place.", "Ask first."),
   ("tap-a1", "Tap the line that needs changing.", "Guest: Can I swim now? Receptionist: [Not possible.]", "*I'm afraid…, but…*"),
   ("tap-a2", "Tap how to get there.", "The harbour is lovely at sunset, and [it's a 15-minute walk from here].", "Directions."),
   ("tap-d1", "Tap the promise made without checking.", "Guest: My wife has a nut allergy. Server: [Sure, no nuts anywhere.]", "*Let me check with the chef.*"),
   ("tap-d2", "Tap the simple explanation.", "[Appam is a soft rice pancake], usually eaten with stew.", "Simple.")],
  [("sort-e", "Helpful or not?", ["helpful", "not helpful"], [("I'll send them up in ten minutes.", 0), ("Not possible.", 1), ("What kind of food do you like?", 0)], "Service."),
   ("sort-a", "Which need?", ["vegan", "halal", "gluten-free"], [("no animal products", 0), ("prepared according to Islamic law", 1), ("no wheat, barley or rye", 2)], "Food needs."),
   ("sort-d", "Good or not?", ["good", "not good"], [("writing a food need down", 0), ("saying *not spicy* when it is", 1), ("passing it to the chef", 0), ("the same tip for every guest", 1)], "Habits.")],
  [("fix-e1", "Type the word: the team that cleans the rooms.", ["housekeeping"], "*housekeeping*."),
   X,
   ("fix-a1", "Add a time and type it: *Okay, towels will come.* (start *Of course. I'll send*)", ["Of course. I'll send them up in ten minutes.", "Of course. I'll send them up now.", "Of course. I'll send them up in five minutes."], "A time."),
   ("fix-a2", "Be honest and type it: *Not spicy at all.* (it's very spicy; start *It's quite spicy*)", ["It's quite spicy. Would you like a milder dish?", "It's quite spicy.", "It's quite spicy. Would you like something milder?"], "Honest."),
   X,
   ("fix-d2", "Ask exactly and type it: (a guest needs Jain food; start *Could you tell me*)", ["Could you tell me exactly what you avoid?", "Could you tell me exactly what you avoid, so I can tell the chef?", "Could you tell me what you avoid?"], "Ask.")],
  [("short-e", 2, "How should you answer a guest's request? [2]", "Say yes with a clear time, like ten minutes.\nIf you can't, say what you can do instead."),
   ("short-a", 2, "How do you recommend a place to a guest? [2]", "Ask first what kind of food or places they like.\nGive two options and how to get to each one."),
   ("short-d", 3, "How should you handle a guest's food needs? [3]", "Thank them and ask exactly what they avoid.\nWrite it down and pass it to the chef or kitchen.\nNever promise a dish is safe until you've checked.")],
  [(1, "ord-e2", O, ["I'll send them up in ten minutes."], "A time."),
   (4, "ord-d1", O, ["Could you tell me exactly what you avoid?"], "Ask.")])

TEXT = {"front-desk.p-fix-e1", "restaurant-service.p-fix-e1", "reservations.p-fix-e1", "guest-complaints.p-fix-e1",
        "guest-requests.p-fix-e1"}
ALL = DESK + SERVE + BOOK + COMPLAIN + REQ
for q in ALL:  # short answers without full stops: capitals and punctuation don't matter
    if q["id"] in TEXT:
        for f in q["fields"]: f["format"] = "text"

if __name__ == "__main__":
    build(C, "formal-hotel", DESK + SERVE + BOOK)
    build(C, "formal-hotel-2", COMPLAIN + REQ)

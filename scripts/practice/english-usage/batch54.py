"""Say It Well, fifty-fourth batch: Unit 43 Work pack: shops and retail (helping shoppers, the till, returns
and exchanges, selling honestly, stock and the shop team). 24 questions per lesson; two of the six "fix" questions
are put-the-words-in-order.
Run: python3 scripts/practice/english-usage/batch54.py"""
import os, sys
os.environ["BANK_COURSE"] = "english-usage"
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, ".."))
sys.path.insert(0, HERE)
from bank import build
from batch1 import C
from batch17 import with_orders, O

X = ("x", "x", "x", "x")

SHOP = with_orders("helping-shoppers",
  [("greet", "A customer walks in. Best first line?", ("Hello! Can I help you find anything?", "Yes."), [("Tell, madam.", "Rough."), ("What you want?", "Rude."), ("Buy something?", "Pushy.")]),
   ("looking", "*Just looking, thanks.* Best reply?", ("No problem. I'm here if you need me.", "Yes."), [("But this is on offer!", "Pushy."), ("Why come in, then?", "Rude."), ("Okay, I'll follow you.", "Too much.")]),
   ("budget", "Softest way to ask about money?", ("Do you have a budget in mind?", "Yes."), [("How much money do you have?", "Too direct."), ("Cheap or costly?", "Not polite."), ("Tell your budget.", "Rough.")]),
   ("size", "Best question in a shoe shop?", ("What size do you usually take?", "Yes."), [("Your size?", "Short."), ("Big or small feet?", "Odd."), ("Guess your size.", "No.")]),
   ("stock", "None left in a size 10. Best reply?", ("I'm afraid we're out of stock in a 10, but more are coming on Friday.", "Yes."), [("Stock is not there.", "Say what you can do."), ("No 10.", "Rough."), ("Try a 9.", "Ask first.")]),
   ("benefit", "Which line turns a feature into a reason to buy?", ("It's light, so it's easy to carry.", "Yes."), [("It weighs 300 grams.", "A feature only."), ("It's the best.", "Not a reason."), ("Everyone buys it.", "Not a reason.")])],
  [("tap-e1", "Tap the rough line.", "[Tell, madam.] We have new stock.", "*Can I help you find anything?*"),
   ("tap-e2", "Tap the offer to help.", "No problem. [I'm here if you need me.]", "Offer."),
   ("tap-a1", "Tap the line that needs changing.", "Customer: Do you have it in grey? Assistant: [Stock is not there.]", "*I'm afraid we're out of stock in grey, but…*"),
   ("tap-a2", "Tap the offer to keep one.", "More are coming on Friday. [Shall I keep a pair for you?]", "Offer."),
   ("tap-d1", "Tap the pushy line.", "Customer: I'm not sure. Assistant: [Take this, it's the best.]", "Ask what they need."),
   ("tap-d2", "Tap the reason for the customer.", "The sole is soft, [so they're comfortable for long walks].", "*so* + what it means.")],
  [("sort-e", "Good shop-floor English or not?", ["good", "not good"], [("Can I help you find anything?", 0), ("Stock is not there.", 1), ("Let me check if we have it in a 9.", 0)], "Helpful."),
   ("sort-a", "Which step?", ["greet", "ask", "stock"], [("Hello! Can I help you?", 0), ("What will you use it for?", 1), ("Let me check if we have it.", 2)], "Steps."),
   ("sort-d", "Good or not?", ["good", "not good"], [("giving customers space", 0), ("following them round the shop", 1), ("offering to keep an item", 0), ("Take this, it's the best.", 1)], "Habits.")],
  [("fix-e1", "Type the missing word: a small room for trying on clothes. *the ___ room*", ["fitting"], "*fitting room*."),
   X,
   ("fix-a1", "Make it friendly and type it: *Tell, madam.* (start *Can I help*)", ["Can I help you find anything?", "Can I help you?", "Can I help you find something?"], "Friendly."),
   ("fix-a2", "Make it softer and type it: *What is your budget?* (start *Do you have*)", ["Do you have a budget in mind?"], "Softer."),
   X,
   ("fix-d2", "Offer something and type it: *Stock is not there.* (start *I'm afraid we're out of stock, but*)", ["I'm afraid we're out of stock, but we're getting more on Friday.", "I'm afraid we're out of stock, but more are coming on Friday.", "I'm afraid we're out of stock, but we can order one for you."], "An option.")],
  [("short-e", 2, "What should you ask before showing a product? [2]", "What the customer will use it for.\nWhether they have a budget in mind, and their size."),
   ("short-a", 2, "What do you say when something is out of stock? [2]", "Say politely that it's out of stock in that size.\nSay when more are coming and offer to keep one."),
   ("short-d", 3, "Give three habits of a good shop assistant. [3]", "Greet customers, then give them space to look.\nAsk what they need before showing products.\nDescribe what a product does for them, honestly.")],
  [(1, "ord-e2", O, ["Can I help you find anything?"], "Greeting."),
   (4, "ord-d1", O, ["Do you have a budget in mind?"], "Softer.")])

TILL = with_orders("at-the-till",
  [("pay", "Best way to ask how someone will pay?", ("How would you like to pay: cash, card or UPI?", "Yes."), [("Cash or what?", "Rough."), ("Pay.", "Rude."), ("Only cash?", "Unclear.")]),
   ("change", "Best way to give change?", ("Count it back into their hand.", "Yes."), [("Throw it on the counter.", "Rude."), ("Keep it.", "No."), ("Say nothing.", "Count it.")]),
   ("nochange", "You have no change for ₹2,000. You say:", ("I'm sorry, I don't have change. Do you have anything smaller?", "Yes."), [("Change is not there.", "No option."), ("Give exact amount.", "Rough."), ("Go away.", "Rude.")]),
   ("failed", "A card payment fails. Best reply?", ("I'm sorry, the payment hasn't gone through. Would you like to try again?", "Yes."), [("Card declined! No balance?", "Embarrassing."), ("Your card is bad.", "Blaming."), ("Give another card fast.", "Rough.")]),
   ("pending", "UPI shows *pending*. You say:", ("Let's wait a minute before you pay again.", "Yes."), [("Pay again now.", "Charged twice?"), ("It failed, pay cash.", "Wait first."), ("Your bank is useless.", "Rude.")]),
   ("bogof", "*Buy one, get one free* means:", ("you pay for one and get two", "Yes."), [("everything is free", "No."), ("you must buy two", "Not quite."), ("half price on one", "No.")])],
  [("tap-e1", "Tap the total.", "[That's ₹1,240, please.] How would you like to pay?", "Total."),
   ("tap-e2", "Tap the question about paying.", "That's ₹500. [How would you like to pay?]", "Payment."),
   ("tap-a1", "Tap the line that needs changing.", "Customer: Here's ₹2,000. Cashier: [Change is not there.]", "*I'm sorry, I don't have change for ₹2,000.*"),
   ("tap-a2", "Tap the comment you must never make.", "The card hasn't worked. [No balance?]", "Never comment on someone's money."),
   ("tap-d1", "Tap the reason not to pay again yet.", "Let's wait a minute, [so you aren't charged twice].", "Reason."),
   ("tap-d2", "Tap the reason to keep the receipt.", "Here's your receipt. [Keep it in case you need to return anything.]", "Reason.")],
  [("sort-e", "Good till English or not?", ["good", "not good"], [("How would you like to pay?", 0), ("Give exact amount.", 1), ("Here's your change.", 0)], "Polite."),
   ("sort-a", "Which part?", ["total", "payment", "after"], [("That's ₹1,240, please.", 0), ("Cash, card or UPI?", 1), ("Here's your receipt.", 2)], "Order."),
   ("sort-d", "Good or not?", ["good", "not good"], [("saying a failed payment quietly", 0), ("Card declined! No balance?", 1), ("counting change back", 0), ("throwing change on the counter", 1)], "Habits.")],
  [("fix-e1", "Type the word: a shop card that collects points. *a ___ card*", ["loyalty"], "*loyalty card*."),
   X,
   ("fix-a1", "Make it polite and type it: *Give exact amount.* (start *Do you have*)", ["Do you have anything smaller?", "Do you have anything smaller, please?", "Do you have the exact amount?"], "Polite."),
   ("fix-a2", "Make it kind and type it: *Card is not working, give another.* (start *I'm sorry, the payment*)", ["I'm sorry, the payment hasn't gone through. Would you like to try again?", "I'm sorry, the payment hasn't gone through.", "I'm sorry, the payment didn't go through. Would you like to try again?"], "Kind."),
   X,
   ("fix-d2", "Explain the offer and type it: (20% off ₹1,000; start *There's 20% off*)", ["There's 20% off this week, so it's ₹800 instead of ₹1,000.", "There's 20% off, so it's ₹800.", "There's 20% off this week, so it's ₹800."], "Clear.")],
  [("short-e", 2, "What should you say when a card payment fails? [2]", "Say quietly that it hasn't gone through.\nOffer to try again or another way to pay."),
   ("short-a", 2, "Why wait when UPI shows pending? [2]", "The money may still go through in a minute.\nPaying again could charge the customer twice."),
   ("short-d", 3, "Give three habits of a good cashier. [3]", "Give the total clearly and ask how they'll pay.\nCount change back into the customer's hand.\nNever comment on a customer's money or card.")],
  [(1, "ord-e2", O, ["How would you like to pay?"], "Payment."),
   (4, "ord-d1", O, ["Here's your receipt."], "Receipt.")])

RET = with_orders("returns-exchanges",
  [("first", "A customer brings something back. First question?", ("Do you have the receipt?", "Yes."), [("Why did you buy it?", "Odd."), ("Did you break it?", "Accusing."), ("No returns.", "Check the policy.")]),
   ("choice", "After checking the receipt, ask:", ("Would you like an exchange or a refund?", "Yes."), [("Do you want nothing?", "No."), ("Are you sure?", "Not helpful."), ("Go to another shop.", "Rude.")]),
   ("warranty", "A *warranty* is:", ("a promise to repair or replace a faulty product for a time", "Yes."), [("a receipt", "No."), ("a discount", "No."), ("a return policy for any reason", "Not quite.")]),
   ("faulty", "A faulty item under warranty. You offer:", ("a repair or a replacement", "Yes."), [("nothing", "It's covered."), ("blame", "Never."), ("a new one at full price", "Covered.")]),
   ("time", "How long a refund takes should be said:", ("clearly, like five to seven working days", "Yes."), [("never", "Say it."), ("vaguely: *some days*", "Be exact."), ("only if asked twice", "Say it.")]),
   ("faulty-word", "*Faulty* means:", ("not working properly", "Yes."), [("expensive", "No."), ("on sale", "No."), ("new", "No.")])],
  [("tap-e1", "Tap the first question.", "[Do you have the receipt?] What's the problem with it?", "First."),
   ("tap-e2", "Tap the choice.", "[Would you like an exchange or a refund?]", "Choice."),
   ("tap-a1", "Tap the accusation.", "Customer: It broke. Assistant: [You must have dropped it.]", "Never accuse."),
   ("tap-a2", "Tap the option after the no.", "I'm afraid we can't refund it, [but we can offer an exchange].", "Option."),
   ("tap-d1", "Tap the blunt rule.", "Customer: I've lost the receipt. Assistant: [No receipt, no return.]", "*I'm afraid…, but…*"),
   ("tap-d2", "Tap the time.", "The refund will go back to your card [within five to seven working days].", "Time.")],
  [("sort-e", "Good returns English or not?", ["good", "not good"], [("Do you have the receipt?", 0), ("You must have broken it.", 1), ("We can exchange it.", 0)], "Calm."),
   ("sort-a", "Exchange, refund or repair?", ["exchange", "refund", "repair"], [("a different size", 0), ("money back", 1), ("fixed and returned", 2)], "Options."),
   ("sort-d", "Good or not?", ["good", "not good"], [("explaining the policy simply", 0), ("No receipt, no return.", 1), ("asking a manager", 0), ("Return back.", 1)], "Habits.")],
  [("fix-e1", "Type the word: swap an item for another one.", ["exchange"], "*exchange*."),
   X,
   ("fix-a1", "Correct it and type it: *I want to return back this.* (start *I'd like to return*)", ["I'd like to return this.", "I'd like to return this, please."], "*return*, not *return back*."),
   ("fix-a2", "Make it helpful and type it: *No receipt, no return.* (start *I'm afraid*)", ["I'm afraid we can't refund it without a receipt, but we can offer an exchange.", "I'm afraid we can't refund it without a receipt.", "I'm afraid we can't refund it without a receipt, but we can exchange it."], "Helpful."),
   X,
   ("fix-d2", "Offer the warranty and type it: (start *It's under warranty, so*)", ["It's under warranty, so we can repair it or replace it.", "It's under warranty, so we can repair or replace it.", "It's under warranty, so we can replace it."], "Warranty.")],
  [("short-e", 2, "What should you ask when a customer returns something? [2]", "Whether they have the receipt and what the problem is.\nWhether they'd like an exchange or a refund."),
   ("short-a", 2, "How do you say no to a return politely? [2]", "Say I'm afraid we can't, with the reason.\nSay what you can do, or ask your manager."),
   ("short-d", 3, "How should you reply to an email about a faulty item? [3]", "Thank the customer and say you're sorry it's faulty.\nGive the options your policy allows, like a replacement.\nSay what to bring and how long a refund takes.")],
  [(1, "ord-e2", O, ["Do you have the receipt?"], "First."),
   (4, "ord-d1", O, ["We can exchange it for you."], "Option.")])

SELL = with_orders("selling-honestly",
  [("compare", "Best way to compare two phones?", ("This one has the better camera; that one has the bigger battery.", "Yes."), [("This is the best, take it.", "Pushy."), ("Both are same.", "Not helpful."), ("Take the costly one.", "Pushy.")]),
   ("ask", "After comparing, you ask:", ("Which matters more to you?", "Yes."), [("Are you buying or not?", "Pushy."), ("Nothing", "Ask."), ("Why so slow?", "Rude.")]),
   ("extra", "How many extras should you suggest?", ("one useful one, once", "Yes."), [("as many as possible", "Pushy."), ("three every time", "Too many."), ("none ever", "One is fine.")]),
   ("emi", "With instalments, you should say:", ("the monthly amount and the total", "Yes."), [("only the monthly amount", "Give the total."), ("nothing", "Explain."), ("*it's cheap*", "Be exact.")]),
   ("splash", "*Splash-resistant* means:", ("safe from a few drops, but not waterproof", "Yes."), [("you can swim with it", "No."), ("it can't get wet at all", "Not quite."), ("it floats", "No.")]),
   ("unsure", "You don't know a product's battery life. You say:", ("Let me check the specifications.", "Yes."), [("Two days, I think.", "A guess."), ("Forever.", "Not true."), ("It's good.", "Vague.")])],
  [("tap-e1", "Tap the pushy line.", "Customer: Which one? Assistant: [This is the best, take it.]", "Compare, then ask."),
   ("tap-e2", "Tap the question.", "Both are good. [Which matters more to you?]", "Question."),
   ("tap-a1", "Tap the word that makes the extra clear.", "A screen guard is ₹299, but it's [optional].", "Optional."),
   ("tap-a2", "Tap what the warranty doesn't cover.", "It covers faults, but not [accidental damage].", "Not covered."),
   ("tap-d1", "Tap the false claim.", "It's splash-resistant, so [you can swim with it].", "Not waterproof."),
   ("tap-d2", "Tap the total.", "Six instalments of ₹2,600, [so ₹15,600 in total].", "Total.")],
  [("sort-e", "Honest selling or not?", ["honest", "not honest"], [("It's optional.", 0), ("It will never break.", 1), ("Let me check the specifications.", 0)], "True."),
   ("sort-a", "Which part?", ["compare", "extra", "warranty"], [("better camera; bigger battery", 0), ("a screen guard, optional", 1), ("covers faults, not damage", 2)], "Parts."),
   ("sort-d", "Good or not?", ["good", "not good"], [("giving the EMI total", 0), ("only the monthly amount", 1), ("accepting *No, thanks*", 0), ("pushing three extras", 1)], "Habits.")],
  [("fix-e1", "Type the word: one of several payments. *six monthly ___*", ["instalments"], "*instalments*."),
   X,
   ("fix-a1", "Make it honest and type it: *This is the best, take it.* (start *They're both good*)", ["They're both good. Which matters more to you?", "They're both good, so it depends on what you need.", "They're both good phones. Which matters more to you?"], "Fair."),
   ("fix-a2", "Make the claim true and type it: *It's waterproof.* (start *It's splash-resistant*)", ["It's splash-resistant, but not waterproof.", "It's splash-resistant, but it isn't waterproof."], "True."),
   X,
   ("fix-d2", "Say it politely and type it: *Rate is fixed, no discount.* (start *I'm afraid*)", ["I'm afraid the price is fixed.", "I'm afraid the price is fixed, but there's a free cover with it this week.", "I'm afraid the price is fixed, but this week there's a free cover with it."], "Polite.")],
  [("short-e", 2, "How do you help a customer choose between two products? [2]", "Give a good point for each product, fairly.\nAsk which matters more to them."),
   ("short-a", 2, "What should you say about a warranty? [2]", "How long it lasts and what faults it covers.\nWhat it doesn't cover, like accidental damage."),
   ("short-d", 3, "Give three rules for selling honestly. [3]", "Compare fairly and let the customer decide.\nSuggest one optional extra and accept no.\nOnly claim what's true, and check if unsure.")],
  [(1, "ord-e2", O, ["Which matters more to you?"], "Question."),
   (4, "ord-d1", O, ["It's splash-resistant, but not waterproof."], "True.")])

TEAM = with_orders("shop-team",
  [("low", "*Running low* means:", ("almost finished", "Yes."), [("on a low shelf", "No."), ("cheap", "No."), ("running away", "No.")]),
   ("short", "A *short delivery* is:", ("fewer items than ordered", "Yes."), [("a quick delivery", "No."), ("small boxes", "No."), ("a late delivery", "Not quite.")]),
   ("message", "A good stock message to a manager says:", ("what, how many, and what you suggest", "Yes."), [("Stock is over.", "Vague."), ("only *problem*", "Vague."), ("nothing until asked", "Tell them.")]),
   ("expiry", "Yoghurt has passed its expiry date. You:", ("take it off the shelf and tell your manager", "Yes."), [("sell it quickly", "Never."), ("hide it at the back", "No."), ("eat it", "No.")]),
   ("swap", "Best way to ask to swap a shift?", ("Could I swap my Saturday shift with Meera's Sunday? She's agreed.", "Yes."), [("Change my shift.", "Rough."), ("I won't come Saturday.", "Ask."), ("Meera will come, okay?", "Ask first.")]),
   ("steal", "You suspect shoplifting. You:", ("tell your manager or security quietly", "Yes."), [("shout at the customer", "Never."), ("grab their bag", "Unsafe."), ("announce it", "No.")])],
  [("tap-e1", "Tap the vague line.", "Hi Priya, [stock is over].", "*We're out of…*"),
   ("tap-e2", "Tap the number.", "We're down to [four bags] of rice.", "A number."),
   ("tap-a1", "Tap the suggestion.", "We sell twenty a week. [Shall I order thirty more?]", "Suggestion."),
   ("tap-a2", "Tap the line that needs changing.", "[Delivery came less.] Please check.", "*The delivery was short.*"),
   ("tap-d1", "Tap what you've already done.", "The boxes were damaged, so [I've kept them aside and taken photos].", "Action."),
   ("tap-d2", "Tap the unsafe action.", "I saw a man take a pen, so [I grabbed his bag].", "Tell your manager quietly.")],
  [("sort-e", "Clear or not clear?", ["clear", "not clear"], [("We're down to four bags.", 0), ("Stock is over.", 1), ("The delivery was short.", 0)], "Exact."),
   ("sort-a", "Which word?", ["running low", "out of stock", "short delivery"], [("two left", 0), ("none left", 1), ("32 of 40 arrived", 2)], "Stock words."),
   ("sort-d", "Good or not?", ["good", "not good"], [("noting a problem on the delivery note", 0), ("accusing a customer", 1), ("putting a sign by a spill", 0), ("Change my shift.", 1)], "Habits.")],
  [("fix-e1", "Type the two words: almost finished. *We're ___ ___ on milk.*", ["running low"], "*running low*."),
   X,
   ("fix-a1", "Make it clear and type it: *Delivery came less.* (start *The delivery was*)", ["The delivery was short.", "The delivery was short today."], "Clear."),
   ("fix-a2", "Ask politely and type it: *Change my shift.* (start *Could I swap*)", ["Could I swap my shift with Meera?", "Could I swap my Saturday shift with Meera's Sunday shift?", "Could I swap my shift?"], "Polite."),
   X,
   ("fix-d2", "Add a number and a suggestion and type it: *Rice stock is over.* (start *We're down to four bags*)", ["We're down to four bags of rice. Shall I order thirty more?", "We're down to four bags of rice. Shall I order more?", "We're down to four bags. Shall I order thirty more?"], "Exact.")],
  [("short-e", 2, "What should a stock message to your manager include? [2]", "What is low or missing, and how many are left.\nWhat you suggest, like ordering more."),
   ("short-a", 2, "What do you do about a short or damaged delivery? [2]", "Note it on the delivery note and take photos.\nReport it to your manager with the numbers."),
   ("short-d", 3, "What should you do if you suspect shoplifting? [3]", "Don't accuse the customer or touch their bag.\nStay calm and keep yourself safe.\nTell your manager or security quietly.")],
  [(1, "ord-e2", O, ["The delivery was short."], "Clear."),
   (4, "ord-d1", O, ["Shall I order thirty more?"], "Suggestion.")])

TEXT = {"helping-shoppers.p-fix-e1", "at-the-till.p-fix-e1", "returns-exchanges.p-fix-e1", "selling-honestly.p-fix-e1",
        "shop-team.p-fix-e1"}
ALL = SHOP + TILL + RET + SELL + TEAM
for q in ALL:  # short answers without full stops: capitals and punctuation don't matter
    if q["id"] in TEXT:
        for f in q["fields"]: f["format"] = "text"

if __name__ == "__main__":
    build(C, "formal-retail", SHOP + TILL + RET)
    build(C, "formal-retail-2", SELL + TEAM)

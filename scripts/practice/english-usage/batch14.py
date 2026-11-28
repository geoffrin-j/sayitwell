"""Say It Well, fourteenth batch (Unit 15, Say it better): 15.4 Saying, thinking and doing
(better than "said", opinions and how sure you are, stronger everyday verbs). 24 questions per lesson.
Run: python3 scripts/practice/english-usage/batch14.py"""
import os, sys
os.environ["BANK_COURSE"] = "english-usage"
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, ".."))
sys.path.insert(0, HERE)
from bank import build
from batch1 import C
from batch3 import pair

SAID = pair("said-words",
  [("mention", "Which is correct?", ("He mentioned the meeting.", "Yes: no *about*."), [("He mentioned about the meeting.", "No *about* after *mention*."), ("He mentioned on the meeting.", "No *on*."), ("He mentioned to the meeting.", "Not correct here.")]),
   ("reply", "Which is correct?", ("Please reply to my email.", "Yes: *reply to*."), [("Please reply my email.", "Needs *to*."), ("Please reply for my email.", "*reply to*."), ("Please reply on my email.", "*reply to*.")]),
   ("remind", "Which is correct?", ("Remind me to buy milk.", "Yes: remind + person + to."), [("Remind me buying milk.", "remind + person + *to*."), ("Remind to me buy milk.", "Wrong order."), ("Remind me for buy milk.", "remind + person + *to*.")]),
   ("pointed", "In a meeting, Joseph drew attention to a fact: the price had gone up. Best verb?", ("pointed out", "Yes."), [("denied", "That means said it wasn't true."), ("promised", "That means said he'd surely do it."), ("complained", "That means said he was unhappy.")]),
   ("claimed", "Which verb suggests you don't fully believe the speaker?", ("claimed", "Yes: *He claimed he was ill.*"), [("confirmed", "That means said it was definite."), ("explained", "That means made it clear."), ("added", "That means said one more thing.")]),
   ("insist", "Which is correct?", ("She insisted on paying for dinner.", "Yes: *insist on* + -ing."), [("She insisted to pay for dinner.", "*insist on* + -ing."), ("She insisted for paying dinner.", "*insist on*."), ("She insisted me to pay for dinner.", "Not correct.")])],
  [("tap-e1", "Tap the extra word.", "Ravi mentioned [about] his new job.", "*mentioned his new job*."),
   ("tap-e2", "Tap the place where a word is missing.", "I'll reply [you] tonight.", "*reply to you*."),
   ("tap-a1", "Tap the wrong word.", "The doctor suggested [me] to walk every day.", "*suggested that I walk* / *suggested walking*."),
   ("tap-a2", "Tap the wrong word.", "Could you explain [me] how this works?", "*explain to me how…*"),
   ("tap-d1", "Tap the verb that doesn't fit: Amma just told you dinner is ready.", "Amma [claimed] that dinner was ready.", "Just *said* / *told me*: claimed suggests doubt."),
   ("tap-d2", "Tap the verb that doesn't fit: he said sorry for breaking it.", "He [denied] that he had broken the vase and said sorry.", "*admitted*.")],
  [("sort-e", "Correct or wrong?", ["Correct", "Wrong"], [("She mentioned it.", 0), ("She mentioned about it.", 1), ("Reply to me.", 0)], "mention it; reply to."),
   ("sort-a", "Which verb fits?", ["admitted", "denied", "promised"], [("said it was his fault", 0), ("said it wasn't true", 1), ("said he would surely do it", 2)], "Matching meanings."),
   ("sort-d", "Correct or wrong?", ["Correct", "Wrong"], [("He suggested leaving.", 0), ("He suggested me to leave.", 1), ("She insisted on helping.", 0), ("She explained me it.", 1)], "suggest + -ing; insist on; explain it to me.")],
  [("fix-e1", "Correct the sentence and type it: *Please reply me today.*", ["Please reply to me today.", "Please reply today."], "*reply to*."),
   ("fix-e2", "Correct the sentence and type it: *He mentioned about the problem.*", ["He mentioned the problem."], "No *about*."),
   ("fix-a1", "Correct the sentence and type it: *Can you explain me the rules?*", ["Can you explain the rules to me?", "Could you explain the rules to me?"], "*explain the rules to me*."),
   ("fix-a2", "Correct the sentence and type it: *She suggested me to rest.*", ["She suggested that I rest.", "She suggested that I should rest.", "She suggested I rest.", "She suggested I should rest.", "She suggested resting.", "She advised me to rest."], "*suggested that I rest* / *advised me to rest*."),
   ("fix-d1", "Correct the sentence and type it: *My father insisted to drive me.*", ["My father insisted on driving me.", "My father insisted that he drive me.", "My father insisted that he would drive me."], "*insist on* + -ing."),
   ("fix-d2", "Report it with a sharper verb and type it: *Meena said, \"Don't forget to lock the door.\"* (Meena … me …)", ["Meena reminded me to lock the door.", "Meena told me to lock the door.", "Meena told me not to forget to lock the door."], "*remind* + person + *to*.")],
  [("short-e", 2, "Why is *She mentioned about the trip* wrong? Correct it. [2]", "Mention takes its object directly, with no about.\nSay: She mentioned the trip."),
   ("short-a", 2, "What is the difference between *admitted* and *claimed*? [2]", "Admitted means agreed that something bad was true, like a mistake.\nClaimed means said it was true, but you're not sure it is."),
   ("short-d", 3, "Give the correct pattern for *suggest* and *explain*, with an example and a common wrong form of each. [3]", "Suggest takes -ing or that: She suggested taking the bus.\nNever suggested me to take the bus.\nExplain it to someone: He explained the plan to me, never explained me the plan.")])

OPINION = pair("opinion-words",
  [("agree", "Which is correct?", ("I agree with Asha.", "Yes."), [("I am agree with Asha.", "No *am*."), ("I am agreeing with Asha.", "Not used like this."), ("I agreed to Asha.", "*agree with* a person.")]),
   ("view", "Most natural for your opinion in a formal meeting?", ("In my view, we should wait.", "Yes."), [("According to me, we should wait.", "*According to* is for others."), ("As per me, we should wait.", "Not standard."), ("To my opinion, we should wait.", "*In my opinion*.")]),
   ("soft", "Softest way to suggest a change to a colleague's slide?", ("Perhaps we could make the font bigger?", "Yes."), [("Make the font bigger.", "An order."), ("The font is wrong.", "Blunt."), ("You must make the font bigger.", "Too strong.")]),
   ("doubt", "*I doubt he'll come* means:", ("You think he probably won't come.", "Yes."), [("You think he will come.", "Opposite."), ("You're certain he'll come.", "No."), ("You have a question about him.", "That's Indian English *doubt*.")]),
   ("once", "Which says the opinion once?", ("In my opinion, the hall is too small.", "Yes."), [("In my opinion, I think the hall is too small.", "Two phrases."), ("Personally, in my view, the hall is too small.", "Two phrases."), ("I think, in my opinion, the hall is too small.", "Two phrases.")]),
   ("sure", "You checked the timetable: the bus leaves at 7:10. Best?", ("I'm certain the bus leaves at 7:10.", "Yes: you checked."), [("I suspect the bus leaves at 7:10.", "Too weak for a fact you checked."), ("I doubt the bus leaves at 7:10.", "That means you think it doesn't."), ("According to me, the bus leaves at 7:10.", "Not natural.")])],
  [("tap-e1", "Tap the extra word.", "I [am] agree with your idea.", "*I agree*."),
   ("tap-e2", "Tap the words to change.", "[According to me], the film was too long.", "*In my opinion*."),
   ("tap-a1", "Tap the extra phrase.", "In my opinion, [I think] we need a bigger room.", "One opinion phrase is enough."),
   ("tap-a2", "Tap the extra word.", "I think [so] that she will win.", "*I think (that) she will win*."),
   ("tap-d1", "Tap the word that is too sure for a guess.", "I haven't checked, but I'm [certain] it's on Friday.", "*I think* / *I suspect*."),
   ("tap-d2", "Tap the word that is too weak for a fact you checked.", "I've just looked at the ticket and I [suspect] we're in coach B4.", "*I'm sure* / *We're in B4*.")],
  [("sort-e", "Natural or not?", ["natural", "not natural"], [("In my view…", 0), ("According to me…", 1), ("I'd say…", 0)], "According to is for others."),
   ("sort-a", "Less sure or more sure?", ["less sure", "more sure"], [("I doubt it.", 0), ("I'm fairly sure.", 1), ("I'm not sure.", 0), ("I'm certain.", 1)], "The certainty ladder."),
   ("sort-d", "Soft or blunt?", ["soft", "blunt"], [("Perhaps we could start later?", 0), ("Start later.", 1), ("It might be better to wait.", 0), ("Your plan is wrong.", 1)], "Soft suggestions are easier to accept.")],
  [("fix-e1", "Correct the sentence and type it: *I am agree.*", ["I agree."], "No *am*."),
   ("fix-e2", "Correct the sentence and type it: *According to me, it's too expensive.*", ["In my opinion, it's too expensive.", "In my view, it's too expensive.", "I think it's too expensive.", "I'd say it's too expensive.", "Personally, I think it's too expensive."], "*In my opinion*."),
   ("fix-a1", "Say the opinion once and type it: *In my opinion, I think the test was easy.*", ["In my opinion, the test was easy.", "I think the test was easy.", "In my view, the test was easy."], "One phrase."),
   ("fix-a2", "Correct the sentence and type it: *I think so that he is right.*", ["I think that he is right.", "I think he is right.", "I think he's right.", "I think that he's right."], "No *so*."),
   ("fix-d1", "Make it a soft suggestion and type it: *Move the meeting to Friday.*", ["Perhaps we could move the meeting to Friday?", "Perhaps we could move the meeting to Friday.", "Could we move the meeting to Friday?", "It might be better to move the meeting to Friday.", "I wonder if we could move the meeting to Friday.", "Maybe we could move the meeting to Friday?"], "*Perhaps we could…?*"),
   ("fix-d2", "Make it less certain and type it: *The shop is definitely closed on Sundays.* (you're guessing)", ["I think the shop is closed on Sundays.", "I suspect the shop is closed on Sundays.", "I think the shop's closed on Sundays.", "I'm not sure, but I think the shop is closed on Sundays.", "The shop might be closed on Sundays."], "Match how sure you sound to what you know.")],
  [("short-e", 2, "Give two ways to give an opinion other than *I think*. [2]", "In my view, … or In my opinion, …\nI'd say … (or It seems to me that …, Personally, …)."),
   ("short-a", 2, "Why is *According to me* not used for your own opinion? What should you say? [2]", "According to is used for other people and sources, like According to the report.\nFor yourself, say In my opinion or In my view."),
   ("short-d", 3, "Why should you match how sure you sound to what you know? Give a weak and a strong example. [3]", "Sounding certain about a guess can mislead people or sound rude.\nFor a guess: I suspect the shop closes at nine.\nFor a fact you checked: I'm certain the train leaves at 7:10.")])

VERBS = pair("verb-words",
  [("receive", "Most precise in an email: *I got your letter on Monday.*", ("I received your letter on Monday.", "Yes."), [("I earned your letter on Monday.", "*Earn* is for money."), ("I reached your letter on Monday.", "*Reach* is for places."), ("I obtained your letter on Monday.", "Odd.")]),
   ("commute", "You travel from Aluva to Kakkanad for work every day. You:", ("commute", "Yes."), [("browse", "That's for shops and websites."), ("glance", "That's a quick look."), ("postpone", "That's move later.")]),
   ("reach", "Which is correct?", ("We reached Chennai at noon.", "Yes: no *to*."), [("We reached to Chennai at noon.", "No *to*."), ("We reached at Chennai at noon.", "No *at*."), ("We reached in Chennai at noon.", "No *in*.")]),
   ("cope", "Which is correct?", ("She coped with the pressure.", "Yes."), [("She coped up with the pressure.", "No *up*."), ("She coped up the pressure.", "Not correct."), ("She coped on the pressure.", "*cope with*.")]),
   ("glance", "You looked at your watch for one second. You:", ("glanced at it", "Yes: a quick look."), [("stared at it", "That's a long look."), ("examined it", "That's a careful look."), ("browsed it", "That's for shops and websites.")]),
   ("plain", "In a chat with a friend, which is most natural?", ("I'll get us some tea.", "Yes: *get* is fine in speech."), [("I'll obtain us some tea.", "Too grand for a chat."), ("I'll procure us some tea.", "Too grand."), ("I'll acquire us some tea.", "Too grand.")])],
  [("tap-e1", "Tap the extra word.", "I appreciate [for] your help.", "*appreciate your help*."),
   ("tap-e2", "Tap the extra word.", "How will you cope [up] with two jobs?", "*cope with*."),
   ("tap-a1", "Tap the extra word.", "We reached [to] the office by nine.", "*reached the office*."),
   ("tap-a2", "Tap the wrong word.", "Sorry, I'm [getting] late; I'll be there soon.", "*running late*."),
   ("tap-d1", "Tap the wrong word.", "Could you clarify [me] the new process?", "*clarify the new process (for me)*."),
   ("tap-d2", "Tap the verb that doesn't fit: a long look.", "He [glanced] at the painting for ten minutes.", "*stared* / *looked*.")],
  [("sort-e", "Which verb fits?", ["earn", "reach", "receive"], [("money for work", 0), ("a place", 1), ("an email", 2)], "Precise verbs for get."),
   ("sort-a", "Correct or wrong?", ["Correct", "Wrong"], [("I appreciate your help.", 0), ("I appreciate for your help.", 1), ("We reached Pune.", 0)], "No for; no to."),
   ("sort-d", "Natural or a bit much in a chat?", ["natural", "a bit much"], [("I'll get some snacks.", 0), ("I'll procure some snacks.", 1), ("I'm heading home.", 0), ("I'm proceeding to my residence.", 1)], "Plain verbs in speech.")],
  [("fix-e1", "Correct the sentence and type it: *I appreciate for your help.*", ["I appreciate your help.", "I really appreciate your help."], "No *for*."),
   ("fix-e2", "Correct the sentence and type it: *We reached to the airport late.*", ["We reached the airport late.", "We arrived at the airport late.", "We got to the airport late."], "No *to*."),
   ("fix-a1", "Correct the sentence and type it: *I can't cope up with this heat.*", ["I can't cope with this heat."], "No *up*."),
   ("fix-a2", "Use one verb for *get money for work* and type the sentence: *She gets ₹50,000 a month.*", ["She earns ₹50,000 a month.", "She earns 50,000 rupees a month."], "*earns*."),
   ("fix-d1", "Rewrite in international English and type it: *Sorry, I'm getting late.*", ["Sorry, I'm running late.", "Sorry, I'm late.", "Sorry, I'm going to be late.", "Sorry, I'll be late."], "*running late*."),
   ("fix-d2", "Correct the sentence and type it: *Kindly clarify me the deadline.*", ["Could you clarify the deadline?", "Could you clarify the deadline for me?", "Please clarify the deadline.", "Please could you clarify the deadline?", "Could you please clarify the deadline?"], "*clarify the deadline*.")],
  [("short-e", 2, "Give two precise verbs for *get*, with an example of each. [2]", "Earn, for money: She earns ₹30,000 a month.\nReceive, for things sent: I received your email (or reach, for places)."),
   ("short-a", 2, "When is *get* better than a precise verb? [2]", "In everyday speech, get is natural and never wrong.\nA grand verb like obtain sounds odd in a chat: I'll get some tea."),
   ("short-d", 3, "Correct these three: *appreciate for your help*, *cope up with*, *reached to Delhi*. [3]", "Appreciate your help (no for).\nCope with (no up).\nReached Delhi (no to).")])

if __name__ == "__main__":
    build(C, "say-verbs", SAID + OPINION + VERBS)

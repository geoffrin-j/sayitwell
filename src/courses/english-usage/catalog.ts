/**
 * General English: how the language works in everyday use, outside the exam ladder (docs/english.md). Short lessons,
 * one confusable set each (say/tell/ask, can/may, have/has, its/it's…), in the notes-then-workshop style, with
 * device-marked practice. Lessons not written yet are in `upcoming`.
 *
 * Only build tools import this file (scripts/manifest.mjs). To add a topic, import it here, add it to its
 * chapter's `topics` list and remove its title from `upcoming`.
 */
import type { Chapter } from "./schema";
import { wordOrder } from "./chapters/basics-sentences/word-order";
import { beVerbs } from "./chapters/basics-sentences/be-verbs";
import { plurals } from "./chapters/basics-sentences/plurals";
import { simpleTenses } from "./chapters/basics-tenses/simple-tenses";
import { questionsNegatives } from "./chapters/basics-tenses/questions-negatives";
import { pronouns } from "./chapters/about-you/pronouns";
import { introduceYourself } from "./chapters/about-you/introduce-yourself";
import { phrasalWork } from "./chapters/phrasal-verbs/phrasal-work";
import { phrasalDaily } from "./chapters/phrasal-verbs/phrasal-daily";
import { formalCasual } from "./chapters/tone-words/formal-casual";
import { workWords } from "./chapters/tone-words/work-words";
import { bigNumbers } from "./chapters/numbers-money/big-numbers";
import { moneyPercent } from "./chapters/numbers-money/money-percent";
import { dates } from "./chapters/dates-times/dates";
import { times } from "./chapters/dates-times/times";
import { sayTellAsk } from "./chapters/speaking-verbs/say-tell-ask";
import { speakTalk } from "./chapters/speaking-verbs/speak-talk";
import { doMake } from "./chapters/everyday-verbs/do-make";
import { bringTake } from "./chapters/everyday-verbs/bring-take";
import { borrowLend } from "./chapters/everyday-verbs/borrow-lend";
import { learnTeach } from "./chapters/everyday-verbs/learn-teach";
import { riseRaise } from "./chapters/look-alike-verbs/rise-raise";
import { lieLay } from "./chapters/look-alike-verbs/lie-lay";
import { beAbleTo } from "./chapters/ability-permission/be-able-to";
import { mustHaveTo } from "./chapters/obligation-advice/must-have-to";
import { shouldOught } from "./chapters/obligation-advice/should-ought";
import { isAre } from "./chapters/have-has/is-are";
import { eachEvery } from "./chapters/tricky-subjects/each-every";
import { groupNouns } from "./chapters/tricky-subjects/group-nouns";
import { thereIsAre } from "./chapters/tricky-subjects/there-is-are";
import { aAn } from "./chapters/articles/a-an";
import { aThe } from "./chapters/articles/a-the";
import { noArticle } from "./chapters/articles/no-article";
import { inOnAtTime } from "./chapters/prepositions/time";
import { inOnAtPlace } from "./chapters/prepositions/place";
import { forSince } from "./chapters/prepositions/for-since";
import { muchMany } from "./chapters/quantities/much-many";
import { lessFewer } from "./chapters/quantities/less-fewer";
import { fewLittle } from "./chapters/quantities/few-little";
import { presentSimpleContinuous } from "./chapters/present-past/present-simple-continuous";
import { pastPresentPerfect } from "./chapters/present-past/past-present-perfect";
import { willGoingTo } from "./chapters/future-forms/will-going-to";
import { usedTo } from "./chapters/future-forms/used-to";
import { returnBack } from "./chapters/extra-words/return-back";
import { discussAbout } from "./chapters/extra-words/discuss-about";
import { phraseMistakes } from "./chapters/mixed-expressions/phrase-mistakes";
import { questionTags } from "./chapters/indian-questions/question-tags";
import { questionOrder } from "./chapters/indian-questions/question-order";
import { emphasisWords } from "./chapters/indian-meanings/emphasis-words";
import { differentMeanings } from "./chapters/indian-meanings/different-meanings";
import { commaSplices } from "./chapters/sentence-punctuation/comma-splices";
import { commas } from "./chapters/sentence-punctuation/commas";
import { possessiveApostrophes } from "./chapters/apostrophes-marks/possessive-apostrophes";
import { colonsSemicolons } from "./chapters/apostrophes-marks/colons-semicolons";
import { fragments } from "./chapters/sentence-errors/fragments";
import { doubleNegatives } from "./chapters/sentence-errors/double-negatives";
import { whoWhichThat } from "./chapters/clauses-structure/who-which-that";
import { misplacedParallel } from "./chapters/clauses-structure/misplaced-parallel";
import { vW } from "./chapters/pron-sounds/v-w";
import { thSounds } from "./chapters/pron-sounds/th-sounds";
import { vowelPairs } from "./chapters/pron-sounds/vowel-pairs";
import { edEndings } from "./chapters/pron-rhythm/ed-endings";
import { wordStress } from "./chapters/pron-rhythm/word-stress";
import { emails } from "./chapters/work-writing/emails";
import { politeRequests } from "./chapters/work-writing/polite-requests";
import { callsMeetings } from "./chapters/work-speaking/calls-meetings";
import { interviews } from "./chapters/work-speaking/interviews";
import { smallTalk } from "./chapters/work-speaking/small-talk";
import { canMayMight } from "./chapters/ability-permission/can-may-might";
import { willShallWould } from "./chapters/future-offers/will-shall-would";
import { haveHas } from "./chapters/have-has/have-has";
import { itsIts } from "./chapters/apostrophe-pairs/its-its";
import { theirThereTheyre } from "./chapters/apostrophe-pairs/their-there-theyre";
import { toTooTwo } from "./chapters/sound-alikes/to-too-two";
import { affectEffect } from "./chapters/sound-alikes/affect-effect";
import { loseLoose } from "./chapters/sound-alikes/lose-loose";
import { foodWords } from "./chapters/say-nice/food-words";
import { placeWords } from "./chapters/say-nice/place-words";
import { peopleWords } from "./chapters/say-nice/people-words";
import { praiseWords } from "./chapters/say-good/praise-words";
import { problemWords } from "./chapters/say-good/problem-words";
import { difficultyWords } from "./chapters/say-good/difficulty-words";
import { feelingWords } from "./chapters/say-strong/feeling-words";
import { strongWords } from "./chapters/say-strong/strong-words";
import { changeWords } from "./chapters/say-strong/change-words";
import { saidWords } from "./chapters/say-verbs/said-words";
import { opinionWords } from "./chapters/say-verbs/opinion-words";
import { verbWords } from "./chapters/say-verbs/verb-words";
import { situationWords } from "./chapters/say-words/situation-words";
import { collocationWords } from "./chapters/say-words/collocation-words";
import { replyWords } from "./chapters/say-words/reply-words";
import { everydayChunks } from "./chapters/chunks/everyday-chunks";
import { notUnderstand } from "./chapters/chunks/not-understand";
import { homeWords } from "./chapters/home-family/home-words";
import { familyWords } from "./chapters/home-family/family-words";
import { shopWords } from "./chapters/out-about/shop-words";
import { directionWords } from "./chapters/out-about/direction-words";
import { healthWords } from "./chapters/out-about/health-words";
import { planWords } from "./chapters/time-plans/plan-words";
import { joinWords } from "./chapters/joining/join-words";
import { timeWords } from "./chapters/joining/time-words";
import { storyOrder } from "./chapters/telling/story-order";
import { reasonWords } from "./chapters/telling/reason-words";
import { talkAround } from "./chapters/keep-going/talk-around";
import { speakLonger } from "./chapters/keep-going/speak-longer";
import { speechTraps } from "./chapters/translation-traps/speech-traps";
import { timeTraps } from "./chapters/translation-traps/time-traps";
import { familyForms } from "./chapters/word-families/family-forms";
import { oppositeWords } from "./chapters/word-families/opposite-words";
import { ifReal } from "./chapters/if-sentences/if-real";
import { ifPast } from "./chapters/if-sentences/if-past";
import { passiveVoice } from "./chapters/passive/passive-voice";
import { contrastLinks } from "./chapters/linking/contrast-links";
import { resultLinks } from "./chapters/linking/result-links";
import { reportedSpeech } from "./chapters/reporting/reported-speech";
import { ingOrTo } from "./chapters/reporting/ing-or-to";
import { sayingNo } from "./chapters/polite-phrases/saying-no";
import { disagreePolitely } from "./chapters/polite-phrases/disagree-politely";
import { everydayIdioms } from "./chapters/idioms/everyday-idioms";
import { workIdioms } from "./chapters/idioms/work-idioms";
import { judgementIdioms } from "./chapters/idioms/judgement-idioms";
import { proverbs } from "./chapters/sayings/proverbs";
import { extraVowels } from "./chapters/clear-sounds/extra-vowels";
import { addedGlides } from "./chapters/clear-sounds/added-glides";
import { doubleLetters } from "./chapters/clear-sounds/double-letters";
import { soundSwaps } from "./chapters/clear-sounds/sound-swaps";
import { weakForms } from "./chapters/rhythm-tune/weak-forms";
import { stressTune } from "./chapters/rhythm-tune/stress-tune";
import { noticesSigns } from "./chapters/practical-texts/notices-signs";
import { announcements } from "./chapters/everyday-listening/announcements";
import { billsReceipts } from "./chapters/practical-texts/bills-receipts";
import { formsReading } from "./chapters/practical-texts/forms";
import { timetables } from "./chapters/practical-texts/timetables";
import { skimming } from "./chapters/reading-skills/skimming";
import { scanning } from "./chapters/reading-skills/scanning";
import { mainIdea } from "./chapters/reading-skills/main-idea";
import { factOpinion } from "./chapters/critical-reading/fact-opinion";
import { misleadingForwards } from "./chapters/critical-reading/misleading-forwards";
import { loadedWords } from "./chapters/critical-reading/loaded-words";
import { phoneMessages } from "./chapters/everyday-listening/phone-messages";
import { conversations } from "./chapters/everyday-listening/conversations";
import { gistDetail } from "./chapters/listening-meaning/gist-detail";
import { instructionsListen } from "./chapters/listening-meaning/instructions";
import { howSure } from "./chapters/listening-meaning/how-sure";
import { shortTalk } from "./chapters/longer-listening/short-talk";
import { interviewListen } from "./chapters/longer-listening/interview-listen";
import { accentsListen } from "./chapters/longer-listening/accents";
import { plansProgress } from "./chapters/work-pairings/plans-progress";
import { problemsDecisions } from "./chapters/work-pairings/problems-decisions";
import { paragraphs } from "./chapters/writing-basics/paragraphs";
import { linkingParagraphs } from "./chapters/writing-basics/linking-paragraphs";
import { proofreading } from "./chapters/writing-basics/proofreading";
import { leaveRequests } from "./chapters/writing-tasks/leave-requests";
import { complaintEmail } from "./chapters/writing-tasks/complaint-email";
import { writtenBio } from "./chapters/writing-tasks/written-bio";
import { cvWriting } from "./chapters/writing-tasks/cv-writing";
import { coverLetter } from "./chapters/writing-tasks/cover-letter";
import { summaries } from "./chapters/writing-inform/summaries";
import { shortReport } from "./chapters/writing-inform/short-report";
import { balancedArgument } from "./chapters/writing-inform/balanced-argument";

import { shapingTalk } from "./chapters/talk-prep/shaping-talk";
import { writingForSpeaking } from "./chapters/talk-prep/writing-for-speaking";
import { slidesCues } from "./chapters/talk-prep/slides-cues";

import { talkOpening } from "./chapters/talk-moving/talk-opening";
import { signposting } from "./chapters/talk-moving/signposting";
import { talkingSlides } from "./chapters/talk-moving/talking-slides";

import { chartsNumbers } from "./chapters/talk-content/charts-numbers";
import { explainingHow } from "./chapters/talk-content/explaining-how";
import { comparingSources } from "./chapters/talk-content/comparing-sources";

import { talkClosing } from "./chapters/talk-ending/talk-closing";
import { answeringQuestions } from "./chapters/talk-ending/answering-questions";
import { whenWrong } from "./chapters/talk-ending/when-wrong";

import { pacePauses } from "./chapters/talk-delivery/pace-pauses";
import { confidence } from "./chapters/talk-delivery/confidence";

import { formalOccasions } from "./chapters/talk-occasions/formal-occasions";
import { yourSeminar } from "./chapters/talk-occasions/your-seminar";

import { gdBasics } from "./chapters/group-discussion/gd-basics";
import { gdAgree } from "./chapters/group-discussion/gd-agree";
import { gdSumming } from "./chapters/group-discussion/gd-summing";

import { learnerDictionary } from "./chapters/own-tools/learner-dictionary";
import { wordNotebook } from "./chapters/own-tools/word-notebook";
import { rightLevel } from "./chapters/own-tools/right-level";
import { practicePartners } from "./chapters/own-habits/practice-partners";
import { weeklyGoals } from "./chapters/own-habits/weekly-goals";
import { happeningNow } from "./chapters/basics-now/happening-now";
import { howOften } from "./chapters/basics-now/how-often";
import { questionWords } from "./chapters/basics-now/question-words";
import { possessiveS } from "./chapters/more-about-you/possessive-s";
import { likesWants } from "./chapters/more-about-you/likes-wants";
import { spellingAloud } from "./chapters/more-about-you/spelling-aloud";
import { describingWords } from "./chapters/describing/describing-words";
import { comparing } from "./chapters/describing/comparing";
import { someAny } from "./chapters/some-any/some-any";
import { pastContinuous } from "./chapters/past-continuous/past-continuous";
import { shortReplies } from "./chapters/short-replies/short-replies";
import { guessing } from "./chapters/guesses-regrets/guessing";
import { regrets } from "./chapters/guesses-regrets/regrets";
import { emphasisStructures } from "./chapters/guesses-regrets/emphasis-structures";
import { carefulClaims } from "./chapters/careful-claims/careful-claims";
import { weatherWords } from "./chapters/everyday-life/weather-words";
import { feelingsBasic } from "./chapters/everyday-life/feelings-basic";
import { jobsWork } from "./chapters/everyday-life/jobs-work";
import { eatingOut } from "./chapters/eating-tickets/eating-out";
import { ticketsBooking } from "./chapters/eating-tickets/tickets-booking";
import { phoneApps } from "./chapters/eating-tickets/phone-apps";
import { phoneCalls } from "./chapters/eating-tickets/phone-calls";
import { getMeanings } from "./chapters/get-verb/get-meanings";
import { paraphrasing } from "./chapters/paraphrase/paraphrasing";
import { morePhrasal } from "./chapters/more-phrasal/more-phrasal";
import { newsWords } from "./chapters/news-ideas/news-words";
import { ideaWords } from "./chapters/news-ideas/idea-words";
import { shortMessages } from "./chapters/first-writing/short-messages";
import { aboutMeParagraph } from "./chapters/first-writing/about-me-paragraph";
import { describeParagraph } from "./chapters/first-writing/describe-paragraph";
import { neighbourNote } from "./chapters/first-writing/neighbour-note";
import { myDay } from "./chapters/first-writing/my-day";
import { describePhoto } from "./chapters/first-writing/describe-photo";
import { informalEmail } from "./chapters/friends-writing/informal-email";
import { writtenAccount } from "./chapters/friends-writing/written-account";
import { opinionParagraph } from "./chapters/friends-writing/opinion-paragraph";
import { inference } from "./chapters/between-lines/inference";
import { groupChats } from "./chapters/casual-chats/group-chats";
import { voiceNotes } from "./chapters/casual-chats/voice-notes";
import { onlineTone } from "./chapters/casual-chats/online-tone";
import { postsComments } from "./chapters/casual-online/posts-comments";
import { slangShortforms } from "./chapters/casual-online/slang-shortforms";
import { safeSharing } from "./chapters/casual-online/safe-sharing";
import { chairingMeetings } from "./chapters/formal-meetings/chairing-meetings";
import { videoCalls } from "./chapters/formal-meetings/video-calls";
import { meetingFollowup } from "./chapters/formal-meetings/meeting-followup";
import { persuading } from "./chapters/formal-persuade/persuading";
import { negotiating } from "./chapters/formal-persuade/negotiating";
import { feedbackAppraisals } from "./chapters/formal-persuade/feedback-appraisals";
import { acrossCultures } from "./chapters/formal-persuade/across-cultures";
import { helpingChildren } from "./chapters/casual-family/helping-children";
import { wishesMessages } from "./chapters/casual-family/wishes-messages";
import { condolences } from "./chapters/casual-family/condolences";
import { toasts } from "./chapters/casual-family/toasts";
import { parentTeacher } from "./chapters/formal-school/parent-teacher";
import { schoolLetters } from "./chapters/formal-school/school-letters";
import { residentsMeetings } from "./chapters/formal-community/residents-meetings";
import { noticesAppeals } from "./chapters/formal-community/notices-appeals";
import { doctorExplained } from "./chapters/formal-bridging/doctor-explained";
import { letterExplained } from "./chapters/formal-bridging/letter-explained";
import { formsForFamily } from "./chapters/formal-bridging/forms-for-family";
import { speakingFor } from "./chapters/formal-speakfor/speaking-for";
import { explainingYourWorld } from "./chapters/formal-speakfor/explaining-your-world";
import { airports } from "./chapters/formal-travel/airports";
import { immigrationVisa } from "./chapters/formal-travel/immigration-visa";
import { emergenciesAbroad } from "./chapters/formal-travel/emergencies-abroad";
import { settlingIn } from "./chapters/formal-abroad/settling-in";
import { rentingAbroad } from "./chapters/formal-abroad/renting-abroad";
import { workAbroad } from "./chapters/formal-abroad/work-abroad";
import { delegating } from "./chapters/formal-lead/delegating";
import { recognisingPeople } from "./chapters/formal-lead/recognising-people";
import { hardConversations } from "./chapters/formal-lead/hard-conversations";
import { interviewingCandidates } from "./chapters/formal-hire/interviewing-candidates";
import { handlingConflict } from "./chapters/formal-hire/handling-conflict";
import { writtenProposals } from "./chapters/formal-hire/written-proposals";
import { interviewingSomeone } from "./chapters/formal-reporting/interviewing-someone";
import { newsWriting } from "./chapters/formal-reporting/news-writing";
import { checkingFacts } from "./chapters/formal-reporting/checking-facts";
import { letterToEditor } from "./chapters/formal-opinion/letter-to-editor";
import { writingReviews } from "./chapters/formal-opinion/writing-reviews";
import { presentingCamera } from "./chapters/formal-opinion/presenting-camera";
import { linkingSounds } from "./chapters/casual-fast/linking-sounds";
import { droppedWords } from "./chapters/casual-fast/dropped-words";
import { vagueLanguage } from "./chapters/casual-fast/vague-language";
import { groupTalk } from "./chapters/casual-real/group-talk";
import { worldEnglishes } from "./chapters/casual-real/world-englishes";
import { patientTalk } from "./chapters/formal-nursing/patient-talk";
import { wardWords } from "./chapters/formal-nursing/ward-words";
import { handover } from "./chapters/formal-nursing/handover";
import { nursingNotes } from "./chapters/formal-nursing/nursing-notes";
import { difficultMoments } from "./chapters/formal-nursing/difficult-moments";
import { goodWell } from "./chapters/describing/good-well";
import { futureInProgress } from "./chapters/future-precise/future-in-progress";
import { oralExams } from "./chapters/formal-study/oral-exams";
import { statementPurpose } from "./chapters/formal-study/statement-purpose";
import { emailingProfessor } from "./chapters/formal-study/emailing-professor";
import { networking } from "./chapters/formal-jobsearch/networking";
import { recruiterCalls } from "./chapters/formal-jobsearch/recruiter-calls";
import { afterInterview } from "./chapters/formal-jobsearch/after-interview";
import { customerService } from "./chapters/formal-everyday/customer-service";
import { trainingOthers } from "./chapters/formal-everyday/training-others";
import { statusUpdates } from "./chapters/formal-everyday/status-updates";
import { guestHost } from "./chapters/casual-hosting/guest-host";
import { invitations } from "./chapters/casual-hosting/invitations";
import { givingAdvice } from "./chapters/casual-later/giving-advice";
import { lifeStory } from "./chapters/casual-later/life-story";
import { frontDesk } from "./chapters/formal-hotel/front-desk";
import { restaurantService } from "./chapters/formal-hotel/restaurant-service";
import { reservations } from "./chapters/formal-hotel/reservations";
import { guestComplaints } from "./chapters/formal-hotel/guest-complaints";
import { guestRequests } from "./chapters/formal-hotel/guest-requests";
import { helpingShoppers } from "./chapters/formal-retail/helping-shoppers";
import { atTheTill } from "./chapters/formal-retail/at-the-till";
import { returnsExchanges } from "./chapters/formal-retail/returns-exchanges";
import { sellingHonestly } from "./chapters/formal-retail/selling-honestly";
import { shopTeam } from "./chapters/formal-retail/shop-team";
import { itHelpdesk } from "./chapters/formal-office/it-helpdesk";
import { explainingTech } from "./chapters/formal-office/explaining-tech";
import { bugReports } from "./chapters/formal-office/bug-reports";
import { officeAdmin } from "./chapters/formal-office/office-admin";
import { standupsEstimates } from "./chapters/formal-office/standups-estimates";
import { classroomLanguage } from "./chapters/formal-teaching/classroom-language";
import { explainingTopics } from "./chapters/formal-teaching/explaining-topics";
import { feedbackReports } from "./chapters/formal-teaching/feedback-reports";
import { talkingToParents } from "./chapters/formal-teaching/talking-to-parents";
import { schoolMessages } from "./chapters/formal-teaching/school-messages";
import { followUpQuestions } from "./chapters/casual-talk/follow-up-questions";
import { listeningSignals } from "./chapters/casual-talk/listening-signals";
import { changingSubject } from "./chapters/casual-talk/changing-subject";
import { storyAloud } from "./chapters/casual-stories/story-aloud";
import { jokesTeasing } from "./chapters/casual-stories/jokes-teasing";
import { sorryMakingUp } from "./chapters/casual-stories/sorry-making-up";
import { comforting } from "./chapters/casual-stories/comforting";
import { bankTalk } from "./chapters/formal-services/bank-talk";
import { governmentOffices } from "./chapters/formal-services/government-offices";
import { serviceCalls } from "./chapters/formal-services/service-calls";
import { officialLetters } from "./chapters/formal-services/official-letters";
import { renting } from "./chapters/formal-home/renting";
import { doctorsHospitals } from "./chapters/formal-home/doctors-hospitals";
import { policeInsurance } from "./chapters/formal-home/police-insurance";

const UNIT0 = "Unit 0 · Start here: the basics";
const UNIT1 = "Unit 1 · Everyday words and phrases";
const UNIT2 = "Unit 2 · Numbers aloud";
const UNIT3 = "Unit 3 · Agreement";
const UNIT4 = "Unit 4 · Small words";
const UNIT5 = "Unit 5 · Confusing verbs";
const UNIT6 = "Unit 6 · Modal verbs";
const UNIT7 = "Unit 7 · Pronunciation: sounds and stress";
const UNIT8 = "Unit 8 · Longer sentences and stories";
const UNIT9 = "Unit 9 · Tenses in use";
const UNIT10 = "Unit 10 · Sound-alikes and apostrophes";
const UNIT11 = "Unit 11 · Reading for real life";
const UNIT12 = "Unit 12 · Listening";
const UNIT13 = "Unit 13 · Common mistakes";
const UNIT14 = "Unit 14 · Habits from Indian languages";
const UNIT15 = "Unit 15 · Correct sentences";
const UNIT16 = "Unit 16 · Punctuation";
const UNIT17 = "Unit 17 · Say it better: everyday upgrades";
const UNIT18 = "Unit 18 · Clear speech";
const UNIT19 = "Unit 19 · English at work";
const UNIT20 = "Unit 20 · Vocabulary and tone";
const UNIT21 = "Unit 21 · Linking and structure";
const UNIT22 = "Unit 22 · Phrases and idioms";
const UNIT23 = "Unit 23 · Writing for real life";
const UNIT24 = "Unit 24 · Say it better: precise words";
const UNIT25 = "Unit 25 · Giving a talk";
const UNIT26 = "Unit 26 · Learning on your own";
// Phase D (docs/vision.md): two routes that open after the path, in either order (`route` on each chapter).
const UNIT27 = "Unit 27 · Casual: conversation skills";
const UNIT28 = "Unit 28 · Formal: running a life";
const UNIT29 = "Unit 29 · Casual: messages and social media";
const UNIT30 = "Unit 30 · Formal: work beyond the basics";
const UNIT31 = "Unit 31 · Casual: family and friends";
const UNIT32 = "Unit 32 · Formal: school and community";
const UNIT33 = "Unit 33 · Formal: bridging and explaining";
const UNIT34 = "Unit 34 · Formal: moving and travelling";
const UNIT35 = "Unit 35 · Formal: leading people";
const UNIT36 = "Unit 36 · Formal: public voice";
const UNIT37 = "Unit 37 · Casual: fast natural speech";
const UNIT38 = "Unit 38 · Work pack: nursing and care";
const UNIT39 = "Unit 39 · Formal: studying and finding work";
const UNIT40 = "Unit 40 · Formal: everyday work";
const UNIT41 = "Unit 41 · Casual: hosting and later life";
const UNIT42 = "Unit 42 · Work pack: hotels and hospitality";
const UNIT43 = "Unit 43 · Work pack: shops and retail";
const UNIT44 = "Unit 44 · Work pack: office and IT";
const UNIT45 = "Unit 45 · Work pack: teaching";

export const chapters: Chapter[] = [
  { id: "basics-sentences", number: "0.1", unit: UNIT0, title: "Building sentences", topics: [wordOrder, beVerbs, plurals], upcoming: [] },
  { id: "basics-tenses", number: "0.2", unit: UNIT0, title: "Everyday tenses and questions", topics: [simpleTenses, questionsNegatives], upcoming: [] },
  { id: "basics-now", number: "0.3", unit: UNIT0, title: "Now, how often and question words", topics: [happeningNow, howOften, questionWords], upcoming: [] },
  { id: "about-you", number: "0.4", unit: UNIT0, title: "About you", topics: [pronouns, introduceYourself], upcoming: [] },
  { id: "more-about-you", number: "0.5", unit: UNIT0, title: "More about you", topics: [possessiveS, likesWants, spellingAloud], upcoming: [] },
  { id: "chunks", number: "1.1", unit: UNIT1, title: "Phrases for every day", topics: [everydayChunks, notUnderstand], upcoming: [] },
  { id: "home-family", number: "1.2", unit: UNIT1, title: "Home and family", topics: [homeWords, familyWords], upcoming: [] },
  { id: "out-about", number: "1.3", unit: UNIT1, title: "Out and about", topics: [shopWords, directionWords, healthWords], upcoming: [] },
  { id: "time-plans", number: "1.4", unit: UNIT1, title: "Time and plans", topics: [planWords], upcoming: [] },
  { id: "describing", number: "1.5", unit: UNIT1, title: "Describing and comparing", topics: [describingWords, goodWell, comparing], upcoming: [] },
  { id: "everyday-life", number: "1.6", unit: UNIT1, title: "Everyday life", topics: [weatherWords, feelingsBasic, jobsWork], upcoming: [] },
  { id: "eating-tickets", number: "1.7", unit: UNIT1, title: "Eating out, tickets and phones", topics: [eatingOut, ticketsBooking, phoneApps, phoneCalls], upcoming: [] },
  { id: "numbers-money", number: "2.1", unit: UNIT2, title: "Numbers and money", topics: [bigNumbers, moneyPercent], upcoming: [] },
  { id: "dates-times", number: "2.2", unit: UNIT2, title: "Dates and times", topics: [dates, times], upcoming: [] },
  { id: "have-has", number: "3.1", unit: UNIT3, title: "Have, has and friends", topics: [haveHas, isAre], upcoming: [] },
  { id: "tricky-subjects", number: "3.2", unit: UNIT3, title: "Tricky subjects", topics: [eachEvery, groupNouns, thereIsAre], upcoming: [] },
  { id: "articles", number: "4.1", unit: UNIT4, title: "Articles", topics: [aAn, aThe, noArticle], upcoming: [] },
  { id: "prepositions", number: "4.2", unit: UNIT4, title: "Prepositions", topics: [inOnAtTime, inOnAtPlace, forSince], upcoming: [] },
  { id: "some-any", number: "4.3", unit: UNIT4, title: "Some and any", topics: [someAny], upcoming: [] },
  { id: "quantities", number: "4.4", unit: UNIT4, title: "Quantities", topics: [muchMany, lessFewer, fewLittle], upcoming: [] },
  { id: "speaking-verbs", number: "5.1", unit: UNIT5, title: "Speaking verbs", topics: [sayTellAsk, speakTalk], upcoming: [] },
  { id: "everyday-verbs", number: "5.2", unit: UNIT5, title: "Everyday verb pairs", topics: [doMake, bringTake, borrowLend, learnTeach], upcoming: [] },
  { id: "look-alike-verbs", number: "5.3", unit: UNIT5, title: "Look-alike verbs", topics: [riseRaise, lieLay], upcoming: [] },
  { id: "get-verb", number: "5.4", unit: UNIT5, title: "One verb, many jobs: get", topics: [getMeanings], upcoming: [] },
  { id: "ability-permission", number: "6.1", unit: UNIT6, title: "Ability, permission and possibility", topics: [canMayMight, beAbleTo], upcoming: [] },
  { id: "future-offers", number: "6.2", unit: UNIT6, title: "Future, offers and requests", topics: [willShallWould], upcoming: [] },
  { id: "obligation-advice", number: "6.3", unit: UNIT6, title: "Obligation and advice", topics: [mustHaveTo, shouldOught], upcoming: [] },
  { id: "pron-sounds", number: "7.1", unit: UNIT7, title: "Sounds", topics: [vW, thSounds, vowelPairs], upcoming: [] },
  { id: "pron-rhythm", number: "7.2", unit: UNIT7, title: "Endings and stress", topics: [edEndings, wordStress], upcoming: [] },
  { id: "joining", number: "8.1", unit: UNIT8, title: "Joining ideas", topics: [joinWords, timeWords], upcoming: [] },
  { id: "telling", number: "8.2", unit: UNIT8, title: "Telling what happened", topics: [storyOrder, reasonWords], upcoming: [] },
  { id: "keep-going", number: "8.3", unit: UNIT8, title: "Keeping going", topics: [talkAround, speakLonger], upcoming: [] },
  { id: "first-writing", number: "8.4", unit: UNIT8, title: "First writing", topics: [shortMessages, neighbourNote, aboutMeParagraph, myDay, describeParagraph, describePhoto], upcoming: [] },
  { id: "present-past", number: "9.1", unit: UNIT9, title: "Present and past", topics: [presentSimpleContinuous, pastPresentPerfect], upcoming: [] },
  { id: "past-continuous", number: "9.2", unit: UNIT9, title: "What was happening", topics: [pastContinuous], upcoming: [] },
  { id: "future-forms", number: "9.3", unit: UNIT9, title: "Talking about the future", topics: [willGoingTo, usedTo], upcoming: [] },
  { id: "apostrophe-pairs", number: "10.1", unit: UNIT10, title: "Apostrophe pairs", topics: [itsIts, theirThereTheyre], upcoming: [] },
  { id: "sound-alikes", number: "10.2", unit: UNIT10, title: "Other sound-alikes", topics: [toTooTwo, affectEffect, loseLoose], upcoming: [] },
  { id: "friends-writing", number: "10.3", unit: UNIT10, title: "Writing to friends and family", topics: [informalEmail, writtenAccount, opinionParagraph], upcoming: [] },
  { id: "practical-texts", number: "11.1", unit: UNIT11, title: "Practical texts", topics: [noticesSigns, billsReceipts, formsReading, timetables], upcoming: [] },
  { id: "reading-skills", number: "11.2", unit: UNIT11, title: "Reading skills", topics: [skimming, scanning, mainIdea], upcoming: [] },
  { id: "critical-reading", number: "11.3", unit: UNIT11, title: "Thinking about what you read", topics: [factOpinion, misleadingForwards, loadedWords], upcoming: [] },
  { id: "between-lines", number: "11.4", unit: UNIT11, title: "Reading between the lines", topics: [inference], upcoming: [] },
  { id: "everyday-listening", number: "12.1", unit: UNIT12, title: "Everyday listening", topics: [announcements, phoneMessages, conversations], upcoming: [] },
  { id: "listening-meaning", number: "12.2", unit: UNIT12, title: "Listening for meaning", topics: [gistDetail, instructionsListen, howSure], upcoming: [] },
  { id: "longer-listening", number: "12.3", unit: UNIT12, title: "Longer listening", topics: [shortTalk, interviewListen, accentsListen], upcoming: [] },
  { id: "extra-words", number: "13.1", unit: UNIT13, title: "Extra words", topics: [returnBack, discussAbout], upcoming: [] },
  { id: "mixed-expressions", number: "13.2", unit: UNIT13, title: "Mixed-up expressions", topics: [phraseMistakes], upcoming: [] },
  { id: "indian-questions", number: "14.1", unit: UNIT14, title: "Questions", topics: [questionTags, questionOrder], upcoming: [] },
  { id: "short-replies", number: "14.2", unit: UNIT14, title: "Short replies", topics: [shortReplies], upcoming: [] },
  { id: "indian-meanings", number: "14.3", unit: UNIT14, title: "Emphasis and meaning", topics: [emphasisWords, differentMeanings], upcoming: [] },
  { id: "translation-traps", number: "14.4", unit: UNIT14, title: "Translation traps", topics: [speechTraps, timeTraps], upcoming: [] },
  { id: "sentence-errors", number: "15.1", unit: UNIT15, title: "Fragments and double negatives", topics: [fragments, doubleNegatives], upcoming: [] },
  { id: "clauses-structure", number: "15.2", unit: UNIT15, title: "Joining and ordering ideas", topics: [whoWhichThat, misplacedParallel], upcoming: [] },
  { id: "sentence-punctuation", number: "16.1", unit: UNIT16, title: "Sentences and commas", topics: [commaSplices, commas], upcoming: [] },
  { id: "apostrophes-marks", number: "16.2", unit: UNIT16, title: "Apostrophes, colons and semicolons", topics: [possessiveApostrophes, colonsSemicolons], upcoming: [] },
  { id: "say-nice", number: "17.1", unit: UNIT17, title: "Better than “nice”", topics: [foodWords, placeWords, peopleWords], upcoming: [] },
  { id: "say-good", number: "17.2", unit: UNIT17, title: "Better than “good” and “bad”", topics: [praiseWords, problemWords, difficultyWords], upcoming: [] },
  { id: "word-families", number: "17.3", unit: UNIT17, title: "Word families and opposites", topics: [familyForms, oppositeWords], upcoming: [] },
  { id: "paraphrase", number: "17.4", unit: UNIT17, title: "Say it another way", topics: [paraphrasing], upcoming: [] },
  { id: "clear-sounds", number: "18.1", unit: UNIT18, title: "Clear speech habits", topics: [extraVowels, addedGlides, doubleLetters, soundSwaps], upcoming: [] },
  { id: "rhythm-tune", number: "18.2", unit: UNIT18, title: "Rhythm and tune", topics: [weakForms, stressTune], upcoming: [] },
  { id: "work-writing", number: "19.1", unit: UNIT19, title: "Writing at work", topics: [emails, politeRequests], upcoming: [] },
  { id: "work-speaking", number: "19.2", unit: UNIT19, title: "Speaking at work", topics: [callsMeetings, interviews, smallTalk], upcoming: [] },
  { id: "phrasal-verbs", number: "20.1", unit: UNIT20, title: "Phrasal verbs", topics: [phrasalWork, phrasalDaily], upcoming: [] },
  { id: "more-phrasal", number: "20.2", unit: UNIT20, title: "More phrasal verbs", topics: [morePhrasal], upcoming: [] },
  { id: "tone-words", number: "20.3", unit: UNIT20, title: "Tone and workplace words", topics: [formalCasual, workWords], upcoming: [] },
  { id: "if-sentences", number: "21.1", unit: UNIT21, title: "If-sentences", topics: [ifReal, ifPast], upcoming: [] },
  { id: "passive", number: "21.2", unit: UNIT21, title: "The passive", topics: [passiveVoice], upcoming: [] },
  { id: "linking", number: "21.3", unit: UNIT21, title: "Linking an argument", topics: [contrastLinks, resultLinks], upcoming: [] },
  { id: "reporting", number: "21.4", unit: UNIT21, title: "Reporting and verb patterns", topics: [reportedSpeech, ingOrTo], upcoming: [] },
  { id: "guesses-regrets", number: "21.5", unit: UNIT21, title: "Guesses, regrets and emphasis", topics: [guessing, regrets, emphasisStructures], upcoming: [] },
  { id: "future-precise", number: "21.6", unit: UNIT21, title: "The future in more detail", topics: [futureInProgress], upcoming: [] },
  { id: "polite-phrases", number: "22.1", unit: UNIT22, title: "Polite phrases", topics: [sayingNo, disagreePolitely], upcoming: [] },
  { id: "idioms", number: "22.2", unit: UNIT22, title: "Idioms", topics: [everydayIdioms, workIdioms, judgementIdioms], upcoming: [] },
  { id: "sayings", number: "22.3", unit: UNIT22, title: "Proverbs", topics: [proverbs], upcoming: [] },
  { id: "writing-basics", number: "23.1", unit: UNIT23, title: "Building blocks", topics: [paragraphs, linkingParagraphs, proofreading], upcoming: [] },
  { id: "writing-tasks", number: "23.2", unit: UNIT23, title: "Everyday writing tasks", topics: [leaveRequests, complaintEmail, writtenBio, cvWriting, coverLetter], upcoming: [] },
  { id: "writing-inform", number: "23.3", unit: UNIT23, title: "Writing to inform and persuade", topics: [summaries, shortReport, balancedArgument], upcoming: [] },
  { id: "careful-claims", number: "23.4", unit: UNIT23, title: "Careful claims", topics: [carefulClaims], upcoming: [] },
  { id: "say-strong", number: "24.1", unit: UNIT24, title: "How strong is it?", topics: [feelingWords, strongWords, changeWords], upcoming: [] },
  { id: "say-verbs", number: "24.2", unit: UNIT24, title: "Saying, thinking and doing", topics: [saidWords, opinionWords, verbWords], upcoming: [] },
  { id: "say-words", number: "24.3", unit: UNIT24, title: "Words worth knowing", topics: [situationWords, collocationWords, replyWords], upcoming: [] },
  { id: "work-pairings", number: "24.4", unit: UNIT24, title: "Precise work pairings", topics: [plansProgress, problemsDecisions], upcoming: [] },
  { id: "news-ideas", number: "24.5", unit: UNIT24, title: "Words for news and ideas", topics: [newsWords, ideaWords], upcoming: [] },
  { id: "talk-prep", number: "25.1", unit: UNIT25, title: "Before the talk", topics: [shapingTalk, writingForSpeaking, slidesCues], upcoming: [] },
  { id: "talk-moving", number: "25.2", unit: UNIT25, title: "Opening and moving through", topics: [talkOpening, signposting, talkingSlides], upcoming: [] },
  { id: "talk-content", number: "25.3", unit: UNIT25, title: "What the talk says", topics: [chartsNumbers, explainingHow, comparingSources], upcoming: [] },
  { id: "talk-ending", number: "25.4", unit: UNIT25, title: "Ending and questions", topics: [talkClosing, answeringQuestions, whenWrong], upcoming: [] },
  { id: "talk-delivery", number: "25.5", unit: UNIT25, title: "Voice and delivery", topics: [pacePauses, confidence], upcoming: [] },
  { id: "talk-occasions", number: "25.6", unit: UNIT25, title: "Formal occasions and your seminar", topics: [formalOccasions, yourSeminar], upcoming: [] },
  { id: "group-discussion", number: "25.7", unit: UNIT25, title: "Group discussions", topics: [gdBasics, gdAgree, gdSumming], upcoming: [] },
  { id: "own-tools", number: "26.1", unit: UNIT26, title: "Tools for learning alone", topics: [learnerDictionary, wordNotebook, rightLevel], upcoming: [] },
  { id: "own-habits", number: "26.2", unit: UNIT26, title: "Practice and habits for life", topics: [practicePartners, weeklyGoals], upcoming: [] },
  { id: "casual-talk", number: "27.1", unit: UNIT27, route: "casual", title: "Keeping a conversation going", topics: [followUpQuestions, listeningSignals, changingSubject], upcoming: [] },
  { id: "casual-stories", number: "27.2", unit: UNIT27, route: "casual", title: "Stories, jokes and hard moments", topics: [storyAloud, jokesTeasing, sorryMakingUp, comforting], upcoming: [] },
  { id: "formal-services", number: "28.1", unit: UNIT28, route: "formal", title: "Banks, offices and services", topics: [bankTalk, governmentOffices, serviceCalls, officialLetters], upcoming: [] },
  { id: "formal-home", number: "28.2", unit: UNIT28, route: "formal", title: "Home, health and safety", topics: [renting, doctorsHospitals, policeInsurance], upcoming: [] },
  { id: "casual-chats", number: "29.1", unit: UNIT29, route: "casual", title: "Chats and voice notes", topics: [groupChats, voiceNotes, onlineTone], upcoming: [] },
  { id: "casual-online", number: "29.2", unit: UNIT29, route: "casual", title: "Posts, slang and staying safe", topics: [postsComments, slangShortforms, safeSharing], upcoming: [] },
  { id: "formal-meetings", number: "30.1", unit: UNIT30, route: "formal", title: "Meetings and calls", topics: [chairingMeetings, videoCalls, meetingFollowup], upcoming: [] },
  { id: "formal-persuade", number: "30.2", unit: UNIT30, route: "formal", title: "Persuading, negotiating and feedback", topics: [persuading, negotiating, feedbackAppraisals, acrossCultures], upcoming: [] },
  { id: "casual-family", number: "31.1", unit: UNIT31, route: "casual", title: "Family and friends: big moments", topics: [helpingChildren, wishesMessages, condolences, toasts], upcoming: [] },
  { id: "formal-school", number: "32.1", unit: UNIT32, route: "formal", title: "Your child's school", topics: [parentTeacher, schoolLetters], upcoming: [] },
  { id: "formal-community", number: "32.2", unit: UNIT32, route: "formal", title: "Your community", topics: [residentsMeetings, noticesAppeals], upcoming: [] },
  { id: "formal-bridging", number: "33.1", unit: UNIT33, route: "formal", title: "Explaining English to your family", topics: [doctorExplained, letterExplained, formsForFamily], upcoming: [] },
  { id: "formal-speakfor", number: "33.2", unit: UNIT33, route: "formal", title: "Speaking for others", topics: [speakingFor, explainingYourWorld], upcoming: [] },
  { id: "formal-travel", number: "34.1", unit: UNIT34, route: "formal", title: "Travelling", topics: [airports, immigrationVisa, emergenciesAbroad], upcoming: [] },
  { id: "formal-abroad", number: "34.2", unit: UNIT34, route: "formal", title: "Living abroad", topics: [settlingIn, rentingAbroad, workAbroad], upcoming: [] },
  { id: "formal-lead", number: "35.1", unit: UNIT35, route: "formal", title: "Leading a team", topics: [delegating, recognisingPeople, hardConversations], upcoming: [] },
  { id: "formal-hire", number: "35.2", unit: UNIT35, route: "formal", title: "Hiring, conflict and proposals", topics: [interviewingCandidates, handlingConflict, writtenProposals], upcoming: [] },
  { id: "formal-reporting", number: "36.1", unit: UNIT36, route: "formal", title: "Reporting", topics: [interviewingSomeone, newsWriting, checkingFacts], upcoming: [] },
  { id: "formal-opinion", number: "36.2", unit: UNIT36, route: "formal", title: "Opinion and presenting", topics: [letterToEditor, writingReviews, presentingCamera], upcoming: [] },
  { id: "casual-fast", number: "37.1", unit: UNIT37, route: "casual", title: "Hearing fast speech", topics: [linkingSounds, droppedWords, vagueLanguage], upcoming: [] },
  { id: "casual-real", number: "37.2", unit: UNIT37, route: "casual", title: "Real conversations", topics: [groupTalk, worldEnglishes], upcoming: [] },
  { id: "formal-nursing", number: "38.1", unit: UNIT38, route: "pack", title: "On the ward", topics: [patientTalk, wardWords, handover], upcoming: [] },
  { id: "formal-nursing-2", number: "38.2", unit: UNIT38, route: "pack", title: "Notes and difficult moments", topics: [nursingNotes, difficultMoments], upcoming: [] },
  { id: "formal-study", number: "39.1", unit: UNIT39, route: "formal", title: "Studying further", topics: [oralExams, statementPurpose, emailingProfessor], upcoming: [] },
  { id: "formal-jobsearch", number: "39.2", unit: UNIT39, route: "formal", title: "Finding work", topics: [networking, recruiterCalls, afterInterview], upcoming: [] },
  { id: "formal-everyday", number: "40.1", unit: UNIT40, route: "formal", title: "Customers, colleagues and updates", topics: [customerService, trainingOthers, statusUpdates], upcoming: [] },
  { id: "casual-hosting", number: "41.1", unit: UNIT41, route: "casual", title: "Guests and invitations", topics: [guestHost, invitations], upcoming: [] },
  { id: "casual-later", number: "41.2", unit: UNIT41, route: "casual", title: "Advice and life stories", topics: [givingAdvice, lifeStory], upcoming: [] },
  { id: "formal-hotel", number: "42.1", unit: UNIT42, route: "pack", title: "At the desk and the table", topics: [frontDesk, restaurantService, reservations], upcoming: [] },
  { id: "formal-hotel-2", number: "42.2", unit: UNIT42, route: "pack", title: "Problems and requests", topics: [guestComplaints, guestRequests], upcoming: [] },
  { id: "formal-retail", number: "43.1", unit: UNIT43, route: "pack", title: "On the shop floor", topics: [helpingShoppers, atTheTill, returnsExchanges], upcoming: [] },
  { id: "formal-retail-2", number: "43.2", unit: UNIT43, route: "pack", title: "Selling and the shop team", topics: [sellingHonestly, shopTeam], upcoming: [] },
  { id: "formal-office", number: "44.1", unit: UNIT44, route: "pack", title: "Tech at work", topics: [itHelpdesk, explainingTech, bugReports], upcoming: [] },
  { id: "formal-office-2", number: "44.2", unit: UNIT44, route: "pack", title: "Office routines", topics: [officeAdmin, standupsEstimates], upcoming: [] },
  { id: "formal-teaching", number: "45.1", unit: UNIT45, route: "pack", title: "In the classroom", topics: [classroomLanguage, explainingTopics, feedbackReports], upcoming: [] },
  { id: "formal-teaching-2", number: "45.2", unit: UNIT45, route: "pack", title: "Parents and the school", topics: [talkingToParents, schoolMessages], upcoming: [] },
];
// Lets course content import "../../schema" like the other courses.
export * from "../../content/schema";

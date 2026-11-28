# Growth, costs and accounts: decisions and plans

Owner discussions on 2026-11-19, after the launch preparation. For the owner and for whoever works on the site next.
Launch steps themselves are in `docs/launch-plan.md`.

## The principle
Every lesson stays free, for everyone, always. Money comes only from optional support now, and later from extras that
never block the path (certificates, institutions). Never ads inside lessons, never invented numbers or testimonials,
never promises of jobs, visas or exam results.

---

## 1. Running costs

### What it costs today (rough)
| Item | Cost | Notes |
|---|---|---|
| Domain sayitwell.in | about ₹70–100 a month (paid yearly) | fixed |
| Netlify | free plan, credit-based | **the problem**: one production deploy can use the month's remaining credits; bandwidth and requests also use credits |
| Supabase | free | 500 MB database, 50,000 monthly signed-in users, about 5 GB transfer a month |
| Gemini AI | free tier | **off at launch**; costs only if turned on and usage grows past the free daily limits |
| Email sender (Resend, when set up) | free | about 100 emails a day, 3,000 a month |
| Razorpay | about 2% of each payment | no monthly fee |
| GoatCounter (visit counts) | free | about 100,000 page views a month |

Target to cover: roughly **₹100 a month** on free hosting, or **about ₹1,600+ a month** if Netlify becomes paid.

### Plan, in order
1. **Cut first: move hosting to Cloudflare Pages** (free, no deploy credits, no bandwidth or request charges). The site
   moves as it is; the three AI functions (`netlify/functions`) are rewritten for Cloudflare; two DNS records change in
   Hostinger. Do this **before** any marketing push. Not started.
2. **Ask openly:** add a "This month's running costs: ₹X of ₹Y" bar on the Support page (numbers read from Supabase
   `site_settings`, so they change without a deploy); suggested amounts ₹49 / ₹99 / ₹199 alongside "any amount".
   Not built.
3. **Ask at good moments:** a gentle note after finishing a unit or a checkpoint. Never mid-lesson, never repeated.
   Not built.
4. **Later, with real users:** paid extras that never block the path.
   - Checkpoint certificate (printable PDF with name and date, for example ₹99): needs Razorpay Standard Checkout with a
     server check (Netlify/Cloudflare function + webhook; keys only in hosting environment variables).
   - Institutions (nursing colleges, ITIs, coaching centres): small yearly fee for a teacher view of their students'
     progress. Needs a teacher dashboard.
   - More AI checks for a small monthly fee, with a free daily allowance for everyone (only once AI is on).
   - Sponsors for a work pack ("supported by …"), with care; no ads in lessons.
   - Not doing: ads (little money, damages trust).

---

## 2. Where progress lives, and whether to require sign-up

### How streak-and-badge apps (Duolingo and similar) do it
The account on their server is the real copy of progress (streak, XP, badges, mistakes); the device keeps a cached copy
for speed and offline use, and queues offline work. The server counts streaks and awards badges, which stops faked
numbers and keeps leaderboards fair. They push sign-up early.

### How Say It Well does it
| | Say It Well |
|---|---|
| Signed in | Supabase account is the real copy; the browser is a working cache, saved within about 1.5 s |
| Guest | progress only in that browser, with download/backup and reminders to make an account |
| Streaks and badges | worked out in the browser from progress, then synced; weekly XP goes to `xp_days` |
| Cheating protection | basic: daily XP capped at 1,500 in the database |

### Counting in the database instead of the browser
Costs the same (₹0 on Supabase's free plan: no charge per save or per calculation). The difference is work and
fairness: database counting is fairer for leaderboards and certificates, and is a few days' work. Do it only if the
leaderboard starts to matter (prizes, colleges comparing students) or certificates are added.

### Sign-up: keep it optional (decision)
Reasons: beginners and shared family phones drop off at a sign-up form; under-18s would all need parent consent before
learning anything; "free, no sign-up" is the strongest marketing line; Duolingo also lets people start first.
To add (small, next deploy): ask to save progress **after the first finished lesson**, and again when there's something
to lose (day 2 of a streak, first badge), using the Google button. Never block a lesson behind an account.

---

## 3. At 2,000 users: what changes
| Area | What happens | Fix |
|---|---|---|
| **Netlify** | bandwidth and request credits likely run out; on the free plan the site is **paused** until the next month | move to Cloudflare Pages first (or a paid Netlify plan) |
| Supabase | about 50–80 MB, well within free limits | none. Note: free projects pause after about a week with no activity (not an issue with daily users) |
| Sign-in emails | Supabase's built-in sender sends only a few an hour; links stop arriving | set up Resend (free) and encourage Google sign-in |
| GoatCounter | may reach the free page-view limit | accept approximate numbers, or ask GoatCounter for an education allowance |
| AI (if on) | the site-wide free daily limit is hit often; learners see "isn't available right now" | keep off, lower per-learner limits, or pay (a few hundred rupees a month) |
| Backups | the free Supabase plan has no downloadable backups | a monthly export script (to write) |
| Owner's time | more mistake reports, questions, refunds, nickname problems | about 30 minutes a day, or a weekly batch (stated reply time: 3 working days) |

Money at that size: costs about ₹100 a month (Cloudflare) or ₹1,600+ (paid Netlify), plus ₹300–500 if AI is paid.
If 1 in 100 learners gives about ₹100 a month, support brings about ₹2,000 a month.

**Before marketing to reach 2,000:** (1) Cloudflare Pages, (2) Resend, (3) backup script, (4) running-costs bar.

---

## 4. Marketing (zero budget, about 3 hours a week)

### Start small
One place and two groups first: **Kerala**; **nursing students and nurses** (nursing and care work pack, calls,
interviews, moving abroad) and **job seekers and young graduates** (placement check, interviews, emails, speaking
coach). Later: parents (English at home), shop, hotel and office staff (work packs).

One line, used everywhere:
> Say It Well: free English for real life. Short lessons, speaking practice, no sign-up. Start with a 10-minute check.

### Order
1. **Days 1–30, pilot:** 5–10 real learners (family, friends, church or temple, residents' association, a nursing
   student). Guide: `docs/pilot-tester-guide.html`. After two weeks ask what helped, what confused them, and whether
   they may be quoted. Fix the top problems in one deploy. Real quotes are the best free marketing.
2. **Days 30–90, free channels** (below), reusing existing content: 324 lessons, "Say it better" slips, the common
   mistakes unit, library stories.

### Channels: what each is good for
| Channel | Who's there (for us) | What to post | Verdict |
|---|---|---|---|
| **WhatsApp** (Status, groups you belong to, a broadcast list) | everyone, especially Kerala families, nurses, parents | one "Say it better" tip (wrong → right) with the link, 3 times a week | **1st priority**: free, trusted, where the audience already is |
| **YouTube** (Shorts + a few longer videos) | huge in India; people search "spoken English", "interview English" | Shorts: one mistake and the better way, said aloud (20–30 s). Longer: "Answer *Tell me about yourself*" walk-throughs | **2nd priority**: videos keep bringing people for years through search |
| **Instagram** (Reels) | students and young adults | the same Shorts, reposted as Reels | **3rd**: good reach for young people; reuse the YouTube clips, don't make separate content |
| **Facebook** (groups and page) | people 30+, Kerala parents, nurses' groups (Kerala nurses abroad, nursing students) | helpful answers and tips in groups you join and take part in; the English at home guide for parents | **Useful for groups only**: join, help first, share the link only where allowed |
| **LinkedIn** | professionals, HR, college placement officers, teachers | one email or meeting phrase a week ("Instead of *Kindly do the needful*, write …"); short posts about building the site | **For credibility and institutions**, not volume. This is where colleges and companies notice you |
| Telegram | exam and job aspirants who join study channels | a daily tip channel | Optional, later |
| Quora | people asking English questions | answer the question properly, link the matching lesson | Optional: slow but lasting traffic |
| ShareChat / Moj | regional-language audiences | tips (explanations stay in English) | Try only if the others work |
| Local press (Kerala English and Malayalam papers, local news sites) | parents, teachers, local institutions | a short note: "Free English website made in Thiruvananthapuram" | One-off, free, good credibility |
| Institutions | nursing colleges, ITIs, college placement cells, libraries, Kudumbashree units; possibly state employability and migrant-support agencies (for example the Kerala Knowledge Economy Mission or NORKA Roots: check their current programmes first) | offer it free for their students; a one-page poster with a QR code | **High value**: one partner can bring hundreds of learners and later become a paying institution |

**Advice:** pick **WhatsApp + YouTube Shorts** first (reposting Shorts to Instagram costs nothing extra), add Facebook
groups for nurses and parents, and LinkedIn once a week. Spreading across everything at once with no team leads to
giving up.

### Measure only what you can see
Visits (GoatCounter), sign-ups (Supabase → Authentication → Users), support payments (Razorpay). Tag links:
`https://sayitwell.in/?ref=whatsapp`, `?ref=youtube`, `?ref=instagram`, `?ref=facebook`, `?ref=linkedin`. Check once a
week; do more of what works.

### Weekly routine
- Sunday (1 hour): prepare 3 WhatsApp tips and 2 short videos from existing lessons.
- Through the week (10 minutes a day): post.
- Saturday (30 minutes): check visits, sign-ups and payments; note what worked.

### Don't
Paid ads (too early), buying followers, posting the link in groups you aren't part of, invented numbers or reviews,
promising jobs, visas or results.

### Tip videos (built 2026-11-19)
`npm run videos` makes vertical 1080×1920 MP4s (about 20 s each) for YouTube Shorts, Instagram Reels and WhatsApp
Status, on this Mac, free (needs ffmpeg and Google Chrome). Source: the 65 common slips in the writing checker
(`src/courses/english-usage/checker-rules.ts`), so videos match the lessons. Script: `scripts/video/make-videos.ts`.
- Shows the slip crossed out, then the better sentence, why, and an end card with sayitwell.in. The voice (macOS
  "Rishi", Indian English; `--voice Veena` etc. for others) reads only the better sentence, twice, never the mistake.
- Output in `videos/`: `<nn>-<id>.mp4` and `<nn>-<id>.txt` (a caption to paste, with `?ref=video` and hashtags).
- `--only take-bath,prepone` or `--limit 3` for a few; `RIGHT` in the script gives cleaner "better" sentences where
  the checker's example carries extra test words. New checker rules become new videos automatically.
- Post about 3 a week; the same file works on all three platforms.

### Ready-made help on offer (no deploy needed)
A post bank (about 60 tips from the lessons, each with wrong vs right, a one-line reason and the lesson link), a
one-page poster with a QR code, and 20–30 second video scripts.

---

## 5. Decisions so far (2026-11-19)
- AI off at launch; visit counter stays on GoatCounter `quiethourstudio` for now.
- Sign-up stays optional; add timed "save your progress" prompts.
- Support payments through the Razorpay Payment Button (brand name "Say It Well"; the account is education-category, so
  other kinds of sites need their own Razorpay account).
- Next build priorities, in order: Cloudflare Pages move, Resend for emails, backup script, running-costs bar,
  timed sign-up prompts.

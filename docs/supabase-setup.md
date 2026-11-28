# Setting up accounts (Supabase)

Accounts are optional for learners. They sync progress between devices and power the weekly leaderboard.
The site already has the project address and the publishable key (`src/content/site.ts`). The steps below are all
done in dashboards; none of them needs a new deploy. **Never put the secret / service_role key in the site or Git.**

Project: https://supabase.com/dashboard/project/glivdquhqwyjunmymgcj

## 1. Create the tables (2 minutes)

SQL Editor → New query → paste the whole of `supabase/schema.sql` → Run. It's safe to run again later.
This creates `profiles`, `progress` and `xp_days` with row-level security (each person sees only their own rows), the
`weekly_leaderboard()` function (nicknames and weekly XP of adults who opted in) and `delete_my_account()`.

## 2. Allowed addresses (1 minute)

Authentication → URL Configuration:
- **Site URL**: the live address, `https://sayitwell.in`.
- **Redirect URLs**: add `https://sayitwell.in/**`, `http://localhost:4182/**` and
  `http://localhost:5173/**` (the last two are for testing on this computer). Add your own domain later if you buy one.

## 3. Google sign-in (10 minutes)

1. Google Cloud Console (console.cloud.google.com) → create a project, e.g. "Say It Well".
(The site was renamed on 2026-11-18: if these were set up under its working name, Real-World English, change the app
name, sender name and email subject to Say It Well.)
2. APIs & Services → OAuth consent screen (Google Auth Platform → Branding): app name **Say It Well**, support
   email **hello@sayitwell.in**, app home page and privacy policy links (`https://sayitwell.in/#/privacy`),
   audience **External**. Scopes: just email and profile (the defaults).
3. Clients → Create client → **Web application**. Two different boxes:
   - **Authorized JavaScript origins** (bare addresses only, no path, no trailing `/`):
     `https://sayitwell.in` and, for testing, `http://localhost:4182`. Optional.
   - **Authorized redirect URIs** (scroll down): `https://glivdquhqwyjunmymgcj.supabase.co/auth/v1/callback`
     (exactly this, no trailing `/`).
4. Copy the Client ID and Client secret into Supabase → Authentication → Sign In / Providers → Google → enable → Save.
5. Back in Google: **Publish** the app (Audience → Publish app) so anyone can sign in, not only test users.

## 4. Email sign-in links (10 minutes)

Supabase's built-in email only sends to your own team's addresses and only a few per hour, so it can't serve the
public. Connect your own sender in Authentication → Emails → SMTP Settings. Two free options:
- **Gmail** (quickest): turn on 2-Step Verification for hello@sayitwell.in, create an **App password**
  (Google Account → Security → App passwords), then in Supabase: host `smtp.gmail.com`, port `465`, user
  `hello@sayitwell.in`, password = the app password, sender name **Say It Well**. Gmail allows about
  500 emails a day.
- **Resend** (resend.com, 3,000 emails a month free): needs a domain of your own to send from.

Optional: Authentication → Emails → Templates → "Magic link": change the subject to "Your Say It Well sign-in
link" and keep the `{{ .ConfirmationURL }}` link in the message.

## 5. Good to know

- **Free plan pause**: a free Supabase project pauses after 7 days with no activity. The learning site keeps working,
  but sign-in and the leaderboard stop until you click **Restore** in the dashboard. Upgrade (paid) to avoid this.
- **Under-18s**: the sign-up form asks for a parent's or guardian's name, email and agreement, and keeps minors off the
  leaderboard. This is a reasonable start; before promoting the site to schools, ask a lawyer whether India's DPDP
  rules need a stronger check (for example, emailing the parent to confirm). <!-- REVIEW: legal check for minors -->
- **Removing someone**: Authentication → Users → delete; their profile, progress and XP are deleted with them.
- **Changing a rude nickname**: Table Editor → profiles → edit the nickname.

## Switching on support payments (no redeploy)

The Support page (`#/support`) reads the Razorpay Payment Button id from Supabase, so payments can be switched on
after the site is live:

1. Run `supabase/schema.sql` again if you haven't since 18 November 2026 (it adds the `site_settings` table; safe to
   re-run).
2. In Razorpay: add `https://sayitwell.in` under Account & Settings → Website and app details, wait for approval,
   then Payment Button → Create (for example "Support Say It Well", any amount; collect name and email).
3. Copy the button id (it starts `pl_`).
4. Supabase → Table Editor → `site_settings` → the row `support_button_id` → paste the id into `value` → Save.

Open https://sayitwell.in/#/support: the button shows at once. To switch payments off, empty the value.


## Branded sign-in emails
Supabase's default emails say "Supabase Auth" and nothing about the site. Paste the templates in `supabase/emails/`
into Authentication → Emails → Templates: `confirm-signup.html` into **Confirm signup** (subject "Confirm your email
for Say It Well") and `magic-link.html` into **Magic Link** (subject "Your Say It Well sign-in link"). They hard-code the
name, colours and address (Supabase can't read site.ts), so update them if those change. The sender stays
"Supabase Auth <noreply@mail.app.supabase.io>" until a custom SMTP sender is set up (Authentication → Emails → SMTP).

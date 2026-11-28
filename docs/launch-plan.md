# Launch plan: sayitwell.in

Release: Saturday 28 November 2026 (prep on 27 November). One upload only (Netlify credits are low), so finish and
test everything locally first: `npm run check`, `npm run build`, then a browser test against `vite preview`.

## Done in the code
- Site name, owner (Little Leaf Labs), contact (hello@sayitwell.in) and address (https://sayitwell.in) in
  `src/content/site.ts`.
- Support page with the Razorpay Payment Button; the button id is read from Supabase, so payments switch on
  without a redeploy. Refund policy page (`#/refunds`).
- Installable as an app: the app manifest, the icons (separate **maskable icons** with extra padding, so Android's
  round crop never cuts the bubble), full screen.
- **Offline support** (2026-11-18): `public/sw.js`, registered by `src/lib/offline.ts`. After the first visit the
  site opens without internet; lessons already opened, and the next 3 on the path (fetched ahead unless the
  phone is saving data), keep working offline. A note shows while offline. The Privacy page explains it.
- **Plain policy pages** (gap 1, 2026-11-18): https://sayitwell.in/about, /contact, /terms, /privacy and /refunds
  are real HTML pages that read without JavaScript (for Razorpay's check and Google). They're rendered at build time
  from the same components as the in-app pages (`src/static-pages.tsx`, the `staticPages` plugin in vite.config.ts),
  so wording changes in one place. Give Razorpay these addresses.
- **Sitemap** (gap 2): `sitemap.xml` and `robots.txt` (with the sitemap line) are made at build time from `site.url`.
- **iPhone sign-in note** (gap 6): on the sign-in page, only inside an iPhone home-screen app, a note explains that
  sign-in finishes in Safari and how to move progress across.

## Gaps still open
| # | Gap | What to do | Who |
|---|-----|-----------|-----|
| 3 | Google doesn't know the site exists | After going live: add sayitwell.in to Google Search Console (free); prove ownership with a TXT record in Hostinger DNS; submit the sitemap | Owner, after the upload |
| 4 | Only the home page can appear in Google (lessons are `#/` pages) | Accept for now: people search for the name. Revisit only if search traffic matters later | Nobody now |
| 5 | Visit counts use the old GoatCounter code `quiethourstudio` | Owner's decision (2026-11-19): keep it for now; a `sayitwell` code later needs a deploy | Later |
| 7 | Offline: a lesson never opened (beyond the 3 fetched ahead) needs the internet the first time | Accept for now. A "Save this unit for offline" button could come later if learners ask | Later |

## Launch decisions (2026-11-19)
- **AI features off at launch**: no `LLM_API_KEY` / `LLM_MODEL` in Netlify. Quill, AI hints and "Explain it another
  way" use their built-in fallbacks. Turning AI on later = add the two variables, then one deploy.
- **Visit counts**: keep GoatCounter `quiethourstudio` for now.
- **Upload timing**: only when at least one spare deploy is left for fixes (ideally just after the Netlify credit
  reset). First test locally: Google sign-in through to the profile, email-link sign-in, Delete my account, under-18
  sign-up, sign-out and sign-in on a second browser.
- **After the upload, test live**: phone microphone and speaking coach, install + airplane mode, Google sign-in on
  sayitwell.in, /privacy shows "Signing in with Google"; then submit sitemap.xml in Search Console and, 24 h after the
  domain verification, Google Cloud → Verification Center → "I have fixed the issues".

## Owner steps, in order
1. Wait for DNS (A `@` → 75.2.60.5, CNAME `www` → sayitwell.netlify.app) and Netlify's HTTPS certificate; set
   sayitwell.in as the primary domain.
2. Run `supabase/schema.sql` again in Supabase (adds `site_settings`).
3. Upload the site once.
4. Add `https://sayitwell.in/**` to the redirect lists in Supabase (Auth → URL configuration) and Google sign-in.
5. Check the pages load: home, Support, and the plain pages https://sayitwell.in/contact, /terms, /privacy,
   /refunds (these are the addresses to give Razorpay). On a phone: install the app, turn on
   airplane mode, open it again.
6. Razorpay: submit the website form (login needed to pay: No), create the Payment Button, paste its id into
   Supabase `site_settings` → `support_button_id`.
7. Hostinger: set up email forwarding for hello@sayitwell.in (Hostinger adds the MX records).
8. Google Search Console (gap 3).
9. Test the microphone on a real phone; check the BBC links on `#/more`.

Growth, running costs, sign-up and marketing decisions: docs/growth-and-costs.md.

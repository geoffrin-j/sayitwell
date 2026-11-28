/**
 * Site details shown in the footer and on the About, Contact and policy pages.
 * Everything in [square brackets] is a placeholder: replace it before the site
 * goes live. The pages highlight any text still in brackets, so missed
 * placeholders are easy to spot.
 */
export const site = {
  /** The site's name. The only place it's written: the header and footer logo, the home page, the course, the page
      title, link previews (index.html, via vite.config.ts), the app manifest and the preview image all read it.
      The logo shows the last word in the accent colour. */
  name: "Say It Well",
  /** Prefix for everything this site saves in the browser (progress "<prefix>:v1", theme, sign-in). Changing it
      makes every browser start afresh, so never change it after launch. */
  storagePrefix: "siw",
  /** Shorter name under the icon on a phone's home screen (12 characters or fewer). */
  shortName: "Say It Well",
  /** The browser bar and phone splash-screen colour (index.html and the app manifest); the light background. */
  themeColor: "#F5F5F2",
  /** One line for the app manifest and link previews. */
  description: "Free, practical English for everyday life and work: grammar, punctuation, pronunciation, emails, calls and interviews.",
  tagline: "Free, practical English for everyday life and work.",
  /** Person or organisation that runs the site. */
  owner: "Little Leaf Labs",
  email: "hello@sayitwell.in",
  /** The live address (domain bought 2026-11-18). Link previews use it when the build doesn't supply SITE_URL/URL. */
  url: "https://sayitwell.in",
  /** Courts named in the Terms. Usually the owner's city and state. */
  jurisdiction: "Thiruvananthapuram (Trivandrum), Kerala",
  /** How quickly you answer messages. */
  responseTime: "3 working days",
  /** Company whose AI checks written answers (Quill). Keep in step with LLM_PROVIDER. */
  aiProvider: "Google (Gemini API)",
  /** Supabase project for optional accounts. The publishable key is meant to be public (row-level security protects
      the data); the secret / service_role key must never be put here or anywhere in the site. */
  supabaseUrl: "https://glivdquhqwyjunmymgcj.supabase.co",
  supabaseKey: "sb_publishable_zYkwYCyofhBQsisJV2dRiQ_jU1uLq8u",
  /** Google OAuth "Web application" Client ID (ends in .apps.googleusercontent.com; public, not a secret). With it,
      "Sign in with Google" is Google's own button and Google names this site (sayitwell.in), not the Supabase address;
      the same Client ID must be in Supabase → Sign In / Providers → Google. Empty = the older redirect sign-in. */
  googleClientId: "1007019061190-hplq7u54302d6dunv1fvv534sbiu5ms6.apps.googleusercontent.com",
  /** GoatCounter site code (the "xyz" in xyz.goatcounter.com) for visit counts; empty = no counting. */
  goatcounter: "quiethourstudio",
  /** Fallback Razorpay Payment Button id ("pl_…") for the Support page (#/support, components/Support.tsx). The
      live id is normally set in Supabase (site_settings → support_button_id), so it can be switched on without a
      redeploy; this is used only if that's empty. Razorpay runs the checkout: no keys or payment code in the site. */
  supportButtonId: "",
  /** Days within which a support payment made by mistake can be refunded (Support page and Terms). */
  supportRefundDays: 7,
  /** Working days a refund takes to reach the payer (Support page and Terms). */
  supportRefundTime: "5–7 working days",
  /** Date the policies were last changed. */
  policiesUpdated: "28 November 2026",
};

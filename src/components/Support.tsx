import { useEffect, useRef, useState } from "react";
import { site } from "../content/site";
import { href } from "../lib/hooks";
import { siteSetting } from "../lib/settings";

/**
 * Optional support payments (#/support; owner's choice, 2026-11-18): a short explanation, then Razorpay's Payment
 * Button, which opens Razorpay's checkout on this page. The button id comes from Supabase (site_settings →
 * support_button_id, read by siteSetting) so the owner can switch payments on without a redeploy; site.supportButtonId
 * is the fallback. Until there's an id, the page says payments will open soon. No keys, order code or payment data in
 * the site: Razorpay runs the checkout. Every lesson stays free. Linked from the footer, About, Terms and Refunds.
 */

/** Razorpay's script for Payment Buttons. */
const BUTTON_SCRIPT = "https://checkout.razorpay.com/v1/payment-button.js";

function RazorpayButton({ id }: { id: string }) {
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => {
    const f = form.current;
    if (!f) return;
    // Razorpay's script draws the button inside the form it's placed in.
    const script = document.createElement("script");
    script.src = BUTTON_SCRIPT;
    script.async = true;
    script.dataset.payment_button_id = id;
    f.appendChild(script);
    return () => {
      f.replaceChildren();
    };
  }, [id]);
  return <form ref={form} className="support-button" aria-label="Pay with Razorpay" />;
}

export function SupportPage() {
  // undefined while checking Supabase; then the id, or "" if payments aren't on yet.
  const [buttonId, setButtonId] = useState<string | undefined>(undefined);
  useEffect(() => {
    let live = true;
    // Local testing only (`npm run dev`, removed from the live build): http://localhost:5173/?button=pl_…#/support
    // uses that button instead, e.g. a Razorpay Test Mode button, so a test payment needs no change in Supabase.
    const testId = import.meta.env.DEV ? new URLSearchParams(location.search).get("button") : null;
    if (testId) {
      setButtonId(testId);
      return;
    }
    siteSetting("support_button_id").then((id) => {
      if (live) setButtonId(id || site.supportButtonId.trim());
    });
    return () => {
      live = false;
    };
  }, []);

  return (
    <main className="narrow info-page">
      <a className="back" href={href.home}>
        Home
      </a>
      <h1 className="page-title">Support {site.name}</h1>
      <p>
        Every lesson on {site.name} is free, for everyone, and it always will be. If the site has helped you, or someone you
        know, you can help keep it running with a small payment of any amount.
      </p>
      <h2 className="section-title">What your support pays for</h2>
      <ul>
        <li>Hosting, so the site stays fast and free.</li>
        <li>The AI that checks written answers and gives hints.</li>
        <li>Time to write new lessons, listening practice and work packs.</li>
      </ul>

      {buttonId === undefined ? (
        <p className="muted" role="status">
          Loading the payment button…
        </p>
      ) : buttonId ? (
        <section aria-labelledby="support-pay">
          <h2 id="support-pay" className="section-title">
            Make a payment
          </h2>
          <p className="muted">
            Razorpay opens on this page. You can pay by UPI, card or net banking. We never see your card, UPI or bank details.
          </p>
          <RazorpayButton id={buttonId} />
        </section>
      ) : (
        <p className="muted">Support payments will open here soon. Thank you for thinking of it.</p>
      )}

      <h2 className="section-title">Good to know</h2>
      <ul>
        <li>It's completely optional. It doesn't unlock anything, and nobody has to pay.</li>
        <li>
          It's a payment to {site.owner}, not a donation to a charity, so we can't give a tax-exemption (80G) receipt.
        </li>
        <li>
          Paid by mistake, or the wrong amount? Write to <a href={`mailto:${site.email}`}>{site.email}</a> within{" "}
          {site.supportRefundDays} days with the payment ID, and we'll refund it to the original payment method. It reaches
          you in {site.supportRefundTime}.
        </li>
      </ul>
      <p className="muted">
        More in our <a href={href.info("terms")}>Terms</a> and <a href={href.info("privacy")}>Privacy policy</a>.
      </p>
    </main>
  );
}

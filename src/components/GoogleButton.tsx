import { useEffect, useRef, useState } from "react";
import { site } from "../content/site";
import { signInWithGoogleToken } from "../lib/cloud";

/**
 * "Sign in with Google" using Google's own button (Google Identity Services). Google's sign-in window opens from this
 * site, so Google names sayitwell.in (and, once Google approves the branding, "Say It Well") instead of the Supabase
 * address. The button returns an ID token; cloud.ts hands it to Supabase. Google draws the button, so its look is
 * Google's. Needs site.googleClientId; if Google's script can't load (blocked, offline), `fallback` is shown instead.
 */

const SCRIPT = "https://accounts.google.com/gsi/client";

type Gsi = {
  accounts: {
    id: {
      initialize(o: Record<string, unknown>): void;
      renderButton(el: HTMLElement, o: Record<string, unknown>): void;
    };
  };
};

let scriptP: Promise<Gsi> | null = null;
function loadGsi(): Promise<Gsi> {
  scriptP ??= new Promise<Gsi>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = SCRIPT;
    s.async = true;
    s.onload = () => {
      const g = (window as unknown as { google?: Gsi }).google;
      if (g) resolve(g);
      else reject(new Error("Google sign-in didn't load"));
    };
    s.onerror = () => {
      scriptP = null;
      reject(new Error("Google sign-in didn't load"));
    };
    document.head.appendChild(s);
  });
  return scriptP;
}

/** A random one-time value, and its SHA-256 (Google gets the hash, Supabase the raw value, so a token can't be reused). */
async function makeNonce(): Promise<{ raw: string; hashed: string }> {
  const raw = Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("");
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(raw));
  const hashed = Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
  return { raw, hashed };
}

export function GoogleButton({ fallback }: { fallback: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let live = true;
    Promise.all([loadGsi(), makeNonce()])
      .then(([google, nonce]) => {
        const el = box.current;
        if (!live || !el) return;
        google.accounts.id.initialize({
          client_id: site.googleClientId,
          nonce: nonce.hashed,
          context: "signin",
          ux_mode: "popup",
          callback: async (res: { credential?: string }) => {
            if (!res.credential) return;
            setBusy(true);
            setErr(null);
            const problem = await signInWithGoogleToken(res.credential, nonce.raw);
            if (live) {
              setBusy(false);
              setErr(problem);
            }
          },
        });
        google.accounts.id.renderButton(el, {
          type: "standard",
          theme: "outline",
          size: "large",
          text: "continue_with",
          shape: "rectangular",
          logo_alignment: "left",
          width: 280,
        });
      })
      .catch(() => {
        if (live) setFailed(true);
      });
    return () => {
      live = false;
    };
  }, []);

  if (failed) return <>{fallback}</>;
  return (
    <div className="signin-google-box">
      <div ref={box} className="signin-google-gsi" aria-busy={busy} />
      {busy && (
        <p className="muted small" role="status">
          Signing you in…
        </p>
      )}
      {err && <p className="account-error">{err}</p>}
    </div>
  );
}

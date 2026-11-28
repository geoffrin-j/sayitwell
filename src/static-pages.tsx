/**
 * Plain HTML copies of the About, Contact, Terms, Privacy and Refund pages (gap 1 in docs/launch-plan.md), so they
 * can be read without JavaScript: Razorpay's website check and search engines see the text, not an empty page. They
 * are rendered at build time (the `staticPages` plugin in vite.config.ts loads this file) from the same components as
 * the in-app pages (#/terms and so on), so the wording lives in one place: src/components/SitePages.tsx.
 */
import { renderToStaticMarkup } from "react-dom/server";
import { Footer, InfoPageView, WordmarkIcon, WordmarkText, infoPages, type InfoPage } from "./components/SitePages";
import { site } from "./content/site";
import { courses } from "./courses/registry";
import { storeKey } from "./lib/storage";

export { infoPages, site };

/** The browser key for the saved light/dark choice, so a plain page shows the same theme as the app. */
export const themeKey = storeKey("theme");

export function renderInfoPage(page: InfoPage): { title: string; body: string } {
  const title = infoPages.find((p) => p.id === page)!.title;
  const body = renderToStaticMarkup(
    <div className={`shell subject-${courses[0].subject}`}>
      <nav className="topbar" aria-label="Main">
        <a className="wordmark" href="#/">
          <WordmarkIcon />
          <WordmarkText />
        </a>
        <div className="topbar-links">
          <a href="#/">Lessons</a>
        </div>
      </nav>
      <InfoPageView page={page} />
      <Footer />
    </div>,
  );
  return { title, body };
}

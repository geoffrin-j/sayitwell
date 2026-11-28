import { site } from "../content/site";

/**
 * "Report a mistake": opens the learner's email app with a message already addressed and labelled with where
 * they are, so reports arrive with enough detail to fix. No account or backend needed.
 */
export function reportHref(where: string, detail?: string) {
  const subject = `Mistake in ${where}`;
  const body = [
    `Where: ${where}`,
    detail ? detail : "",
    `Page: ${location.href}`,
    "",
    "What's wrong (and what you think it should say):",
    "",
  ]
    .filter((l, i) => l || i > 2)
    .join("\n");
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function ReportLink({ where, detail, label = "Report a mistake" }: { where: string; detail?: string; label?: string }) {
  return (
    <a className="report-link" href={reportHref(where, detail)}>
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path d="M3 14V2.5M3 3h8l-1.6 2.7L11 8.5H3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {label}
    </a>
  );
}

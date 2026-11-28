"""Writes src/styles-clinic.css, the site's "Calm clinic" design: a token set (light and dark) plus shape rules. Run: python3 scripts/gen_design_css.py"""
OUT = __import__("os").path.join(__import__("os").path.dirname(__import__("os").path.abspath(__file__)), "..", "src", "styles-clinic.css")

SERIF_CORM = '"Cormorant Garamond", "Iowan Old Style", Georgia, serif'
SERIF_MARC = '"Marcellus", "Iowan Old Style", Georgia, serif'

D = {
  "clinic": dict(
    note="Norianvale reference: calm white and deep green, elegant thin serif, squarer cards, numbered process line.",
    light=dict(bg="#f5f5f2", bg_deep="#ecece7", surface="#ffffff", surface_2="#efefea", card="#ffffff", ink="#25302b",
               text="#4a5450", muted="#5f6864", rule="rgba(37,48,43,.1)", border="rgba(37,48,43,.13)",
               topbar="rgba(255,255,255,.94)", shadow="0 6px 20px rgba(37,48,43,.06)",
               band="linear-gradient(115deg,#e7ece8 0%,#f3f3ef 100%)",
               en="#4a6359", en_2="#6b8478", en_soft="rgba(74,99,89,.11)", script="#4a6359",
               yellow="#4a6359", yellow_ink="#ffffff", yellow_soft="#e4ebe6", blue_soft="#e9ece9", blue_strong="#dde4df",
               peach_soft="#f1f1ec", cta_bg="#4a6359", cta_ink="#ffffff", book_a="#4a6359", book_b="#8aa196"),
    dark=dict(bg="#151a18", bg_deep="#111513", surface="#1e2522", surface_2="#252d29", card="#1e2522", ink="#eef1ee",
              text="#cfd6d2", muted="#9aa39f", rule="rgba(238,241,238,.08)", border="rgba(238,241,238,.13)",
              topbar="rgba(21,26,24,.94)", shadow="0 12px 30px rgba(0,0,0,.32)",
              band="linear-gradient(115deg,#1c2622 0%,#181d1b 100%)",
              en="#9cc0ae", en_2="#b7d3c4", en_soft="rgba(156,192,174,.14)", script="#9cc0ae",
              yellow="#9cc0ae", yellow_ink="#151a18", yellow_soft="rgba(156,192,174,.15)", blue_soft="#1f2925",
              blue_strong="#28342f", peach_soft="#222724", cta_bg="#24302b", cta_ink="#eef1ee", book_a="#4a6359", book_b="#6b8478"),
    serif=SERIF_CORM, heading_weight=500, script_font=SERIF_CORM,
    extra="""
{R} h1, {R} h2, {R} .lp-title, {R} .lp-h2 {{ font-weight: 500; letter-spacing: -.01em; }}
{R} .lp-title {{ font-size: clamp(2.5rem, 8.5vw, 4.2rem); line-height: 1; }}
{R} .lp-script {{ font-style: italic; font-size: 1em; font-weight: 500; line-height: inherit; }}
{R} .lp-script::after {{ display: none; }}
{R} .lp-tag {{ background: transparent; padding: 0; color: var(--muted); letter-spacing: .16em; text-transform: uppercase; font-size: .76rem; }}
/* Squarer, quieter shapes. */
{R} .lp-btn {{ border-radius: 6px; font-weight: 600; }}
{R} .lp-btn-light {{ border-color: var(--border); }}
{R} .lp-about-card, {R} .lp-card, {R} .lp-step, {R} .lp-cta, {R} .path-card {{ border-radius: 12px; }}
{R} .lp-art {{ border-radius: 14px; background: linear-gradient(160deg, var(--blue-soft), var(--surface-2)); padding: 1rem; }}
{R} .lp-blob, {R} .lp-blob-2 {{ display: none; }}
{R} .lp-note {{ font-family: {serif}; font-style: italic; }}
{R} .lp-card {{ align-items: flex-start; text-align: left; background: var(--surface-2); border: 0; }}
{R} .lp-card-peach, {R} .lp-card-blue {{ background: var(--surface-2); }}
{R} .lp-card:last-child {{ background: var(--en); color: var(--grad-ink); }}
{R} .lp-card:last-child h3, {R} .lp-card:last-child p, {R} .lp-card:last-child .lp-explore {{ color: var(--grad-ink); }}
{R} .lp-card h3 {{ font-family: {serif}; font-weight: 500; font-size: 1.4rem; }}
{R} .lp-icon {{ background: transparent; border: 1.5px solid currentColor; border-radius: 10px; color: var(--en); }}
{R} .lp-card:last-child .lp-icon {{ color: var(--grad-ink); }}
{R} .lp-yellow {{ background: transparent; color: var(--en); }}
/* The three steps join up with a line, like a process. */
@media (min-width: 760px) {{
  {R} .lp-steps {{ position: relative; }}
  {R} .lp-steps::before {{ content: ""; position: absolute; left: 8%; right: 8%; top: 2.55rem; height: 1px; background: var(--border); z-index: 0; }}
}}
{R} .lp-step {{ position: relative; z-index: 1; flex-direction: column; align-items: center; text-align: center; background: transparent; border: 0; box-shadow: none; }}
{R} .lp-step-n {{ width: 2.2rem; height: 2.2rem; font-size: 1rem; }}
{R} .lp-step h3 {{ font-family: {serif}; font-weight: 500; font-size: 1.35rem; }}
{R} .lp-cta-script {{ font-family: {serif}; font-style: italic; transform: none; color: var(--cta-ink); opacity: .85; }}
{R} .lp-btn-yellow {{ background: var(--card); color: var(--ink); border-radius: 6px; }}
""",
  ),
}

KEYS = ["bg", "bg_deep", "surface", "surface_2", "card", "ink", "text", "muted", "rule", "border", "topbar", "shadow", "band",
        "en", "en_2", "en_soft", "script", "yellow", "yellow_ink", "yellow_soft", "blue_soft", "blue_strong", "peach_soft",
        "cta_bg", "cta_ink", "book_a", "book_b"]


def tokens(t, extra=""):
    lines = [f"  --{k.replace('_', '-')}: {t[k]};" for k in KEYS]
    lines += [f"  --en-grad: {t['en']};", f"  --en-glow: {t['en_soft']};", f"  --gold: {t['script']};"]
    return "\n".join(lines) + extra


out = ["/* ---------- The site's design: \"Calm clinic\" ----------",
       "   Chosen by the owner on 2026-11-11 from five previews. Calm off-white and deep green, an elegant serif",
       "   (Cormorant Garamond), squarer buttons and cards, a numbered process line. A token set over styles-site.css",
       "   plus shape rules, applied through data-design=\"clinic\" on <html> (src/lib/theme.ts). */", ""]
for name, d in D.items():
    R = f':root[data-look="paper"][data-design="{name}"]'
    fonts = f"\n  --font-serif: {d['serif']};\n  --font-script: {d['script_font']};"
    out.append(f"/* {name}: {d['note']} */")
    out.append(f"{R} {{\n{tokens(d['light'], fonts)}\n}}")
    out.append(f"@media (prefers-color-scheme: dark) {{\n  {R}:not([data-theme=\"light\"]) {{\n{tokens(d['dark'])}\n  }}\n"
               f"  {R}:not([data-theme=\"light\"]) .subject-english {{ --grad-ink: {d['dark']['bg']}; }}\n}}")
    out.append(f"{R}[data-theme=\"dark\"] {{\n{tokens(d['dark'])}\n}}")
    out.append(f"{R}[data-theme=\"dark\"] .subject-english {{ --grad-ink: {d['dark']['bg']}; }}")
    out.append(f"{R} h1, {R} h2, {R} .hero-title {{ font-weight: {d['heading_weight']}; }}")
    out.append(d["extra"].format(R=R, serif=d["serif"]))

open(OUT, "w").write("\n".join(out))
print("wrote", OUT)

import { Fragment, type ReactNode } from "react";

/** A block of pseudocode or program code (between ``` lines), shown as written. */
interface CodeBlock {
  code: string[];
}
const isCode = (b: unknown): b is CodeBlock => typeof b === "object" && b !== null && "code" in b;

/**
 * Renders **bold**, *italics*, $inline maths$, `code` and line breaks inside content strings. Lines starting with
 * "|" form a table (first row the header, "|---|" rows skipped), as data tables in exam questions.
 * Lines between ``` fences are a code block (pseudocode), kept exactly as written, with line numbers
 * when the fence says ```numbered.
 */
export function RichText({ text }: { text: string }) {
  const blocks: (string | string[][] | (CodeBlock & { numbered: boolean }))[] = [];
  let code: (CodeBlock & { numbered: boolean }) | null = null;
  for (const line of text.split("\n")) {
    if (line.trim().startsWith("```")) {
      if (code) {
        blocks.push(code);
        code = null;
      } else code = { code: [], numbered: line.includes("numbered") };
      continue;
    }
    if (code) {
      code.code.push(line);
      continue;
    }
    if (line.trim().startsWith("|")) {
      const cells = line.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
      const last = blocks[blocks.length - 1];
      if (cells.every((c) => /^:?-+:?$/.test(c))) continue;
      if (Array.isArray(last)) last.push(cells);
      else blocks.push([cells]);
    } else blocks.push(line);
  }
  if (code) blocks.push(code);
  return (
    <>
      {blocks.map((b, i) =>
        isCode(b) ? (
          <span key={i} className={`rt-code${b.numbered ? " is-numbered" : ""}`} role="group" aria-label="Code">
            {b.code.map((l, k) => (
              <span key={k} className="rt-code-line" data-n={k + 1}>
                {l || " "}
              </span>
            ))}
          </span>
        ) : Array.isArray(b) ? (
          <span key={i} className="rt-table-wrap">
            <table className="rt-table">
              <thead>
                <tr>
                  {b[0].map((c, k) => (
                    <th key={k} scope="col">{renderLine(c)}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.slice(1).map((row, r) => (
                  <tr key={r}>
                    {row.map((c, k) => (
                      <td key={k}>{renderLine(c)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </span>
        ) : (
          <Fragment key={i}>
            {i > 0 && typeof blocks[i - 1] === "string" && <br />}
            {renderLine(b)}
          </Fragment>
        ),
      )}
    </>
  );
}

// This site has no maths, so "$" is plain text (prices) and KaTeX isn't loaded. The old maths path stays switched off.
const MATHS = false;

function renderLine(line: string): ReactNode[] {
  return (MATHS ? line.split(/(\$[^$]+\$)/g) : [line]).map((part, i) => {
    if (MATHS && part.startsWith("$") && part.endsWith("$") && part.length > 2) {
      const pieces = wrapPieces(part.slice(1, -1));
      return pieces.length === 1 ? (
        <MathTex key={i} tex={pieces[0]} />
      ) : (
        <Fragment key={i}>
          {pieces.map((tex, k) => (
            <Fragment key={k}>
              {k > 0 && " "}
              <MathTex tex={tex} />
            </Fragment>
          ))}
        </Fragment>
      );
    }
    return part.split(/(\*\*[^*]+\*\*|`[^`]+`|(?<![*\p{L}\p{N}])\*(?=[^\s*])[^*\n]*?[^\s*]\*(?![*\p{L}\p{N}])|(?<![*\p{L}\p{N}])\*[^\s*]\*(?![*\p{L}\p{N}]))/gu).map((seg, j) =>
      seg.startsWith("**") && seg.endsWith("**") ? (
        <strong key={`${i}-${j}`}>{seg.slice(2, -2)}</strong>
      ) : seg.length > 2 && seg.startsWith("*") && seg.endsWith("*") ? (
        // *word*: italics, e.g. a word mentioned as a word in English lessons.
        <em key={`${i}-${j}`}>{seg.slice(1, -1)}</em>
      ) : seg.length > 2 && seg.startsWith("`") && seg.endsWith("`") ? (
        <code key={`${i}-${j}`} className="rt-inline-code">
          {seg.slice(1, -1)}
        </code>
      ) : (
        <Fragment key={`${i}-${j}`}>{seg}</Fragment>
      ),
    );
  });
}

/** Formulas (school-site screens only; unused here): shown as plain text. */
export function MathTex({ tex, block = false }: { tex: string; block?: boolean }) {
  return block ? <div className="math-block">{tex}</div> : <span>{tex}</span>;
}

/**
 * KaTeX can't wrap inside an inline formula, so a long one would run off a phone
 * screen. Split long formulas into pieces the line can break between:
 * reactions after each "+" and arrow, other formulas before each top-level "=".
 */
const WRAP_AT = 22;

export function wrapPieces(tex: string): string[] {
  const ce = /^\\ce\{(.*)\}$/.exec(tex);
  if (ce && balanced(ce[1])) {
    // Any reaction (arrow or '+') may break; short single species never need to.
    if (ce[1].length <= 12 || !/ (\+|->|<=>|<-|<->|=) /.test(ce[1])) return [tex];
    const tokens = splitTopLevel(ce[1], " ");
    const chunks: string[] = [];
    let cur = "";
    for (const t of tokens) {
      cur = cur ? `${cur} ${t}` : t;
      // Break after an operator: "+", or an arrow (optionally with [conditions]).
      if (t === "+" || /^(->|<-|<=>|<->|<=>>|<<=>|=)(\[.*)?$/.test(t)) {
        chunks.push(cur);
        cur = "";
      }
    }
    if (cur) chunks.push(cur);
    return chunks.length > 1 ? chunks.map((c) => `\\ce{${c}}`) : [tex];
  }
  if (tex.length <= WRAP_AT || /\\(left|begin)|&/.test(tex)) return [tex];
  const parts = splitTopLevel(tex, " = ");
  return parts.length > 1 ? parts.map((p, i) => (i === 0 ? p : `= ${p}`)) : [tex];
}

function balanced(s: string): boolean {
  let depth = 0;
  for (const ch of s) {
    if (ch === "{") depth++;
    else if (ch === "}" && --depth < 0) return false;
  }
  return depth === 0;
}

/** Splits on `sep` only outside {...} and [...]. */
function splitTopLevel(s: string, sep: string): string[] {
  const out: string[] = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === "{" || ch === "[") depth++;
    else if (ch === "}" || ch === "]") depth--;
    else if (depth === 0 && s.startsWith(sep, i)) {
      out.push(s.slice(start, i));
      start = i + sep.length;
      i += sep.length - 1;
    }
  }
  out.push(s.slice(start));
  return out.filter((x) => x.length > 0);
}

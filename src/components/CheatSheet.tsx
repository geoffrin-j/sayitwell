import type { CheatSheetScreen } from "../content/schema";
import { MathTex, RichText } from "./RichText";

/** Exam-focused revision notes. Shown at the end of a topic and on the Notes page. */
export function CheatSheet({ sheet }: { sheet: CheatSheetScreen }) {
  return (
    <section className="cheatsheet" aria-label="Cheat sheet">
      <p className="cheatsheet-kicker">Cheat sheet</p>

      {sheet.definitions && sheet.definitions.length > 0 && (
        <div className="cs-block">
          <h3>Definitions</h3>
          <dl className="cs-defs">
            {sheet.definitions.map((d) => (
              <div key={d.term}>
                <dt>
                  <RichText text={d.term} />
                </dt>
                <dd>
                  <RichText text={d.meaning} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      {sheet.formulas && sheet.formulas.length > 0 && (
        <div className="cs-block">
          <h3>Formulas</h3>
          <ul className="cs-formulas">
            {sheet.formulas.map((f) => (
              <li key={f.tex}>
                <MathTex tex={f.tex} block />
                <p>
                  <RichText text={f.note} />
                </p>
                {f.units && (
                  <p className="cs-units">
                    <RichText text={f.units} />
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="cs-block">
        <h3>Points to remember</h3>
        <ul className="cs-points">
          {sheet.points.map((p, i) => (
            <li key={i}>
              <RichText text={p} />
            </li>
          ))}
        </ul>
      </div>

      {sheet.mistakes && sheet.mistakes.length > 0 && (
        <div className="cs-block cs-mistakes">
          <h3>Common mistakes</h3>
          <ul className="cs-points">
            {sheet.mistakes.map((p, i) => (
              <li key={i}>
                <RichText text={p} />
              </li>
            ))}
          </ul>
        </div>
      )}

      {sheet.examTips && sheet.examTips.length > 0 && (
        <div className="cs-block cs-exam">
          <h3>For the exam</h3>
          <ul className="cs-points">
            {sheet.examTips.map((p, i) => (
              <li key={i}>
                <RichText text={p} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

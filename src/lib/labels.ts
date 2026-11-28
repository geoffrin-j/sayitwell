/**
 * Class for a question label. Part labels as papers print them, "(a)" or "(b)(i)", keep their lower case;
 * other labels ("Question 1 · 20 marks") use the small-capitals label style.
 */
export const labelClass = (label: unknown) => (typeof label === "string" && label.startsWith("(") ? "question-label is-part" : "question-label");

/** True when a question's text already ends with its marks, e.g. "… [2]", so the UI shouldn't add them again. */
export const showsMarks = (text: string, marks: number | undefined) => marks !== undefined && new RegExp(`\\[${marks}\\]\\s*$`).test(text);

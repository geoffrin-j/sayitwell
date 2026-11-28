/**
 * Exam conditions for the question components (the timed unit test).
 *
 * Inside an `ExamContext`, a question shows only its inputs: no Check buttons, no "I don't know",
 * no feedback, and answers stay editable. Each question registers a `mark` function that marks
 * whatever is entered at that moment (blank scores 0); the test calls them all when she finishes or
 * time runs out, and the questions then show their results as usual.
 */
import { createContext, useContext, useEffect, useRef } from "react";

/** Why marks were lost in a calculation, for the test's mark-scheme breakdown. */
export interface LostMarks {
  method: number;
  unit: number;
  sigFigs: number;
  value: number;
  blank: number;
}

export interface ExamMode {
  register(id: string, mark: () => void): () => void;
  report?(id: string, lost: LostMarks): void;
}

export const ExamContext = createContext<ExamMode | null>(null);

/**
 * Registers `mark` (always the latest version) with the test. Returns true while the question is
 * under exam conditions and not yet marked, so the component hides its buttons and feedback.
 */
export function useExam(id: string, mark: () => void, marked: boolean): boolean {
  const exam = useContext(ExamContext);
  const ref = useRef(mark);
  ref.current = mark;
  const markedRef = useRef(marked);
  markedRef.current = marked;
  useEffect(() => {
    if (!exam) return;
    return exam.register(id, () => {
      if (!markedRef.current) ref.current();
    });
  }, [exam, id]);
  return exam !== null && !marked;
}

export function useExamReport() {
  return useContext(ExamContext)?.report;
}

"use client";

import { useId, useState } from "react";
import type { ReactNode } from "react";

type Grade = "yes" | "partly" | "no";

const grades: { value: Grade; label: string }[] = [
  { value: "yes", label: "I had it" },
  { value: "partly", label: "Partly" },
  { value: "no", label: "I missed it" },
];

interface RecallProps {
  /** The question. The learner answers it from memory, without the lesson text. */
  prompt: ReactNode;
  /** The model answer, shown only after the learner writes an attempt. */
  answer: ReactNode;
  label?: string;
  rows?: number;
}

/**
 * Free recall with a self-check. The learner writes an answer first, then
 * compares it with the model answer and grades the attempt. Use it also for
 * predictions: "what will this print?" before the learner runs the code.
 */
export function Recall({ prompt, answer, label = "From memory", rows = 4 }: RecallProps) {
  const id = useId();
  const [text, setText] = useState("");
  const [revealed, setRevealed] = useState(false);
  const [grade, setGrade] = useState<Grade | null>(null);

  const hasAttempt = text.trim().length > 0;

  return (
    <section className="tyx-recall">
      <label className="tyx-label" htmlFor={id}>
        {label}
      </label>
      <div className="tyx-quiz-prompt">{prompt}</div>
      <textarea
        id={id}
        rows={rows}
        value={text}
        readOnly={revealed}
        placeholder="Write your answer before you look."
        onChange={(event) => setText(event.target.value)}
      />
      {revealed ? null : (
        <button type="button" className="tyx-btn" disabled={!hasAttempt} onClick={() => setRevealed(true)}>
          Compare with the answer
        </button>
      )}
      <div aria-live="polite">
        {revealed ? (
          <div className="tyx-recall-answer">
            <span className="tyx-label">Answer</span>
            {answer}
            <div className="tyx-recall-grade">
              <span>Your attempt:</span>
              {grades.map((g) => (
                <button
                  type="button"
                  className="tyx-btn"
                  key={g.value}
                  aria-pressed={grade === g.value}
                  onClick={() => setGrade(g.value)}
                >
                  {g.label}
                </button>
              ))}
            </div>
            {grade === "partly" || grade === "no" ? (
              <p className="tyx-feedback">Tell Claude which part you missed. The next lesson will ask for it again.</p>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import type { ReactNode } from "react";

export interface QuizQuestion {
  prompt: ReactNode;
  /** Optional code shown under the prompt. */
  code?: string;
  /**
   * The answers. Write every answer with the same number of words and, where
   * you can, the same number of characters, so that length gives no clue.
   */
  options: string[];
  /** Index of the correct answer in `options`. */
  answer: number;
  /** Shown after the learner answers. Say why the correct answer is correct. */
  explain: ReactNode;
}

interface QuizProps {
  title?: string;
  questions: QuizQuestion[];
}

type OptionState = "idle" | "right" | "wrong" | "dim";

function optionState(picked: number | null, answer: number, index: number): OptionState {
  if (picked === null) return "idle";
  if (index === answer) return "right";
  if (index === picked) return "wrong";
  return "dim";
}

/**
 * A multiple-choice quiz with feedback after each answer.
 * An answer locks when the learner picks it, so the first attempt is the one that counts.
 */
export function Quiz({ title = "Check yourself", questions }: QuizProps) {
  const [picked, setPicked] = useState<(number | null)[]>(() => questions.map(() => null));

  const answered = picked.filter((p) => p !== null).length;
  const correct = picked.filter((p, i) => p === questions[i].answer).length;

  function pick(question: number, option: number) {
    setPicked((current) => current.map((p, i) => (i === question && p === null ? option : p)));
  }

  return (
    <section className="tyx-quiz">
      <span className="tyx-label">{title}</span>
      {questions.map((q, qi) => {
        const chosen = picked[qi];
        return (
          <fieldset className="tyx-quiz-q" key={qi}>
            <legend className="tyx-quiz-prompt">
              {qi + 1}. {q.prompt}
            </legend>
            {q.code ? <pre>{q.code}</pre> : null}
            <div className="tyx-quiz-options">
              {q.options.map((option, oi) => (
                <button
                  type="button"
                  className="tyx-quiz-option"
                  key={oi}
                  disabled={chosen !== null}
                  aria-pressed={chosen === oi}
                  data-state={optionState(chosen, q.answer, oi)}
                  onClick={() => pick(qi, oi)}
                >
                  {option}
                </button>
              ))}
            </div>
            <div aria-live="polite">
              {chosen !== null ? (
                <p className="tyx-feedback">
                  <b data-ok={chosen === q.answer}>{chosen === q.answer ? "Correct." : "Not correct."}</b>{" "}
                  {q.explain}
                </p>
              ) : null}
            </div>
          </fieldset>
        );
      })}
      {answered === questions.length ? (
        <p className="tyx-score" aria-live="polite">
          <span>
            {correct} of {questions.length} correct
          </span>
          <button type="button" className="tyx-btn" onClick={() => setPicked(questions.map(() => null))}>
            Try again
          </button>
        </p>
      ) : null}
    </section>
  );
}

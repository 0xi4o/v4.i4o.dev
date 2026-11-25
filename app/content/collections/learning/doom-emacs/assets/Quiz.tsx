import { useState } from "react";
import type { ReactNode } from "react";
import { theme } from "./Lesson";

export interface QuizQuestion {
  prompt: string;
  /** Keep every option the same length in words, so that form gives no clue. */
  options: string[];
  /** Index into `options`. */
  answer: number;
  /** Shown after the reader answers. */
  why: ReactNode;
}

export interface QuizProps {
  title?: string;
  questions: QuizQuestion[];
}

/** Multiple-choice retrieval practice. Feedback shows as soon as the reader picks an option. */
export function Quiz({ title = "Recall", questions }: QuizProps) {
  const [picked, setPicked] = useState<Record<number, number>>({});
  const answered: number = Object.keys(picked).length;
  const correct: number = questions.filter(
    (q: QuizQuestion, i: number) => picked[i] === q.answer,
  ).length;

  return (
    <section
      style={{
        background: theme.card,
        border: `1px solid ${theme.rule}`,
        borderRadius: 6,
        padding: "1rem 1.25rem",
        margin: "1.5rem 0",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontFamily: theme.mono,
          fontSize: "0.75em",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: theme.accent,
        }}
      >
        <span>{title}</span>
        <span>
          {answered === questions.length
            ? `${correct} of ${questions.length} correct`
            : `${answered} of ${questions.length} answered`}
        </span>
      </div>

      {questions.map((q: QuizQuestion, i: number) => {
        const choice: number | undefined = picked[i];
        const done: boolean = choice !== undefined;
        return (
          <fieldset key={i} style={{ border: 0, padding: 0, margin: "1.25rem 0 0" }}>
            <legend style={{ padding: 0, fontWeight: 600 }}>
              {i + 1}. {q.prompt}
            </legend>
            <div style={{ display: "grid", gap: "0.4rem", marginTop: "0.6rem" }}>
              {q.options.map((option: string, j: number) => {
                const isAnswer: boolean = j === q.answer;
                const isChoice: boolean = j === choice;
                let border: string = theme.rule;
                if (done && isAnswer) border = theme.good;
                else if (done && isChoice) border = theme.bad;
                return (
                  <button
                    key={j}
                    type="button"
                    disabled={done}
                    onClick={() => setPicked((p: Record<number, number>) => ({ ...p, [i]: j }))}
                    style={{
                      textAlign: "left",
                      fontFamily: theme.mono,
                      fontSize: "0.88em",
                      color: theme.ink,
                      background: theme.paper,
                      border: `1px solid ${border}`,
                      borderLeftWidth: done && (isAnswer || isChoice) ? 4 : 1,
                      borderRadius: 4,
                      padding: "0.5rem 0.75rem",
                      cursor: done ? "default" : "pointer",
                    }}
                  >
                    {option}
                    {done && isAnswer ? "  (correct)" : ""}
                    {done && isChoice && !isAnswer ? "  (your answer)" : ""}
                  </button>
                );
              })}
            </div>
            {done ? (
              <p style={{ margin: "0.6rem 0 0", fontSize: "0.95em", color: theme.muted }}>{q.why}</p>
            ) : null}
          </fieldset>
        );
      })}
    </section>
  );
}

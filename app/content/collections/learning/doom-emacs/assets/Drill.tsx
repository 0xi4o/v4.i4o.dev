import { useState } from "react";
import type { ReactNode } from "react";
import { theme } from "./Lesson";

export interface DrillStep {
  /** What to do in the editor. */
  task: ReactNode;
  /** What the reader must predict before the step. Optional. */
  predict?: string;
  /** What the reader should see. Hidden until the reader asks for it. */
  expect: ReactNode;
}

export interface DrillProps {
  title: string;
  /** Rough time in minutes. */
  minutes?: number;
  steps: DrillStep[];
}

/**
 * A hands-on drill for the real editor. The reader does the step, then opens
 * the expected result and marks the step. Wrong steps are the ones to ask about.
 */
export function Drill({ title, minutes, steps }: DrillProps) {
  const [shown, setShown] = useState<Record<number, boolean>>({});
  const [result, setResult] = useState<Record<number, "ok" | "off">>({});
  const ok: number = Object.values(result).filter((r: "ok" | "off") => r === "ok").length;

  return (
    <section style={{ margin: "1.5rem 0" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontFamily: theme.mono,
          fontSize: "0.75em",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: theme.accent,
          borderBottom: `1px solid ${theme.ink}`,
          paddingBottom: "0.3rem",
        }}
      >
        <span>
          {title}
          {minutes ? ` · about ${minutes} min` : ""}
        </span>
        <span>
          {ok} of {steps.length} matched
        </span>
      </div>
      <ol style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {steps.map((step: DrillStep, i: number) => (
          <li
            key={i}
            style={{
              display: "grid",
              gridTemplateColumns: "2rem 1fr",
              padding: "0.9rem 0",
              borderBottom: `1px solid ${theme.rule}`,
            }}
          >
            <span style={{ fontFamily: theme.mono, color: theme.muted }}>{i + 1}</span>
            <div>
              <div>{step.task}</div>
              {step.predict ? (
                <div style={{ color: theme.muted, fontStyle: "italic", marginTop: "0.3rem" }}>
                  First, predict: {step.predict}
                </div>
              ) : null}
              {shown[i] ? (
                <div
                  style={{
                    background: theme.card,
                    border: `1px solid ${theme.rule}`,
                    borderRadius: 4,
                    padding: "0.5rem 0.75rem",
                    marginTop: "0.5rem",
                    fontSize: "0.95em",
                  }}
                >
                  {step.expect}
                  <div style={{ marginTop: "0.5rem", display: "flex", gap: "0.5rem" }}>
                    {(["ok", "off"] as const).map((r: "ok" | "off") => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setResult((p: Record<number, "ok" | "off">) => ({ ...p, [i]: r }))}
                        style={{
                          fontFamily: theme.mono,
                          fontSize: "0.8em",
                          padding: "0.2rem 0.6rem",
                          borderRadius: 4,
                          cursor: "pointer",
                          color: result[i] === r ? theme.paper : theme.ink,
                          background:
                            result[i] === r ? (r === "ok" ? theme.good : theme.bad) : theme.paper,
                          border: `1px solid ${r === "ok" ? theme.good : theme.bad}`,
                        }}
                      >
                        {r === "ok" ? "I saw this" : "I saw something else"}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setShown((p: Record<number, boolean>) => ({ ...p, [i]: true }))}
                  style={{
                    fontFamily: theme.mono,
                    fontSize: "0.8em",
                    marginTop: "0.5rem",
                    padding: "0.2rem 0.6rem",
                    background: "transparent",
                    color: theme.accent,
                    border: `1px solid ${theme.accent}`,
                    borderRadius: 4,
                    cursor: "pointer",
                  }}
                >
                  Done. Show what I should see
                </button>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

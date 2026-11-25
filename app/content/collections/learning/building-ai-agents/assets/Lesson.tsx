import type { ReactNode } from "react";
import { LessonStyles } from "./styles";

/** Wraps a lesson. Every lesson file puts its whole body inside this. */
export function Lesson({ children }: { children: ReactNode }) {
  return (
    <article className="tyx tyx-lesson">
      <LessonStyles />
      {children}
    </article>
  );
}

/** Wraps a reference document. Same look as a lesson; prints clean. */
export function Reference({ children }: { children: ReactNode }) {
  return (
    <article className="tyx tyx-reference">
      <LessonStyles />
      {children}
    </article>
  );
}

/** The opening paragraph of a lesson: what you will have at the end. */
export function Lede({ children }: { children: ReactNode }) {
  return <div className="tyx-lede">{children}</div>;
}

/** One line of facts under the lede: time, tools, prerequisites. */
export function Meta({ children }: { children: ReactNode }) {
  return <div className="tyx-meta">{children}</div>;
}

type CalloutKind = "note" | "mission" | "warning";

const calloutLabels: Record<CalloutKind, string> = {
  note: "Note",
  mission: "For the mission",
  warning: "Careful",
};

interface CalloutProps {
  kind?: CalloutKind;
  /** Replaces the default label for the kind. */
  title?: string;
  children: ReactNode;
}

/** A short aside. Use `mission` to tie a point back to MISSION.md. */
export function Callout({ kind = "note", title, children }: CalloutProps) {
  return (
    <aside className="tyx-callout" data-kind={kind}>
      <span className="tyx-label">{title ?? calloutLabels[kind]}</span>
      {children}
    </aside>
  );
}

export interface FlowStep {
  /** The name of the stage, for example "Provider". */
  label: string;
  /** The code that makes or uses the stage. */
  code?: string;
  /** One short line of explanation. */
  note?: string;
}

/** A left-to-right pipeline of boxes. It wraps to a column on narrow screens. */
export function Flow({ steps }: { steps: FlowStep[] }) {
  return (
    <ol className="tyx-flow">
      {steps.map((step, index) => (
        <li key={step.label}>
          <div className="tyx-flow-box">
            <strong>{step.label}</strong>
            {step.code ? <code>{step.code}</code> : null}
            {step.note ? <span>{step.note}</span> : null}
          </div>
          {index < steps.length - 1 ? (
            <span className="tyx-flow-arrow" aria-hidden="true">
              →
            </span>
          ) : null}
        </li>
      ))}
    </ol>
  );
}

interface PrimarySourceProps {
  title: string;
  href: string;
  /** Where to find it on disk or in the page, for example a file and a line range. */
  where?: string;
  children?: ReactNode;
}

/** The one source to read or watch for this lesson. */
export function PrimarySource({ title, href, where, children }: PrimarySourceProps) {
  return (
    <section className="tyx-source">
      <span className="tyx-label">Primary source</span>
      <p className="tyx-source-title">
        <a href={href}>{title}</a>
      </p>
      {where ? <p className="tyx-source-where">{where}</p> : null}
      {children}
    </section>
  );
}

/** The standing reminder that the teacher answers follow-up questions. */
export function AskYourTeacher({ children }: { children?: ReactNode }) {
  return (
    <section className="tyx-ask">
      <span className="tyx-label">Ask your teacher</span>
      {children ?? (
        <p>
          If a step fails, or a word or a line of code is not clear, ask Claude in this workspace. Paste the
          command and its output. No question is too small.
        </p>
      )}
    </section>
  );
}

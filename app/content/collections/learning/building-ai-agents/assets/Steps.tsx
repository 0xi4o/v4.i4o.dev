"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";

interface StepProps {
  /** Unique across the course, for example "l01-module". Used to remember the tick. */
  id: string;
  /** The number shown in the margin. */
  n: number;
  title: string;
  children: ReactNode;
}

const storageKey = (id: string): string => `tyx:building-ai-agents:step:${id}`;

/**
 * One step of a hands-on task. The learner ticks it when it is done.
 * The tick is kept in this browser only; if storage is not available, it lasts for the visit.
 */
export function Step({ id, n, title, children }: StepProps) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    try {
      setDone(window.localStorage.getItem(storageKey(id)) === "1");
    } catch {
      // Storage is blocked. Keep the tick in memory.
    }
  }, [id]);

  function toggle(next: boolean) {
    setDone(next);
    try {
      if (next) window.localStorage.setItem(storageKey(id), "1");
      else window.localStorage.removeItem(storageKey(id));
    } catch {
      // Storage is blocked. The tick lasts for this visit.
    }
  }

  return (
    <section className="tyx-step" data-done={done}>
      <div className="tyx-step-n" aria-hidden="true">
        <span>{done ? "✓" : n}</span>
      </div>
      <h3 className="tyx-step-title">{title}</h3>
      {children}
      <label className="tyx-step-done">
        <input type="checkbox" checked={done} onChange={(event) => toggle(event.target.checked)} />
        Done
      </label>
    </section>
  );
}

interface ExpectProps {
  label?: string;
  children: ReactNode;
}

/** A closed panel with the expected result of a step. The learner opens it to compare. */
export function Expect({ label = "What you should see", children }: ExpectProps) {
  return (
    <details className="tyx-expect">
      <summary>{label}</summary>
      {children}
    </details>
  );
}

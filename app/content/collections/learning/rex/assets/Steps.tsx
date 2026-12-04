import type { ReactNode } from 'react'

/**
 * A numbered procedure. Each <Step> is one action that the reader does on
 * their own machine. Render inside <Lesson>.
 *
 *   <Steps>
 *     <Step title="Make a module">...</Step>
 *     <Step title="Run it">...</Step>
 *   </Steps>
 */

const css = `
.tyx-steps { counter-reset: tyx-step; list-style: none; padding: 0; margin: 1.5rem 0; }
.tyx-step { counter-increment: tyx-step; position: relative; padding: 0 0 1.25rem 2.75rem; }
.tyx-step::before {
  content: counter(tyx-step);
  position: absolute; left: 0; top: 0;
  width: 1.75rem; height: 1.75rem;
  display: grid; place-items: center;
  font-family: var(--tyx-mono); font-size: 0.8rem;
  border: 1px solid var(--tyx-accent); color: var(--tyx-accent);
}
.tyx-step::after {
  content: ''; position: absolute; left: 0.875rem; top: 1.9rem; bottom: 0.15rem;
  border-left: 1px solid var(--tyx-rule);
}
.tyx-step:last-child::after { display: none; }
.tyx-step > h3 { margin: 0 0 0.4rem; font-size: 1rem; line-height: 1.75rem; }
.tyx-step > :last-child { margin-bottom: 0; }
`

export function Steps({ children }: { children: ReactNode }) {
  return (
    <>
      <style>{css}</style>
      <ol className="tyx-steps">{children}</ol>
    </>
  )
}

export function Step({ title, children }: { title: string; children: ReactNode }) {
  return (
    <li className="tyx-step">
      <h3>{title}</h3>
      {children}
    </li>
  )
}
